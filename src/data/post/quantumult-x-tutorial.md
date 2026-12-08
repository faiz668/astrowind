---
publishDate: 2026-12-08T00:00:00Z
title: 'Quantumult X 教程：iOS 导入订阅、选节点与运行模式'
excerpt: 'Quantumult X 是 iOS 上功能最强的代理客户端，付费下载，规则和脚本都能自己改。本文讲怎么购买、导入机场订阅、选节点、切运行模式，以及订阅更新失败怎么办。'
category: 'tutorials'
tags:
  - quantumult-x
  - 教程
author: 'jichang.world'
image: '~/assets/images/tutorials/quantumult-x/quantumultx-banner.png'
imageAlt: 'Quantumult X 已连接主界面'
---

Quantumult X，俗称圈 X，是 iOS 上功能最强的代理客户端。付费下载，规则分流、重写、脚本都能自己改，适合愿意花点时间折腾的人。本文讲购买、订阅导入、节点选择和运行模式。

## Quantumult X 是什么？

Quantumult X 是 iOS 上的付费代理客户端，规则和脚本是它的强项，分流能做到很细。

它和小火箭的区别：小火箭开箱即用，装好就能用；圈 X 上手要花点时间，但规则、重写、脚本全都能自己改，后期不用换工具。只想粘贴订阅就不管了，选小火箭；想精细控制流量，选圈 X。注意两点：一是它是付费 App，二是国区 App Store 下不到，要用境外 Apple ID 买。没有境外号的，先注册一个再来。

## 怎么下载 Quantumult X？

在 App Store（境外区）搜索购买下载；没有境外号先注册一个，别从第三方渠道下载。

步骤：

1. 先确认手头有个境外 Apple ID。没有的话注册一个，注册过程要用到境外地址和电话。共享账号只能下免费应用，圈 X 是付费的，买不了，别指望共享号。
2. 只在 App Store 里切换账号，别动 iCloud 里登录的账号。
3. 打开 App Store，搜索 Quantumult X，确认开发者是 Cross Utility Ltd，图标是深蓝底上三片蓝色叶子，点价格购买下载。

![Quantumult X App Store 下载页](/images/tutorials/quantumult-x/quantumultx-appstore.jpg)

4. 下完打开，首页顶部显示 Stopped，右上角开关是关的。下面三张卡片是节点、过滤规则、重写规则，都是空的。第一次连的时候会弹添加 VPN 配置，点允许，按提示验证设备密码。

![Quantumult X 首次添加 VPN 配置](/images/tutorials/quantumult-x/quantumultx-vpn-prompt.png)

别从第三方网站下载安装包，iOS 装不了不说，还有安全风险。就走 App Store 这条路。

## 怎么导入节点订阅？

订阅链接从机场用户中心复制，在圈 X 里叫“节点资源”，在设置里添加，粘贴后保存，节点就进来了。

步骤：

1. 登录机场用户中心，复制订阅链接。以[尔湾云](/reviews/airport/erwan/)为例，在用户中心找到订阅链接并复制；[扬帆云](/reviews/airport/yangfan/)、[MESL](/reviews/airport/mesl/)和[TAG](/reviews/airport/tag/)也是同样的位置。注意要拿标着 Quantumult X 的链接，Clash 的 .yaml 链接圈 X 读不了，导进来节点列表是空的。
2. 打开 Quantumult X，点右下角风车图标进设置。

![Quantumult X 主界面](/images/tutorials/quantumult-x/quantumultx-home.png)

![Quantumult X 设置页](/images/tutorials/quantumult-x/quantumultx-settings.png)

3. 点节点资源，再点右上角的添加图标。

![Quantumult X 节点资源列表](/images/tutorials/quantumult-x/quantumultx-resources.png)

4. 资源标签填个能认出来的名字（比如机场名），资源路径里粘贴订阅链接，自动更新默认 48 小时，不用改，点右上角对勾保存。

![Quantumult X 添加节点资源](/images/tutorials/quantumult-x/quantumultx-add-resource.png)

