// 端到端回归测试：对构建产物 dist/ 断言。
// 这些测试守护“重构前后行为不变”：详情页、Tab 计数、RSS、搜索索引、
// 已删机场的 404、博客路由恢复。跑之前先跑一次完整构建，保证 dist 是最新的。
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { ensureBuilt } from './test-build.ts';
import { LISTED_AIRPORTS } from '../src/data/airports.ts';
import { UPDATE_LOG } from '../src/data/updates.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

before(() => {
  ensureBuilt();
});

function readDist(rel: string): string {
  return readFileSync(join(DIST, rel), 'utf8');
}

function walkHtml(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walkHtml(p, out);
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}

const DETAIL_TITLES: Record<string, string> = {
  erwan: '性价比均衡 · 尔湾云',
  jifeng: '性价比均衡 · 疾风云',
  mesl: '高端专线 · MESL',
  ssrdog: '高端专线 · SSRDOG',
  tag: '顶级 · TAG Internet',
  wgetcloud: '顶级 · WgetCloud',
  yangfan: '性价比均衡 · 扬帆云',
};

test('all 7 detail pages exist with the correct group titles', () => {
  for (const [slug, title] of Object.entries(DETAIL_TITLES)) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(html.includes(`<title>${title}`), `${slug} title must be ${title}`);
    assert.ok(html.includes('购买前必看'), `${slug} must keep the 购买前必看 section`);
  }
});

test('homepage ranking shows the derived count and group labels', () => {
  const html = readDist('index.html');
  assert.ok(html.includes(`${LISTED_AIRPORTS.length} 家精选机场`), 'homepage ranking must show derived count');
  for (const label of ['顶级', '高端专线', '性价比均衡']) {
    assert.ok(html.includes(label), `homepage ranking must show group ${label}`);
  }
});

test('homepage links all 7 detail pages', () => {
  const html = readDist('index.html');
  for (const slug of Object.keys(DETAIL_TITLES)) {
    assert.ok(html.includes(`/reviews/airport/${slug}/`), `homepage must link ${slug}`);
  }
});

test('WgetCloud related section links both airports', () => {
  const html = readDist('reviews/airport/wgetcloud/index.html');
  assert.ok(html.includes('/reviews/airport/jifeng/'));
  assert.ok(html.includes('/reviews/airport/tag/'));
});

test('RSS has exactly 7 items', () => {
  const rss = readDist('rss.xml');
  assert.equal((rss.match(/<item>/g) ?? []).length, 7);
});

test('built search page indexes 7 airports and 0 sample articles', () => {
  const html = readDist('search/index.html');
  for (const slug of Object.keys(DETAIL_TITLES)) {
    assert.ok(html.includes(`/reviews/airport/${slug}/`), `search index must include ${slug}`);
  }
  for (const sample of [
    'astrowind-template-in-depth',
    'build-websites-with-ai',
    'get-started-website-with-astro-tailwind-css',
    'how-to-customize-astrowind-to-your-brand',
    'markdown-elements-demo-post',
    'useful-resources-to-create-websites',
  ]) {
    assert.ok(!html.includes(sample), `search index must not include sample post ${sample}`);
  }
});

