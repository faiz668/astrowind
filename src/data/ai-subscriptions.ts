// AI 订阅官方价数据源：2026-12-21 核查各家官方定价页/帮助中心（美元，未含税）。
// 查不到官方公开价的写明未公布，不拿第三方说法冒充官方价。
export const AI_PRICE_CHECKED_AT = '2026-12-21';

export interface AiPlan {
  name: string;
  monthly: string;
  annual: string;
  note: string;
}

export interface AiService {
  slug: string;
  name: string;
  officialUrl: string;
  plans: AiPlan[];
  verdict: string;
  articleHref?: string;
}

export const AI_SERVICES: AiService[] = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    officialUrl: 'https://chatgpt.com/pricing',
    plans: [
      { name: 'Go', monthly: '$8/月', annual: '无年付', note: '比免费版额度多，可能带广告' },
      { name: 'Plus', monthly: '$20/月', annual: '无年付', note: '大多数人够用，官方只有月付' },
      { name: 'Pro', monthly: '$100 / $200 / $500/月', annual: '无年付', note: '三档用量，天天重度用才考虑' },
    ],
    verdict: '先订 Plus 月付。官方没有年付优惠，别去买所谓年付低价号。',
    articleHref: '/article/chatgpt-subscription-guide/',
  },
  {
    slug: 'claude',
    name: 'Claude',
    officialUrl: 'https://claude.com/pricing',
    plans: [
      { name: 'Pro', monthly: '$20/月', annual: '$200/年（折合约 $17/月）', note: '唯一能年付省钱的一家' },
      { name: 'Max', monthly: '$100/月', annual: '无年付', note: '用量是 Pro 的 5 倍' },
      { name: 'Ultra', monthly: '$200/月', annual: '无年付', note: '用量是 Pro 的 10 倍' },
    ],
    verdict: '确定长期用就官网年付 Pro，一年省 $40。先月付试一个月再决定也不亏多少。',
    articleHref: '/article/claude-subscription-guide/',
  },
  {
    slug: 'gemini',
    name: 'Gemini（Google AI）',
    officialUrl: 'https://gemini.google/subscriptions/',
    plans: [
      { name: 'Google AI Plus', monthly: '$4.99/月', annual: '官方未公布年付价', note: '入门档' },
      {
        name: 'Google AI Pro',
        monthly: '$19.99/月',
        annual: '官方未公布年付价',
        note: '原 Gemini Advanced，含 5TB 存储',
      },
      {
        name: 'Google AI Ultra',
        monthly: '$99.99 / $199.99/月',
        annual: '官方未公布年付价',
        note: '用量是 Pro 的 5 倍 / 20 倍',
      },
    ],
    verdict: '天天用 Gmail 和文档的人订 Pro 最划算，存储和 AI 一起买了。',
  },
  {
    slug: 'cursor',
    name: 'Cursor（现为 Grok Build / X 订阅）',
    officialUrl: 'https://cursor.com/pricing',
    plans: [
      { name: 'Plus', monthly: '$8/月', annual: '$80/年', note: '只有自家模型' },
      { name: 'Premium', monthly: '$30/月', annual: '$300/年', note: '新用户对应旧 Pro 的档位' },
      { name: 'Super', monthly: '$100/月', annual: '$1,000/年', note: '每天用 Agent 写代码的人' },
      { name: 'Ultra', monthly: '$200/月', annual: '$2,000/年', note: '用量最高档' },
    ],
    verdict: '旧 Pro $20 已不对新用户卖。写代码先 Premium 年付，折合 $25/月。',
  },
];
