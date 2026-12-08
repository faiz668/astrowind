---
publishDate: 2026-12-08T00:00:00Z
title: 'Hiddify 教程：全平台导入订阅、选节点与代理模式'
excerpt: 'Hiddify 是免费开源的全平台代理客户端，基于 sing-box 内核。本文讲怎么下载、导入机场订阅、选节点、设系统代理与 VPN 模式，以及订阅更新失败怎么办。'
category: 'tutorials'
tags:
  - hiddify
  - 教程
author: 'jichang.world'
image: '~/assets/images/tutorials/hiddify/hiddify-banner.png'
imageAlt: 'Hiddify 已连接主界面'
---

Hiddify 是免费开源的代理客户端，全平台通用：Windows、macOS、Linux、安卓、iOS 都能装，基于 sing-box 内核。它本身不提供服务器，得配机场订阅链接才能用。本文讲下载、订阅导入、节点选择和代理模式。

## Hiddify 是什么？

Hiddify 是免费开源的代理客户端，基于 sing-box 内核，Windows、macOS、Linux、安卓、iOS 全平台都能装，界面长得一样，换设备不用重新学。

它不提供服务器和节点，只是个客户端。得先有机场订阅链接，导入之后才能连。适合多设备的人：电脑、手机装同一个客户端，一套操作全通用。只用安卓的话，V2RayNG 更轻；只用 iPhone 的话，Shadowrocket 更顺。

## 怎么下载安装 Hiddify？

去官网或 GitHub 发布页下载对应平台的安装包；iOS 走 App Store。别从第三方网站下安装包。

步骤：

1. 去 Hiddify 官网或 GitHub 发布页，按平台下载：Windows 拿 `Hiddify-Windows-Setup-x64.exe`，macOS 拿 `Hiddify-MacOS.dmg`（要 macOS 12 以上），安卓拿 `Hiddify-Android-universal.apk`，Linux 拿 AppImage 或 .deb。
2. Windows 双击安装包走完向导；macOS 把 App 拖进应用程序；安卓打开 APK 安装，提示安装未知应用时允许这一次。
3. iPhone 和 iPad 去 App Store 搜 Hiddify 下载，免费。
4. 第一次打开，选中文和所在地区，点开始。地区影响默认分流，别选错。

![Hiddify 首次启动选语言和地区](/images/tutorials/hiddify/hiddify-first-launch.png)

Windows 装完如果提示缺 MSVCP140.dll，先装微软 Visual C++ x64 运行库再重开。macOS 第一次打开提示无法验证开发者，去系统设置 → 隐私与安全里点仍要打开。

## 怎么导入节点订阅？

订阅链接从机场用户中心复制，在 Hiddify 主页点右上角 +，选剪贴板导入，节点就进来了。

步骤：

1. 登录机场用户中心，复制订阅链接。以[尔湾云](/reviews/airport/erwan/)为例，在用户中心找到订阅链接并复制；[扬帆云](/reviews/airport/yangfan/)、[MESL](/reviews/airport/mesl/)和[疾风云](/reviews/airport/jifeng/)也是同样的位置。
2. 打开 Hiddify，在主页点右上角 +，选剪贴板，复制好的链接会自动识别导入。

![Hiddify 添加订阅：剪贴板导入](/images/tutorials/hiddify/hiddify-add-menu.png)

3. 也可以选手动，填个名字，把订阅地址粘贴进 URL，点添加。
4. 点配置文件，点一下刚导入的订阅选中它，回到主页。
5. 想自动更新订阅，点进配置文件详情，开自动更新，填个间隔（比如 12 小时），保存。

![Hiddify 配置文件列表](/images/tutorials/hiddify/hiddify-profiles.png)

## 节点怎么选、怎么连？

点主页中间的大按钮就是连接；选节点去代理列表里挑，延迟低的优先。

步骤：

1. 确认主页选中的是刚导入的订阅。
2. 点主页中间那个大按钮，等几秒，状态变成已连接。

![Hiddify 已连接主界面](/images/tutorials/hiddify/hiddify-connected.png)

3. 点主页底部代理卡片右边的箭头，进代理列表，选一个节点，蓝色底的就是当前选中的。

![Hiddify 代理列表选节点](/images/tutorials/hiddify/hiddify-nodes.png)

4. 打开浏览器随便开个国外网站，能打开就是通了。连不上就换个节点再试。

选节点的小技巧：先看延迟，数字越小越快；优先选离你近的地区，比如香港、日本；晚高峰节点会变慢，卡了就换一个。

## 代理模式怎么设？

默认系统代理就行；游戏或命令行工具不走代理，就把服务模式切到 VPN。

Hiddify 的服务模式决定流量怎么被接管：

| 模式       | 作用                         | 适合场景                     |
| ---------- | ---------------------------- | ---------------------------- |
| 系统代理   | 只接管认系统代理的应用       | 日常使用，默认推荐           |
| VPN        | 接管全系统流量               | 游戏、命令行工具不走代理时   |
| 仅代理服务 | 只开一个本地代理端口         | 自己给单个应用配代理时       |

改法：主页点底部的快速设置，选系统代理或 VPN。切到 VPN 第一次会装后台服务或让系统授权网络扩展，授权完重连。

分流不用另设。Hiddify 的路由模式默认是规则：国内网站直连，国外网站走代理。想全部走代理，切到全局模式；想全部直连，切到直连模式。

![Hiddify 快速设置：系统代理与 VPN](/images/tutorials/hiddify/hiddify-quick-settings.png)

iPhone 和 iPad 上没有系统代理这个选项，直接就是 VPN 模式。第一次打开会弹添加 VPN 配置，点允许，按提示验证设备密码就行。

![Hiddify iOS 已连接主界面](/images/tutorials/hiddify/hiddify-ios-home.png)

![Hiddify iOS 代理列表](/images/tutorials/hiddify/hiddify-ios-proxies.png)

## 订阅更新失败怎么办？

链接过期、复制不全、网络不通是三大原因，重抄链接、确认订阅有效、换网络再试。

- **链接过期**：去机场用户中心重新复制一条新链接，旧链接换了套餐或到期会失效。
- **链接复制不全**：订阅链接很长，复制时别漏了头尾，粘贴后检查是不是以 http 开头。
- **网络不通**：先确认设备本身能上网，再点更新订阅。Wi-Fi 不行换流量试试。
- **订阅地址变了**：有的机场会换订阅域名，去官网看最新链接。
- **App 太旧**：版本太老可能不支持新格式，去官网或 GitHub 下个新版再试。

如果上面都排除了还是失败，把订阅链接粘贴到浏览器里打开，能下载到一串字符说明链接本身没问题，问题在客户端设置上。

## 常见问题

**Hiddify 和 Clash 有什么区别？**

都是代理客户端。Hiddify 基于 sing-box，全平台界面统一，一个客户端管所有设备；Clash 规则生态更成熟。只用机场订阅的话两个都能用，看你设备多不多。

**Hiddify 免费吗？**

免费，开源。Windows、macOS、Linux、安卓、iOS 全免费下载，不用买。

**一个订阅能几台设备用？**

看机场套餐，有的限 2 台，有的限 5 台。超出限制会连不上，去机场用户中心看套餐说明。

**节点延迟高怎么办？**

先换个地区再试，香港、日本一般最快；再看是不是晚高峰，晚高峰普遍慢；最后检查订阅是不是过期了。
