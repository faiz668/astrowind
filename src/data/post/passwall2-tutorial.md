---
publishDate: 2026-07-31T00:00:00Z
updateDate: 2026-12-23T00:00:00Z
title: 'PassWall 2 详细使用教程与软路由配置指南 (2026最新版)'
excerpt: '2026最新 PassWall 2 详细使用教程与软路由配置指南。针对 OpenWrt 固件提供 PassWall 2 插件安装、机场节点批量添加、自动切换备份节点、TCP/UDP 分流设置，实现全家设备高速无感跨境访问。'
image: '/images/tutorials/passwall2-tutorial/banner.jpg'
imageAlt: 'PassWall2 从入门到精通'
category: 'tutorials'
tags:
  - PassWall2
  - 客户端教程
  - 路由器
---

## 2026最新 PassWall2 使用教程快速入门篇

PassWall2 是 OpenWrt 软路由系统下的科学上网代理软件客户端，OpenWrt安装包名为 passwall2 ，相比较 PassWall 功能更强大且支持多种代理协议，如 Brook、GOST、Hysteria、Hysteria2、Naive、Reality、Shadow-TLS、Shadowsocks、Shadowsocks-2022、ShadowsocksR、Trojan、TUIC、VLESS、VLESS-Reality、VLESS-Visison、VLESS-XTLS、VMess、WireGuard、XHTTP 等代理协议。通过本文2026最新 PassWall2 使用教程快速入门篇所掌握的技巧，能快速方便配置代理协议进行代理访问。
![PassWall2 从入门到精通](/images/tutorials/passwall2-tutorial/banner.jpg)

---

## 简介

PassWall2 是 OpenWrt 软路由系统下的科学上网代理软件客户端，OpenWrt软件包名为：`luci-app-passwall2`。

---

## 界面预览

![PassWall2 主界面](/images/tutorials/passwall2-tutorial/interface.jpg)

---

## PassWall2下载

### 官网下载

**PassWall2官网**下载地址：[https://github.com/Openwrt-Passwall/openwrt-passwall2/releases](https://github.com/Openwrt-Passwall/openwrt-passwall2/releases) 新手使用建议下载稳定版本，即版本号后标记为 `Latest` 的版本。

---

## 节点服务器

节点服务器即软件中的节点列表(单台服务器)和节点订阅(订阅地址链接)，在使用之前，首先需要添加一个 PassWall2节点 即服务端才能使用代理上网功能。

### 免费节点

由于软件支持HTTP、Hysteria、Hysteria2、Shadowsocks (SS)、ShadowsocksR (SSR)、sing-box、Socks5、Trojan、TUIC、V2Ray、WireGuard、Xray等代理协议，如需**免费节点**可以使用搜索引擎搜索。

### 收费节点

免费节点资源少或者觉得免费节点不稳定的话可以考虑购买收费节点。推荐使用全专线 IPLC 机场，技术小白建议购买机场，无需编写配置文件，直接导入节点订阅地址链接即可使用。
👉 **最新高速机场推荐榜单**：请参阅 [2026年第一梯队顶级专线机场测评指南](/reviews/airport/)，包含了支持 IPLC 专线与全解锁的优质机场。

---

## 添加节点

作为快速入门篇教程，本文主要讲述从节点订阅地址方式添加节点，主要有三个步骤，分别是复制节点订阅地址、导入节点订阅地址、开启系统代理。

### 步骤一：复制节点订阅地址

一般主流的服务商都会直接提供节点订阅地址链接，直接复制服务商提供的地址即可，如下图所示：
![订阅地址界面一](/images/tutorials/passwall2-tutorial/subscription-example-01.jpg)
![订阅地址界面二](/images/tutorials/passwall2-tutorial/subscription-example-02.jpg)

### 步骤二：导入节点订阅地址

点击菜单栏的 `节点订阅`，随后在最底部点击 `添加` 按钮，如下图所示：
![PassWall2 添加节点订阅地址链接](/images/tutorials/passwall2-tutorial/add-subscription.jpg)
在添加节点订阅页面，在 `订阅备注` 处输入机场名称，在 `订阅网址` 处粘贴从步骤一复制的节点订阅地址，开启自动更新订阅打【✔】随后点击保存并应用，如下图所示：
![PassWall2 填写具体节点订阅信息](/images/tutorials/passwall2-tutorial/add-subscription-detail.jpg)

### 步骤三：开启系统代理

点击主菜单的 `节点列表`，可以看到之前添加的所有服务器列表，选择一个合适的服务器节点，点击使用即可，如下图所示：
![PassWall 节点服务器列表](/images/tutorials/passwall2-tutorial/node-list.jpg)
最后点击主菜单的基本设置，可以看到 Core 显示运行中，节点服务器就是上图选择的节点，代表开启系统代理成功，如下图所示：
![PassWall2 系统代理状态](/images/tutorials/passwall2-tutorial/status-ok.jpg)
开启系统代理后，打开浏览器，先打开一个无痕窗口访问 Google，访问正常说明代理配置无误！

---

## 常见问题

### 支持哪些协议？

支持HTTP、Hysteria、Hysteria2、Shadowsocks (SS)、ShadowsocksR (SSR)、sing-box、Socks5、Trojan、TUIC、V2Ray、WireGuard、Xray等代理协议。

### 订阅怎么添加？

三步：复制机场订阅地址，到菜单栏“节点订阅”点“添加”，填订阅备注和订阅网址、勾上自动更新订阅保存；再去“节点列表”选一个节点点使用。

### 怎么确认代理开成功了？

看主菜单基本设置里 Core 显示运行中、节点是选好的那个；再开无痕窗口访问 Google，能打开就是配对了。

> [!TIP] **节点选型与连接优化建议**
> 客户端仅作为本地网络代理引擎，其实际测速带宽、晚高峰稳定性与流媒体/ChatGPT 解锁能力，完全取决于后端节点的线路质量：
>
> - 🚀 **追求极致稳定（4K秒开/低延迟）**：推荐搭配物理 IPLC/IEPL 专线，参阅 👉 [2026年第一梯队顶级专线机场测评指南](/reviews/airport/)
> - 💰 **追求多设备兼容与高性价比**：参阅 👉 [2026年高质量第二梯队机场推荐清单](/reviews/airport/)

---

## 🔗 延伸阅读

- [2026年第一梯队顶级专线机场测评指南](/reviews/airport/)
- [OpenClash 详细使用教程](/article/openclash-tutorial/)
- [Clash Verge Rev 详细使用教程](/article/clash-verge-rev-tutorial/)