test('search page static count matches the real index size', () => {
  const html = readDist('search/index.html');
  // 静态文案里的数字必须等于页内实际内嵌的索引条目数（从 define:vars 序列化的数组里数），
  // 不能手写死数字——否则下次加页面又会悄悄过期。
  const script = (html.match(/<script>([\s\S]*?)<\/script>/g) ?? []).find((s) => s.includes('const e=['));
  assert.ok(script, 'search page must embed the index array');
  const expected = (script.match(/\{title:/g) ?? []).length;
  assert.ok(expected > 0, 'embedded index must have entries');
  assert.ok(html.includes(`共收录 ${expected} 个页面`), `search page must show the real count ${expected}`);
  // 2026-12-08 新增 Hiddify、NekoBox、Quantumult X 3 篇后总数 46（旧值 43 已过期）。
  assert.ok(!html.includes('共收录 43 个页面'), 'search page must not show the stale 43');
});

test('no stale counts or removed groups in any built page', () => {
  for (const file of walkHtml(DIST)) {
    const html = readFileSync(file, 'utf8');
    assert.ok(!html.includes('8 家'), `${file} must not contain 8 家`);
    assert.ok(!html.includes('入门经济型'), `${file} must not contain 入门经济型`);
    assert.ok(!html.toLowerCase().includes('nexitally'), `${file} must not contain nexitally`);
  }
});

test('blog list route exists', () => {
  assert.ok(existsSync(join(DIST, 'blog/index.html')), 'dist/blog/index.html must exist');
});

test('no sample post pages are emitted', () => {
  for (const sample of [
    'astrowind-template-in-depth',
    'build-websites-with-ai',
    'get-started-website-with-astro-tailwind-css',
    'how-to-customize-astrowind-to-your-brand',
    'landing',
    'markdown-elements-demo-post',
    'useful-resources-to-create-websites',
  ]) {
    assert.ok(!existsSync(join(DIST, sample)), `dist must not contain sample post ${sample}`);
  }
});

test('removed airport detail pages stay absent', () => {
  for (const slug of ['longmao', 'flyingbird', 'boostnet', 'nexitally']) {
    assert.ok(!existsSync(join(DIST, 'reviews/airport', slug)), `dist must not contain ${slug}`);
  }
});

test('sitemap lists the 7 detail pages', () => {
  const sitemap = readDist('sitemap-0.xml');
  for (const slug of Object.keys(DETAIL_TITLES)) {
    assert.ok(sitemap.includes(`/reviews/airport/${slug}/`), `sitemap must list ${slug}`);
  }
});

test('every detail page shows the full plan ladder and a source note', () => {
  const thirdParty = ['tag', 'wgetcloud', 'ssrdog'];
  const official = ['erwan', 'jifeng', 'mesl', 'yangfan'];
  for (const slug of Object.keys(DETAIL_TITLES)) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(html.includes('套餐阶梯'), `${slug} must show the 套餐阶梯 section`);
    assert.ok(html.includes('购买前必看'), `${slug} must keep the 购买前必看 section`);
    assert.ok(html.includes('解锁清单'), `${slug} must show the 解锁清单 row`);
    assert.ok(html.includes('协议与客户端'), `${slug} must show the 协议与客户端 row`);
    assert.ok(!html.includes('本站未逐家核实'), `${slug} must not keep the old 未逐家核实 disclaimer`);
  }
  for (const slug of thirdParty) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(
      html.includes('第三方资料整理，未经官网逐家核实'),
      `${slug} must label its data as third-party, not officially verified`
    );
  }
  for (const slug of official) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(html.includes('官网登录核实'), `${slug} must label its data as officially verified`);
  }
});

test('plan section is screenshot + semantic table dual display for SEO/GEO extraction', () => {
  // 2026-12-13 Ti 定双展示：截图给真人信任，语义表格给搜索引擎/AI 抽取，
  // 截图内价格对机器不可见，alt 只作一句描述不塞价格。
  const yangfan = readDist('reviews/airport/yangfan/index.html');
  assert.ok(yangfan.includes('/images/airports/yangfan-plan.webp'), 'yangfan must show the plan screenshot');
  assert.ok(
    yangfan.includes('alt="扬帆云官网套餐页截图：LV1 至旗舰版五档套餐与价格，2026-12-13"'),
    'yangfan screenshot alt must be a one-sentence description, not stuffed prices'
  );
  assert.ok(yangfan.includes('<table'), 'yangfan must also render the plan table');
  assert.ok(yangfan.includes('<caption'), 'plan table must carry a caption');
  assert.ok(yangfan.includes('扬帆云套餐价格'), 'caption must name the airport plan prices');
  assert.ok(yangfan.includes('scope="col"'), 'plan table headers must carry scope="col"');
  // 2026-12-14 MESL、疾风云、尔湾云补官网截图，同样双展示；截图档位与表格数据一致。
  for (const [slug, img, caption] of [
    ['mesl', '/images/airports/mesl-plan.webp', 'MESL套餐价格'],
    ['jifeng', '/images/airports/jifeng-plan.webp', '疾风云套餐价格'],
    ['erwan', '/images/airports/erwan-plan.webp', '尔湾云套餐价格'],
  ]) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(html.includes(img), `${slug} must show the plan screenshot`);
    assert.ok(html.includes('<table'), `${slug} must also render the plan table`);
    assert.ok(html.includes(caption), `${slug} caption must name the airport plan prices`);
    assert.ok(html.includes('官网套餐页截图，2026-12-14'), `${slug} screenshot caption must carry the date`);
  }
  for (const slug of Object.keys(DETAIL_TITLES)) {
    if (['yangfan', 'mesl', 'jifeng', 'erwan'].includes(slug)) continue;
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(html.includes('<table'), `${slug} must keep the plan table`);
    assert.ok(html.includes('<caption'), `${slug} plan table must carry a caption`);
    assert.ok(html.includes('scope="col"'), `${slug} plan table headers must carry scope="col"`);
    assert.ok(!html.includes('-plan.webp'), `${slug} has no plan screenshot yet`);
  }
});

