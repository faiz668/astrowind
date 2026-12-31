// SEO/GEO 回归测试：llms.txt、llms-full.txt、JSON-LD（FAQPage / Review / ItemList）、
// robots.txt、基础 meta、Hero 标题不断孤字、页脚发现链接。
// llms 与 JSON-LD 的值必须从唯一数据源派生，不许手写死数字、死评分。
// 跑之前先跑一次完整构建，保证 dist 是最新的。
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ensureBuilt } from './test-build.ts';
import { AIRPORTS, getAirportDisplayPrice, getAirportsSortedByMonthlyValue } from '../src/data/airports.ts';
import { CLIENTS } from '../src/data/clients.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

before(() => {
  ensureBuilt();
});

function readDist(rel: string): string {
  return readFileSync(join(DIST, rel), 'utf8');
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 构建时站址：从 sitemap 里取，不硬编码 example.com / 预览域名。 */
function siteBase(): string {
  const sitemap = readDist('sitemap-0.xml');
  const loc = sitemap.match(/<loc>(https?:\/\/[^<]+?)\//);
  assert.ok(loc, 'sitemap must contain an absolute loc');
  return loc[1];
}

/** 页内全部 JSON-LD 脚本，@graph 拍平。 */
function ldJson(html: string): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const parsed = JSON.parse(m[1]) as Record<string, unknown> | Record<string, unknown>[];
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    for (const item of arr) {
      if (Array.isArray(item['@graph'])) out.push(...(item['@graph'] as Record<string, unknown>[]));
      else out.push(item);
    }
  }
  return out;
}

const SLUGS = ['erwan', 'jifeng', 'mesl', 'ssrdog', 'tag', 'wgetcloud', 'yangfan'];

test('llms.txt exists and lists all 7 airports with price, traffic and group', () => {
  assert.ok(existsSync(join(DIST, 'llms.txt')), 'dist/llms.txt must exist');
  const txt = readDist('llms.txt');
  assert.ok(txt.includes('jichang.world'), 'llms.txt must name the site');
  for (const a of AIRPORTS) {
    assert.ok(txt.includes(a.name), `llms.txt must list ${a.name}`);
    assert.ok(
      txt.includes(getAirportDisplayPrice(a)),
      `llms.txt must list ${a.name} display price ${getAirportDisplayPrice(a)}`
    );
    assert.ok(txt.includes(a.traffic), `llms.txt must list ${a.name} traffic ${a.traffic}`);
    assert.ok(txt.includes(a.groupLabel), `llms.txt must list ${a.name} group ${a.groupLabel}`);
    assert.ok(txt.includes(`/reviews/airport/${a.slug}/`), `llms.txt must link ${a.name} detail page`);
  }
  assert.ok(!txt.includes('¥155/年起'), 'llms.txt must not show MESL ¥155/年起');
  assert.ok(txt.includes('¥12.9/月起（年付折合）'), 'llms.txt must show MESL ¥12.9/月起（年付折合）');
  assert.ok(txt.includes('/reviews/airport-method/'), 'llms.txt must link the method page');
  assert.ok(txt.includes('官网核对信息，非自建测速'), 'llms.txt must state the method');
  assert.ok(txt.includes('/llms-full.txt'), 'llms.txt must point to the full version');
  for (const href of ['/reviews/method/', '/tutorials/ai-network/', '/tutorials/account-network-faq/']) {
    assert.ok(txt.includes(href), `llms.txt must link key page ${href}`);
  }
});

test('llms.txt links use the configured site base and contain no invite codes', () => {
  const txt = readDist('llms.txt');
  const base = siteBase();
  const urls = txt.match(/https?:\/\/[^\s)>\]]+/g) ?? [];
  assert.ok(urls.length > 0, 'llms.txt must contain absolute URLs');
  for (const u of urls) {
    assert.ok(u.startsWith(base), `llms.txt URL ${u} must start with site base ${base}`);
  }
  assert.ok(!txt.includes('code='), 'llms.txt must not leak invite codes');
});

