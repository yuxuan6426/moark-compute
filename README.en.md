<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="moark-compute — Browserless Moark MetaX GPU Container Skill & Portable CLI" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/moark-compute/?lang=en">Interactive Product Site</a> · <a href="SKILL.md">Skill Entry (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="ASC 2.0 Cell" src="https://img.shields.io/badge/Showcase-ASC%202.0%20v2.2-C2410C?style=flat-square" />
  <img alt="MetaX C550 16GB" src="https://img.shields.io/badge/Default%20GPU-MetaX%20C550%2016GB-1E3A5F?style=flat-square" />
  <img alt="Cross-Platform" src="https://img.shields.io/badge/OS-Windows%20%7C%20macOS%20%7C%20Linux-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Provision Moark MetaX C550 GPUs from CLI, pull LoRA weights over SFTP, and destroy confirming `instances: 0`."**
>
> **Expiring GPU vouchers go unused when web console image combos fail, and hourly containers silently drain balances when left running overnight—`moark-compute` turns the entire lifecycle into one safe command loop.**

**`moark-compute`** turns `MOARK_API_KEY` into a cross-platform CLI and AI Agent skill defaulting to verified MetaX C550 16GB + `maca-pytorch` containers, running remote training over encrypted SSH/SFTP, pulling back `adapter.tar.gz` and metrics, and deleting containers while confirming `instances: 0` (used to train 4 Qwen2.5-0.5B/1.5B LoRA adapters for ~1.42 CNY total). Featured in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** `workspace-showcase`.

## Why Use It? Four Concrete Benefits

| The Pain You Hit Today | How `moark-compute` Solves It | What You Gain Immediately |
| :--- | :--- | :--- |
| **1. Trial-and-error web console image 400 errors** | Defaults to verified MetaX C550 16GB + compatible `maca-pytorch` image | **One-command launch**: skip repetitive hardware/image picking |
| **2. Hourly GPU containers left alive overnight** | Automatically runs `delete` after SFTP retrieval and re-queries `instances: 0` | **Zero idle spend**: 4 full Qwen2.5 LoRA runs completed for ~1.42 CNY total |
| **3. Plaintext SSH credentials left on disk** | Protects ephemeral SSH passwords via Windows DPAPI or POSIX `0600` directories | **Clean secret hygiene**: reads `MOARK_API_KEY` from env only, never written to files |
| **4. Heavy SDK bloat for simple status checks** | Depends only on `requests` + lazy-loaded `paramiko` | **Fast read-only probes**: inspect running containers with `python moark.py list` at zero cost |

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Set up and run a read-only probe for moark-compute (browserless Moark GPU container skill).

[Reference Paths]
- Repository: https://github.com/yuxuan6426/moark-compute
- Skill Entry: https://github.com/yuxuan6426/moark-compute/blob/main/SKILL.md
- Lifecycle Guides: https://github.com/yuxuan6426/moark-compute/blob/main/docs/index.md

[Steps]
1. Clone into a permanent local directory (Windows: D:\skills\moark-compute; macOS/Linux: ~/skills/moark-compute).
2. Read SKILL.md, install requirements.txt, and run read-only `python moark.py list` to check `MOARK_API_KEY` and active instance count.
3. Never write API keys to disk, and never create a billable container without my explicit confirmation.
4. After authorization, run remote training, retrieve weights via SFTP, delete the container, and report `instances: 0`.
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="Moark On-Demand GPU Provision, Remote Fine-Tuning, and Teardown Loop" src="docs/assets/workflow-en-light.svg" width="90%" />
  </picture>
</p>

1. **Verified MetaX Defaults**: Creates on-demand MetaX C550 16GB containers with compatible `maca-pytorch` images automatically.
2. **Encrypted SSH/SFTP**: Uploads scripts/datasets, monitors remote training, and downloads `adapter.tar.gz` + receipts.
3. **Guaranteed Teardown**: Deletes the container right after retrieval and double-checks `instances: 0`.

## 3-Minute Quickstart

```bash
git clone https://github.com/yuxuan6426/moark-compute.git ~/skills/moark-compute
cd ~/skills/moark-compute
pip install -r requirements.txt
python moark.py list
```

> Download all four trained Qwen2.5-0.5B/1.5B LoRA adapters in [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train).

## Documentation & Ecosystem

| Path / Repo | Scope |
| :--- | :--- |
| [SKILL.md](SKILL.md) · [docs/index.md](docs/index.md) | Skill contract and modular guides for create, SSH, SFTP, ports & delete |
| [moark.py](moark.py) · [train.py](train.py) · [requirements.txt](requirements.txt) | Portable CLI, minimal smoke job & dependency lock |
| **Companion Suite** | [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [modelscope-compute](https://github.com/yuxuan6426/modelscope-compute) · [inkstone-compute](https://github.com/yuxuan6426/inkstone-compute) |
| **ASC 2.0 Cell Showcase** | [ShengSheng · Eve of RSI (v2.2)](https://github.com/yuxuan6426/eve-of-rsi) · [`workspace-showcase` Cell Snapshot](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/moark-compute) |

## License

Released under the **[MIT License](LICENSE)**.
