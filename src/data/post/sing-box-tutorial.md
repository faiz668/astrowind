---
publishDate: 2026-07-31T00:00:00Z
title: '2026最新 sing-box 使用教程快速入门篇'
excerpt: '2026最新 sing-box 通用代理客户端使用教程快速入门篇。支持 Windows/macOS/Android/iOS 全平台，提供各版本正版下载地址、机场订阅导入、自定义分流规则及 TUN 虚拟网卡模式配置指南。'
image: '/images/tutorials/sing-box-tutorial/banner.jpg'
imageAlt: 'sing-box 从入门到精通'
category: 'tutorials'
tags:
  - Windows
  - macOS
  - Clash
---

## 2026最新 sing-box 使用教程快速入门篇

sing-box 是一款全平台的网络代理软件客户端，在 Windows、iOS、Android、macOS 都有相应的图形客户端，支持 Hysteria、Shadowsocks、Trojan、VLESS、VMess 等几乎所有主流代理协议。通过本文所掌握的技巧，能快速方便配置代理协议进行代理访问。
![sing-box 从入门到精通](/images/tutorials/sing-box-tutorial/banner.jpg)
---

## 简介

Sing Box 是一款新兴的网络代理工具，被誉为网络代理平台的"瑞士军刀"。它与其他知名的网络代理工具如 v2ray 和 Clash 相比较，提供了更加丰富的协议支持和灵活的配置选项。Sing-Box 是 iOS 平台上少数免费的代理应用。

### 优势

- **丰富的协议支持**：支持 Shadowsocks、VMess、Trojan、Naive、Hysteria、Hysteria2、ShadowTLS、TUN、Redirect、TProxy、Socks、HTTP、VLESS-Reality 等众多协议
- **易于安装与管理**：提供一键安装便利，可以通过简单的命令行操作或 GUI 图形界面快速部署
- **高度定制的路由功能**：允许用户根据需要设置复杂的路由规则，有效管理网络流量
- **适用于全平台**：支持 macOS、Windows、Linux、Android 和 iOS 平台
- **图形界面客户端**：提供了官方及第三方图形界面客户端，简化配置和管理

---

## 下载安装

### 官网下载

