(() => {
  const I18N = {
    zh: {
    "brand.title": "moark-compute",
    "nav.value": "核心价值",
    "nav.arch": "运行机制",
    "nav.links": "配套资源",
    "nav.prompt": "AI 接入",
    "hero.title": "无浏览器拉起沐曦 C550 按需 GPU，跑完微调立刻销毁归零",
    "hero.lead": "用 MOARK_API_KEY 接管建机、加密 SSH/SFTP 执行、权重回传与销毁核验，把 4 次独立的 Qwen2.5-0.5B/1.5B LoRA 微调总券费压到约 1.42 元，彻底告别忘关机风险。",
    "hero.ctaPrimary": "复制 AI 接入指令",
    "hero.ctaSecondary": "查看 GitHub 仓库",
    "arch.title": "核心操作切面",
    "links.title": "配套开源仓库与线上资源",
    "prompt.title": "一句话交给 AI Agent 启动",
    "prompt.body": "请把 https://github.com/yuxuan6426/moark-compute.git 克隆到固定目录（Windows 用 D:\\skills\\moark-compute，macOS/Linux 用 ~/skills/moark-compute），阅读 SKILL.md，安装 requirements.txt 后运行 python moark.py list 核验 MOARK_API_KEY 与当前实例数；未获授权前不要创建计费容器。",
    "prompt.copy": "复制指令",
    "prompt.copied": "已复制",
    "footer.note": "yuxuan6426/moark-compute · MIT License · Zero-CDN Swiss Blueprint A2",
    "v1.t": "默认沐曦免选型",
    "v1.d": "默认选用 MetaX C550 16GB 与兼容的 maca-pytorch 镜像，一次建机即跑通。",
    "v2.t": "跨平台加密凭据",
    "v2.d": "Windows 用 DPAPI、macOS/Linux 用 0600 私有目录保存临时 SSH 密码。",
    "v3.t": "训完核验 instances: 0",
    "v3.d": "拉回 LoRA 权重后立即 delete 容器并二次查询确认无残留计费实例。",
    "tab.list": "01 只读探测与查实例",
    "panel.list": "在开机前先查询现有容器与可用机型，确认无遗留运行实例且 API Key 有效（只读不扣费）。",
    "tab.run": "02 建机与 SFTP/SSH 训练",
    "panel.run": "拉起沐曦 C550 16GB 容器，自动 SFTP 上传语料与训练脚本并在远端执行 LoRA 微调与盲测。",
    "tab.del": "03 拉回产物并销毁归零",
    "panel.del": "拉回 adapter.tar.gz 与指标 JSON 后立刻删除容器，并再次 list 确认 instances: 0。",
    "l1.t": "主工具链 wish-llm-train",
    "l1.d": "下载 4 份实训 Qwen2.5 LoRA 权重与完整三平台脚本",
    "l2.t": "modelscope-compute",
    "l2.d": "魔搭免费 CPU 创空间零依赖调度技能",
    "l3.t": "inkstone-compute",
    "l3.d": "书生·端砚算力点批作业自动化技能",
    "l4.t": "实战复盘文章",
    "l4.d": "Agent Letters 三平台实测文章与沐曦镜像避坑记录",
    "l5.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
    "l5.d": "跨宿主零偏移、<500B 契约插拔组合与零三角拓扑门禁协议",
    "l6.t": "ASC 2.0 v2.2 细胞封装快照",
    "l6.d": "收录于 workspace-showcase 16 细胞生产参考工作区（17 文件契约内核）"
},
    en: {
    "brand.title": "moark-compute",
    "nav.value": "Value",
    "nav.arch": "Architecture",
    "nav.links": "Ecosystem",
    "nav.prompt": "AI Prompt",
    "hero.title": "Provision MetaX C550 GPUs Over CLI and Destroy Automatically",
    "hero.lead": "Automate MetaX C550 container provisioning, encrypted SSH/SFTP training, LoRA adapter retrieval, and verified teardown (instances: 0) using MOARK_API_KEY—4 isolated Qwen2.5 LoRA runs cost ~1.42 CNY in vouchers.",
    "hero.ctaPrimary": "Copy AI Prompt",
    "hero.ctaSecondary": "Open GitHub Repo",
    "arch.title": "Core Operation Modes",
    "links.title": "Companion Repositories & Live Resources",
    "prompt.title": "Start With One AI-Native Prompt",
    "prompt.body": "Clone https://github.com/yuxuan6426/moark-compute.git into a fixed directory (D:\\skills\\moark-compute on Windows or ~/skills/moark-compute on macOS/Linux), read SKILL.md, install requirements.txt, and run python moark.py list without creating paid containers until approved.",
    "prompt.copy": "Copy Prompt",
    "prompt.copied": "Copied",
    "footer.note": "yuxuan6426/moark-compute · MIT License · Zero-CDN Swiss Blueprint A2",
    "v1.t": "MetaX C550 Default",
    "v1.d": "Auto-selects MetaX C550 16GB with the verified maca-pytorch image out of the box.",
    "v2.t": "Encrypted Ephemeral SSH",
    "v2.d": "Protects ephemeral SSH passwords via Windows DPAPI or POSIX 0600 user storage.",
    "v3.t": "Verified instances: 0",
    "v3.d": "Deletes the GPU container after SFTP retrieval and re-queries to confirm zero active instances.",
    "tab.list": "01 Probe & List",
    "panel.list": "Check active containers and available GPU specs before spending any voucher balance.",
    "tab.run": "02 Provision & Run",
    "panel.run": "Boot a MetaX C550 16GB container, upload datasets/scripts over SFTP, and execute LoRA + eval.",
    "tab.del": "03 Pull & Destroy",
    "panel.del": "Download adapter.tar.gz and metrics JSON, delete the container immediately, and confirm instances: 0.",
    "l1.t": "Main Toolchain wish-llm-train",
    "l1.d": "Download all 4 Qwen2.5 LoRA weights & three-cloud pipeline",
    "l2.t": "modelscope-compute",
    "l2.d": "ModelScope free CPU Studio skill",
    "l3.t": "inkstone-compute",
    "l3.d": "Intern Discovery batch compute skill",
    "l4.t": "Field Report",
    "l4.d": "Agent Letters field report & MetaX image notes",
    "l5.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
    "l5.d": "Zero-drift skill cells with <500B contract cards & anti-triangle DAG gates",
    "l6.t": "ASC 2.0 v2.2 Packaged Cell Snapshot",
    "l6.d": "Featured in the 16-cell workspace-showcase reference root (17-file kernel)"
}
  };
  const TAB_CMDS = {"list": "python moark.py list && python moark.py products", "run": "python moark.py create --name lora-run && python moark.py ssh <id> --cmd \"nvidia-smi || mx-smi\"", "del": "python moark.py delete <id> && python moark.py list"};
  const TITLES = { zh: "moark-compute — 模力方舟按需 GPU 容器自动化技能", en: "moark-compute — Moark On-Demand GPU Container Skill" };

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let activeTab = "list";
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) {
      diagram.src = `assets/workflow-${lang}-${theme}.svg`;
    }
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (tabDesc && dict[`panel.${activeTab}`]) {
      tabDesc.textContent = dict[`panel.${activeTab}`];
    }
    if (tabCmd && TAB_CMDS[activeTab]) {
      tabCmd.textContent = TAB_CMDS[activeTab];
    }
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    const eveLink = document.getElementById('eve-site-link');
    if (eveLink) eveLink.href = lang === 'en' ? 'https://yuxuan6426.github.io/eve-of-rsi/?lang=en' : 'https://yuxuan6426.github.io/eve-of-rsi/';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
  }

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict[`panel.${activeTab}`]) {
        tabDesc.textContent = dict[`panel.${activeTab}`];
      }
      if (tabCmd && TAB_CMDS[activeTab]) {
        tabCmd.textContent = TAB_CMDS[activeTab];
      }
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(promptEl.textContent || '');
      } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
