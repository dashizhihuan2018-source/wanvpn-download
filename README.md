# 万能VPN · 小橙梯

[打开网站](https://dashizhihuan2018-source.github.io/wanvpn-download/) · [改造手记](GUIDE.md) · [实测摘要](VERIFY.md)

在熟悉的 Clash Verge 里管理 GPT 并发。沿用订阅和规则，加入并发队列、线路诊断和用量统计。

## 2.6.0 · 26007.3

[下载 macOS 版](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.6.0-26007.3/WanVPN-2.6.0-26007.3-macOS-arm64.zip) · [下载本版对应源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.6.0-26007.3/WanVPN-2.6.0-26007.3-source.zip) · [SHA-256](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.6.0-26007.3/SHA256SUMS.txt)

适用于 Apple Silicon Mac，需自备代理配置。安装包仅有本地临时签名，未经 Apple 公证。请在更换前备份原应用和配置，退出原版后再使用。若系统阻止打开，请保留原版或审阅源码后自行构建。

**软件源码请下载 [WanVPN-2.6.0-26007.3-source.zip](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.6.0-26007.3/WanVPN-2.6.0-26007.3-source.zip)**。GitHub 自动生成的 “Source code” 只有下载页文件。软件源码包内含本版改动、构建脚本、可选的 OpenCodex 适配和上游内核、服务组件源码，解压后从 `先读我.md` 开始。

## 一句话提示词

请改造现有 Clash Verge，保留订阅和规则，为 GPT 多开加入请求分流、无损压缩和自适应并发，上传不限速，实测峰值、均速和超时率。

基于 [Clash Verge Rev 2.6.0](https://github.com/clash-verge-rev/clash-verge-rev/tree/v2.6.0) 的独立社区改版，依 [GPLv3](https://www.gnu.org/licenses/gpl-3.0.html) 分发。各组件保留原有授权，详见源码包的 `wanvpn/NOTICES.md`。

Copyright © 2026 Nankong. 保留所有权利
