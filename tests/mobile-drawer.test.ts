// Mobile navigation drawer regression tests (TDD).
// The mobile menu must be a narrow right-side drawer, NOT a full-screen
// overlay. These tests assert on the built output (dist/index.html),
// following the repo's existing build-output test pattern.
// Run with: npm test
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ensureBuilt } from './test-build.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

before(() => {
  ensureBuilt();
});

function readDist(rel: string): string {
  return readFileSync(join(DIST, rel), 'utf8');
}

// The header's inline <script> defines the AwHeader custom element and
// wires the mobile menu toggle. Find it by its toggle-menu selector.
function headerScript(html: string): string {
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const found = scripts.find((s) => s.includes('data-aw-toggle-menu'));
  assert.ok(found, 'built homepage must contain the header toggle script');
  return found as string;
}

function navTag(html: string): string {
  const m = html.match(/<nav[^>]*aria-label="Main navigation"[^>]*>/);
  assert.ok(m, 'built homepage must contain the main nav element');
  return m[0];
}

test('mobile menu never adds h-screen to the header (no full-screen overlay)', () => {
  const html = readDist('index.html');
  const script = headerScript(html);
  // The old behavior toggled h-screen on the header when the hamburger was
  // clicked, making the whole viewport a blank menu. That must be gone.
  assert.ok(!script.includes('h-screen'), 'header script must not reference h-screen');
  assert.ok(!script.includes('bg-page'), 'header script must not toggle bg-page on the header');
});

test('mobile nav is a narrow right-side drawer', () => {
  const html = readDist('index.html');
  const nav = navTag(html);
  // Drawer: fixed to the viewport, anchored right, narrow, solid background,
  // shadow, off-canvas (translate-x-full) when closed.
  for (const cls of [
    'max-lg:fixed',
    'max-lg:inset-y-0',
    'max-lg:right-0',
    'max-lg:w-[320px]',
    'max-lg:max-w-[85vw]',
    'max-lg:bg-page',
    'max-lg:shadow-2xl',
    'max-lg:translate-x-full',
  ]) {
    assert.ok(nav.includes(cls), `mobile nav must carry drawer class ${cls}`);
  }
  // It must not be the old full-width hidden block. Match whole class
  // tokens, not substrings (overflow-x-hidden contains "hidden").
  const tokens = new Set(nav.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? []);
  assert.ok(!tokens.has('hidden'), 'mobile nav must not use hidden (drawer hides off-canvas)');
  assert.ok(!tokens.has('w-full'), 'mobile nav must not be full-width');
});

test('mobile drawer has a backdrop element', () => {
  const html = readDist('index.html');
  assert.ok(html.includes('data-aw-menu-backdrop'), 'built homepage must contain a menu backdrop element');
});

test('drawer script closes on backdrop click and Escape key', () => {
  const html = readDist('index.html');
  const script = headerScript(html);
  assert.ok(script.includes('data-aw-menu-backdrop'), 'header script must reference the backdrop');
  assert.ok(script.includes('Escape'), 'header script must handle the Escape key to close the drawer');
});

test('drawer still closes when resizing to desktop (regression guard)', () => {
  const html = readDist('index.html');
  const script = headerScript(html);
  // The old code already closed the menu via matchMedia on leaving the
  // mobile breakpoint; the drawer must keep that behavior.
  assert.ok(script.includes('matchMedia'), 'header script must keep the matchMedia resize listener');
});
