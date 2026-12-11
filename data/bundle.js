window.INTEL_DATA = {
  "generated_at": "2026-12-11T10:10:30.464168+00:00",
  "org": {
    "company_name": "AI 工业情报局",
    "company_id": "ai-intel-agency",
    "mission": "专注 AI 工业界一线工程突破（推理、训练、算子、算力适配、开源 Agent 框架）与头部大模型公司/系统研究论文，每日输出 5-12 条高纯度中文工程情报。",
    "policies": {
      "daily_main_min": 5,
      "daily_main_max": 12,
      "score_scale": 10.0,
      "important_threshold": 8.5,
      "main_edition_min_score": 7.0,
      "active_archive_days": 14,
      "fetch_buffer_hours": 72,
      "show_collapsed_backup": true,
      "language": "zh-CN（写给 AI 工程师的简洁技术简报：Prefill/Decode、PD 分离、KV Cache、FP8/NVFP4、CUDA Graph、FSDP2、MoE、LoRA 等标准术语直接使用，不幼稚化转译；只过滤源码内部类名、冷门缩写与冗长子依赖小版本号）",
      "top3_style": "3 条极简速览，每条聚焦 1 个最核心重点，采用『短标题｜一句话工程结论（45字以内）』格式",
      "paper_two_stage_deep_read": true,
      "strict_zero_hallucination": "所有情报卡片必须保留至少 1 条来自原始输入物料的真实 source_url，严禁编造链接、版本号或基准数据。"
    },
    "chief_editor": {
      "id": "L0.5",
      "name": "总编与历史去重网关",
      "model_tier": "inherit",
      "responsibilities": [
        "跨三个 L1 部门合并同一事件，消除重复报道",
        "对照 SQLite 近 14 天活跃事件库：无新增量则静默吸收链接不推送，有实质进展则标为 UPDATE 并续写时间线，全新事件标为 NEW",
        "对所有候选新闻统一给出 0.0-10.0 的最终工程价值评分（保留 1 位小数），≥8.5 分自动标为重要，按分数降序精选 5-12 条进入主版面，低于 7.0 分或落选的次要条目归入底部折叠备查",
        "提炼顶部「今日 30 秒必看 Top 3」跨部门核心结论",
        "不篡改 L1 主管的技术研判，仅汇总并转交各 L1 的增编/加源提案给 CEO"
      ]
    },
    "departments": [
      {
        "id": "L1-A",
        "code": "inference_engineering",
        "name": "推理与服务化工程部",
        "short_name": "推理与工程",
        "color": "#2563eb",
        "model_tier": "pro",
        "director_title": "L1-A 推理与工程主管",
        "mandate": "负责推理引擎、底层算子与量化、开源 Agent 与 Coding 工具链工程突破的审稿与分级，关注吞吐/延迟/显存指标、Breaking Change 与生产落地价值。",
        "specialists": [
          {
            "id": "A1",
            "name": "主流推理引擎专员",
            "model_tier": "flash",
            "focus": "vLLM、SGLang、TensorRT-LLM、LMCache 等推理引擎的 Releases、关键架构 PR、工程博客，重点提取吞吐/显存/TTFT 指标、新模型 Day-0 支持、PD 分离与 Breaking Changes。"
          },
          {
            "id": "A2",
            "name": "算子编译、量化与端侧部署专员",
            "model_tier": "flash",
            "focus": "FlashAttention、Triton、TileLang、Cutlass、FP4/FP8 量化方案、llama.cpp、MLX 等底层算子与端侧推理工程突破。"
          },
          {
            "id": "A3",
            "name": "开源 Agent 框架与协议工程专员",
            "model_tier": "flash",
            "focus": "MCP 协议更新、主流开源 Agent 运行时与 Coding Agent 工具链（如 LangGraph、OpenAI Agents SDK、OpenHands、Claude Code / Codex 生态开源框架等）的重大版本、架构演进与工程实践。"
          }
        ]
      },
      {
        "id": "L1-B",
        "code": "training_compute",
        "name": "大规模训练、算力与国产适配部",
        "short_name": "训练与算力",
        "color": "#059669",
        "model_tier": "pro",
        "director_title": "L1-B 训练与算力主管",
        "mandate": "负责分布式预训练、RL 后训练系统工程、芯片软件栈与国产算力开源主线适配的审稿与分级，拒绝空泛硬件通稿，只留有实测与代码落地的工程动态。",
        "specialists": [
          {
            "id": "B1",
            "name": "分布式与后训练（RL）系统专员",
            "model_tier": "flash",
            "focus": "PyTorch、Megatron-LM、DeepSpeed、TorchTitan、verl、OpenRLHF、TRL 等大规模分布式训练与 RL 后训练系统的关键版本、架构优化与集群容错突破。"
          },
          {
            "id": "B2",
            "name": "芯片底座与国产算力开源适配专员",
            "model_tier": "flash",
            "focus": "CUDA/ROCm/NCCL 关键软件栈更新，以及昇腾（vllm-ascend / CANN / MindSpeed）等国产算力向 PyTorch、vLLM、SGLang 等主流开源生态合入的适配发布、性能实测与关键 PR。"
          }
        ]
      },
      {
        "id": "L1-C",
        "code": "frontier_research",
        "name": "工业界研究与一线论文部",
        "short_name": "前沿与论文",
        "color": "#7c3aed",
        "model_tier": "pro",
        "director_title": "L1-C 工业界研究主管",
        "mandate": "全量把关头部大模型公司发布的技术报告与论文，以及 arXiv / HF Daily Papers 中真正具有工程转化价值与算法突破的硬核论文；严厉过滤灌水论文与营销稿。",
        "specialists": [
          {
            "id": "C1",
            "name": "头部大模型公司论文全量雷达专员",
            "model_tier": "flash",
            "focus": "OpenAI、Anthropic、DeepSeek、Google DeepMind、Meta AI、Qwen、ByteDance Seed、Mistral、xAI 等头部实验室的官网研究页、System Card、GitHub 技术报告与论文，发一篇抓一篇并提取核心突破。"
          },
          {
            "id": "C2",
            "name": "工业界系统与核心算法论文专员",
            "model_tier": "flash",
            "focus": "arXiv (cs.DC / cs.LG / cs.CL / cs.AI) 与 Hugging Face Daily Papers 中聚焦推理加速、KV Cache、长上下文、MoE、RL 算法、Agent 系统架构的高价值论文，按工程可落地性与实验说服力筛选。"
          }
        ]
      }
    ]
  },
  "editions": [
    {
      "edition_date": "2026-12-11",
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "top3_takeaways": [
        "Vera Rubin 推理实测｜vLLM + Dynamo 跑 Kimi K3.1 Pro，单卡吞吐最高达 GB300 的 8 倍。",
        "异步多 LoRA 训练｜MintZero 消除跨卡集合通信，稀疏并发吞吐最高达 FSDP2 的 5.58 倍。",
        "推理引擎升级预警｜TensorRT-LLM v1.4.0rc6 存在 Chunked Prefill 崩溃缺陷，vLLM v0.35.0 默认切至 Python 3.14。"
      ],
      "main_event_ids": [
        "evt-20261211-a1-a502cd67",
        "evt-20261211-a1-3e8052c4",
        "evt-20261211-c1-54181dd0",
        "evt-20261211-c2-75244d1c",
        "evt-20261211-a2-49c309fb",
        "evt-20261211-c1-a45f8512",
        "evt-20261211-c1-b0ead1d3",
        "evt-20261211-a1-b398ccbe",
        "evt-20261211-c1-b79b91d7",
        "evt-20261211-b2-dabbbe4f",
        "evt-20261211-b1-48c77eb3",
        "evt-20261211-a3-269b1338"
      ],
      "p2_items": [
        {
          "one_liner": "单次前向同时验证并生成草稿，单卡 GB300 自回归吞吐最高提升 2.2 倍。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-10T00:00:00+00:00",
          "title": "vLLM Day-0 支持 ZAYA1.5-8B-Diffusion：单次前向自投机解码提升吞吐至 2.2 倍",
          "url": "https://vllm.ai/blog/2026-12-10-zaya1.5-8b-diffusion",
          "score": 6.9
        },
        {
          "one_liner": "零依赖修复多轮 Agent 缓存命中崩塌至 86%+，无损 KVZ1 压缩率达 1.60 倍。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-08T21:54:31+00:00",
          "title": "KVBytePack v0.5.0：诊断字节级 Prompt Cache 失效并实现无损 KV 压缩",
          "url": "https://arxiv.org/abs/2612.14019",
          "score": 6.9
        },
        {
          "one_liner": "开源 5.58 万小时双通道语料与 1.7B-9B 模型，80ms 打断并异步委派代码 Agent。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-08T18:56:50+00:00",
          "title": "AmphionLive：开源全双工语音交互 Agent，支持 80 ms 打断与异步委派 Claude Code/Codex",
          "url": "https://arxiv.org/abs/2612.13684",
          "score": 6.9
        },
        {
          "one_liner": "默认取消 max_turns=10 上限且 MCP Guardian 逐次鉴权，需防循环账单暴涨。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-09T05:58:13+00:00",
          "title": "OpenAI Agents SDK v1.0.0-alpha.6：移除默认调用上限并接入 MCP Guardian 审查",
          "url": "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6",
          "score": 6.8
        },
        {
          "one_liner": "开源主线打通昇腾 950 MXFP8 C8 KV 读写与 PD 分离视图，对齐下代低比特栈。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-10T01:31:33+00:00",
          "title": "vllm-ascend 为昇腾 950 新增 MXFP8 C8 KV Cache 并预留 A2/A3 INT8 接口",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/24381",
          "score": 6.8
        },
        {
          "one_liner": "全系弃用 Python 3.10 并换用 meteorjson，Pregel 引入增量流优化。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-11T00:26:40+00:00",
          "title": "LangGraph 1.3.x 全家桶更新：引入 TranscriptChannel 并淘汰 Python 3.10 与 orjson",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/1.3.2",
          "score": 6.7
        },
        {
          "one_liner": "支持不重启 Worker 原位恢复 KV 区 HBM UCE 并联动重建 PD 连接与前缀缓存。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-09T17:09:43+00:00",
          "title": "vllm-ascend 支持 KV Cache HBM 不可纠正错误（UCE）原位恢复",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/22274",
          "score": 6.7
        },
        {
          "one_liner": "支持 /plugins 检索与托管网关 OTel 导出，修复自动压缩丢引导消息与参数泄露。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-11T00:33:58+00:00",
          "title": "OpenAI Codex 0.177.0：云端 /plugins 检索、受控 OTel 导出与沙箱元数据防护",
          "url": "https://github.com/openai/codex/releases/tag/rust-v0.177.0",
          "score": 6.6
        },
        {
          "one_liner": "接入 FlashInfer 0.7.4 batch_invariant 算子，根治 SM107 批处理输出漂移。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-08T00:48:01+00:00",
          "title": "SGLang 修复 NVIDIA SM107 下 MXFP8 稠密推理路径的 Batch 确定性",
          "url": "https://github.com/sgl-project/sglang/pull/52696",
          "score": 6.6
        },
        {
          "one_liner": "稀疏注意力接入 CUDA IPC 头组流水线实现 Ulysses 通算重叠，SM90 FP8 自动回退。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-11T01:04:58+00:00",
          "title": "SGLang 为 MiniMax-H3 实现 SubBlock 稀疏注意力与 Ulysses 通信流水线重叠",
          "url": "https://github.com/sgl-project/sglang/pull/50120",
          "score": 6.6
        },
        {
          "one_liner": "MoE All-to-All 量化最高提速 82 倍，新增 Rubin 稀疏注意力与 NVFP4 MoE。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-10T02:32:44+00:00",
          "title": "FlashInfer 发布 v0.7.8rc1/rc2：MoE All-to-All 量化提速最高 82 倍，Rubin 稀疏注意力与 NVFP4 MoE 后端密集落地",
          "url": "https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8rc1",
          "score": 6.5
        },
        {
          "one_liner": "以可执行纯代码及 MDCT 音频统一跨模态生成与编辑，9 项任务验证并开源。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-08T19:00:00+00:00",
          "title": "Qwen-SVG：基于纯代码表征的视觉-语言-音频统一生成框架",
          "url": "https://arxiv.org/abs/2612.15631",
          "score": 6.5
        },
        {
          "one_liner": "纯 CUDA 解耦渲染达单卡 6.5 万世界与百万 FPS，两行接入 Isaac Lab 并开源。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-08T19:00:00+00:00",
          "title": "SpatialRT：基于纯 CUDA 渲染解耦的 200x+ RL 与具身仿真加速引擎",
          "url": "https://arxiv.org/abs/2612.14607",
          "score": 6.5
        },
        {
          "one_liner": "显式透传 gate/up 交织元数据并将无界专家锁为 FP8 激活，修复 MI355X 输出损坏。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-10T15:03:59+00:00",
          "title": "SGLang 修复 AMD ROCm MI355X 上 MiMo-V2.6 的 MXFP4 推理乱码问题",
          "url": "https://github.com/sgl-project/sglang/pull/41573",
          "score": 6.5
        },
        {
          "one_liner": "推进 SM100/sm_107 原生 MXFP8 PV 调度，修复块稀疏 CuTe-DSL JIT 崩溃。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-09T08:15:55+00:00",
          "title": "FlashAttention 发布 fa4-v4.0.0.beta43：推进 SM100/sm_107 原生 MXFP8 PV 调度与块稀疏 CuTe DSL 稳定性修复",
          "url": "https://github.com/Dao-AILab/flash-attention/releases/tag/fa4-v4.0.0.beta43",
          "score": 6.4
        },
        {
          "one_liner": "新增单遍 FP8 DeCo-Attention 后端，覆盖 SM90-SM107 及 Varlen 因果掩码。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-08T18:53:42+00:00",
          "title": "FlashInfer 新增 Cake FP8 DeCo-Attention 后端，覆盖 SM90 至 SM107 与 Varlen 因果掩码",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10484",
          "score": 6.4
        },
        {
          "one_liner": "统一抽象 NIXL 与昇腾 HIXL 单边 RDMA 契约，支撑异构 RL 权重同步（Draft）。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-11T02:37:06+00:00",
          "title": "verl 引入硬件中立单边 RDMA P2P 传输层（PR#8940），支持 NIXL 与昇腾 HIXL",
          "url": "https://github.com/verl-project/verl/pull/8940",
          "score": 6.4
        },
        {
          "one_liner": "跨阶段重放稀疏注意力与 MoE 路由，长上下文 RL 端到端最高加速 2.64 倍。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-10T03:47:57+00:00",
          "title": "CanonSparse：通过重放稀疏计算模式实现 2.64 倍长上下文 RL 加速",
          "url": "https://arxiv.org/abs/2612.16055",
          "score": 6.4
        },
        {
          "one_liner": "免蒸馏纯 RL 370 步将 4B 推至 SWE-bench Verified 61.33%，全量开源。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-09T12:58:55+00:00",
          "title": "OpenFrogNano：纯闭环强化学习训练 4B 代码 Agent 达 SWE-bench Verified 61.33%",
          "url": "https://arxiv.org/abs/2612.14924",
          "score": 6.4
        },
        {
          "one_liner": "Mooncake 池引入冷页压缩编解码并跳过活跃 NVFP4 KV 的二次量化。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-10T08:18:41+00:00",
          "title": "TensorRT-LLM Mooncake 内存池接入 KV Cache 冷页编解码器，支持 NVFP4 跳过二次量化",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22566",
          "score": 6.4
        },
        {
          "one_liner": "为 RISC-V 端侧 CPU 补齐 FP16 与 FP8 E4M3 原生 RVV 向量点积加速原语。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-11T05:30:23+00:00",
          "title": "llama.cpp b13159：ggml-cpu 新增 RISC-V Vector（RVV）F16 与 FP8 E4M3 点积算子",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13159",
          "score": 6.4
        },
        {
          "one_liner": "新增 ROCm Triton 训练算子与 CUDA JSD 核，修复 ZeRO-3 量化存储与 AutoTP 缺漏。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-11T00:38:29+00:00",
          "title": "DeepSpeed 发布 v0.20.3 维护版本：新增 ROCm Triton 训练算子并修复 ZeRO-3 与 AutoTP 缺陷",
          "url": "https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.3",
          "score": 6.4
        },
        {
          "one_liner": "8 卡真实训练栈串联预训练至 RLHF 全闭环评测，8 款前沿模型最优 pass@1 仅 3.4%。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T18:59:30+00:00",
          "title": "Mini-Frontier-Lab：面向从零训练大模型全流程的 Agent 自动化研究基准",
          "url": "https://arxiv.org/abs/2612.17333",
          "score": 6.4
        },
        {
          "one_liner": "合入 SM107 优化并删除旧 RuntimeHooks 兼容层，含多项 KV 接口破坏变更。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-11T06:36:40+00:00",
          "title": "TensorRT-LLM 合入 MiniMax-M3.1-Flash Rubin (SM107) 优化并移除旧版 RuntimeHooks 兼容层",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22263",
          "score": 6.3
        },
        {
          "one_liner": "将 KDA 线性注意力验证与回写推进至 Blackwell UMMA 原生持久化路径。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-08T01:43:04+00:00",
          "title": "FlashInfer 为 KDA（Kimi K3）ReplaySSM 新增 tcgen05/UMMA 持久化后端",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/9762",
          "score": 6.3
        },
        {
          "one_liner": "将 Gumbel-Max 采样融合进 Blackwell 持久化 GEMM 尾声，减少大词表写回开销。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-08T16:33:44+00:00",
          "title": "TensorRT-LLM Blackwell 持久化 GEMM 新增精确 Block-32 Gumbel-Max Argmax Epilogue",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23189",
          "score": 6.3
        },
        {
          "one_liner": "将 Vulkan 着色器二维数组展平为一维，挽回 AMD RADV 驱动 2-3 倍性能退化。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-11T06:54:11+00:00",
          "title": "llama.cpp b13171：Vulkan 支持非 FP16 设备 LIGHTNING_INDEXER 并消除 RADV 2-3 倍性能退化",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13171",
          "score": 6.3
        },
        {
          "one_liner": "改用精确内部重叠检测，修复 torch.compile 在 unfold 等滑窗视图下静默算错梯度。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-11T04:08:33+00:00",
          "title": "PyTorch 修复 torch.compile 返回 unfold 等重叠视图时的 AOTAutograd 梯度计算错误（#208664）",
          "url": "https://github.com/pytorch/pytorch/releases/tag/viable%2Fstrict%2F1796977704",
          "score": 6.3
        },
        {
          "one_liner": "验证后回滚语法状态机并提速 bitmask，消除 34-127ms 单步主机开销。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-09T03:33:40+00:00",
          "title": "TensorRT-LLM 支持 DSpark 投机解码与 Guided Decoding 协同并大幅提速主机端掩码构建",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22383",
          "score": 6.2
        },
        {
          "one_liner": "支持原地直载预量化 FP8/NVFP4/MXFP4 专家权重，消除双份显存与重定量损耗。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-08T13:18:34+00:00",
          "title": "FlashInfer batch_invariant MoE 支持直接加载预量化 FP8/NVFP4/MXFP4 权重",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10266",
          "score": 6.2
        },
        {
          "one_liner": "强制校验 MCP OAuth 源并加固 Shell 策略检查，默认沙箱移除全局 npm/npx。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-08T22:45:44+00:00",
          "title": "Gemini CLI v0.73.0 & v0.74.0-preview.0：MCP OAuth 源校验、ACP 会话关闭与沙箱精简",
          "url": "https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0",
          "score": 6.2
        },
        {
          "one_liner": "通过占位 ID 分块覆写嵌入行，低侵入兼容 Chunked Prefill 与前缀缓存复用。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-09T00:33:37+00:00",
          "title": "TensorRT-LLM PyTorch 后端支持传入预计算 prompt_embeds，原生兼容 Chunked Prefill 与 KV 复用",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22635",
          "score": 6.2
        },
        {
          "one_liner": "上线第三方扩展市场与团队共享工作区复用，并修复 Canvas 容器 OpenSSL 漏洞。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-11T02:33:49+00:00",
          "title": "OpenHands v1.51.0–v1.53.0：统一扩展市场、团队对话共享与多沙箱工作区复用",
          "url": "https://github.com/OpenHands/OpenHands/releases/tag/v1.53.0",
          "score": 6.2
        },
        {
          "one_liner": "PD 分离 Context 节点跳过无用 Decode 图捕获并支持跳过重复 Eager 前向。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-10T03:22:40+00:00",
          "title": "TensorRT-LLM 优化 PD 分离启动耗时：Context 节点跳过 Decode CUDA Graph 捕获",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23124",
          "score": 6.1
        },
        {
          "one_liner": "通过 Runner 记忆化与启动参数化削减确定性 MoE 小批量主机开销与编译数。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-09T19:35:11+00:00",
          "title": "FlashInfer 大幅削减 batch_invariant MoE 的主机调度开销与 JIT 编译数量",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10410",
          "score": 6.1
        },
        {
          "one_liner": "披露 Rubin 1-4 并发极限低延迟配方：Helix CP16、MoE TP16×EP1 与混合 KV 精度。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-09T07:13:41+00:00",
          "title": "TensorRT-LLM 新增 Kimi K3 NVFP4 Rubin (SM107) 超低延迟 Helix16 PD 分离生成目标",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22512",
          "score": 6.1
        },
        {
          "one_liner": "SM120 中小批量 FP8 分组 GEMM 启用双波次 Stream-K，消除末波次 SM 空转。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-10T21:55:09+00:00",
          "title": "FlashInfer 为 SM120 FP8 分组 GEMM 64 宽分块引入双波次 Stream-K 调度",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10174",
          "score": 6.1
        },
        {
          "one_liner": "Classic 0.x 维护版修复顺序 MCP 重试清理缺陷并透传 Realtime/Tracing Call ID。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-09T18:30:20+00:00",
          "title": "OpenAI Agents Python v0.27.0：修复顺序 MCP 重试断连并透传工具 Call ID",
          "url": "https://github.com/openai/openai-agents-python/releases/tag/v0.27.0",
          "score": 6.1
        },
        {
          "one_liner": "SM100 QToken 稀疏 Decode 支持 BF16-Q 配 FP8 KV，打通 SGLang QSA 加速。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-08T23:16:19+00:00",
          "title": "FlashInfer QToken 稀疏 Decode 新增 BF16-Q / FP8 E4M3-KV 混合精度路由",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10181",
          "score": 6.0
        },
        {
          "one_liner": "用原生 fused AdamW 替代编译 foreach，27B SFT 冷编译减 71 秒、单步减 390ms。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-10T22:52:07+00:00",
          "title": "prime-rl v0.12.2.dev20 优化 Muon 优化器 AdamW 分组，冷编译首步提速 71 秒",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev20",
          "score": 6.0
        },
        {
          "one_liner": "七层解耦演化搜索 Harness，DRACO 最高涨 10.1 分且工具调用减 6.9 倍。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-08T19:00:00+00:00",
          "title": "SearchEvo：基于七层解耦与递归自我改进的搜索 Agent Harness 演进框架",
          "url": "https://arxiv.org/abs/2612.15230",
          "score": 6.0
        },
        {
          "one_liner": "Modeling V2 接入 Nemotron Shortcut 与懒加载，LoRA 严格模式改为显式抛错。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-10T07:58:41+00:00",
          "title": "TensorRT-LLM Modeling V2 新增 Nemotron Shortcut 模型支持与推理/工具解析映射",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22978",
          "score": 6.0
        },
        {
          "one_liner": "新增 SM120 专用 Mamba2 Prefill 内核，支持变长打包与融合投影零拷贝读取。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-08T00:58:56+00:00",
          "title": "FlashInfer 为 SM120（RTX PRO 6000）新增专用 Mamba2 SSD Prefill 后端",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/9574",
          "score": 6.0
        },
        {
          "one_liner": "单一游标新增梯度累积后事件追踪，不扰动预算即为 Reduce-Scatter 预取铺路。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-10T19:17:18+00:00",
          "title": "Megatron-LM 扩展 Megatron-FSDP ExecutionOrder 事件追踪（PR#8856），铺路 Reduce-Scatter 预取",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/8856",
          "score": 6.0
        },
        {
          "one_liner": "在轨迹分叉点做反事实序贯检验验证 Harness 编辑，8 项评测全冠高 5.6 分。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-10T17:37:56+00:00",
          "title": "ASSAY：在智能体失败分叉状态处精准验证 Harness 编辑效果",
          "url": "https://arxiv.org/abs/2612.17171",
          "score": 6.0
        },
        {
          "one_liner": "以轻量 K/V 行索引列表取代全长掩码扫描，消除统一缓存下的线性退化。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-10T09:02:47+00:00",
          "title": "llama.cpp b13156：qwen4exp QSA 稀疏注意力改用 K/V 行索引列表消除全缓存扫描开销",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13156",
          "score": 5.9
        },
        {
          "one_liner": "4B 类型化 IR 配轻量校验器按需兜底，审校减 9.5 倍、有害率降 19 倍。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T18:13:41+00:00",
          "title": "Typed Plans, Lightweight Judges：基于类型化 IR 与轻量校验器的 Tool-Calling Agent 架构",
          "url": "https://arxiv.org/abs/2612.17231",
          "score": 5.9
        },
        {
          "one_liner": "提供 ZMQ 代理的 gRPC 对等实现，支持直连远端引擎并跳过本地 MPI/GPU 校验。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-10T14:42:39+00:00",
          "title": "TensorRT-LLM 新增 GenerationExecutorGrpcProxy 作为 ZMQ 执行器代理的 gRPC 对等实现",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23628",
          "score": 5.9
        },
        {
          "one_liner": "优化桌面级 GB10 单并发 SSM 软件 FP8 随机舍入路径并修复微小 INT8 行溢出。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-11T07:05:29+00:00",
          "title": "FlashInfer 优化 GB10 平台 ReplaySSM 与软件 FP8 随机舍入性能",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/9300",
          "score": 5.9
        },
        {
          "one_liner": "新增 merge_for_inference 开关，4B 模型训练端合并广播单步不足 1 秒且省热加载。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-10T17:36:42+00:00",
          "title": "prime-rl v0.12.2.dev14 支持训练端合并 LoRA 权重再广播（#4965），单步耗时低于 1 秒",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev14",
          "score": 5.9
        },
        {
          "one_liner": "仅需 1.1B Token 将 7B AR 模型转半连续扩散 LLM，代码任务精度与吞吐双赢并开源。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-09T19:00:00+00:00",
          "title": "SC-dLLM：低成本将自回归 LLM 转换为半连续扩散语言模型",
          "url": "https://arxiv.org/abs/2612.16310",
          "score": 5.9
        },
        {
          "one_liner": "集成低秩误差补偿 NVFP4 QK 与 FP8/NVFP4 PV 注意力，支持 CUDA Graph。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-08T02:51:53+00:00",
          "title": "FlashInfer 引入 TensorRT-LLM CuTe DSL 版 NVFP4 DeCo-Attention 算子",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10437",
          "score": 5.8
        },
        {
          "one_liner": "代码动作加行级注释替代长 CoT，单轮延迟压至 1 秒、省 18-45 倍 Token。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-09T19:00:00+00:00",
          "title": "PyRUA-Coder 1.0：面向实时操作的 Code-as-Action 低延迟 Agent",
          "url": "https://arxiv.org/abs/2612.17172",
          "score": 5.8
        },
        {
          "one_liner": "支持预热后带 cgroup/NUMA 校验动态扩容主机内存，参数强制改用 --name=value。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-10T22:17:40+00:00",
          "title": "TensorRT-LLM Mooncake KV 存储支持预热后向内存池动态捐赠更多主机内存",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22403",
          "score": 5.8
        },
        {
          "one_liner": "7 个 QToken 稀疏 API 转正并入 SM100/103/107 AOT 包，免除无 nvcc 容器冷编译。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-11T05:49:24+00:00",
          "title": "FlashInfer 将 QToken 稀疏注意力 API 转正并纳入 SM100/103/107 AOT 预编译缓存",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10660",
          "score": 5.8
        },
        {
          "one_liner": "符号化 MoonViT 变长视觉输入复用单次图追踪，强制要求设置 max_num_documents。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-10T18:55:42+00:00",
          "title": "TorchTitan GraphTrainer 适配 Kimi K3 多模态变长视觉输入（ciflow/rl/6698）",
          "url": "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6698",
          "score": 5.8
        },
        {
          "one_liner": "多视角视觉模型融合自动标注达厘米级 6-DoF 精度，闭环训练覆盖 96 物体人形策略。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-08T19:00:00+00:00",
          "title": "NVIDIA 发布 FORM-HOI：43.6 小时无标记 4D 人-物交互数据集与自动化标注管线",
          "url": "https://arxiv.org/abs/2612.15683",
          "score": 5.8
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 167,
        "deep_read_prefetched": 15,
        "fetch_error_count": 1,
        "counts_by_l2": {
          "A1": 19,
          "A2": 24,
          "A3": 26,
          "B1": 28,
          "B2": 14,
          "C1": 28,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 57,
        "archived_today_count": 0
      }
    }
  ],
  "events_by_id": {
    "evt-20261211-a3-269b1338": {
      "event_id": "evt-20261211-a3-269b1338",
      "canonical_title": "Claude Code v2.1.340–v2.1.345：工作流断点续跑、企业 SSO/OTel 管控与并发 MCP 修复",
      "primary_l1": "L1-A",
      "primary_l2": "A3",
      "priority": "SELECTED",
      "score": 7.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "Claude Code 连续更新，补齐企业规模化落地的关键能力：支持 /workflows 断点续跑、接入云厂商 SSO 与 OpenTelemetry 成本指标，并修复远程 MCP 并发鉴权及大图上下文压缩异常。",
      "key_facts": [
        "工作流与可观测性：/workflows 支持恢复中断任务并跳过已完成节点；OTel 补齐跨提供商标准化模型名、单次请求成本与上下文窗口事件。",
        "企业鉴权与策略：/login 接入 Vertex AI 与 Microsoft Entra ID，支持短期网关令牌注入钩子与强制托管配置校验。",
        "稳定性修复：根治多会话并发访问远程 MCP 反复触发登录的问题，以及含大量大图时上下文自动压缩失败与循环震荡异常。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "企业级 Coding Agent 落地的核心管控拼图（联邦登录、网关令牌、标准化 OTel 成本、MCP 并发稳定）已基本齐备，值得自研 Agent 平台对标。",
      "tech_tags": [
        "Claude Code",
        "Coding Agent",
        "MCP",
        "OpenTelemetry",
        "Enterprise Auth"
      ],
      "source_urls": [
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.345",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.341",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.340"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "Claude Code v2.1.340–v2.1.345：工作流断点续跑、企业 SSO/OTel 管控与并发 MCP 修复",
          "summary": "Claude Code 连续更新，补齐企业规模化落地的关键能力：支持 /workflows 断点续跑、接入云厂商 SSO 与 OpenTelemetry 成本指标，并修复远程 MCP 并发鉴权及大图上下文压缩异常。",
          "urls": [
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.345",
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.341",
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.340"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-b2-dabbbe4f": {
      "event_id": "evt-20261211-b2-dabbbe4f",
      "canonical_title": "vllm-ascend 为昇腾 A2/A3 新增 INT8 GQA KV Cache：单 Token 显存降至 BF16 的 1/4",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "vllm-ascend 合入 PR#21570，通过 CANN 分页注意力算子统一覆盖 Prefill 与 Decode 阶段的 INT8 KV Cache。单页紧凑打包使显存降至 BF16 约 1/4、读带宽减半，并兼容昇腾图模式加速。",
      "key_facts": [
        "显存与带宽收益：按页紧凑打包 INT8 K/V 及缩放因子，单 Token KV 占用降至 BF16 的约 1/4，块容量翻倍、读带宽减半。",
        "权重驱动启用：配合 ModelSlim 量化描述，启动参数加 `--kv-cache-dtype int8` 即可自动生效，不匹配配置直接显式报错。",
        "图捕获兼容：配套专用 Triton 写入 Kernel 与固定缓冲策略，确保昇腾图捕获执行路径稳定。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "非常扎实的国产 NPU 推理工程优化，直接缓解昇腾 A2/A3 在长上下文和高并发场景下的显存与带宽瓶颈。",
      "tech_tags": [
        "vllm-ascend",
        "CANN",
        "Ascend A2/A3",
        "INT8 KV Cache",
        "Triton"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/21570"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "vllm-ascend 为昇腾 A2/A3 新增 INT8 GQA KV Cache：单 Token 显存降至 BF16 的 1/4",
          "summary": "vllm-ascend 合入 PR#21570，通过 CANN 分页注意力算子统一覆盖 Prefill 与 Decode 阶段的 INT8 KV Cache。单页紧凑打包使显存降至 BF16 约 1/4、读带宽减半，并兼容昇腾图模式加速。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/21570"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-b1-48c77eb3": {
      "event_id": "evt-20261211-b1-48c77eb3",
      "canonical_title": "TorchTitan 为 FlexShard 新增 MoE 专家并行（EP），无 DTensor 开销且与 FSDP2 逐位一致",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "PyTorch 官方训练框架 TorchTitan 合入 PR#6010，使 FlexShard 正式支持 MoE 专家并行（EP）。每个 MoE 层分桶管理稠密与专家参数，全程跳过 DTensor 构造，实测数值与 FSDP2 逐位对齐。",
      "key_facts": [
        "解除 EP 限制：放开 FlexShard 对多卡专家并行的限制，大规模稀疏 MoE 可直接启用 FlexShard 存储分片。",
        "零 DTensor 调度税：稠密参数跨 DP 分片、路由专家跨 EDP×EP 分片，全程不构造开销较高的 DTensor 抽象层。",
        "数值严格对齐：已在 Qwen3 MoE 与 GPT-OSS 模型上完成与 FSDP2 的 bitwise 逐位一致性验证。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "打通了无 DTensor 路径的 MoE EP 训练且与 FSDP2 逐位一致，可规避大规模稀疏模型训练时的框架元数据与调度开销。",
      "tech_tags": [
        "TorchTitan",
        "FlexShard",
        "MoE",
        "Expert Parallelism",
        "FSDP2"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/pull/6010"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "TorchTitan 为 FlexShard 新增 MoE 专家并行（EP），无 DTensor 开销且与 FSDP2 逐位一致",
          "summary": "PyTorch 官方训练框架 TorchTitan 合入 PR#6010，使 FlexShard 正式支持 MoE 专家并行（EP）。每个 MoE 层分桶管理稠密与专家参数，全程跳过 DTensor 构造，实测数值与 FSDP2 逐位对齐。",
          "urls": [
            "https://github.com/pytorch/torchtitan/pull/6010"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-a1-b398ccbe": {
      "event_id": "evt-20261211-a1-b398ccbe",
      "canonical_title": "TensorRT-LLM 发布 v1.4.0rc6：新增多款 NVFP4 模型支持，同时披露 KV Cache 高危缺陷",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "TensorRT-LLM v1.4.0rc6 新增 Mistral Large 4、DeepSeek-V4.1-Flash（PD 分离）与 Qwen3.8-27B 的 NVFP4 Modeling V2 支持，并明确披露了 Chunked Prefill 崩溃与 PD 断流等关键 Known Issues。",
      "key_facts": [
        "高危 KV Cache 崩溃：开启 Chunked Prefill 且请求超出 KV Cache 容量时，默认 KV Cache Manager V2 可能直接崩溃并中断全部服务。",
        "PD 分离路由风险：etcd 心跳超时后，PD 分离架构可能永久停止向存活节点转发流量。",
        "显存与容器限制：80GB 单卡默认配置跑 GPT-OSS-120B 易 OOM；官方 NGC 容器暂未内置 Mooncake 传输后端。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "NVFP4 新模型适配很全，但作为 RC 版存在两项会导致线上直接中断的 Known Issues，接入前必须补齐容量准入控制与路由健康探针。",
      "tech_tags": [
        "TensorRT-LLM",
        "Release",
        "NVFP4",
        "PD Disaggregation",
        "KV Cache",
        "Known Issues"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc6"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "TensorRT-LLM 发布 v1.4.0rc6：新增多款 NVFP4 模型支持，同时披露 KV Cache 高危缺陷",
          "summary": "TensorRT-LLM v1.4.0rc6 新增 Mistral Large 4、DeepSeek-V4.1-Flash（PD 分离）与 Qwen3.8-27B 的 NVFP4 Modeling V2 支持，并明确披露了 Chunked Prefill 崩溃与 PD 断流等关键 Known Issues。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc6"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-c1-a45f8512": {
      "event_id": "evt-20261211-c1-a45f8512",
      "canonical_title": "Google DeepMind 推出 AlphaFold Kinome：从三维结构预测细胞激酶信号传导网络",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "基于 AlphaFold 3，DeepMind 发布 AlphaFold Kinome 用于预测 6 个物种的激酶-蛋白质磷酸化信号网络。模型仅以人鼠数据训练即可跨物种零样本泛化至酵母，将湿实验筛选量缩减近三分之二。",
      "key_facts": [
        "动态调控建模：基于 AlphaFold 3 预测激酶与蛋白质的磷酸化调控关系，输出成对相互作用概率与置信度评分。",
        "显著压缩筛选成本：测试位点中将已知正确激酶平均排入 372 个候选者的前 12 名（湿实验肽段筛选仅前 33 名），排查量降近三分之二。",
        "跨物种零样本泛化：仅用人鼠数据训练，在分化超 10 亿年的裂殖酵母零样本测试中真实激酶中位排名第 4。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "AlphaFold 从静态三维结构预测正式延伸至动态细胞信号通路，对医药靶点发现与湿实验筛选提效具备高置信度支撑。",
      "tech_tags": [
        "Google DeepMind",
        "AlphaFold 3",
        "AI for Science",
        "Protein Signaling"
      ],
      "source_urls": [
        "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "Google DeepMind 推出 AlphaFold Kinome：从三维结构预测细胞激酶信号传导网络",
          "summary": "基于 AlphaFold 3，DeepMind 发布 AlphaFold Kinome 用于预测 6 个物种的激酶-蛋白质磷酸化信号网络。模型仅以人鼠数据训练即可跨物种零样本泛化至酵母，将湿实验筛选量缩减近三分之二。",
          "urls": [
            "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-c1-b0ead1d3": {
      "event_id": "evt-20261211-c1-b0ead1d3",
      "canonical_title": "OpenAI 发布 CryoAnalysisBench：GPT-6.2 Astra 端到端完成冷冻电镜分子结构重建",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "OpenAI 联合 Ligo Biosciences 推出含 100 项冷冻电镜任务的评测基准。在无网络隔离环境中，GPT-6.2 Astra 无需 RELION 或 Coot 等专业软件即可端到端重建分子密度图与原子模型，精度逼近人类专家。",
      "key_facts": [
        "基准设计：覆盖 50 项密度图重建、30 项原子建模与 10 项端到端全流程等 100 个任务，全程在无网隔离容器内评测。",
        "脱离专用工具链：GPT-6.2 Astra 绕过 RELION / Coot，直接从原始显微电影数据自主完成密度图重建与原子结构建模。",
        "专家级分辨率：在三大标准蛋白质样本上，重建分辨率与已公开专家结果的误差控制在 0.1 Å 以内。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "标志 AI4S Agent 从“调用领域工具”跨向“直接处理原始实验信号端到端求解”，展示了前沿模型接管复杂科学计算闭环的能力上限。",
      "tech_tags": [
        "OpenAI",
        "GPT-6.2 Astra",
        "AI for Science",
        "Cryo-EM",
        "Agent Benchmark"
      ],
      "source_urls": [
        "https://openai.com/index/reconstructing-molecular-structures-with-ai"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "OpenAI 发布 CryoAnalysisBench：GPT-6.2 Astra 端到端完成冷冻电镜分子结构重建",
          "summary": "OpenAI 联合 Ligo Biosciences 推出含 100 项冷冻电镜任务的评测基准。在无网络隔离环境中，GPT-6.2 Astra 无需 RELION 或 Coot 等专业软件即可端到端重建分子密度图与原子模型，精度逼近人类专家。",
          "urls": [
            "https://openai.com/index/reconstructing-molecular-structures-with-ai"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-c1-b79b91d7": {
      "event_id": "evt-20261211-c1-b79b91d7",
      "canonical_title": "Google DeepMind 发布 Gemini Transcribe 1 与 Live 1 语音转写模型",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "Google DeepMind 上线两款 ASR 模型至 Gemini API：Live 1 面向 8kHz 实时电话与语音 Agent 低延迟流式转写，Transcribe 1 面向最长 8 小时批量长音频并提供词级时间戳与说话人分离。",
      "key_facts": [
        "流式实时场景：Gemini Transcribe Live 1 支持 88 种语言与 8kHz 电话音频，流式 WER 2.6%，在 Voice Arena 流式 WER 与实体准确率双榜第一。",
        "长音频批处理：Gemini Transcribe 1 支持 93 种语言、最长 8 小时音频、词级时间戳与最多 8 说话人识别，速度较上代提升约 30%。",
        "垂直词表定制：两款模型均支持注入最多 1,000 个自定义专业术语，FLEURS 25 种主要语言中 19 种 WER/CER 低于 5%。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "语音 Agent 与企业长音频转写有了可直接接入的 API 新基线，8kHz 电话低 WER 加上 1,000 自定义术语能显著减少自研 ASR 维护成本。",
      "tech_tags": [
        "Google DeepMind",
        "Speech-to-Text",
        "Gemini Audio",
        "Voice Agent"
      ],
      "source_urls": [
        "https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "Google DeepMind 发布 Gemini Transcribe 1 与 Live 1 语音转写模型",
          "summary": "Google DeepMind 上线两款 ASR 模型至 Gemini API：Live 1 面向 8kHz 实时电话与语音 Agent 低延迟流式转写，Transcribe 1 面向最长 8 小时批量长音频并提供词级时间戳与说话人分离。",
          "urls": [
            "https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-c2-75244d1c": {
      "event_id": "evt-20261211-c2-75244d1c",
      "canonical_title": "MintZero：消除跨卡集合通信的异步多 LoRA 训练系统，吞吐最高达 FSDP2 的 5.58 倍",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "针对在线多租户 LoRA 微调中变长序列导致流水线气泡和 FSDP 同步阻塞的问题，Mind Lab 提出 MintZero：按需直读分片基座、Adapter 梯度卸载至主机内存由 CPU 异步更新，消除跨 GPU 集合通信。",
      "key_facts": [
        "并发吞吐提升：在 Qwen3.5-9B / Qwen3.8-27B 上，稀疏并发（样本少于卡数）吞吐最高达 FSDP2 的 5.58x；每卡 1 样本时最高达 1.90x。",
        "单任务与综合负载：单会话场景为 FSDP2 的 1.00x–1.06x；综合并发测试较 multi-LoRA FSDP2 提升 1.04x–1.45x。",
        "负载均衡设计：彻底去掉跨卡同步点，支持空闲 GPU 窃取尾部 microbatch，避免长尾请求拖慢整体。"
      ],
      "paper_deep_dive": {
        "pain_point": "多租户在线 LoRA 微调面对变长序列与并发波动：PP 易因变长产生气泡，FSDP 则在层间 All-Gather 与同步优化器阶段被长尾样本阻塞。",
        "core_method": "利用共享基座冻结、Adapter 轻量的特性：GPU 计算时按需读取对端基座分片，每个 microbatch 后将 Adapter 梯度卸载至主机共享内存由 CPU 异步执行 AdamW，并支持空闲卡窃取尾部任务。",
        "key_metrics": "Qwen3.5-9B / Qwen3.8-27B 实测：单会话 1.00x–1.06x FSDP2，每卡 1 样本最高 1.90x，样本少于卡数最高 5.58x，综合负载 1.04x–1.45x。",
        "open_source": "目前论文未附官方开源仓库链接。"
      },
      "l1_verdict": "对多租户在线 LoRA 微调与后训练平台很有参考价值：消灭 FSDP2 同步木桶效应后，稀疏并发下的集群 GPU 利用率提升极为明显。",
      "tech_tags": [
        "Multi-LoRA",
        "Distributed Training",
        "FSDP2",
        "Async Training",
        "Post-Training Infra"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.15016"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "MintZero：消除跨卡集合通信的异步多 LoRA 训练系统，吞吐最高达 FSDP2 的 5.58 倍",
          "summary": "针对在线多租户 LoRA 微调中变长序列导致流水线气泡和 FSDP 同步阻塞的问题，Mind Lab 提出 MintZero：按需直读分片基座、Adapter 梯度卸载至主机内存由 CPU 异步更新，消除跨 GPU 集合通信。",
          "urls": [
            "https://arxiv.org/abs/2612.15016"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-c1-54181dd0": {
      "event_id": "evt-20261211-c1-54181dd0",
      "canonical_title": "GC-ECO：用专用通信 SM 突破大规模 MoE Decode 延迟墙，SGLang 实测延迟最高降 29.1%",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "针对 Expert-Parallel MoE Decode 阶段的 HBM 带宽争用与慢卡停顿问题，论文提出 GC-ECO 调度方案：划出专用通信 SM 执行两步分发与热专家在线打包，已在 32 卡 GB200 SGLang 集成验证。",
      "key_facts": [
        "延迟收益：8–32 卡 GB200 评测 DeepSeek-V4.1-Flash 与 GLM-5.3，MoE 层延迟较 MegaMoE + EPLB 最高降低 29.1%，多数场景距离线 Oracle 仅差 <1 μs。",
        "调度机制：基于空间 SM 划分，把三步握手简化为两步 push-then-pull，由通信 SM 在计算期间在线打包多副本热专家 Tile，避免冗余权重读取。",
        "端到端验证：方案已集成至 32-GPU SGLang 环境完成真实轨迹实测。"
      ],
      "paper_deep_dive": {
        "pain_point": "EP（Expert Parallelism）MoE Decode 受限于 HBM 权重读取与通信停顿；常规 SM 共享挤压显存带宽，热专家多副本负载均衡又带来额外权重读取与 Tile 填充开销。",
        "core_method": "采用空间 SM 划分，由专用通信 SM 执行两步 push-then-pull 分发；计算 SM 跑共享与单副本专家的同时，通信 SM 在线将热专家 Token 打包为完整硬件 Tile 并跳过空闲副本。",
        "key_metrics": "8–32 卡 GB200 上 MoE 层延迟最高降 29.1%，多数配置与离线 Oracle 差距 <1 μs；已在 32-GPU SGLang 完成端到端验证。",
        "open_source": "论文未公布独立开源仓库地址，方案已在 SGLang 环境集成验证。"
      },
      "l1_verdict": "直击 Blackwell 时代多卡 MoE Decode 的通信与 HBM 争用瓶颈，且已在 SGLang 完成 32 卡实测，值得持续追踪主线合入动态。",
      "tech_tags": [
        "MoE Inference",
        "GB200",
        "SGLang",
        "Kernel Optimization",
        "DeepSeek-V4.1-Flash"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.16465"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "GC-ECO：用专用通信 SM 突破大规模 MoE Decode 延迟墙，SGLang 实测延迟最高降 29.1%",
          "summary": "针对 Expert-Parallel MoE Decode 阶段的 HBM 带宽争用与慢卡停顿问题，论文提出 GC-ECO 调度方案：划出专用通信 SM 执行两步分发与热专家在线打包，已在 32 卡 GB200 SGLang 集成验证。",
          "urls": [
            "https://arxiv.org/abs/2612.16465"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-a2-49c309fb": {
      "event_id": "evt-20261211-a2-49c309fb",
      "canonical_title": "FlashInfer 发布 v0.7.7：Batch-Invariant 确定性推理覆盖 FP8/NVFP4 KV Cache 与 CUDA Graph",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "FlashInfer v0.7.7 将确定性推理（batch-invariant，同一输入不随 batch 组合漂移）正式扩展到 FP8/NVFP4 KV Cache、CUDA Graph 服务与稀疏 MLA，并补齐 Blackwell、Rubin 与 H100 算子矩阵。",
      "key_facts": [
        "低精度确定性落地：batch_invariant 模式扩展至 FP8/NVFP4 KV Cache、CUDA Graph（适配 vLLM/SGLang 形状）及稀疏 MLA / 块缩放 MoE。",
        "多代 GPU 算子扩展：优化 Blackwell 上 DeepSeek MLA Decode 默认调度，为 Rubin 与 SM120 补充 NVFP4 MoE / 稀疏 MLA，为 H100 补齐 FP8 Decode GEMM。",
        "工程收益：线上服务和 RL rollout 采样可以在保持低比特高吞吐的同时，解决结果不可复现问题。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "将确定性推理从 BF16 推到 FP8/NVFP4 与 CUDA Graph 生产路径，显著降低线上排错和 RL 训练/推理对齐的摩擦成本。",
      "tech_tags": [
        "FlashInfer",
        "Blackwell",
        "Rubin",
        "NVFP4",
        "FP8",
        "KV Cache",
        "MoE",
        "MLA"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.7"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "FlashInfer 发布 v0.7.7：Batch-Invariant 确定性推理覆盖 FP8/NVFP4 KV Cache 与 CUDA Graph",
          "summary": "FlashInfer v0.7.7 将确定性推理（batch-invariant，同一输入不随 batch 组合漂移）正式扩展到 FP8/NVFP4 KV Cache、CUDA Graph 服务与稀疏 MLA，并补齐 Blackwell、Rubin 与 H100 算子矩阵。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.7"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-a1-a502cd67": {
      "event_id": "evt-20261211-a1-a502cd67",
      "canonical_title": "vLLM + Dynamo 实测 Vera Rubin NVL72：Kimi K3.1 Pro 单卡吞吐最高达 GB300 的 8 倍",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 9.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "vLLM 联合 NVIDIA Dynamo 公布在 Vera Rubin NVL72 上部署超大 MoE 模型 Kimi K3.1 Pro 的基准结果，通过 Prefill/Decode 分阶段并行、DP 负载均衡与 HBM KV Pool 释放显著代际收益。",
      "key_facts": [
        "吞吐实测：Vera Rubin NVL72 单 GPU 吞吐最高达到 GB300 NVL72 的 8 倍。",
        "核心架构：基于 vLLM + Dynamo，将 Prefill 与 Decode 分阶段并行调度，配合 Data-Parallel 负载均衡与 HBM KV Pool 降低等待开销。",
        "硬件协同：集成面向 Vera Rubin 架构定制的底层推理算子。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "验证了超大 MoE 在 Vera Rubin NVL72 上结合 PD 分阶段并行与 HBM KV Pool 的吞吐上限，对下一代集群拓扑与算力评估具有直接标尺意义。",
      "tech_tags": [
        "vLLM",
        "Dynamo",
        "Vera Rubin",
        "Kimi K3.1 Pro",
        "DWDP",
        "KV Cache"
      ],
      "source_urls": [
        "https://vllm.ai/blog/2026-12-10-kimi-k31-pro-vera-rubin"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "vLLM + Dynamo 实测 Vera Rubin NVL72：Kimi K3.1 Pro 单卡吞吐最高达 GB300 的 8 倍",
          "summary": "vLLM 联合 NVIDIA Dynamo 公布在 Vera Rubin NVL72 上部署超大 MoE 模型 Kimi K3.1 Pro 的基准结果，通过 Prefill/Decode 分阶段并行、DP 负载均衡与 HBM KV Pool 释放显著代际收益。",
          "urls": [
            "https://vllm.ai/blog/2026-12-10-kimi-k31-pro-vera-rubin"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    },
    "evt-20261211-a1-3e8052c4": {
      "event_id": "evt-20261211-a1-3e8052c4",
      "canonical_title": "vLLM 发布 v0.35.0：Day-0 支持十余款新模型，默认环境切至 Python 3.14 / CUDA 13.2.1",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 9.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-11",
      "summary": "vLLM v0.35.0 合并 1709 个提交，Day-0 适配 Kimi K3.1 Pro、Tencent HY4、DeepSeek-V4.1 等多款新模型（覆盖 PD 分离与 Speculative Decoding），并同步升级默认构建工具链。",
      "key_facts": [
        "新模型与特性：Day-0 支持 Kimi K3.1 Pro、HY4/HY4 Flash、DeepSeek-V4.1、Nemotron Shortcut 等十余款模型，补齐 PD 分离与 Speculative Decoding 路径。",
        "Breaking Change：官方全系发布镜像（CUDA/ROCm/XPU/CPU）默认从 Python 3.12 切换至 Python 3.14。",
        "底层工具链升级：默认 CUDA 构建升级至 13.2.1（配套 FlashInfer 0.7.6），ROCm 镜像升级至 ROCm 10.1。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Day-0 模型适配覆盖很全，但 Python 3.14 与 CUDA 13.2.1/ROCm 10.1 属于重大运行环境变更，生产升级前须先做 C 扩展与依赖回归。",
      "tech_tags": [
        "vLLM",
        "Release",
        "Day-0",
        "PD Disaggregation",
        "Speculative Decoding",
        "CUDA 13.2.1",
        "ROCm 10.1",
        "Breaking Change"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm/releases/tag/v0.35.0"
      ],
      "timeline": [
        {
          "date": "2026-12-11",
          "badge": "NEW",
          "headline": "vLLM 发布 v0.35.0：Day-0 支持十余款新模型，默认环境切至 Python 3.14 / CUDA 13.2.1",
          "summary": "vLLM v0.35.0 合并 1709 个提交，Day-0 适配 Kimi K3.1 Pro、Tencent HY4、DeepSeek-V4.1 等多款新模型（覆盖 PD 分离与 Speculative Decoding），并同步升级默认构建工具链。",
          "urls": [
            "https://github.com/vllm-project/vllm/releases/tag/v0.35.0"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-11T09:03:45.482290+00:00"
    }
  },
  "meta": {
    "total_editions": 1,
    "total_events": 12
  }
};