test('llms-full.txt exists and adds per-airport facts and the full FAQ', () => {
  assert.ok(existsSync(join(DIST, 'llms-full.txt')), 'dist/llms-full.txt must exist');
  const txt = readDist('llms-full.txt');
  for (const a of AIRPORTS) {
    for (const f of a.facts) {
      assert.ok(txt.includes(f.value), `llms-full.txt must include ${a.name} fact ${f.value}`);
    }
  }
  // FAQ 页只发一份 FAQPage（6 问全量合并）；问题总数 7 个。
  const faqHtml = readDist('faq/index.html');
  const faqPages = ldJson(faqHtml).filter((s) => s['@type'] === 'FAQPage');
  assert.equal(faqPages.length, 1, 'FAQ page must emit exactly one FAQPage block');
  const questions = faqPages.flatMap((f) => (f.mainEntity as { name: string }[]).map((e) => e.name));
  assert.equal(questions.length, 6, 'FAQPage blocks must hold 6 questions in total');
  for (const q of questions) {
    assert.ok(txt.includes(q), `llms-full.txt must include FAQ question ${q}`);
  }
  assert.ok(!txt.includes('code='), 'llms-full.txt must not leak invite codes');
});

test('FAQ page emits exactly one FAQPage JSON-LD matching the visible Q&A', () => {
  const html = readDist('faq/index.html');
  const schemas = ldJson(html);
  // FAQPage 只发一份（Google 每页只认 1 个）；6 问全量合并。
  const faqPages = schemas.filter((s) => s['@type'] === 'FAQPage');
  assert.equal(faqPages.length, 1, 'FAQ page must emit exactly one FAQPage block');
  const entities = faqPages.flatMap((f) => f.mainEntity as { name: string; acceptedAnswer: { text: string } }[]);
  assert.equal(entities.length, 6, 'FAQPage must have 6 questions in total');
  const visible = stripTags(html);
  for (const e of entities) {
    assert.ok(visible.includes(e.name), `FAQ question ${e.name} must be visible on the page`);
    const answerHead = e.acceptedAnswer.text.slice(0, 15);
    assert.ok(visible.includes(answerHead), `FAQ answer for ${e.name} must match visible text`);
  }
});

