// 图片 sitemap：@astrojs/sitemap 不支持 image 命名空间，单独生成一份。
// 构建时扫源文件里的 /images/ 引用，按页面归组；只收 public/ 下真实存在的文件，
// 不编图片。robots.txt 引用本文件，搜索引擎可直接发现。
import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { LISTED_AIRPORTS } from '~/data/airports';
import { CLIENTS } from '~/data/clients';

export const prerender = true;

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const imagesIn = (text: string): string[] => {
  const found = new Set<string>();
  for (const m of text.matchAll(/\/images\/[^\s"'()<>]+/g)) {
    const src = m[0].replace(/[.,;]+$/, '');
    if (/\.(png|jpe?g|webp|gif|svg)$/i.test(src)) found.add(src);
  }
  return [...found];
};

export const GET: APIRoute = ({ site }) => {
  const base = String(site ?? 'https://www.jichang.world').replace(/\/+$/, '');
  const root = process.cwd();
  const byPage = new Map<string, Set<string>>();
  const add = (page: string, images: string[]) => {
    for (const src of images) {
      if (!fs.existsSync(path.join(root, 'public', decodeURIComponent(src)))) continue;
      if (!byPage.has(page)) byPage.set(page, new Set());
      byPage.get(page)!.add(src);
    }
  };

  // 文章：src/data/post/<slug>.md -> /article/<slug>/
  const postDir = path.join(root, 'src/data/post');
  for (const file of fs.readdirSync(postDir)) {
    if (!/\.(md|mdx)$/.test(file)) continue;
    const slug = file.replace(/\.(md|mdx)$/, '');
    add(`/article/${slug}/`, imagesIn(fs.readFileSync(path.join(postDir, file), 'utf8')));
  }

  // 静态页面：src/pages/**/index.astro 与 *.astro（跳过动态路由与端点）
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!entry.name.includes('[')) walk(full);
      } else if (entry.name.endsWith('.astro') && !entry.name.includes('[')) {
        const rel = path.relative(path.join(root, 'src/pages'), full).replace(/\\/g, '/');
        const route = rel === 'index.astro' ? '/' : `/${rel.replace(/\/index\.astro$/, '').replace(/\.astro$/, '')}/`;
        add(route, imagesIn(fs.readFileSync(full, 'utf8')));
      }
    }
  };
  walk(path.join(root, 'src/pages'));

  // 机场详情套餐截图 + 客户端界面图（数据源派生）
  for (const a of LISTED_AIRPORTS) {
    if (a.planScreenshot) add(`/reviews/airport/${a.slug}/`, [a.planScreenshot.src]);
  }
  add(
    '/clients/download/',
    CLIENTS.map((c) => c.image)
  );
  add(
    '/clients/',
    CLIENTS.map((c) => c.image)
  );

  const urls = [...byPage.entries()]
    .filter(([, images]) => images.size > 0)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([page, images]) => {
      const imageTags = [...images]
        .sort()
        .map((src) => `    <image:image><image:loc>${escapeXml(base + src)}</image:loc></image:image>`)
        .join('\n');
      return `  <url>\n    <loc>${escapeXml(base + page)}</loc>\n${imageTags}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
