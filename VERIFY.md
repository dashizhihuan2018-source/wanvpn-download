# 万能VPN · 验证摘要

## Mac 2.7.6 R4

[Mac 2.7.6 R4](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6-r4/WanVPN-2.7.6-R4-macOS-arm64.zip) · [源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6-r4/WanVPN-2.7.6-R4-source.zip) · [SHA-256](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6-r4/SHA256SUMS.txt)

- 核对 Apple Silicon 安装包的本地签名、46 个文件的 SHA-256 和可执行权限。未做 Developer ID 签名或 Apple 公证。
- 从 R4 应用源码包独立构建，32 项前端测试通过。重建后 45 个文件内容相同，主程序仅构建 UUID 与临时签名不同。
- 浅色与深色检查覆盖首页山景、流量与设置，Token 默认显示近 7 天按日期统计和智能体明细。并发队列入口已移除。
- 网站界面用示例数据渲染。真实用量取决于本机记录，不能用作账单。

| 文件 | SHA-256 |
| --- | --- |
| WanVPN-2.7.6-R4-macOS-arm64.zip | `a8f242b2a9bfe4e82f715fb7908224029b8956b67fbca5030483c4461c2a3186` |
| WanVPN-2.7.6-R4-source.zip | `14ce4719884d5c40a55948b1da500550c9e6a1e461defdb146f238fcd05bbe80` |

## Windows 2.7.6 和此前的 Mac 2.7.6

[Windows 2.7.6](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-Windows-x64.zip) · [源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-source.zip) · [SHA-256](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/SHA256SUMS.txt)

以下为原版 2.7.6 的历史测试。Windows 沿用该版安装包与源码。

[安装与下载](https://dashizhihuan2018-source.github.io/wanvpn-download/#install) · [两个平台对应源码](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/WanVPN-2.7.6-source.zip) · [本版校验清单](https://github.com/dashizhihuan2018-source/wanvpn-download/releases/download/v2.7.6/SHA256SUMS.txt)

| 范围 | 实际结果 |
| --- | --- |
| Mac · Apple Silicon | 已安装 R2 修订，包内 46 个文件与安装版一致。临时签名严格校验通过。首页、队列及用量在浅深色和常规、紧凑窗口下检查通过 |
| Windows x64 | 在默认路径、已配置 Clash Verge Rev 2.6.0、Python 3.12 和 WebView2 的电脑上核对新版。首页、并发页已打开，托盘图标已登记。切换后订阅、选线、规则、模式、端口、系统代理和 TUN 与切换前一致 |
| Windows 网络 | 经原系统代理访问 ChatGPT、Microsoft 和 Mozilla，均收到 HTTP 200 的 HTML 页面。两轮匿名接口检查均返回预期的未登录响应，未检验用户登录或模型生成 |
| Windows 发布包 | 主程序、WebView2 加载库和 37 个辅助文件与实机版相同。公开版去除工作站验收工具，增加通用说明和清单校验。在 CrossOver 隔离环境复验原生程序自测、配置备份、选线失败回退、缺依赖及文件损坏时停止 |
| 离线自测 | 两端均为 133/133，120 个平方、12 个小计、1 个汇总，合计 583,220。重复提交与外部模型调用均为 0 |
| Mac 本机回环 | 23 个辅助测试、Go 竞态检测、32 个可选网关测试通过。真实 Codex CLI 配合本机模拟服务，8 路和 100 路分别核对 133 个结果、依赖及重跑。另用 100 个模拟任务各收发 22 轮，2,200 次全部核对通过 |
| 对应源码 | Mac 重建后 45 个文件相同，主程序仅构建 UUID 和临时签名有差异。Windows 重建主程序仅 PE 时间戳不同。三个随附上游源码归档校验通过 |

切换应用时代理可能短时不可用。请等当前任务结束再退出旧版，保留配置备份。Windows 实机验证覆盖已配置的电脑，未验证全新系统和其他安装路径。Mac 未做 Apple 公证，Windows 无商业代码签名。公网持续速率和付费模型并发未验证。

[改造说明](GUIDE.md) · [上一版验证记录](https://github.com/dashizhihuan2018-source/wanvpn-download/blob/v2.7.0/VERIFY.md)

Copyright © 2026 Nankong. 保留所有权利