5. 保存后回到列表，新条目出现就说明导进来了，开关要是开着的。点左上角返回，回到主页。

![Quantumult X 复制订阅链接](/images/tutorials/quantumult-x/quantumultx-copy-link.png)

除了粘贴链接，还能粘贴单条节点链接（ss://、vmess://、vless://、trojan://）或扫二维码，效果一样。

## 节点怎么选、怎么连？

在 PROXY 策略组里点一个节点，再打开右上角的开关，连上后状态栏出现 VPN 图标；节点慢就换一个。

步骤：

1. 回到主页，节点卡片里出现一个 PROXY 策略组，点右边的数字展开节点列表。
2. 点一个节点，左边出现蓝色对勾就是选中了。先看延迟，数字越小越快；优先选离你近的地区，比如香港、日本。
3. 打开右上角的开关，等几秒。
4. 手机状态栏出现 VPN 字样，说明已经连上。
5. 打开浏览器随便开个国外网站，能打开就是通了。

![Quantumult X 已连接主界面](/images/tutorials/quantumult-x/quantumultx-connected.png)

PROXY 不是单个节点，是一个策略组，里面是订阅里的全部节点。点进去选中的那个就是当前出口。换节点不用先关开关，直接在组里点另一个就行。

## 运行模式怎么切？

日常用基于规则：国内直连、国外走代理。长按右下角风车图标切模式，切错了国内网站会变慢。

圈 X 有三种运行模式：

| 模式       | 作用                         | 适合场景                     |
| ---------- | ---------------------------- | ---------------------------- |
| 基于规则   | 按规则分流，该走代理的走代理 | 日常使用，推荐               |
| 全部代理   | 所有流量都走节点             | 规则不生效、想全部走代理时   |
| 全部直连   | 所有流量都不走节点           | 排查问题、临时关闭代理       |

切法：长按右下角风车图标，面板里点运行模式，三个风车图标分别是黄色（直连）、三色（基于规则）、蓝色（全部代理）。日常切到基于规则就行。圈 X 自带一套最基本的本地规则，大致是国内 IP 直连、其余走代理，够用了。想自己加规则，以后去设置的过滤规则里加。

国内网站突然变慢或打不开，多半是模式被切到了全部代理。长按风车切回基于规则。

## 订阅更新失败怎么办？

订阅格式不对是最常见原因，拿错 Clash 链接会导进来空列表；链接过期、复制不全也是常见原因。

- **拿错链接**：去机场用户中心找标着 Quantumult X 的链接，Clash 的 .yaml 链接圈 X 读不了。通用订阅多数能读，先试一次。
- **链接过期**：去机场用户中心重新复制一条新链接，旧链接换了套餐或到期会失效。
- **链接复制不全**：订阅链接很长，复制时别漏了头尾，粘贴后检查是不是以 http 开头。
- **网络不通**：先确认手机本身能上网，再去节点资源里手动更新。Wi-Fi 不行换流量试试。
- **App 太旧**：版本太老可能不支持新格式，去 App Store 更新到最新版再试。

订阅默认 48 小时自动更新一次。机场刚刷新了节点想马上用，去设置里的节点资源手动更新那一条就行。

## 常见问题

**Quantumult X 多少钱？**

付费买断，美区 App Store 一次购买。价格偶尔会变，以商店显示为准，别记死一个数字。

**没有境外 Apple ID 怎么办？**

注册一个，过程免费，要用到境外地址和电话。注册好只用来买圈 X，平时还是用自己的号。

**节点延迟高怎么办？**

先换个地区再试，香港、日本一般最快；再看是不是晚高峰，晚高峰普遍慢；最后检查订阅是不是过期了。

**Quantumult X 和小火箭哪个好？**

iPhone 上两个都是好工具。小火箭开箱即用；圈 X 规则和脚本更强，但要花时间学。只想粘贴订阅就不管了，选小火箭；想精细控制流量，选圈 X。
