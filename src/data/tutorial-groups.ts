// 客户端/平台分组：每组一个 slug 列表，顺序即展示顺序。
// 15 篇 category 为 tutorials 的客户端教程 + 4 篇 category 为 guides 的指南，共 19 篇。
// 单一数据源：/tutorials/ 分组展示与文章页“相关教程”共用；新增文章要进分组，先把 slug 加进对应组。
export const TUTORIAL_GROUPS: { title: string; note: string; slugs: string[] }[] = [
  {
    title: '桌面（Windows / macOS）',
    note: '电脑端主力客户端',
    slugs: ['clash-verge-rev-tutorial', 'mihomo-party-tutorial', 'v2rayn-tutorial'],
  },
  {
    title: 'iOS',
    note: 'iPhone / iPad',
    slugs: ['how-to-use-shadowrocket', 'stash-tutorial', 'surge-tutorial', 'quantumult-x-tutorial'],
  },
  { title: '安卓', note: '安卓手机', slugs: ['how-to-use-v2rayng', 'flclash-android', 'how-to-use-nekobox'] },
  {
    title: '路由器',
    note: 'OpenWrt 软路由，全家设备共用',
    slugs: ['openclash-tutorial', 'passwall2-tutorial'],
  },
  {
    title: '全平台',
    note: '一套客户端覆盖多个系统',
    slugs: ['flclash-tutorial', 'sing-box-tutorial', 'how-to-use-hiddify'],
  },
  {
    title: '通用指南',
    note: '协议选型、客户端总览、测试工具与账号准备',
    slugs: ['protocols', 'clients', 'tools', 'how-to-register-us-apple-id'],
  },
];
