---
publishDate: 2026-07-31T00:00:00Z
updateDate: 2026-12-23T00:00:00Z
title: 'Stash 详细使用教程与节点配置指南 (2026最新版)'
excerpt: '2026最新 Stash 详细使用教程与节点配置指南。面向 iOS 与 macOS 用户的规则分流客户端，手把手教你非国区 App Store 下载、机场订阅链接导入、分流策略组选择与家庭网络按需连接设置。'
image: '/images/tutorials/stash-tutorial/banner.jpg'
imageAlt: 'Stash 从入门到精通'
category: 'tutorials'
tags:
  - Stash
  - 客户端教程
  - iOS
---

## 2026最新 Stash 使用教程快速入门篇

Stash 是 iOS 系统即苹果手机系统及 macOS 即苹果电脑系统下的代理软件客户端，可完美兼容Clash节点订阅地址，功能强大且支持多种代理协议，如 Direct、HTTP、Hysteria、Hysteria2、Shadowsocks (SS)、ShadowsocksR (SSR)、Snell、Socks5、Trojan、TUIC、V2Ray、WireGuard、Xray 等代理协议。通过本文 2026 最新 Stash 使用教程快速入门篇所掌握的技巧，能快速方便配置代理协议进行代理访问。
![Stash 从入门到精通](/images/tutorials/stash-tutorial/banner.jpg)

---

## 简介

Stash 是一款 iOS/tvOS/macOS 平台基于规则的多协议代理客户端，完全兼容 Clash Premium 配置，支持 Rule Set 规则、按需连接、SSID Policy Group、MitM、HTTP 嗅探、JavaScript 脚本改写等丰富特性，是 Clash 规则在 iOS 平台的最佳选择。

---

## 界面预览

![Stash for iOS 界面预览](/images/tutorials/stash-tutorial/interface-preview.jpg)

---

## Stash 下载

> [!NOTE]{icon="🍎"} **前置准备：美区 Apple ID**
> 该应用已在大陆区 App Store 下架，下载需要登录美区 Apple ID。
> 若暂无海外账号，可参考教程：👉 [2026美区 Apple ID 注册与激活全流程教程 (免海外手机与信用卡)](/article/how-to-register-us-apple-id/) 免费 5 分钟完成。

### 官网下载

**Stash官网**下载地址：[https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)，Stash 只能使用非大陆区苹果 Apple Store 下载，推荐使用美区 Apple ID 登录后在美区 Apple Store 下载。
![Stash App Store 下载](/images/tutorials/stash-tutorial/app-store-download.webp)

### 购买价格

