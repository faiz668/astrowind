// 场景页数据：5 个购买意图场景，榜单全部从 airports.ts 真实字段派生。
// 过滤口径写死在 pick 里并在页面明示依据；listed=false 自动排除。
// 文案只写已核实事实（解锁标注、计费周期、线路类型、价格），不编测速与评分。
import { LISTED_AIRPORTS, type Airport } from './airports.ts';

export interface Scene {
  slug: string;
  /** 查询词式标题（title 标签与 H1 共用主体） */
  title: string;
  description: string;
  /** 结论先行的一句话 */
  lead: string;
  /** 场景特有文案（防薄页），每段一句到三句 */
  paragraphs: string[];
  /** 筛选依据，明示给读者 */
  basis: string;
  faqs: { q: string; a: string }[];
  pick: (airports: Airport[]) => Airport[];
  /** 每家入选理由：从真实字段取，不编 */
  reason: (a: Airport) => string;
}

const byMonthly = (list: Airport[]) => [...list].sort((a, b) => a.monthlyValue - b.monthlyValue);
const unlockHas = (a: Airport, kw: string) => a.detail.unlock.includes(kw);

export const SCENES: Scene[] = [
  {
    slug: 'chatgpt-claude',
    title: 'ChatGPT / Claude 机场推荐',
    description:
      '用 ChatGPT、Claude 老弹验证码，多半是 IP 太脏。这页只列官网或资料明确标注解锁 ChatGPT 的机场，带起步价与核实状态，MESL ¥12.9/月起（年付折合）。',
    lead: '结论：先看地址干不干净，再看价格。地址被太多人用过，ChatGPT 就天天弹验证码。下面这几家明确写了能解锁 ChatGPT，Claude 能不能用逐家写清。',
    paragraphs: [
      'ChatGPT 和 Claude 对 IP 的风控比普通网站严得多。机房段 IP 被成千上万人共用，轻则天天弹验证码，重则直接提示地区不支持。换机场前先分清问题出在哪：同一节点换个地区能用，是节点 IP 的问题；所有节点都弹验证，多半是这家 IP 池整体被标记。',
      '原生 IP 和家宽 IP 是这类场景的核心卖点：IP 归属与当地家庭宽带一致，风控评分低。MESL 标 170+ 原生及家宽 IP 且套餐页明确写解锁 ChatGPT Plus，Claude 未标明；TAG 资料称 ChatGPT、Claude、Gemini 均可，属第三方整理未官网核实。两家的证据等级不一样，页面里逐家标了，别混着看。',
      '还有个常见误判：账号本身被风控时，换任何机场都弹验证。先用干净 IP 登录一次、别频繁切换国家，稳定用几天再判断。买之前先月付或短周期验证你常用地区，别一上来年付。',
    ],
    basis: '筛选依据：detail.unlock 明确标注解锁 ChatGPT 的在架机场；Claude 是否标注逐家注明，未标注的不写成支持。',
    faqs: [
      {
        q: '为什么 ChatGPT 一直弹验证码？',
        a: '多半是出口 IP 被风控标记：机房 IP 共用人数多、评分差。换原生或家宽 IP 节点、固定一个地区用，别频繁跳国家。',
      },
      {
        q: '哪家明确支持 Claude？',
        a: '本站数据里 TAG 资料称支持 Claude（第三方整理），MESL 官网只标 ChatGPT Plus、Claude 未标明。未标注不等于不能用，下单前去官网确认。',
      },
      {
        q: 'AI 工具用机场要多快？',
        a: '对话类对带宽要求低，对延迟和 IP 纯净度要求高。晚高峰不卡、IP 不脏，比标称带宽重要。',
      },
    ],
    pick: (list) => byMonthly(list.filter((a) => unlockHas(a, 'ChatGPT'))),
    reason: (a) => a.detail.unlock,
  },
  {
    slug: 'netflix',
    title: 'Netflix 机场推荐',
    description:
      '看 Netflix 要解锁标注和原生 IP，普通节点经常只能看自制剧。这页只列明确标注解锁 Netflix 的机场，带起步价，MESL ¥12.9/月起（年付折合）。',
    lead: '结论：认准明确写了能看 Netflix 的。没写的不是一定不能看，是没人替你试过，买了可能只能看自制剧。',
    paragraphs: [
      'Netflix 的地区库按 IP 归属地走，机房 IP 经常被识别成代理，只能看全球自制剧，片库直接缩水。原生 IP 节点把归属伪装成当地家庭宽带，解锁成功率明显更高。所以看流媒体选机场，第一看解锁标注，第二看有没有原生 IP，带宽排第三。',
      '本站这几家标注口径不同：MESL 套餐页写明解锁 Netflix 4K，官网核实；扬帆云 58 个节点里 16 个标 NF，认准带 NF 的节点连；SSRDOG、TAG、WgetCloud 的解锁说法来自第三方资料，WgetCloud 还注明按节点和地区而异、欧洲节点多数不支持 Netflix。逐家证据等级在表里标明。',
      '4K 播放对晚高峰带宽有硬要求，节点再干净，卡顿也看不下去。专线机场晚高峰更稳；预算有限先月付一家，晚上八九点实测你常看的地区库，再决定续不续。',
    ],
    basis: '筛选依据：detail.unlock 明确标注 Netflix（或节点标 NF）的在架机场；证据等级逐家注明。',
    faqs: [
      {
        q: '为什么 Netflix 只能看自制剧？',
        a: '出口 IP 被识别为代理或机房段，Netflix 把片库限制到全球自制内容。换标了解锁的原生 IP 节点。',
      },
      {
        q: '看 4K 需要多少带宽？',
        a: '单路 4K 约 15–25Mbps，难在晚高峰稳定。专线比公网中转更稳，先月付实测晚高峰。',
      },
      {
        q: '没标注解锁的机场能看吗？',
        a: '可能能，但没验证过。本站只列明确标注的，省得你买完自己试。',
      },
    ],
    pick: (list) => byMonthly(list.filter((a) => unlockHas(a, 'Netflix') || unlockHas(a, 'NF'))),
    reason: (a) => a.detail.unlock,
  },
  {
    slug: 'monthly',
    title: '月付机场推荐',
    description:
      '不想年付押注商家，先月付。这页只列支持月付的机场，¥19.99/月起，带流量与线路，价格官网核实过的逐家标注。',
    lead: '结论：第一次买、或者想换一家的，先月付。下面这几家能按月交，最低 ¥19.99/月，用一个月，晚上不卡再决定续不续。',
    paragraphs: [
      '机场这行跑路是常态，年付省下的钱本质是拿本金押商家信用。月付贵一点，买的是随时能走的自由：晚高峰卡、节点掉、客服消失，下个月换一家就是，损失封顶一个月。',
      '支持月付的这几家里，扬帆云 ¥19.99/月 100GB 门槛最低；尔湾云、疾风云同为 ¥24.99/月 100GB，前者原生住宅 IP，后者全节点 1.0x 透明倍率加 7 天无理由退款；WgetCloud ¥99/月是商务档，企业级 SLA，个人日常用不上这个价。价格与套餐前三家官网登录核实过。',
      '月付验证看三件事：晚高峰八九点卡不卡、你常用地区节点稳不稳、流量倍率扣得透不透明。一个月都过关，再考虑季付年付省钱；有一项不过，换下一家，别将就。',
    ],
    basis: '筛选依据：无 billing 限制字段、支持月付起步的在架机场，按折合月价升序。',
    faqs: [
      {
        q: '月付是不是比年付贵很多？',
        a: '同档月付通常比年付折合贵两到四成。差价买的是止损权：商家出问题最多亏一个月。',
      },
      {
        q: '最便宜的月付是哪家？',
        a: '扬帆云 ¥19.99/月 100GB，官网登录核实。尔湾云、疾风云 ¥24.99/月起。',
      },
      {
        q: '月付用多久可以转年付？',
        a: '用满一个月、晚高峰和常用地区都稳，再转。没验证完别转长周期。',
      },
    ],
    pick: (list) => byMonthly(list.filter((a) => !a.billing)),
    reason: (a) => a.line,
  },
  {
    slug: 'cheap',
    title: '便宜机场推荐',
    description:
      '便宜不等于低质。这页按折合月价列本站最便宜的机场，¥12.9/月起（年付折合），只收稳定高质量，不推荐低价低质量机场。',
    lead: '结论：本站最便宜的是 ¥12.9/月起，这是先交一年摊到每月的价。再便宜的基本是人挤人、晚上卡成 PPT 的，不收。',
    paragraphs: [
      '机场价格有条隐形地板：专线带宽、原生 IP、客服维护都要成本。月价压到十块以下还标大流量，基本靠超售——卖一千份用一百份的带宽，晚高峰必然卡成 PPT，跑路只是时间问题。本站只收录稳定高质量机场，不推荐低价低质量机场，这页的便宜是在这个前提内排的。',
      '按折合月价排：MESL ¥12.9/月起是年付折合，真实起步 ¥155/年 50G/月，长期用划算但要押一年；扬帆云 ¥19.99/月真月付，门槛最低；尔湾云、疾风云 ¥24.99/月；SSRDOG ¥105/季折合 ¥35/月。看价格先分清是真月付还是年付折合，表里逐家标了计费周期。',
      '预算卡得紧的正确顺序：先扬帆云月付起步，晚高峰过关就长期用；确定长期用且流量够，MESL 年付折合最便宜。别为了省几块去买没听过的低价商家，省的钱不够填跑路的坑。',
    ],
    basis: '筛选依据：折合月价 ¥35 以内的在架机场，按折合月价升序；年付/季付折合逐家标注，不冒充月付。',
    faqs: [
      {
        q: '最便宜的机场是哪家？',
        a: '折合月价 MESL ¥12.9/月起，但要年付 ¥155 起；真月付最低是扬帆云 ¥19.99/月。',
      },
      {
        q: '十块以下的机场能买吗？',
        a: '本站不推荐。那个价位多是超售，晚高峰卡顿、跑路风险高，省的钱不值。',
      },
      {
        q: '便宜机场晚高峰卡吗？',
        a: '看线路不看价格标签。专线档晚高峰稳，中转档容易卡；先月付实测再续。',
      },
    ],
    pick: (list) => byMonthly(list.filter((a) => a.monthlyValue <= 35)),
    reason: (a) => (a.billing ? `${a.billing}，${a.monthly ?? ''}。${a.line}` : `支持月付。${a.line}`),
  },
  {
    slug: 'peak-hours',
    title: '晚高峰不卡机场推荐',
    description:
      '晚高峰卡不卡看线路：IEPL/IPLC 专线绕开公网拥堵。这页按专线档位列机场，带起步价与线路类型，不编测速数字。',
    lead: '结论：晚上八九点卡不卡，看走的是哪条路。专线是专用通道，不跟别人挤；便宜档走公共大路，再便宜，晚高峰也容易堵。',
    paragraphs: [
      '晚上八到十一点是全网出海流量最高的时候，公网中转和直连节点都在抢同一条拥堵的国际出口，延迟飙升、丢包、视频降画质。IEPL/IPLC 专线是运营商内网直达，数据不走公共互联网，拥堵时段的差距最明显。这也是专线机场卖得贵的原因——贵在带宽成本，不是品牌溢价。',
      '本站在架的都有专线成分，档位不同：MESL 是 BGP + IPLC/IEPL 加 10Gbps 带宽；TAG 海南-香港 IEPL；WgetCloud 华为云 BGP + IEPL、企业级 SLA；SSRDOG 深港 IEPL；尔湾云、疾风云是 IPLC 加中转混合；扬帆云 LV3 部分 IEPL、LV4 全 IEPL，低档位专线覆盖少。表里按顶级、高端专线、性价比均衡排，线路原文逐家给出。',
      '本站不编测速数字：同一家机场不同地区、不同运营商晚高峰体验能差一倍，别人的测速图参考价值有限。正确验证法是月付或短周期，晚上八九点测你自己的常用节点和地区，卡就换。',
    ],
    basis:
      '筛选依据：在架机场按分组档位（顶级→高端专线→性价比均衡）与折合月价排序，线路类型逐家原文标注；本站未做统一晚高峰测速，不编数字。',
    faqs: [
      {
        q: '为什么白天快、晚上卡？',
        a: '晚高峰国际出口拥堵，公网中转和直连最先受影响。专线走运营商内网，绕开拥堵点。',
      },
      {
        q: '专线机场一定不卡吗？',
        a: '不保证。超售的专线照样卡，地区和运营商也影响体验。先短周期实测自己的晚高峰。',
      },
      {
        q: '预算有限怎么兼顾晚高峰？',
        a: '选带 IPLC 的性价比档月付验证，如尔湾云、疾风云 ¥24.99/月；扬帆云要 LV3 起才有部分 IEPL。',
      },
    ],
    pick: (list) => {
      const rank = { top: 0, premium: 1, balanced: 2 } as const;
      return [...list].sort((a, b) => rank[a.group] - rank[b.group] || a.monthlyValue - b.monthlyValue);
    },
    reason: (a) => a.line,
  },
];

export function getScene(slug: string): Scene | undefined {
  return SCENES.find((s) => s.slug === slug);
}

export function getSceneAirports(scene: Scene): Airport[] {
  return scene.pick(LISTED_AIRPORTS);
}
