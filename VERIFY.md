# 万能VPN · 验证摘要

## 2.7.0 隔离验证

| 检查 | 结果 |
| --- | --- |
| 任务与网关 | 20 项本地单元测试、Go 竞态检测、32 项网关测试通过。本机与网关模式分别核对 3 项，暂停、继续和重跑无重复 |
| 133 项回环 | 120 个平方、12 个小计、1 个汇总，合计 583,220。8 路和 100 路两组结果及依赖全部正确，重跑新增 0 次请求 |
| 100 路同时在途 | 使用实际 Codex CLI、隔离的 OpenCodex 副本和两个本地 AnyTLS 内核。模拟上游同时收到 100 路请求。保持响应流打开时，另有独立合成上传，持续超过 60 秒 |
| 100 个任务连续收发 | 每个模拟任务 22 轮，共 2,200 次请求，逐次核对序号、上一轮回复和新数据摘要。无额外测速流，无重放，无错误 |
| Token 统计 | 按任务核对最近一次、今日、累计与近 60 秒。示例中累计输入 84,850，输出 12,240，另有 1,050 未拆分，索引共 98,140 |
| 源码复建 | 7 个上游资源和 3 个源码归档校验通过。重建后 45 个文件相同，主程序仅构建 UUID 和临时签名不同 |

测试只使用本机模拟上游，不涉及公网模型。队列并行任务、网关上传请求和线路吞吐分别计量。10 MiB/s 是 2.7.0 的上传参考值，尚未验证公网持续达标。源码包内的 `wanvpn/BUILD.md` 提供复测命令，`wanvpn/evidence` 提供分组记录。

安装包的 SHA-256 以[本版清单](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.0/SHA256SUMS.txt)为准。网站预览使用 2.7.0 界面组件和虚构数据。安装包及源码包中保留的组件署名沿用原始改版日期。

[上版验证摘要](https://github.com/dashizhihuan2018-source/wanvpn-download/blob/v2.6.2/VERIFY.md)保留历史实网采样。

[下载页](https://dashizhihuan2018-source.github.io/wanvpn-download/) · [对应源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.0/WanVPN-2.7.0-source.zip) · [改造说明](GUIDE.md)

Copyright © 2026 Nankong. 保留所有权利
