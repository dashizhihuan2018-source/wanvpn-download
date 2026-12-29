# 万能VPN · 小橙梯

[打开网站](https://dashizhihuan2018-source.github.io/wanvpn-download/) · [改造手记](GUIDE.md) · [实测摘要](VERIFY.md)

在熟悉的 Clash Verge 里管理 GPT 并发。沿用订阅和规则，加入并发队列、线路诊断和用量统计。

## 2.7.0 · Apple Silicon

[下载 macOS 版](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.0/WanVPN-2.7.0-macOS-arm64.zip) · [下载本版对应源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.0/WanVPN-2.7.0-source.zip) · [SHA-256](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.0/SHA256SUMS.txt)

适用于 Apple Silicon Mac，需自备代理配置。主程序标注 macOS 11，随包转发工具要求 macOS 13 或以上。安装包仅有本地临时签名，未经 Apple 公证。请在更换前备份原应用和配置，退出原版后再使用。若系统阻止打开，请保留原版或审阅源码后自行构建。

**软件源码请下载 [WanVPN-2.7.0-source.zip](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.0/WanVPN-2.7.0-source.zip)**。GitHub 自动生成的 “Source code” 只有下载页文件。软件源码包内含本版改动、构建脚本、可选的 OpenCodex 适配和上游内核、服务组件源码，解压后从 `先读我.md` 开始。

## 2.7.0 的变化

- 并发队列从默认 2 路起，最高 100 路。按依赖放行，遇到限流或拥塞时暂停新派发。建议先跑 133 项离线自测，确认后再派发真实任务。
- 队列分开显示本机排队退回、其他 429 和断连。线路页用近一分钟采样展示上传变化，10 MiB/s 为参考值，公网持续达标尚未验证。
- 首页按本机 Codex 索引显示总 Token，未拆分量单列。索引可能含派生会话继承的用量，仅供核对。

## 按任务查看 Token

打开「GPT 并发 → Token 统计 → 任务实时用量」，按任务名或编号搜索。也可从「并发队列」进入当前批次，点「查看全部」打开完整列表。

- 任务页每 5 秒检查一次回执，列出最近一次、今日、累计的输入和输出。点开任务可查看近 60 秒均速、缓存命中、推理和回报次数。
- 今日从本机零点开始。缓存包含在输入中，推理包含在输出中。没有分项的历史记录单列，未回报显示为「—」。
- 首页按根任务去重，输入和输出只累计可拆分的回执。首页速率取网关近 5 分钟的数据。

[试用示例数据](https://dashizhihuan2018-source.github.io/wanvpn-download/#usage) · [安装说明](https://dashizhihuan2018-source.github.io/wanvpn-download/#install) · [上一版 2.6.2](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/tag/v2.6.2)

## 一句话提示词

请改造现有 Clash Verge，保留订阅和规则，为 GPT 多开加入请求分流、无损压缩和自适应并发，上传不限速，实测峰值、均速和超时率。

基于 [Clash Verge Rev 2.6.0](https://github.com/clash-verge-rev/clash-verge-rev/tree/v2.6.0) 的独立社区改版，依 [GPLv3](https://www.gnu.org/licenses/gpl-3.0.html) 分发。各组件保留原有授权，详见源码包的 `wanvpn/NOTICES.md`。

Copyright © 2026 Nankong. 保留所有权利
