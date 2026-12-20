---
publishDate: 2026-12-07T00:00:00Z
updateDate: 2026-12-20T00:00:00Z
title: 'OpenClash 教程 2026：OpenWrt 安装、订阅导入与分流规则设置'
excerpt: 'OpenClash 教程：OpenWrt 路由器装好插件，全家设备走代理。分步讲安装、订阅导入、节点选择、Fake-IP 与 Redir-Host 区别、分流规则配置，含订阅更新失败、开启后断网、内核下载失败的排查办法。'
category: 'tutorials'
tags:
  - openclash
  - 教程
author: 'jichang.world'
image: '~/assets/images/tutorials/openclash/openclash-banner.jpg'
imageAlt: 'OpenClash 从入门到精通'
---

## OpenClash 是什么？适合哪些人？

OpenClash 把代理做到路由器这一层。手机连上家里 Wi-Fi 就自动走节点，电视、游戏机这些装不了客户端的设备也能用。适合家里设备多、或者有电视和游戏机要走代理的人。如果你只有一台手机要用，直接装手机客户端更简单，不用折腾路由器。

## 安装之前要准备什么？

先确认路由器刷了 OpenWrt、剩余空间够、已经装好依赖，订阅链接提前从机场用户中心复制好。

准备清单：

- 一台已刷 OpenWrt 的路由器，剩余空间建议 20MB 以上。
- 机场订阅链接。去机场用户中心复制 Clash 订阅链接，比如[尔湾云](/reviews/airport/erwan/)、[疾风云](/reviews/airport/jifeng/)、[MESL](/reviews/airport/mesl/)都在用户中心提供订阅链接。
- 路由器的管理地址和密码，能进后台。

## 怎么安装 OpenClash？

去官方发布页下载对应路由器架构的安装包，在路由器软件包页面上传安装，装完在服务菜单里就能看到 OpenClash。

步骤：

1. 确认路由器 CPU 架构，在 OpenWrt 后台的系统信息里看，一般是 aarch64、x86_64 或 arm 系列。
2. 去 OpenClash 官方发布页下载对应架构的安装包（.ipk 文件）。
3. 进路由器后台，在软件包管理里上传这个 .ipk 并安装，也可以用命令行安装。
4. 装完刷新页面，在服务菜单里找到 OpenClash，点进去能看到配置页就是装好了。

如果安装时提示缺少依赖，先装依赖包再装 OpenClash。空间不够就先清掉不用的软件包。

![OpenClash 主界面](/images/tutorials/openclash/openclash-interface.jpg)

## 怎么导入机场订阅链接？

订阅链接从机场用户中心复制，粘贴到 OpenClash 的配置文件订阅里，点更新配置，节点列表就拉下来了。

步骤：

1. 登录机场用户中心，复制 Clash 订阅链接。以[尔湾云](/reviews/airport/erwan/)为例，在用户中心找到订阅链接并复制；[疾风云](/reviews/airport/jifeng/)、[MESL](/reviews/airport/mesl/)也是同样的位置，还没选机场的看[精选机场测评](/reviews/airport/)。
2. 在 OpenClash 里找到配置文件订阅，把链接粘贴进去，保存。

![OpenClash 添加节点订阅地址链接](/images/tutorials/openclash/openclash-config-subscribe.jpg) 3. 点更新配置，等几秒，节点列表出现就是成功了。

![OpenClash 填写具体节点订阅信息](/images/tutorials/openclash/openclash-config-subscribe-add.jpg) 4. 如果节点列表是空的，先看订阅链接有没有复制全，再看下面订阅更新失败那一节。

[疾风云](/reviews/airport/jifeng/)等机场同样在用户中心提供订阅链接，导入方法一样。

![OpenClash 订阅地址界面一](/images/tutorials/openclash/openclash-subscription-02.jpg)

![OpenClash 订阅地址界面二](/images/tutorials/openclash/openclash-subscription-01.jpg)

## 节点怎么选？全局、规则、直连有什么区别？

日常用规则代理，只让需要代理的流量走节点；想全部走代理再切全局，规则出问题先切直连排查。

