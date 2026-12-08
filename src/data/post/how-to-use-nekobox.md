---
publishDate: 2026-12-08T00:00:00Z
title: 'NekoBox 教程：安卓导入订阅、选节点与 TUN 模式'
excerpt: 'NekoBox 是安卓上的免费代理客户端，基于 sing-box 内核，协议全、规则细，支持 VLESS、Trojan、Hysteria2。本文讲怎么从 GitHub 下 APK、导入订阅、选节点、开 TUN 模式、设分流规则，以及订阅更新失败怎么办。'
category: 'tutorials'
tags:
  - nekobox
  - 教程
author: 'jichang.world'
image: '~/assets/images/tutorials/nekobox/nekobox-banner.webp'
imageAlt: 'NekoBox 四屏界面总览'
---

NekoBox 是安卓上的免费代理客户端，基于 sing-box 内核，协议支持最全：VLESS、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、WireGuard 都能用。代价是选项多，默认设置不一定合你意。本文讲安装、订阅导入、节点选择和 TUN 模式。

## NekoBox 是什么？

NekoBox 是安卓专用的免费代理客户端，基于 sing-box 内核，协议覆盖最广，分流规则能写得很细。

它和 V2RayNG 的区别在内核：NekoBox 用 sing-box，协议多、规则强，适合要精细控制的人；V2RayNG 用 Xray，界面简单，粘贴链接就能用。只要一两个节点，V2RayNG 更省事；要混协议、写细规则，选 NekoBox。注意两点：一是它只支持安卓，没有电脑版；二是 Google Play 上的版本自 2024 年 5 月起被第三方控制，不是开源版，别从 Play 下。

## 怎么下载安装 NekoBox？

去 GitHub 发布页下载 APK，认准 MatsuriDayo/NekoBoxForAndroid 仓库。别从第三方网站下安装包。

步骤：

1. 去 NekoBox 的 GitHub 发布页，按手机架构下载 APK：2018 年后的手机基本都是 arm64-v8a，拿这个；老手机拿 armeabi-v7a；不确定就拿 universal 通用版，文件大一点但肯定能装。
2. 在手机上打开 APK 安装。系统提示禁止安装未知应用时，点设置，允许这一次。
3. 装完打开 NekoBox，第一次会弹 VPN 连接请求，点允许。这个权限是让它能接管手机流量，没有它连不上网。

![NekoBox 四屏界面总览](/images/tutorials/nekobox/nekobox-overview.webp)

装完先做两个初始设置：进设置，开“把系统 DNS 用作直连 DNS”；再把“订阅最低 TLS 版本”设成 1.3。老手机设成 1.2。设完再导入订阅，少踩坑。

## 怎么导入节点订阅？

订阅链接从机场用户中心复制，在 NekoBox 里新建订阅分组粘贴进去，等更新完节点就出来了。

步骤：

1. 登录机场用户中心，复制订阅链接。以[尔湾云](/reviews/airport/erwan/)为例，在用户中心找到订阅链接并复制；[扬帆云](/reviews/airport/yangfan/)、[MESL](/reviews/airport/mesl/)和[疾风云](/reviews/airport/jifeng/)也是同样的位置。
2. 打开 NekoBox，点左上角菜单，进分组，点新建分组。

![NekoBox 分组菜单](/images/tutorials/nekobox/nekobox-group-menu.png)

3. 分组类型选订阅，粘贴订阅链接，开强制解析和自动更新，保存，等更新完成。

![NekoBox 分组添加与更新](/images/tutorials/nekobox/nekobox-groups-connect.jpg)

4. 也可以直接粘贴单条节点链接：复制 `vless://`、`vmess://`、`trojan://` 链接，选从剪贴板导入。别手打，43 位公钥打错一个字符就连不上。

![NekoBox 从剪贴板导入节点](/images/tutorials/nekobox/nekobox-clipboard-import.webp)

5. 如果节点列表是空的，先看订阅链接有没有复制全，再看下面订阅更新失败那一节。

NekoBox 认的订阅格式很宽：Clash、V2Ray、Shadowsocks、sing-box 格式都能导，导入时会自动转成它自己的格式。

## 节点怎么选、怎么连？

在代理列表里点一个节点，再点主页的启动按钮，状态栏出现 VPN 图标就是连上了；速度慢就换个节点。

步骤：

1. 点代理，进节点列表，点一个节点选中。
2. 回到主页，点启动按钮，等几秒。
3. 手机状态栏出现 VPN 或钥匙图标，说明已经连上。
4. 打开浏览器随便开个国外网站，能打开就是通了。

选节点先测延迟：长按节点能测单个，批量测能一次测完全部。没结果说明那个节点不通，换一个。延迟低不代表一定快，晚高峰还得看稳不稳定。

## TUN 模式怎么开？

NekoBox 默认就是 TUN 模式，虚拟网卡接管全系统流量；想只让部分应用走代理，去路由设置里按应用分流。

TUN 模式是 NekoBox 的默认状态，不用另开。它的好处是全部流量都走代理，游戏、命令行这些不认系统代理的应用也能走。要注意两点：

- **IPv6**：服务器不支持 IPv6 就把它关掉，不然部分应用会优先走 v6 然后超时，看起来像“某些 App 特别慢”。
- **后台保活**：安卓电源管理会冻住它。去系统设置里给 NekoBox 关掉电池优化，在最近任务里锁定它，别把前台服务通知划掉。通知在，代理才一直在。

分流规则在路由设置里，从上往下匹配，命中第一条就停。常用顺序：局域网直连 → 广告拦截 → 特定服务走指定节点 → 国内域名直连 → 其余走代理。注意特定服务那条要放在国内直连前面，不然国内 CDN 命中的域名会先被直连，分流就失效了。

## 订阅更新失败怎么办？

订阅地址本身也要走代理才能拉到，先手动连一个能用的节点再更新；链接过期、复制不全也是常见原因。

- **链接过期**：去机场用户中心重新复制一条新链接，旧链接换了套餐或到期会失效。
- **链接复制不全**：订阅链接很长，复制时别漏了头尾，粘贴后检查是不是以 http 开头。
- **网络不通**：先手动连一个能用的节点，再点更新订阅。Wi-Fi 不行换流量试试。
- **订阅地址变了**：有的机场会换订阅域名，去官网看最新链接。
- **App 太旧**：版本太老可能不支持新格式，去 GitHub 下个新版再试。NekoBox 不会自动更新，新版要自己去 GitHub 下来装，设置会保留。

如果上面都排除了还是失败，把订阅链接粘贴到浏览器里打开，能下载到一串字符说明链接本身没问题，问题在客户端设置上。

## 常见问题

**NekoBox 和 V2RayNG 哪个好？**

看你要什么。只要一两个节点、越简单越好，V2RayNG。协议要全、规则要细、想混着用，NekoBox。两个都免费，都是安卓上的好工具。

**NekoBox 能装电脑上吗？**

不能，它只支持安卓。同一个家族的电脑版叫 NekoRay，但已经停更了。电脑上用 Hiddify 或 Clash Verge Rev，订阅链接是通用的。

**后台掉线怎么办？**

安卓电源管理冻住它了。关电池优化、锁最近任务、留着前台通知，三个都做了还掉，去厂商的自启动管理里把它加白名单。

**NekoBox 还更新吗？**

更新放缓了，官方仓库已归档，但 App 本身能正常用，订阅和节点都不受影响。介意更新频率的可以看 Hiddify。

**节点延迟高怎么办？**

先换个地区再试，香港、日本一般最快；再看是不是晚高峰，晚高峰普遍慢；最后检查订阅是不是过期了。