sing-box 官方提供全平台客户端下载，官网下载地址：[https://sing-box.sagernet.org/zh/clients/](https://sing-box.sagernet.org/zh/clients/)

### GitHub 官方下载

sing-box GitHub 仓库下载地址：[https://github.com/SagerNet/sing-box/releases](https://github.com/SagerNet/sing-box/releases)，新手建议下载稳定版本（标记为 `Latest` 的版本）。当前最新稳定版为 **v1.13.14**。

### 全平台下载表格

| 操作系统     | 最新版文件名                                                                     | 下载地址                                                                                                                     | 说明                               |
| ------------ | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Windows      | sing-box-1.13.14-windows-amd64.zip                                               | [下载 Windows x64](https://github.com/SagerNet/sing-box/releases/download/v1.13.14/sing-box-1.13.14-windows-amd64.zip)       | Windows 10+ x64 压缩包（含 GUI）   |
| Windows      | [sing-box-1.13.14-windows-386.zip](http://sing-box-1.13.14-windows-386.zip/)     | [下载 Windows x86](https://github.com/SagerNet/sing-box/releases/download/v1.13.14/sing-box-1.13.14-windows-386.zip)         | Windows 10+ x86 压缩包             |
| Windows      | [sing-box-1.13.14-windows-arm64.zip](http://sing-box-1.13.14-windows-arm64.zip/) | [下载 Windows ARM64](https://github.com/SagerNet/sing-box/releases/download/v1.13.14/sing-box-1.13.14-windows-arm64.zip)     | Windows ARM64 压缩包               |
| macOS        | sing-box-1.13.14-darwin-arm64.tar.gz                                             | [下载 macOS ARM64](https://github.com/SagerNet/sing-box/releases/download/v1.13.14/sing-box-1.13.14-darwin-arm64.tar.gz)     | macOS 11+ Apple Silicon 安装包     |
| macOS        | sing-box-1.13.14-darwin-amd64.tar.gz                                             | [下载 macOS x64](https://github.com/SagerNet/sing-box/releases/download/v1.13.14/sing-box-1.13.14-darwin-amd64.tar.gz)       | macOS Intel 芯片安装包             |
| Android      | SFA-1.13.14-arm64-v8a.apk                                                        | [下载 Android ARM64](https://github.com/SagerNet/sing-box/releases/download/v1.13.14/sing-box-1.13.14-android-arm64-v8a.apk) | Android 5.0+ ARM64 设备            |
| Android      | SFA-1.13.14-universal.apk                                                        | [下载 Android 通用](https://github.com/SagerNet/sing-box/releases/download/v1.13.14/sing-box-1.13.14-android-universal.apk)  | Android 5.0+ 通用安装包            |
| iOS / iPadOS | App Store                                                                        | [App Store 下载](https://apps.apple.com/app/sing-box/id6450537598)                                                           | 国区暂无，需非大陆区 Apple ID 下载 |
| Linux        | sing-box_1.13.14_linux_amd64.deb                                                 | [下载 Linux DEB x64](https://github.com/SagerNet/sing-box/releases/download/v1.13.14/sing-box_1.13.14_linux_amd64.deb)       | Debian/Ubuntu 系统安装包           |

> **iOS 用户注意**：sing-box 是 iOS 平台上少有的免费客户端，支持 iOS、iPadOS、macOS 和 Apple TV。需使用非大陆区 Apple ID（美区/港区等）从 App Store 下载。

---

## Windows 客户端配置教程

> [!CAUTION]
> 目前已知会影响 sing-box 客户端正常工作的软件有：**360 桌面助手/虚拟桌面、卡巴斯基及其他 VPN 代理工具**，配置前请先退出此类软件。360 和 Windows Defender 可能出现报毒误杀，请提前关闭或加白名单。

### 第一步：下载并安装

1. 下载 `sing-box-1.13.14-windows-amd64.zip` 压缩包
1. **必须解压到文件夹**后再运行（直接双击压缩包内的 exe 会导致后续步骤失败）
1. 备注：此版本要求 CPU 至少为 64 位

### 第二步：导入订阅地址

1. 打开 sing-box 客户端，点击左侧菜单 `快速开始`
1. 将机场订阅地址粘贴进 **Remote Url** 输入框中
1. 点击 `保存`，客户端会自动从订阅地址拉取节点列表

> 如果保存后出现 **subscription update fail** 黄色错误提示，请手动转到 `订阅` 标签页点击 `更新订阅`

### 第三步：启动代理

1. 返回主界面，点击 `启动连接` 按钮
1. 360 等安全软件提示"有程序正在修改系统代理"时，务必选择 **允许**
1. 出现连接成功提示后，即可开始使用

### 常见问题：启动内核失败

如果点击启动后无反应，尝试以下方法：

1. 确保已更新到最新的客户端版本
1. 转到 `订阅` 标签页，手动更新订阅成功后再尝试启动

---

## iOS / iPadOS 配置教程

### 下载安装

1. 打开 App Store，切换到**非中国大陆区** Apple ID（推荐美区/港区）
1. 搜索 `sing-box` 并免费下载
1. 首次打开时需允许添加 VPN 配置

### 导入订阅

1. 打开 sing-box App，点击底部 `Profiles`
1. 点击右上角 `➕` 按钮，选择 **Add Profile**
1. Type 选择 `Remote`，粘贴机场订阅 URL 地址
1. 建议开启 **自动更新** 选项，防止节点过期
1. 点击保存后，返回 Dashboard 点击开关开启连接

### 选择节点与模式

1. 点击顶部 **Group** 可以切换节点组，选择需要的节点
1. 点击 Dashboard 中的 `Rule` 可切换出站模式：

- **Rule（规则）**：根据规则分流，国内直连、国外走代理（推荐）
- **Global（全局）**：所有流量走代理
- **Direct（直连）**：所有流量不走代理

---

## Android 配置教程

### 下载安装

1. **Google Play**（推荐）：搜索 `sing-box` 或访问 [Play Store 页面](https://play.google.com/store/apps/details?id=io.nekohasekai.sfa)
1. **GitHub 直接下载**：访问 [sing-box Releases](https://github.com/SagerNet/sing-box/releases) 下载 APK 文件

### 导入订阅

1. 打开 sing-box App，点击底部 `Profiles`
1. 点击右上角 `➕`，选择 **New Profile**
1. Type 选择 `Remote`，粘贴机场订阅 URL
1. 开启 **自动更新** 后点击 `Create`

### 启动连接

1. 返回 Dashboard，点击中间的 **启动/Stop** 按钮开启 VPN
1. 首次开启时系统会弹出 VPN 权限请求，点击 **允许**
1. 状态栏出现 VPN 标志即代表连接成功

---

## macOS 配置教程

### 下载安装

1. 访问 [GitHub Releases](https://github.com/SagerNet/sing-box/releases) 下载对应芯片版本的 `.tar.gz` 文件
1. 解压后将 `sing-box` 拖入应用程序文件夹
1. 首次运行需在"系统设置 → 隐私与安全"中允许运行

### 导入订阅

与 Windows/iOS 类似，点击 `快速开始`，粘贴订阅 URL 并保存。
---

## 常见问题

### 支持哪些代理协议？

支持 HTTP、Hysteria、Hysteria2、Naive、Reality、Shadow-TLS、Shadowsocks、Shadowsocks-2022、Snell、SOCKS、SSH、Trojan、TUIC、VLESS、VLESS-Reality、VMess、WireGuard、XHTTP 等代理协议。

### 启动后显示内核失败怎么办？

1. 确认已更新到最新版本
1. 手动到"订阅"页面更新订阅后重试
1. 检查是否有其他代理软件冲突（360、卡巴斯基等）

### iOS 版本找不到 App Store？

需要在非大陆区 Apple ID 的 App Store 中搜索 `sing-box`。可参考教程免费自行注册：👉 [2026美区 Apple ID 注册与激活全流程教程 (免海外手机与信用卡)](/article/how-to-register-us-apple-id/)。

> [!TIP] **节点选型与连接优化建议**
> 客户端仅作为本地网络代理引擎，其实际测速带宽、晚高峰稳定性与流媒体/ChatGPT 解锁能力，完全取决于后端节点的线路质量：
>
> - 🚀 **追求极致稳定（4K秒开/低延迟）**：推荐搭配物理 IPLC/IEPL 专线，参阅 👉 [2026年第一梯队顶级专线机场测评指南](/reviews/airport/)
> - 💰 **追求多设备兼容与高性价比**：参阅 👉 [2026年高质量第二梯队机场推荐清单](/reviews/airport/)

---

## 🔗 延伸阅读

- [2026年第一梯队顶级专线机场测评指南](/reviews/airport/)
- [Clash Verge Rev 详细使用教程](/article/clash-verge-rev-tutorial/)
- [v2rayN 详细使用教程](/article/v2rayn-tutorial/)