| 模式     | 作用                                       | 适合场景                   |
| -------- | ------------------------------------------ | -------------------------- |
| 规则代理 | 按规则分流，该走代理的走代理，该直连的直连 | 日常使用，推荐             |
| 全局代理 | 所有流量都走节点                           | 规则不生效、想全部走代理时 |
| 直连     | 所有流量都不走节点                         | 排查问题、临时关闭代理     |

![OpenClash 切换代理模式](/images/tutorials/openclash/openclash-proxy-mode.jpg)

节点选择上，先用自动选择（按延迟测速自动挑最快的），觉得不稳再手动固定一个节点。看视频卡就换个节点再试，节点速度跟时段有关，晚高峰可能比白天慢。

![OpenClash 切换代理节点](/images/tutorials/openclash/openclash-switch-node.jpg)

![OpenClash 开启系统代理](/images/tutorials/openclash/openclash-start-proxy.jpg)

## 分流规则怎么设？

分流就是按域名定规则：ChatGPT 走美国节点、流媒体走香港节点，其余走默认，规则在策略组里配。

常见分流做法：

| 场景                      | 走哪个节点 | 说明                                |
| ------------------------- | ---------- | ----------------------------------- |
| ChatGPT、Claude 等 AI     | 美国节点   | 这些服务只认美国 IP，用美国节点最稳 |
| Netflix、Disney+ 等流媒体 | 香港节点   | 香港节点解锁流媒体多，延迟也低      |
| 国内网站、App             | 直连       | 不走代理，速度最快                  |
| 其他国外网站              | 默认节点   | 走自动选择的节点即可                |

在 OpenClash 的策略组里，给上面每一类建一个规则组，分别指定节点。规则可以按域名匹配，也可以直接用现成的规则集。配完先开 ChatGPT 和流媒体各测一次，确认走了对的节点再日常用。

![OpenClash 控制面板](/images/tutorials/openclash/openclash-dashboard.jpg)

## 关键设置：Fake-IP 和 Redir-Host 选哪个？

OpenClash 的运行模式主要分两种，决定域名怎么解析、分流规则怎么匹配：

| 模式       | 原理简述                             | 适合场景                            |
| ---------- | ------------------------------------ | ----------------------------------- |
| Fake-IP    | 给域名返回一个假 IP，连接时再还原    | 日常推荐，分流匹配准、响应快        |
| Redir-Host | 真实解析域名后再按 IP 和域名规则分流 | 个别应用或游戏在 Fake-IP 下异常时用 |

日常用 Fake-IP。遇到某个游戏连不上、局域网设备访问异常，先切 Redir-Host 验证是不是模式的问题。切换模式后要重启 OpenClash，并让设备重新连接 Wi-Fi 清掉旧的 DNS 缓存。

其他值得留意的设置：

- **自动更新**：订阅和规则集都开自动更新，每天拉一次，避免机场换节点后全家断网。
- **访问控制**：可以指定哪些设备走代理、哪些直连。家里有设备不需要代理（比如国内电视盒子），把它排除掉能少很多问题。
- **IPv6**：路由器开了 IPv6 但代理没接管时，部分流量会绕过节点直连，表现为时好时坏。不会配 IPv6 分流的话，先在路由器上关掉 IPv6 验证。

## OpenClash 和 PassWall2、手机客户端有什么区别？

OpenClash 和 [PassWall2](/article/passwall2-tutorial/) 都是 OpenWrt 路由器插件，区别在内核和配置方式：OpenClash 用 Mihomo 内核、吃 Clash 订阅和规则集；PassWall2 是多内核拼装，单节点和订阅都能加，设置更碎。机场给 Clash 订阅就用 OpenClash。只是一两台手机要用，不用折腾路由器，装手机客户端更简单，见[全平台客户端指南](/article/clients/)。

## 开启后全家断网怎么排查？

按这个顺序来，不要乱改设置：

1. 先把 OpenClash 切到直连或直接停用。恢复上网说明问题在代理配置，不恢复就是路由器或宽带本身的问题。
2. 检查路由器时间和 DNS。时间不对会导致订阅和节点 TLS 校验失败，DNS 解析不了会表现为全部打不开。
3. 更新一次订阅，换一个节点。订阅过期或节点全挂时，规则模式下国外网站会全部超时。
4. 最近改过运行模式的，切回 Fake-IP 并重启 OpenClash。
5. 还不行就看 OpenClash 的运行日志，报错通常会写明是内核没启动、配置解析失败还是 DNS 出错。

