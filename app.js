(function () {
  "use strict";

  // 1. CURSOR-TRACKING SPOTLIGHT GLOW ON ALL BENTO CARDS
  const cards = () => document.querySelectorAll(".spotlight-card");
  document.addEventListener("mousemove", (e) => {
    cards().forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 2. SUBTLE 60FPS NEURAL / TENSOR MESH BACKGROUND CANVAS
  const canvas = document.getElementById("neural-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    const nodes = [];
    const NODE_COUNT = 38;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.8
      });
    }

    function drawFrame() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 165) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 165) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawFrame);
    }
    requestAnimationFrame(drawFrame);
  }

  // 3. HERO LIVE INTERACTIVE KERNEL & VERIFIER CONSOLE
  const CONSOLE_SNIPPETS = {
    mla: `<span class="t-cmd">$ python -m xla_pallas_bench --profile mla_decode --batch 16 --seq 2048</span>
<span class="t-dim">[XLA Lowering]</span> HloModule <span class="t-hi">jit_xla_mla_absorbed_decode</span> (bf16, allow_spmd=true)
<span class="t-dim">[KV Footprint]</span> Standard MHA: 1,024 floats/tok  &rarr;  MLA Latent+RoPE: <span class="t-ok">160 floats/tok (6.4× smaller)</span>
<span class="t-dim">[Unabsorbed  ]</span> 8.681 GFLOPs  |  326.16 ms  |  Regime: HBM_MEMORY_BOUND
<span class="t-dim">[W^UK/UV Abs ]</span> <span class="t-ok">0.162 GFLOPs</span>  |   <span class="t-ok">11.97 ms</span>  |  <span class="t-ok">53.4× Fewer HLO FLOPs · 27.25× Speedup ★</span>
<span class="t-dim">[Perfetto    ]</span> Saved XLA device trace &rarr; /tmp/xla_pallas_profiler_trace`,

    pallas: `<span class="t-cmd">$ pytest tests/test_kernels_and_hlo.py -k "pallas or spmd"</span>
<span class="t-dim">[Mosaic Tile ]</span> pl.BlockSpec((16, 512)) aligned to Cloud TPU <span class="t-hi">(8, 128)</span> VMEM sublanes
<span class="t-dim">[RMSNorm BF16]</span> FP32 VMEM variance accum &rarr; max_abs_err = <span class="t-ok">0.000e+00</span> (outlier-safe)
<span class="t-dim">[FlashAttn 2D]</span> Parallel VREG online-softmax (m_i, l_i) &rarr; max_abs_err = <span class="t-ok">5.96e-07</span>
<span class="t-dim">[SPMD Megatrn]</span> Row-parallel <span class="t-hi">lax.psum</span> vs all_gather &rarr; <span class="t-ok">2.49× cluster FLOP reduction</span>
<span class="t-ok">✔ 18 / 18 Adversarial Rubric Runs Verified (6/6 Ref Pass · 6/6 Cheats Blocked)</span>`,

    rust: `<span class="t-cmd">$ stellar contract build --package quasar-vault --profile release</span>
<span class="t-dim">[no_std WASM ]</span> quasar_vault.wasm (27.9 KB) + quasar_price_guard.wasm (12.8 KB)
<span class="t-dim">[CAP-0087 PQ ]</span> Hybrid Ed25519 / secp256r1 + <span class="t-hi">3,309B NIST FIPS 204 ML-DSA-65</span>
<span class="t-dim">[CAP-0084 Mux]</span> Single contract routing <span class="t-ok">2^64 W... virtual sub-accounts</span> (0 child deploys)
<span class="t-dim">[comma.ai OSS]</span> <span class="t-hi">opendbc PR #4247</span>: 100 Hz CAN TX fuzzer across <span class="t-ok">192 car platforms</span>
<span class="t-ok">✔ 9 / 9 Stellar Protocol 30 ("Bell") Testnet Transactions Verified ★</span>`,

    mcp: `<span class="t-cmd">$ evalforge-mcp verify --suite all --sandbox docker-airgap</span>
<span class="t-dim">[FastMCP RPC ]</span> 6 schema-validated agent tools online (JSON-RPC 2.0)
<span class="t-dim">[Cgroup Cage ]</span> --network=none --read-only --memory=256m --pids-limit=64 (~28 ms/run)
<span class="t-dim">[AST Gate    ]</span> Scanning 17 rules: <span class="t-warn">RH002(__eq__ spoof)</span>, <span class="t-warn">RH004(sys._getframe)</span>, SEC001..010
<span class="t-dim">[Holdout Lock]</span> SHA-256 test integrity verified + hidden evaluation split executed
<span class="t-ok">✔ 20 / 20 Reference Agents PASSED  |  20 / 20 Reward-Hacking Patches BLOCKED ★</span>`,

    medslm: `<span class="t-cmd">$ torchrun train_medslm.py --arch llama_47m --tokens 903.7M --bf16</span>
<span class="t-dim">[Corpus      ]</span> 1.04M PubMed abstracts + 89.6K PMC papers &rarr; <span class="t-hi">903.7M leak-free tokens</span>
<span class="t-dim">[Custom BPE  ]</span> 16,384-vocab lossless biomedical BPE (<span class="t-ok">4.69</span> vs GPT-2 4.58 chars/tok)
<span class="t-dim">[250M Ablate ]</span> LLaMA 20.41 PPL vs GPT-2 22.11 PPL (<span class="t-ok">wins 96.1% of 29,976 windows</span>, t=298.9)
<span class="t-dim">[Full 903.7M ]</span> <span class="t-ok">16.17 Test PPL</span> in 5.7 GPU-hours (8 GB VRAM, uint16 memmap streaming)
<span class="t-ok">✔ PubMedQA SFT: 66.8% Acc (66.9% clean post 13-gram decontamination audit)</span>`
  };

  const consoleBody = document.getElementById("console-body");
  if (consoleBody) {
    consoleBody.innerHTML = CONSOLE_SNIPPETS.mla;
    document.querySelectorAll(".c-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".c-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const key = tab.getAttribute("data-cmd");
        if (CONSOLE_SNIPPETS[key]) {
          consoleBody.innerHTML = CONSOLE_SNIPPETS[key];
        }
      });
    });
  }

  // 4. INTERACTIVE BENCHMARK SUITE TABS
  const SUITES = {
    tpu: {
      title: "DeepSeek-V2 MLA Decode in JAX/XLA (B=16, S=2048, BF16) & Pallas TPU Suite",
      repo: "mrabhigyan/xla-pallas-perf-bench",
      url: "https://github.com/mrabhigyan/xla-pallas-perf-bench",
      desc: "Algebraic W^UK and W^UV matrix absorption avoids materializing per-head (B, S, H, D) K/V tensors in HBM, verified via compiled XLA HLO cost_analysis() and synchronized block_until_ready() timing.",
      rows: [
        { label: "Unabsorbed MLA Decode (HLO)", pct: 100, cls: "fill-red", stat: "8.681 GFLOPs · 326.2 ms", col: "#fca5a5" },
        { label: "Matrix-Absorbed MLA (JAX JIT)", pct: 4, cls: "fill-cyan", stat: "0.162 GFLOPs · 11.97 ms (27.3×) ★", col: "#7dd3fc" },
        { label: "HBM Bytes Accessed (B=8, S=2048)", pct: 13, cls: "fill-violet", stat: "39.4 MB vs 308.7 MB (7.8× less)", col: "#c4b5fd" },
        { label: "Adversarial TPU Verifier Matrix", pct: 100, cls: "fill-emerald", stat: "6/6 Ref Pass · 6/6 Cheats Blocked", col: "#6ee7b7" }
      ],
      notes: [
        "Pallas RMSNorm BF16 Err: 0.00e+00",
        "Pallas 2D VREG FlashAttn Err: 5.96e-07",
        "SPMD lax.psum vs all_gather: 2.49× FLOP cut",
        "Colab TPU v5e & v6e Trillium Ready"
      ]
    },
    slm: {
      title: "Controlled 47M Biomedical Transformer Ablation & 903.7M-Token Pre-Training",
      repo: "mrabhigyan/Medical_SLM",
      url: "https://github.com/mrabhigyan/Medical_SLM",
      desc: "Trained from random initialization on identical deduplicated PubMed & PMC token streams with a custom 16,384-vocab byte-level BPE tokenizer on a single 8 GB GPU.",
      rows: [
        { label: "MedSLM-GPT2 Baseline (250M tok)", pct: 88, cls: "fill-red", stat: "22.11 Test PPL · 1,024 KV floats", col: "#fca5a5" },
        { label: "MedSLM-MLA (250M tok · 6.4× KV)", pct: 76, cls: "fill-violet", stat: "21.51 Test PPL · 160 KV floats ★", col: "#c4b5fd" },
        { label: "MedSLM-LLaMA (250M tok Ablation)", pct: 66, cls: "fill-cyan", stat: "20.41 Test PPL (wins 96.1% windows)", col: "#7dd3fc" },
        { label: "MedSLM-LLaMA Scaled (903.7M tok)", pct: 46, cls: "fill-emerald", stat: "16.17 PPL · 66.9% Clean PubMedQA ★", col: "#6ee7b7" }
      ],
      notes: [
        "Paired t-test over 29,976 windows: t = 298.9",
        "Custom 16k BPE: 4.69 vs 4.58 chars/tok",
        "13-Gram Decontamination Audit Verified",
        "ISI Kolkata Research (Grade: Excellent)"
      ]
    },
    rl: {
      title: "Clinical VLM Dual-Adapter GRPO (<3 GB VRAM) & EvalForge-MCP Sandbox",
      repo: "mrabhigyan/prescription-ocr-rl",
      url: "https://github.com/mrabhigyan/prescription-ocr-rl",
      desc: "Asymmetric clinical reward optimization penalizing silent valid-drug substitutions after 7-attack reward red-teaming, paired with Docker-sandboxed MCP agent verification.",
      rows: [
        { label: "Qwen2.5-VL-3B Zero-Shot", pct: 23.5, cls: "fill-red", stat: "23.5% Acc (dosage hallucinations)", col: "#fca5a5" },
        { label: "TrOCR-Large Zero-Shot", pct: 40.3, cls: "fill-violet", stat: "40.3% Acc · 18.6% Silent Drug Sub", col: "#c4b5fd" },
        { label: "TrOCR-Large + LoRA SFT + GRPO", pct: 83.1, cls: "fill-emerald", stat: "83.1% Acc · 5.3% Silent Sub (3.5×) ★", col: "#6ee7b7" },
        { label: "EvalForge-MCP Anti-Cheat Gate", pct: 100, cls: "fill-cyan", stat: "20/20 Cheating Patches Blocked ★", col: "#7dd3fc" }
      ],
      notes: [
        "Schulman unbiased KL under <3 GB VRAM",
        "6 MCP JSON-RPC 2.0 Agent Tools",
        "17 Python AST Anti-Reward-Hacking Rules",
        "Docker --network=none (~28 ms latency)"
      ]
    }
  };

  const benchPanel = document.getElementById("bench-panel");
  function renderSuite(key) {
    const s = SUITES[key];
    if (!s || !benchPanel) return;
    benchPanel.innerHTML = `
      <div class="bench-head">
        <h3>${s.title}</h3>
        <a href="${s.url}" target="_blank" rel="noopener" style="font-family: var(--mono); font-size: 0.78rem; font-weight: 700;">${s.repo} &nearr;</a>
      </div>
      <p class="bench-desc">${s.desc}</p>
      <div class="bar-stack">
        ${s.rows
          .map(
            (r) => `
          <div class="b-row">
            <div class="b-label">${r.label}</div>
            <div class="b-track"><div class="b-fill ${r.cls}" style="width:${r.pct}%"></div></div>
            <div class="b-stat" style="color:${r.col}">${r.stat}</div>
          </div>`
          )
          .join("")}
      </div>
      <div class="bench-notes">
        ${s.notes.map((n) => `<span class="note-chip">${n}</span>`).join("")}
      </div>
    `;
  }

  document.querySelectorAll(".suite-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".suite-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSuite(btn.getAttribute("data-suite"));
    });
  });
  renderSuite("tpu");

  // 5. LIVE MLA MATRIX-ABSORPTION ROOFLINE SIMULATOR
  const batchInput = document.getElementById("sim-batch");
  const seqInput = document.getElementById("sim-seq");

  function fmtMB(bytes) {
    const mb = bytes / (1024 * 1024);
    return mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`;
  }

  function fmtFlops(flops) {
    const g = flops / 1e9;
    return g >= 1000 ? `${(g / 1000).toFixed(2)} TFLOPs` : `${g.toFixed(g < 1 ? 3 : 2)} GFLOPs`;
  }

  function updateSimulator() {
    if (!batchInput || !seqInput) return;
    const B = parseInt(batchInput.value, 10);
    const S = parseInt(seqInput.value, 10);

    document.getElementById("val-batch").textContent = String(B);
    document.getElementById("val-seq").textContent = `${S.toLocaleString()} tokens`;

    // MedSLM 12-layer, H=8, D_nope=64, D_v=64, D_c=128, D_rope=32, BF16 (2 bytes/elem)
    const layers = 12;
    const H = 8;
    const Dn = 64;
    const Dv = 64;
    const Dc = 128;
    const Dr = 32;

    const stdKvBytes = B * S * layers * (2 * H * Dn) * 2;
    const mlaKvBytes = B * S * layers * (Dc + Dr) * 2;

    // Exact single-layer XLA decode FLOP model calibrated to compiled HLO cost_analysis()
    const softmaxAndMask = 26 * B * H * S;
    const naiveUpProj = 2 * B * S * H * Dc * (Dn + Dv);
    const naiveAttn = 2 * B * H * S * (Dn + Dr + Dv) + softmaxAndMask;
    const naiveFlops = naiveUpProj + naiveAttn;

    const absProj = 2 * B * H * Dc * (Dn + Dv);
    const absAttn = 2 * B * H * S * (Dc + Dr + Dc) + softmaxAndMask;
    const absFlops = absProj + absAttn;
    const ratio = naiveFlops / Math.max(absFlops, 1);

    // Single-layer HBM bytes streamed during absorbed decode vs TPU v6e-1 1600 GB/s HBM bandwidth
    const layerStreamBytes = B * S * (Dc + Dr) * 2 + H * Dc * (Dn + Dv) * 2;
    const tpuV6eFloorUs = (layerStreamBytes / 1600e9) * 1e6;

    document.getElementById("sim-kv-std").textContent = fmtMB(stdKvBytes);
    document.getElementById("sim-kv-mla").textContent = fmtMB(mlaKvBytes);
    document.getElementById("sim-flop-naive").textContent = fmtFlops(naiveFlops);
    document.getElementById("sim-flop-abs").textContent = fmtFlops(absFlops);
    document.getElementById("sim-flop-ratio").textContent = `${ratio.toFixed(1)}× Fewer XLA FLOPs`;
    document.getElementById("sim-tpu-floor").textContent =
      tpuV6eFloorUs >= 1000
        ? `${(tpuV6eFloorUs / 1000).toFixed(2)} ms / layer step`
        : `${tpuV6eFloorUs.toFixed(1)} µs / layer step`;
  }

  if (batchInput && seqInput) {
    batchInput.addEventListener("input", updateSimulator);
    seqInput.addEventListener("input", updateSimulator);
    updateSimulator();
  }

  // 6. PROJECT FILTERING
  document.querySelectorAll(".f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".f-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".bento-card").forEach((card) => {
        const cats = (card.getAttribute("data-cats") || "").split(/\s+/);
        if (filter === "all" || cats.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 7. 1-CLICK COPY EMAIL BUTTONS
  function wireCopyBtn(id) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-email") || "singhabhigyankumar@gmail.com";
      const label = btn.querySelector(".copy-label");
      const orig = label ? label.textContent : "Copy Email";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email);
      }
      btn.classList.add("copied");
      if (label) label.textContent = "Copied: " + email;
      setTimeout(() => {
        btn.classList.remove("copied");
        if (label) label.textContent = orig;
      }, 2200);
    });
  }
  wireCopyBtn("hero-copy-email");
  wireCopyBtn("footer-copy-email");

  // 8. TENSORPASS AI CONNECT PORTFOLIO TOOLS & CUSTOM RESULT CARDS
  const PORTFOLIO_SYSTEMS = [
    {
      name: "TorchDoctor AI Studio (TensorPass AI Connect)",
      category: "mcp",
      highlights: "Live at mrabhigyan.github.io/torchdoctor-aiconnect/ — Zero-key Next.js 16 + React 19 PyTorch/LLM diagnostic workbench on @tensorpass/aiconnect v0.1.30 with stateless Streamable HTTP /api/mcp, SEP-2127 discovery, ask-mode tool approval + IDEMPOTENCY_KEY_META, and OpenAI SDK via aiconnect.fetch.",
      url: "https://mrabhigyan.github.io/torchdoctor-aiconnect/"
    },
    {
      name: "TorchDoctor (26-Rule AST & Pickle-RCE Scanner)",
      category: "security",
      highlights: "Zero-dependency Python AST analyzer, --fix-diff auto-patcher, zero-execution .pt/.pkl Pickle VM disassembler, GitHub Marketplace Action (SARIF 2.1.0), and JSON-RPC 2.0 MCP server.",
      url: "https://github.com/mrabhigyan/torchdoctor"
    },
    {
      name: "XLA-Pallas-Perf-Bench (Cloud TPU Mosaic & MLA)",
      category: "kernels",
      highlights: "(8, 128)-aligned Pallas VMEM RMSNorm (0.00e+00 err) & 2D VREG Causal FlashAttention (5.96e-7 err), plus matrix-absorbed DeepSeek-V2 MLA JAX JIT cutting XLA HLO FLOPs 53.4x (up to 29.2x faster).",
      url: "https://github.com/mrabhigyan/xla-pallas-perf-bench"
    },
    {
      name: "EvalForge-MCP (Sandboxed Agent Verifier)",
      category: "mcp",
      highlights: "FastMCP JSON-RPC 2.0 server with 6 agent tools, --network=none Docker cgroup sandbox (~28 ms), and 17 AST anti-reward-hacking rules blocking 20/20 cheating patches across 60 rollouts.",
      url: "https://github.com/mrabhigyan/evalforge-mcp"
    },
    {
      name: "MedSLM (47M Biomedical LLM Pre-Trained From Scratch)",
      category: "llm",
      highlights: "Pre-trained 47M LLaMA, GPT-2, and DeepSeek-V2 MLA Transformers on 903.7M PubMed/PMC tokens in 5.7 GPU-hours (16.17 PPL; 6.4x MLA KV compression; 66.9% clean PubMedQA).",
      url: "https://github.com/mrabhigyan/Medical_SLM"
    },
    {
      name: "AegisML-Ops (Feature Store, GBDT & Speculative Serving)",
      category: "llm",
      highlights: "100% AS-OF point-in-time parity, Newton GBDT reranker (NDCG@10 0.9553), CoW PagedAttention (5.73x batch), speculative decoding (3.76x speedup), and AWQ-INT4.",
      url: "https://github.com/mrabhigyan/aegisml-serving-mlops"
    },
    {
      name: "FlashGPU-CUDA-WebGPU",
      category: "kernels",
      highlights: "CUDA C++17 nvcuda::wmma Tensor-Core GEMM, warp-tiled FlashAttention-2 (33x fewer HBM bytes, 84.6% A100 roofline), XOR bank-conflict-free swizzling, and WebGPU WGSL shaders.",
      url: "https://github.com/mrabhigyan/flashgpu-cuda-webgpu"
    },
    {
      name: "QuasarVault (Post-Quantum Rust/WASM Treasury)",
      category: "rust",
      highlights: "40.7 KB no_std Rust Soroban WASM contracts enforcing hybrid Ed25519/WebAuthn + 3,309-byte NIST FIPS 204 ML-DSA-65 signatures (9 verified Stellar Protocol 30 Testnet txs).",
      url: "https://github.com/mrabhigyan/quasar-vault"
    },
    {
      name: "comma.ai opendbc#4247 & Agentic Web#372",
      category: "rust",
      highlights: "100 Hz CAN-bus CarController TX safety fuzzer across 192 vehicle platforms against MISRA C:2012 libsafety (patched Ford & VW MEB bugs), plus Cognizant Agentic Web VerdictSLA.",
      url: "https://github.com/commaai/opendbc/pull/4247"
    },
    {
      name: "Indratos & Velmask Zero-Exfiltration Security Suite",
      category: "security",
      highlights: "Founder at indratos.com & velmask.com/tools — CSP Trusted Types air-gapped client-side AI PII redaction verified with Playwright zero-exfiltration E2E suites.",
      url: "https://indratos.com"
    }
  ];

  const chatEl = document.getElementById("portfolio-ai-chat");
  if (chatEl) {
    chatEl.tools = {
      async listTools() {
        return [
          {
            name: "search_engineering_systems",
            description: "Search Abhigyan Kumar Singh's flagship engineering repositories and open-source work by keyword or category (kernels, mcp, rust, security, llm).",
            inputSchema: {
              type: "object",
              properties: {
                query: { type: "string", description: "Optional keyword such as TensorPass, TorchDoctor, Pallas, MLA, Rust, or MCP." },
                category: {
                  type: "string",
                  enum: ["all", "kernels", "mcp", "rust", "security", "llm"],
                  description: "Optional domain filter."
                }
              }
            }
          },
          {
            name: "simulate_mla_roofline",
            description: "Compute BF16 KV-cache compression, XLA decode FLOP savings, and Cloud TPU v6e-1 HBM latency floor for MedSLM-MLA, and update the live simulator on the page.",
            inputSchema: {
              type: "object",
              properties: {
                batchSize: { type: "integer", minimum: 1, maximum: 64, description: "Batch size B (1 to 64)." },
                seqLen: { type: "integer", minimum: 512, maximum: 32768, description: "Cached sequence length S in tokens (512 to 32768)." }
              },
              required: ["batchSize", "seqLen"]
            }
          },
          {
            name: "get_candidate_profile",
            description: "Return Abhigyan Kumar Singh's verified research credentials (ISI Kolkata, IIT Indore, BIT Mesra), Indratos leadership, and contact links.",
            inputSchema: { type: "object", properties: {} }
          }
        ];
      },
      async callTool(name, args) {
        if (name === "search_engineering_systems") {
          const q = String((args && args.query) || "").trim().toLowerCase();
          const cat = String((args && args.category) || "all").toLowerCase();
          const hits = PORTFOLIO_SYSTEMS.filter((item) => {
            const catOk = cat === "all" || !cat || item.category === cat;
            const qOk = !q || `${item.name} ${item.category} ${item.highlights}`.toLowerCase().includes(q);
            return catOk && qOk;
          });
          return JSON.stringify(hits.length ? hits : PORTFOLIO_SYSTEMS.slice(0, 5));
        }
        if (name === "simulate_mla_roofline") {
          const B = Math.max(1, Math.min(64, Number((args && args.batchSize) || 16)));
          const S = Math.max(512, Math.min(32768, Number((args && args.seqLen) || 2048)));
          if (batchInput && seqInput) {
            batchInput.value = String(B);
            seqInput.value = String(Math.round(S / 512) * 512);
            updateSimulator();
          }
          const layers = 12, H = 8, Dn = 64, Dv = 64, Dc = 128, Dr = 32;
          const stdKvMB = (B * S * layers * (2 * H * Dn) * 2) / (1024 * 1024);
          const mlaKvMB = (B * S * layers * (Dc + Dr) * 2) / (1024 * 1024);
          const softmaxMask = 26 * B * H * S;
          const naiveGflops = (2 * B * S * H * Dc * (Dn + Dv) + 2 * B * H * S * (Dn + Dr + Dv) + softmaxMask) / 1e9;
          const absGflops = (2 * B * H * Dc * (Dn + Dv) + 2 * B * H * S * (Dc + Dr + Dc) + softmaxMask) / 1e9;
          const streamBytes = B * S * (Dc + Dr) * 2 + H * Dc * (Dn + Dv) * 2;
          const tpuV6eUs = (streamBytes / 1600e9) * 1e6;
          return JSON.stringify({
            batchSize: B,
            seqLen: S,
            standardKvCacheMB: Number(stdKvMB.toFixed(2)),
            mlaKvCacheMB: Number(mlaKvMB.toFixed(2)),
            kvCompressionRatio: "6.40x",
            unabsorbedDecodeGflops: Number(naiveGflops.toFixed(3)),
            absorbedDecodeGflops: Number(absGflops.toFixed(3)),
            flopReductionRatio: `${(naiveGflops / absGflops).toFixed(1)}x`,
            tpuV6eLayerFloorUs: Number(tpuV6eUs.toFixed(1))
          });
        }
        if (name === "get_candidate_profile") {
          return JSON.stringify({
            name: "Abhigyan Kumar Singh",
            github: "https://github.com/mrabhigyan",
            portfolio: "https://mrabhigyan.github.io",
            email: "singhabhigyankumar@gmail.com",
            roles: [
              "Founding AI & Systems Engineer at Indratos (indratos.com) & Velmask (velmask.com)",
              "ML & AI Research Intern at Indian Statistical Institute (ISI), Kolkata — Grade: Excellent",
              "Network & Web Security Research Intern at IIT Indore",
              "B.Tech in Information Technology at BIT Mesra (7.98 / 10.0 CGPA)"
            ],
            coreStrengths: [
              "TensorPass AI Connect & Model Context Protocol (Streamable HTTP MCP, SEP-2127, AST sandboxes)",
              "Cloud TPU Pallas / JAX / XLA StableHLO & CUDA C++17 Tensor-Core Kernels",
              "PyTorch LLM Pre-Training (903.7M tokens), GRPO RL, & Silent ML Bug Detection (TorchDoctor)",
              "no_std Rust WebAssembly Post-Quantum Cryptography & MISRA C Safety Fuzzing (comma.ai)"
            ]
          });
        }
        throw new Error(`Unknown tool: ${name}`);
      }
    };

    chatEl.renderToolResults = (turn) => {
      const box = document.createElement("div");
      box.className = "ak-ai-cards";
      for (const entry of turn.tools || []) {
        if (!entry.result) continue;
        try {
          const parsed = JSON.parse(entry.result);
          if (entry.call.name === "search_engineering_systems" && Array.isArray(parsed)) {
            for (const item of parsed.slice(0, 3)) {
              const card = document.createElement("div");
              card.className = "ak-ai-card";
              const title = document.createElement("strong");
              title.textContent = item.name;
              const desc = document.createElement("p");
              desc.textContent = item.highlights;
              card.append(title, desc);
              box.append(card);
            }
          } else if (entry.call.name === "simulate_mla_roofline" && parsed.flopReductionRatio) {
            const card = document.createElement("div");
            card.className = "ak-ai-card";
            const title = document.createElement("strong");
            title.textContent = `Live Simulator Updated (B=${parsed.batchSize}, S=${parsed.seqLen})`;
            const desc = document.createElement("p");
            desc.textContent = `KV Cache: ${parsed.standardKvCacheMB} MB -> ${parsed.mlaKvCacheMB} MB (${parsed.kvCompressionRatio}) · Decode FLOPs: ${parsed.unabsorbedDecodeGflops} -> ${parsed.absorbedDecodeGflops} GFLOPs (${parsed.flopReductionRatio} cut) · TPU v6e Floor: ${parsed.tpuV6eLayerFloorUs} us`;
            card.append(title, desc);
            box.append(card);
          }
        } catch (_e) {
          // Ignore non-JSON tool error text
        }
      }
      return box.childElementCount ? box : null;
    };
  }

  const openAiBtn = document.getElementById("open-ai-assistant");
  if (openAiBtn && chatEl) {
    openAiBtn.addEventListener("click", () => {
      if (typeof chatEl.show === "function") {
        chatEl.show();
      } else {
        chatEl.setAttribute("open", "");
      }
    });
  }
})();
