---
publishDate: 2026-12-07T00:00:00Z
title: 'Shadowrocket 小火箭教程：导入节点订阅、选节点与分流设置'
excerpt: 'Shadowrocket（小火箭）是 iOS 上的代理客户端。本文讲怎么下载、导入机场订阅、选节点、设全局路由与分流规则，以及订阅更新失败怎么办。'
category: 'tutorials'
tags:
  - shadowrocket
  - 小火箭
  - 教程
author: 'jichang.world'
image: '~/assets/images/tutorials/shadowrocket/shadowrocket-banner.jpg'
imageAlt: 'Shadowrocket 从入门到精通'
---

Shadowrocket，俗称小火箭，是 iOS 上最常用的代理客户端。一次配置，全系统生效，Safari、App、游戏都能走代理。本文讲下载、订阅导入、节点选择和分流设置。

## Shadowrocket 是什么？

Shadowrocket 是 iOS 上常用的代理客户端，付费下载，一次配置全系统生效，下载需要美区 Apple ID。

它是 iPhone 用户用机场的标准选择。支持 Shadowsocks、VMess、VLESS、Trojan 等多种协议，规则分流做得很好。注意两点：一是它是付费 App，二是国区 App Store 下不到，要用美区 Apple ID 去下载。没有美区号的，先注册一个再来。

## 怎么下载 Shadowrocket？

在 App Store（美区）搜索购买下载；没有美区号先注册一个，别从第三方渠道下载。

步骤：

1. 先确认手头有个美区 Apple ID。没有的话[注册一个](/article/how-to-register-us-apple-id/)，注册过程要用到美国地址和电话，随便填个真实格式的就行。
2. 在 iPhone 设置里退出当前 Apple ID，登录美区号。
3. 打开 App Store，搜索 Shadowrocket，购买下载。
4. 下完切回自己的 Apple ID 也行，小火箭已经装好了，不影响使用。

别从第三方网站下载安装包，iOS 装不了不说，还有安全风险。就走 App Store 这条路。

## 怎么导入节点订阅？

订阅链接从机场用户中心复制，在小火箭里点加号选添加订阅，粘贴后点完成，节点就进来了。

> 还没有订阅？iOS 常用这三家：[MESL ¥12.9/月起（年付折合）](/reviews/airport/mesl/)家宽 IP、解锁 Netflix 4K 与 ChatGPT Plus；[尔湾云 ¥24.99/月起](/reviews/airport/erwan/)原生住宅 IP、支持月付；[扬帆云 ¥19.99/月起](/reviews/airport/yangfan/)月付门槛最低。先月付验证晚高峰，再决定续不续。按用途选看[场景页](/scenes/)。

步骤：

1. 登录机场用户中心，复制订阅链接。以[尔湾云](/reviews/airport/erwan/)为例，在用户中心找到订阅链接并复制；[疾风云](/reviews/airport/jifeng/)、[MESL](/reviews/airport/mesl/)和[TAG](/reviews/airport/tag/)也是同样的位置。
2. 打开 Shadowrocket，点右上角加号，选添加订阅。

![Shadowrocket 订阅导入界面](/images/tutorials/shadowrocket/shadowrocket-add-subscribe.jpg) 3. 把订阅链接粘贴进去，点完成。4. 回到首页，下拉刷新，节点列表出现就是成功了。5. 如果节点列表是空的，先看订阅链接有没有复制全，再看下面订阅更新失败那一节。

除了粘贴链接，还可以直接扫机场给的订阅二维码，效果一样。小火箭也支持从剪贴板导入，复制好链接后打开 App 会提示是否导入。

![Shadowrocket 自动更新订阅设置](/images/tutorials/shadowrocket/shadowrocket-subscribe-setting.jpg)

## 节点怎么选、怎么连？

点一个节点选中，再打开顶部的连接开关，连上后状态栏出现 VPN 图标；节点慢就换一个。

步骤：

