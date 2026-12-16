// 客户端页 JSON-LD：ItemList 包 SoftwareApplication，全部从 clients.ts 派生。
// 只写页面可见的真实字段：版本、平台、下载直链；免费开源款标 offers price 0，
// iOS 付费款不标价（站上没核实价格，不编）；不编评分。
import { CLIENTS } from '~/data/clients';

export function buildClientsItemList(siteBase: string, pagePath: string, listName: string) {
  const base = siteBase.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    url: `${base}${pagePath}`,
    numberOfItems: CLIENTS.length,
    itemListElement: CLIENTS.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: c.name,
        description: c.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: c.platforms.replaceAll(' / ', ', '),
        image: `${base}${c.image}`,
        downloadUrl: c.downloads[0].url,
        ...(c.version ? { softwareVersion: c.version } : {}),
        ...(c.updated ? { dateModified: c.updated } : {}),
        ...(c.description.includes('免费开源')
          ? { offers: { '@type': 'Offer', price: 0, priceCurrency: 'CNY', availability: 'https://schema.org/InStock' } }
          : {}),
      },
    })),
  };
}