| 区域           | 价格      | 直达                                                                                           |
| -------------- | --------- | ---------------------------------------------------------------------------------------------- |
| 美区 App Store | USD 3.99  | [美区 App Store 下载 Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| 港区 App Store | HKD 32.00 | [港区 App Store 下载 Stash](https://apps.apple.com/hk/app/stash/id1596063349)                  |

---

## 安装教程

直接使用外区 Apple ID 登录 App Store 后，使用搜索功能找到软件直接购买下载安装即可，如下图所示：
![App Store 购买下载安装界面](/images/tutorials/stash-tutorial/app-store-buy.jpg)

---

## 节点服务器

节点即大多数科学上网客户端软件中的服务器，在使用之前，首先需要添加一个 Stash 节点即服务端才能使用代理上网功能。
👉 **最新高速机场推荐榜单**：请参阅 [2026年第一梯队顶级专线机场测评指南](/reviews/airport/)，包含了支持 IPLC 专线与全解锁的优质机场。

---

## 配置文件导入教程

在使用之前，确认已经获得了节点订阅地址或者托管的配置文件，有三种方式可以导入配置文件，分别是从 URL 下载、扫描 QRcode 下载、从文件导入。

### 从 URL 下载（推荐）

软件支持 **Stash订阅链接**、**Clash订阅链接** 直接导入，目前最简单方便的就是从 URL 下载导入配置文件。

1. 点击软件最底部 `设置` 选项卡进入设置页面，点击 `配置文件`：
   ![Stash 配置文件](/images/tutorials/stash-tutorial/profiles.jpg)
1. 在配置列表页面，点击 `从URL下载`：
   ![从 URL 下载](/images/tutorials/stash-tutorial/download-from-url.png)
1. 接着直接在弹出的窗口中输入节点订阅链接：
   ![Stash 从URL下载输入配置文件地址](/images/tutorials/stash-tutorial/download-from-url-enter.jpg)

---

### 扫描 QRcode 下载

软件支持扫描二维码导入节点，在配置列表页面，点击 `扫描 QRcode 下载`：
![Stash 导入配置列表扫描QRcode下载](/images/tutorials/stash-tutorial/scan-qrcode.jpg)

---

### 从文件导入

软件支持从配置文件导入节点，在配置列表页面，点击 `从文件中导入`：
![从文件导入](/images/tutorials/stash-tutorial/import-from-file.png)

---

### 成功导入配置

在通过以上三种方法成功导入配置之后，可以在配置列表页面看到添加的配置文件，点击选择该配置文件：
![Stash 成功导入配置文件](/images/tutorials/stash-tutorial/import-success.jpg)

---

## 使用教程

### 启动代理

在成功添加导入配置文件并选择配置文件之后，点击软件最底部 `首页` 选项卡，可以看到最左上角已启用刚刚添加的配置文件，直接点击右边的 `启动` 按钮即可启用代理：
![Stash 启动代理](/images/tutorials/stash-tutorial/start-proxy.jpg)

### 出站模式

在软件 `首页` 选项卡，可以在最顶部看到出站模式，默认为规则模式，点击 `出站模式` 就可以进行切换：
![Stash 切换出站模式](/images/tutorials/stash-tutorial/outbound-mode.jpg)
软件一共支持三种出站模式：

- **规则模式**：所有请求根据配置文件规则进行分流（推荐）
- **全局模式**：所有请求直接发往代理服务器
- **直连模式**：所有请求直接发往目的地，即不使用代理

### 切换代理节点

点击软件最底部菜单 `策略组` 选项卡，可以看到有很多节点，点击任意节点即可切换代理节点服务器：
![Stash 切换代理](/images/tutorials/stash-tutorial/switch-proxy.jpg)

---

## 常见问题

### 支持哪些协议？

支持 Direct, HTTP, Hysteria, Hysteria2, Shadowsocks (SS), ShadowsocksR (SSR), Snell, Socks5, Trojan, TUIC, V2Ray, WireGuard, Xray 等代理协议。

### 配置文件怎么导入？

三种：从 URL 下载（推荐）、扫描 QRcode 下载、从文件导入。URL 方式是在设置→配置文件里点“从URL下载”，输入订阅链接就行。

### 出站模式选哪个？

默认规则模式，按配置文件分流（推荐）；想全部走代理选全局，排查问题选直连。

> [!TIP] **节点选型与连接优化建议**
> 客户端仅作为本地网络代理引擎，其实际测速带宽、晚高峰稳定性与流媒体/ChatGPT 解锁能力，完全取决于后端节点的线路质量：
>
> - 🚀 **追求极致稳定（4K秒开/低延迟）**：推荐搭配物理 IPLC/IEPL 专线，参阅 👉 [2026年第一梯队顶级专线机场测评指南](/reviews/airport/)
> - 💰 **追求多设备兼容与高性价比**：参阅 👉 [2026年高质量第二梯队机场推荐清单](/reviews/airport/)

---

## 🔗 延伸阅读

- [2026年第一梯队顶级专线机场测评指南](/reviews/airport/)
- [Surge (iOS / macOS) 详细使用教程](/article/surge-tutorial/)
- [Shadowrocket (小火箭) 详细使用教程](/article/how-to-use-shadowrocket/)
