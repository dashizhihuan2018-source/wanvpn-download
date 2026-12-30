# 万能VPN · 小橙梯

[打开网站](https://dashizhihuan2018-source.github.io/wanvpn-download/) · [改造手记](GUIDE.md) · [实测摘要](VERIFY.md)

在熟悉的 Clash Verge 里管理 GPT 并发。沿用订阅和规则，加入并发队列、线路诊断和用量统计。

## 2.7.6 · macOS 和 Windows

[下载 macOS 版](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-macOS-arm64.zip) · [下载 Windows x64 版](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-Windows-x64.zip) · [对应源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-source.zip) · [SHA-256](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/SHA256SUMS.txt)

两端沿用本机配置。首页可查看流量、根任务数和 Token 用量，支持日、月统计。队列默认 2 路，最高 100 路。请自备线路和订阅。

- **macOS · Apple Silicon** 使用已实装的 R2 修订，修复首页读取连接数时的等待。完整功能需要 macOS 13 或以上及 Xcode 命令行工具。解压后把万能VPN 移入「应用程序」。仅本地临时签名，未经 Apple 公证。
- **Windows x64 · Clash Verge 增强版** 需原账户已配置默认位置的 [Clash Verge Rev 2.6.0](https://github.com/clash-verge-rev/clash-verge-rev/releases/tag/v2.6.0)、Python 3.12 x64 和 WebView2。无商业签名。完整解压至本机，双击 Install.cmd 并输入 Y。程序先离线自测，再备份配置到本机，安装完成后从开始菜单打开。原客户端和系统服务保留，详细步骤见 [Windows 安装指南](https://dashizhihuan2018-source.github.io/wanvpn-download/#windows)。

先核对校验值并备份。等在途任务结束，完全退出原客户端后再启动新版。切换可能暂时中断连接。请勿同时运行。若系统阻止打开，请保留原版。正式派单需已登录的 Codex CLI 与本机 Git 项目，会发送相关上下文并消耗额度。Windows 的 GPT 选线和派单需要规则模式及唯一的名称含 ChatGPT 的手动分组。

**应用源码请下载 [WanVPN-2.7.6-source.zip](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-source.zip)**。从「先读我.md」开始，内含两个系统的构建步骤、Windows 补丁、可选的 Mac 网关适配，以及随 Mac 版分发的内核和服务源码。GitHub 自动生成的 Source code 仅含网站文件。

两个系统均通过离线自测，133 项结果合计 583,220。Mac 本机模拟上游的 100 路并发和 2,200 次连续收发通过。Windows 实机沿用原配置，三个公开网页均可访问。未验证付费模型生成或持续公网速率。详见[测试记录](https://github.com/dashizhihuan2018-source/wanvpn-download/blob/v2.7.6/VERIFY.md)。

## 按任务查看 Token

打开「GPT 并发 → Token 统计 → 任务实时用量」，按任务名或编号搜索。也可从「并发队列」进入当前批次，点「查看全部」打开完整列表。

- 任务页每 5 秒检查一次回执，列出最近一次、今日、累计的输入和输出。点开任务可查看近 60 秒均速、缓存命中、推理和回报次数。
- 今日从本机零点开始。缓存包含在输入中，推理包含在输出中。没有分项的历史记录单列，未回报显示为「—」。
- 首页按根任务去重，输入和输出只累计可拆分的回执。使用配套网关时，首页速率取网关近 5 分钟的数据。

[试用示例数据](https://dashizhihuan2018-source.github.io/wanvpn-download/#usage) · [安装说明](https://dashizhihuan2018-source.github.io/wanvpn-download/#install) · [上一版 2.7.0](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/tag/v2.7.0)

## 一句话提示词

请改造现有 Clash Verge，保留订阅和规则，为 GPT 多开加入请求分流、无损压缩和自适应并发，上传不限速，实测峰值、均速和超时率。

基于 [Clash Verge Rev 2.6.0](https://github.com/clash-verge-rev/clash-verge-rev/tree/v2.6.0) 的独立社区改版，依 [GPLv3](https://www.gnu.org/licenses/gpl-3.0.html) 分发。各组件保留原有授权，详见源码包的 `wanvpn/NOTICES.md`。

Copyright © 2026 Nankong. 保留所有权利
