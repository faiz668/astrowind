---
publishDate: 2026-09-28T00:00:00Z
updateDate: 2026-12-14T00:00:00Z
title: 'FlClash 安卓教程 2026：APK 下载安装、导入订阅与节点选择'
excerpt: 'FlClash 安卓教程：开源代理客户端 Android 版，导入机场 Clash 订阅即可使用。本文讲 APK 下载安装、添加订阅、规则与全局模式、后台保活设置，以及装不上、导入失败、启动后断网等常见问题排查。'
image: '/images/tutorials/flclash-android/step-01-config.png'
imageAlt: '进入页面后，点击“配置”'
category: 'tutorials'
tags:
  - 客户端教程
  - FlClash
  - Android
---

## FlClash 安卓版是什么？

FlClash 是基于 Mihomo（Clash Meta）核心的开源代理客户端，安卓版和 Windows、macOS 版界面一致。把机场给的 Clash 订阅链接导入，选节点、点启动，手机流量就走节点。它本身不提供节点，速度取决于你买的机场线路，还没有订阅的先看[精选机场测评](/reviews/airport/)。电脑端用法看 [FlClash 全平台教程](/article/flclash-tutorial/)。

安装包优先从官方 GitHub Release 下载（[chen08209/FlClash](https://github.com/chen08209/FlClash/releases)），选 `android-arm64-v8a` 的 APK，绝大多数近几年的安卓手机都是这个架构。代理类应用被杀毒软件误报很常见，但不要因此卸载杀毒或安装来路不明的改版，认准官方来源即可。

## 手机，平板，下载

👉 [小飞机网盘](https://share.feijipan.com/s/Ck5jwkfH)（此网盘无需挂代理，大陆网络可以直接打开）推荐手机and平板下载
👉 [蓝奏云网盘](http://wwaoz.vovo2.com/iPiJd3z2q8af)（此网盘无需挂代理，大陆网络可以直接打开）推荐手机and平板下载

## 模拟器版本下载

👉 [小飞机网盘](https://share.feijipan.com/s/UJb6HJCk)（此网盘无需挂代理，大陆网络可以直接打开）
👉 [蓝奏云网盘](http://wwaoz.appddo.com/iPZfZ3qwjqhe)（此网盘无需挂代理，大陆网络可以直接打开）

## 使用教程

下载完毕后，我们直接安装，安装后，我们在手机桌面找到 FlClash 打开并且运行
进入页面后，点击“配置”
![进入页面后，点击“配置”](/images/tutorials/flclash-android/step-01-config.png)
在点击“添加配置”
![在点击“添加配置”](/images/tutorials/flclash-android/step-02-add-profile.png)
选择"URL" 通过URL获取
![选择“URL”通过 URL 获取](/images/tutorials/flclash-android/step-03-fetch-url.png)
然后去你机场的用户中心主页拷贝订阅链接（各家位置类似，都在用户中心或订阅页；机场还没选的看[精选机场测评](/reviews/airport/)）
![然后去主页面拷贝订阅链接](/images/tutorials/flclash-android/step-04-copy-subscription.png)
这里点击“开启订阅”订阅将在5分钟内关闭，所以需要在5分钟内完成添加
![这里点击“开启订阅”，订阅将在 5 分钟内关闭](/images/tutorials/flclash-android/step-05-enable-subscription.png)
![开启订阅](/images/tutorials/flclash-android/step-06-enable-subscription-detail.png)
点击①这里，粘贴刚刚复制的URL，点击提交！
![点击①这里，粘贴刚刚复制的 URL，点击提交！](/images/tutorials/flclash-android/step-07-paste-url.png)
等待配置下载完成，下载完成后我们选择它。
![等待配置下载完成，下载完成后选择它](/images/tutorials/flclash-android/step-08-select-profile.png)
点击仪表盘，选择全局模式，点击三角形启动！
![点击仪表盘，选择全局模式，点击三角形启动！](/images/tutorials/flclash-android/step-09-dashboard-start.png)
第一次连接启动会有提示，选择允许！
![第一次连接启动会有提示，选择允许！](/images/tutorials/flclash-android/step-10-allow-vpn.png)
提示给予网络权限，选择，确定，确定！
![提示给予网络权限，选择，确定，确定！](/images/tutorials/flclash-android/step-11-network-permission.png)
点击“代理”，选择自己需要的节点
![点击“代理”，选择自己需要的节点](/images/tutorials/flclash-android/step-12-choose-node.png)
再次返回仪表盘，这里国家变了就是连上了
![再次返回仪表盘，这里国家变了就是连上了](/images/tutorials/flclash-android/step-13-connected.png)

## 关键设置说明

### 规则模式和全局模式选哪个？

- **规则模式**：国内应用直连、国外应用走节点，日常用这个，省流量也快。
- **全局模式**：全部流量走节点。某个应用在规则模式下打不开时，切全局验证是不是分流规则的问题，验证完切回规则模式。

上面截图里选的是全局模式，第一次连通后建议切回规则模式日常使用。

### 后台保活：防止锁屏后断连

安卓厂商的省电策略会杀后台，FlClash 被杀就会断连。连上后做两件事：

1. 在系统设置的应用管理里，把 FlClash 的电池策略设为不限制（各品牌叫法不同，找「电池优化白名单」或「允许后台运行」）。
2. 允许 FlClash 自启动，并给它通知权限。通知栏常驻的连接提示不要划掉，它是保活的一部分。

### 和其他 VPN 类应用冲突

安卓同一时间只能开一个 VPN。手机上装了其他代理或 VPN 应用时，先关掉那个再启动 FlClash，否则会启动失败或反复弹权限请求。

## FlClash 安卓版和 ClashMeta for Android 有什么区别？

内核都是 Mihomo，同一条订阅都能用。FlClash 界面和电脑版一致，手机电脑一套操作；ClashMeta for Android 是安卓原生界面，设置项更细。只用安卓选哪个都行，手机电脑一起用选 FlClash。其他安卓客户端如 [v2rayNG](/article/how-to-use-v2rayng/)、[NekoBox](/article/how-to-use-nekobox/) 偏向单节点和通用订阅，机场给 Clash 订阅时优先 FlClash 这类 Clash 系客户端。

## 常见报错排查

### APK 装不上或提示解析失败

- 多半是架构选错：近几年手机选 `arm64-v8a`，很老的 32 位手机才选 `armeabi-v7a`。
- 下载不完整也会解析失败，删掉重新下载一次。
- 系统拦截未知来源安装时，到设置里允许当前浏览器或文件管理器安装应用，装完可以关回去。

### 导入订阅失败或节点列表为空

- 确认复制的是机场后台的 Clash 订阅链接，不是通用订阅，格式不对会导入失败。
- 链接复制不全也会失败，重新复制再粘贴。有些机场的订阅开启后有时效，复制完马上导入。
- 导入时先关掉其他代理应用，确认手机本身能上网再重试。

### 点了启动却没网

- 先在「代理」里换一个节点，单个节点失效最常见。
- 确认 VPN 权限弹窗点了允许，被拒的话到系统设置的应用权限里重新给。
- 切到直连或关掉 FlClash 验证手机网络本身正常，再回规则模式排查。

---

## 常见问题

**订阅链接怎么加？**

打开 FlClash 点“配置”→“添加配置”→选 URL，把机场主页复制的订阅链接粘贴进去提交，下载完选中它。

**开启订阅后多久内要完成添加？**

5 分钟内。订阅开启后 5 分钟就关闭，所以复制好链接马上粘贴提交，别拖。

**怎么确认连上了？**

先在“代理”里选好节点，再回仪表盘点三角启动；仪表盘上国家变了就是连上了。

**FlClash 安卓版锁屏后就断连怎么办？**

是系统省电杀后台。把 FlClash 加入电池优化白名单、允许自启动和通知权限，方法见上文「后台保活」一节。

**日常用规则模式还是全局模式？**

规则模式。国内应用直连、国外走节点；全局只在排查某个应用打不开时临时切。

**FlClash 安卓版免费吗？节点从哪来？**

客户端免费开源，节点要自己买机场订阅导入，选机场看[精选机场测评](/reviews/airport/)。
