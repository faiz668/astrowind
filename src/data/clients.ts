// 客户端单一数据源：/clients/ 与 /clients/download/ 共用。
// GitHub 款给安装包直链（releases/download/<tag>/<file>，点下直接下文件），2026-12-17 逐条 curl -I 跟随跳转实测 200 且为文件类型；
// 版本写死当前最新版并标注发布日期，releaseUrl 为「全部版本」次要入口。iOS 款走 App Store / 官网。
// Stash 的 App Store 直链实测 404，改用官网 stash.ws；PassWall2 旧仓库已失效，改用 Openwrt-Passwall 组织仓库。
export interface ClientDownload {
  label: string;
  url: string;
}

export interface ClientApp {
  id: string;
  name: string;
  platforms: string;
  group: string;
  description: string;
  downloads: ClientDownload[];
  version?: string;
  updated?: string;
  releaseUrl?: string;
  tutorialUrl: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export const CLIENT_GROUPS = ['桌面（Windows / macOS / Linux）', 'Android', 'iOS', '路由器（OpenWrt）'] as const;

export const CLIENTS: ClientApp[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: 'Windows / macOS / Linux',
    group: '桌面（Windows / macOS / Linux）',
    description: 'Mihomo 内核桌面主力，订阅导入、规则分流、TUN 模式齐全，免费开源。',
    version: 'v2.6.0',
    updated: '2026-12-15',
    downloads: [
      {
        label: 'Windows',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases/download/v2.6.0/Clash.Verge_2.6.0_x64-setup.exe',
      },
      {
        label: 'macOS (Apple 芯片)',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases/download/v2.6.0/Clash.Verge_2.6.0_aarch64.dmg',
      },
      {
        label: 'macOS (Intel)',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases/download/v2.6.0/Clash.Verge_2.6.0_x64.dmg',
      },
      {
        label: 'Linux (deb)',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases/download/v2.6.0/Clash.Verge_2.6.0_amd64.deb',
      },
    ],
    releaseUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    tutorialUrl: '/article/clash-verge-rev-tutorial/',
    image: '/images/tutorials/clash-verge-rev-tutorial/home-traffic.png',
    imageAlt: 'Clash Verge Rev 主界面流量统计截图',
    imageWidth: 1164,
    imageHeight: 906,
  },
  {
    id: 'flclash',
    name: 'FlClash',
    platforms: 'Windows / macOS / Linux / Android',
    group: '桌面（Windows / macOS / Linux）',
    description: '全平台 Mihomo 客户端，界面简洁，一套操作习惯覆盖电脑和安卓，免费开源。',
    version: 'v0.9.7',
    updated: '2026-12-20',
    downloads: [
      {
        label: 'Windows',
        url: 'https://github.com/concord-net/FlClash/releases/download/v0.9.7/FlClash-0.9.7-windows-amd64-setup.exe',
      },
      {
        label: 'macOS (Apple 芯片)',
        url: 'https://github.com/concord-net/FlClash/releases/download/v0.9.7/FlClash-0.9.7-macos-arm64.dmg',
      },
      {
        label: 'macOS (Intel)',
        url: 'https://github.com/concord-net/FlClash/releases/download/v0.9.7/FlClash-0.9.7-macos-amd64.dmg',
      },
      {
        label: 'Android',
        url: 'https://github.com/concord-net/FlClash/releases/download/v0.9.7/FlClash-0.9.7-android-arm64.apk',
      },
      {
        label: 'Linux (deb)',
        url: 'https://github.com/concord-net/FlClash/releases/download/v0.9.7/FlClash-0.9.7-linux-amd64.deb',
      },
    ],
    releaseUrl: 'https://github.com/concord-net/FlClash/releases',
    tutorialUrl: '/article/flclash-tutorial/',
    image: '/images/tutorials/flclash-tutorial/banner.webp',
    imageAlt: 'FlClash 客户端界面截图',
    imageWidth: 1024,
    imageHeight: 576,
  },
  {
    id: 'mihomo-party',
    name: 'Mihomo Party（Clash Party）',
    platforms: 'Windows / macOS / Linux',
    group: '桌面（Windows / macOS / Linux）',
    description: 'Mihomo 内核桌面客户端，配置覆写和规则编辑方便，免费开源。',
    version: 'v2.0.6',
    updated: '2026-12-20',
    downloads: [
      {
        label: 'Windows',
        url: 'https://github.com/mihomo-party-org/clash-party/releases/download/v2.0.6/clash-party-windows-2.0.6-x64-setup.exe',
      },
      {
        label: 'macOS (Apple 芯片)',
        url: 'https://github.com/mihomo-party-org/clash-party/releases/download/v2.0.6/clash-party-macos-2.0.6-arm64.pkg',
      },
      {
        label: 'macOS (Intel)',
        url: 'https://github.com/mihomo-party-org/clash-party/releases/download/v2.0.6/clash-party-macos-2.0.6-x64.pkg',
      },
      {
        label: 'Linux (deb)',
        url: 'https://github.com/mihomo-party-org/clash-party/releases/download/v2.0.6/clash-party-linux-2.0.6-amd64.deb',
      },
    ],
    releaseUrl: 'https://github.com/mihomo-party-org/clash-party/releases',
    tutorialUrl: '/article/mihomo-party-tutorial/',
    image: '/images/tutorials/mihomo-party-tutorial/interface.jpg',
    imageAlt: 'Mihomo Party 主界面截图',
    imageWidth: 800,
    imageHeight: 600,
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    platforms: 'Windows / macOS / Linux',
    group: '桌面（Windows / macOS / Linux）',
    description: 'Xray 内核桌面客户端，协议支持全，适合 VLESS、Trojan 等节点，免费开源。',
    version: '7.25.6',
    updated: '2026-10-11',
    downloads: [
      {
        label: 'Windows',
        url: 'https://github.com/2dust/v2rayN/releases/download/7.25.6/v2rayN-windows-64-desktop.zip',
      },
      {
        label: 'macOS (Apple 芯片)',
        url: 'https://github.com/2dust/v2rayN/releases/download/7.25.6/v2rayN-macos-arm64.dmg',
      },
      { label: 'macOS (Intel)', url: 'https://github.com/2dust/v2rayN/releases/download/7.25.6/v2rayN-macos-64.dmg' },
      { label: 'Linux (deb)', url: 'https://github.com/2dust/v2rayN/releases/download/7.25.6/v2rayN-linux-64.deb' },
    ],
    releaseUrl: 'https://github.com/2dust/v2rayN/releases',
    tutorialUrl: '/article/v2rayn-tutorial/',
    image: '/images/tutorials/v2rayn-tutorial/main-interface.jpg',
    imageAlt: 'v2rayN 主界面节点列表截图',
    imageWidth: 886,
    imageHeight: 693,
  },
  {
    id: 'hiddify',
    name: 'Hiddify',
    platforms: 'Windows / macOS / Linux / Android / iOS',
    group: '桌面（Windows / macOS / Linux）',
    description: 'sing-box 内核全平台客户端，一键连接，新手上手最快，免费开源。',
    version: 'v5.9.15',
    updated: '2026-11-19',
    downloads: [
      {
        label: 'Windows',
        url: 'https://github.com/hiddify/hiddify-app/releases/download/v5.9.15/Hiddify-Windows-Setup-x64.exe',
      },
      { label: 'macOS', url: 'https://github.com/hiddify/hiddify-app/releases/download/v5.9.15/Hiddify-MacOS.dmg' },
      {
        label: 'Android',
        url: 'https://github.com/hiddify/hiddify-app/releases/download/v5.9.15/Hiddify-Android-arm64.apk',
      },
      {
        label: 'Linux (deb)',
        url: 'https://github.com/hiddify/hiddify-app/releases/download/v5.9.15/Hiddify-Debian-x64.deb',
      },
    ],
    releaseUrl: 'https://github.com/hiddify/hiddify-app/releases',
    tutorialUrl: '/article/how-to-use-hiddify/',
    image: '/images/tutorials/hiddify/hiddify-connected.png',
    imageAlt: 'Hiddify 连接成功界面截图',
    imageWidth: 1736,
    imageHeight: 1336,
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    platforms: 'Windows / macOS / Linux / Android / iOS',
    group: '桌面（Windows / macOS / Linux）',
    description: '新一代代理内核本体，协议与规则能力强，适合进阶用户自配，免费开源。',
    version: 'v1.14.11',
    updated: '2026-12-23',
    downloads: [
      { label: 'Windows', url: 'https://github.com/SagerNet/sing-box/releases/download/v1.14.11/SFW-1.14.11-x64.exe' },
      {
        label: 'macOS (Apple 芯片)',
        url: 'https://github.com/SagerNet/sing-box/releases/download/v1.14.11/SFM-1.14.11-Apple.pkg',
      },
      {
        label: 'macOS (Intel)',
        url: 'https://github.com/SagerNet/sing-box/releases/download/v1.14.11/SFM-1.14.11-Intel.pkg',
      },
      {
        label: 'Android',
        url: 'https://github.com/SagerNet/sing-box/releases/download/v1.14.11/SFA-1.14.11-arm64-v8a.apk',
      },
      {
        label: 'Linux (deb)',
        url: 'https://github.com/SagerNet/sing-box/releases/download/v1.14.11/SFL-1.14.11-amd64.deb',
      },
    ],
    releaseUrl: 'https://github.com/SagerNet/sing-box/releases',
    tutorialUrl: '/article/sing-box-tutorial/',
    image: '/images/tutorials/sing-box-tutorial/banner.jpg',
    imageAlt: 'sing-box 客户端示意图',
    imageWidth: 1024,
    imageHeight: 538,
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    platforms: 'Android',
    group: 'Android',
    description: '安卓老牌 Xray 客户端，扫码和剪贴板导入都方便，免费开源。',
    version: '2.3.15',
    updated: '2026-11-01',
    downloads: [
      {
        label: 'Android (arm64)',
        url: 'https://github.com/2dust/v2rayNG/releases/download/2.3.15/v2rayNG_2.3.15_arm64-v8a.apk',
      },
    ],
    releaseUrl: 'https://github.com/2dust/v2rayNG/releases',
    tutorialUrl: '/article/how-to-use-v2rayng/',
    image: '/images/tutorials/v2rayng/v2rayng-interface.jpg',
    imageAlt: 'v2rayNG 主界面截图',
    imageWidth: 720,
    imageHeight: 1612,
  },
  {
    id: 'nekobox',
    name: 'NekoBox',
    platforms: 'Android',
    group: 'Android',
    description: 'sing-box 内核安卓客户端，协议覆盖广，分组管理清晰，免费开源。',
    version: '1.4.2',
    updated: '2026-02-09',
    downloads: [
      {
        label: 'Android (arm64)',
        url: 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases/download/1.4.2/NekoBox-1.4.2-arm64-v8a.apk',
      },
    ],
    releaseUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases',
    tutorialUrl: '/article/how-to-use-nekobox/',
    image: '/images/tutorials/nekobox/nekobox-overview.webp',
    imageAlt: 'NekoBox 主界面截图',
    imageWidth: 905,
    imageHeight: 401,
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    platforms: 'iOS',
    group: 'iOS',
    description: 'iOS 最常用代理客户端，买断制，需外区 Apple ID 下载。',
    downloads: [{ label: '去 App Store 下载', url: 'https://apps.apple.com/app/id932747118' }],
    tutorialUrl: '/article/how-to-use-shadowrocket/',
    image: '/images/tutorials/shadowrocket/shadowrocket-main.jpg',
    imageAlt: 'Shadowrocket 主界面截图',
    imageWidth: 1125,
    imageHeight: 2436,
  },
  {
    id: 'quantumult-x',
    name: 'Quantumult X',
    platforms: 'iOS',
    group: 'iOS',
    description: 'iOS 规则分流强项，脚本与重写生态成熟，买断制，需外区 Apple ID。',
    downloads: [{ label: '去 App Store 下载', url: 'https://apps.apple.com/app/id1443988620' }],
    tutorialUrl: '/article/quantumult-x-tutorial/',
    image: '/images/tutorials/quantumult-x/quantumultx-home.png',
    imageAlt: 'Quantumult X 主界面截图',
    imageWidth: 473,
    imageHeight: 1024,
  },
  {
    id: 'stash',
    name: 'Stash',
    platforms: 'iOS / macOS',
    group: 'iOS',
    description: 'Clash 规则兼容的 iOS 客户端，订阅导入简单，买断制。',
    downloads: [{ label: '去官网下载（App Store）', url: 'https://stash.ws/' }],
    tutorialUrl: '/article/stash-tutorial/',
    image: '/images/tutorials/stash-tutorial/interface-preview.jpg',
    imageAlt: 'Stash 界面预览截图',
    imageWidth: 473,
    imageHeight: 1024,
  },
  {
    id: 'surge',
    name: 'Surge',
    platforms: 'iOS / macOS',
    group: 'iOS',
    description: 'iOS 与 macOS 高端网络工具，规则、抓包、脚本一应俱全，付费订阅。',
    downloads: [{ label: '去官网下载（App Store / Mac）', url: 'https://nssurge.com/' }],
    tutorialUrl: '/article/surge-tutorial/',
    image: '/images/tutorials/surge-tutorial/interface.jpg',
    imageAlt: 'Surge 主界面截图',
    imageWidth: 660,
    imageHeight: 1434,
  },
  {
    id: 'openclash',
    name: 'OpenClash',
    platforms: 'OpenWrt 路由器',
    group: '路由器（OpenWrt）',
    description: 'OpenWrt 上的 Mihomo 插件，软路由全家设备共用一个订阅，免费开源。',
    version: 'v0.48.002',
    updated: '2026-10-12',
    downloads: [
      {
        label: 'OpenWrt (ipk)',
        url: 'https://github.com/vernesong/OpenClash/releases/download/v0.48.002/luci-app-openclash_0.48.002_all.ipk',
      },
      {
        label: 'OpenWrt (apk)',
        url: 'https://github.com/vernesong/OpenClash/releases/download/v0.48.002/luci-app-openclash-0.48.002.apk',
      },
    ],
    releaseUrl: 'https://github.com/vernesong/OpenClash/releases',
    tutorialUrl: '/article/openclash-tutorial/',
    image: '/images/tutorials/openclash/openclash-interface.jpg',
    imageAlt: 'OpenClash 路由器后台界面截图',
    imageWidth: 1200,
    imageHeight: 800,
  },
  {
    id: 'passwall2',
    name: 'PassWall2',
    platforms: 'OpenWrt 路由器',
    group: '路由器（OpenWrt）',
    description: 'OpenWrt 代理插件，节点与分流规则灵活，适合软路由进阶玩法，免费开源。',
    version: '26.12.1-1',
    updated: '2026-12-01',
    downloads: [
      {
        label: 'OpenWrt x86_64 (ipk 包)',
        url: 'https://github.com/Openwrt-Passwall/openwrt-passwall2/releases/download/26.12.1-1/packages_ipk_x86_64.zip',
      },
      {
        label: 'OpenWrt aarch64 (ipk 包)',
        url: 'https://github.com/Openwrt-Passwall/openwrt-passwall2/releases/download/26.12.1-1/packages_ipk_aarch64_generic.zip',
      },
    ],
    releaseUrl: 'https://github.com/Openwrt-Passwall/openwrt-passwall2/releases',
    tutorialUrl: '/article/passwall2-tutorial/',
    image: '/images/tutorials/passwall2-tutorial/interface.jpg',
    imageAlt: 'PassWall2 路由器后台界面截图',
    imageWidth: 1200,
    imageHeight: 800,
  },
];
