import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';
import type { RehypePlugin, RemarkPlugin } from '@astrojs/markdown-remark';

export const readingTimeRemarkPlugin: RemarkPlugin = () => {
  return function (tree, file) {
    const textOnPage = toString(tree);
    const readingTime = Math.ceil(getReadingTime(textOnPage).minutes);

    if (typeof file?.data?.astro?.frontmatter !== 'undefined') {
      file.data.astro.frontmatter.readingTime = readingTime;
    }
  };
};

export const responsiveTablesRehypePlugin: RehypePlugin = () => {
  return function (tree) {
    if (!tree.children) return;

    for (let i = 0; i < tree.children.length; i++) {
      const child = tree.children[i];

      if (child.type === 'element' && child.tagName === 'table') {
        tree.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: {
            style: 'overflow:auto',
          },
          children: [child],
        };

        i++;
      }
    }
  };
};

// Markdown 正文图（public/ 下的教程截图）没有 width/height 时，浏览器要等图片
// 下载完才知道占多高，加载过程整页跳版（CLS）。构建时读原图文件头把真实尺寸
// 写进 img 标签，浏览器按比例预留位置；顺带补 loading=lazy / decoding=async。
// 只处理站内绝对路径且本地文件存在的图，读不到尺寸就原样放过，不编数字。
export const parseImageDimensions = (buf: Buffer): { width: number; height: number } | null => {
  if (buf.length < 24) return null;
  // PNG: IHDR 宽高为大端 uint32，偏移 16/20
  if (buf.toString('ascii', 1, 4) === 'PNG') {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // GIF: 小端 uint16，偏移 6/8
  if (buf.toString('ascii', 0, 3) === 'GIF') {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  }
  // WebP: RIFF....WEBP + VP8X / VP8L / VP8 三种帧头
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const kind = buf.toString('ascii', 12, 16);
    if (kind === 'VP8X') {
      return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
    }
    if (kind === 'VP8L') {
      const bits = buf.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (kind === 'VP8 ') {
      return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    }
    return null;
  }
  // JPEG: 扫段标记找 SOFn（排除 DHT/JPG/DAC），段内高宽为大端 uint16
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) return null;
      const marker = buf[offset + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
      }
      offset += 2 + buf.readUInt16BE(offset + 2);
    }
  }
  return null;
};

const dimensionCache = new Map<string, { width: number; height: number } | null>();

const localImageDimensions = (src: string) => {
  if (!dimensionCache.has(src)) {
    let dims = null;
    try {
      const file = join(process.cwd(), 'public', decodeURIComponent(src));
      if (existsSync(file)) dims = parseImageDimensions(readFileSync(file));
    } catch {
      dims = null;
    }
    dimensionCache.set(src, dims);
  }
  return dimensionCache.get(src);
};

export const imageDimensionsRehypePlugin: RehypePlugin = () => {
  // 正文首图多半是 LCP 元素，lazy 会拖慢最大内容绘制：首图 eager + 高优先级，其余 lazy。
  let seenFirstImage = false;
  const walk = (node: {
    type?: string;
    tagName?: string;
    properties?: Record<string, unknown>;
    children?: unknown[];
  }) => {
    if (node.type === 'element' && node.tagName === 'img') {
      const properties = (node.properties ??= {});
      const src = typeof properties.src === 'string' ? properties.src : '';
      if (src.startsWith('/') && !properties.width && !properties.height) {
        const dims = localImageDimensions(src.split(/[?#]/)[0]);
        if (dims && dims.width > 0 && dims.height > 0) {
          properties.width = dims.width;
          properties.height = dims.height;
        }
      }
      if (!seenFirstImage) {
        seenFirstImage = true;
        if (!properties.loading) properties.loading = 'eager';
        if (!properties.fetchPriority) properties.fetchPriority = 'high';
      } else if (!properties.loading) {
        properties.loading = 'lazy';
      }
      if (!properties.decoding) properties.decoding = 'async';
    }
    for (const child of node.children ?? []) walk(child as typeof node);
  };
  return function (tree) {
    // 插件实例跨文档复用，每篇重置，否则只有全站第一篇的首图能 eager。
    seenFirstImage = false;
    walk(tree as Parameters<typeof walk>[0]);
  };
};
