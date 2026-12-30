# moark-compute

[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/moark-compute/) · [技能入口](SKILL.md) · [配套主仓](https://github.com/yuxuan6426/wish-llm-train)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg">
  <img src="docs/assets/cover-zh-light.svg" width="100%" alt="moark-compute · 模力方舟 GPU 容器自动化技能">
</picture>

## 无浏览器拉起模力方舟沐曦 GPU，训完即毁不担心忘关机

模力方舟经常发放临期 GPU 代金券，但按小时计费的 GPU 容器最怕两点：反复进控制台点选镜像建机，以及半夜跑完忘了关机把余额扣干。`moark-compute` 用 `MOARK_API_KEY` 把「默认选沐曦 C550 16GB 建机 → 加密保存临时 SSH 密码 → SFTP 上传脚本跑完微调 → 拉回 LoRA 权重 → 立即删除容器并核验 `instances: 0`」做成可跨平台复用的单文件 CLI 与 AI Agent 技能。

**查看交互演示与实测数据**：访问 [独立产品页](https://yuxuan6426.github.io/moark-compute/) 了解容器生命周期与安全细节；用它跑完的 4 份 Qwen2.5-0.5B/1.5B LoRA 实训权重（总计仅消耗约 1.42 元代金券）已开源在 [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train)。

<details><summary>展开一句话 AI Agent 接入提示词与本机命令</summary>

> 请把 `https://github.com/yuxuan6426/moark-compute.git` 克隆到我的固定目录（Windows 用 `D:\skills\moark-compute`，macOS/Linux 用 `~/skills/moark-compute`），阅读 `SKILL.md` 后安装 `requirements.txt` 依赖，并运行 `python moark.py list` 核验 `MOARK_API_KEY` 与当前运行实例数；切勿把 API Key 写入任何文件，也不要在未授权时直接开机计费。

```bash
git clone https://github.com/yuxuan6426/moark-compute.git ~/skills/moark-compute
cd ~/skills/moark-compute
pip install -r requirements.txt
python moark.py list
```

</details>

## 运行机制

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg">
  <img src="docs/assets/workflow-zh-light.svg" width="100%" alt="模力方舟按需 GPU 容器建机、远程微调与销毁闭环">
</picture>

1. **默认沐曦免反复选型**：未指定机型时默认拉起沐曦 C550 16GB 按需容器与兼容的 `maca-pytorch` 镜像，绕开不兼容镜像导致的 400 建机报错。
2. **跨平台加密 SSH/SFTP 执行**：Windows 下通过 DPAPI 加密临时 SSH 凭据，macOS/Linux 自动降级为用户私有 `0600` 权限目录，无需明文落盘。
3. **回收权重并立即销毁**：SFTP 拉回 `adapter.tar.gz` 与指标回执后立刻执行 `delete` 并二次查询确认运行中实例归零（`instances: 0`）。

## 核心文件与配套生态

- **moark.py / requirements.txt** · 跨平台按需 GPU 容器 CLI  
  覆盖机型查询、建机、SSH 执行、SFTP 上传下载、关机重启与销毁校验（仅依赖 `requests` 与 `paramiko`，只读查询按需延迟加载 `paramiko`）。
- **train.py / sample.txt** · 最小 GPU 训练样例  
  用于低成本冒烟验证沐曦容器建机、SFTP 传数、运行与销毁全流程。
- **docs/** · [API 与生命周期文档](docs/index.md)  
  按动作拆分的建机、文件传输、端口映射、SSH 与销毁参考手册。
- **同系列配套仓库** · [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [modelscope-compute](https://github.com/yuxuan6426/modelscope-compute) · [inkstone-compute](https://github.com/yuxuan6426/inkstone-compute)  
  三套算力技能共同组成三平台一句话训练与微调闭环。
- **ASC 2.0 细胞最佳实践** · [生生 · Eve of RSI](https://github.com/yuxuan6426/eve-of-rsi) · [细胞封装快照](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/moark-compute)  
  已收录进 `workspace-showcase` 16 细胞参考工作区，支持跨宿主薄入口、壳层 Hook 自愈与无损历史压缩。

## 许可协议

基于 [MIT License](LICENSE) 开源。