另外，首次启用时如果提示内核下载失败，多半是路由器连不上 GitHub。先确认路由器本身能上网，再重试下载；反复失败可以把内核文件下载到电脑，手动上传到路由器对应目录。安装后服务菜单里找不到 OpenClash，先刷新页面清缓存，再确认依赖装齐、安装包架构和路由器一致。

---

## 订阅更新失败怎么办？

订阅更新失败多半是链接过期、格式不对或路由器时间与 DNS 有问题，按链接、时间、网络这三步排查。

- **链接过期**：去机场用户中心重新复制一条新链接，旧链接换了套餐或到期会失效。
- **链接复制不全**：订阅链接很长，复制时别漏了头尾，粘贴后检查是不是以 http 开头。
- **路由器时间不对**：路由器时间差太多会导致 HTTPS 校验失败，去系统设置里开 NTP 自动对时。
- **DNS 有问题**：路由器 DNS 解析不了订阅域名会更新失败，换个 DNS 再试。
- **网络不通**：先确认路由器本身能上网，再点更新配置。

如果上面都排除了还是失败，换个订阅格式再试，或者去机场官网看订阅链接有没有更换。

## 路由器配机场要注意什么？

全家的网都过路由器，流量要用多少先算够，自动更新一定要开，不然机场一换节点，全家一起断网。

- **流量消耗翻倍算**：电视、手机、电脑全走节点，看一小时 4K 视频就是几个 GB。选套餐时流量往大选。倍率就是扣流量时翻倍算，2.0x 的节点用 1GB 扣 2GB，平时优先连 1.0x 的。
- **订阅自动更新**：机场换节点后不更新就是全家断网，订阅和规则集都开每天自动拉一次。
- **按设备分流**：分流就是让不同设备各走各的路。电视固定走能看流媒体的地区，电脑走美国节点用 AI 工具，国内盒子不用走节点，在访问控制里排除掉。场景选法看 [Netflix 机场推荐](/scenes/netflix/)和 [ChatGPT / Claude 机场推荐](/scenes/chatgpt-claude/)。
- **晚高峰**：全家同时用，专线走专用通道，明显稳；便宜档走公共大路，晚上容易全家一起卡。按档位看[晚高峰不卡场景页](/scenes/peak-hours/)。

只是一两台手机要用，不用折腾路由器：iPhone 看 [Shadowrocket 小火箭教程](/article/how-to-use-shadowrocket/)，安卓看 [V2RayNG 教程](/article/how-to-use-v2rayng/)，安装包在[客户端下载页](/clients/download/)。

## 常见问题

**OpenClash 和 Clash 有什么区别？**

Clash 是代理核心，OpenClash 是把它做成 OpenWrt 插件，带图形界面，装在路由器上用。手机和电脑上一般直接用 Clash 的客户端，不用 OpenClash。

**路由器配置低能跑 OpenClash 吗？**

能跑，但节点多、规则多的时候会占内存。内存 128MB 以下的老路由器建议节点数别太多，规则集也别挂太多。

**订阅链接多久更新一次？**

机场换节点时会更新订阅，OpenClash 可以设自动更新，每天自动拉一次就行。手动更新也在配置文件订阅里点一下。

**节点连不上怎么办？**

先换个节点试，再看是不是订阅过期了，最后检查路由器时间和 DNS。单个节点连不上通常是节点本身的问题，换一个就行。

**Fake-IP 和 Redir-Host 到底选哪个？**

日常选 Fake-IP，分流准、响应快。个别游戏或应用异常时切 Redir-Host 验证，切换后重启 OpenClash 并让设备重连 Wi-Fi。

**电视、游戏机怎么走 OpenClash？**

什么都不用装，连上路由器 Wi-Fi 就自动走。想让某台设备固定走某个地区的节点，在策略组里按设备或域名单独建规则；不需要代理的设备用访问控制排除。

**开了 OpenClash 后国内网站变慢怎么办？**

先确认用的是规则模式而不是全局模式，国内流量应该直连。再看分流规则有没有把国内域名误判进代理组，以及路由器性能是否够跑当前规则集，规则太多时低配路由器会明显变慢。协议和线路的区别看[协议与线路选型指南](/article/protocols/)。
