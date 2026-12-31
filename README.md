# 万能VPN · 小橙梯

[打开网站](https://dashizhihuan2018-source.github.io/wanvpn-download/) · [改造手记](GUIDE.md) · [实测摘要](VERIFY.md)

沿用本机的订阅和规则，查看网络流量、线路状态和每项任务的 Token 用量。

## 下载和安装

- [Mac 2.7.6 R4](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6-r4/WanVPN-2.7.6-R4-macOS-arm64.zip) · [源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6-r4/WanVPN-2.7.6-R4-source.zip) · [SHA-256](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6-r4/SHA256SUMS.txt)
- [Windows 2.7.6](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-Windows-x64.zip) · [源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-source.zip) · [SHA-256](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/SHA256SUMS.txt)

Mac R4 保留山景，按 5∶3∶2 展示概览、流量、设置与模式。侧栏改为 Token，移除并发队列入口。Windows 保留原有队列。请自备线路和订阅。

- **macOS · Apple Silicon** 使用 2.7.6 R4。完整功能需要 macOS 13 或以上及 Xcode 命令行工具。解压后把万能VPN 移入「应用程序」。仅本地临时签名，未经 Apple 公证。
- **Windows x64 · Clash Verge 增强版** 需原账户已配置默认位置的 [Clash Verge Rev 2.6.0](https://github.com/clash-verge-rev/clash-verge-rev/releases/tag/v2.6.0)、Python 3.12 x64 和 WebView2。无商业签名。完整解压至本机，双击 Install.cmd 并输入 Y。程序先离线自测，再备份配置到本机，安装完成后从开始菜单打开。原客户端和系统服务保留，详细步骤见 [Windows 安装指南](https://dashizhihuan2018-source.github.io/wanvpn-download/#windows)。

先核对校验值并备份。等在途任务结束，完全退出原客户端后再启动新版。切换可能暂时中断连接。请勿同时运行。若系统阻止打开，请保留原版。正式派单需已登录的 Codex CLI 与本机 Git 项目，会发送相关上下文并消耗额度。Windows 的 GPT 选线和派单需要规则模式及唯一的名称含 ChatGPT 的手动分组。

**请按系统下载对应的应用源码。** GitHub 自动生成的 Source code 归档仅含网站文件。

[查看两版验证记录、校验值和测试范围](VERIFY.md)

## 按任务查看 Token

Mac R4 打开「Token」即可查看近 7 天的每日用量，点击柱形图可查看当天明细。切换到「任务实时用量」可按名称或编号搜索。Windows 版从「GPT 并发 → Token 统计」进入。

- 任务页每 5 秒检查一次回执，列出最近一次、今日、累计的输入和输出。点开任务可查看近 60 秒均速、缓存命中、推理和回报次数。
- 今日从本机零点开始。缓存包含在输入中，推理包含在输出中。没有分项的历史记录单列，未回报显示为「—」。
- 首页按根任务去重，输入和输出只累计可拆分的回执。使用配套网关时，首页速率取网关近 5 分钟的数据。

[试用示例数据](https://dashizhihuan2018-source.github.io/wanvpn-download/#usage) · [安装说明](https://dashizhihuan2018-source.github.io/wanvpn-download/#install) · [历史版本 2.7.0](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/tag/v2.7.0)

## 早期改造提示词

请改造现有 Clash Verge，保留订阅和规则，为 GPT 多开加入请求分流、无损压缩和自适应并发，上传不限速，实测峰值、均速和超时率。

基于 [Clash Verge Rev 2.6.0](https://github.com/clash-verge-rev/clash-verge-rev/tree/v2.6.0) 的独立社区改版，依 [GPLv3](https://www.gnu.org/licenses/gpl-3.0.html) 分发。各组件保留原有授权，详见源码包的 `wanvpn/NOTICES.md`。

Copyright © 2026 Nankong. 保留所有权利