1. 在节点列表里点一个节点，前面出现对勾就是选中了。
2. 打开顶部那个连接开关，等几秒。
3. 手机状态栏出现 VPN 字样，说明已经连上。
4. 打开浏览器随便开个国外网站，能打开就是通了。

选节点的小技巧：先看延迟，数字越小越快；优先选离你近的地区，比如香港、日本；晚高峰节点会变慢，卡了就换一个。也可以开延迟测试，让小火箭自动测一遍所有节点再挑。

![Shadowrocket 开启代理与VPN授权](/images/tutorials/shadowrocket/shadowrocket-start-server.jpg)

## 全局路由与分流怎么设？

日常用规则模式，只让需要的流量走代理；ChatGPT 配美国节点、流媒体配香港节点，在配置文件里按域名分流。

小火箭的全局路由有几种模式：

| 模式 | 作用                             | 适合场景                        |
| ---- | -------------------------------- | ------------------------------- |
| 规则 | 按配置文件分流，该走代理的走代理 | 日常使用，推荐                  |
| 代理 | 所有流量都走节点                 | 规则不生效、想全部走代理时      |
| 直连 | 所有流量都不走节点               | 排查问题、临时关闭代理          |
| 场景 | 按 Wi-Fi 或蜂窝自动切换          | 回家连 Wi-Fi 自动开，出门自动关 |

![Shadowrocket 全局路由选择](/images/tutorials/shadowrocket/shadowrocket-global-routing.jpg)

分流的具体做法，是在配置文件里按域名分组：

| 场景                      | 走哪个节点 | 说明                                |
| ------------------------- | ---------- | ----------------------------------- |
| ChatGPT、Claude 等 AI     | 美国节点   | 这些服务只认美国 IP，用美国节点最稳 |
| Netflix、Disney+ 等流媒体 | 香港节点   | 香港节点解锁流媒体多，延迟也低      |
| 国内网站、App             | 直连       | 不走代理，速度最快                  |
| 其他国外网站              | 默认节点   | 走选中的节点即可                    |

小火箭自带一套默认规则，装好就能用。想自己改，就去配置里编辑规则，照上面这张表把 ChatGPT 和流媒体分别指到美国和香港节点。改完先测一次，确认走了对的节点再日常用。

![Shadowrocket 主界面与路由设置](/images/tutorials/shadowrocket/shadowrocket-main.jpg)

## 订阅更新失败怎么办？

订阅更新失败多半是链接过期、复制不全或网络问题，重抄链接、检查有效期、换网再更新。

- **链接过期**：去机场用户中心重新复制一条新链接，旧链接换了套餐或到期会失效。
- **链接复制不全**：订阅链接很长，复制时别漏了头尾，粘贴后检查是不是以 http 开头。
- **网络不通**：先确认手机本身能上网，再下拉刷新订阅。Wi-Fi 不行换流量试试。
- **订阅地址变了**：有的机场会换订阅域名，去官网看最新链接。
- **小火箭版本太旧**：版本太老可能不支持新格式，去 App Store 更新到最新版再试。

如果上面都排除了还是失败，把订阅链接粘贴到 Safari 里打开，能下载到一串字符说明链接本身没问题，问题在小火箭设置上。

## 常见问题

**小火箭多少钱？**

App Store 美区售价一般是 2.99 美元，一次买断。价格偶尔会变，以商店显示为准。

**没有美区 Apple ID 怎么办？**

注册一个，过程免费，要用到美国地址和电话。网上有[注册教程](/article/how-to-register-us-apple-id/)，照着走一遍就行。注册好只用来下载小火箭，平时还是用自己的号。

**节点延迟高怎么办？**

先换个地区再试，香港、日本一般最快；再看是不是晚高峰，晚高峰普遍慢；最后检查订阅是不是过期了。

**小火箭和 Clash 哪个好？**

iPhone 上小火箭是首选，规则和稳定性都很好；安卓上用 Clash 或 V2RayNG。两个都是好工具，看你用什么手机。
