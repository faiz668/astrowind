// 站内搜索索引：静态搜索的数据源（vpsknow 用 SearchAction + 搜索弹窗，
// 本站是静态站，改用构建时写死的索引 + 前端即时过滤，不依赖后端）。
// 新增页面后把对应条目加进来即可；不要把后台地址写进索引。
// 机场条目不再手写：从唯一数据源 src/data/airports.ts 派生（顺序按原文件保留）。
import { AIRPORT_SEARCH_ORDER, LISTED_AIRPORTS, getAirportBySlug, getAirportSearchEntry } from './airports';
import { SCENES } from './scenes';
import { MERCHANT_PAGES } from './merchant-pages';

const AIRPORT_COUNT = LISTED_AIRPORTS.length;
export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  {
    title: '首页',
    description: '先选方向，再看推荐与测评：机场、IP 工具、教程',
    href: '/',
    keywords: '首页 机场 测评 教程',
  },
  {
    title: '机场推荐',
    description: '科学上网订阅：按试用、专线与风险状态筛选',
    href: '/airport/',
    keywords: '机场 梯子 科学上网 订阅 专线 IEPL IPLC',
  },
  {
    title: '机场测评',
    description: `全部 ${AIRPORT_COUNT} 个机场价格与线路核对，按使用场景分组`,
    href: '/reviews/airport/',
    keywords: '机场测评 WgetCloud MESL TAG SSRDOG',
  },
  {
    title: '住宅代理测试方法',
    description: '按轮换、粘性、地区命中、协议和受控下载核对证据边界',
    href: '/reviews/method/',
    keywords: '测试方法 轮换 粘性 地区命中 协议',
  },
  {
    title: '机场核对方法',
    description: `${AIRPORT_COUNT} 家机场价格与线路的核对口径：官网核对信息，非自建测速`,
    href: '/reviews/airport-method/',
    keywords: '核对方法 官网核对 非自测 机场',
  },
  {
    title: '使用教程',
    description: '按设备找客户端教程：先选路，再按 Windows、macOS、iOS、安卓、路由器找对应的客户端教程',
    href: '/tutorials/',
    keywords: '教程 客户端 Hiddify NekoBox Quantumult X Shadowrocket V2RayNG Clash 新手',
  },
  {
    title: '科学上网怎么选路线：买机场、自建还是免费节点',
    description: '三条路对比成本、难度、稳定性与风险，新手默认先月付机场验证',
    href: '/tutorials/choose-route/',
    keywords: '科学上网 路线 买机场 自建 VPS 免费节点 新手 怎么选',
  },
  {
    title: 'AI 订阅比价：ChatGPT、Claude、Gemini、Cursor 官方价格',
    description: '四家 AI 各档官方月付年付价格、免费版够不够、年付省不省与开通卡点',
    href: '/ai-subscriptions/',
    keywords: 'AI订阅 ChatGPT Plus Claude Pro Gemini Cursor 价格 怎么订',
  },
  {
    title: '低价 VPS 推荐：国外年付与国内云活动价',
    description: 'RackNerd、CloudCone、OVH、Contabo 与腾讯云阿里云华为云低价套餐，IPv6-only、NAT、续费与不退款代价写明',
    href: '/vps/',
    keywords: 'VPS 低价 年付 薅羊毛 RackNerd CloudCone 腾讯云 阿里云 轻量服务器',
  },
  {
    title: 'IP 供应商推荐：住宅 IP、静态 IP、机房 IP',
    description:
      'Decodo、Webshare、IPRoyal 与青果、快代理等国内外 IP 供应商价格与用途，静态住宅/住宅轮换/机房区别与 ASN 自查',
    href: '/ip/',
    keywords: '住宅IP 静态IP 机房IP 代理 Decodo Webshare IPRoyal 青果 快代理',
  },
  // 单商家长尾页条目：从 merchant-pages.ts 派生，新增商家自动进搜索索引与 llms。
  ...MERCHANT_PAGES.map((m) => ({
    title: m.title,
    description: m.description,
    href: m.href,
    keywords: `${m.title} 怎么样 多少钱 价格 续费`,
  })),
  {
    title: '稳定 AI 网络环境',
    description: 'ChatGPT / Cursor 等开发出口怎么规划',
    href: '/tutorials/ai-network/',
    keywords: 'AI ChatGPT Cursor 出口 网络环境',
  },
  {
    title: '账号网络 FAQ',
    description: '账号与网络相关的常见问题与解答',
    href: '/tutorials/account-network-faq/',
    keywords: '账号 FAQ 网络 解锁 指纹',
  },
  {
    title: '代理软件下载与选型',
    description: 'Clash Verge Rev、FlClash、Shadowrocket 等 14 款客户端按平台选型与下载',
    href: '/clients/',
    keywords: '代理软件 Mihomo Sing-box Clash 客户端',
  },
  {
    title: '代理客户端下载',
    description: '14 款代理客户端官方安装包直链，Windows / Android / iOS 分平台下载',
    href: '/clients/download/',
    keywords: '下载 Clash Verge Shadowrocket Mihomo',
  },
  {
    title: 'IP 工具箱',
    description: 'IP 查询、欺诈检测、BGP 分析、DNS 泄露测试',
    href: '/ip-check/',
    keywords: 'IP查询 欺诈分 BGP DNS泄露 WebRTC Ping MTR',
  },
  {
    title: '关于本站',
    description: `关于 jichang.world：一个写给科学上网用户的中文知识库，精选 ${AIRPORT_COUNT} 家稳定机场并公开核对方法，价格与套餐按 2026.12 官网信息呈现；另附 19 篇客户端教程与选路指南，30 秒选到合适的机场订阅，内容持续更新，购买前请以官网结算页为准。本站不接受商家付费调整排名。内容免费，全部页面均可直接阅读。`,
    href: '/about/',
    keywords: '关于 联系 使命',
  },
  {
    title: '联系我们',
    description: '暂无公开联系方式',
    href: '/contact/',
    keywords: '联系',
  },
  {
    title: '机场核查记录：价格变动、上下架与客户端版本更新',
    description: '价格变动、上下架、风险状态与客户端版本逐条记，每条带核查日期与来源等级',
    href: '/updates/',
    keywords: '核查记录 更新记录 价格变动 上下架 跑路 风险 客户端版本 changelog',
  },
  {
    title: '常见问题',
    description: '机场与代理、IP 检测高频问题',
    href: '/faq/',
    keywords: 'FAQ 常见问题 月付',
  },
  {
    title: '隐私政策',
    description: '本站收集什么、不收集什么、统计与 Cookie 说明',
    href: '/privacy/',
    keywords: '隐私 Cookie 统计',
  },
  { title: '服务条款', description: '使用本站内容与链接前先读的条款', href: '/terms/', keywords: '条款 服务 责任' },
  { title: '站内搜索', description: '搜本站全部页面：推荐、测评、教程、工具', href: '/search/', keywords: '搜索 查找' },
  // 场景页条目：从 scenes.ts 派生，新增场景自动进搜索索引与 llms 全站页面。
  {
    title: '按场景选机场',
    description: 'ChatGPT、Netflix、月付、便宜、晚高峰五场景选机场',
    href: '/scenes/',
    keywords: '场景 ChatGPT Netflix 月付 便宜 晚高峰 机场推荐',
  },
  ...SCENES.map((s) => ({
    title: s.title,
    description: s.description,
    href: `/scenes/${s.slug}/`,
    keywords: `${s.title} 机场 推荐`,
  })),
  // 机场条目：从数据文件派生（标题/描述/链接/关键词与旧版逐字一致，顺序不变）。
  ...AIRPORT_SEARCH_ORDER.flatMap((slug) => {
    const airport = getAirportBySlug(slug);
    return airport?.listed ? [getAirportSearchEntry(airport)] : [];
  }),
];
