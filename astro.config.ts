import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig, fontProviders } from 'astro/config';
import { loadEnv } from 'vite';

// 根因修复（端到端测试第 2 项）：Astro 不会把 `.env` 文件里的变量写进
// `process.env`，而 vendor/integration 在 `astro:config:setup` 里只读
// `process.env.PUBLIC_SITE_URL`——所以 `.env` 改了站址，canonical /
// sitemap / robots 仍是 example.com。这里在配置文件求值时就用 Vite 的
// loadEnv 把 .env（.env.local / .env.<mode>）读进 process.env，
// 之后 integration 的覆盖逻辑就能拿到真实值；命令行已导出的变量优先。
{
  const mode = process.env.NODE_ENV === 'development' ? 'development' : 'production';
  const loaded = loadEnv(mode, process.cwd(), '');
  for (const [key, value] of Object.entries(loaded)) {
    if (!(key in process.env) && value !== undefined) process.env[key] = value;
  }
  if (process.env.PUBLIC_SITE_URL) {
    process.env.PUBLIC_SITE_URL = process.env.PUBLIC_SITE_URL.replace(/\/+$/, '');
  }
}

import { unified } from '@astrojs/markdown-remark';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import icon from 'astro-icon';
import compress from 'astro-compress';
import type { AstroIntegration } from 'astro';

import astrowind from './vendor/integration';

import {
  imageDimensionsRehypePlugin,
  readingTimeRemarkPlugin,
  responsiveTablesRehypePlugin,
} from './src/utils/frontmatter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const hasExternalScripts = false;
const whenExternalScripts = (items: (() => AstroIntegration) | (() => AstroIntegration)[] = []) =>
  hasExternalScripts ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : [];

// 路径 -> 内容文件（lastmod 用）：文章按 slug，场景/详情按数据源，其余按页面文件推导。
const gitDateCache = new Map<string, Date | undefined>();
const gitDateOf = (files: string[]): Date | undefined => {
  let latest: Date | undefined;
  for (const file of files) {
    if (!gitDateCache.has(file)) {
      let date: Date | undefined;
      try {
        const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
          cwd: __dirname,
          encoding: 'utf8',
        }).trim();
        if (out) date = new Date(out);
      } catch {
        date = undefined;
      }
      gitDateCache.set(file, date);
    }
    const date = gitDateCache.get(file);
    if (date && (!latest || date > latest)) latest = date;
  }
  return latest;
};

const sitemapLastmod = (pathname: string): Date | undefined => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const article = clean.match(/^\/article\/([^/]+)$/);
  if (article) {
    for (const ext of ['md', 'mdx']) {
      const file = `src/data/post/${article[1]}.${ext}`;
      if (fs.existsSync(path.join(__dirname, file))) return gitDateOf([file]);
    }
    return undefined;
  }
  if (/^\/scenes\/[^/]+$/.test(clean)) return gitDateOf(['src/data/scenes.ts', 'src/data/airports.ts']);
  if (/^\/reviews\/airport\/[^/]+$/.test(clean)) return gitDateOf(['src/data/airports.ts']);
  // 核查记录每周只改数据源，lastmod 跟数据文件走，不跟页面壳走。
  if (clean === '/updates') return gitDateOf(['src/data/updates.ts', 'src/pages/updates/index.astro']);
  if (clean === '/blog') return gitDateOf(['src/data/post']);
  const candidates =
    clean === '/'
      ? ['src/pages/index.astro', 'src/data/airports.ts']
      : [
          `src/pages${clean}/index.astro`,
          `src/pages${clean}.astro`,
          `src/pages${clean}.md`,
          `src/pages${clean}/index.md`,
        ];
  const existing = candidates.filter((file) => fs.existsSync(path.join(__dirname, file)));
  return existing.length ? gitDateOf(existing) : undefined;
};

export default defineConfig({
  output: 'static',

  // Prefetch links as they enter the viewport for snappier navigations
  // (works together with <ClientRouter />, which enables prefetch by default).
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },

  // Native Fonts API: self-hosts + subsets + preloads Inter and generates
  // metric-adjusted fallbacks. Injected via <Font /> in Layout.astro and
  // consumed through the `--font-inter` CSS variable in CustomStyles.astro.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],

  integrations: [
    sitemap({
      // 不把 noindex 的页写进 sitemap：博客分页（/blog/2、/blog/3…）与
      // 站内搜索页 /search/ 的 meta 都是 noindex, follow，列进 sitemap
      // 会让 GSC 报“被 noindex 标记排除了”（2026-12-31 邮件实查：
      // 分页已排除，搜索页漏了）。两处本身保留 noindex。
      filter: (page) => !/\/blog\/\d+\/?$/.test(page) && !/\/search\/?$/.test(page),
      // lastmod 取内容文件最近一次 git 提交时间，给搜索引擎真实更新信号；
      // 取不到（无 git 历史/浅克隆）就不写，不编日期。动态页按其数据源文件算。
      serialize: (item) => {
        const lastmod = sitemapLastmod(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod: lastmod.toISOString() } : item;
      },
    }),
    mdx(),
    icon({
      // Local SVG icons (used as <Icon name="file-name" />) live next to the other assets.
      iconDir: 'src/assets/icons',
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    compress({
      // csso off on purpose: its parser doesn't understand the media range
      // syntax Tailwind v4 emits for breakpoints (`@media (width>=48rem)`) and
      // silently drops every one of those blocks — the site then renders as if
      // all `md:`/`lg:` classes were missing. lightningcss parses it correctly.
      CSS: { csso: false, lightningcss: { minify: true } },
      HTML: {
        'html-minifier-terser': {
          removeAttributeQuotes: false,
        },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  image: {
    // Astro's default Sharp service handles local images.
    //
    // Most remote CDN images (Unsplash, Cloudinary, Imgix…) are routed by
    // src/components/common/Image.astro through `unpic`, which rewrites the
    // URL with CDN-side query parameters and serves it straight from the
    // provider — Astro never downloads it, so they don't need to be listed.
    //
    // `domains` only matters for remote URLs that fall through to Astro's
    // native <Image /> (i.e. providers Unpic can't detect, like Pixabay).
    // Listed entries are authorized to be processed by Sharp.
    // Unsplash is listed so post covers can be rendered as real 1200×626 Open Graph images.
    domains: ['cdn.pixabay.com', 'images.unsplash.com'],

    // Emit responsive styles for the native <Image layout=…> used by
    // src/components/common/Image.astro (local images). Utility classes on
    // each usage still win, since these styles use low-specificity selectors.
    responsiveStyles: true,
  },

  markdown: {
    processor: unified({
      remarkPlugins: [readingTimeRemarkPlugin],
      rehypePlugins: [responsiveTablesRehypePlugin, imageDimensionsRehypePlugin],
    }),
    shikiConfig: {
      // Code blocks follow the site theme; see the `.astro-code` rules in tailwind.css.
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
});