test('ip-check page shows no IP: no placeholder module, no live IP checks', () => {
  const html = readDist('ip-check/index.html');
  assert.ok(!html.includes('api.example.com'), 'ip-check must not expose the api.example.com placeholder');
  assert.ok(!html.includes('后台接口连通性'), 'ip-check must not keep the backend connectivity module');
  assert.ok(!html.includes('未配置真实接口地址'), 'ip-check must not keep the placeholder warning');
  assert.ok(!html.includes('api.ipify.org'), 'ip-check must not fetch ipify');
  assert.ok(!html.includes('myIp'), 'ip-check must not keep the myIp element');
  assert.ok(!html.includes('webrtcIp'), 'ip-check must not keep the webrtcIp element');
  assert.ok(!html.includes('RTCPeerConnection'), 'ip-check must not keep WebRTC detection');
  assert.ok(!html.includes('我现在出口是谁'), 'ip-check must not keep the 出口是谁 card');
});

test('homepage has the monthly-only filter, no annual/quarterly-only warning tags, and honest copy', () => {
  const html = readDist('index.html');
  assert.ok(html.includes('仅看支持月付'), 'homepage must offer the 仅看支持月付 filter');
  assert.ok(html.includes('data-monthly="false"'), 'compare items must carry data-monthly for the filter');
  // 2026-12-09 Ti 定：不要"仅年付起"这几个字——警告标签已从渲染层去掉，防回潮。
  assert.ok(!html.includes('仅年付起'), 'homepage must not show the 仅年付起 warning tag');
  assert.ok(!html.includes('仅季付起'), 'homepage must not show the 仅季付起 warning tag');
  // 2026-12-17 Ti 定：首页榜单 MESL 起步价改折合月价展示，不写年付总价。
  assert.ok(!html.includes('¥155/年起'), 'homepage ranking must not show MESL ¥155/年起');
  assert.ok(html.includes('¥12.9/月起'), 'MESL display price must show ¥12.9/月起');
  assert.ok(html.includes('年付折合'), 'MESL display price must note 年付折合');
  assert.ok(html.includes('第三方资料整理'), 'homepage subtitle must distinguish third-party data');
  assert.ok(html.includes('官网登录核实'), 'homepage subtitle must state the officially verified count');
});

test('no stale price or low-price copy survives in any built page', () => {
  for (const file of walkHtml(DIST)) {
    const html = readFileSync(file, 'utf8');
    assert.ok(!html.includes('超低门槛'), `${file} must not contain 超低门槛`);
    assert.ok(!html.includes('低价入门首选'), `${file} must not contain 低价入门首选`);
    assert.ok(!html.includes('¥11.90'), `${file} must not contain the old ¥11.90 price`);
    assert.ok(!html.includes('¥67.5'), `${file} must not contain the old ¥67.5 price`);
    assert.ok(!html.includes('erwan6.net'), `${file} must not contain the old erwan6.net invite domain`);
    // j134.net 曾是疾风云旧域名（2026-12-08 前），但 2026-12-08 Ti 把疾风云改回 j134.net，jif637.net 已不通。
    assert.ok(!html.includes('jif637.net'), `${file} must not contain the old jif637.net invite domain`);
    // 扬帆云旧邀请域名 yftg1.com 已作废（2026-12-13 换新链接），全站不许残留。
    assert.ok(!html.includes('yftg1.com'), `${file} must not contain the old yftg1.com invite domain`);
    assert.ok(!html.includes('7yRKVWba'), `${file} must not contain the old yangfan invite code`);
  }
});

