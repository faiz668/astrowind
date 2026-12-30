// VPS 与 IP 供应商数据：榜单 2026-12-21 核查，RackNerd/腾讯云轻量/Decodo/Webshare
// 四家 2026-12-27 按单商家页复核同步。价格为未登录标价，来源等级逐条标：
// 官网实查 / 第三方转述 / 商家自报。活动价随时变，下单以结账页为准。
export const VPS_IP_CHECKED_AT = '2026-12-21';

export interface VpsDeal {
  name: string;
  plan: string;
  price: string;
  note: string;
  source: string;
  url: string;
  detailHref?: string;
}

// 国外 VPS：年付低价与月付性价比两类。
export const FOREIGN_VPS: VpsDeal[] = [
  {
    name: 'CloudCone',
    plan: '2核1GB/30GB SSD/4TB流量，洛杉矶',
    price: '$28/年，圣诞特价称 $13.59/年',
    note: '能捡到十几美元年付的机器；只有美国机房，活动库存下单页确认。支持支付宝（先充值）',
    source: '官网实查常规价，特价为第三方转述',
    url: 'https://cloudcone.com/vps/',
  },
  {
    name: 'RackNerd',
    plan: '1核1GB/20GB SSD/3TB流量，多机房',
    price: '$21.99/年，2GB $35.99/年',
    note: '续费同价；普通国际线路，不是优化线路；第三方转述支持支付宝，下单页确认',
    source: '官网特价页未登录实查 2026-12-27',
    url: 'https://racknerd.com/specials',
    detailHref: '/vps/racknerd/',
  },
  {
    name: 'BuyVM',
    plan: '512MB/10GB SSD/不限流量',
    price: '$24/年，1GB $3.50/月',
    note: '不限流量是卖点；常缺货，512MB 跑面板都勉强',
    source: '官网实查',
    url: 'https://www.buyvm.net/kvm-dedicated-server-slices',
  },
  {
    name: 'OVHcloud',
    plan: '2核4GB/40GB NVMe/无限流量500Mbps',
    price: '$4.54/月起',
    note: '大厂，带抗攻击和周备份；亚太机房限流量，超了降速',
    source: '官网实查',
    url: 'https://www.ovhcloud.com/en/vps/',
  },
  {
    name: 'Contabo',
    plan: '4核8GB/100GB SSD/200Mbps',
    price: '€5.76~6.40/月（不含税）',
    note: '同价内存最大，跑多个容器划算；共享CPU性能有波动',
    source: '官网帮助页转述',
    url: 'https://contabo.com/en/vps/',
  },
  {
    name: 'HostHatch',
    plan: '存储型 1核1GB/1TB硬盘/2.5TB流量',
    price: '$5/月，NVMe 2GB $4/月',
    note: '大盘备份最划算，欧洲机房多；入门盘小，客服极简',
    source: '第三方转述官网',
    url: 'https://hosthatch.com/',
  },
  {
    name: 'GreenCloudVPS',
    plan: '年付特价 2核4GB/35GB/4TB，东京/新加坡/香港等',
    price: '特价 $25/年，月付 $6/月起',
    note: '亚太机房加支付宝；特价库存轮换，不退款',
    source: '第三方转述',
    url: 'https://greencloudvps.com/',
  },
  {
    name: 'Hetzner',
    plan: '2核4GB/40GB NVMe/20TB，欧洲',
    price: '€5.99/月（不含税）',
    note: '纸面性价比最高，但核查时便宜线全线无货；注册风控严',
    source: '官网实查无货，价格第三方转述',
    url: 'https://www.hetzner.com/cloud/',
  },
];

// 国内云：首年补贴价为主，续费是关键。
export const DOMESTIC_VPS: VpsDeal[] = [
  {
    name: '阿里云 ECS 经济型e',
    plan: '2核2G/3M固定带宽/40G盘',
    price: '99元/年',
    note: '续费同价到2029年，这批里最硬；改配置失去同价资格',
    source: '第三方12月整理官网活动',
    url: 'https://www.aliyun.com/',
  },
  {
    name: '腾讯云轻量',
    plan: '2核2G/4M/50G盘/300GB月流量',
    price: '99元/年',
    note: '活动规则至2026-12-30已过期，12-31官网未延期（页面仍挂卡片）；68/99元档勿当现价，下单以结账页为准',
    source: '68/99元档第三方12-19转述，活动规则官网复查 2026-12-31（未延期）',
    url: 'https://cloud.tencent.com/act/pro/lhsale',
    detailHref: '/vps/tencent-lighthouse/',
  },
  {
    name: '阿里云轻量',
    plan: '2核2G/40G盘/200Mbps峰值共享',
    price: '38元/年秒杀，68元/年直购',
    note: '纯新用户限1台，次年约459元，不支持同价续费',
    source: '第三方12月整理',
    url: 'https://www.aliyun.com/',
  },
  {
    name: '华为云 Flexus L',
    plan: '2核2G/2M/40G盘/100GB月流量',
    price: '36元/年首年',
    note: '从未买过华为云的新客限1台，每日秒杀，续费按官网价',
    source: '第三方12-19核官网活动',
    url: 'https://www.huaweicloud.com/',
  },
  {
    name: '京东云轻量',
    plan: '2核2G/3M/40G盘/200GB月流量',
    price: '68元/年秒杀，398元/3年',
    note: '新人限1台；长用优先3年档，省得第二年跳价',
    source: '第三方12月官网实查整理',
    url: 'https://www.jdcloud.com/',
  },
];

