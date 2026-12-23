---
publishDate: 2026-07-31T00:00:00Z
updateDate: 2026-12-14T00:00:00Z
title: 'FlClash 教程 2026：下载安装、导入订阅与节点测速（Windows/macOS/Android）'
excerpt: 'FlClash 教程：开源多平台代理客户端，支持 Windows、macOS、Android、Linux。本文讲官方下载、导入机场订阅、规则与全局模式区别、TUN 与系统代理怎么选，以及导入失败、启动后没网、延迟超时等常见报错排查。'
image: '/images/tutorials/flclash-tutorial/banner.webp'
imageAlt: 'FlClash 使用教程'
category: 'tutorials'
tags:
  - Windows
  - macOS
  - Clash
---

## FlClash 使用教程：下载、导入订阅、选节点

FlClash 是基于 Clash Meta（Mihomo）核心的开源代理客户端，一套界面覆盖 Windows、macOS、Android 和 Linux。导入机场订阅、选节点、打开开关就能用。本文讲官方下载、订阅导入、关键设置和常见报错。安卓端单独看 [FlClash 安卓教程](/article/flclash-android/)。
![FlClash 使用教程](/images/tutorials/flclash-tutorial/banner.webp)

---

## FlClash 是什么？

FlClash 用 Flutter 开发，内核是 Mihomo（Clash Meta），所以机场给的 Clash 订阅可以直接导入。界面只有仪表盘、代理、配置、工具几页，设置项比 Clash Verge Rev 少，新手不容易配错。免费开源，代码在 GitHub 上公开。速度快不快取决于你买的节点线路，客户端本身不提供节点。

### 亮点特色

- **全平台兼容**：支持 Windows、macOS、Android、Linux，界面风格高度统一。
- **协议支持**：兼容 VMess、VLESS、Trojan、Shadowsocks、Socks5 等主流协议。
- **易用性**：一键连接，导入订阅链接即可使用。
- **性能**：内置流量统计和节点延迟测试功能，确保连接稳定。

---

## FlClash 官网下载指南

FlClash 的官方下载渠道主要通过 GitHub 仓库提供，避免第三方风险。

### 官方下载表格