test('every detail page emits a Review JSON-LD with the visible description and no invented rating', () => {
  const base = siteBase();
  for (const slug of SLUGS) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    const schemas = ldJson(html);
    const review = schemas.find((s) => s['@type'] === 'Review');
    assert.ok(review, `${slug} must emit Review JSON-LD`);
    const airport = AIRPORTS.find((a) => a.slug === slug)!;
    assert.equal(review.reviewBody, airport.description, `${slug} reviewBody must be the visible description`);
    assert.equal(
      (review.itemReviewed as { name: string }).name,
      airport.name,
      `${slug} itemReviewed must be ${airport.name}`
    );
    assert.equal(
      (review.itemReviewed as { '@type': string })['@type'],
      'Product',
      `${slug} itemReviewed must be a Product, not a Service`
    );
    const itemReviewed = review.itemReviewed as {
      image?: string;
      offers: {
        url: string;
        priceCurrency: string;
        price: number;
        availability: string;
        shippingDetails: {
          '@type': string;
          shippingRate: { '@type': string; value: number; currency: string };
          shippingDestination: { '@type': string; addressCountry: string };
          deliveryTime: {
            '@type': string;
            handlingTime: { minValue: number; maxValue: number; unitCode: string };
            transitTime: { minValue: number; maxValue: number; unitCode: string };
          };
        };
        hasMerchantReturnPolicy?: {
          '@type': string;
          applicableCountry: string;
          returnPolicyCategory: string;
          merchantReturnDays: number;
        };
      };
    };
    // image 只标真实官网套餐页截图；无截图的家不标（商家信息缺项靠补截图解决，不拿首页图冒充）。
    if (airport.planScreenshot) {
      assert.equal(
        itemReviewed.image,
        `${base}${airport.planScreenshot.src}`,
        `${slug} image must be its real plan screenshot`
      );
    } else {
      assert.ok(!('image' in itemReviewed), `${slug} must not fake a product image without a screenshot`);
    }
    const offers = itemReviewed.offers;
    assert.equal(offers.priceCurrency, 'CNY', `${slug} offer currency must be CNY`);
    assert.equal(offers.price, airport.offer.price, `${slug} offer price must be the real starting price`);
    assert.equal(offers.url, airport.officialUrl, `${slug} offer url must be the real purchase entry`);
    assert.equal(offers.availability, 'https://schema.org/InStock', `${slug} offer must be InStock`);
    // 数字订阅无物流、在线开通：运费 0 CNY、配送地 CN、handling/transit 0 天。
    assert.equal(offers.shippingDetails['@type'], 'OfferShippingDetails', `${slug} shippingDetails type`);
    assert.deepEqual(
      offers.shippingDetails.shippingRate,
      { '@type': 'MonetaryAmount', value: 0, currency: 'CNY' },
      `${slug} digital subscription shipping rate must be 0 CNY`
    );
    assert.deepEqual(
      offers.shippingDetails.shippingDestination,
      { '@type': 'DefinedRegion', addressCountry: 'CN' },
      `${slug} shipping destination must be CN`
    );
    assert.equal(offers.shippingDetails.deliveryTime['@type'], 'ShippingDeliveryTime', `${slug} deliveryTime type`);
    for (const leg of ['handlingTime', 'transitTime'] as const) {
      assert.deepEqual(
        offers.shippingDetails.deliveryTime[leg],
        { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
        `${slug} ${leg} must be 0 days (online activation, no logistics)`
      );
    }
    // 退款政策只标数据层已核实退款窗口的一家（疾风云 7 天）；其余不标不编造。
    if (airport.returnWindowDays) {
      assert.deepEqual(
        offers.hasMerchantReturnPolicy,
        {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'CN',
          returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
          merchantReturnDays: airport.returnWindowDays,
        },
        `${slug} return policy must match its verified return window`
      );
    } else {
      assert.ok(
        !('hasMerchantReturnPolicy' in offers),
        `${slug} must not invent a return policy (refund terms unverified)`
      );
    }
    assert.equal(review.datePublished, '2026-12-06', `${slug} review datePublished must be the revision date`);
    assert.equal((review.author as { name: string }).name, 'jichang.world', `${slug} review author must be the site`);
    assert.equal(review.url, `${base}/reviews/airport/${slug}/`, `${slug} review url must be the canonical detail URL`);
    assert.ok(!('reviewRating' in review), `${slug} must not invent a reviewRating`);
    assert.ok(!('aggregateRating' in review), `${slug} must not invent an aggregateRating`);
    assert.ok(html.includes(airport.description), `${slug} description must be visible on the page`);
  }
});

test('every detail page meta description is the dedicated ~150-char metaDescription, not the short Hero subtitle', () => {
  for (const slug of SLUGS) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    const airport = AIRPORTS.find((a) => a.slug === slug)!;
    const meta = html.match(/<meta[^>]+name="description"[^>]*>/);
    assert.ok(meta, `${slug} must have a meta description`);
    const content = meta[0].match(/content="([^"]*)"/)?.[1];
    assert.ok(content, `${slug} meta description must have a content attribute`);
    assert.equal(content, airport.metaDescription, `${slug} meta description must be its metaDescription`);
    assert.ok(
      content.length >= 150 && content.length <= 160,
      `${slug} meta description must be 150-160 chars, got ${content.length}`
    );
    assert.notEqual(content, airport.description, `${slug} meta must not fall back to the short description`);
    // Hero 副标题与 Review reviewBody 继续用短版 description，不许被长版顶掉。
    assert.ok(html.includes(airport.description), `${slug} short description must stay visible as Hero subtitle`);
  }
});

