# moark-compute

[中文](README.md) · [Product & Guide](https://yuxuan6426.github.io/moark-compute/?lang=en) · [Skill Entry](SKILL.md) · [Main Toolchain](https://github.com/yuxuan6426/wish-llm-train)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg">
  <img src="docs/assets/cover-en-light.svg" width="100%" alt="moark-compute · Moark On-Demand GPU Skill">
</picture>

## Provision Moark MetaX C550 GPUs Over CLI and Destroy Automatically After Runs

Expiring GPU vouchers are easy to waste—and hourly GPU containers are easy to forget running overnight. `moark-compute` turns `MOARK_API_KEY` into a cross-platform CLI and AI Agent skill that defaults to MetaX C550 16GB containers, runs remote training over encrypted SSH/SFTP, pulls back LoRA adapters and metrics, and deletes the container while confirming `instances: 0`.

**Explore live docs and LoRA weights**: open the [product page](https://yuxuan6426.github.io/moark-compute/?lang=en) to inspect the lifecycle loop, or download all four Qwen2.5-0.5B/1.5B LoRA adapters trained with this skill (~1.42 CNY voucher total) in [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train).

<details><summary>Expand one-sentence AI Agent prompt and local commands</summary>

> Clone `https://github.com/yuxuan6426/moark-compute.git` into a permanent local directory (`D:\skills\moark-compute` on Windows or `~/skills/moark-compute` on macOS/Linux). Read `SKILL.md`, install `requirements.txt`, and run `python moark.py list` to verify `MOARK_API_KEY` and active container count. Never write secrets into files or provision paid containers without explicit approval.

```bash
git clone https://github.com/yuxuan6426/moark-compute.git ~/skills/moark-compute
cd ~/skills/moark-compute
pip install -r requirements.txt
python moark.py list
```

</details>

## Operating Loop

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg">
  <img src="docs/assets/workflow-en-light.svg" width="100%" alt="On-Demand GPU Provisioning, Remote SFTP/SSH Run, and Teardown">
</picture>

1. **MetaX C550 default**: Automatically provisions MetaX C550 16GB with the compatible `maca-pytorch` image without manual console clicks.
2. **Encrypted SSH/SFTP execution**: Uses Windows DPAPI or POSIX `0600` user-private storage for ephemeral SSH credentials, then uploads code/data and runs training remotely.
3. **Pull artifacts & confirm zero instances**: Retrieves `adapter.tar.gz` and metrics JSON, deletes the container immediately, and re-checks `instances: 0`.

## Files & Ecosystem

- **moark.py / requirements.txt** · Cross-Platform GPU CLI  
  Handles product listing, container creation, SSH commands, SFTP upload/download, reboot, and verified deletion (`requests` + lazy-loaded `paramiko`).
- **train.py / sample.txt** · Minimal GPU Smoke Script  
  Fast low-cost sanity run for verifying container boot, SFTP, execution, and teardown.
- **docs/** · [Action Reference Guides](docs/index.md)  
  Modular docs for create, access, files, ports, SSH, and delete operations.
- **Companion Repositories** · [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [modelscope-compute](https://github.com/yuxuan6426/modelscope-compute) · [inkstone-compute](https://github.com/yuxuan6426/inkstone-compute)  
  Part of the three-cloud single-prompt LLM training suite.
- **ASC 2.0 Cell Showcase** · [ShengSheng · Eve of RSI](https://github.com/yuxuan6426/eve-of-rsi) · [Packaged Cell Snapshot](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/moark-compute)  
  Featured in the 16-cell `workspace-showcase` reference workspace with thin host entries, shell-hook self-healing, and lossless history compaction.

## License

Released under the [MIT License](LICENSE).
