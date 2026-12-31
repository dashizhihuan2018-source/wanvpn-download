# 万能VPN · 改造手记

早期需求 · 请改造现有 Clash Verge，保留订阅和规则，为 GPT 多开加入请求分流、无损压缩和自适应并发，上传不限速，实测峰值、均速和超时率。

## 两个系统如何安装

[Mac 使用说明](https://dashizhihuan2018-source.github.io/wanvpn-download/#install) · [Windows 增强版使用说明](https://dashizhihuan2018-source.github.io/wanvpn-download/#windows)

Windows 保留已配置的 Clash Verge Rev 2.6.0 x64。用户安装说明在 INSTALL.txt，构建和原生自测方法见源码包 wanvpn/windows/BUILD.md。选线使用本机的手动分组，系统端口从本机读取，不自动应用 Mac 的 OpenCodex 补丁。

## 梯子怎么改

保留原应用标识、订阅、规则和 Mihomo 内核。Mac R4 移除并发队列入口，首页按 5∶3∶2 展示概览、流量与设置。Windows 沿用原有队列。

| 功能 | 具体改法 | 源码包中的位置 |
| --- | --- | --- |
| Windows 任务队列 | 从 2 路开始，最多 100 项并行。按依赖派单，忙时降载，重跑跳过已完成项 | `wanvpn/helpers/batch.py` |
| 上传分流 | 同一网关下，符合条件的小请求直发，其他请求按大小分队，兼顾不同任务。拿到响应头就放行下一项 | `wanvpn/opencodex/codex-upload.ts` |
| 减少传输 | 长内容用 Zstd 无损压缩，至少节省 5% 才采用。排队和网络请求分别计时 | `wanvpn/opencodex/responses.diff` |
| 线路与用量 | 区分本机排队退回和其他 429。线路页跟踪近一分钟上传情况，10 MiB/s 为参考值 | `src/pages/collaboration.tsx` |
| 任务用量 | 按会话和队列任务读取计量回执，按本机日期归日，支持搜索和切换排序 | `wanvpn/helpers/gpt_tokens.py`、`src/pages/task-tokens.tsx` |
| 首页汇总 | 按根任务去重，总量取本机 Codex 索引，未拆分量单列。索引可能含继承用量，仅供核对 | `src/components/home/orange-overview.tsx` |

压缩和分流需要另外适配 OpenCodex 2.7.35，安装包不会自动修改它。浏览器里的聊天窗口不会自动接入。

## 按任务查看 Token

Mac R4 打开「Token」即可查看近 7 天的每日用量，点击柱形图可查看当天明细。切换到「任务实时用量」可按名称或编号搜索。Windows 版从「GPT 并发 → Token 统计」进入。

- 任务页每 5 秒检查一次回执，列出最近一次、今日、累计的输入和输出。点开任务可查看近 60 秒均速、缓存命中、推理和回报次数。
- 今日从本机零点开始。缓存包含在输入中，推理包含在输出中。没有分项的历史记录单列，未回报显示为「—」。
- 首页按根任务去重，输入和输出只累计可拆分的回执。使用配套网关时，首页速率取网关近 5 分钟的数据。

[试用示例数据](https://dashizhihuan2018-source.github.io/wanvpn-download/#usage) · [安装说明](https://dashizhihuan2018-source.github.io/wanvpn-download/#install) · [历史版本 2.7.0](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/tag/v2.7.0)

## 怎么复测

Mac R4 先查看首页的两排四列数据，再打开「Token」核对默认日期、智能体明细和单日筛选。

Windows 并发测试按以下步骤操作。

1. 选定同一节点和相同任务，先用 2 路，再逐步增加。
2. 分开记录代理总流量、GPT 上传峰值、整段均速和超时次数。
3. 如果首个回复变慢或超时增多，回到上一个稳定档位。

[实测摘要](VERIFY.md) · [公开下载页](https://dashizhihuan2018-source.github.io/wanvpn-download/) · [Mac R4 源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6-r4/WanVPN-2.7.6-R4-source.zip) · [Windows 源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-source.zip)

Copyright © 2026 Nankong. 保留所有权利
