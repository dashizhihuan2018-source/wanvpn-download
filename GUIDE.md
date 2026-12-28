# 万能VPN · 改造手记

请改造现有 Clash Verge，保留订阅和规则，为 GPT 多开加入请求分流、无损压缩和自适应并发，上传不限速，实测峰值、均速和超时率。

## 梯子怎么改

保留原应用标识、订阅、规则和 Mihomo 内核。把任务排队放进应用，把多窗口上传分流放进可选的 OpenCodex 补丁。

| 功能 | 具体改法 | 源码包中的位置 |
| --- | --- | --- |
| GPT 多开 | 从 2 路开始，最多 8 项并行。按依赖派单，忙时降载，重跑跳过已完成项 | `wanvpn/helpers/batch.py` |
| 上传分流 | 同一网关下，符合条件的小请求直发，其他请求按大小分队。拿到响应头就放行下一项 | `wanvpn/opencodex/codex-upload.ts` |
| 减少传输 | 长内容用 Zstd 无损压缩，至少节省 5% 才采用。排队和网络请求分别计时 | `wanvpn/opencodex/responses.diff` |
| 线路与用量 | 看 GPT 实际峰值、四路合成测速和 Token 用量。增加暖橙主题与小梯子图标 | `src/pages/collaboration.tsx` |

安装应用即可使用任务队列。压缩和分流需要另外适配 OpenCodex 2.7.35，安装包不会自动修改它。浏览器里的聊天窗口不会自动接入。

## 怎么复测

1. 选定同一节点和相同任务，先用 2 路，再逐步增加。
2. 分开记录代理总流量、GPT 上传峰值、整段均速和超时次数。
3. 如果首个回复变慢或超时增多，回到上一个稳定档位。

[实测摘要](VERIFY.md) · [公开下载页](https://dashizhihuan2018-source.github.io/wanvpn-download/) · [对应源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.6.0-26007.3/WanVPN-2.6.0-26007.3-source.zip)

Copyright © 2026 Nankong. 保留所有权利