export interface IpDeal {
  name: string;
  type: string;
  price: string;
  note: string;
  source: string;
  url: string;
  detailHref?: string;
}

// 国外 IP 供应商：住宅轮换 / 静态住宅 / 机房。
export const FOREIGN_IP: IpDeal[] = [
  {
    name: 'Decodo（原Smartproxy）',
    type: '住宅轮换/静态住宅/机房',
    price: '住宅 $4/GB按量，包月3GB $11.25起',
    note: '小额起步；3天试用与14天退款互斥，二选一',
    source: '官网住宅定价页未登录实查 2026-12-27，税前另加VAT',
    url: 'https://decodo.com/proxies/residential-proxies/pricing',
    detailHref: '/ip/decodo/',
  },
  {
    name: 'Webshare',
    type: '机房/静态住宅/住宅轮换',
    price: '住宅1GB $3.50/月起，机房100个 $2.99/月起',
    note: '机房IP便宜量大；静态住宅低价档是共享IP，看清再买',
    source: '官网定价页未登录实查 2026-12-27',
    url: 'https://www.webshare.io/pricing',
    detailHref: '/ip/webshare/',
  },
  {
    name: 'IPRoyal',
    type: '住宅轮换/静态住宅/机房',
    price: '住宅1GB $7.35，流量不过期',
    note: '用量不稳选它，流量不会过期作废；小量单价不便宜',
    source: '第三方12月复读官网',
    url: 'https://iproyal.com/pricing/',
  },
  {
    name: 'Proxy-Seller',
    type: '住宅/静态住宅/机房IPv4·IPv6',
    price: '住宅1GB $3.50，美国静态IP约$3/月',
    note: '标题价是批量价，单买看订单页；住宅流量30天过期',
    source: '官网与第三方订单表',
    url: 'https://proxy-seller.com/',
  },
  {
    name: 'Oxylabs',
    type: '住宅/静态住宅/机房+采集API',
    price: 'Starter $15/月起，住宅 $5/GB起',
    note: '企业级，合规和工具链完整；个人小量偏贵',
    source: '官网定价页',
    url: 'https://oxylabs.io/pricing',
  },
  {
    name: 'Bright Data',
    type: '住宅/静态住宅/机房/移动+采集API',
    price: '住宅 $8/GB按量，包月 $499起',
    note: '池子最大，住宅要企业资质人工审核；个人基本用不上',
    source: '第三方11月复读官网',
    url: 'https://brightdata.com/',
  },
];

// 国内 IP 服务商：短效/隧道/独享为主，采集场景。
export const DOMESTIC_IP: IpDeal[] = [
  {
    name: '青果网络',
    type: '国内短效/隧道/独享，全球HTTP池',
    price: '短效27元/万IP起，隧道360元/月起',
    note: '全球池仅限大陆以外网络环境，国内机器直连不适用',
    source: '官网资讯页',
    url: 'https://www.qg.net/',
  },
  {
    name: '快代理',
    type: '国内短效/隧道/长效独享，海外住宅',
    price: '隧道约306~360元/月，短效48~80元/万IP',
    note: '购买需实名；资质为商家自报，未独立核验',
    source: '第三方转述官网价',
    url: 'https://www.kuaidaili.com/',
  },
  {
    name: '站大爷',
    type: '国内短效/隧道/独享IP池',
    price: '短效150元/月起，隧道450元/月',
    note: '独享池是可重拨动态池，不是永久固定IP；住宅属性商家标称',
    source: '第三方转述购物车价',
    url: 'https://www.zdaye.com/',
  },
  {
    name: '芝麻代理',
    type: '动态代理/长效IP',
    price: '动态约360元/月起',
    note: '静态低价说法未核实，下单前在官网确认共享还是独享',
    source: '第三方整理',
    url: 'https://www.zhimaruanjian.com/',
  },
  {
    name: '品易云',
    type: '动态/静态/隧道，流量计费',
    price: '流量计费10元/GB起（转述）',
    note: '池规模和可用率全为商家自报，套餐细则未核实',
    source: '第三方对比文转述',
    url: 'https://http.py.cn/',
  },
];
