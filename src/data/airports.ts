// 机场数据唯一来源：本站机场的全部展示数据（当前上架 7 家）。
// 上下架开关：每家 listed 字段。改 false 即下架——首页 Top/精选/计数、详情页路由、
// 搜索索引、RSS、llms、结构化数据全部自动排除，详情页变 404；改回 true 即恢复。
// 对比区、详情页、索引页、搜索索引、RSS 都从这里派生；增删改一家机场只改这里。
// 数据值从现有文件原样搬运（详情页、AirportCompare、搜索索引），不编新数据、不改文案。
// 唯一例外：WgetCloud 详情页的返回索引卡文案原先没有“（全部 7 个机场）”，
// 其余 6 页都有；[slug].astro 统一按“全部 N 个机场”生成（见相关测试注释）。
//
// 数据来源（2026.12 核对）：
// - 尔湾云、疾风云、MESL、扬帆云：官网登录核实（扬帆云 2026-12-13 登录核实套餐/价格/节点/
//   支付/退款/解锁/协议，套餐页截图见 planScreenshot）。
// - TAG、WgetCloud、SSRDOG：第三方资料整理（Tavily 多站交叉），未经官网逐家核实；
//   详情页用 detail.source 标注，绝不写成官网核实。
// - 价格：扬帆云 LV1 ¥19.99/月 100GB（2026-12-13 官网登录核实）；尔湾云/疾风云按官网商店
//   最低档 ¥24.99/月 100GB；SSRDOG 按 2026 年更新的两站说法，
//   轻量季付 ¥105 起（2026 年 4 月取消月付）；MESL、TAG、WgetCloud 价格不动。
// - 邀请码以 Notion 平台信息库为准：尔湾云 ewanwtt.net、疾风云 j134.net（code 不变）。
//   2026-12-07 Ti 把尔湾云改回 ewanwtt.net，推翻 12-06 的 erwan6.net。
// - 扬帆云 2026-12-10 因登录故障/站内无套餐下架，2026-12-13 实测恢复后重新上架，
//   邀请链接换 Ti 给的新链接（旧 yftg1.com 链接作废）。

export type AirportGroup = 'top' | 'premium' | 'balanced';

export interface AirportFact {
  label: string;
  value: string;
}

export interface RelatedAirport {
  slug: string;
  blurb: string;
}

export interface AirportSearchEntry {
  title: string;
  description: string;
  href: string;
  keywords: string;
}

/** 完整套餐阶梯的一档：价格/流量/设备/速率按官网或第三方资料原文，不编。 */
export interface PlanTier {
  name: string;
  price: string;
  traffic: string;
  devices?: string;
  speed?: string;
  note?: string;
}

/**
 * 详情页“购买前必看”逐项数据。未核实项如实写“未标明/未找到”，不编。
 * source: 'official' = 2026.12 官网登录核实；
 * 'third-party' = 第三方资料整理，未经官网逐家核实（详情页小字标注）。
 */
export interface AirportDetail {
  payment: string;
  refund: string;
  unlock: string;
  protocols: string;
  nodes: string;
  /** 每家单独的“适合谁” */
  fit: string;
  source: 'official' | 'third-party';
}

export interface Airport {
  slug: string;
  name: string;
  /** 上下架开关：true 上架展示；false 下架（全站派生自动排除，详情页 404，数据保留待恢复） */
  listed: boolean;
  group: AirportGroup;
  groupLabel: string;
  /** 折合月价（数值，单位元/月）：月付原价、季付÷3、年付÷12；对比区组内按它升序（见 getAirportsForCompare） */
  monthlyValue: number;
  /** 真实起步价文案（详情页/结构化数据口径，如年付总价） */
  price: string;
  /** 榜单/卡片起步价展示口径（可选）：如 MESL 年付折合月价；未填则用 price */
  displayPrice?: string;
  traffic: string;
  line: string;
  description: string;
  /**
   * 详情页 meta 描述专用（约 150–160 字）：只进 <meta name="description"> / og:description，
   * 不进卡片、不进 Hero 副标题、不进 Review reviewBody——那三处继续用短版 description，
   * 否则卡片会撑坏、Hero 副标题变长段、reviewBody 与可见副标题对不上。
   * 口径与详情页数据一致（4 家官网核实、3 家第三方整理），不编数据。
   */
  metaDescription: string;
  facts: AirportFact[];
  officialUrl: string;
  /** 仅年付/季付起步的机场才填：起付周期标签 */
  billing?: string;
  /** 仅年付/季付起步的机场才填：折合月价文案 */
  monthly?: string;
  /** 同类机场对比的 2 张卡：slug + 当页文案（各页文案原样搬运） */
  related: RelatedAirport[];
  /** Top 4 精选标记：pick 角标 + 核心优势文案（字段名 top3 沿用旧名） */
  top3?: { pick: string; advantage: string };
  searchDescription: string;
  searchKeywords: string;
  /** 索引页卡片描述 = line + cardSuffix（仅 MESL、SSRDOG、TAG 有月价后缀） */
  cardSuffix?: string;
  /** 完整套餐阶梯（详情页语义表格，机器抽取用；与 planScreenshot 双展示） */
  plans: PlanTier[];
  /** 套餐表下的补充说明（流量规则、优惠码、调价备注等） */
  plansNote?: string;
  /** 官网套餐页截图：与文字套餐表双展示（截图给真人信任，表格给机器抽取），alt 一句描述 */
  planScreenshot?: { src: string; alt: string; width: number; height: number; caption: string };
  /** 购买前必看逐项数据 */
  detail: AirportDetail;
  /** Review offers 的真实起步价（数字）与计费周期：月付原价、季付/年的起步档标价 */
  offer: { price: number; period: '月' | '季' | '年' };
  /**
   * 已核实的无理由退款窗口（天）：仅官网明确写明的才填，驱动详情页
   * Offer.hasMerchantReturnPolicy（MerchantReturnFiniteReturnWindow）。
   * 未核实或来源矛盾的一律不填——模板不标该字段，不编造退款政策。
   * 目前仅疾风云：官网首页“购买须知”写“新老用户均可 7 天无理由退款”（2026.12 登录核实，
   * 见该家 detail.refund）。
   */
  returnWindowDays?: number;
  /** 风险提示（有公开投诉记录时填）：详情页与榜单卡片同步展示，不下架时如实披露。 */
  riskNote?: string;
}

