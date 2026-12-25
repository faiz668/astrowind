// Markdown 正文图尺寸注入：解析器对真实文件的期望值来自 sharp metadata 实测，
// 不是被测代码算出来的。插件只给站内图补 width/height/lazy/async，不动已有属性。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { imageDimensionsRehypePlugin, parseImageDimensions } from '../src/utils/frontmatter.ts';

const ROOT = new URL('..', import.meta.url).pathname;

test('parses real png/jpeg/webp dimensions', () => {
  const cases: Array<[string, number, number]> = [
    ['public/images/tutorials/clash-verge-rev-tutorial/run-as-admin.png', 101, 104],
    ['public/images/tutorials/mihomo-party-tutorial/interface.jpg', 800, 600],
    ['public/images/tutorials/flclash-tutorial/banner.webp', 1024, 576],
  ];
  for (const [file, width, height] of cases) {
    assert.deepEqual(parseImageDimensions(readFileSync(join(ROOT, file))), { width, height }, file);
  }
});

test('returns null for non-image data', () => {
  assert.equal(parseImageDimensions(Buffer.from('not an image at all, really')), null);
});

test('plugin fills dimensions, first image eager/high, rest lazy, keeps existing attributes', () => {
  const transform = (imageDimensionsRehypePlugin as () => (tree: unknown) => void)();
  const tree = {
    type: 'root',
    children: [
      {
        type: 'element',
        tagName: 'p',
        properties: {},
        children: [
          {
            type: 'element',
            tagName: 'img',
            properties: { src: '/images/tutorials/mihomo-party-tutorial/interface.jpg', alt: '界面' },
            children: [],
          },
          {
            type: 'element',
            tagName: 'img',
            properties: { src: 'https://example.com/x.png', alt: '外链', loading: 'eager' },
            children: [],
          },
          {
            type: 'element',
            tagName: 'img',
            properties: { src: '/images/tutorials/flclash-tutorial/banner.webp', alt: '第二张站内图' },
            children: [],
          },
        ],
      },
    ],
  };
  transform(tree);
  const [local, remote, second] = tree.children[0].children as Array<{ properties: Record<string, unknown> }>;
  assert.equal(local.properties.width, 800);
  assert.equal(local.properties.height, 600);
  assert.equal(local.properties.loading, 'eager');
  assert.equal(local.properties.fetchPriority, 'high');
  assert.equal(local.properties.decoding, 'async');
  assert.equal(remote.properties.width, undefined);
  assert.equal(remote.properties.loading, 'eager');
  assert.equal(second.properties.loading, 'lazy');
  assert.equal(second.properties.fetchPriority, undefined);

  // 同一插件实例处理第二篇文档时，首图仍须 eager（计数按篇重置）。
  const nextTree = {
    type: 'root',
    children: [
      {
        type: 'element',
        tagName: 'img',
        properties: { src: '/images/tutorials/flclash-tutorial/banner.webp', alt: '下一篇首图' },
        children: [],
      },
    ],
  };
  transform(nextTree);
  assert.equal(nextTree.children[0].properties.loading, 'eager');
});
