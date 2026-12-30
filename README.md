<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="moark-compute — 模力方舟沐曦 GPU 按需容器自动化调度技能" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/moark-compute/">在线产品页</a> · <a href="SKILL.md">技能入口 (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="ASC 2.0 Cell" src="https://img.shields.io/badge/Showcase-ASC%202.0%20v2.2-C2410C?style=flat-square" />
  <img alt="MetaX C550 16GB" src="https://img.shields.io/badge/Default%20GPU-MetaX%20C550%2016GB-1E3A5F?style=flat-square" />
  <img alt="Cross-Platform" src="https://img.shields.io/badge/OS-Windows%20%7C%20macOS%20%7C%20Linux-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「无浏览器拉起模力方舟沐曦 GPU，训完回收立刻销毁并核验 `instances: 0`。」**
>
> **按小时计费的云 GPU 容器最怕两件事：进控制台反复点错不兼容镜像，以及半夜跑完微调忘关机把代金券扣干。**

**`moark-compute`** 仅凭 `MOARK_API_KEY`，把「默认选沐曦 C550 16GB + 兼容 `maca-pytorch` 镜像建机 → 加密保存临时 SSH 密码 → SFTP 上传脚本跑完微调 → 拉回 LoRA 权重 → 立即销毁容器并二次确认 `instances: 0`」封装为跨平台单文件 CLI 与 AI Agent 技能，实测约 **1.42 元代金券**完成 4 份 Qwen2.5-0.5B/1.5B LoRA 微调，并收录于 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** `workspace-showcase`。

## 为什么要用它？你能直接获得的 4 个好处

| 你正在被折磨的问题 | `moark-compute` 怎么解决 | 用了之后带来的实际好处 |
| :--- | :--- | :--- |
| **1. 控制台手动选机型/镜像频繁 400 报错** | 未指定机型时默认拉起沐曦 C550 16GB 与已验证兼容的 `maca-pytorch` 镜像 | **一句话建机即通**：告别盲试镜像与选型反复确认 |
| **2. 半夜训完忘关机，按小时余额被扣穿** | SFTP 回收权重与指标后立刻执行 `delete` 并二次查询核验 `instances: 0` | **训完即毁、零空转计费**：4 次 Qwen2.5 LoRA 总计仅消耗约 `1.42 元`代金券 |
| **3. 临时 SSH 密码明文落盘有泄露风险** | Windows 用 DPAPI 加密保护临时凭据，macOS/Linux 自动降级为用户私有 `0600` 目录 | **跨平台安全免明文**：API Key 仅读环境变量，绝不写入仓库 |
| **4. 查一下列表还得装一堆重依赖** | 仅需 `requests` 与 `paramiko`，且只读查询按需延迟加载 `paramiko` | **轻量极速体检**：`python moark.py list` 零计费秒查账户与运行实例 |

## AI-Native 一键接入（复制给任意 Coding Agent）

```text
请帮我接入并只读核验 moark-compute（模力方舟无浏览器 GPU 容器调度技能）。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/moark-compute
- 技能入口：https://github.com/yuxuan6426/moark-compute/blob/main/SKILL.md
- 生命周期文档：https://github.com/yuxuan6426/moark-compute/blob/main/docs/index.md

【执行步骤】
1. 克隆仓库到固定永久目录（Windows 推荐 D:\skills\moark-compute，macOS/Linux 推荐 ~/skills/moark-compute）。
2. 阅读 SKILL.md，安装 requirements.txt 依赖，先运行只读命令 `python moark.py list` 核验 `MOARK_API_KEY` 与当前运行实例数。
3. 严禁把 API Key 写入任何文件，也严禁在未经我明确授权时开机计费。
4. 获得我授权后，按任务拉起沐曦 C550 容器、执行远程训练与 SFTP 回收，并在结束后务必销毁容器且回报 `instances: 0`。
```

## 它是怎么运转的？（建机、微调与销毁闭环）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="模力方舟按需 GPU 容器建机、远程微调与销毁闭环" src="docs/assets/workflow-zh-light.svg" width="90%" />
  </picture>
</p>

1. **默认沐曦免错配**：跳过网页控制台，按验证组合创建沐曦 C550 16GB 按需容器。
2. **加密 SSH/SFTP 执行**：远程上传代码与数据、流式跟踪训练指标并拉回 `adapter.tar.gz`。
3. **回收即销毁**：确认产物完整性后自动 `delete`，并再次拉取列表确认 `instances: 0`。

## 3 分钟亲自上手

```bash
git clone https://github.com/yuxuan6426/moark-compute.git ~/skills/moark-compute
cd ~/skills/moark-compute
pip install -r requirements.txt
python moark.py list
```

> 使用本技能训出的 4 份 Qwen2.5-0.5B/1.5B LoRA 开源权重详见 [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train)。

## 文档导航与生态联动

| 路径 / 仓库 | 说明 |
| :--- | :--- |
| [SKILL.md](SKILL.md) · [docs/index.md](docs/index.md) | 技能触发规则及建机、文件传输、端口、SSH 与销毁动作参考 |
| [moark.py](moark.py) · [train.py](train.py) · [requirements.txt](requirements.txt) | 跨平台 CLI、最小 GPU 冒烟样例与依赖声明 |
| **同系列三云算力仓库** | [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [modelscope-compute](https://github.com/yuxuan6426/modelscope-compute) · [inkstone-compute](https://github.com/yuxuan6426/inkstone-compute) |
| **ASC 2.0 细胞最佳实践** | [生生 · Eve of RSI (v2.2)](https://github.com/yuxuan6426/eve-of-rsi) · [`workspace-showcase` 封装快照](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/moark-compute) |

## 开源协议

基于 **[MIT License](LICENSE)** 开源。
