// 公开核查记录（/updates/）唯一数据源：只记真实复核过的价格变动、上下架、
// 风险状态与客户端版本，每条带日期与来源等级；没核实的不写、不编速度与评分。
// 每周维护时往数组头部加新条目（保持日期倒序），页面、结构化数据与
// sitemap lastmod 自动跟随。条目回填自本站复核日志与已实测记录。
export type UpdateCategory = '价格' | '上下架' | '风险状态' | '客户端版本' | '可达性';

export interface UpdateEntry {
  /** 核查日期，YYYY-MM-DD */
  date: string;
  category: UpdateCategory;
  /** 对象：机场名 / 客户端 / 全站 */
  target: string;
  /** 核查结果，一句话说清查到了什么、本站做了什么 */
  result: string;
  /** 来源等级：官网实查 / GitHub 上游实查 / 投诉记录（未实测）等 */
  source: string;
  /** 站内相关页（可选） */
  href?: string;
}

export const UPDATE_LOG: UpdateEntry[] = [
  {
    date: '2027-01-02',
    category: '客户端版本',
    target: 'sing-box / Hiddify / PassWall2',
    result:
      '上游复查：sing-box 更新至 v1.14.13、Hiddify 更新至 v6.5.0、PassWall2 更新至 27.1.1-1，新直链逐个实测可达；其余客户端无新稳定版。',
    source: 'GitHub 上游实查',
    href: '/clients/download/',
  },
  {
    date: '2026-12-31',
    category: '价格',
    target: '腾讯云轻量',
    result:
      '官网特惠页复查：活动规则仍写到 2026-12-30、未延期，页面仍挂 109 元等卡片；本站 68/99 元档已标过期历史口径，不再当现价。',
    source: '官网实查',
    href: '/vps/tencent-lighthouse/',
  },
  {
    date: '2026-12-31',
    category: '客户端版本',
    target: 'FlClash / Clash Party',
    result:
      '教程页下载表与客户端下载页对齐：FlClash 由 v0.8.92 更新至 v0.9.7、Clash Party（Mihomo Party）由 v1.7.6 更新至 v2.0.6，新直链逐个实测可达。',
    source: 'GitHub 上游实查',
    href: '/clients/download/',
  },
  {
    date: '2026-12-31',
    category: '客户端版本',
    target: 'sing-box',
    result: '上游最新稳定版为 v1.14.12，教程页下载表由 v1.13.14 同步更新至 v1.14.12，与客户端下载页一致。',
    source: 'GitHub 上游实查',
    href: '/article/sing-box-tutorial/',
  },
  {
    date: '2026-12-28',
    category: '风险状态',
    target: 'SSRDOG',
    result: '复核后保留在架，详情页与榜单展示不变。',
    source: '站内调整',
    href: '/reviews/airport/ssrdog/',
  },
  {
    date: '2026-12-27',
    category: '价格',
    target: 'MESL',
    result:
      '删除全站「原生及家宽 IP 数量」的未核实说法，详情页、场景页与 llms 文件同步清除；价格口径不变，仍为 ¥12.9/月起（年付折合，详情套餐表 ¥155/年）。',
    source: '站内审计实查（未核实说法清除）',
    href: '/reviews/airport/mesl/',
  },
  {
    date: '2026-12-27',
    category: '客户端版本',
    target: '代理客户端',
    result:
      '9 款与上游最新版逐一核对一致，无需更新直链：v2rayN 7.25.6、v2rayNG 2.3.15、Clash Verge v2.6.0、FlClash v0.9.7、Hiddify v5.9.15、Clash Party v2.0.6、sing-box v1.14.11、NekoBox 1.4.2、OpenClash v0.48.002。PassWall2 仓库无 latest release，本轮未核成、不下结论。',
    source: 'GitHub 上游实查',
    href: '/clients/download/',
  },
  {
    date: '2026-12-27',
    category: '可达性',
    target: '在架机场官网',
    result:
      'MESL、尔湾云、疾风云、扬帆云、SSRDOG 官网均可达，无失效迹象，未下架。TAG、WgetCloud 被 Cloudflare 拦截本站监测路径，无法据此判失效，保留在架。',
    source: '官网可达实查',
    href: '/airport/',
  },
  {
    date: '2026-12-26',
    category: '可达性',
    target: '在架机场官网',
    result:
      'MESL、尔湾云、疾风云、扬帆云、SSRDOG 跟随跳转后全部可达，无疑似失效，未下架；TAG、WgetCloud 为已知 Cloudflare 拦截监测路径，未判失效。',
    source: '官网可达实查',
    href: '/airport/',
  },
  {
    date: '2026-12-25',
    category: '客户端版本',
    target: '代理客户端',
    result:
      '10 个上游仓库逐一核新：sing-box 已更新到 v1.14.11 并同步站内直链，其余 9 款与站上版本一致（Clash Verge v2.6.0、FlClash v0.9.7、Clash Party v2.0.6、v2rayN 7.25.6、Hiddify v5.9.15、v2rayNG 2.3.15、NekoBox 1.4.2、OpenClash v0.48.002、PassWall2 26.12.1-1）。',
    source: 'GitHub 上游实查',
    href: '/clients/download/',
  },
  {
    date: '2026-12-25',
    category: '价格',
    target: 'WgetCloud',
    result: '头条价修正后全站复验：「¥79/月起」出现在 11 个页面，旧「¥99/月起」残留 0 页，价格口径已同步干净。',
    source: '站内审计实查',
    href: '/reviews/airport/wgetcloud/',
  },
  {
    date: '2026-12-24',
    category: '价格',
    target: 'WgetCloud',
    result:
      '核对发现头条价拼错档：原标「¥99/月起 230G」在套餐表里不存在——230GB/月是基础档 ¥297/季，月付 ¥99 是精品档 200GB，真起步为月付 ¥79/160GB。全站头条价改为「¥79/月起 160G」，套餐表本身不动。',
    source: '套餐表核对（第三方资料整理）',
    href: '/reviews/airport/wgetcloud/',
  },
  {
    date: '2026-12-23',
    category: '客户端版本',
    target: '代理客户端',
    result:
      '10 个上游仓库逐一核新，全部与站上写死版本一致，无需更新：Clash Verge v2.6.0、FlClash v0.9.7、Clash Party v2.0.6、v2rayN 7.25.6、Hiddify v5.9.15、sing-box v1.14.10、v2rayNG 2.3.15、NekoBox 1.4.2、OpenClash v0.48.002、PassWall2 26.12.1-1。',
    source: 'GitHub 上游实查',
    href: '/clients/download/',
  },
  {
    date: '2026-12-23',
    category: '客户端版本',
    target: '下载链接',
    result:
      '全站外链逐个验活，修复 6 条真死链：sing-box iOS 旧版已下架、换新上架版；sing-box 安卓安装包文件名修正；PassWall 仓库已迁移、链接对齐 2 代；Stash 商店 ID 修正。',
    source: '逐链实查 + iTunes 接口核实',
    href: '/clients/download/',
  },
  {
    date: '2026-12-22',
    category: '客户端版本',
    target: '下载链接',
    result: '客户端下载页 32 条 GitHub 安装包直链逐条请求，全部可达，无死链、无需换链接。',
    source: '逐链实查',
    href: '/clients/download/',
  },
  {
    date: '2026-12-14',
    category: '上下架',
    target: '扬帆云',
    result:
      '一度疑似失效被下架，复核确认是本站访问路径问题、官网与数据库正常，当天重新上架，月付 ¥19.99 起。此后疑似失效先换路径复核，确认真挂才下架。',
    source: '官网复核实查',
    href: '/reviews/airport/yangfan/',
  },
  {
    date: '2026-12-06',
    category: '上下架',
    target: '机场名单',
    result:
      '按「稳定高质量 + 返利至少 20%」标准清理名单：返佣只有 10%、低于标准的 4 家与另外 3 家不达标的移出收录，只留达标的在架；本站只收录稳定高质量机场，不推荐低价低质量机场。',
    source: '本站收录标准复核',
    href: '/airport/',
  },
];

/** 最新一条核查日期（页面与结构化数据共用，不手写）。 */
export const LATEST_UPDATE_DATE = UPDATE_LOG[0]?.date ?? '';
