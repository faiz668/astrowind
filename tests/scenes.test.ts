// 场景页 + 首页标题 + 文章 CTA 回归：5 场景页存在、榜单派生、旧标题残留 0。
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ensureBuilt } from './test-build.ts';
import { LISTED_AIRPORTS } from '../src/data/airports.ts';
import { SCENES, getSceneAirports } from '../src/data/scenes.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

before(() => {
  ensureBuilt();
});

const readDist = (rel: string) => readFileSync(join(DIST, rel), 'utf8');

test('5 scene pages built with derived airport lists and no FAQPage schema', () => {
  assert.equal(SCENES.length, 5);
  for (const scene of SCENES) {
    const rel = `scenes/${scene.slug}/index.html`;
    assert.ok(existsSync(join(DIST, rel)), `${rel} must exist`);
    const html = readDist(rel);
    assert.ok(html.includes(scene.title), `${scene.slug} must show title`);
    assert.ok(!html.includes('FAQPage'), `${scene.slug} must not add FAQPage schema`);
    for (const a of getSceneAirports(scene)) {
      assert.ok(html.includes(`/reviews/airport/${a.slug}/`), `${scene.slug} must link ${a.name} detail`);
      assert.ok(html.includes(a.officialUrl), `${scene.slug} must link ${a.name} official`);
    }
    // JSON-LD 可解析
    for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      JSON.parse(m[1]);
    }
  }
  assert.ok(existsSync(join(DIST, 'scenes/index.html')), 'scenes index must exist');
});

test('scene filters only include listed airports matching real fields', () => {
  const monthly = getSceneAirports(SCENES.find((s) => s.slug === 'monthly')!);
  assert.ok(monthly.every((a) => !a.billing && a.listed));
  const cheap = getSceneAirports(SCENES.find((s) => s.slug === 'cheap')!);
  assert.ok(cheap.every((a) => a.monthlyValue <= 35));
  const chatgpt = getSceneAirports(SCENES.find((s) => s.slug === 'chatgpt-claude')!);
  assert.ok(chatgpt.every((a) => a.detail.unlock.includes('ChatGPT')));
  for (const scene of SCENES) {
    assert.ok(getSceneAirports(scene).every((a) => LISTED_AIRPORTS.includes(a)));
  }
});

test('homepage title is 2026最新稳定优质机场推荐, old titles residual 0', () => {
  const html = readDist('index.html');
  assert.ok(
    html.includes('<title>2026最新稳定优质机场推荐</title>') || html.includes('2026最新稳定优质机场推荐'),
    'homepage must use 2026最新稳定优质机场推荐 title'
  );
  assert.ok(!html.includes('2026 2026最新稳定优质机场推荐与科学上网指南'), 'old homepage title must be gone');
  assert.ok(html.includes('/scenes/chatgpt-claude/'), 'homepage must link scene pages');
});

test('article pages render airport CTA with prices', () => {
  const html = readDist('article/how-to-use-shadowrocket/index.html');
  assert.ok(html.includes('还没订阅？这几家可以直接用'), 'article must render CTA');
  assert.ok(html.includes('¥12.9/月起'), 'CTA must show MESL display price');
  assert.ok(html.includes('/scenes/'), 'article must link scenes');
});

test('llms and sitemap include scene pages', () => {
  const llms = readDist('llms.txt');
  for (const scene of SCENES) assert.ok(llms.includes(`/scenes/${scene.slug}/`), `llms must list ${scene.slug}`);
  const sitemap = readDist('sitemap-0.xml');
  for (const scene of SCENES) assert.ok(sitemap.includes(`/scenes/${scene.slug}/`), `sitemap must list ${scene.slug}`);
});