| 操作系统 (OS) | GitHub 官方 Release 下载地址                                                                                                                                                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Windows**   | [FlClash-windows-amd64-setup.exe](https://github.com/chen08209/FlClash/releases/download/v0.8.92/FlClash-0.8.92-windows-amd64-setup.exe) / [Zip 绿色版](https://github.com/chen08209/FlClash/releases/download/v0.8.92/FlClash-0.8.92-windows-amd64.zip) |
| **macOS**     | [Apple Silicon (M系列芯片) DMG](https://github.com/chen08209/FlClash/releases/download/v0.8.92/FlClash-0.8.92-macos-arm64.dmg) / [Intel 芯片 DMG](https://github.com/chen08209/FlClash/releases/download/v0.8.92/FlClash-0.8.92-macos-amd64.dmg)         |
| **Android**   | [FlClash-android-arm64-v8a.apk](https://github.com/chen08209/FlClash/releases/download/v0.8.92/FlClash-0.8.92-android-arm64-v8a.apk)                                                                                                                     |
| **Linux**     | [FlClash-linux-amd64.AppImage](https://github.com/chen08209/FlClash/releases/download/v0.8.92/FlClash-0.8.92-linux-amd64.AppImage) / [DEB 安装包](https://github.com/chen08209/FlClash/releases/download/v0.8.92/FlClash-0.8.92-linux-amd64.deb)         |

---

## 配置 FlClash 软件

为了通过 FlClash 实现科学上网，我们需要添加一个有效的代理节点。
还没有订阅的，先看[精选机场测评](/reviews/airport/)选一家，拿到订阅链接再往下导入。

### FlClash 配置步骤

1. 登录你的机场后台，找到 **一键订阅 / 复制 Clash 订阅地址**：
   ![复制订阅地址](/images/tutorials/flclash-tutorial/copy-subscription.png)
1. 打开 FlClash 软件，在左侧菜单中选择 `配置 (Profiles)`，点击右下角 `➕` 号按钮：
   ![FlClash 配置界面](/images/tutorials/flclash-tutorial/profiles-config.webp)
1. 在弹出的窗口中选择 `通过 URL 获取配置文件`：
   ![通过URL获取配置文件](/images/tutorials/flclash-tutorial/fetch-url.webp)
1. 将第一步复制的订阅地址粘贴到 URL 对话框中，点击 `提交`。导入成功后，会在配置页面看到已导入的代理节点列表：
   ![编辑配置](/images/tutorials/flclash-tutorial/edit-profile.webp)
1. 返回主界面，在代理列表里选择节点，点击底部的运行开关启动代理！

---

## 关键设置说明

### 规则、全局、直连怎么选？

- **规则模式**：按订阅里的分流规则走，国内网站直连、国外网站走节点。日常用这个。
- **全局模式**：所有流量都走当前节点。规则不生效、或某个网站在规则模式下打不开时，切全局验证是不是规则的问题。
- **直连模式**：全部不走节点。排查问题时用，先确认不挂代理时网络本身正常。

### TUN 模式和系统代理有什么区别？

- **系统代理**：只接管遵循系统代理设置的应用，浏览器一般没问题，但部分游戏、命令行工具不走系统代理，会绕过节点。
- **TUN 模式**：建一张虚拟网卡接管全部流量，不遵循系统代理的应用也走节点。Windows 上开启 TUN 通常需要管理员权限；开 TUN 后出现断网、局域网设备访问异常，先关 TUN 回到系统代理排查。
- 只用浏览器和常用应用，系统代理够用；要让游戏或全部软件走节点，再开 TUN。

### 订阅自动更新

在配置页可以给订阅设自动更新间隔。机场换节点后旧配置会失效，建议开自动更新，或者连不上时先手动更新一次订阅再排查。更新后选中的节点可能被重置，回代理页重新选一次。

## FlClash 和 Clash Verge Rev、Mihomo Party 有什么区别？

三者内核都是 Mihomo，同一条 Clash 订阅都能导入，区别在平台覆盖和设置深度：

| 客户端          | 平台                           | 特点                                   |
| --------------- | ------------------------------ | -------------------------------------- |
| FlClash         | Windows、macOS、Android、Linux | 界面统一、设置少，手机电脑一套操作     |
| Clash Verge Rev | Windows、macOS、Linux          | 桌面端设置项多，可视化改配置、覆写脚本 |
| Mihomo Party    | Windows、macOS、Linux          | 桌面端，覆写和规则编辑偏进阶           |

手机和电脑想用同一个客户端选 FlClash；只用电脑、想细调规则选 [Clash Verge Rev](/article/clash-verge-rev-tutorial/) 或 [Mihomo Party](/article/mihomo-party-tutorial/)。其他平台客户端见[全平台客户端指南](/article/clients/)。

## 常见报错排查

### 导入订阅失败或节点列表为空

- 先确认复制的是机场后台的 **Clash 订阅链接**，不是通用订阅或单节点链接，格式不对会导入失败或列表为空。
- 链接复制不全（漏了头尾字符）也会失败，重新复制一遍再粘贴。
- 导入时网络本身不通也会失败。先关掉其他代理软件，确认浏览器能打开网页，再重新导入。

### 启动后没网，或只有部分应用能上网

- 先换一个节点。单个节点失效是最常见原因，代理页测速超时或延迟异常的节点直接换掉。
- 浏览器能上、游戏或某个软件不能上，多半是它不走系统代理，开 TUN 模式再试。
- 全部没网时切到直连模式：直连也上不了是本地网络问题；直连正常、规则模式没网，更新订阅或换节点。
- 关掉 FlClash 后浏览器仍打不开网页，可能是系统代理残留。重新打开 FlClash 再正常关闭一次，或到系统网络设置里手动关掉代理。

### 节点延迟显示超时，但其实能用

延迟测试是向测速地址发请求，测速地址被墙或节点不支持该测试方式时就会显示超时，不等于节点不能用。选上节点实际打开网页验证，能打开就不用管测速数字。

### macOS 提示无法打开或来自身份不明的开发者

从 GitHub 下载的安装包没有上架 App Store，首次打开被系统拦截是正常现象。在访达里右键点应用选「打开」，或到系统设置「隐私与安全性」里允许打开。只对官方 Release 下载的包这样做，来源不明的包不要放行。

---

## FAQ 常见问题

### 支持哪些代理协议？

支持 VMess, VLESS, Trojan, Shadowsocks, Shadowsocks-2022, Socks5, HTTP, Hysteria, Hysteria2, TUIC 等协议。

### FlClash 免费吗？

完全免费开源，不收集用户数据，强调隐私保护。

### 导入订阅后怎么开始上网？

回主界面，在代理列表里选节点，点底部的运行开关启动代理。模式保持规则模式即可。

### FlClash 和 Clash Verge Rev 哪个好？

内核一样，速度差别不在客户端。FlClash 胜在手机电脑通用、界面简单；Clash Verge Rev 桌面设置更细。只用电脑选哪个都行，手机加电脑一起用选 FlClash。

### FlClash 安全吗？要不要开 TUN？

开源项目，安装包从官方 GitHub Release 下载即可，不要用网盘里来路不明的改版。TUN 不是必开：只用浏览器开系统代理就够，游戏或不走系统代理的软件需要全流量接管时再开 TUN。

### 订阅更新后节点没了或连不上怎么办？

先回代理页重新选节点，更新可能重置了选择。还是不行就删除该配置、重新用最新订阅链接导入一次，并确认机场套餐没有到期。

> [!TIP] **速度取决于节点，不取决于客户端**
> FlClash 只是本地代理引擎，晚高峰稳不稳、流媒体和 ChatGPT 能不能解锁，看的是机场线路。选机场看[精选机场测评](/reviews/airport/)，协议和线路怎么选看[协议与线路选型指南](/article/protocols/)。

---

## 🔗 延伸阅读

- [精选机场测评](/reviews/airport/)
- [FlClash 安卓教程](/article/flclash-android/)
- [Clash Verge Rev 详细使用教程](/article/clash-verge-rev-tutorial/)
- [Mihomo Party 详细使用教程](/article/mihomo-party-tutorial/)
- [全平台客户端指南](/article/clients/)