test('listed switch: homepage counts and detail routes follow LISTED_AIRPORTS', () => {
  const html = readDist('index.html');
  assert.ok(html.includes(`${LISTED_AIRPORTS.length} 家精选机场`), 'homepage headline count must equal listed count');
  assert.ok(html.includes('id="compare"'), 'homepage ranking anchor must survive for old links');
  const detailDirs = readdirSync(join(DIST, 'reviews/airport'), { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
  assert.deepEqual(detailDirs, LISTED_AIRPORTS.map((a) => a.slug).sort());
});

test('2026-12-27 batch: four deepening sections ship, residuals gone, affiliate tracking present', () => {
  const shadow = readDist('article/how-to-use-shadowrocket/index.html');
  assert.ok(shadow.includes('节点全部超时怎么办'), 'shadowrocket timeout section must ship');
  assert.ok(shadow.includes('CONNECT'), 'shadowrocket timeout section must keep CONNECT step');
  assert.ok(readDist('ip/index.html').includes('买完自己验三步'), '/ip/ ASN verify section must ship');
  assert.ok(readDist('vps/index.html').includes('便宜的代价'), '/vps/ cost table must ship');
  assert.ok(
    readDist('ai-subscriptions/index.html').includes('免费版够不够'),
    '/ai-subscriptions/ free-tier section must ship'
  );
  assert.ok(
    readDist('ai-subscriptions/index.html').includes('年付到底省不省'),
    '/ai-subscriptions/ annual section must ship'
  );

  const home = readDist('index.html');
  assert.ok(home.includes('affiliate_click'), 'GA affiliate_click tracking must be present');
  assert.ok(!home.includes('风险提示：2026-12-08'), 'SSRDOG risk note must be off homepage ranking');
  assert.ok(
    !readDist('reviews/airport/ssrdog/index.html').includes('风险提示：2026-12-08'),
    'SSRDOG risk note must be off detail page'
  );

  for (const file of walkHtml(DIST)) {
    const html = readFileSync(file, 'utf8');
    assert.ok(!html.includes('170+'), `${file} must not contain removed 170+ claim`);
    assert.ok(!html.includes('先月付试一个月更稳妥'), `${file} must not contain removed homepage sentence`);
    assert.ok(!html.includes('先月付短周期验证'), `${file} must not contain removed subtitle wording`);
    assert.ok(!html.includes('风险提示：2026-12-08'), `${file} must not contain removed SSRDOG risk note`);
  }
  assert.ok(!readDist('llms.txt').includes('170+'), 'llms.txt must not contain 170+');
  assert.ok(!readDist('llms-full.txt').includes('170+'), 'llms-full.txt must not contain 170+');
});

test('sitemap carries lastmod and image sitemap lists content images', () => {
  const sitemap = readDist('sitemap-0.xml');
  assert.ok(sitemap.includes('<lastmod>'), 'sitemap must carry lastmod');
  const images = readDist('sitemap-images.xml');
  assert.ok(images.includes('sitemap-image'), 'image sitemap must declare image namespace');
  assert.ok((images.match(/<image:image>/g) ?? []).length >= 100, 'image sitemap must list 100+ images');
  assert.ok(readDist('robots.txt').includes('sitemap-images.xml'), 'robots.txt must reference image sitemap');
});

test('updates page lists every log entry with date and source grade, wired into sitemap/llms/nav', () => {
  // 数据源保持日期倒序，每条字段齐全（每周维护往头部加条目，顺序错了这里先红）。
  for (let i = 0; i < UPDATE_LOG.length; i++) {
    const entry = UPDATE_LOG[i];
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/, `entry ${i} date must be YYYY-MM-DD`);
    assert.ok(entry.target && entry.result && entry.source, `entry ${i} must carry target/result/source`);
    if (i > 0) assert.ok(UPDATE_LOG[i - 1].date >= entry.date, 'UPDATE_LOG must stay date-descending');
  }
  const html = readDist('updates/index.html');
  assert.ok(html.includes('机场核查记录'), 'updates page must render its title');
  for (const entry of UPDATE_LOG) {
    assert.ok(html.includes(entry.date), `updates page must show ${entry.date}`);
    assert.ok(html.includes(entry.source), `updates page must show source grade for ${entry.date} ${entry.target}`);
  }
  assert.ok(html.includes(`"numberOfItems":${UPDATE_LOG.length}`), 'ItemList count must derive from UPDATE_LOG');
  assert.ok(!html.includes('礼品卡'), 'updates page must not mention gift cards');
  assert.ok(readDist('sitemap-0.xml').includes('/updates/'), 'sitemap must include /updates/');
  assert.ok(readDist('llms.txt').includes('/updates/'), 'llms.txt must include /updates/');
  assert.ok(readDist('airport/index.html').includes('href="/updates/"'), '/airport/ must link to /updates/');
  assert.ok(readDist('index.html').includes('href="/updates/"'), 'footer must link to /updates/');
});
