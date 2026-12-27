// llms.txt / llms-full.txt 的生成器：内容全部从站内已有数据源派生——
// 机场取 src/data/airports.ts，问答取 src/data/faq.ts，页面取 src/data/search-index.ts，
// 教程文章取博客内容集合（fetchPosts）。不编机场、不编数据、不编评分；
// 链接一律用构建时站址（PUBLIC_SITE_URL）拼绝对地址，邀请链接只出现在详情页里，
// llms 文件只链详情页，不泄露邀请码。
import { METADATA } from 'astrowind:config';

import { getAirportBySlug, getAirportDisplayPrice, getAirportsSortedByMonthlyValue } from '~/data/airports';
import { CLIENTS } from '~/data/clients';
import { FAQ_GROUPS } from '~/data/faq';
import { SEARCH_INDEX } from '~/data/search-index';
import { fetchPosts } from '~/utils/blog';
import { getPermalink } from '~/utils/permalinks';

const stripHtml = (html = '') =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const cleanBase = (siteBase: string): string => siteBase.replace(/\/+$/, '');

/** llms.txt 重点页面：只链搜索索引里已有的内容页，描述用索引原文。 */
const KEY_PAGE_HREFS = [
  '/',
  '/airport/',
  '/scenes/',
  '/scenes/chatgpt-claude/',
  '/scenes/netflix/',
  '/scenes/monthly/',
  '/scenes/cheap/',
  '/scenes/peak-hours/',
  '/reviews/airport/',
  '/updates/',
  '/reviews/airport-method/',
  '/reviews/method/',
  '/tutorials/',
  '/tutorials/choose-route/',
  '/tutorials/ai-network/',
  '/tutorials/account-network-faq/',
  '/ai-subscriptions/',
  '/vps/',
  '/vps/racknerd/',
  '/vps/tencent-lighthouse/',
  '/ip/',
  '/ip/decodo/',
  '/ip/webshare/',
  '/clients/',
  '/clients/download/',
  '/ip-check/',
  '/faq/',
  '/search/',
] as const;

export async function buildLlmsTxt(siteBase: string): Promise<string> {
  const base = cleanBase(siteBase);
  const airports = getAirportsSortedByMonthlyValue();
  const posts = await fetchPosts();
  const lines: string[] = [];

  lines.push('# jichang.world', '');
  lines.push(`> ${METADATA?.description || ''}`, '');
  lines.push(`## 机场推荐（${airports.length} 家，按折合月价升序）`, '');
  lines.push('本站只收录稳定高质量机场，不推荐低价低质量机场。', '');
  for (const a of airports) {
    lines.push(
      `- [${a.name}](${base}/reviews/airport/${a.slug}/): ${a.groupLabel}，${getAirportDisplayPrice(a)}${a.displayPrice ? '（年付折合）' : ''}，${a.traffic}。${a.line}`
    );
  }
  lines.push('', '## 重要页面', '');
  for (const href of KEY_PAGE_HREFS) {
    const entry = SEARCH_INDEX.find((e) => e.href === href);
    if (!entry) continue;
    lines.push(`- [${entry.title}](${base}${entry.href}): ${entry.description}`);
  }
  lines.push('', `## 代理客户端下载（${CLIENTS.length} 款）`, '');
  lines.push(
    `选型页 [代理软件下载与选型](${base}/clients/)；安装包直链在 [代理客户端下载](${base}/clients/download/)，GitHub 款为官方安装包文件直链，iOS 经 App Store 下载。`,
    ''
  );
  for (const c of CLIENTS) {
    const ver = c.version ? `，版本 ${c.version}（${c.updated} 发布）` : '，App Store 付费下载';
    lines.push(`- [${c.name}](${base}/clients/download/): ${c.platforms}${ver}。${c.description}`);
  }
  lines.push('', `## 使用教程（${posts.length} 篇）`, '');
  for (const post of posts) {
    const desc = post.excerpt ? `：${post.excerpt}` : '';
    lines.push(`- [${post.title}](${base}${getPermalink(post.permalink, 'post')})${desc}`);
  }
  // 来源说明的名字从数据派生（顺序沿用现行文案），下架自动去掉。
  const namesBySource = (slugs: string[], source: 'official' | 'third-party') =>
    slugs
      .map((slug) => getAirportBySlug(slug))
      .filter((a) => a?.listed && a.detail.source === source)
      .map((a) => a!.name)
      .join('、');
  const officialNames = namesBySource(['erwan', 'jifeng', 'mesl', 'yangfan'], 'official');
  const thirdPartyNames = namesBySource(['tag', 'wgetcloud', 'ssrdog'], 'third-party');
  lines.push(
    '',
    '## 说明',
    '',
    `- 价格与流量：${officialNames}为官网登录核实；${thirdPartyNames} 为第三方资料整理，未经官网逐家核实。退款与试用政策各家不同，下单前请在官网确认。`,
    `- 完整版见 [llms-full.txt](${base}/llms-full.txt)。`,
    ''
  );
  return lines.join('\n');
}

export async function buildLlmsFullTxt(siteBase: string): Promise<string> {
  const base = cleanBase(siteBase);
  const airports = getAirportsSortedByMonthlyValue();
  const posts = await fetchPosts();
  const lines: string[] = [(await buildLlmsTxt(base)).trimEnd(), '', '## 各机场详情', ''];

  for (const a of airports) {
    lines.push(`### ${a.name}`, '');
    for (const f of a.facts) {
      lines.push(`- ${f.label}：${f.value}`);
    }
    lines.push(`- 详情页：${base}/reviews/airport/${a.slug}/`, '');
  }

  lines.push('## 各客户端详情', '');
  for (const c of CLIENTS) {
    lines.push(`### ${c.name}`, '');
    lines.push(`- 平台：${c.platforms}`);
    if (c.version) lines.push(`- 当前版本：${c.version}（${c.updated} 发布）`);
    lines.push(`- 简介：${c.description}`);
    lines.push(`- 下载页：${base}/clients/download/`);
    lines.push(`- 教程：${base}${c.tutorialUrl}`, '');
  }

  lines.push('## 常见问题（全文）', '');
  for (const group of FAQ_GROUPS) {
    for (const item of group.items) {
      lines.push(`### ${item.title}`, '', stripHtml(item.description), '');
    }
  }

  lines.push('## 全站页面', '');
  for (const entry of SEARCH_INDEX) {
    lines.push(`- [${entry.title}](${base}${entry.href}): ${entry.description}`);
  }
  for (const post of posts) {
    const desc = post.excerpt ? `: ${post.excerpt}` : '';
    lines.push(`- [${post.title}](${base}${getPermalink(post.permalink, 'post')})${desc}`);
  }
  lines.push('');
  return lines.join('\n');
}