export const GROUP_LABELS: Record<AirportGroup, string> = {
  top: '顶级',
  premium: '高端专线',
  balanced: '性价比均衡',
};

/** 按折合月价升序排列。首页 ItemList 与 llms.txt 用这个顺序；对比区另按月付优先排，见 getAirportsForCompare。 */
export const AIRPORTS: Airport[] = [
  {
    slug: 'mesl',
    name: 'MESL',
    listed: true,
    group: 'premium',
    groupLabel: '高端专线',
    monthlyValue: 12.92,
    price: '¥155/年起',
    displayPrice: '¥12.9/月起',
    traffic: '50G/月',
    line: 'BGP + IPLC / IEPL 专线，10Gbps 超大带宽，原生及家宽 IP。',
    description: '高端专线：10Gbps 超大带宽与纯净家宽 IP 专家。BGP + IPLC / IEPL 专线，原生及家宽 IP。',
    metaDescription:
      'MESL 高端专线测评：¥12.9/月起（年付折合，50G/月），10Gbps 带宽，原生及家宽 IP，BGP + IPLC / IEPL 专线，解锁 Netflix 4K、Disney+、HBO Max、ChatGPT Plus、动画疯、TikTok。支付宝、微信；2026.12 官网核实，价格以官网为准。',
    facts: [
      { label: '起步资费', value: '¥155/年（50G/月）' },
      { label: '物理线路', value: 'BGP + IPLC / IEPL 专线' },
      { label: '核心亮点', value: '10Gbps 超大带宽，原生及家宽 IP' },
      { label: '场景分组', value: '高端专线' },
    ],
    officialUrl: 'https://dash.makemesl.com/#/register?code=qNIhSDbI',
    billing: '仅年付起',
    monthly: '折合约 ¥12.9/月',
    related: [
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
      { slug: 'ssrdog', blurb: '高端专线：¥105/季 150G/月，深港 IEPL。' },
    ],
    top3: { pick: '年付大带宽', advantage: '10Gbps 超大带宽，原生及家宽 IP。' },
    searchDescription: '¥12.9/月起（年付折合）50G/月，10Gbps',
    searchKeywords: 'MESL 155 50G IPLC IEPL',
    cardSuffix: '年付折合约 ¥12.9/月。',
    plans: [
      { name: 'Premium 50G', price: '¥155/年', traffic: '50GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 100G', price: '¥72/季', traffic: '100GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 200G', price: '¥50/月', traffic: '200GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 300G', price: '¥70/月', traffic: '300GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 500G', price: '¥110/月', traffic: '500GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 1024G', price: '¥210/月', traffic: '1024GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium Team', price: '¥599/月', traffic: '3072GB/月', devices: '20 台', speed: '10Gbps' },
      {
        name: 'Premium Enterprise',
        price: '¥1000/月',
        traffic: '1000GB/月',
        devices: '定制',
        speed: '10Gbps',
      },
      { name: '新疆优化 100G', price: '¥35/月', traffic: '100GB/月', devices: '5 台', speed: '10Gbps' },
      { name: '新疆优化 200G', price: '¥60/月', traffic: '200GB/月', devices: '5 台', speed: '10Gbps' },
    ],
    plansNote: '各套餐固定计费周期，无多档切换；均标 BGP+IPLC+IEPL；标价即售价，未单独标明续费价。',
    planScreenshot: {
      src: '/images/airports/mesl-plan.webp',
      alt: 'MESL 官网套餐页截图：Premium 50G、100G、200G 三档套餐与价格，2026-12-14',
      width: 1200,
      height: 3838,
      caption: '官网套餐页截图，2026-12-14',
    },
    detail: {
      payment: '支付宝、微信、支付宝（备用）、微信（备用），均收 5% 手续费；未见 USDT。',
      refund: '文档站内搜“退款”“试用”“支付”均无结果，未找到相关条款，未核实。',
      unlock: '套餐页标明解锁 Netflix 4K、Disney+、HBO Max、ChatGPT Plus、动画疯、TikTok；Claude 未标明。',
      protocols:
        '主协议 anytls，Shadowsocks 已弃用；官方客户端覆盖 Windows、macOS、iOS、Android、tvOS、Android TV、Linux、OpenWrt、梅林、HarmonyOS NEXT（ClashBox），另有 Mesl 自有客户端与 Clash Verge、Shadowrocket、Surge 教程。',
      nodes:
        '家宽地区见 2026-10-27 文档（香港、澳门、台湾、日本、韩国、新加坡、马来西亚、泰国、越南、菲律宾、澳大利亚、新西兰、美国、加拿大、墨西哥、阿根廷、乌拉圭、厄瓜多尔、英国、德国、法国、奥地利、拉脱维亚、捷克、土耳其、巴林、哈萨克斯坦、埃塞俄比亚），以客户端实际显示为准。',
      fit: '预算充足、把机场当主力生产力工具、需要 10Gbps 大带宽与家宽 IP 的用户。',
      source: 'official',
    },
    offer: { price: 155, period: '年' },
  },
  {
    slug: 'erwan',
    name: '尔湾云',
    listed: true,
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 24.99,
    price: '¥24.99/月起',
    traffic: '100GB',
    line: 'IPLC 专线 + 隧道中转，原生住宅 IP，支持月付。',
    description: '性价比均衡：支持月付，原生住宅 IP。IPLC 专线 + 隧道中转，原生住宅 IP。',
    metaDescription:
      '尔湾云机场测评：¥24.99/月起（100GB），IPLC 专线 + 隧道中转，原生住宅 IP，支持月付，约 95 个节点覆盖 8 个地区。支付宝、微信、余额支付；2026.12 官网登录核实，退款条款官网查不到；套餐基础–旗舰 Max，最高 1200GB，另有独享定制美国住宅 IP ¥200/月。价格以官网为准。',
    facts: [
      { label: '起步资费', value: '¥24.99/月（100GB）' },
      { label: '物理线路', value: 'IPLC 专线 + 隧道中转' },
      { label: '核心亮点', value: '原生住宅 IP，支持月付' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://ewanwtt.net/auth/register?code=fq9y1j',
    related: [
      { slug: 'mesl', blurb: '高端专线：¥12.9/月起（年付折合）50G/月，10Gbps 超大带宽。' },
      { slug: 'yangfan', blurb: '性价比均衡：¥19.99/月 100GB，月付门槛全站最低。' },
    ],
    top3: { pick: '原生住宅 IP 首选', advantage: '原生住宅 IP，支持月付。' },
    searchDescription: '¥24.99/月 100GB，IPLC + 隧道中转',
    searchKeywords: '尔湾 24.99 100GB IPLC',
    plans: [
      { name: '基础版', price: '¥24.99/月', traffic: '100GB', devices: '2 台', speed: '50Mbps' },
      { name: '标准版', price: '¥39.99/月', traffic: '200GB', devices: '3 台', speed: '140Mbps' },
      { name: '高级版', price: '¥49.99/月', traffic: '350GB', devices: '5 台', speed: '270Mbps' },
      { name: '旗舰版', price: '¥79.99/月', traffic: '600GB', devices: '8 台', speed: '500Mbps' },
      { name: '旗舰版 Max', price: '¥119.99/月', traffic: '1200GB', devices: '10 台', speed: '500Mbps' },
      {
        name: '独享定制（美国住宅 IP）',
        price: '¥200/月',
        traffic: '600GB',
        devices: '2 台',
        note: '6 个月起',
      },
    ],
    plansNote:
      '流量到期清零、不结转；年付 = 月价 ×12；优惠码 year69 / 2year65 / 3year60 / halfyear9（截至 12 月 31 日）。',
    planScreenshot: {
      src: '/images/airports/erwan-plan.webp',
      alt: '尔湾云官网套餐页截图：基础版至旗舰版 Max 五档套餐与价格，2026-12-14',
      width: 1200,
      height: 2240,
      caption: '官网套餐页截图，2026-12-14',
    },
    detail: {
      payment: '支付宝（推荐）、微信支付（星星微信、小康两个通道，各限 ¥1~¥1000）、余额支付；未见信用卡、USDT。',
      refund: '文档中心搜不到退款条款；结算弹窗写“未先折算造成的损失不予补偿、不予退款”；官网未写免费试用。',
      unlock:
        '普通套餐未逐项标明 Netflix、Disney+、HBO Max、ChatGPT、Claude、TikTok；仅独享定制标注“流媒体 / ChatGPT / TikTok 全解锁”，文档称其“专为 ChatGPT/Claude 防封号”。',
      protocols:
        '节点名含 VLESS、V2Ray、anytls、hy2；订阅支持 Clash、SingBox、Surge、Shadowrocket、Stash、Quantumult X、V2RayN、Surfboard；官方 UniClash 客户端（站点代码 erwan）；Trojan、Shadowsocks 未见明确标注。',
      nodes: '约 95 个，8 个地区（香港、台湾、新加坡、日本、法国、美国、韩国、马来西亚）。',
      fit: '想要原生住宅 IP、日常看视频办公兼顾、偏好月付的用户。',
      source: 'official',
    },
    offer: { price: 24.99, period: '月' },
  },
  {
    slug: 'jifeng',
    name: '疾风云',
    listed: true,
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 24.99,
    price: '¥24.99/月起',
    traffic: '100GB',
    line: 'BGP 中转 + IPLC 专线，全节点 1.0x 透明倍率，每日签到领流量。',
    description: '性价比均衡：全节点 1.0x 透明倍率与每日签到领量。BGP 中转 + IPLC 专线，全节点 1.0x 透明扣费。',
    metaDescription:
      '疾风云机场测评：¥24.99/月起（100GB），BGP 中转 + IPLC 专线，全节点 1.0x 透明倍率，每日签到领流量，约 110 个节点覆盖 8 个地区。支持月付，7 天无理由退款；2026.12 官网登录核实；套餐基础–旗舰版大流量，最高 1200GB，流量 30 天重置、不结转，可叠加。价格以官网为准。',
    facts: [
      { label: '起步资费', value: '¥24.99/月（100GB）' },
      { label: '物理线路', value: 'BGP 中转 + IPLC 专线' },
      { label: '核心亮点', value: '全节点 1.0x 透明倍率，每日签到领流量' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://j134.net/?code=uL6I',
    related: [
      { slug: 'ssrdog', blurb: '高端专线：¥105/季 150G/月，深港 IEPL。' },
      { slug: 'yangfan', blurb: '性价比均衡：¥19.99/月 100GB，月付门槛全站最低。' },
    ],
    top3: { pick: '透明倍率首选', advantage: '全节点 1.0x 透明倍率，每日签到领流量。' },
    searchDescription: '¥24.99/月 100GB，全节点 1.0x 透明倍率',
    searchKeywords: '疾风 24.99 100GB IPLC',
    plans: [
      { name: '基础版', price: '¥24.99/月', traffic: '100GB', devices: '3 台', speed: '最高 60M' },
      { name: '标准版', price: '¥39.99/月', traffic: '200GB', devices: '3 台', speed: '最高 150M' },
      { name: '高级版', price: '¥49.99/月', traffic: '350GB', devices: '5 台', speed: '最高 300M' },
      { name: '旗舰版', price: '¥79.99/月', traffic: '600GB', devices: '8 台', speed: '不限速' },
      { name: '旗舰版大流量', price: '¥119.99/月', traffic: '1200GB', devices: '10 台', speed: '不限速' },
    ],
    plansNote:
      '流量每 30 天重置（自购买日起），未用不结转；套餐可叠加；优惠码 halfyear9 / jf5169 / jff5165（截至 12 月 31 日），另有年付码 JF1111 7 折。',
    planScreenshot: {
      src: '/images/airports/jifeng-plan.webp',
      alt: '疾风云官网套餐页截图：基础版至旗舰版大流量五档套餐与价格，2026-12-14',
      width: 1200,
      height: 2031,
      caption: '官网套餐页截图，2026-12-14',
    },
    detail: {
      payment: '支付宝、微信支付、余额支付；未见信用卡、USDT。',
      refund: '首页“购买须知”写“新老用户均可 7 天无理由退款”；免费试用官网未写。',
      unlock:
        '官网只笼统写“解锁流媒体”“支持 AI 解锁”，Netflix、Disney+、HBO Max、ChatGPT、Claude、TikTok 均未逐项标明。',
      protocols:
        '商店页写支持 Clash / SSR / V2ray；节点设置页提到 V2Ray 节点 UUID；节点名中出现 anytls、hy2；官方 uniclash（站点代码 jifeng）+ Clash Verge、Clash Meta、Shadowrocket；Trojan、VLESS、Shadowsocks 未见明确标注。',
      nodes: '约 110 个，8 个地区（香港、台湾、新加坡、日本、法国、美国、韩国、马来西亚）。',
      fit: '看重全节点 1.0x 透明倍率、喜欢每日签到领流量的日常主力用户。',
      source: 'official',
    },
    offer: { price: 24.99, period: '月' },
    // 官网“购买须知”7 天无理由退款已核实（见 detail.refund），全站唯一标退款政策的一家。
    returnWindowDays: 7,
  },
  {
    slug: 'yangfan',
    name: '扬帆云',
    listed: true,
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 19.99,
    price: '¥19.99/月起',
    traffic: '100GB',
    line: '月付 ¥19.99 起 100GB，LV3 部分 IEPL 专线，LV4 全 IEPL 专线。',
    description: '性价比均衡：月付门槛全站最低。¥19.99/月 100GB，支持月付，LV3 起带 IEPL 专线。',
    metaDescription:
      '扬帆云机场测评：¥19.99/月起 100GB，全站月付门槛最低，LV1–LV4 与旗舰版 1.2TB，LV3 部分 IEPL 专线、LV4 全 IEPL 专线，58 条节点、16 个标 NF，新协议（节点标注 anytls），官方客户端 UniClash，支付宝支付。2026.12 官网登录核实，价格以官网为准。',
    facts: [
      { label: '起步资费', value: '¥19.99/月（100GB）' },
      { label: '物理线路', value: 'LV3 部分 IEPL 专线，LV4 全 IEPL 专线' },
      { label: '核心亮点', value: '月付门槛全站最低，支持月付' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://ml.yfqz1.net/register?code=cAQNg9T5',
    related: [
      { slug: 'erwan', blurb: '性价比均衡：¥24.99/月 100GB，IPLC + 隧道中转。' },
      { slug: 'jifeng', blurb: '性价比均衡：¥24.99/月 100GB，全节点 1.0x 透明倍率。' },
    ],
    top3: { pick: '月付最低', advantage: '¥19.99/月 100GB，全站月付门槛最低。' },
    searchDescription: '¥19.99/月 100GB，月付最低',
    searchKeywords: '扬帆 19.99 100GB IEPL',
    plans: [
      {
        name: 'LV1',
        price: '¥19.99/月',
        traffic: '100GB/周期',
        devices: '2 台',
        speed: '200Mbps',
        note: '季付 ¥59.97、半年 ¥119.94、年付 ¥239.88、两年 ¥479.76',
      },
      {
        name: 'LV2',
        price: '¥29.99/月',
        traffic: '200GB/周期',
        devices: '3 台',
        speed: '300Mbps',
        note: '季付 ¥89.97、半年 ¥179.94、年付 ¥359.88、两年 ¥719.76',
      },
      {
        name: 'LV3',
        price: '¥39.99/月',
        traffic: '400GB/周期',
        devices: '4 台',
        speed: '500Mbps',
        note: '部分 IEPL 专线；季付 ¥119.97、半年 ¥239.94、年付 ¥479.88、两年 ¥959.76',
      },
      {
        name: 'LV4',
        price: '¥49.99/月',
        traffic: '700GB/周期',
        devices: '6 台',
        speed: '2Gbps',
        note: '全 IEPL 专线；季付 ¥149.97、半年 ¥299.94、年付 ¥599.88、两年 ¥1199.76',
      },
      {
        name: '旗舰版·大流量',
        price: '¥88.99/月',
        traffic: '1.2TB/周期',
        devices: '8 台',
        speed: '不限速',
        note: '季付 ¥266.97、半年 ¥533.94、年付 ¥1067.88、两年 ¥2135.76',
      },
    ],
    plansNote: '各档均可月付、季付、半年付、年付、两年付，长周期总价 = 月价 × 周期数，无折扣价差；流量每周期自动重置。',
    planScreenshot: {
      src: '/images/airports/yangfan-plan.webp',
      alt: '扬帆云官网套餐页截图：LV1 至旗舰版五档套餐与价格，2026-12-13',
      width: 1200,
      height: 2815,
      caption: '官网套餐页截图，2026-12-13',
    },
    detail: {
      payment: '支付宝（充值新人减免最高 15 元），未见微信、USDT、银行卡。',
      refund: '官网未公布退款政策：公告、教程、套餐说明与套餐页均未找到退款/退订说明。',
      unlock: '58 个节点中 16 个标 NF（新加坡 01/02、日本 01/02，四组线路）；Disney、ChatGPT、TikTok 官网未标注。',
      protocols:
        '新协议（节点标注 anytls）；官方客户端 UniClash，支持 Clash Verge、ClashMeta、Shadowrocket、Quantumult X、V2rayNG。',
      nodes: '58 条节点记录，绝大多数标正常；Japan01-NF 的 4 条线路故障处理中。本次未测速、未验连通性。',
      fit: '预算卡得紧、想用最低月付先试水的人。',
      source: 'official',
    },
    offer: { price: 19.99, period: '月' },
  },
  {
    slug: 'ssrdog',
    name: 'SSRDOG',
    listed: true,
    group: 'premium',
    groupLabel: '高端专线',
    monthlyValue: 35,
    price: '¥105/季起',
    traffic: '150GB/月',
    line: '深港 IEPL 专线，500Mbps，AnyTLS，阅后即焚订阅保护。',
    description: '高端专线：AnyTLS 新协议与 500Mbps 极速专线。深港 IEPL 专线，阅后即焚订阅保护。',
    metaDescription:
      'SSRDOG 高端专线测评：轻量 ¥105/季起（150GB/月），深港 IEPL 专线，最高 500Mbps，AnyTLS 协议，订阅阅后即焚保护。2026 年 4 月起取消月付，季付起步；解锁 Netflix、Disney+、ChatGPT；标准档 ¥135/季 300GB/月。第三方资料整理，价格以官网为准。',
    facts: [
      { label: '起步资费', value: '¥105/季（150GB/月）' },
      { label: '物理线路', value: '深港 IEPL 专线' },
      { label: '核心亮点', value: '500Mbps 带宽，AnyTLS 协议，阅后即焚订阅保护' },
      { label: '场景分组', value: '高端专线' },
    ],
    officialUrl: 'https://st2.hosbb.com/#/register?code=gbLC6Z1R',
    billing: '仅季付起',
    monthly: '折合约 ¥35/月',
    related: [
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
      { slug: 'jifeng', blurb: '性价比均衡：¥24.99/月 100GB，BGP 中转 + IPLC 专线。' },
    ],
    riskNote:
      '风险提示：2026-12-08 有节点超时、订阅复制不了、工单不可用的投诉记录；本站未实测其节点，且季付起步，下单请谨慎。',
    searchDescription: '¥105/季 150GB/月，深港 IEPL',
    searchKeywords: 'SSRDOG 105 150GB IEPL AnyTLS',
    cardSuffix: '季付折合约 ¥35/月。',
    plans: [
      { name: '轻量', price: '¥105/季', traffic: '150GB/月', devices: '3 台', speed: '300Mbps' },
      { name: '标准', price: '¥135/季', traffic: '300GB/月', devices: '5 台', speed: '500Mbps' },
    ],
    plansNote: '2026 年 4 月取消月付、季付起步（两站一致）；旧月付版 ¥25/150GB 已停。',
    detail: {
      payment: '支付宝、微信（仅一站明确）。',
      refund: '注册送 3G / 12–24 小时试用（多站一致）；退款说法仅一站（24 小时内无条件退款）且可信度低。',
      unlock: 'Netflix、Disney+、YouTube、ChatGPT（多站一致）；HBO Max、TikTok 两站；Claude 仅一站。',
      protocols:
        'Shadowsocks（多站一致）；2026 年一站称转向 AnyTLS + 专线；官方定制一键客户端（Android、Mac、Windows）+ Clash、Shadowrocket 等；订阅链接阅后即焚（2026 年 6 月更新，一站）。',
      nodes:
        '节点数说法冲突（66+ vs 15+)；地区：香港、台湾、新加坡、日本、美国、英国、韩国、加拿大；2022 年成立；线路 IPLC/IEPL 专线。',
      fit: '预算中等、想用季付、看重深港 IEPL 与阅后即焚订阅保护的用户。',
      source: 'third-party',
    },
    offer: { price: 105, period: '季' },
  },
  {
    slug: 'tag',
    name: 'TAG Internet',
    listed: true,
    group: 'top',
    groupLabel: '顶级',
    monthlyValue: 61.67,
    price: '¥185/季起',
    traffic: '250G/月',
    line: '海南-香港 IEPL 专线，全球 100+ 国家冷门节点，原生住宅 IP。',
    description: '顶级：全球 100+ 国家冷门节点漫游王。海南-香港 IEPL 专线，稀缺本地家宽原生 IP。',
    metaDescription:
      'TAG Internet 顶级机场测评：¥185/季起（250G/月），海南-香港 IEPL 专线，全球 100+ 国家冷门节点，原生住宅 IP，250+ 条线路。支持支付宝、微信、USDT；TikTok 不保证可用，仅限中国大陆使用；另有 Silver ¥114/月 500GB/月。第三方资料整理，价格以官网为准。',
    facts: [
      { label: '起步资费', value: '¥185/季（250G/月）' },
      { label: '物理线路', value: '海南-香港 IEPL 专线' },
      { label: '核心亮点', value: '全球 100+ 国家冷门节点，原生住宅 IP' },
      { label: '场景分组', value: '顶级' },
    ],
    officialUrl: 'https://tagss.pro/#/auth/IU7uKdqf',
    billing: '仅季付起',
    monthly: '折合约 ¥61.7/月',
    related: [
      { slug: 'mesl', blurb: '高端专线：¥12.9/月起（年付折合）50G/月，10Gbps。' },
      { slug: 'ssrdog', blurb: '高端专线：¥105/季 150G/月，深港 IEPL。' },
    ],
    searchDescription: '¥185/季 250G/月，海南-香港 IEPL',
    searchKeywords: 'TAG 185 250G IEPL',
    cardSuffix: '季付折合约 ¥61.7/月。',
    plans: [
      {
        name: 'Special',
        price: '¥162/年',
        traffic: '200GB/年',
        devices: '5 台',
        note: '全年总量、手动重置 ¥92/次',
      },
      { name: 'Bronze', price: '¥185/季', traffic: '250GB/月', devices: '10 台' },
      { name: 'Silver', price: '¥114/月', traffic: '500GB/月', devices: '10 台' },
      { name: 'Gold', price: '¥219/月', traffic: '999GB/月', devices: '10 台' },
      { name: 'Team', price: '¥658/月', traffic: '3000GB/月', devices: '30 台' },
      { name: '私人节点定制', price: '¥999/月起', traffic: '1TB/月', note: '每月 1TB' },
    ],
    plansNote:
      '各来源价格相差 ¥5–10/档，以 2026 年更新的 jichangce.com 为最新；Special 的 200GB 是全年总量，不是每月重置。',
    detail: {
      payment: '支付宝、微信、USDT（多站一致；USDT 有手续费）。',
      refund: '不提供退款服务（仅一站）；免费试用未找到。',
      unlock:
        'Netflix、Disney+、Hulu、HBO、DAZN；ChatGPT、Claude、Gemini（多站一致）；TikTok 不保证可用；仅限中国大陆使用，海外及新疆不可用（一站）。',
      protocols:
        'Shadowsocks（多站一致）；电脑与安卓一键专属客户端，iOS 用 Shadowrocket；支持第三方订阅链接与软路由；支持 UDP。',
      nodes:
        '100+ 国家和地区，250+ 条线路（多站一致；另一说法 330+)；地区：香港、日本、新加坡、美国、台湾、韩国、马来西亚、泰国、英国、德国、法国、加拿大、阿根廷、巴西。',
      fit: '需要 100+ 国家冷门节点、原生住宅 IP、预算充足的漫游型用户。',
      source: 'third-party',
    },
    offer: { price: 185, period: '季' },
  },
  {
    slug: 'wgetcloud',
    name: 'WgetCloud',
    listed: true,
    group: 'top',
    groupLabel: '顶级',
    monthlyValue: 79,
    price: '¥79/月起',
    traffic: '160G',
    line: '华为云 BGP + IEPL 专线，企业级 SLA。解锁 Netflix / Disney+ / HBO Max / ChatGPT / Claude。',
    description: '顶级：商务办公与企业级 SLA 标杆。华为云 BGP + IEPL 专线，企业级 SLA 保障，单节点严格限额 400 人。',
    metaDescription:
      'WgetCloud 顶级机场测评：¥79/月起（160G/月），华为云 BGP + IEPL 专线，企业级 SLA 保障，单节点限额 400 人，实测 62 个节点。解锁 Netflix、Disney+、HBO Max、ChatGPT；退款说法两来源矛盾；精品 ¥357/季 270GB/月。价格以官网为准。',
    facts: [
      { label: '起步资费', value: '¥79/月（160G）' },
      { label: '物理线路', value: '华为云 BGP + IEPL 专线，自建骨干 BGP / IEPL 跨境' },
      { label: '核心亮点', value: '企业级 SLA 保障，单节点严格限额 400 人' },
      { label: '解锁能力', value: '全系深度解锁 Netflix、Disney+、HBO Max、ChatGPT、Claude' },
      { label: '适用人群', value: '外贸企业跨境协作、SLA 高可用保障、跨国高频视频会议与核心商务团队' },
    ],
    officialUrl: 'https://invite.wgetcloud.ltd/auth/register?code=3JoxCs',
    related: [
      { slug: 'jifeng', blurb: '性价比均衡：¥24.99/月 100GB，BGP 中转 + IPLC 专线。' },
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
    ],
    searchDescription: '¥79/月 160G，华为云 BGP + IEPL 专线',
    searchKeywords: 'WgetCloud 79 160G BGP IEPL Netflix',
    plans: [
      { name: '基础', price: '¥297/季', traffic: '230GB/月', note: '月付 ¥79/月 160GB' },
      { name: '优质', price: '¥327/季', traffic: '250GB/月', note: '月付 ¥89/月 180GB' },
      { name: '精品', price: '¥357/季', traffic: '270GB/月', note: '月付 ¥99/月 200GB' },
    ],
    plansNote:
      '2026-11-23 最新核对（tuijianvpn）；季付价格多站说法冲突（¥225/¥253/¥281 为更早快照）；3/4/5 指同时在线公网 IP 数；个人套餐禁止多人共享，新疆不可用；2026 年 3 月涨价约 20%。',
    detail: {
      payment: '支付宝（多站一致）；微信、USDT 各仅一站明确。',
      refund: '两来源直接矛盾（7 天退款 vs 不支持转让或退款），未找到；免费试用说法不一。',
      unlock:
        'Netflix、Disney+、ChatGPT 按节点 / 地区而异（多站提到但注明不保证现时可用）；Claude 仅一站；HBO Max 两站；TikTok 仅一站；欧洲节点多数不支持 Netflix。',
      protocols:
        'Trojan（多站一致；2023 年已取消 Shadowsocks、Vmess）；官方定制客户端（Windows、macOS）；第三方 Clash、Shadowrocket、Surge、Quantumult X、v2rayN、Surfboard 一键导入。',
      nodes:
        '实测 62 个节点（2026-09-20）；精品档 19 个地区；线路 BGP 入口 + 亚马逊 Global Accelerator 专线；2021 年开业。',
      fit: '外贸企业跨境协作、需要企业级 SLA 与高并发连接的商务团队。',
      source: 'third-party',
    },
    offer: { price: 79, period: '月' },
  },
];

/** Top 4 精选的展示顺序（扬帆云 2026-12-13 恢复上架后排第四；常量名 TOP3_ORDER 沿用旧名）。 */
export const TOP3_ORDER = ['mesl', 'erwan', 'jifeng', 'yangfan'] as const;

/**
 * 搜索索引里机场条目的现行顺序（按原 search-index.ts 的条目顺序原样保留，
 * 不按折合月价重排，避免搜索结果顺序无故变化）。
 */
export const AIRPORT_SEARCH_ORDER = ['wgetcloud', 'mesl', 'tag', 'ssrdog', 'erwan', 'yangfan', 'jifeng'] as const;

export function getAirportBySlug(slug: string, source: Airport[] = AIRPORTS): Airport | undefined {
  return source.find((a) => a.slug === slug);
}

/** 上架机场：全站展示/计数/路由/索引只认这个集合。下架 = listed 改 false。 */
export function filterListed(source: Airport[] = AIRPORTS): Airport[] {
  return source.filter((a) => a.listed);
}

export const LISTED_AIRPORTS: Airport[] = filterListed();

export function getAirportsSortedByMonthlyValue(source: Airport[] = AIRPORTS): Airport[] {
  return filterListed(source).sort((a, b) => a.monthlyValue - b.monthlyValue);
}

/**
 * 精选区顺序：支持月付的排在前面（组内按折合月价升序），仅年付/季付起步的排在后面（组内同样按折合月价升序）。
 * “支持月付”与精选区 data-monthly 属性一致：没有 billing 字段即支持月付。
 * 首页 ItemList JSON-LD 与 llms.txt 仍用 getAirportsSortedByMonthlyValue()（纯折合月价升序），
 * 那两处声称“升序”，与精选区的月付优先顺序是两回事，别混用。
 * 只含上架机场（listed），下架自动排除。
 */
export function getAirportsForCompare(source: Airport[] = AIRPORTS): Airport[] {
  return filterListed(source).sort((a, b) => {
    const aNonMonthly = a.billing ? 1 : 0;
    const bNonMonthly = b.billing ? 1 : 0;
    if (aNonMonthly !== bNonMonthly) return aNonMonthly - bNonMonthly;
    return a.monthlyValue - b.monthlyValue;
  });
}

export function getGroupCounts(source: Airport[] = AIRPORTS): Record<AirportGroup, number> {
  const counts: Record<AirportGroup, number> = { top: 0, premium: 0, balanced: 0 };
  for (const a of filterListed(source)) counts[a.group] += 1;
  return counts;
}

/** 上架机场里官网核实 / 第三方整理的家数（公告栏、首页 meta 用）。 */
export function getSourceCounts(source: Airport[] = AIRPORTS): { official: number; thirdParty: number } {
  const listed = filterListed(source);
  return {
    official: listed.filter((a) => a.detail.source === 'official').length,
    thirdParty: listed.filter((a) => a.detail.source === 'third-party').length,
  };
}

/** Top 精选只渲染仍上架的成员：下架一家就少一张，不顺延补位（数量可变，标题数字随之派生）。 */
export function getTop3(source: Airport[] = AIRPORTS): { airport: Airport; pick: string; advantage: string }[] {
  return TOP3_ORDER.flatMap((slug) => {
    const airport = getAirportBySlug(slug, source);
    if (!airport || !airport.listed || !airport.top3) return [];
    return [{ airport, pick: airport.top3.pick, advantage: airport.top3.advantage }];
  });
}

/** 同类推荐只保留仍上架的，避免链到已下架的 404 详情页。 */
export function getRelatedAirports(
  airport: Airport,
  source: Airport[] = AIRPORTS
): { airport: Airport; blurb: string }[] {
  return airport.related.flatMap((r) => {
    const target = getAirportBySlug(r.slug, source);
    if (!target || !target.listed) return [];
    return [{ airport: target, blurb: r.blurb }];
  });
}

export function getAirportSearchEntry(airport: Airport): AirportSearchEntry {
  // 中文名直接拼（尔湾云机场测评），拉丁名中间留空格（WgetCloud 机场测评）——与现行搜索索引一致。
  const title = /[㐀-鿿]/.test(airport.name) ? `${airport.name}机场测评` : `${airport.name} 机场测评`;
  return {
    title,
    description: airport.searchDescription,
    href: `/reviews/airport/${airport.slug}/`,
    keywords: airport.searchKeywords,
  };
}

/** 榜单/卡片起步价展示：优先 displayPrice（如 MESL 年付折合月价），否则真实起步价。 */
export function getAirportDisplayPrice(airport: Airport): string {
  return airport.displayPrice ?? airport.price;
}

/** 索引页卡片描述 = 对比区线路文案 + 月价后缀（仅 MESL、SSRDOG 有后缀）。 */
export function getAirportCardDescription(airport: Airport): string {
  return airport.line + (airport.cardSuffix ?? '') + (airport.riskNote ? ` ${airport.riskNote}` : '');
}