test('top4 order is mesl, erwan, jifeng, yangfan and no editor pick badge remains', () => {
  const home = readDist('index.html');
  assert.ok(!home.includes('站长推荐'), 'homepage must not carry the editor pick badge');
  assert.ok(home.includes('本月 Top 4 精选直推'), 'homepage must present Top 4');
  // 极简版：Top 4 与全部精选合并为一个榜单，前四行顺序 MESL、尔湾云、疾风云、扬帆云。
  const top3 = ['MESL', '尔湾云', '疾风云', '扬帆云'];
  const top3Section = home.slice(home.indexOf('id="compare"'));
  const positions = top3.map((name) => top3Section.indexOf(`>${name}<`));
  assert.ok(
    positions.every((p) => p > 0),
    'homepage Top 4 must list MESL, erwan, jifeng and yangfan'
  );
  assert.ok(
    positions[0] < positions[1] && positions[1] < positions[2] && positions[2] < positions[3],
    'Top 4 order must be MESL, erwan, jifeng, yangfan'
  );
  for (const slug of SLUGS) {
    assert.ok(
      !readDist(`reviews/airport/${slug}/index.html`).includes('站长推荐'),
      `${slug} detail must not carry the editor pick badge`
    );
  }
});

test('homepage never uses the word 对比; the airports are presented as 精选', () => {
  const home = readDist('index.html');
  assert.ok(!home.includes('对比'), 'homepage must not use 对比');
  assert.ok(home.includes('精选'), 'homepage must present the airports as 精选');
});

test('homepage emits an ItemList of the 7 airports in ascending monthly price', () => {
  const html = readDist('index.html');
  const base = siteBase();
  const schemas = ldJson(html);
  const list = schemas.find((s) => s['@type'] === 'ItemList');
  assert.ok(list, 'homepage must emit ItemList JSON-LD');
  assert.equal(
    list.itemListOrder,
    'https://schema.org/ItemListOrderAscending',
    'ItemList must declare ascending order'
  );
  const items = list.itemListElement as { position: number; name: string; url: string }[];
  const sorted = getAirportsSortedByMonthlyValue();
  assert.equal(items.length, 7, 'ItemList must have 7 airports');
  assert.deepEqual(
    items.map((i) => i.name),
    sorted.map((a) => a.name),
    'ItemList order must match the monthly-value ascending order (JSON-LD keeps the canonical ascending order; the compare zone now leads with monthly-payable)'
  );
  items.forEach((item, i) => {
    assert.equal(item.position, i + 1, `ItemList position ${i + 1} must be sequential`);
    assert.equal(
      item.url,
      `${base}/reviews/airport/${sorted[i].slug}/`,
      `ItemList url for ${item.name} must be its detail page`
    );
  });
});

test('robots.txt allows all and references the sitemap on the same site base', () => {
  const robots = readDist('robots.txt');
  const base = siteBase();
  assert.ok(robots.includes('User-agent: *'), 'robots.txt must have a wildcard group');
  assert.ok(!robots.includes('Disallow: /'), 'robots.txt must not block the site');
  assert.ok(
    robots.includes(`Sitemap: ${base}/sitemap-index.xml`),
    `robots.txt must reference ${base}/sitemap-index.xml`
  );
});

test('key pages carry description, canonical, OG and Twitter meta', () => {
  const base = siteBase();
  for (const rel of ['index.html', 'reviews/airport/erwan/index.html', 'faq/index.html']) {
    const html = readDist(rel);
    assert.ok(/<meta[^>]+name="description"[^>]*>/.test(html), `${rel} must have a meta description`);
    const canonical = html.match(/<link[^>]+rel="canonical"[^>]*>/);
    assert.ok(canonical, `${rel} must have a canonical link`);
    assert.ok(canonical[0].includes(base), `${rel} canonical must use the site base`);
    assert.ok(/<meta[^>]+property="og:title"[^>]*>/.test(html), `${rel} must have og:title`);
    assert.ok(/<meta[^>]+property="og:description"[^>]*>/.test(html), `${rel} must have og:description`);
    assert.ok(/<meta[^>]+name="twitter:card"[^>]*>/.test(html), `${rel} must have a twitter card`);
  }
});

