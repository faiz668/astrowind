// VPS/IP 单商家长尾页回归：4 页存在、价格表与核查日期、canonical、
// Article/Breadcrumb 真实日期无评分、双向内链、sitemap/llms/搜索索引同批、
// 官网链接无推广参数。价格断言从数据源派生，不手写死数字。
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ensureBuilt } from './test-build.ts';
import { MERCHANT_PAGES, MERCHANT_CHECKED_AT } from '../src/data/merchant-pages.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

before(() => {
  ensureBuilt();
});

const readDist = (rel: string) => readFileSync(join(DIST, rel), 'utf8');

test('4 merchant pages built with price tables, checked date and fit sections', () => {
  assert.equal(MERCHANT_PAGES.length, 4);
  for (const page of MERCHANT_PAGES) {
    const rel = `${page.href.replace(/^\//, '')}index.html`;
    assert.ok(existsSync(join(DIST, rel)), `${rel} must exist`);
    const html = readDist(rel);
    assert.ok(html.includes(page.title), `${page.slug} must show question title`);
    assert.ok(html.includes(MERCHANT_CHECKED_AT), `${page.slug} must show checked date`);
    assert.ok(html.includes('适合谁 / 不适合谁'), `${page.slug} must show fit section`);
    assert.ok(html.includes('常见问题'), `${page.slug} must show FAQ`);
    for (const section of page.sections) {
      for (const row of section.table?.rows ?? []) {
        for (const cell of row) assert.ok(html.includes(cell), `${page.slug} price table must show ${cell}`);
      }
    }
  }
});

test('merchant pages carry canonical, Article/Breadcrumb with real dates, no rating, no FAQPage', () => {
  for (const page of MERCHANT_PAGES) {
    const html = readDist(`${page.href.replace(/^\//, '')}index.html`);
    assert.ok(html.includes(`rel="canonical"`), `${page.slug} must have canonical`);
    assert.ok(html.includes(`${page.href}"`), `${page.slug} canonical must be self-referencing`);
    assert.ok(html.includes('"@type":"Article"') || html.includes('"@type": "Article"'), `${page.slug} Article schema`);
    assert.ok(html.includes('BreadcrumbList'), `${page.slug} Breadcrumb schema`);
    assert.ok(html.includes(MERCHANT_CHECKED_AT), `${page.slug} schema date must be real checked date`);
    assert.ok(!html.includes('aggregateRating'), `${page.slug} must not invent rating`);
    assert.ok(!html.includes('FAQPage'), `${page.slug} must not add FAQPage schema`);
    assert.ok(!html.includes('礼品卡'), `${page.slug} must not contain gift-card content`);
  }
});

test('official links carry no affiliate params and page states no alliance', () => {
  for (const page of MERCHANT_PAGES) {
    const html = readDist(`${page.href.replace(/^\//, '')}index.html`);
    assert.ok(html.includes('暂无联盟合作'), `${page.slug} must state no alliance`);
    for (const link of page.officialLinks) {
      assert.ok(html.includes(link.url), `${page.slug} must link official ${link.url}`);
      assert.ok(!/[?&](aff|ref|code|utm_)/.test(link.url), `${page.slug} official link must have no promo params`);
    }
  }
});

test('index pages link merchant pages and merchant pages link back', () => {
  const vps = readDist('vps/index.html');
  const ip = readDist('ip/index.html');
  assert.ok(vps.includes('/vps/racknerd/') && vps.includes('/vps/tencent-lighthouse/'), '/vps/ must link both pages');
  assert.ok(ip.includes('/ip/decodo/') && ip.includes('/ip/webshare/'), '/ip/ must link both pages');
  assert.ok(vps.includes('看详细测评'), '/vps/ entry cards need click cue');
  assert.ok(ip.includes('看详细测评'), '/ip/ entry cards need click cue');
  for (const page of MERCHANT_PAGES) {
    const html = readDist(`${page.href.replace(/^\//, '')}index.html`);
    assert.ok(html.includes(`href="${page.parentHref}"`), `${page.slug} must link back to ${page.parentHref}`);
  }
});

test('sitemap, llms and search index include all 4 merchant pages', () => {
  const sitemap = readDist('sitemap-0.xml');
  const llms = readDist('llms.txt');
  const llmsFull = readDist('llms-full.txt');
  const search = readDist('search/index.html');
  for (const page of MERCHANT_PAGES) {
    assert.ok(sitemap.includes(page.href), `sitemap must list ${page.href}`);
    assert.ok(llms.includes(page.href), `llms.txt must list ${page.href}`);
    assert.ok(llmsFull.includes(page.href), `llms-full.txt must list ${page.href}`);
    assert.ok(search.includes(page.href), `search index must list ${page.href}`);
  }
});

test('tencent page keeps activity deadline in body and third-party grade on 68/99 tiers', () => {
  const html = readDist('vps/tencent-lighthouse/index.html');
  assert.ok(html.includes('2026-12-30'), 'activity deadline must be in body');
  assert.ok(html.includes('第三方 2026-12-19'), '68/99 tiers must be marked third-party');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '';
  assert.ok(!title.includes('68') && !title.includes('99'), 'title must not carry activity price');
});
