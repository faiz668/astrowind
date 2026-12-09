// 回归测试：文章页“相关教程”按 /tutorials/ 平台分组取同组文章（最多 4 篇，不足不补），
// 只出现在 category = tutorials 的文章页；每篇教程文末都有可见的“常见问题”FAQ（不发 FAQPage/HowTo schema）。
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ensureBuilt } from './test-build.ts';
import { TUTORIAL_GROUPS } from '../src/data/tutorial-groups.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

before(() => {
  ensureBuilt();
});

function readDist(rel: string): string {
  return readFileSync(join(DIST, rel), 'utf8');
}

// “相关教程”区块在页面末尾；标题之后全部 /article/ 链接即该区块的链接（页脚无 /article/ 链接）。
function relatedSlugs(html: string): string[] {
  const i = html.indexOf('相关教程');
  if (i < 0) return [];
  const seg = html.slice(i);
  return [...new Set([...seg.matchAll(/\/article\/([a-z0-9-]+)\//g)].map((m) => m[1]))].sort();
}

test('tutorials articles show related posts from the same platform group only', () => {
  // 每组取一篇代表：桌面、iOS、安卓、路由器、全平台。
  const cases: Record<string, string[]> = {
    'clash-verge-rev-tutorial': ['mihomo-party-tutorial', 'v2rayn-tutorial'],
    'how-to-use-shadowrocket': ['quantumult-x-tutorial', 'stash-tutorial', 'surge-tutorial'],
    'how-to-use-v2rayng': ['flclash-android', 'how-to-use-nekobox'],
    'openclash-tutorial': ['passwall2-tutorial'],
    'flclash-tutorial': ['how-to-use-hiddify', 'sing-box-tutorial'],
  };
  for (const [slug, expected] of Object.entries(cases)) {
    const html = readDist(`article/${slug}/index.html`);
    assert.ok(html.includes('相关教程'), `${slug} must show the related section`);
    assert.deepEqual(relatedSlugs(html), [...expected].sort(), `${slug} related must be exactly its group mates`);
  }
});

test('guides articles show no related section', () => {
  for (const slug of ['protocols', 'clients', 'tools', 'how-to-register-us-apple-id']) {
    const html = readDist(`article/${slug}/index.html`);
    assert.ok(!html.includes('相关教程'), `${slug} (guides) must not show the related section`);
  }
});

test('every tutorial article has a visible FAQ section', () => {
  const slugs = TUTORIAL_GROUPS.flatMap((g) => g.slugs);
  assert.equal(slugs.length, 19, 'tutorial groups must cover 19 articles');
  for (const slug of slugs) {
    const html = readDist(`article/${slug}/index.html`);
    assert.ok(html.includes('常见问题'), `${slug} must show a visible FAQ section`);
  }
});

test('article pages emit no FAQPage or HowTo structured data', () => {
  for (const slug of ['openclash-tutorial', 'how-to-use-shadowrocket', 'protocols']) {
    const html = readDist(`article/${slug}/index.html`);
    assert.ok(!html.includes('"FAQPage"'), `${slug} must not emit FAQPage JSON-LD`);
    assert.ok(!html.includes('"HowTo"'), `${slug} must not emit HowTo JSON-LD`);
  }
});