test('homepage Hero title uses text-balance so the last character cannot orphan', () => {
  const html = readDist('index.html');
  const h1 = html.match(/<h1[^>]*>/);
  assert.ok(h1, 'homepage must have an h1');
  assert.ok(h1[0].includes('text-balance'), 'homepage h1 must use text-balance');
});

test('footer links the llms files so agents can discover them', () => {
  const html = readDist('index.html');
  assert.ok(html.includes('href="/llms.txt"'), 'footer must link /llms.txt');
  assert.ok(html.includes('href="/llms-full.txt"'), 'footer must link /llms-full.txt');
});

test('sitemap lists the blog, FAQ, method and both clients pages', () => {
  const sitemap = readDist('sitemap-0.xml');
  for (const path of ['/blog/', '/faq/', '/reviews/airport-method/', '/clients/', '/clients/download/']) {
    assert.ok(sitemap.includes(path), `sitemap must list ${path}`);
  }
});

test('sitemap excludes noindex pages (search, blog pagination)', () => {
  const sitemap = readDist('sitemap-0.xml');
  assert.ok(!sitemap.includes('/search/'), 'noindex /search/ must not be in sitemap (GSC 2026-12-31)');
  assert.ok(!/\/blog\/\d+\//.test(sitemap), 'noindex blog pagination must not be in sitemap');
});

test('clients pages emit ItemList of SoftwareApplication from clients.ts, no invented price or rating', () => {
  for (const rel of ['clients/index.html', 'clients/download/index.html']) {
    const schemas = ldJson(readDist(rel));
    const lists = schemas.filter((s) => s['@type'] === 'ItemList');
    assert.equal(lists.length, 1, `${rel} must emit exactly one ItemList`);
    const items = lists[0].itemListElement as { position: number; item: Record<string, unknown> }[];
    assert.equal(items.length, CLIENTS.length, `${rel} ItemList must cover all clients`);
    items.forEach((entry, i) => {
      const c = CLIENTS[i];
      assert.equal(entry.position, i + 1);
      assert.equal(entry.item['@type'], 'SoftwareApplication');
      assert.equal(entry.item.name, c.name);
      assert.equal(entry.item.downloadUrl, c.downloads[0].url, `${c.name} downloadUrl must be the real direct link`);
      if (c.version) assert.equal(entry.item.softwareVersion, c.version);
      if (c.description.includes('免费开源')) {
        assert.equal((entry.item.offers as { price: number }).price, 0, `${c.name} is free, price must be 0`);
      } else {
        assert.ok(!('offers' in entry.item), `${c.name} is paid, must not invent a price`);
      }
      assert.ok(!('aggregateRating' in entry.item), `${c.name} must not invent a rating`);
    });
  }
});

test('llms files list all clients with platform and version, linking the download page', () => {
  for (const rel of ['llms.txt', 'llms-full.txt']) {
    const txt = readDist(rel);
    assert.ok(txt.includes('/clients/download/'), `${rel} must link the clients download page`);
    for (const c of CLIENTS) {
      assert.ok(txt.includes(c.name), `${rel} must list ${c.name}`);
      assert.ok(txt.includes(c.platforms), `${rel} must list ${c.name} platforms`);
      if (c.version) assert.ok(txt.includes(c.version), `${rel} must list ${c.name} version ${c.version}`);
    }
  }
});

test('choose-route page emits Article and BreadcrumbList JSON-LD, no FAQPage or invented rating', () => {
  const html = readDist('tutorials/choose-route/index.html');
  const schemas = ldJson(html);
  const article = schemas.find((s) => s['@type'] === 'Article');
  const breadcrumb = schemas.find((s) => s['@type'] === 'BreadcrumbList');
  assert.ok(article, 'choose-route must emit Article JSON-LD');
  assert.ok(breadcrumb, 'choose-route must emit BreadcrumbList JSON-LD');
  assert.ok(!schemas.some((s) => s['@type'] === 'FAQPage'), 'choose-route must not emit FAQPage JSON-LD');
  assert.equal(article.headline, '科学上网怎么选路线：买机场、自建还是免费节点');
  assert.ok(String(article.description).includes('买机场订阅'));
  assert.ok(String(article.description).includes('自建 VPS'));
  assert.ok(String(article.description).includes('免费节点'));
  assert.ok(!('aggregateRating' in article), 'Article must not invent a rating');
  const items = breadcrumb.itemListElement as { position: number; name: string; item: string }[];
  assert.deepEqual(
    items.map((item) => [item.position, item.name]),
    [
      [1, '首页'],
      [2, '教程'],
      [3, '科学上网怎么选路线'],
    ]
  );
  assert.ok(items[2].item.endsWith('/tutorials/choose-route/'));
  assert.match(html, /<meta[^>]+content="[^"]*买机场订阅[^"]*自建 VPS[^"]*免费节点[^"]*"[^>]+name="description"/);
});

test('listing and guide pages emit JSON-LD (ItemList/Article/BreadcrumbList), no FAQPage', () => {
  const listed = AIRPORTS.filter((a) => a.listed);
  for (const rel of ['airport/index.html', 'reviews/airport/index.html']) {
    const schemas = ldJson(readDist(rel));
    const list = schemas.find((s) => s['@type'] === 'ItemList');
    assert.ok(list, `${rel} must emit ItemList JSON-LD`);
    assert.equal(list.numberOfItems, listed.length, `${rel} ItemList must cover every listed airport`);
    const items = list.itemListElement as { position: number; name: string; url: string }[];
    assert.deepEqual(
      items.map((i) => i.name).sort(),
      listed.map((a) => a.name).sort(),
      `${rel} ItemList names must match listed airports`
    );
    assert.ok(
      schemas.some((s) => s['@type'] === 'BreadcrumbList'),
      `${rel} must emit BreadcrumbList`
    );
  }
  for (const rel of [
    'reviews/airport-method/index.html',
    'reviews/method/index.html',
    'tutorials/ai-network/index.html',
    'tutorials/account-network-faq/index.html',
  ]) {
    const schemas = ldJson(readDist(rel));
    assert.ok(
      schemas.some((s) => s['@type'] === 'Article'),
      `${rel} must emit Article JSON-LD`
    );
    assert.ok(
      schemas.some((s) => s['@type'] === 'BreadcrumbList'),
      `${rel} must emit BreadcrumbList`
    );
    assert.ok(!schemas.some((s) => s['@type'] === 'FAQPage'), `${rel} must not emit FAQPage JSON-LD`);
  }
  const tutorials = ldJson(readDist('tutorials/index.html'));
  assert.ok(
    tutorials.some((s) => s['@type'] === 'BreadcrumbList'),
    'tutorials index must emit BreadcrumbList'
  );
});

test('every page head advertises the RSS feed for discovery', () => {
  for (const rel of ['index.html', 'airport/index.html', 'reviews/airport/mesl/index.html']) {
    const html = readDist(rel);
    assert.ok(
      /<link[^>]+rel="alternate"[^>]+type="application\/rss\+xml"[^>]+href="\/rss\.xml"/.test(html) ||
        /<link[^>]+href="\/rss\.xml"[^>]+rel="alternate"/.test(html),
      `${rel} must advertise /rss.xml via rel=alternate`
    );
  }
  assert.ok(existsSync(join(DIST, 'rss.xml')), 'dist/rss.xml must exist');
});

test('vercel.json ships baseline security headers on every path', () => {
  const config = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8')) as {
    headers?: { source: string; headers: { key: string; value: string }[] }[];
  };
  const entry = (config.headers ?? []).find((h) => h.source === '/(.*)');
  assert.ok(entry, 'vercel.json must define headers for /(.*)');
  const byKey: Record<string, string> = Object.fromEntries(entry.headers.map((h) => [h.key, h.value]));
  assert.equal(byKey['X-Content-Type-Options'], 'nosniff');
  assert.equal(byKey['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert.equal(byKey['X-Frame-Options'], 'SAMEORIGIN');
  assert.match(byKey['Permissions-Policy'] ?? '', /camera=\(\)/);
});
