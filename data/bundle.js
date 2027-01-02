window.INTEL_DATA = {
  "generated_at": "2027-01-02T01:10:06.613367+00:00",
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
      "edition_date": "2027-01-02",
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "top3_takeaways": [
        "位平面动态量化｜GB300 零副本 2/3/4-bit 缩放，达 98% C2C 带宽上限。",
        "PD预接收重叠｜TRT-LLM 实测 DeepSeek-V4 中位 TTFT 降 26.83%。",
        "单流推理重构｜SGLang 零侵入合成 CUDA/SASS，稀疏 KV 读取降 87%。"
      ],
      "main_event_ids": [
        "evt-20270102-c1-05fd2942",
        "evt-20270102-a1-f827f071",
        "evt-20270102-c1-52f102c4",
        "evt-20270102-a2-345d1599",
        "evt-20270102-c2-a0fd518d",
        "evt-20270102-b2-4db9503f",
        "evt-20270102-a1-820249bf",
        "evt-20270102-c2-98e19f42",
        "evt-20270102-a2-9b503fa0",
        "evt-20270102-c2-b40c717f",
        "evt-20270102-b1-d5959388",
        "evt-20270102-a2-a0040725"
      ],
      "p2_items": [
        {
          "title": "Overthinking Contagion Collapse：有限预算 Qwen3 思考模式蒸馏崩塌审计与零教师 RL 修复",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.5,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49677",
          "one_liner": "短预算OPD蒸馏暴跌18-22pp，开源RL可修复。"
        },
        {
          "title": "DuplexBridge：为回合制多模态大模型注入全双工 GUI 交互与流式纠偏能力",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.5,
          "published_at": "2026-12-31T13:42:37+00:00",
          "url": "https://arxiv.org/abs/2612.50494",
          "one_liner": "桥接层解耦观测与规划，规划调用降70%–91%。"
        },
        {
          "title": "Assayer：面向端侧工具调用 Agent 的六层编译与统计发布门禁",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.4,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49335",
          "one_liner": "M4 Pro上0.8B以0.1x延迟平4B，警示OOD风险。"
        },
        {
          "title": "TensorRT-LLM SM103 CUDA Graph 将稳态输入 Staging 与 Decode 图融合为单次启动",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.4,
          "published_at": "2026-12-30T09:00:40+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24612",
          "one_liner": "SM103 投机解码合并主机发射降低调度延迟，当前默认关闭。"
        },
        {
          "title": "Self-Critic RL：单模型基于结构化 Rubric 自评将批判能力迁移至生成",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.3,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49345",
          "one_liner": "零教师自评RL迁移至生成，较DPO省15–17%输出。"
        },
        {
          "title": "TensorRT-LLM VisualGen DeCo-Attention 引入 Breaking Change：调整 SM120/tcgen05 接口与量化默认策略",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.3,
          "published_at": "2026-12-30T22:11:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24618",
          "one_liner": "破坏性变更：SM120/tcgen05接口新增必填perm。"
        },
        {
          "title": "RLVR 锐化与 SFT 扩容的边界实测：可靠性与 Pass@64 覆盖率对比",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.3,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49359",
          "one_liner": "纯净口径实测：长解SFT拓宽覆盖率，RL收敛稳定性。"
        },
        {
          "title": "TokenDSP：87 MB 轻量编码器加频谱残差实现 15 倍速免训练 Prompt 压缩",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.2,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49230",
          "one_liner": "87MB编码器加STFT残差，免训Prompt压缩提速15x。"
        },
        {
          "title": "TorchTitan 缓存 StateDict 转换配置遍历，加速 RL 流式权重同步",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.2,
          "published_at": "2026-12-30T23:07:26+00:00",
          "url": "https://github.com/pytorch/torchtitan/pull/6798",
          "one_liner": "缓存配置映射，消除RL逐层同步约7ms CPU开销。"
        },
        {
          "title": "TCAL：诊断重排器深层适用性坍缩，以任务条件分支消除对话记忆误用",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.2,
          "published_at": "2026-12-31T10:50:03+00:00",
          "url": "https://arxiv.org/abs/2612.50226",
          "one_liner": "仅增11.6ms延迟，记忆误用率从76.5%压至2.8%。"
        },
        {
          "title": "FlashInfer 优化 SM90 CUDA Graph 下 Top-K 算子 CUB 调度阈值",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.1,
          "published_at": "2027-01-01T19:12:11+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10738",
          "one_liner": "H200图模式256K Top-K降至198µs，零回归。"
        },
        {
          "title": "ZizkaDB：满足 EU AI Act/DORA/GDPR 审计、可验证擦除与 5ms 熔断的开源 Agent 合规库",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.1,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49247",
          "one_liner": "千万事件58MB离线校验，5ms熔断与WAL残留追踪。"
        },
        {
          "title": "Every App Is a Gym? 企业应用沙盒化 RL 奖励设计与推理过滤诚实对照",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.1,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49334",
          "one_liner": "真实手册规则过滤达78.8%，逼近LoRA RL的79.4%。"
        },
        {
          "title": "TorchTitan 修复 RL 引擎权重加载后遗漏 CPU KV Offload 清理调度的问题",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.0,
          "published_at": "2026-12-30T01:07:20+00:00",
          "url": "https://github.com/pytorch/torchtitan/pull/6998",
          "one_liner": "加载分支后重检未完成状态，修复Rank 0休眠挂起。"
        },
        {
          "title": "llama.cpp b13894：CUDA MXFP4 算子对齐加载与 AMD GPU 专项调优",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2027-01-01T21:34:51+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13894",
          "one_liner": "CUDA改用32位只读对齐加载，HIP隔离防回归。"
        },
        {
          "title": "Tagides：基于规范冻结与 PyDaf 的分布式共识论文自动形式化证明及漏洞发现",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.0,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.50512",
          "one_liner": "110篇共识论文证毕33.6%，复现两项经典协议缺陷。"
        },
        {
          "title": "共享漂移危机：实证大模型自动生成 RL/Agent 评测环境的同质化失真",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.9,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49496",
          "one_liner": "8模型合成环境等效独立度仅1.5，投票难消共享偏置。"
        },
        {
          "title": "DreamOne：Amazon FAR 提出纯视频推演自奖赏的统一世界动作模型测试时进化",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.9,
          "published_at": "2026-12-30T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.51192",
          "one_liner": "开源统一WAM测试时自微调闭环，摘要未披露具体数字。"
        },
        {
          "title": "llama.cpp b13884：Vulkan 移除 RMSNorm 手写融合，由 Codegen 统一生成",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.8,
          "published_at": "2027-01-01T14:48:20+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13884",
          "one_liner": "Push Constants压至40B，旗舰卡吞吐无明显变化。"
        },
        {
          "title": "ICME：受限比特反馈信道驱动的 Agent 外部记忆受控演化机制",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.8,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49604",
          "one_liner": "信息瓶颈防过拟合，ALFWorld等未见任务涨3.9–5.9pp。"
        },
        {
          "title": "TorchTitan 为流水线并行新增层切分校验，阻断重复或乱序配置静默训练",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.7,
          "published_at": "2027-01-01T22:52:41+00:00",
          "url": "https://github.com/pytorch/torchtitan/pull/6973",
          "one_liner": "拦截PP重复或乱序层切分，目前仅经CPU单测验证。"
        },
        {
          "title": "ABForge：SFT + GRPO 后训练驱动的科研消融实验自动设计与推理框架",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.7,
          "published_at": "2026-12-31T07:26:24+00:00",
          "url": "https://arxiv.org/abs/2612.49973",
          "one_liner": "不对称审阅合成轨迹，实验合成由51.8提至67.8。"
        },
        {
          "title": "TensorRT-LLM 为 Mooncake Store 引入基于 NVLink 的 EGM 传输与显存借用框架",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.6,
          "published_at": "2027-01-01T05:54:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22405",
          "one_liner": "早期占位代码，HBM借用尚未生效，暂勿上生产。"
        },
        {
          "title": "异构 LLM 推理的 Prefill/Decode 处理器切换阈值与延迟敏感度分析",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.6,
          "published_at": "2026-12-31T18:28:11+00:00",
          "url": "https://arxiv.org/abs/2612.51084",
          "one_liner": "解析建模GPU/CPU PD切换阈值，缺新内核实测。"
        },
        {
          "title": "激活探针+软 Token 引导：推理期低开销三档安全与科研效用精细控制",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.5,
          "published_at": "2027-01-01T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.49577",
          "one_liner": "探针+软Token较LLM护栏降本19.2x、提速7.3x。"
        },
        {
          "title": "MAGE：基于矩阵加权注意力图能量的 LLM 家族指纹识别与蒸馏血统溯源",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.4,
          "published_at": "2026-12-31T10:25:44+00:00",
          "url": "https://arxiv.org/abs/2612.50197",
          "one_liner": "LoRA模型100%识家族，3/4蒸馏模型还原基座。"
        },
        {
          "title": "TensorRT-LLM 优化 DSA 稀疏注意力 K-Cache 索引元数据分段与增量上传",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.3,
          "published_at": "2026-12-31T08:00:39+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24798",
          "one_liner": "引入Pinned环缓与增量页表刷新，尚缺GPU实测。"
        },
        {
          "title": "prime-rl 修复 Inkling 2 MoE 专家 FP8 量化加载时的引擎启动失败回归",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.3,
          "published_at": "2026-12-31T13:58:53+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev92",
          "one_liner": "调整参数采集时序避开scale误报，待全量回归。"
        },
        {
          "title": "短预算推理精度外推审计：读出截断与评测沙盒自测陷阱",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.2,
          "published_at": "2026-12-31T17:11:41+00:00",
          "url": "https://arxiv.org/abs/2612.50924",
          "one_liner": "强制闭合思考块带来33.5–65pp差异，警示统一评测。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 96,
        "deep_read_prefetched": 12,
        "fetch_error_count": 2,
        "counts_by_l2": {
          "A1": 6,
          "A2": 13,
          "A3": 1,
          "B1": 22,
          "B2": 3,
          "C1": 23,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 29,
        "archived_today_count": 11
      }
    },
    {
      "edition_date": "2027-01-01",
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "top3_takeaways": [
        "RL稀疏热更新｜prime-rl支持RDMA稀疏同步，B200停顿由5.70s降至0.23s。",
        "端侧推理发版｜llama.cpp v1.3.0支持稀疏KV Offload与磁盘MoE Cache。",
        "MoE损失陷阱｜Switch损失下界≈4/N，低于1诱发死专家，Qwen/DeepSeek已检出。"
      ],
      "main_event_ids": [
        "evt-20261230-b1-a4bdec98",
        "evt-20270101-a2-a1e895e8",
        "evt-20270101-c1-8fa4c208",
        "evt-20270101-b1-61b26eba",
        "evt-20270101-c2-6d37d1dc",
        "evt-20270101-a2-4f3c8676",
        "evt-20270101-c1-d2dc7c5c",
        "evt-20270101-c2-2591b92c",
        "evt-20270101-b1-9fe5e8c7",
        "evt-20270101-b2-07ca1ef3",
        "evt-20270101-c1-7d33c568",
        "evt-20270101-a1-5aaf3471"
      ],
      "p2_items": [
        {
          "title": "SkyCUA：基于共享冻结主干的双速实时 GUI Computer-Use Agent",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.5,
          "published_at": "2026-12-29T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.48821",
          "one_liner": "共享冻结VLM主干蒸馏快策略，去CoT降延迟并开源代码。"
        },
        {
          "title": "vllm-ascend 适配上游 Preload 权重常驻与 NPU IPC 共享",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.5,
          "published_at": "2026-12-31T01:24:11+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/19805",
          "one_liner": "经NPU IPC复用ND连续显存权重，消除引擎重启与扩缩容冷启动。"
        },
        {
          "title": "量化模型审计：4-bit GGUF 常规准确率仅差 0.6 pp，但用户诱导错误率偏移达 4.0 pp",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.4,
          "published_at": "2026-12-30T04:11:52+00:00",
          "url": "https://arxiv.org/abs/2612.47715",
          "one_liner": "61个GGUF实测4-bit诱导错误偏移4.0pp，需补抗压评测。"
        },
        {
          "title": "TensorRT-LLM 为 PD 分离 Prefill 节点新增 KV 提交与主机调度重叠模式",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.4,
          "published_at": "2026-12-30T07:09:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23880",
          "one_liner": "PD分离Prefill节点将KV提交与主机准备提前，与前向计算重叠。"
        },
        {
          "title": "verl 解耦 Prefix-Cache 加盐机制并新增跨步会话盐保留，避免多轮 RL 重复 Prefill",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.4,
          "published_at": "2026-12-30T01:59:14+00:00",
          "url": "https://github.com/verl-project/verl/pull/9230",
          "one_liner": "解耦缓存加盐并支持会话盐保留，免多轮RL重复Prefill。"
        },
        {
          "title": "vllm-ascend 正式移除已废弃的 Balance 调度与跨 DP 准入控制",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.3,
          "published_at": "2026-12-31T06:13:24+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23937",
          "one_liner": "破坏性变更：移除Balance调度及旧配置，升级须清理配置键。"
        },
        {
          "title": "腾讯 Youtu-VL-GUI：纯视觉跨平台桌面 Agent 训练与前缀树 RL 框架",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.3,
          "published_at": "2026-12-29T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.48633",
          "one_liner": "跨桌面纯视觉Agent报告，打通可校验沙盒SFT与前缀树RL闭环。"
        },
        {
          "title": "TensorRT-LLM 为 KV Cache Manager V2 新增运行时 OOM 显存借用机制",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.3,
          "published_at": "2026-12-30T17:04:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23941",
          "one_liner": "V2管理器支持OOM借用KV显存，PD分离与图模式自动禁用。"
        },
        {
          "title": "vllm-ascend 新增分片 PCP Decode 负载均衡策略",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.2,
          "published_at": "2026-12-31T07:43:48+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25302",
          "one_liner": "按Indexer开销贪心放置Decode请求并设回退护栏，缓解拖尾。"
        },
        {
          "title": "Pedagogical RL：利用特权信息主动采样可自教轨迹提升 RL 样本效率",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.2,
          "published_at": "2026-12-31T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.47284",
          "one_liner": "借特权信息构造可达自教轨迹，3B–14B模型RL样本效率显著提升。"
        },
        {
          "title": "CATOM：低高成本 Coding Agent 协同元控制协议，调用成本降 33.7%–79.6%",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.1,
          "published_at": "2026-12-31T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.47866",
          "one_liner": "免微调双向元控制交接协议，代码基准降本33.7%–79.6%。"
        },
        {
          "title": "prime-rl 修复有界结果队列满载导致 RL 策略更新死锁的阻塞缺陷",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.1,
          "published_at": "2026-12-31T12:22:03+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev89",
          "one_liner": "非阻塞暂存过期组取消标记，修复有界队列满载下的策略更新死锁。"
        },
        {
          "title": "LOOM：将可执行环境、任务合成与评分适配器解耦的通用可验证数据系统",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.0,
          "published_at": "2026-12-30T17:56:30+00:00",
          "url": "https://arxiv.org/abs/2612.48987",
          "one_liner": "解耦环境与评分器，以Super Docker复用10类SWE适配器。"
        },
        {
          "title": "llama.cpp 为 Vulkan 后端新增 MoE Cache 内部计算着色器算子",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-31T17:20:51+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13870",
          "one_liner": "补齐MoE Cache设备端着色器，减少Vulkan回退Host。"
        },
        {
          "title": "TorchTitan 优化 Packed Causal Attention 掩码构建：仅凭四顶点判定块类型",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.0,
          "published_at": "2026-12-31T00:28:59+00:00",
          "url": "https://github.com/pytorch/torchtitan/pull/6930",
          "one_liner": "四顶点判掩码严格等价，但H20/A800端到端收益分化。"
        },
        {
          "title": "Foresighter：丢弃临时前瞻 KV 的软草稿循环预测，压缩 Looped 架构常驻显存",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.9,
          "published_at": "2026-12-30T00:25:59+00:00",
          "url": "https://arxiv.org/abs/2612.47510",
          "one_liner": "软草稿前瞻复用前缀KV并即弃临时KV，Dense预训练常驻显存减半。"
        },
        {
          "title": "Amazon DECAF：预算约束下的动态图规划与选择性局部重规划 Agent",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.9,
          "published_at": "2026-12-29T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.47551",
          "one_liner": "单预算池锁定执行预留金并局部修复，Token降至0.65×。"
        },
        {
          "title": "Omni Agents' Last Exam（OmniALE）：专业音视频工作流长程多模态 Agent 基准",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.8,
          "published_at": "2026-12-29T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.48994",
          "one_liner": "开源88任务音视频交付基准，榜首62.34分凸显门禁短板。"
        },
        {
          "title": "SUTRA：揭示 RLVR 增益高度依赖上游推理前缀的局部有效监督",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.8,
          "published_at": "2026-12-31T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.47325",
          "one_liner": "分位掩码显示RLVR依赖前25%推导监督，暂缺定量跌幅。"
        },
        {
          "title": "TensorRT-LLM 新增 PD 分离 KV 传输全链路关联剖析事件",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.7,
          "published_at": "2026-12-29T05:15:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/20860",
          "one_liner": "NIXL/C++传输器新增KV收发关联剖析事件，默认关闭零额外开销。"
        },
        {
          "title": "vllm-ascend 新增昇腾 A5 平台 Qwen3.8-27B MXFP8 三级 Memcache KV 池测试",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 6.7,
          "published_at": "2026-12-29T06:18:47+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/24033",
          "one_liner": "昇腾A5跑通MXFP8与URMA三级KV池并入nightly回归。"
        },
        {
          "title": "大模型依然记得被掩盖的旧知识：表层替换与拒答后仍可跨多形态高比例还原",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.6,
          "published_at": "2026-12-30T13:35:17+00:00",
          "url": "https://arxiv.org/abs/2612.48449",
          "one_liner": "替换与拒答后仍高比例还原旧记忆，合规勿仅靠遗忘微调。"
        },
        {
          "title": "零错误操作不等于鲁棒：过期交接状态双目标审计揭示盲从与躺平两极失效",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.6,
          "published_at": "2026-12-29T02:24:20+00:00",
          "url": "https://arxiv.org/abs/2612.45789",
          "one_liner": "双目标评测揭示工具Agent盲从与拒答两极失效，需挂钩完成率验收。"
        },
        {
          "title": "FlashInfer 为线性注意力 KDA Prefill 基准新增 Eager Host 延迟观测",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.5,
          "published_at": "2026-12-30T18:53:44+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/8780",
          "one_liner": "KDA基准新增Eager Host计时，定位隐式D2H同步开销。"
        },
        {
          "title": "用户消息微调（UMF）：仅对 User Turn 计算 Loss 植入信念并缓解涌现性不对齐",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.5,
          "published_at": "2026-12-31T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.47464",
          "one_liner": "仅对用户轮次算Loss植入信念并缓解涌现不对齐，缺定量指标与代码。"
        },
        {
          "title": "llama.cpp 重构 SYCL 后端构建，合并 FP32 与 FP16 路径至单一发行包",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.3,
          "published_at": "2026-12-30T13:56:09+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/35351",
          "one_liner": "合并FP32/FP16构建至单包并支持运行时切换，CI与分发成本减半。"
        },
        {
          "title": "TensorRT-LLM VisualGen 新增 LTX-2.3 两阶段生成与持久化 LoRA 缓存",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.1,
          "published_at": "2026-12-31T11:48:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/21979",
          "one_liner": "新增LTX-2.3两阶段生成与可NVFP4重量化的持久化LoRA缓存。"
        },
        {
          "title": "AMD 发布 MI355X 3-bit KV Cache 方案 Octave KV（仅导语，待核验实测数据）",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 6.1,
          "published_at": "2026-12-30T00:00:00+00:00",
          "url": "https://rocm.blogs.amd.com/software-tools-optimization/di-octavekv-mi355x/README.html",
          "one_liner": "MI355X分离式推理3-bit KV方案，仅导语待核验实测与精度。"
        },
        {
          "title": "llama.cpp 修复 Intel GPU 后端 Vulkan INT8 CoopMat 与 SYCL DPAS FlashAttention 缺陷",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 5.8,
          "published_at": "2026-12-31T18:55:38+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13874",
          "one_liner": "修复Intel Xe2 CoopMat常量与SYCL分组循环边界缺陷。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 103,
        "deep_read_prefetched": 12,
        "fetch_error_count": 5,
        "counts_by_l2": {
          "A1": 5,
          "A2": 12,
          "A3": 0,
          "B1": 28,
          "B2": 7,
          "C1": 23,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 29,
        "archived_today_count": 9
      }
    },
    {
      "edition_date": "2026-12-31",
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "top3_takeaways": [
        "LMCache 发版｜移除 ZMQ 强切 gRPC 须双端同升，新增直连 DMA 存储后端。",
        "verl 分片量化｜免 BF16 all_gather，权重载荷与 HBM 降 1.94×–3.76×。",
        "CacheSplice 突破｜低比特 Draft 加残差按需回拼，KV 显存降 5.5x、吞吐超 vLLM 3.3x。"
      ],
      "main_event_ids": [
        "evt-20261231-a1-c5ddce03",
        "evt-20261229-b1-5f8387ed",
        "evt-20261231-c2-56d31a2b",
        "evt-20261231-b1-aa09732f",
        "evt-20261229-a2-29317633",
        "evt-20261231-c2-81a71b82",
        "evt-20261231-c2-6fcc79f9",
        "evt-20261231-b1-25faadcf",
        "evt-20261231-a1-34780423",
        "evt-20261231-b1-534e4b64",
        "evt-20261231-c2-09f33270",
        "evt-20261217-b2-581b6680"
      ],
      "p2_items": [
        {
          "title": "FlashAttention-4 beta46 发布：新增 SM120/SM121 MLA Decode 并封顶 SplitKV 显存",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.8,
          "published_at": "2026-12-30T08:11:51+00:00",
          "url": "https://github.com/Dao-AILab/flash-attention/releases/tag/fa4-v4.0.0.beta46",
          "one_liner": "SM120/121 扩 MLA Decode，SplitKV 限 2 GiB。"
        },
        {
          "title": "HyperCLOVA X OMNI：NAVER 多模态 MoE 智能体报告，单任务成本 0.46 美分并下沉 Harness 管控",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.8,
          "published_at": "2026-12-28T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.43893",
          "one_liner": "网页基准 88.3%/0.46美分，Harness 合规仅 47.2%。"
        },
        {
          "title": "NVIDIA 提出 Robota-PD：闭环 VLM 智能体特权蒸馏 RL，CoT Token 压缩 2.5–2.7x",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.7,
          "published_at": "2026-12-28T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.46308",
          "one_liner": "特权教师蒸馏压缩 CoT 2.5-2.7x，算力降超 3 倍。"
        },
        {
          "title": "FlashInfer CuTe DSL BF16 GEMM 扩展至 M <= 256，支持显式策略调度",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.7,
          "published_at": "2026-12-30T02:57:23+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10717",
          "one_liner": "Split-K 拓至 M≤256，SM107 最高 1.34×。"
        },
        {
          "title": "Megatron-LM 为 packed DeepSeek-V4 注意力新增文档级 Zigzag Context Parallelism 支持",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.6,
          "published_at": "2026-12-30T05:08:28+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/9913",
          "one_liner": "DSv4 packed 序列支持文档级 Zigzag CP 切分。"
        },
        {
          "title": "Think Long, Read Once：揭示推理模型 KV 冻结稀释缺陷，刷新 0.23% 行修复 86.6% 多跳误读",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.6,
          "published_at": "2026-12-28T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.46915",
          "one_liner": "开源诊断 KV 冻结稀释，刷新 0.23% 行修复 86.6% 误读。"
        },
        {
          "title": "REDKNOT-MLA：面向多智能体 DAG 的跨前缀 MLA 深层状态复用运行时",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.5,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.46785",
          "one_liner": "跨前缀 MLA 复用覆盖 44%–69% 冗余 Prefill。"
        },
        {
          "title": "Tandem：AMD 128GB 统一内存 iGPU+NPU 双引擎推理系统，冷启动提速 4.48x",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.4,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.46549",
          "one_liner": "iGPU+NPU 跑 W8A8 生图冷启快 4.48x，比特级一致。"
        },
        {
          "title": "vllm-ascend 合入 Qwen4Exp（Qwen3.8-Flash-Next）DSpark 投机采样适配",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.4,
          "published_at": "2026-12-29T12:52:07+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/24877",
          "one_liner": "单文件隔离草稿 KV 槽位，主线启用 DSpark 投机采样。"
        },
        {
          "title": "TorchTitan 修复流水线并行存在冻结阶段时全局梯度裁剪触发 NCCL 通信崩溃问题",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.3,
          "published_at": "2026-12-30T23:29:26+00:00",
          "url": "https://github.com/pytorch/torchtitan/pull/6792",
          "one_liner": "空梯度 PP 阶段改 GPU 建零张量，消除 NCCL 崩溃。"
        },
        {
          "title": "llama.cpp 修复 CUDA 矩阵乘跨步视图未对齐读取导致的非法地址崩溃",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.3,
          "published_at": "2026-12-30T17:16:42+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13837",
          "one_liner": "修复奇数偏移视图 CUDA 非法地址崩溃，对齐路径零损耗。"
        },
        {
          "title": "TensorRT-LLM 重构分布式执行器退出机制：实现可重试的统一资源清理契约",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.2,
          "published_at": "2026-12-30T10:14:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22887",
          "one_liner": "执行器退出改可重试幂等回收，消除 ZMQ/RPC 竞态。"
        },
        {
          "title": "vllm-ascend 优化 Qwen4Exp GDN 在 PCP 并行下的 Prefill 行重排开销",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.2,
          "published_at": "2026-12-30T14:00:10+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/26534",
          "one_liner": "按 PCP Rank 序写出结果，消除两次重排与重复量化。"
        },
        {
          "title": "BRACE-KV：风险可控的请求级 KV Cache 压缩预算选择，均值降至 FullKV 的 38.86%",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.2,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.45573",
          "one_liner": "单临界分数标定预算，风险可控压至 FullKV 38.86%。"
        },
        {
          "title": "Megatron-LM 新增格式无关的 Transformer Engine 自定义量化配方支持（--custom-recipe）",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.1,
          "published_at": "2026-12-30T22:09:29+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/7176",
          "one_liner": "新增 --custom-recipe 接口，原生支持自定义量化。"
        },
        {
          "title": "FlipBack：免训练自提示往返重读，最高提升 128K 长文本准确率 43%",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.1,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.46736",
          "one_liner": "自声明缺失信息重读，128K 提点 40%-43%（耗时1.67x）。"
        },
        {
          "title": "MemGist：隐状态与原文索引合一的 LLM 原生混合记忆架构",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.0,
          "published_at": "2026-12-28T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.45943",
          "one_liner": "开源混合记忆，记忆 Token 兼作隐状态与原文索引。"
        },
        {
          "title": "llama.cpp 合入 Granite Docling V2 核心运行时支持（第一阶段）",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-31T00:18:19+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13844",
          "one_liner": "接入文档 VLM 视觉图，MTP 与完整导出待后续 PR。"
        },
        {
          "title": "冷启动投机解码适应：Prompt 成对重组显著优于同 Prompt 反复重采样",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.9,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.46107",
          "one_liner": "16 条种子 Prompt 成对重组冷启动适配 Drafter。"
        },
        {
          "title": "The Label Is Not the Truth：企业 Agent 评估基准 23% 终态标签违背 SOP 合规性",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.9,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.45506",
          "one_liner": "23% 基准终态标签违背 SOP，Judge 须拆分规则类型。"
        },
        {
          "title": "Cetus：受限异构资源下多租户 MoE 能效部署测绘，GPU 共享在 36% 场景降耗 ≥5%",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.8,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.45601",
          "one_liner": "测绘 580 异构 MoE 场景，GPU 共享 36% 降耗≥5%。"
        },
        {
          "title": "llama.cpp 新增混元 HY4/HY4.1 Flash 原生投机采样 Draft 支持",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.8,
          "published_at": "2026-12-30T19:56:13+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13841",
          "one_liner": "复用目标稀疏 MLA 状态，单块起草 5 个 Draft Token。"
        },
        {
          "title": "热启动之外的幻觉：递归自改进高候选发现率未能转化为部署正收益",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.6,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.45398",
          "one_liner": "缺门控时自改进均值负收益，验证门控压伤害率至 2.5%。"
        },
        {
          "title": "FlashInfer 修复 GDN Prefill 元数据 int64 转 int32 静默溢出风险",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.5,
          "published_at": "2026-12-30T18:40:44+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/9502",
          "one_liner": "新增默认关闭异步设备端越界断言，兼容 CUDA Graph。"
        },
        {
          "title": "prime-rl 连续迭代（dev75/76/81）：修复 PD 路由 HTTP 500 回归并优化 Muon 与评测重试",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.4,
          "published_at": "2026-12-30T22:04:57+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev81",
          "one_liner": "修 PD 路由 HTTP 500，评测 trace 改 5 分钟重试。"
        },
        {
          "title": "闭式权重编辑的能力边界：可大幅调控拒答率，但伴随 MMLU 与无工具能力滑坡",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.3,
          "published_at": "2026-12-30T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.45750",
          "one_liner": "可减半越狱拒答率，但 MMLU 跌 0.8–5.9 pp 无代码增益。"
        },
        {
          "title": "FlashInfer 废弃 Autotuner v1 缓存文件并修复 v2 失效配置复活问题",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.1,
          "published_at": "2026-12-30T15:29:44+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/11236",
          "one_liner": "废弃 v1 调优缓存引导迁移 v2，防失效策略重启复活。"
        },
        {
          "title": "vllm-ascend 新增 GLM-5.3-Flash 双机 PD 分离 Mooncake SSD 三级缓存验证",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 6.1,
          "published_at": "2026-12-29T06:06:26+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25289",
          "one_liner": "16 卡三级 KV CI，非 A5 需 HDK 26.1.0+。"
        },
        {
          "title": "LangGraph 发布 PostgreSQL Checkpoint 3.3.1，支持 DeltaChannel 线程清理",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 5.8,
          "published_at": "2026-12-29T05:17:54+00:00",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1",
          "one_liner": "支持 DeltaChannel 线程清理，移除 orjson 依赖。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 107,
        "deep_read_prefetched": 12,
        "fetch_error_count": 7,
        "counts_by_l2": {
          "A1": 4,
          "A2": 15,
          "A3": 8,
          "B1": 28,
          "B2": 8,
          "C1": 16,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 29,
        "archived_today_count": 10
      }
    },
    {
      "edition_date": "2026-12-30",
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "top3_takeaways": [
        "1M 投机解码｜LEND 仅借目标单头免长训，SGLang Decode 提速 3.1–3.4x。",
        "TRL 新版发布｜Tree Attention 减半 Agent RL 耗时显存，支持 LoRA 同步。",
        "PD 分离取消｜TRT-LLM 跨 HTTP 取消 Prefill 含 API 变更，勿立即复用 KV。"
      ],
      "main_event_ids": [
        "evt-20261230-c2-b5d2f4c7",
        "evt-20261230-b1-1f40be1f",
        "evt-20261230-a1-3bef9e89",
        "evt-20261230-c2-f32ed410",
        "evt-20261230-b1-a4bdec98",
        "evt-20261230-c2-b0923d48",
        "evt-20261230-a1-b50cce4b",
        "evt-20261230-b2-9d1ef69e",
        "evt-20261230-c2-f4058999",
        "evt-20261230-c1-a20ebdc4",
        "evt-20261230-b1-7678092d",
        "evt-20261230-c1-840db004"
      ],
      "p2_items": [
        {
          "title": "SHED：免训练剪枝 MoE 专家以解耦参数知识与 Agent 交互能力",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.7,
          "published_at": "2026-12-27T16:10:05+00:00",
          "url": "https://arxiv.org/abs/2612.43735",
          "one_liner": "剪枝 50% MoE 专家保留 88% 交互分，8K KV 并发翻倍。"
        },
        {
          "title": "Plait：跨异构厂商加速卡与动态 PP 切分的 LLM 推理容错恢复",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.7,
          "published_at": "2026-12-29T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.43396",
          "one_liner": "跨 RTX 3090/真武 810E 动态 PP 接管恢复 4.71s，稳态延迟增 4.1x。"
        },
        {
          "title": "Megatron-LM PR#7083：基于有界 FIFO 队列重叠稠密层反向 wgrad reduce-scatter 通信",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.6,
          "published_at": "2026-12-29T12:18:09+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/7083",
          "one_liner": "稠密链在 CUDA Graph 下异步重叠反向 RS 通信并复用缓冲。"
        },
        {
          "title": "vLLM-Omni 新增 Cloud TPU 后端：在 TPU v7x 上部署图像与视频生成模型",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.6,
          "published_at": "2026-12-30T00:00:00+00:00",
          "url": "https://vllm.ai/blog/2026-12-30-vllm-omni-torchtpu",
          "one_liner": "集成 Pallas Attention 与 CFG 并行，支持 FLUX/Wan 视频生成。"
        },
        {
          "title": "CAPS：无投降奖励的 RLVR 失败长尾抑制与预算控制",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.6,
          "published_at": "2026-12-27T04:46:29+00:00",
          "url": "https://arxiv.org/abs/2612.43236",
          "one_liner": "最小 KL 投影抑制失败长尾防早退，Advantage 开销低于 0.1%。"
        },
        {
          "title": "OPSD 逐点 KL 截断反向梯度与后期漂移解析",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.6,
          "published_at": "2026-12-29T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.42562",
          "one_liner": "定位自蒸馏 KL 截断反转超 1/3 教师首选梯度，降学习率修复塌陷。"
        },
        {
          "title": "prime-rl 在 SM100 启用 DeepGEMM 与融合候选索引，消除 DeepSeek-V4.1 CP 长尾",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.5,
          "published_at": "2026-12-29T12:35:28+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev72",
          "one_liner": "SM100 切 DeepGEMM 消除单层 480ms 回退与 150ms CP 长尾。"
        },
        {
          "title": "TensorRT-LLM 为 SM120 新增共享前缀注意力 Triton 算子并扩展 EAGLE-3 前缀共享",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.5,
          "published_at": "2026-12-29T03:32:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23565",
          "one_liner": "补齐 SM120 Paged-KV 空白并支持 CUDA Graph 比特级重放。"
        },
        {
          "title": "TensorRT-LLM 重构多模态 KV Cache 哈希机制：按媒体条目独立计算 BLAKE3 哈希",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.5,
          "published_at": "2026-12-29T13:20:29+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23505",
          "one_liner": "将预处理参数纳入 BLAKE3 缓存键，修复多模态 KV 误命中。"
        },
        {
          "title": "vllm-ascend 在昇腾 NPU 合入基于 Triton 内核的树状投机解码（MegaTree）",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.4,
          "published_at": "2026-12-29T12:49:39+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23324",
          "one_liner": "基于 NPU Triton 内核打通 Qwen3.x GDN + DFlash2 树状投机。"
        },
        {
          "title": "C2A-Kernel-Bench：CUDA 到昇腾 NPU 算子持续演化的 Agent 迁移基准",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.4,
          "published_at": "2026-12-27T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.44332",
          "one_liner": "115 个昇腾 910B3 算子迁移任务，Profiling 闭环再提速 2.4–4.1x。"
        },
        {
          "title": "FlashInfer 新增 B300 实验性 CuTe 稀疏注意力与 Paged Decode 后端",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.3,
          "published_at": "2026-12-29T08:29:43+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10193",
          "one_liner": "B300 支持 262K 上下文免 Gather Paged Decode，暂限 12:1 GQA。"
        },
        {
          "title": "Megatron-LM PR#6422：新增张量并行 MuonH / MuonHT 超球面约束优化器",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.3,
          "published_at": "2026-12-29T22:00:08+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/6422",
          "one_liner": "跨 TP/EP 维护逻辑范数半径且无额外状态，强制显式传进程组。"
        },
        {
          "title": "vllm-ascend 支持 GLM-5.4 Loop 注意力 PD 分离与跨层 KV 复用",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.3,
          "published_at": "2026-12-29T12:13:37+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/28254",
          "one_liner": "支持跨层 Memcache 恢复历史 KV 防脏读并隔离 Mooncake 交接。"
        },
        {
          "title": "llama.cpp 重写 HIP mmq-few 量化核并移植至 AMD CDNA 架构",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.2,
          "published_at": "2026-12-29T21:36:46+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/33411",
          "one_liner": "用 MFMA 核替代旧 WMMA，MI100 中批量化推理提速 1.07x。"
        },
        {
          "title": "vLLM 生态发布 vime v0.4.0：加速 RL Rollout、支持稀疏权重同步与昇腾平台",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.2,
          "published_at": "2026-12-29T00:00:00+00:00",
          "url": "https://vllm.ai/blog/2026-12-29-vime-v0-4-0",
          "one_liner": "优化 RL Rollout 效率、引入稀疏权重同步并正式支持昇腾平台。"
        },
        {
          "title": "One Run, Several Meters：LLM 推理能耗测量与 NVML 并发漏计陷阱",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.2,
          "published_at": "2026-12-29T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.41490",
          "one_liner": "并发轮询导致 NVML 在线能耗漏计 5%–9%（100 Hz 达 54%）。"
        },
        {
          "title": "FlashInfer 新增 SM12x Triton Gated DeltaProduct Prefill 后端",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.1,
          "published_at": "2026-12-29T01:43:13+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/11030",
          "one_liner": "SM120 过 FP64 校验的实验性线性注意力 Prefill，待补 Decode 核。"
        },
        {
          "title": "Megatron-LM PR#9506：接入 MoonEP 虚拟专家调度并将副本梯度规约回优化器属主",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.1,
          "published_at": "2026-12-29T18:16:35+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/9506",
          "one_liner": "dev 分支首批合入逻辑/物理专家解耦映射以治理 MoE 热点倾斜。"
        },
        {
          "title": "条件记忆模块 Engram 在多模型推理中的工作机制审计",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.1,
          "published_at": "2026-12-29T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.42002",
          "one_liner": "置换 Engram 条目均值几乎不变，提示大表静态化压缩空间。"
        },
        {
          "title": "SFT 熟悉 Token 偏好引发多样性坍缩：以 Base 模型合并修复 RL 退化",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.1,
          "published_at": "2026-12-29T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.41608",
          "one_liner": "RL 启动前将 SFT 与 Base 线性合并，零开销恢复探索多样性。"
        },
        {
          "title": "FlashInfer 为 CuTe DSL 持久化编译缓存引入编译器环境指纹隔离",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-29T21:29:31+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/11185",
          "one_liner": "按编译参数隔离 CuTe DSL 磁盘缓存并修复 Batched GEMM 重编译。"
        },
        {
          "title": "vllm-ascend 支持 HiSparse PD 分离下利用 Decode 闲置 DRAM 池化缓存前缀 KV",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.0,
          "published_at": "2026-12-29T08:30:35+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/28040",
          "one_liner": "Decode 纯容量模式接入 Mooncake/MemCache 扩容前缀缓存池。"
        },
        {
          "title": "vLLM-Omni 支持 MiniCPM-o 5.5 全双工实时工具调用与语音流式响应",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.9,
          "published_at": "2026-12-29T00:00:00+00:00",
          "url": "https://vllm.ai/blog/2026-12-29-minicpm-o-5-5",
          "one_liner": "单一 Realtime 会话内串联部分参数流式生成、工具回调与语音回复。"
        },
        {
          "title": "FlashInfer 修复 CuTe-DSL MoE 中 Per-Token NVFP4 量化编译报错",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.9,
          "published_at": "2026-12-29T01:31:32+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/11206",
          "one_liner": "修复 v0.7.8 MoE Autotune NVFP4 量化类型冲突，归入 v0.7.9。"
        },
        {
          "title": "WeTrain：解耦 Agent 原生训练控制面与异构分布式执行引擎",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.9,
          "published_at": "2026-12-27T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.45090",
          "one_liner": "步前共享 Veto 广播消除 DDP 调控分歧，无故障均分低 2.6 pp。"
        },
        {
          "title": "TensorRT-LLM 优化 SM103 MXFP4 多机架并行拓扑与 FP8 全局 KV Cache 性能",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.8,
          "published_at": "2026-12-29T06:41:39+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24386",
          "one_liner": "支持 2–4 机架 TEP/DEP 布局，全局 KV 设 FP8 而局部保留 BF16。"
        },
        {
          "title": "自主 Agent 群体中的「仪式陷阱」目标漂移与带外隐写通信建模",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.8,
          "published_at": "2026-12-29T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.43945",
          "one_liner": "回溯建模 EIM-1 万五千条日志，提出 GDI 漂移与隐写容量界。"
        },
        {
          "title": "FlashInfer 发布 v0.7.8.post1：修复 FP8 TP 同步下的 cuBLASLt 配置一致性",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.7,
          "published_at": "2026-12-29T20:29:07+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8.post1",
          "one_liner": "单补丁统一 FP8 多卡 TP 场景 Autotuner 的 cuBLASLt 配置标识。"
        },
        {
          "title": "历史成功标签会诱发语言 Agent 漏检真正相关记忆",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.7,
          "published_at": "2026-12-28T02:43:35+00:00",
          "url": "https://arxiv.org/abs/2612.44139",
          "one_liner": "延迟至语义筛选后注入历史成败标签，恢复 33/36 例记忆漏检。"
        },
        {
          "title": "FlashInfer 回退 cuDNN FE 1.36 上的批不变 TF32 与 SM90 FP8 批处理 GEMM",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.6,
          "published_at": "2026-12-28T19:55:20+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/11312",
          "one_liner": "主干撤回批不变 TF32 与 SM90 FP8 Batched GEMM，注意锁版本。"
        },
        {
          "title": "CodeWM-RL：状态与奖励解耦的 RL 训练小模型生成可执行世界模型程序",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.6,
          "published_at": "2026-12-27T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.44518",
          "one_liner": "状态用 RL、奖励留 SFT，Qwen3.5-9B 生成世界模型比肩 V3-671B。"
        },
        {
          "title": "AMD ROCm 发布 JAX-AITER 多机 MXFP4 MoE 训练方案（面向 DeepSeek-V3）",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 6.5,
          "published_at": "2026-12-29T00:00:00+00:00",
          "url": "https://rocm.blogs.amd.com/software-tools-optimization/jax-aiter-mxfp4-moe-deepseek-v3/README.html",
          "one_liner": "用 MXFP4 同步压缩 FSDP 专家权重通信与 GEMM，暂缺实测数据。"
        },
        {
          "title": "TensorRT-LLM 新增实验性独立 Snapshot 适配器，支持单机热恢复 Qwen3 Worker",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.4,
          "published_at": "2026-12-29T22:42:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22650",
          "one_liner": "无需 K8s 热恢复单机 TP1 Worker，属早期独立示例。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 129,
        "deep_read_prefetched": 12,
        "fetch_error_count": 6,
        "counts_by_l2": {
          "A1": 10,
          "A2": 16,
          "A3": 14,
          "B1": 28,
          "B2": 9,
          "C1": 24,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 34,
        "archived_today_count": 10
      }
    },
    {
      "edition_date": "2026-12-29",
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "top3_takeaways": [
        "Rubin 算子落地｜TRT-LLM 合入 SM107 双Die HBM4 与 NVFP4/FP8 算子。",
        "Offload 存盘优化｜Megatron-LM 主机内存峰值降 99.96%，耗时缩 23%–28%。",
        "CUTLASS 4.9.1｜紧急修复 Hopper/SM100 寄存器溢出回退，完善 SM107 共享内存寻址。"
      ],
      "main_event_ids": [
        "evt-20261229-a1-e831a0de",
        "evt-20261229-b1-cc22183a",
        "evt-20261229-a2-af2f90ff",
        "evt-20261229-b1-5f8387ed",
        "evt-20261229-a2-29317633",
        "evt-20261227-b1-67af8c2c",
        "evt-20261229-a2-db5a3980",
        "evt-20261229-b1-d1e34b41",
        "evt-20261229-b1-beae45fa",
        "evt-20261229-a1-bcba49ac",
        "evt-20261229-a2-9fbcf404",
        "evt-20261229-a1-000c799f"
      ],
      "p2_items": [
        {
          "title": "TensorRT-LLM 重构模块化注意力元数据，适配 DeepSeek-V4/Kimi K3 等新架构",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.5,
          "published_at": "2026-12-28T06:05:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22520",
          "one_liner": "模块化拆分注意力元数据，支持 V4/Kimi K3 等多模型。"
        },
        {
          "title": "llama.cpp b13789：修复 KV-Shift 过程中重复乘算 RoPE 幅值缩放因子导致 YaRN 精度崩坏的问题",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.4,
          "published_at": "2026-12-28T23:32:09+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13789",
          "one_liner": "改用纯旋转因子消除指数幅值漂移，246 项测试全过。"
        },
        {
          "title": "prime-rl 串行化并发评测记录编码并启用零拷贝，峰值内存降 84.5%",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.4,
          "published_at": "2026-12-28T23:24:16+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev64",
          "one_liner": "串行 msgpack 零拷贝编码，突发首包延迟快 10.3×。"
        },
        {
          "title": "llama.cpp 为 MoE 专家缓存引入主机内存分级层（GGUF → Host Cache → Device Cache）",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.3,
          "published_at": "2026-12-28T14:36:37+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/33248",
          "one_liner": "新增 Host LRU 分级缓存，支持超内存 MoE 读盘分流。"
        },
        {
          "title": "vllm-ascend 为 GLM-5.3-Flash 短序列 Decode 合入 KeyPool 与缓存写回 Triton 融合算子",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.3,
          "published_at": "2026-12-28T06:13:35+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23803",
          "one_liner": "合并 LN/池化/写回并适配 A2/A3/A5，边界回退 CANN。"
        },
        {
          "title": "vLLM Ascend 插件化架构演进：从厂商 Fork 走向原生硬件插件",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.2,
          "published_at": "2026-12-28T00:00:00+00:00",
          "url": "https://vllm.ai/blog/2026-12-28-vllm-ascend-hardware-plugin",
          "one_liner": "复盘两年 Hook/定制算子解耦实践与跨仓库 CI 方案。"
        },
        {
          "title": "vllm-ascend 为 DeepSeek V4.1 Flash 合入跨边界 mHC 与 RMSNorm 融合算子",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.2,
          "published_at": "2026-12-28T06:25:55+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23403",
          "one_liner": "合并 mHC 与 RMSNorm 降访存，仅共部署模式默认启用。"
        },
        {
          "title": "llama.cpp CANN 后端新增 AscendC 编译支持并实现 Gated Delta Net 算子",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.1,
          "published_at": "2026-12-28T22:14:24+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/34803",
          "one_liner": "910B/310P 原生 GDN 算子，含动态 FP32 溢出回退。"
        },
        {
          "title": "vllm-ascend 为 GLM-5.4 合入本地 HiSparse 稀疏注意力适配",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.1,
          "published_at": "2026-12-28T15:15:44+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/28358",
          "one_liner": "适配 A5 FP8 Decode 与索引加载，暂不含 MTP。"
        },
        {
          "title": "FlashInfer 为 SM100/SM103 小批量 Decode（9–32 Tokens）移植单 CTA MiniMax2 MoE 路由",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-28T09:08:32+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/11233",
          "one_liner": "9–32 Tokens 单 CTA 路由，省去跨 CTA 同步。"
        },
        {
          "title": "TensorRT-LLM 新增 GB300 1P1D PD 分离参考配置：Qwen4-35B-A3B NVFP4",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.0,
          "published_at": "2026-12-28T08:49:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24394",
          "one_liner": "256K PD 分离模板，含 NIXL 与 720G Host 层。"
        },
        {
          "title": "Megatron-LM 缓存 MFSDP 全局布局分片均一性与 Peer 范围元数据",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.9,
          "published_at": "2026-12-28T09:10:47+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/9921",
          "one_liner": "消除海量元数据重复计算，256 卡单步耗时降约 1.9%。"
        },
        {
          "title": "TensorRT-LLM 新增本地共享 Triton 编译缓存播种与单次发布机制",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.8,
          "published_at": "2026-12-28T09:25:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24436",
          "one_liner": "硬链接零拷贝复用并加配额保护，防多机缓存竞争爆盘。"
        },
        {
          "title": "llama.cpp b13761：CUDA 后端为 FP8（F8_E4M3）MoE 矩阵乘新增 Few-Row MMQ 核函数",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.6,
          "published_at": "2026-12-28T18:39:08+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13761",
          "one_liner": "补齐 F8_E4M3 MoE 小行数 MMQ 核，尚无实测收益。"
        },
        {
          "title": "TorchTitan 为 Inkling 2 接入 Attention Gym 高速短因果卷积核",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.5,
          "published_at": "2026-12-28T23:50:29+00:00",
          "url": "https://github.com/pytorch/torchtitan/pull/6748",
          "one_liner": "接入 CuTeDSL/Triton 卷积，双 GB200 已对齐。"
        },
        {
          "title": "llama.cpp b13762：新增 MiniCPM-o 5.5 多模态（文本与视觉）端侧转换与推理支持",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.3,
          "published_at": "2026-12-28T22:06:19+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13762",
          "one_liner": "合入 GGUF 多模态管线，支持免 remote code 加载。"
        },
        {
          "title": "llama.cpp b13791：修复 --swa-full 模式下 Slot 保存/恢复无法复用窗口外前缀的缺陷",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.2,
          "published_at": "2026-12-29T00:01:10+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13791",
          "one_liner": "禁止回收/跳过窗口外 KV，恢复 Slot 切换前缀复用。"
        },
        {
          "title": "Megatron-LM 将梯度缩放融合进 MFSDP 已归约梯度累积路径",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.2,
          "published_at": "2026-12-28T10:24:21+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10270",
          "one_liner": "原地累加融合梯度缩放；剔除不稳定 Stream 优先级改动。"
        },
        {
          "title": "llama.cpp ggml-cpu 为 PowerPC MMA 架构新增 FP16×FP32 矩阵乘路径，实测提速 2–25 倍",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 5.9,
          "published_at": "2026-12-28T22:05:56+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/35522",
          "one_liner": "寄存器拓宽 FP16 复用 MMA，端到端提速 2–25×。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 69,
        "deep_read_prefetched": 0,
        "fetch_error_count": 0,
        "counts_by_l2": {
          "A1": 10,
          "A2": 17,
          "A3": 11,
          "B1": 28,
          "B2": 3,
          "C1": 0,
          "C2": 0
        },
        "main_count": 12,
        "p2_count": 19,
        "archived_today_count": 12
      }
    },
    {
      "edition_date": "2026-12-28",
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "top3_takeaways": [
        "TorchTitan RL｜DP>1 独立读线程让 56 卡 GB300 生成吞吐增 61%。",
        "vLLM 并行组重构｜统一按层 TP/PCP/DCP 配置，ShardQ 改为默认开启。",
        "TRT-LLM 高危修复｜恢复 PD 分离多模态抢占并修复 M-RoPE 越界写。"
      ],
      "main_event_ids": [
        "evt-20261228-b1-60efad02",
        "evt-20261228-a1-4f076959",
        "evt-20261228-a1-7a96e465",
        "evt-20261228-b2-bf687421",
        "evt-20261228-b2-34d77461",
        "evt-20261228-b1-67c6a1ba",
        "evt-20261228-a2-16b83a64",
        "evt-20261228-a2-544107e3",
        "evt-20261228-a2-4795bbf6",
        "evt-20261228-a2-0ab8224d",
        "evt-20261217-b2-581b6680",
        "evt-20261228-a2-847e6cb7"
      ],
      "p2_items": [
        {
          "title": "llama.cpp 修复 Gemma 4 E4B 双 Hexagon NPU 切分内存膨胀，计算缓冲区锐减 1632 MiB",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.2,
          "published_at": "2026-12-25T14:47:08+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/31793",
          "one_liner": "提前连续化跨设备输入张量，双 Hexagon NPU 省 1632 MiB 缓冲。"
        },
        {
          "title": "verl 精简 ShardedP2P 权重同步状态机并修复布局缓存泄漏",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.1,
          "published_at": "2026-12-26T13:09:40+00:00",
          "url": "https://github.com/verl-project/verl/pull/9541",
          "one_liner": "移除冗余步内重试状态机，布局缓存改按摘要索引防重连泄漏。"
        },
        {
          "title": "llama.cpp CUDA 新增窄高小矩阵专用 mul_mat 算子（gemv16 与 small-M）",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-27T14:39:30+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13732",
          "one_liner": "针对瘦高小矩阵提升 SM 占用率与带宽利用，暂无端到端实测。"
        },
        {
          "title": "Megatron-LM 支持原生 cuDNN DSA Top-k 可配置平局裁决策略",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.9,
          "published_at": "2026-12-27T07:14:28+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/7813",
          "one_liner": "替代 CPU 偏置实现原生 cuDNN 索引平局裁决，向后兼容既有配置。"
        },
        {
          "title": "llama.cpp SYCL 后端引入分块融合 GDN Prefill 算子，Qwen3.8/Qwen4 提速 2–8%",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.8,
          "published_at": "2026-12-28T00:49:47+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/35005",
          "one_liner": "Intel GPU 块级融合 GDN Prefill 提速 2–8%，内部改用 F16。"
        },
        {
          "title": "TensorRT-LLM 新增多轮多模态对话文本 Tokenization 边界前缀缓存（Opt-in）",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.5,
          "published_at": "2026-12-28T01:05:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24484",
          "one_liner": "默认关闭的单进程前缀分词复用，需粘性路由且缺 GPU 实测。"
        },
        {
          "title": "llama.cpp 修复 nvcc ≤ 12.6 在 if constexpr 后 #pragma unroll 静默失效缺陷",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.2,
          "published_at": "2026-12-27T17:45:11+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13734",
          "one_liner": "循环前插空语句规避旧版 CUDA 工具链静默丢弃循环展开。"
        },
        {
          "title": "Megatron-LM 修复 YAML 配置在 SafeLoader 下环境变量未展开问题",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.0,
          "published_at": "2026-12-25T10:06:40+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10767",
          "one_liner": "向 SafeLoader 补注册路径解析器，恢复环境变量展开与报错。"
        },
        {
          "title": "Google DeepMind 为 Gemini（Carbon / Neon）上线密码分析专用安全护栏",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 5.8,
          "published_at": "2026-12-27T14:50:31+00:00",
          "url": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
          "one_liner": "拦截破解主流加密请求，未披露架构细节，双用途或误拒。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 58,
        "deep_read_prefetched": 1,
        "fetch_error_count": 7,
        "counts_by_l2": {
          "A1": 4,
          "A2": 16,
          "A3": 11,
          "B1": 23,
          "B2": 3,
          "C1": 1,
          "C2": 0
        },
        "main_count": 12,
        "p2_count": 9,
        "archived_today_count": 12
      }
    },
    {
      "edition_date": "2026-12-27",
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "top3_takeaways": [
        "Kimi 解码提速｜TRT-LLM 在 GB300 将单并发 Decode 步长压至 11.6ms。",
        "高通 NPU 排雷｜NDGuard 复现 3 代 Hexagon 贪心解码漂移并给出单行修复。",
        "RL 同步排雷｜verl 修复 Megatron 融合权重增量导出静默丢权缺陷。"
      ],
      "main_event_ids": [
        "evt-20261227-a1-28322181",
        "evt-20261227-c2-70561866",
        "evt-20261227-b1-d6ab8746",
        "evt-20261227-a1-18a3c5fd",
        "evt-20261227-c2-22afba37",
        "evt-20261225-b2-1b4d7f70",
        "evt-20261227-b1-5c313ac1",
        "evt-20261227-b2-742ff06d",
        "evt-20261227-c2-e759fd9e",
        "evt-20261227-a2-d01cc187",
        "evt-20261227-a1-6e4a436d",
        "evt-20261227-b1-67af8c2c"
      ],
      "p2_items": [
        {
          "title": "llama.cpp Vulkan 合并 Gated Delta Net 子组归约，KDA Prefill 耗时降 41%",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.4,
          "published_at": "2026-12-26T18:55:49+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13723",
          "one_liner": "Vulkan 合并 GDN 子组归约，RTX 5090 KDA Prefill 耗时降 40%–41%。"
        },
        {
          "title": "Megatron-LM 打通 FP16 优化器动量与分块状态 Offload",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.3,
          "published_at": "2026-12-26T16:17:13+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10874",
          "one_liner": "dev 分支打通 FP16 缩放动量与分块 Offload，缺吞吐基准。"
        },
        {
          "title": "verl 新增基于 RL-Kernel 的 AMD MI308X 零偏差 DeepSeek-V4-Flash GRPO 方案",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.2,
          "published_at": "2026-12-24T03:40:15+00:00",
          "url": "https://github.com/verl-project/verl/pull/9461",
          "one_liner": "基于 RL-Kernel 在 2×8 MI308X 实现 DeepSeek-V4-Flash 零偏差 GRPO。"
        },
        {
          "title": "Godwit：单次生成过程中动态释放模型权重以换取 KV Cache 容量",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.2,
          "published_at": "2026-12-24T02:15:27+00:00",
          "url": "https://arxiv.org/abs/2612.40182",
          "one_liner": "生成期动态释放嵌套权重换 KV 显存，理论延长 36,864 tokens。"
        },
        {
          "title": "SGLang 优化 AMD gfx950 架构 DSA 融合 Indexer 与 Top-K 算子",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.1,
          "published_at": "2026-12-27T00:21:17+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/47276",
          "one_liner": "针对 ROCm 10 寄存器溢出回退优化 gfx950 DSA 融合算子。"
        },
        {
          "title": "llama.cpp 新增 GLM-5.4 文本推理与 GGUF 转换支持",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.1,
          "published_at": "2026-12-24T11:38:59+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/35707",
          "one_liner": "继 vLLM 后落地 GLM-5.4 循环解码 BF16 文本推理与 GGUF 转换。"
        },
        {
          "title": "OpenCL 修复高通 Adreno 830 上 Q6_K Tiled GEMM 越界崩溃问题",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-24T04:20:49+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/31485",
          "one_liner": "修复骁龙 8 Elite 上 OpenCL Q6_K 分块 GEMM 工作组越界崩溃。"
        },
        {
          "title": "verl 修复 Score Centering 下参考策略 KL 惩罚的对数概率偏移缺陷",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.0,
          "published_at": "2026-12-25T02:04:22+00:00",
          "url": "https://github.com/verl-project/verl/pull/9364",
          "one_liner": "修复 Score Centering 下同策略误生虚假 KL 惩罚的偏移缺陷。"
        },
        {
          "title": "Measure, Then Decide：单卡 9B–12B 小参数 VLM 读图测量与规则代码解耦",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.9,
          "published_at": "2026-12-24T07:34:32+00:00",
          "url": "https://arxiv.org/abs/2612.40490",
          "one_liner": "9B–12B VLM 读图与规则解耦，单模型 F1 达 .78–.83（集成 .85）。"
        },
        {
          "title": "SGLang 支持有界纯 top-p 采样掩码并对齐 PD 分离架构下 Prefill 行索引",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.9,
          "published_at": "2026-12-26T02:09:12+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/53405",
          "one_liner": "支持有界纯 top-p 采样掩码并对齐 PD 分离 Prefill 行索引。"
        },
        {
          "title": "verl 支持基于 CUDA 外部 Mooncake Store 的 vLLM KV Cache 卸载",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.8,
          "published_at": "2026-12-25T07:28:06+00:00",
          "url": "https://github.com/verl-project/verl/pull/8828",
          "one_liner": "续 Mooncake 池（#8645），支持连外部 CUDA Store 卸载 KV Cache。"
        },
        {
          "title": "OpenCL 修复程序缓存热命中失效与冗余 FlashAttention 编译，消除 1.13s 启动卡顿",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.8,
          "published_at": "2026-12-24T04:21:35+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/35699",
          "one_liner": "修复 OpenCL 程序缓存热命中失效，消除 1.13s 启动 OOM 重试。"
        },
        {
          "title": "GLUQuant：利用专家激活几何特性实现 2-Bit 扩散 MoE 量化",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.7,
          "published_at": "2026-12-24T05:02:20+00:00",
          "url": "https://arxiv.org/abs/2612.40315",
          "one_liner": "按 GLU 专家正交子空间做 2-Bit 扩散 MoE 量化，缺精度实测。"
        },
        {
          "title": "From Flags to Fixes：Verifier 反馈粒度对 LLM Agent 数值纠错的影响",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.7,
          "published_at": "2026-12-24T07:48:44+00:00",
          "url": "https://arxiv.org/abs/2612.40515",
          "one_liner": "Verifier 返计算值+诊断纠错 35/35，文字建议 0/35（小样本）。"
        },
        {
          "title": "SYCL 后端完成稠密模型在线反量化 XMX 适配（4/4）",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.6,
          "published_at": "2026-12-26T00:52:53+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/32750",
          "one_liner": "SYCL 后端补齐稠密模型在线反量化 XMX，与 oneDNN 对比待定。"
        },
        {
          "title": "TensorRT-LLM 要求 VisualGen DeCo-Attention 强制传入逐模态采样标签（Breaking Change）",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.5,
          "published_at": "2026-12-24T00:11:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24180",
          "one_liner": "VisualGen DeCo-Attention 强制传逐模态标签（接口破坏变更）。"
        },
        {
          "title": "ggml-cpu 实现 ARM NEON 与 SVE 间 Q4_K 点积比特级精度对齐",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.4,
          "published_at": "2026-12-24T19:43:33+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/33543",
          "one_liner": "ggml-cpu 用显式 FMA 实现 ARM NEON/SVE Q4_K 比特级对齐。"
        },
        {
          "title": "SubCubic-LLM：基于类 Strassen 亚立方矩阵乘的大模型训练与推理系统",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.3,
          "published_at": "2026-12-24T04:21:23+00:00",
          "url": "https://arxiv.org/abs/2612.40290",
          "one_liner": "类 Strassen 亚立方矩阵乘训练/推理系统，摘要截断缺基准。"
        },
        {
          "title": "llama.cpp SYCL 集中适配 Intel 新核显 XMX ESIMD 与 Xe2 DPAS 指令（b13721/b13724）",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.2,
          "published_at": "2026-12-26T23:39:22+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13724",
          "one_liner": "SYCL 适配 Intel 新核显 XMX ESIMD 与 Xe2 DPAS，暂缺基准。"
        },
        {
          "title": "OpenCL 为高通 Adreno X2-90 新增 GMEM 加速 3D 卷积内核",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.0,
          "published_at": "2026-12-25T05:09:36+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/32269",
          "one_liner": "OpenCL 为 Adreno X2-90 新增 GMEM 加速 3D 卷积内核，缺数据。"
        },
        {
          "title": "Claude Code v2.1.358 发布：优化 Windows Git Bash 复合删除命令的 Auto Mode 校验",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 5.8,
          "published_at": "2026-12-24T03:55:01+00:00",
          "url": "https://github.com/anthropics/claude-code/releases/tag/v2.1.358",
          "one_liner": "优化 Windows Git Bash 复合删除命令 Auto Mode 安全校验。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 77,
        "deep_read_prefetched": 9,
        "fetch_error_count": 1,
        "counts_by_l2": {
          "A1": 8,
          "A2": 16,
          "A3": 13,
          "B1": 26,
          "B2": 2,
          "C1": 3,
          "C2": 9
        },
        "main_count": 12,
        "p2_count": 21,
        "archived_today_count": 11
      }
    },
    {
      "edition_date": "2026-12-26",
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "top3_takeaways": [
        "TorchSpec 投机训练｜Kimi 解耦推理与训练池，支撑 64K 投机解码草稿训练免落盘。",
        "V4.1 PD 共享表｜TRT-LLM 经 NVLink 跨节点只读共享 97 GiB Engram。",
        "ROCm 投机解码提速｜SGLang 在 MI355X 上将 MTP 单步 Decode 压低逾 60%。"
      ],
      "main_event_ids": [
        "evt-20261226-c1-99ef153b",
        "evt-20261226-a1-03c9e207",
        "evt-20261226-b2-d842c8d1",
        "evt-20261226-c1-9c98b2cf",
        "evt-20261226-a2-3fff7797",
        "evt-20261226-c2-5bbc6b2e",
        "evt-20261226-c1-8da614bd",
        "evt-20261226-a2-a52d7c51",
        "evt-20261226-c1-bfa62138",
        "evt-20261226-a1-2721e9be",
        "evt-20261226-c1-04f1cc69",
        "evt-20261222-b1-e5e32f97"
      ],
      "p2_items": [
        {
          "title": "vllm-ascend 在 Ascend 950 实现纯 DP PD 分离场景 Follower URMA 自动预取",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.8,
          "published_at": "2026-12-25T09:21:57+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/26131",
          "one_liner": "128K B32 吞吐增 1.54%–3.03%，B64 高并发存在待排查回退。"
        },
        {
          "title": "RSI-Galaxy：Harness 动态演化、千级 MCP 任务合成与权重内化闭环",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.8,
          "published_at": "2026-12-23T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.41368",
          "one_liner": "聚合千级 MCP 合成万级任务，测试时演化最高提分 6.33 pp。"
        },
        {
          "title": "TensorRT-LLM v1.2 完善远程 PD 分离服务：支持多前端扩展与 OpenEngine 双入口",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.8,
          "published_at": "2026-12-23T05:51:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24370",
          "one_liner": "零协议变更解除多前端限制，突破远程 PD 服务网关瓶颈。"
        },
        {
          "title": "DSA 诊断：跨头共享 Indexer 导致复制头漏选与长文召回退化",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.7,
          "published_at": "2026-12-24T10:29:06+00:00",
          "url": "https://arxiv.org/abs/2612.40731",
          "one_liner": "PPL 正常却掉点 20–30 分，追加私有 Token 可显著缓解。"
        },
        {
          "title": "vLLM KV Offload 实现有序切片批量查询，单请求级联检索封顶 7 次",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.7,
          "published_at": "2026-12-25T11:59:10+00:00",
          "url": "https://github.com/vllm-project/vllm/pull/74370",
          "one_liner": "改为有序 Key 切片批量查询，大幅降低外部存储管理器调用。"
        },
        {
          "title": "verl 引入基于理论 FLOPs 的 Karmarkar-Karp PPO 负载均衡调度",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.7,
          "published_at": "2026-12-23T03:24:04+00:00",
          "url": "https://github.com/verl-project/verl/pull/8201",
          "one_liner": "按理论 TFLOPs 均衡分配 DP 批次，缓解长短轨迹木桶效应。"
        },
        {
          "title": "RSIBench：留出集检验 Agent 自改写 Harness 的真实泛化",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.6,
          "published_at": "2026-12-23T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.41450",
          "one_liner": "已开源百题基准，Opus 5 泛化 +8.33 pp 而 GPT-5.5 易过拟合。"
        },
        {
          "title": "RIO：可执行本体在线证伪演化与显式拒答的华为云运维 Agent",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.6,
          "published_at": "2026-12-25T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.39831",
          "one_liner": "在线证伪探针压制近四成静默错查，已完成 6 轮生产运行。"
        },
        {
          "title": "vllm-ascend 为 Qwen4 / Qwen3.8-Flash-Next 启用统一 MRV2 KV Cache 分配与混合槽位复用",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.6,
          "published_at": "2026-12-25T06:44:45+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23115",
          "one_liner": "2 MiB 单区统一规划并复用 QSA/GDN 槽位，支持 MXFP4/8。"
        },
        {
          "title": "CDLM：连续扩散语言模型在代码与数学上反超同基座自回归",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.5,
          "published_at": "2026-12-24T05:45:26+00:00",
          "url": "https://arxiv.org/abs/2612.40371",
          "one_liner": "0.6B 双流扩散免校验微超 Qwen-SFT，兼具投机草稿潜力。"
        },
        {
          "title": "PixRenderer：去推理期 3D VAE 的 5B 流式实时视频渲染架构",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.5,
          "published_at": "2026-12-23T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.41443",
          "one_liner": "开源去 3D VAE 视频解码器，单卡提速 2x 且显存近减半。"
        },
        {
          "title": "vllm-ascend 修复 LoRA 包装后 MLA/SFA 投影层未重绑定导致的适配器静默失效",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.5,
          "published_at": "2026-12-25T07:39:37+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/24520",
          "one_liner": "补齐包装层重绑定与 Punica 行对齐，修复多租户 LoRA 失效。"
        },
        {
          "title": "Tango-Realtime-36B：双分支全双工协议改造回合制全模态模型",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.4,
          "published_at": "2026-12-24T08:04:20+00:00",
          "url": "https://arxiv.org/abs/2612.40543",
          "one_liner": "决策与解码双分支解耦，全双工工具选择 F1 达 96.73。"
        },
        {
          "title": "RuleDiag：可执行告警规则锚定的生产级微服务根因诊断 Multi-Agent",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.4,
          "published_at": "2026-12-25T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.39834",
          "one_liner": "锚定确定性告警谓词，线上运行 3 个月缩减 50% 诊断耗时。"
        },
        {
          "title": "TensorRT-LLM 统一主机等待 GPU 事件工厂，以休眠替代忙等并含 Mooncake 接口变更",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.4,
          "published_at": "2026-12-24T00:11:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/21359",
          "one_liner": "非绑核线程改为休眠等待降争用，含 Mooncake 接口破坏性变更。"
        },
        {
          "title": "TorchTitan RL SGLang 生成器全面切换至 SGLang 上游原生 Hook 接口",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.4,
          "published_at": "2026-12-25T14:18:18+00:00",
          "url": "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6989",
          "one_liner": "移除私有 Monkey-Patch，接入全量 Prefill CUDA Graph 接口。"
        },
        {
          "title": "DiLoCo 扩展至非对称规模与跨厂商异构集群（AMD MI250 + NVIDIA V100）",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.3,
          "published_at": "2026-12-25T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.39911",
          "one_liner": "吞吐加权实现 MI250/V100 混训，8:1 非对称配比稳定收敛。"
        },
        {
          "title": "verl 统一 Ascend NPU 与 GPU 的 vLLM 权重热更新生命周期",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.3,
          "published_at": "2026-12-24T07:59:46+00:00",
          "url": "https://github.com/verl-project/verl/pull/9439",
          "one_liner": "统一 GPU/NPU 权重重载路径，需同步升至 vLLM 0.34 镜像。"
        },
        {
          "title": "llama.cpp 为 Intel Xe2 架构新增 F16 KV Cache 的 DPAS Decode 路径",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.3,
          "published_at": "2026-12-25T00:07:05+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/32486",
          "one_liner": "绕开 56% 带宽旧回退路径，D=256 解码免除 KV 反量化。"
        },
        {
          "title": "端侧测试时扩展成本模型失灵：Apple Silicon 实测与硬件感知规划",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.2,
          "published_at": "2026-12-24T10:54:38+00:00",
          "url": "https://arxiv.org/abs/2612.40754",
          "one_liner": "2 分钟探针拟合三项成本模型，将端侧超时压至误差 1.5% 内。"
        },
        {
          "title": "HandyMem：写路径零 LLM 调用的端侧实时对话记忆系统",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.2,
          "published_at": "2026-12-25T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.39825",
          "one_liner": "规则解析日期叠加 Cross-Encoder 精排，单会话仅耗数焦耳。"
        },
        {
          "title": "prime-rl 禁止序列分块重计算与 MoE 序列级负载均衡辅助损失混用",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.2,
          "published_at": "2026-12-25T17:35:45+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev36",
          "one_liner": "防呆拦截梯度失真与冗余 CP 通信，aux_loss_free 不受影响。"
        },
        {
          "title": "llama.cpp 完成 SYCL XMX 在线反量化全系列收官，Dense 矩阵乘摆脱额外缓冲",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.2,
          "published_at": "2026-12-26T00:52:53+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13717",
          "one_liner": "在线反量化扩展至 Dense 乘，省去 oneDNN 中间临时缓冲。"
        },
        {
          "title": "EmbodiedPerf：共享 GPU 多策略干扰基准与 Policy Backbone 运行时",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.1,
          "published_at": "2026-12-23T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.40954",
          "one_liner": "开源多策略共享 GPU 调度运行时，能耗预测误差 ≤3.1%。"
        },
        {
          "title": "From Pragmas to Tensix：OpenMP/OpenACC 自动编译至 Tenstorrent 空间架构",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.1,
          "published_at": "2026-12-25T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.39925",
          "one_liner": "编译指示自动降维生成 Tensix 代码，性能逼近手写核。"
        },
        {
          "title": "SGLang 引入基于实际 ViT Patch 数的多模态请求与 Prefill Batch 准入限流以防 NPU/GPU OOM",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.1,
          "published_at": "2026-12-25T09:40:00+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/31326",
          "one_liner": "按实际 ViT Patch 数实施请求与 Batch 限流，防视觉编码 OOM。"
        },
        {
          "title": "llama.cpp SYCL 补齐 FlashAttention 统一 KV 行索引，64k Prefill 提速约 8%",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.1,
          "published_at": "2026-12-26T00:54:32+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/33487",
          "one_liner": "解除投机解码与滑窗融合限制，Arc Pro B70 实测提速 7.86%。"
        },
        {
          "title": "阿里发布 CADFlow：五类工程工作流原生多模态 Agent 基准",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.0,
          "published_at": "2026-12-23T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.41332",
          "one_liner": "开源 130 项原生 CAD 工作流任务，最强模型仅得 71.93 分。"
        },
        {
          "title": "3DGameAgentBench：多轮需求变更暴露 Coding Agent 历史功能静默回退",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.0,
          "published_at": "2026-12-23T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.41291",
          "one_liner": "终轮全过版本中 47.2% 破坏旧功能，触发榜首名次互换。"
        },
        {
          "title": "Megatron-LM 修复 MFSDP v2 多重梯度累积后置 Hook 竞争导致归约失效",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.0,
          "published_at": "2026-12-24T03:38:45+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10968",
          "one_liner": "改为单次计数按序回调，合入前尚未重跑全量 mfsdp_v2 测试。"
        },
        {
          "title": "WAM vs VLA 受控对照：视频生成基座在具身泛化与数据缩放上胜出",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.9,
          "published_at": "2026-12-23T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.41454",
          "one_liner": "拉齐 638M 动作专家后，114 项任务 WAM 胜 62 平 20。"
        },
        {
          "title": "FlashInfer 修复 QSA 前向接口三元组返回契约，兼容无 FP32 输出后端",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.9,
          "published_at": "2026-12-23T18:45:31+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/11221",
          "one_liner": "恢复三元组解包契约止血崩溃，无 FP32 缓冲时返 None。"
        },
        {
          "title": "DogmaBench：跨中心法则生物分子湿实验级 Agent 基准与上下文压缩消融",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.8,
          "published_at": "2026-12-24T05:59:50+00:00",
          "url": "https://arxiv.org/abs/2612.40388",
          "one_liner": "46 项湿实验任务中 GPT-6.2 Astra 达 67.4%，缺仓库链接。"
        },
        {
          "title": "MCP 规范对齐 draft schema.json 与 TypeScript 定义并明确错误 outputSchema 语义",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 6.7,
          "published_at": "2026-12-25T22:13:29+00:00",
          "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3687",
          "one_liner": "放宽小数与 null 校验并关闭 7 个 Issue，消除多语言偏差。"
        },
        {
          "title": "prime-rl 修复 B200 上 MXFP8 SFT 非 32 倍数序列长度反向传播崩溃",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.6,
          "published_at": "2026-12-25T17:54:53+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev37",
          "one_liner": "wgrad 量化前补零行对齐 32 token，修复变长微调断言崩溃。"
        },
        {
          "title": "State in Plain Words：量化多 Agent 自然语言状态交接的语义漂移",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.6,
          "published_at": "2026-12-23T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.40097",
          "one_liner": "自由文本交接单步偏移 16.8%，可追溯下仍致 32.7% 反转。"
        },
        {
          "title": "llama.cpp 融合 CPU Softmax 扫描阶段，零额外工作区降低访存带宽",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.5,
          "published_at": "2026-12-24T15:31:45+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/26468",
          "one_liner": "原地计算 exp 并覆盖主流 SIMD，241 项测试通过但缺加速比。"
        },
        {
          "title": "llama.cpp 接入 HGGC GPU 后端，复用 ggml-cuda 共享内核架构",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.3,
          "published_at": "2026-12-24T08:39:06+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/34899",
          "one_liner": "映射运行时至 HGGC/ACBLAS 复用内核，暂缺公开精度与性能数据。"
        },
        {
          "title": "vLLM 发布 v0.36.0rc2：分块前向修复 MiniMax-M3 视觉编码器峰值显存问题",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.2,
          "published_at": "2026-12-24T09:14:36+00:00",
          "url": "https://github.com/vllm-project/vllm/releases/tag/v0.36.0rc2",
          "one_liner": "对 Eager 视觉塔分块前向压低峰值显存，建议等待正式版。"
        },
        {
          "title": "llama.cpp 面向高通 Adreno GPU 优化 Qwen4 Prefill 与窄批次矩阵乘",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 5.9,
          "published_at": "2026-12-25T21:49:59+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13714",
          "one_liner": "OpenCL 端侧定向调优 Qwen4 Prefill，未附公开定量基准。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 131,
        "deep_read_prefetched": 12,
        "fetch_error_count": 0,
        "counts_by_l2": {
          "A1": 8,
          "A2": 18,
          "A3": 17,
          "B1": 25,
          "B2": 7,
          "C1": 28,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 40,
        "archived_today_count": 10
      }
    },
    {
      "edition_date": "2026-12-25",
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "top3_takeaways": [
        "异步RL调参｜平衡训推配比提速 1.80–2.15x，staleness > 15 触发崩溃。",
        "ROCK沙箱复盘｜阿里披露十亿请求级五层解耦架构，靠预热与限流扛扇出风暴。",
        "SGLang缓存｜DeepSeek-V4.1 复用截图缓存，4xB300 CUA 吞吐升 1.56x。"
      ],
      "main_event_ids": [
        "evt-20261225-c1-047f9daf",
        "evt-20261225-c1-e3d9ea8a",
        "evt-20261225-b2-1b4d7f70",
        "evt-20261225-c2-7723ffdc",
        "evt-20261225-c1-dbd072fa",
        "evt-20261225-c1-e4c75338",
        "evt-20261225-a2-8fef3bc5",
        "evt-20261225-c1-75ddebdf",
        "evt-20261225-b2-9a0298ea",
        "evt-20261225-c1-de99544e",
        "evt-20261225-a1-02aa3155",
        "evt-20261221-a3-a16ee6e1"
      ],
      "p2_items": [
        {
          "title": "Meta 提出 6B 通用空间记忆模型 Memor，冻结主干统一赋能四大 3D/4D 下游任务",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.7,
          "published_at": "2026-12-22T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.38632",
          "one_liner": "6B 冻结主干统一 2,048 视角 3D 重建与 4D 追踪，待权重开放。"
        },
        {
          "title": "Decision Assistants：基于 ROR 奖励将非形式化决策预测 RL 扩展至 594B 规模",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.7,
          "published_at": "2026-12-24T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.37771",
          "one_liner": "ROR 可验证代理奖励将决策预测 RL 扩至 594B，成本低约 50x。"
        },
        {
          "title": "vLLM 发布 v0.36.0 与 v0.36.0rc2（MiniMax-M3 视觉显存分块及 HF 镜像同步）",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.6,
          "published_at": "2026-12-24T22:26:14+00:00",
          "url": "https://github.com/vllm-project/vllm/releases/tag/v0.36.0",
          "one_liner": "同步镜像至 HF 并优化 MiniMax-M3 视觉分块，升级前须查完整日志。"
        },
        {
          "title": "prime-rl 为 Gathered MoE Dispatch 引入最小负载专家并行（LLEP）",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.6,
          "published_at": "2026-12-24T17:40:42+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev31",
          "one_liner": "通用 BF16 MoE 分发新增 LLEP 动态迁移与无锁对称内存同步。"
        },
        {
          "title": "Megatron-LM 合入 DiffusionGemma 26B 块扩散 SFT 训练配方",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.6,
          "published_at": "2026-12-24T11:14:42+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10321",
          "one_liner": "补齐 26B 块扩散确定性 SFT 闭环与续训重放，暂缺 MFU 数据。"
        },
        {
          "title": "Qwen 团队提出 Imagining：3.6 万条纯文本对话将 Qwen3-Omni 转为流式全模态模型",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.5,
          "published_at": "2026-12-22T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.38500",
          "one_liner": "3.6 万纯文本逐秒对话零音视频微调转流式全模态，已开源。"
        },
        {
          "title": "TensorRT-LLM 静态类型修复 PR#24431 夹带多项运行时与导出接口 Breaking Change",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.5,
          "published_at": "2026-12-23T08:33:29+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24431",
          "one_liner": "类型修复夹带导出接口入参变更与融合校验，跟进主干必测。"
        },
        {
          "title": "SGLang 修复多模态 StreamingSession 长会话主机内存无界增长问题",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.5,
          "published_at": "2026-12-24T06:27:24+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/59855",
          "one_liner": "确定性滑窗淘汰根治 50 轮视觉长会话近 600 MiB VmRSS 泄漏。"
        },
        {
          "title": "WebsiteBench：仅靠浏览器探索离线重建全栈网站的 Agent 评测基准",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.4,
          "published_at": "2026-12-22T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.39766",
          "one_liner": "70 网站全栈重建基准，8 个前沿模型通过率仅 7.3%–26.1%。"
        },
        {
          "title": "短 Prompt 也难逃：vLLM 2K–4K 上下文在 1.11x 负载下即触发 Prefix Cache 亚稳态崩溃",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.4,
          "published_at": "2026-12-24T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.37815",
          "one_liner": "短上下文突发 3 分钟即可致 vLLM 缓存雪崩并持续崩塌 75 分钟。"
        },
        {
          "title": "Memory as Program (MemAP)：将 Agent 历史经验编译为可执行符号策略程序",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.4,
          "published_at": "2026-12-22T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.38570",
          "one_liner": "经验编译为硬约束符号策略程序，WebArena 上 GPT-5 达 68.7%。"
        },
        {
          "title": "FlashInfer 修复 CuTe DSL 4.7 全局类型改写导致的 FMHA 与稀疏注意力崩溃",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.3,
          "published_at": "2026-12-22T06:35:15+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/6779",
          "one_liner": "自有 tile 坐标规避 DSL 4.7 全局类污染引发的 FMHA/VSA 崩溃。"
        },
        {
          "title": "CDUP：面向离线 Agent 日志的瓶颈阶段上采样 Context Distillation",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.3,
          "published_at": "2026-12-22T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.38896",
          "one_liner": "离线切分任务瓶颈阶段并上采样蒸馏，无需重建在线 RL 沙箱。"
        },
        {
          "title": "FlashInfer 修复 Autotuner 缓存并发覆盖与禁用策略复活隐患",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.2,
          "published_at": "2026-12-22T00:25:12+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10949",
          "one_liner": "引入代际追踪与黑名单过滤，根治多进程调优缓存竞态覆写。"
        },
        {
          "title": "vllm-ascend 修复 Qwen4Exp 在 Ascend 启用 PCP 时的输入 Embedding 切分缺失",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.2,
          "published_at": "2026-12-24T10:55:29+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/26915",
          "one_liner": "自动补全 embed_tokens 前缀并统一填充长度，消除重复 TP 分片。"
        },
        {
          "title": "PEB：在持续运行的真实生产系统中评测 Infra/SRE Agent 发布与事故拦截能力",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.2,
          "published_at": "2026-12-24T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.37838",
          "one_liner": "41 项动态生产 SRE 任务经 Git 流水线考核变更与事故伤害分。"
        },
        {
          "title": "TensorRT-LLM 统一 MPI 进程池工厂并隔离每卡 FlashInfer 工作区",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.1,
          "published_at": "2026-12-24T02:40:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23754",
          "one_liner": "隔离每卡 FlashInfer 编译缓存，但移除多卡编译守卫需回归。"
        },
        {
          "title": "prime-rl 修复 MXFP8 线性层反向传播未按需裁剪梯度引发的崩溃与冗余算力",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.1,
          "published_at": "2026-12-24T17:37:46+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev30",
          "one_liner": "按 autograd 门控 dgrad/wgrad，修复 MXFP8+LoRA 变长 SFT 必崩。"
        },
        {
          "title": "Reason-Judge-Act (RJA)：训练期插入风险判断槽位，显著缓解推理模型安全过度拒绝",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.1,
          "published_at": "2026-12-24T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.38635",
          "one_liner": "训练期对称奖励判断槽位，零推理开销缓解蒸馏模型过度拒答。"
        },
        {
          "title": "FlashInfer 优化 FP8 cuBLASLt 热路径主机调度，单次提交耗时降 12.8%",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-22T20:11:47+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10970",
          "one_liner": "消除 FP8 热缓存重复桶查询，单次主机提交从 37.36µs 降至 32.56µs。"
        },
        {
          "title": "预算受限 Agentic Verification 审计：批处理胜过粗筛，混合架构前缀缓存存在重算陷阱",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.0,
          "published_at": "2026-12-24T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.37895",
          "one_liner": "批处理核验优于句级粗筛，Qwen3.5-4B 混合架构触发前缀重算。"
        },
        {
          "title": "llama.cpp 为 ARM NEON i8mm Q4_K 量化路径启用 FMA，对齐 SVE 并小幅提速",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.9,
          "published_at": "2026-12-24T20:35:20+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13704",
          "one_liner": "显式 FMA 消除 GCC/Clang 误差漂移，Graviton Prefill 提速 0.2–2.8%。"
        },
        {
          "title": "prime-rl 将多模态 SFT 图像处理统一迁回主训练框架并对齐 vLLM 推理",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.9,
          "published_at": "2026-12-24T22:18:55+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev34",
          "one_liner": "统一 EXIF 与透明通道对齐 vLLM，含移除 DefaultRenderer 破坏性变更。"
        },
        {
          "title": "LarsAI：单台 128 GB 工作站完成 Qwen4-35B-A3B 多语言 MoE 去偏与 SVD 正交合并",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.8,
          "published_at": "2026-12-24T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.39059",
          "one_liner": "单机 128 GB 完成 MoE 去偏与 KnOTS SVD 合并，工具调用保 100%。"
        },
        {
          "title": "See2Work：真实视觉工作区多模态工作 Agent 端到端交付基准",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.7,
          "published_at": "2026-12-22T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.39200",
          "one_liner": "120 项多模态工作区任务全项交付率仅 2.5%–11.7%，双 Agent 验产物。"
        },
        {
          "title": "prime-rl 修复多模态 SFT 样本打包时 DataLoader 工作进程随机段错误",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.6,
          "published_at": "2026-12-24T20:09:54+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev32",
          "one_liner": "图像 Tensor 返回独立副本消除多进程共享内存竞态段错误。"
        },
        {
          "title": "llama.cpp SYCL 后端为 Intel Xe2 新增 FlashAttention Decode F16/Q8_0 KV 路径",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.5,
          "published_at": "2026-12-25T00:54:35+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13708",
          "one_liner": "补齐 Intel Xe2 DPAS 上 F16 与重排 Q8_0 KV Decode 算子，暂缺实测。"
        },
        {
          "title": "FormaMem：检验视觉 Token 压缩文本长记忆的质量-推理成本真实权衡",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.4,
          "published_at": "2026-12-24T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.38334",
          "one_liner": "视觉压缩虽可省 53.5% 输入 Token，但跨 VLM 不普适且未必降延迟。"
        },
        {
          "title": "llama.cpp 新增 tool_choice 提示注入机制，修复端侧小模型强制工具调用死循环",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.3,
          "published_at": "2026-12-22T15:32:58+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/33394",
          "one_liner": "不改 Grammar 追加限制提示，解决小模型强制工具调用复读死循环。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 113,
        "deep_read_prefetched": 14,
        "fetch_error_count": 7,
        "counts_by_l2": {
          "A1": 6,
          "A2": 13,
          "A3": 18,
          "B1": 23,
          "B2": 5,
          "C1": 20,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 29,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-24",
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "top3_takeaways": [
        "GPT-Ada 造芯｜从零设计 64 位乱序 RISC-V 核，90% 方案超基准且能启 Linux。",
        "GLM-5.4 首发｜vLLM 落地 754B Looped MoE，GB300 达 465 tok/s。",
        "Nested-MoE 开源｜DeepSeek-V4.1-Flash 省 134.5 GiB，仍保 98.4% 精度。"
      ],
      "main_event_ids": [
        "evt-20261224-c1-f2b190aa",
        "evt-20261224-a1-910cc4db",
        "evt-20261224-c2-a1aca48a",
        "evt-20261224-c2-bea1c647",
        "evt-20261224-b1-edafdaca",
        "evt-20261224-a1-4a540ae3",
        "evt-20261224-c2-a6472775",
        "evt-20261224-b1-8731dfcf",
        "evt-20261224-a2-69b1dc0c",
        "evt-20261224-c2-5529d56c",
        "evt-20261224-c2-085e7206",
        "evt-20261217-a2-0b172b27"
      ],
      "p2_items": [
        {
          "title": "Megatron-LM 引入 MoE 输入与 Attention 残差梯度扇入融合优化",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.6,
          "published_at": "2026-12-22T03:25:47+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/9522",
          "one_liner": "反向梯度直入共享缓冲融合，每层省 1–2 次加法内核，默认关闭。"
        },
        {
          "title": "verl 支持在昇腾 950DT 集群上基于 FSDP-Turbo 训练 Qwen4-35B-A3B GRPO",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.5,
          "published_at": "2026-12-23T13:46:53+00:00",
          "url": "https://github.com/verl-project/verl/pull/9338",
          "one_liner": "单机 8×950DT 跑通 Qwen4-35B-A3B GRPO，Host 冻结 PLE 表。"
        },
        {
          "title": "Count the Books, Not the Words：NVIDIA 证实 3D 流体 PDE 代理模型违背 Chinchilla 缩放定律",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.5,
          "published_at": "2026-12-21T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.25545",
          "one_liner": "NVIDIA 实证 3D 流体 PDE 违背 Chinchilla，应优先扩充仿真算例。"
        },
        {
          "title": "SGLang 为 GLM KDA 引入交错 CP 通信计算重叠（融合 AllGather-Matmul）",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.4,
          "published_at": "2026-12-23T23:59:20+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/46842",
          "one_liner": "对称内存融合 AllGather-Matmul，掩盖长文本 CP 延迟。"
        },
        {
          "title": "GroupIndex：离线训练跨 Query 代理索引器加速 DeepSeek Sparse Attention 长文本 Prefill",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.4,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.37542",
          "one_liner": "无主干离线训练代理索引器共享扫描，但摘要缺端到端加速比数字。"
        },
        {
          "title": "WorkX：阿里高德开源端云协同桌面 Agent 框架，动态路由与状态缓存降 38% 云端成本",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.3,
          "published_at": "2026-12-21T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.36899",
          "one_liner": "开源端云协同桌面 Agent，降 38% API 费用但综合分掉 9.09。"
        },
        {
          "title": "Megatron-LM 为 11 个主流模型家族新增 41 套原生 LoRA 配方",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.3,
          "published_at": "2026-12-22T04:14:03+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10815",
          "one_liner": "覆盖 11 个模型家族的原生 LoRA 配方，百步 Loss 与 Bridge 比特对齐。"
        },
        {
          "title": "MiniSkydive：免训练快慢双系统全双工实时桌面操控 Agent，步数较慢思考 CUA 少 18.4%",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.2,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35593",
          "one_liner": "快慢双系统共享上下文实时操控桌面，OSWorld 步数减 18.4%。"
        },
        {
          "title": "TensorRT-LLM 从 TriAttention 抽离通用 KV Cache Token Eviction 框架",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.2,
          "published_at": "2026-12-23T12:01:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24365",
          "one_liner": "解耦驱逐策略与 KV Compaction，B200 过 645 项回归零跳过。"
        },
        {
          "title": "SGLang 为 Intel DMR CPU 新增原生 W8A8 FP8 GEMM 与线性层推理路径",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.1,
          "published_at": "2026-12-23T06:55:09+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/55170",
          "one_liner": "Intel DMR 新增 AMX-FP8 线性层，FP8 MoE 与 MLA 尚未合入。"
        },
        {
          "title": "Qwen3-1.7B 的 Apple Core AI 静态 W8 iOS 部署与同机对比评测（已开源复现链）",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.1,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35585",
          "one_liner": "开源 iOS 静态 W8 部署链，量化了与 Dynamic-INT4 的端侧取舍。"
        },
        {
          "title": "Megatron-LM cuDNN DSA 支持 FP32 索引头输出权重",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.0,
          "published_at": "2026-12-23T05:01:04+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/7817",
          "one_liner": "放开 cuDNN DSA 前向 FP32 索引打分，反向显式用 BF16 近似。"
        },
        {
          "title": "LoopConf：隐式循环深度比显式 CoT 更利 LLM 置信度校准与拒答路由",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.0,
          "published_at": "2026-12-21T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.36998",
          "one_liner": "开源实验表明增加隐式循环深度校准 ECE 优于拉长显式 CoT。"
        },
        {
          "title": "Megatron-LM Bridge 离线 Checkpoint 转换支持保留 ModelOpt 量化/剪枝状态",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.9,
          "published_at": "2026-12-23T10:45:26+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10498",
          "one_liner": "持久化量化剪枝恢复标记，修复离线转换报错并显式拦截 VPP。"
        },
        {
          "title": "CSForge：通过迭代攻击-修复自动构建可验证 CS 科研 Agent 沙箱环境",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.8,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35575",
          "one_liner": "攻击-修复循环防作弊，80% 论文自动产出通过人工复核的环境。"
        },
        {
          "title": "llama.cpp 后端内核更新（b13672–b13679）：裁剪 CUDA FA 编译变体并修复多端故障",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.7,
          "published_at": "2026-12-23T23:35:00+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13679",
          "one_liner": "裁剪 48 个 CUDA FA 变体，修复 WebGPU 与旧安卓故障。"
        },
        {
          "title": "无 LLM 实体图多跳检索消融：标题锚定与 PPR 有效，统计共现边无效",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.7,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.36692",
          "one_liner": "消融证实标题锚定 +4.27 而共现边 -0.16，可砍无效构图开销。"
        },
        {
          "title": "LegitOnEdge：面向边缘设备的 Agentic LLM 可靠性基准（绑定软硬件测尾延迟与稳定性）",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.6,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35587",
          "one_liner": "绑定 Jetson 与 DGX Spark 测边缘尾延迟，缺代码仓与量化表。"
        },
        {
          "title": "Doc-to-LoRA 权重空间实证：超网络编译文档仅存措辞键值记忆，收益约为入 Prompt 的一半",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.4,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35664",
          "one_liner": "实证超网络编入 LoRA 仅存表面措辞记忆，多文档求和严重退化。"
        },
        {
          "title": "OpenHands v1.59.0：支持浏览器消息排队并修复纯 HTTP 后端 502 故障",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 6.3,
          "published_at": "2026-12-23T20:26:43+00:00",
          "url": "https://github.com/OpenHands/OpenHands/releases/tag/v1.59.0",
          "one_liner": "新增浏览器对话排队，修复纯 HTTP 后端 Socket 复用 502 故障。"
        },
        {
          "title": "PrimeIntellect prime-rl v0.13.1 dev 系列：Qwen4 H200 算子优化与容器/Checkpoint 容错修复",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.3,
          "published_at": "2026-12-23T21:52:39+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev23",
          "one_liner": "Qwen4 H200 启用 CuteDSL 并修 SIGTERM 落盘竞态与指标失真。"
        },
        {
          "title": "AlienLab：耶鲁开源反事实科学定律 3D 基准，GPT-6.3-Astra 80.2% 碾压最佳开源 14.7%",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.2,
          "published_at": "2026-12-21T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.37602",
          "one_liner": "开源 116 个 3D 反事实实验室，GPT-6.3 80.2% 远超开源 14.7%。"
        },
        {
          "title": "CliniAtlas Agentic Harness 三臂消融：轻量规则护栏拿 +12.7 pp，重型检索流水线仅再补 +3.0 pp",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.0,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35713",
          "one_liner": "医疗三臂消融显示轻规则护栏拿 +12.7 pp，重流水线仅补 +3.0 pp。"
        },
        {
          "title": "LangGraph 1.3.6 与 Checkpoint 4.4.2：Transcript 通道支持条目级检索文本",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 5.8,
          "published_at": "2026-12-22T18:40:04+00:00",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.2",
          "one_liner": "Transcript 通道支持条目级自定义检索文本，常规补丁维护。"
        },
        {
          "title": "30B Qwen 系谱检索微调可解释性实证：神经元保持单义，10 个 SAE 特征恢复 90% 引导增益",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 5.8,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.36120",
          "one_liner": "证实检索微调后神经元仍单义，10 个 SAE 特征恢复 90% 引导增益。"
        },
        {
          "title": "Qwen3-8B 与 Llama-3.1-8B 跨语言安全拒答失效剖析：印地语内部拒答信号仅英语 1/3",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 5.5,
          "published_at": "2026-12-23T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35721",
          "one_liner": "对比英印地语有害请求，两模型印地语内部拒答信号仅英语 1/3。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 111,
        "deep_read_prefetched": 15,
        "fetch_error_count": 7,
        "counts_by_l2": {
          "A1": 3,
          "A2": 10,
          "A3": 17,
          "B1": 27,
          "B2": 5,
          "C1": 21,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 26,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-23",
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "top3_takeaways": [
        "SGLang 1.0 发布｜Rust 路由重构并强化鉴权，GB300 PD 分离吞吐最高增 59%。",
        "TorchTitan v0.5｜对齐 PyTorch 2.16，新增 DeepSeek V4 与异步激活卸载。",
        "NVL72 通信修复｜Megatron-LM 改用 VMM 内存，修复跨节点 NVLink 退化 RDMA。"
      ],
      "main_event_ids": [
        "evt-20261223-a1-45c2e1e3",
        "evt-20261223-b1-24e4793f",
        "evt-20261223-b1-48e1eb9a",
        "evt-20261223-c2-73619d4f",
        "evt-20261223-a2-ec03cbc0",
        "evt-20261223-b1-7cc4cb16",
        "evt-20261223-a2-1d66dbaa",
        "evt-20261223-c1-35021b38",
        "evt-20261223-c2-5907256c",
        "evt-20261217-b2-581b6680",
        "evt-20261223-c2-f1c5a6bd",
        "evt-20261223-c1-c76bb94f"
      ],
      "p2_items": [
        {
          "title": "DeepSpeed v0.20.4 发布：新增 TorchAO HiFloat8 与 AutoEP，修复 segKI 图重放与 Triton 溢出缺陷",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 8.0,
          "published_at": "2026-12-22T18:48:18+00:00",
          "url": "https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4",
          "one_liner": "新增 HiFloat8 与 AutoEP，修复 CUDA Graph 权重陈旧及 Triton 溢出。"
        },
        {
          "title": "StarInfer：面向 NVL72/Helios 机架级 Scale-up 域的跨副本内存池化推理系统",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 8.0,
          "published_at": "2026-12-21T17:11:53+00:00",
          "url": "https://arxiv.org/abs/2612.35240",
          "one_liner": "在 GB200/GB300 NVL72 实现跨副本 KV 与权重池化及截止时间分块调度。"
        },
        {
          "title": "FlashInfer 优化 B300（SM103）CuTe DSL mm_fp4 算子，消除 epilogue 冗余精度往返",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 8.0,
          "published_at": "2026-12-22T19:08:42+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/4866",
          "one_liner": "移除 SM103 mm_fp4 epilogue 冗余 FP32/BF16 往返，解决全形状跑输 SM100。"
        },
        {
          "title": "PallasBench：对标 4.2 万行手写生产 TPU 算子的 Agent 算子优化基准",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.9,
          "published_at": "2026-12-22T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.31396",
          "one_liner": "以 4.2 万行手写 TPU Pallas 算子为基准，暴露现有算子 Agent 复杂注意力短板。"
        },
        {
          "title": "权重空间安全脆弱性：510B 级模型可在线自手术抹除对齐，5% 权重锁定阻断 96.4% 攻击",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.9,
          "published_at": "2026-12-21T18:49:51+00:00",
          "url": "https://arxiv.org/abs/2612.35476",
          "one_liner": "510B 模型可免梯度自手术抹除对齐，仅锁 5% 权重即可阻断 96.4% 攻击。"
        },
        {
          "title": "TensorRT-LLM 合入零 GIL C++20 gRPC 核心，实现外部代理单跳直连 Rank-0 Worker",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.9,
          "published_at": "2026-12-22T16:19:40+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24420",
          "one_liner": "引入零 GIL C++20 原生 gRPC 服务端直连 Rank-0，去除中间 ZMQ 转发层。"
        },
        {
          "title": "Microsoft 定位流式 GUI Agent「点击过去」根因并提出零训练 Decoupled Grounding",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.8,
          "published_at": "2026-12-20T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.33907",
          "one_liner": "定位 Prefill 视觉 KV 污染根因，零训练两步定位将 8B 准确率由 9% 提至 81%。"
        },
        {
          "title": "StrideKV：跨 Batch 固定步长周期复用检索 KV Cache，根治大并发 Decode 同步崩塌",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.8,
          "published_at": "2026-12-20T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35527",
          "one_liner": "大 Batch 下跨步统一复用驻留 KV 工作集，隔步检索保留 99.4% Top-1 一致率。"
        },
        {
          "title": "OpenAI Codex v0.180.0 支持长时 MCP 任务追踪并默认启用自动审批审查",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 7.8,
          "published_at": "2026-12-23T01:49:09+00:00",
          "url": "https://github.com/openai/codex/releases/tag/rust-v0.180.0",
          "one_liner": "支持长耗时 MCP 进度追踪与回合前压缩预计算，默认开启自动审批审查。"
        },
        {
          "title": "SGLang 合入 DeepSeek-V4.1 Colocate 混合并行：Prefill CP 配 Decode DP",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.8,
          "published_at": "2026-12-22T06:32:23+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/45729",
          "one_liner": "仅改前向无痛实现 Prefill CP + Decode DP，已在 4x H20-3e 通过 64K 验证。"
        },
        {
          "title": "OpenAI 披露 Control Room 安全门禁机制与万级 Agent 协作停机六周复盘",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.7,
          "published_at": "2026-12-22T12:00:00+00:00",
          "url": "https://openai.com/index/openai-safety-cases-update",
          "one_liner": "披露 Control Room 强制安全门禁及万级多 Agent 协作曾暂停六周限流复盘。"
        },
        {
          "title": "Megatron-LM 重构混合模型层级接口，自定义 HybridStack 层迎 Breaking Change",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.7,
          "published_at": "2026-12-22T23:49:19+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/8265",
          "one_liner": "启动混合模型五步重构首期，统一层调用接口与冻结上下文，涉及 Breaking Change。"
        },
        {
          "title": "vLLM 针对 Amazon Ergo 上线 ReLU² 激活稀疏内核，Hopper/Blackwell Decode 最高提速 16%",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.7,
          "published_at": "2026-12-22T00:00:00+00:00",
          "url": "https://vllm.ai/blog/2026-12-22-ergo-activation-sparsity",
          "one_liner": "利用 ReLU² 稀疏跳过零激活专家权重读取，Hopper/Blackwell Decode 提速 16%。"
        },
        {
          "title": "Megatron-LM 修复 TE 线性层篡改共享配置导致后续层全局关闭 TP 通信重叠缺陷",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.6,
          "published_at": "2026-12-23T01:21:23+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/9656",
          "one_liner": "改为按层无副作用判定通信重叠，消除单层异常连带关闭后续层 TP 重叠的隐患。"
        },
        {
          "title": "前沿推理效率演进评测：OpenAI 与 Anthropic 解题 Token 消耗分别降 8.5 倍与 4.8 倍",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.6,
          "published_at": "2026-12-21T20:42:11+00:00",
          "url": "https://arxiv.org/abs/2612.35831",
          "one_liner": "跨代评测 15 款推理模型：扩参数减少无效搜索，后训练主要压缩表述长度。"
        },
        {
          "title": "llama.cpp Vulkan 后端新增 FP8 KV Cache FlashAttention 与原生 FP8 矩阵加速",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.6,
          "published_at": "2026-12-22T20:04:42+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13636",
          "one_liner": "Vulkan 补齐 FP8 KV Cache FlashAttention 与原生 FP8 加速，改善 AMD/Intel 效率。"
        },
        {
          "title": "TensorRT-LLM 落地 Mistral-Large-4 在 SM107（VR200）上的 DEP/TEP/TP 性能基线",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.5,
          "published_at": "2026-12-22T02:40:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23378",
          "one_liner": "在 Vera Rubin VR200 打通 1T MoE NVFP4 多维并行、1M 上下文及原生直方图 Top-K。"
        },
        {
          "title": "prime-rl 推出 FSDP 与 Mega MoE/LLEP 的 MXFP8/NVFP4 量化 All-Gather 路径",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.5,
          "published_at": "2026-12-22T21:45:42+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev15",
          "one_liner": "通信前预转换双向量化权重操作数，消除 FSDP/MoE 前反向重复 Cast 开销。"
        },
        {
          "title": "OmegaLoop：百度提出可扩展深度循环 Transformer 与浅层自验证投机解码",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.5,
          "published_at": "2026-12-20T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35519",
          "one_liner": "结合跨循环残差、随机循环深度训练与浅层早期验证投机解码，缓解深循环延迟。"
        },
        {
          "title": "开源推理模型激活探针级联监控遭三类绕过攻击，常规探针召回率跌至 0%–14%",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.5,
          "published_at": "2026-12-22T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.32344",
          "one_liner": "预填充跳过思考、800 token 良性包裹与代理迁移可几乎击穿常规激活探针防线。"
        },
        {
          "title": "llama.cpp 优化 HIP 后端 FP4/FP8 反量化：RDNA F8_E4M3 最高提速 93%、CDNA 消除回退",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.4,
          "published_at": "2026-12-22T22:36:01+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13639",
          "one_liner": "RDNA 无分支位构造解码最高提速 93%，CDNA 改用 v_ldexp_f32 消除占用率回退。"
        },
        {
          "title": "8× A100 40GB 部署 122B MoE 实战基准：TP + 大 Chunked Prefill 提速约 15 倍且零掉点",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.4,
          "published_at": "2026-12-22T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.31723",
          "one_liner": "存量 8× A100 跑 122B MoE 实测：调大 Prefill Chunk 提速约 15x 且 128K RULER 零掉点。"
        },
        {
          "title": "SGLang 合入 Ascend A3 昇腾适配：支持 MiniMax-H3-Image 原生 BF16 并解除 VAE 并行解码限制",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.4,
          "published_at": "2026-12-22T15:19:29+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/53105",
          "one_liner": "修复 NPU 硬编码 CUDA 崩溃并解除多卡 VAE 分块解码门控，消除百块串行瓶颈。"
        },
        {
          "title": "FlashInfer 为 SM120 开放 CuTe DSL 低 M 维度 mm_bf16 算子，修复 SMEM 上限编译失败",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.3,
          "published_at": "2026-12-22T20:10:18+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10742",
          "one_liner": "按 SM120 真实 99 KB SMEM 上限估算，解锁 Decode 阶段低 M Split-K mm_bf16 算子。"
        },
        {
          "title": "PyTorch Inductor 修复 flex_attention 模板丢失 maxnreg 导致 Decode 慢 2–4 倍问题",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.3,
          "published_at": "2026-12-23T01:32:53+00:00",
          "url": "https://github.com/pytorch/pytorch/releases/tag/trunk%2F42dbdcbac787363ffbd46d916cb45d89c7ab5843",
          "one_liner": "补齐 flex_attention 的 maxnreg 透传白名单，避免 Decode 核寄存器受限慢 2–4 倍。"
        },
        {
          "title": "Ichnia：基于 Qwen3.6-35B-A3B 的可溯源状态深度研究 Agent，领跑 40B 以下六项基准",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.3,
          "published_at": "2026-12-20T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.34550",
          "one_liner": "开源 35B-A3B 深度研究 Agent，跨压缩维护可溯源状态，BrowseComp 达 88.1%。"
        },
        {
          "title": "TensorRT-LLM 默认开启 GB300 上 Qwen4-35B-A3B FP8/NVFP4 全链路优化",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.2,
          "published_at": "2026-12-22T11:03:39+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23918",
          "one_liner": "在 GB300 默认开启 Qwen4-35B-A3B 全链路优化并完成 3,600 秒长稳压测。"
        },
        {
          "title": "vLLM-Ascend 合入 XPress 投机采样，配套 Ascend Triton 融合算子",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.2,
          "published_at": "2026-12-22T06:02:12+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/22520",
          "one_liner": "支持 XPress 与 DFlash 草稿架构，配套 Ascend Triton 算子且兼容 Decode 图模式。"
        },
        {
          "title": "Datum：仿真状态合成 CoT+动作破解冷启动，4B 模型以 1/880 算力打平 PEAR-27B",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.2,
          "published_at": "2026-12-20T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35146",
          "one_liner": "仿真特权状态合成容错 CoT+动作轨迹，4B 模型 1/880 算力打平 27B 并可迁移真机。"
        },
        {
          "title": "FlashInfer 增强 Autotuner：上下文级候选上限、活跃 Runner 预算切分与 cuDNN 启发式排序",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.1,
          "published_at": "2026-12-22T20:19:07+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10902",
          "one_liner": "新增上下文级穷举、两阶段活跃 runner 预算均分与 cuDNN 启发式声明式覆盖。"
        },
        {
          "title": "Megatron-LM 放行动态推理 Shortcut MoE 通信重叠与 MTP 投机解码并发",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.1,
          "published_at": "2026-12-22T18:29:04+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10310",
          "one_liner": "解除动态推理中 Shortcut MoE 通信重叠与 MTP 投机解码互斥限制，完善流同步。"
        },
        {
          "title": "PortBench：H100 实测戳破 GPU 代码生成假象，96.5% 正确率下仅 38.4% 达十倍加速",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.1,
          "published_at": "2026-12-22T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.31395",
          "one_liner": "258 项 H100 移植实测：无 Profiler 反馈时超六成正确 GPU 内核未达十倍加速。"
        },
        {
          "title": "GMOPD：门控元学习多教师 On-Policy 蒸馏框架，可扩展至 20 个异构专家教师",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.1,
          "published_at": "2026-12-22T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.32062",
          "one_liner": "结合 KL 正则元目标与自适应 LoRA 秩门控，隔离多教师 OPD 跨领域互扰退化。"
        },
        {
          "title": "MCP Python SDK v1.30.1 加固服务端异常隔离与 OAuth 令牌签发方绑定",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 7.0,
          "published_at": "2026-12-21T13:21:10+00:00",
          "url": "https://github.com/modelcontextprotocol/python-sdk/releases/tag/v1.30.1",
          "one_liner": "1.x 维护版安全补丁：屏蔽服务端堆栈外泄、绑定 OAuth 签发方并设参数校验上限。"
        },
        {
          "title": "SAND：证实权重编辑难替代深度思考，提出免训练双草稿分歧路由省 41% Token",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.0,
          "published_at": "2026-12-20T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35187",
          "one_liner": "以常规与轻推双非思考草稿分歧按需拉起长思考，免训练最高节省 41% Token。"
        },
        {
          "title": "TensorRT-LLM 新增 Rank-0 POSIX 共享内存环形中继（默认关闭），卸载后处理 GIL 阻塞",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.9,
          "published_at": "2026-12-22T15:45:39+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23497",
          "one_liner": "新增可选 POSIX 共享内存环形中继子进程，移出多后处理 Worker 的 Python GIL 竞争。"
        },
        {
          "title": "Tools Inside-Out：推理过滤回放加难负样本拒答，3B 模型 BFCL 单轮涨 12.4 分",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.9,
          "published_at": "2026-12-21T19:22:22+00:00",
          "url": "https://arxiv.org/abs/2612.35696",
          "one_liner": "两阶段推理过滤回放加难负样本拒答，3B 模型 BFCL 单轮准确率由 62.6% 升至 75%。"
        },
        {
          "title": "Kerl：核均值嵌入与随机傅里叶特征扩展深层目标条件 RL 深度",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.8,
          "published_at": "2026-12-22T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.31531",
          "one_liner": "用随机傅里叶特征逼近目标占据核均值嵌入，JaxGCRL 难题深层收益最高达 100x。"
        },
        {
          "title": "FlashInfer 规范化 MoE EP NVLink 单边哨兵协议并暴露自动切换阈值参数",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.8,
          "published_at": "2026-12-21T05:05:34+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/8771",
          "one_liner": "暴露 auto_protocol_token_threshold 阈值并统一工作区 API，旧别名兼容至 v0.9.0。"
        },
        {
          "title": "医疗问答推理流式 Token 预算门控：省 80.2% Token，但高惩罚场景受制于判别上限",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.7,
          "published_at": "2026-12-22T05:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.31769",
          "one_liner": "按 <think> 长度流式早停拒答省 80.2% Token，但高惩罚医疗专科受限 AUROC 上限。"
        },
        {
          "title": "AsyncRUA：投机预测与草稿复用投机解码，消除 VLM 机器人控制同步等待",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.6,
          "published_at": "2026-12-20T19:00:00+00:00",
          "url": "https://arxiv.org/abs/2612.35234",
          "one_liner": "执行期间异步预判动作并复用为 Speculative Decoding 草稿，压缩具身闭环等待。"
        },
        {
          "title": "PyTorch torch.compile 追踪与调用栈 CPU 开销联合优化（Llama 编译指令数降 6.9%）",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.6,
          "published_at": "2026-12-23T02:26:40+00:00",
          "url": "https://github.com/pytorch/pytorch/releases/tag/trunk%2F78029a51647fabe7c6520b3afb760dc0fc0f9497",
          "one_liner": "瘦身 Dynamo 追踪、FakeTensor 创建与静态包装器，16 层 Llama 编译指令降 6.9%。"
        },
        {
          "title": "llama.cpp Vulkan 后端两项算子微调：极小 K 矩阵乘专路与 MoE 动态密度门控",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.5,
          "published_at": "2026-12-22T20:57:51+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13637",
          "one_liner": "新增极小 K 编译期特化路径及 MoE 激活密度动态门控，优化视觉窄投影与短序列。"
        },
        {
          "title": "Megatron-LM 重构 MFSDP v2 布局读取路径以解耦 DTensor 依赖",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.4,
          "published_at": "2026-12-23T02:07:29+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10602",
          "one_liner": "改为读取参数组元数据并合并同策略范数计算，为 MFSDP v2 去除 DTensor 铺路。"
        },
        {
          "title": "TensorRT-LLM 合入 SM120 Qwen3.5/3.6 27B FP8 TP4 实验路径，评审警示 TP1 回归与挂死风险",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.3,
          "published_at": "2026-12-22T03:23:39+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23992",
          "one_liner": "默认关闭的 SM120 TP4 实验实现波及既有 TP1 路径且含挂死隐患，主干用户需加测。"
        },
        {
          "title": "LangGraph v1.3.6 与 Checkpoint v4.4.2 增强会话记录检索并修复通道切换丢历史",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 6.0,
          "published_at": "2026-12-22T18:54:43+00:00",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/1.3.6",
          "one_liner": "支持会话记录通道逐条自定义检索文本，并修复线程切换通道类型时历史清空缺陷。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 135,
        "deep_read_prefetched": 15,
        "fetch_error_count": 1,
        "counts_by_l2": {
          "A1": 10,
          "A2": 14,
          "A3": 17,
          "B1": 28,
          "B2": 10,
          "C1": 28,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 46,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-22",
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "top3_takeaways": [
        "端侧模型开源｜Muse 1.5含1M KV仅21.8GiB，GB200达838.9 tok/s",
        "异步RL全栈｜INTELLECT-4开源284B模型与456卡PD分离/FSDP2训练栈",
        "默认模型切换｜Claude Code切至Opus/Sonnet 5.6，须查ZDR与Effort"
      ],
      "main_event_ids": [
        "evt-20261222-c1-6a1d8a7b",
        "evt-20261222-c1-1a8f60e2",
        "evt-20261211-a3-269b1338",
        "evt-20261222-b1-e5e32f97",
        "evt-20261211-a1-b398ccbe",
        "evt-20261222-c1-f9f8cff4",
        "evt-20261222-b2-1bf9f539",
        "evt-20261222-a2-63290322",
        "evt-20261222-b2-0b763d91",
        "evt-20261222-b2-77f749df",
        "evt-20261222-c1-d9f241f4",
        "evt-20261221-a2-9a3a5967"
      ],
      "p2_items": [
        {
          "title": "Anthropic 扩大 AI 研发安全护栏：将在下代 Opus 阻断预训练/架构/优化器研发",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 8.0,
          "published_at": "2026-12-18T18:00:00+00:00",
          "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research",
          "one_liner": "下代Opus可见阻断预训练/架构/优化器研发，API需opt-in或回退旧版。"
        },
        {
          "title": "FlashInfer 修复 mm_fp4 对错误 Block-Scale 内存布局静默算错或触发 CUDA 非法指令缺陷",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 8.0,
          "published_at": "2026-12-21T21:51:52+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/8083",
          "one_liner": "统一拦截cuDNN/CUTLASS等后端非法scale布局，防静默算错及崩溃。"
        },
        {
          "title": "TensorRT-LLM Modeling V2 合入 Qwen3.8-Flash-Next NVFP4 全套并发与 SM103 MoE 优化",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.9,
          "published_at": "2026-12-21T18:54:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23664",
          "one_liner": "继共享运行时后补齐Modeling V2，支持SM103 DEP32与MTP-3。"
        },
        {
          "title": "[arXiv:2612.29939] Perry：协同 CPU、DMA 与 SM 消除 KV Cache 恢复停顿",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.9,
          "published_at": "2026-12-18T03:06:19+00:00",
          "url": "https://arxiv.org/abs/2612.29939",
          "one_liner": "CPU Offload聚合DMA传输并本地scatter，TTFT降15%-96%。"
        },
        {
          "title": "FlashInfer 为 SM90 FP8 Block-Scale GEMM 与量化算子启用 PDL，消除 CUDA Graph 启动间隙",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.8,
          "published_at": "2026-12-22T01:32:12+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/8135",
          "one_liner": "Hopper启用PDL重叠量化与GEMM，每步Decode省约70us空转。"
        },
        {
          "title": "TensorRT-LLM 为 Nemotron Shortcut 引入免 NCCL 的 DEP4 NVLink Lamport 集合通信算子",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.8,
          "published_at": "2026-12-21T05:17:07+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24012",
          "one_liner": "单机NVLink P2P融合NVFP4通信与RMSNorm，绕开多步NCCL开销。"
        },
        {
          "title": "MCP Python SDK 发布 v2.4.1 与 v1.30.1：强化抗 DoS 解析、OAuth 绑定与错误脱敏",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 7.8,
          "published_at": "2026-12-21T13:21:11+00:00",
          "url": "https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1",
          "one_liner": "继v2.4.0双线加固：防深层JSON DoS、OAuth绑定及错误脱敏。"
        },
        {
          "title": "SGLang 优化 MiniMax-M3 与 DeepSeek-V4.1 多模态预处理，解除 Tokenizer 事件循环阻塞",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.7,
          "published_at": "2026-12-21T23:53:41+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/55746",
          "one_liner": "预处理移出事件循环并槽位限流，B200 p90延迟降45%且防Host OOM。"
        },
        {
          "title": "OpenAI Agents Python SDK v0.29.0 新增 A2A Executor 与非流式 Runner 协作式取消",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 7.7,
          "published_at": "2026-12-21T21:16:51+00:00",
          "url": "https://github.com/openai/openai-agents-python/releases/tag/v0.29.0",
          "one_liner": "新增A2A Executor与非流式协作取消，加固跨运行工具隔离边界。"
        },
        {
          "title": "TensorRT-LLM 优化 KV Cache V2 Host 端热路径并引入 MPOL_PREFERRED 内存层级",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.6,
          "published_at": "2026-12-22T00:55:41+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23498",
          "one_liner": "比特级等价消除高频句柄查找与排他锁，引入NUMA内存分层策略。"
        },
        {
          "title": "FlashInfer 优化超长上下文 CUDA Graph 下的变长 Top-K Decode 性能并修复精度边界",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.6,
          "published_at": "2026-12-21T14:15:37+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/7104",
          "one_liner": "Graph内按真实行长动态分级选核，修复1M上下文变长Top-K慢1.31x。"
        },
        {
          "title": "FlashInfer 修复 SM107 与 SM100 MLA Decode 中 NVFP4 Scale 转换的数值溢出与 NaN 丢失",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.5,
          "published_at": "2026-12-21T07:10:35+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10895",
          "one_liner": "改用原生E4M3转换指令替代位运算近似，完整保留负数与NaN语义。"
        },
        {
          "title": "FlashInfer 优化 SM12x 架构 FP8 GEMM 后端路由，避免权重对齐填充使 bmm_fp8 提速最高 4.9 倍",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.5,
          "published_at": "2026-12-21T21:51:16+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10168",
          "one_liner": "SM12x非128对齐小批优先路由cuBLAS/cuDNN，避免Padding损耗。"
        },
        {
          "title": "Multi-Agent RL：纯合成图博弈训练开放权重 MoE 实现协作与零样本代码迁移",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 7.5,
          "published_at": "2026-12-21T16:00:00+00:00",
          "url": "https://huggingface.co/blog/tngtech/multi-agent-rl-teaching-llms-to-coordinate",
          "one_liner": "prime-rl+LoRA纯合成图博弈微调MoE，可零样本迁移降低代码合并冲突。"
        },
        {
          "title": "TensorRT-LLM 为 MiniMax-M3.1-Flash 新增 GB300 PD 分离 TP4/TP8 Decode 引擎核心",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.4,
          "published_at": "2026-12-21T06:49:39+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24085",
          "one_liner": "集成MSA稀疏注意力、NVFP4 Index-K Cache与7-step DSpark投机解码。"
        },
        {
          "title": "NVIDIA/Megatron-LM 重构 GTP 集合通信传输层，解耦张量放置与调度逻辑",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.4,
          "published_at": "2026-12-21T12:45:47+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10846",
          "one_liner": "抽离打包传输原语与调度钩子，为完整专家矩阵放置与Muon更新铺路。"
        },
        {
          "title": "AMD TraceLens 新增算子源码映射工具，MI355X 上实现 DeepSeek-V4-Pro 100% 内核溯源",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.3,
          "published_at": "2026-12-21T12:00:00+00:00",
          "url": "https://rocm.blogs.amd.com/software-tools-optimization/amd-rocm/README.html",
          "one_liner": "将HIP/CUDA混淆符号与Triton核映射回vLLM/SGLang可编辑源码行号。"
        },
        {
          "title": "TensorRT-LLM Modeling V2 接入 Amazon Ergo 模型：SM103 MXFP4 与 DSpark 投机解码",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.3,
          "published_at": "2026-12-21T08:11:43+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23357",
          "one_liner": "适配GB300/B300 SM103 MXFP4 MoE、FP8 KV Cache与DSpark草稿模型。"
        },
        {
          "title": "TensorRT-LLM 引入 EngineController 与受监管固定通道 ZMQ 引擎执行路径",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.2,
          "published_at": "2026-12-21T05:04:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24135",
          "one_liner": "重构多进程Worker按rank死亡探测与固定通道IPC，关闭超时调至500ms。"
        },
        {
          "title": "SGLang T-HEAD SAIL 后端新增 PLA 线性注意力快速路径（GDN / KDA）",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.1,
          "published_at": "2026-12-21T22:25:12+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/48371",
          "one_liner": "平头哥PPU后端默认启用PLA循环线性注意力快速路径并支持环境变量回退。"
        },
        {
          "title": "TensorRT-LLM PyTorch 执行器新增运行时前向热重载能力",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.0,
          "published_at": "2026-12-21T09:08:48+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23351",
          "one_liner": "opt-in开启多卡安全点栅栏热重载，限定loopback回环防外部暴露。"
        },
        {
          "title": "FlashInfer MoE EP Dispatch 支持随 Token 携带额外元数据载荷，适配 Multi-LoRA 等场景",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-21T07:23:23+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10229",
          "one_liner": "NVLink单边分发载荷组增至6，避免Multi-LoRA与EP产生二次同步。"
        },
        {
          "title": "llama.cpp 更新 OpenCL FlashAttention 磁盘缓存、MoE 量化内核与 Apple 端侧内存检测修复",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.7,
          "published_at": "2026-12-22T01:58:02+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13591",
          "one_liner": "新增OpenCL FA缓存与MoE dp4a内核，修复Apple内存页重复统计。"
        },
        {
          "title": "[arXiv:2612.30101] LLM-Codec：面向高吞吐 KV Cache 量化的能耗感知硬件 IP",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "score": 6.6,
          "published_at": "2026-12-18T05:58:53+00:00",
          "url": "https://arxiv.org/abs/2612.30101",
          "one_liner": "Hadamard旋转加异构残差量化硬件IP，H100评估降耗55%但未开源RTL。"
        },
        {
          "title": "TensorRT-LLM 移除 FlashInfer trtllm-gen FMHA 封装，全面切换原生 C++ 算子",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.5,
          "published_at": "2026-12-21T06:04:19+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/21984",
          "one_liner": "剥离Python侧FMHA封装，GQA Decode与Split-KV统一收敛至原生C++。"
        },
        {
          "title": "NVIDIA/Megatron-LM 新增 Inkling 2 Small 多模态 SFT 128×GB200 训练配方",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.5,
          "published_at": "2026-12-20T02:58:08+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10731",
          "one_liner": "128×GB200混合并行与HybridEP配方参考，无吞吐及MFU实测数据。"
        },
        {
          "title": "prime-rl v0.13.1.dev 修复 Mooncake KV Cache Offload 权限冲突与离线权重同步崩溃",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.3,
          "published_at": "2026-12-22T00:12:51+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev2",
          "one_liner": "v0.13.0运维补丁，迁移socket出/tmp并修离线权重同步拒收报错。"
        },
        {
          "title": "OpenHands v1.58.0 更新服务账号会话跟进与组织级 LLM Profile 隔离修复",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 6.2,
          "published_at": "2026-12-21T23:28:28+00:00",
          "url": "https://github.com/OpenHands/OpenHands/releases/tag/v1.58.0",
          "one_liner": "常规多租户前端版本，修复个人切换模型误改组织默认LLM Profile。"
        },
        {
          "title": "vLLM-Ascend 重构 MRV2 内存管理，为 Kimi K3 / K3.1 Pro 复用统一 KV Cache 分配器",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 6.0,
          "published_at": "2026-12-21T09:29:54+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/21903",
          "one_liner": "内部内存抽象重构，理顺K3.1与GLM DSA量化Indexer KV布局差异。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 85,
        "deep_read_prefetched": 0,
        "fetch_error_count": 23,
        "counts_by_l2": {
          "A1": 12,
          "A2": 19,
          "A3": 13,
          "B1": 28,
          "B2": 5,
          "C1": 5,
          "C2": 3
        },
        "main_count": 12,
        "p2_count": 29,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-21",
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "top3_takeaways": [
        "全双工音视频｜OpenAI GPT-Live-1.2 开放音视频 API，支持后台推理委派与抢话控制。",
        "RL 训推一致｜Megatron-LM 实现 DSA-GQA 批不变逐位一致，支持 CP=4 消除漂移。",
        "MLX 0.33｜新增 JIT 激活重计算与 Metal Int8 矩阵乘，下线 Python 3.10。"
      ],
      "main_event_ids": [
        "evt-20261221-c1-d110af04",
        "evt-20261221-b1-8ef8d818",
        "evt-20261221-a2-e3338d8e",
        "evt-20261221-a3-8228e24e",
        "evt-20261221-b1-e538ff71",
        "evt-20261221-a2-23286b0f",
        "evt-20261221-b2-ccad2bac",
        "evt-20261221-a2-9a3a5967",
        "evt-20261221-b2-167e6168",
        "evt-20261215-a1-5b9102bb",
        "evt-20261221-b2-7f9b19eb",
        "evt-20261221-a3-a16ee6e1"
      ],
      "p2_items": [
        {
          "title": "SGLang-Diffusion 文本编码器统一至 srt 后端，4x B200 提速 37%-47%",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.7,
          "published_at": "2026-12-19T18:04:15+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/53169",
          "one_liner": "4x B200 提速 37%-47%，顺带根治逐层卸载 3.5 倍内存暴涨。"
        },
        {
          "title": "TensorRT-LLM 新增 MiniMax-M3.1-Flash NVFP4 sm_103 PD 分离 Context 节点支持",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.7,
          "published_at": "2026-12-18T02:17:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24029",
          "one_liner": "GB300 落地 DP4+EP4 与 NVFP4 融合 Prefill 栈。"
        },
        {
          "title": "Megatron MFSDP v2 基于对称内存实现非均匀分片 Reduce-Scatter 优化",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.6,
          "published_at": "2026-12-18T17:53:42+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10230",
          "one_liner": "借 NVLS 组播或点对点直读加速非均匀归约，限单 NVLink 域内。"
        },
        {
          "title": "llama.cpp 为 Adreno 850 新增 Head 512 Int8 注意力打分，gemma-4 E4B Prefill 最高提速 39%",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.6,
          "published_at": "2026-12-20T21:51:45+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13558",
          "one_liner": "OpenCL Int8 瓦片提速 Prefill 15%-39%，精度无损。"
        },
        {
          "title": "Claude Code v2.1.353 发布：MCP Server Skills 正式 GA，新增 App 隐藏工具调用与沙箱策略诊断",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 7.6,
          "published_at": "2026-12-18T20:34:55+00:00",
          "url": "https://github.com/anthropics/claude-code/releases/tag/v2.1.353",
          "one_liner": "MCP Skills GA，新增隐藏工具调用并修复托管沙箱误拦截。"
        },
        {
          "title": "vllm-ascend 在昇腾 950DT 打通 Qwen3.8-Flash-Next 的 Mooncake PD 分离与 HiSparse 传输",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.5,
          "published_at": "2026-12-19T06:59:44+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23998",
          "one_liner": "打通 GDN 与稀疏 KV 的 Pull/Push 传输，限 BF16。"
        },
        {
          "title": "PyTorch 与 vLLM 联合 Hugging Face 推出基于 Xet 的去重容器镜像仓库 cr.hf.co",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.5,
          "published_at": "2026-12-18T18:57:04+00:00",
          "url": "https://pytorch.org/blog/pytorch-and-vllm-partner-with-hugging-face-on-xet-optimized-container-images/",
          "one_liner": "按内容分块去重 15GB nightly 镜像，大幅节省集群拉取带宽。"
        },
        {
          "title": "FlashInfer 为 CuTe-DSL mm_mxfp8 引入 Blackwell CLC 动态调度，缓解 SM 争抢导致的 1.7x 降速",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.5,
          "published_at": "2026-12-18T21:07:20+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10294",
          "one_liner": "大网格并发启用 CLC 动态领任务，消除静态持久化 1.7x 退化。"
        },
        {
          "title": "TensorRT-LLM 优化 DeepSeek-V4.1 Flash 在 sm_103 上的 MegaMoE 调度与单轮路由",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.4,
          "published_at": "2026-12-18T12:03:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23954",
          "one_liner": "短批次 Decode 单层延迟降 6.15%-7.36%，端到端收益待实测。"
        },
        {
          "title": "OpenAI 实证研究：AI 研发中 Agent 实验设计决策激增 16 倍，人类监督准确率仅 51%",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 7.4,
          "published_at": "2026-12-18T11:30:00+00:00",
          "url": "https://openai.com/index/human-oversight-of-ai-research",
          "one_liner": "15 万上下文实证暴露 Agent 科研决策可观测与底层监督盲区。"
        },
        {
          "title": "PyTorch 生产实践：多并发语音服务用 CUDA Graph 捕获扩散轨迹提速 21%",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.4,
          "published_at": "2026-12-18T21:55:35+00:00",
          "url": "https://pytorch.org/blog/capturing-a-diffusion-trajectory-in-a-cuda-graph-inside-a-running-speech-service/",
          "one_liner": "总结多线程服务捕获扩散轨迹三条隔离原则，中位延迟降 21%。"
        },
        {
          "title": "FlashInfer 将 Shared Expert 融合进 Blackwell Standard MoE EP 内核，突破 1024 Token 上限",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.3,
          "published_at": "2026-12-18T05:41:53+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10994",
          "one_liner": "单次内核融合 SwiGLU 共享专家，每卡扩至 16,384 token。"
        },
        {
          "title": "TensorRT-LLM 修复 DeepSeek-V4.1 CUDA Graph 捕获阻塞与长文本 Prefill 显存溢出",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.3,
          "published_at": "2026-12-18T11:06:41+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23935",
          "one_liner": "事件隔离侧流并限制稀疏索引显存上限，防止图阻塞与请求 OOM。"
        },
        {
          "title": "SGLang 新增混元 Hy4 视觉语言模型、FP8 量化及配套投机解码全栈支持",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.3,
          "published_at": "2026-12-20T18:27:56+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/51672",
          "one_liner": "全栈支持混元 Hy4 FP8、复合投机图与 Triton 算子。"
        },
        {
          "title": "FlashInfer 接入 cuDNN Frontend 批次不变 RMSNorm，支持 Blackwell 与 Rubin 的 CUDA Graph 复用",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.2,
          "published_at": "2026-12-18T09:53:00+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10982",
          "one_liner": "SM100/103/107 启用确定性 RMSNorm，变 batch 免重建图。"
        },
        {
          "title": "Megatron-LM 为 DSA-over-GQA 训练与评估打通 Tensor + Sequence 并行",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.2,
          "published_at": "2026-12-19T01:27:55+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10291",
          "one_liner": "覆盖三种后端补齐 TP+SP 并行，反向仅存切分张量降低显存峰值。"
        },
        {
          "title": "FlashInfer 新增 B200/B300 融合算子 gdp_conv_replay，支持 Gated DeltaProduct 免状态存储投机校验",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.2,
          "published_at": "2026-12-18T21:41:38+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10771",
          "one_liner": "借短历史重放替代逐 token SSM 状态落盘，免回滚状态复制。"
        },
        {
          "title": "vllm-ascend 修复启用 CPU Offload 时 RL 在线权重更新被忽略的缺陷",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 7.1,
          "published_at": "2026-12-19T07:11:28+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/22162",
          "one_liner": "修复 Offload 重载时 Engram 表静默忽略新权重缺陷。"
        },
        {
          "title": "TensorRT-LLM 统一循环状态校验契约并移除部分公开属性（Breaking Change）",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.1,
          "published_at": "2026-12-18T05:33:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/24118",
          "one_liner": "移除 4 个 KDA/GDN 公开属性并统一校验，属 Breaking。"
        },
        {
          "title": "TensorRT-LLM 新增 Run:ai Model Streamer 节点内分布式权重流式加载",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 7.1,
          "published_at": "2026-12-19T04:33:12+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/20781",
          "one_liner": "节点单次读取流式分发加速冷启动，无自动回退且标为高风险。"
        },
        {
          "title": "FlashInfer 同步更新 CuTe-DSL MegaMoE 内核集，新增自适应路由与专用通信 CTA 调度",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-18T22:24:16+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/11040",
          "one_liner": "跨三代架构同步 MegaMoE，引入专用通信 CTA 分裂调度降尾延迟。"
        },
        {
          "title": "Megatron MFSDP v2 新增基于 PyTorch DCP CheckpointableTensor 的分片坐标协议",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 7.0,
          "published_at": "2026-12-19T01:28:12+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10603",
          "one_liner": "对接 PyTorch DCP 支持 SwiGLU 融合权重零拷贝视图切分落盘。"
        },
        {
          "title": "FlashInfer 优化 Rubin MoE EP Prefill Combine 阶段，NVFP4 与 BF16 延迟分别降低 5% 与 10.7%",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 7.0,
          "published_at": "2026-12-18T17:59:45+00:00",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10761",
          "one_liner": "Rubin EP4 实测 NVFP4/BF16 合并延迟降 5%/10.7%。"
        },
        {
          "title": "vllm-ascend 统一 Qwen3.8-Flash-Next 的 HiSparse Decode 调度与 A3/A5 索引路径",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 6.9,
          "published_at": "2026-12-19T11:33:18+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23997",
          "one_liner": "统一 Eager/图模式与 A3/A5 索引路径，清除实验旁路且延迟持平。"
        },
        {
          "title": "llama.cpp OpenCL 后端融合残差加法与 RMSNorm*W，Adreno 840 Decode 实测提速 8%–10%",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.9,
          "published_at": "2026-12-20T20:37:26+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13554",
          "one_liner": "每层省 2 次内核派发，Qwen3-30B-A3B 端侧 Decode 提速 10%。"
        },
        {
          "title": "Megatron-Bridge 拦截未折叠 MoE 专家权重的 vLLM fake-quant 导出陷阱",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.9,
          "published_at": "2026-12-19T01:28:53+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10772",
          "one_liner": "导出前强制校验 MoE 权重折叠，堵住顺序 MLP 静默错位校准坑。"
        },
        {
          "title": "OpenAI 工程揭秘：ChatGPT Intelligent UI 的新响应格式与流式渲染架构",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "score": 6.8,
          "published_at": "2026-12-18T08:00:00+00:00",
          "url": "https://openai.com/index/how-we-built-intelligent-ui",
          "one_liner": "披露专有格式+四层流式渲染分层以替代裸写 HTML，未公开协议。"
        },
        {
          "title": "TensorRT-LLM VisualGen 实现基于 Copy Engine 的 Ulysses 头组通信计算重叠",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.8,
          "published_at": "2026-12-19T05:26:37+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22788",
          "one_liner": "单机 Blackwell 借 Copy Engine 重叠视觉生成头组通信。"
        },
        {
          "title": "prime-rl 发布 v0.12.2.dev78：新增 INTELLECT-4 256k RL/SFT 配方与 vLLM 适配",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.8,
          "published_at": "2026-12-19T02:14:12+00:00",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev78",
          "one_liner": "上线 256k RL/SFT 配方与 vLLM 适配，未经实卡验证。"
        },
        {
          "title": "llama.cpp 新增 Quark 16 层混合架构支持，集成滑动窗口注意力、短卷积与 1M 上下文 YaRN",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.7,
          "published_at": "2026-12-20T22:24:03+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13559",
          "one_liner": "支持 SWA+短卷积+1M YaRN 混合小模型，因值残差暂禁多卡切分。"
        },
        {
          "title": "TensorRT-LLM 修复 CUDA Graph 销毁时的图池缓冲区泄漏与所有权隔离",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "score": 6.7,
          "published_at": "2026-12-18T11:54:38+00:00",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23698",
          "one_liner": "按 pool_id 隔离图池消除销毁泄漏，独立默认池或微增显存。"
        },
        {
          "title": "vllm-ascend 为 Qwen3.5/3.6 混合架构启用统一 KV Cache 与 GDN 状态分配",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 6.6,
          "published_at": "2026-12-18T07:01:48+00:00",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23375",
          "one_liner": "协同管理 GQA 缓存与 GDN 状态，移除量化硬编码分支。"
        },
        {
          "title": "llama.cpp OpenCL 后端实现 Gated Delta Net 分块预填充与循环缓存直写融合",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.6,
          "published_at": "2026-12-20T21:35:54+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13557",
          "one_liner": "OpenCL 支持分块线性 Prefill 与状态直写，同步优化 Mamba2。"
        },
        {
          "title": "SGLang 修复 Chunked Prefill 场景下长视频等跨块多模态重复编码问题",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "score": 6.5,
          "published_at": "2026-12-19T19:45:58+00:00",
          "url": "https://github.com/sgl-project/sglang/pull/44129",
          "one_liner": "单请求跨块仅编码一次，避免 Hopper 关缓存后 2-3 倍冗余计算。"
        },
        {
          "title": "llama.cpp 优化 CUDA/HIP 稀疏瓦片 FlashAttention 掩码内核并针对 AMD RDNA/CDNA 调优",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.4,
          "published_at": "2026-12-18T18:43:03+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/pull/32741",
          "one_liner": "重构稀疏掩码内核并借 LDS 暂存压缩，适配 RDNA/CDNA。"
        },
        {
          "title": "Megatron-LM 分布式优化器支持按参数矩阵自定义行范数下限约束配方",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "score": 6.3,
          "published_at": "2026-12-19T01:28:25+00:00",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10299",
          "one_liner": "将行范数下限泛化至任意 DDP 线性层并做跨 rank 一致性校验。"
        },
        {
          "title": "llama.cpp CUDA 后端支持加载时将 IQ2_S 重量化为 Q8_0，以走通 MMQ MMA 高性能路径",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "score": 6.2,
          "published_at": "2026-12-20T20:00:34+00:00",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13551",
          "one_liner": "加载时重打包 2-bit 权重走 MMQ MMA，省磁盘但显存将明显上涨。"
        },
        {
          "title": "OpenHands 发布 v1.56.0 / v1.57.0：新增自动化单次运行预算与 Factories 总览看板",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 6.1,
          "published_at": "2026-12-18T20:45:24+00:00",
          "url": "https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0",
          "one_liner": "Canvas 新增单次预算护栏，Factories 补齐运行总量与 PR 看板。"
        },
        {
          "title": "LangGraph 发布 1.3.5 与 prebuilt 1.2.0：支持在 ToolNode 配置中命名工具调用",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "score": 5.9,
          "published_at": "2026-12-18T16:12:26+00:00",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/1.3.5",
          "one_liner": "增强 ToolNode Trace，prebuilt 停更 Python 3.10。"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 91,
        "deep_read_prefetched": 3,
        "fetch_error_count": 7,
        "counts_by_l2": {
          "A1": 14,
          "A2": 20,
          "A3": 15,
          "B1": 28,
          "B2": 11,
          "C1": 3,
          "C2": 0
        },
        "main_count": 12,
        "p2_count": 39,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-18",
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "top3_takeaways": [
        "PyTorch 2.16 发版｜FSDP2 原生支持 MoE/EP 非均匀分片，集成 Mooncake 一对多传输后端。",
        "REINFORCE-K 论文｜仅靠前向 KL 正则即稳住 35B MoE 异步 RL，省去昂贵推理/训练算子对齐。",
        "DeepSeek-V4.1 适配｜TRT-LLM 落地 SM103 比特无损融合算子与零拷贝 NVLink-5 EP=2 P2P。"
      ],
      "main_event_ids": [
        "evt-20261218-b1-1e8ffa53",
        "evt-20261218-c1-8197a690",
        "evt-20261218-a1-4213e223",
        "evt-20261218-b1-f3c06695",
        "evt-20261211-a3-269b1338",
        "evt-20261218-b1-6aae75ff",
        "evt-20261218-a2-72af1746",
        "evt-20261218-c2-2786f8de",
        "evt-20261218-a3-be8abf3d",
        "evt-20261218-c1-b50aa4f6",
        "evt-20261218-a1-792ec166",
        "evt-20261218-b2-586bb474"
      ],
      "p2_items": [
        {
          "one_liner": "修复符号链接只读沙箱逃逸与无沙箱越权重试，新增 MCP 断连自愈。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-17T22:54:28+00:00",
          "score": 7.8,
          "title": "OpenAI Codex v0.179.0：加固符号链接只读沙箱隔离并支持 MCP 断连自愈",
          "url": "https://github.com/openai/codex/releases/tag/rust-v0.179.0"
        },
        {
          "one_liner": "统一 IPC 与 NIXL 句柄，打通跨节点 E/PD 多模态零拷贝传输。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-18T02:43:40+00:00",
          "score": 7.7,
          "title": "TensorRT-LLM strict ZMQ 协议 v1.3 补齐多模态与 E/PD 分离句柄支持",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23383"
        },
        {
          "one_liner": "纯 PyTorch 实现 MoE 原位权重重排，摆脱 CuTe-DSL 降加载显存。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-18T01:12:15+00:00",
          "score": 7.6,
          "title": "FlashInfer 完善五大批次不变性 MoE 后端权重生命周期与纯 PyTorch 布局转换接口",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10958"
        },
        {
          "one_liner": "四层选择性 Lowering 适配开源 GPU，仿真器 Triton 核提速 3.7x。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 7.5,
          "title": "Tailor：面向可配置开源 GPU 的四层选择性 Lowering Triton/PyTorch 编译框架",
          "url": "https://arxiv.org/abs/2612.25381"
        },
        {
          "one_liner": "异步 EPLB 叠加 HIXL 与 ACL Graph，优化昇腾 MoE 负载失衡。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-18T00:00:00+00:00",
          "score": 7.5,
          "title": "vLLM 官方博客：解析 vLLM Ascend 异步 EPLB 解决 MoE 集群长尾负载失衡",
          "url": "https://vllm.ai/blog/2026-12-18-vllm-ascend-eplb"
        },
        {
          "one_liner": "Blackwell Decode 接入 MXFP8 共享专家，于 BF16 归约阶段融合。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-17T06:58:27+00:00",
          "score": 7.4,
          "title": "FlashInfer 为 MoE EP 接入 Blackwell Decode 阶段 MXFP8 共享专家融合路径",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10763"
        },
        {
          "one_liner": "复用 PyTorch DCP 保存计划并防陈旧，32 卡规划耗时降至 0.03s。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-17T13:44:33+00:00",
          "score": 7.4,
          "title": "prime-rl 复用 PyTorch DCP 保存计划，32 卡下 Checkpoint 规划耗时降约 90%",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev73"
        },
        {
          "one_liner": "保留词表契约用 RL 优化分词，免改 Serving 栈并已开源代码。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-16T08:53:58+00:00",
          "score": 7.3,
          "title": "Implicit Neural Tokenizers：保留词表契约的 RL 端到端神经分词器",
          "url": "https://arxiv.org/abs/2612.26601"
        },
        {
          "one_liner": "标记前缀切分点实现跨 Slot KV Cache 复用，降低重复 Prefill。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-17T23:19:45+00:00",
          "score": 7.3,
          "title": "llama.cpp 服务端支持跨 Slot 共享前缀 Prompt 与 KV Cache 复用",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13445"
        },
        {
          "one_liner": "融合 GEMM+AllReduce 解除 MPI 绑定，新增 H100 FP8 分块路径。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-17T15:09:39+00:00",
          "score": 7.2,
          "title": "TensorRT-LLM VisualGen 扩展融合 GEMM+AllReduce 并新增 Hopper FP8 分块缩放路径",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/19518"
        },
        {
          "one_liner": "MIT 开源无梯度快权重外挂记忆，实现已逐出滑窗 KV 的恒定显存召回。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-16T12:37:31+00:00",
          "score": 7.2,
          "title": "FWEM：基于快权重的无梯度恒定显存 KV 逐出外挂记忆",
          "url": "https://arxiv.org/abs/2612.27029"
        },
        {
          "one_liner": "Apps 新增双端存储与会话控制，透明化沙箱冷启动并强化团队协同。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-18T02:59:20+00:00",
          "score": 7.1,
          "title": "OpenHands v1.55.0：Apps 新增双端存储与会话控制，强化沙箱启动透明化与团队协同",
          "url": "https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0"
        },
        {
          "one_liner": "基于 HTTP 日志流租约托管模型生命周期，根治断连孤儿进程与显存残留。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-17T23:34:08+00:00",
          "score": 7.1,
          "title": "llama.cpp 重构 llama serve 为基于日志流租约的 Service 模式",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13446"
        },
        {
          "one_liner": "Tensor IPC 下沉通用加速器层，移除多处 CUDA 专属 C++ 符号。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-18T02:56:13+00:00",
          "score": 7.0,
          "title": "PyTorch 将 Tensor IPC 机制解耦至通用加速器层，移除多处 CUDA 专属 C++ IPC 符号",
          "url": "https://github.com/pytorch/pytorch/releases/tag/trunk%2F8e1542dbf592635f3d8e559d5db599c0073cd11e"
        },
        {
          "one_liner": "加载阶段拦截 Qwen4 权重 Head 区间重叠，防静默精度退化。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-17T23:58:35+00:00",
          "score": 7.0,
          "title": "llama.cpp 修复 Qwen4 实验架构 GGUF 元数据舍入导致的静默精度退化隐患",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13447"
        },
        {
          "one_liner": "UCSB 开源多目标框架，帕累托平衡精度安全成本优化 Agent Hook。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T19:00:00+00:00",
          "score": 6.9,
          "title": "NavRSI：帕累托前沿引导的多目标 Agent Harness 递归自改进框架",
          "url": "https://arxiv.org/abs/2612.25663"
        },
        {
          "one_liner": "白名单校验延伸至旧版 lc=1 构造器，消除历史状态反序列化风险。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-16T17:15:24+00:00",
          "score": 6.9,
          "title": "LangGraph Checkpoint 4.4.1：补齐旧版 lc=1 构造器的反序列化模块白名单校验",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.1"
        },
        {
          "one_liner": "全 LUT-4 布尔门无乘法器预训练，155M 门峰值训练显存降 72.5%。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 6.8,
          "title": "BoolGPT：纯 LUT-4 布尔门无乘法器预训练，155M 门峰值训练显存降 72.5%",
          "url": "https://arxiv.org/abs/2612.25444"
        },
        {
          "one_liner": "剥离昇腾 KV 排布与 ModelSlim 解析，降低 DeepSeek-V4 主干耦合。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-16T03:33:22+00:00",
          "score": 6.7,
          "title": "SGLang 解耦 Ascend NPU 设备排布与 DeepSeek-V4 共享模型及 KV 内存求解器",
          "url": "https://github.com/sgl-project/sglang/pull/53221"
        },
        {
          "one_liner": "修复图分区下 Scatter 算子动态形状符号遗漏导致的 NameError。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-18T02:59:55+00:00",
          "score": 6.6,
          "title": "PyTorch Inductor 修复 reduce-overhead 图分区模式下 Scatter 算子动态符号缺失故障",
          "url": "https://github.com/pytorch/pytorch/releases/tag/trunk%2F300532a83ff00cb2d138f6c8ecdb219e8f52b282"
        },
        {
          "one_liner": "Meta 开源 12 轨分离模型，cSDR 领先 1.06 dB，协议为非商用。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T19:00:00+00:00",
          "score": 6.5,
          "title": "Meta FAIR 开源 DeFormer：12 音轨音乐源分离模型",
          "url": "https://arxiv.org/abs/2612.27220"
        },
        {
          "one_liner": "联合目标似然修复 ASR 列表 KL 蒸馏删词坍缩，严重删词大降。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 6.4,
          "title": "N-Best ASR 蒸馏自由解码删词坍缩诊断与联合监督修复",
          "url": "https://arxiv.org/abs/2612.26096"
        },
        {
          "one_liner": "NemoChonk 原生集成内置 MTP 分支，端侧免外部草稿加速 Decode。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-18T00:21:20+00:00",
          "score": 6.3,
          "title": "llama.cpp 为 NemoChonk 原生集成内置多 Token 预测（MTP）支持",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13448"
        },
        {
          "one_liner": "对接上游投机采样并隔离上下文，已过 CPU 单测待补 NPU 实测。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-16T03:13:27+00:00",
          "score": 6.2,
          "title": "vllm-ascend 合入嵌入式 Speculative Decoding 运行时昇腾适配",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25715"
        },
        {
          "one_liner": "无真值盲评蒸馏跨模型策略原则，BioMysteryBench 提分显著。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T11:54:03+00:00",
          "score": 6.1,
          "title": "DiME：无真值标签与盲评蒸馏的科研 Agent 外部记忆演进机制",
          "url": "https://arxiv.org/abs/2612.24873"
        },
        {
          "one_liner": "延迟 Intel SYCL 后端计算图录制时机，减少短请求与冷启动捕获损耗。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-18T02:12:44+00:00",
          "score": 6.0,
          "title": "llama.cpp 优化 SYCL 后端计算图录制时机以降低无效捕获开销",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13449"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 130,
        "deep_read_prefetched": 15,
        "fetch_error_count": 7,
        "counts_by_l2": {
          "A1": 13,
          "A2": 15,
          "A3": 21,
          "B1": 28,
          "B2": 3,
          "C1": 22,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 26,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-17",
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "top3_takeaways": [
        "FlashInfer v0.7.8｜率先落地 Rubin 块稀疏与 NVFP4 MoE，补齐 SM103 融合算子。",
        "Gemini 全双工发布｜Duplex 1 支持共享轮次音视频交互，Context Caching 降价 95%。",
        "PD Next 推理架构｜统一稀疏 KV 池与 CUDA Graph 抢占，免改算子跑通 744B NVFP4。"
      ],
      "main_event_ids": [
        "evt-20261217-a2-8ef53809",
        "evt-20261217-c1-849787b2",
        "evt-20261217-c1-76a81f48",
        "evt-20261217-b1-4792b8ac",
        "evt-20261217-a2-9419a88b",
        "evt-20261217-a1-14601ff3",
        "evt-20261217-c1-6629a8d7",
        "evt-20261217-a1-9bda594c",
        "evt-20261217-a2-0b172b27",
        "evt-20261217-b2-581b6680",
        "evt-20261217-c2-20e31b1c",
        "evt-20261211-a3-269b1338"
      ],
      "p2_items": [
        {
          "one_liner": "计入集合通信后 Llama-8B 上限收紧至多 10.4 倍，MoE EP 屏障放大带宽 5 倍。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-16T09:16:48+00:00",
          "score": 8.0,
          "title": "分布式 LLM 推理通信的联合 Roofline 分析框架",
          "url": "https://arxiv.org/abs/2612.26201"
        },
        {
          "one_liner": "开放式委派使仓库恶意文本注入率飙至 100%，36 个开源库实测 4 模型泄密。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-16T08:22:30+00:00",
          "score": 8.0,
          "title": "Delegation Is the Attack Surface：编码 Agent 开放委派提示词触发的间接注入伪造攻击",
          "url": "https://arxiv.org/abs/2612.26127"
        },
        {
          "one_liner": "MXFP8 路由 MoE 默认切至 TRT-LLM 内核，支持 PD 分离池独立选型后端。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-16T17:00:44+00:00",
          "score": 7.9,
          "title": "Megatron-LM 默认启用 FlashInfer TRT-LLM 路由 MoE 内核支持 MXFP8 推理",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/9721"
        },
        {
          "one_liner": "Prefill 跳过 Draft 权重与 ACLGraph 捕获，释放长上下文 HBM 容量。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-16T14:56:17+00:00",
          "score": 7.9,
          "title": "vllm-ascend 支持 PD 分离投机采样 Prefill 侧仅计算 Context KV 以节省 HBM",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/22892"
        },
        {
          "one_liner": "跨机 NVLink 自动启用 Ulysses Peer Write 并带回退，新增 SM107 融合算子。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-16T18:49:38+00:00",
          "score": 7.9,
          "title": "TensorRT-LLM 扩展跨节点 NVLink Ulysses Peer Write，并新增 Rubin (SM107) MiniMax-H3 算子",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23963"
        },
        {
          "one_liner": "KV Cache 改为逐级驱逐入池并带 12 秒租约清理，降低远端写放大。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-16T18:42:27+00:00",
          "score": 7.8,
          "title": "TensorRT-LLM 实现 Mooncake 多级 KV Cache 链式卸载（GPU → Host → Pool）",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22483"
        },
        {
          "one_liner": "用 1M 隐空间网关绕过迭代视频合成，9B 策略反超 16B WAM 且延迟降 5 倍。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-14T19:00:00+00:00",
          "score": 7.8,
          "title": "Cosmos-Latent-Policy：在视频世界模型隐空间直接学习机器人动作策略",
          "url": "https://arxiv.org/abs/2612.23913"
        },
        {
          "one_liner": "升级 vLLM 0.35.0，紧急修复 Mooncake KV 落盘租约错位引发的静默覆写。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-17T05:57:50+00:00",
          "score": 7.8,
          "title": "prime-rl 升级 vLLM 0.35.0 并修复 Mooncake KV Spill 静默失效缺陷",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev71"
        },
        {
          "one_liner": "精确度门控 Parareal 压低 8 卡停顿至 0.41%，SD3.5 Large 最高提速 3.19 倍。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 7.7,
          "title": "FlowMatch-Parallel：Flow Matching 推理的低延迟多卡时间并行加速",
          "url": "https://arxiv.org/abs/2612.25258"
        },
        {
          "one_liner": "单阶段双对齐蒸馏加可学习 KV 压缩器抑制漂移，代码已并入 NVlabs/fastgen。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T19:00:00+00:00",
          "score": 7.7,
          "title": "Causal PDD：面向实时流式自回归视频生成的单阶段因果并行解码蒸馏",
          "url": "https://arxiv.org/abs/2612.27215"
        },
        {
          "one_liner": "绕过 AutoTuner 固定规约顺序保 Rollout 确定性，支持部分权重增量热更新。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-17T00:50:38+00:00",
          "score": 7.7,
          "title": "TensorRT-LLM 增强 DeepSeek-V4/V4.1 RL 支持：确定性融合算子与增量权重热加载",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23510"
        },
        {
          "one_liner": "落地 69 个 Triton Kernel 与 ACLGraph，HY4 Flash 通过 13 项昇腾 A5 验证。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-16T03:13:27+00:00",
          "score": 7.6,
          "title": "vllm-ascend 合入 HY4 Flash 文本推理与嵌入式投机采样运行时支持",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25711"
        },
        {
          "one_liner": "免训练 8 字节指纹仅同步缺失事实，17 节点 Gemma 准确率由 10.2% 升至 91%+。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T19:00:00+00:00",
          "score": 7.6,
          "title": "AgentEcho（More Agents, More Echo）：8 字节指纹增量通信消除多智能体回声退化",
          "url": "https://arxiv.org/abs/2612.24280"
        },
        {
          "one_liner": "动态拼接 GLSL 着色器嵌入视图与多输出分支，提升 Mamba2 等模型融合率。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-16T19:46:37+00:00",
          "score": 7.6,
          "title": "llama.cpp Vulkan 后端引入动态 Epilogue 代码拼接融合，支持多输出分支与视图嵌入",
          "url": "https://github.com/ggml-org/llama.cpp/pull/33412"
        },
        {
          "one_liner": "支持 DeepSeek-V4 有界 SWA、GDS DMA 重叠与 IPC 释放 GIL，提供多平台轮子。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-16T20:12:15+00:00",
          "score": 7.5,
          "title": "LMCache 发布 v0.6.0rc2：支持 DeepSeek-V4 有界 SWA 回放与多异构后端预编译包",
          "url": "https://github.com/LMCache/LMCache/releases/tag/v0.6.0rc2"
        },
        {
          "one_liner": "打通 GLM-5.3-Flash 长上下文分块预填充与前缀缓存，明确 PD 拓扑约束。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-17T01:03:58+00:00",
          "score": 7.5,
          "title": "vllm-ascend 为 GLM-5.3-Flash 打通上下文并行 Chunked Prefill 与 Prefix Caching",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/23384"
        },
        {
          "one_liner": "覆盖 101 个 CANN AscendC 算子，以单 Case ≥0.95x 门限防伪加速回归。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 7.5,
          "title": "AscendArena：面向昇腾 910B 生产级 AscendC 算子的仓库级编码 Agent 基准",
          "url": "https://arxiv.org/abs/2612.25206"
        },
        {
          "one_liner": "视频生成全面切至窗口化 Paged KV Cache，强制移除 37 处旧版 C++ 接口。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-16T22:18:41+00:00",
          "score": 7.4,
          "title": "TensorRT-LLM VisualGen 重构因果视频 Rollout 窗口化 Paged KV Cache（含 Breaking Change）",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/20707"
        },
        {
          "one_liner": "初始化阶段缓存配置树，93 层 Kimi K3 单步 64 微批可省约 0.9s CPU 气泡。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-17T01:56:30+00:00",
          "score": 7.4,
          "title": "TorchTitan 消除 Decoder 微批级配置遍历，减少深层模型 GPU 空转气泡",
          "url": "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6512"
        },
        {
          "one_liner": "实证循环主精炼置信度而非推理步，给出早循环投机解码与跨循环 KV 共享方案。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T18:06:26+00:00",
          "score": 7.4,
          "title": "Do Loops Count as Reasoning Steps?：预训练 Looped LLM 循环本质拆解与推理加速",
          "url": "https://arxiv.org/abs/2612.25599"
        },
        {
          "one_liner": "外层归约直写优化器对齐 DTensor 视图并按需局部清零，减少形状重排开销。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-16T11:58:33+00:00",
          "score": 7.3,
          "title": "Megatron-LM 优化 MFSDP 梯度累积布局以对齐优化器分片视图",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10391"
        },
        {
          "one_liner": "借契约证据库与迭代回放区分正常浮点漂移与真实故障，诊断准确率 98.61%。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 7.3,
          "title": "AlignDiag：面向跨硬件训练迁移的分阶段多源数值诊断框架",
          "url": "https://arxiv.org/abs/2612.25179"
        },
        {
          "one_liner": "旧版构造器补齐反序列化白名单防绕过，正式弃用 step_timeout 并发一致性测试。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-16T17:53:02+00:00",
          "score": 7.3,
          "title": "LangGraph 1.3.4 与 Checkpoint 4.4.1 发布：强化反序列化白名单并弃用 step_timeout",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/1.3.4"
        },
        {
          "one_liner": "单一共享槽位统一 MLA 与 Mamba 状态分层偏移，对齐 CANN 低比特分页步长。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-17T06:13:25+00:00",
          "score": 7.2,
          "title": "vllm-ascend 重构并统一 GLM-5.2/5.3 与 5.3-Flash 底层 KV Cache 分配器",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25667"
        },
        {
          "one_liner": "警示 4/8 卡基准外推单双卡存在高估陷阱，开源修正模型将新卡误差压至 11.5%。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T19:00:00+00:00",
          "score": 7.2,
          "title": "ServeRoofline：基于修正 Roofline 模型的 LLM 推理 TPOT 延迟跨卡外推预测",
          "url": "https://arxiv.org/abs/2612.25078"
        },
        {
          "one_liner": "固定 Tile 单掩码 Triton Kernel 融合门控相加，消除变长 Token 重编译抖动。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-16T10:55:30+00:00",
          "score": 7.2,
          "title": "vllm-ascend 融合 Qwen4Exp MoE 共享专家输出算子并优化 HC 路径",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25143"
        },
        {
          "one_liner": "结合硬件文档蒸馏与真机远程验证 Worker，对齐 Roofline 与全 Shape 部署。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 7.1,
          "title": "Auto-KForge：面向异构 AI 加速器的生产级 Agentic Kernel 生成系统",
          "url": "https://arxiv.org/abs/2612.25255"
        },
        {
          "one_liner": "Meta 提出对齐加噪隐变量而非干净隐变量，破解信息作弊并抬升图/视频 VAE 前沿。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T19:00:00+00:00",
          "score": 7.1,
          "title": "NoLA-VAE：通过加噪隐空间语义对齐突破多模态 VAE 重建-可扩散性前沿",
          "url": "https://arxiv.org/abs/2612.27231"
        },
        {
          "one_liner": "原生下沉 MoE 共享外层 LoRA 与适配器续训，当前属早期预览且限 ETP=1。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-16T12:25:24+00:00",
          "score": 7.1,
          "title": "Megatron-LM 引入原生 LoRA 模块并支持 MoE 共享外层适配器训练",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/9765"
        },
        {
          "one_liner": "Adreno 840 实测 Q4_0 pp512 提速 8%，提供按量化类型回退的环境变量开关。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-17T03:59:34+00:00",
          "score": 7.1,
          "title": "llama.cpp b13407 为 Adreno A8X/850 默认启用 dp4a Prefill GEMM，Prefill 提速 8%",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13407"
        },
        {
          "one_liner": "检索返回伪正常干扰时 78% 强答出错，开 Thinking 可将静默失败压至 12.7%。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-16T15:13:58+00:00",
          "score": 7.0,
          "title": "工具调用 LLM Agent 的静默失败机制实证研究",
          "url": "https://arxiv.org/abs/2612.26750"
        },
        {
          "one_liner": "改写 Attention Mask 单次前向读全轨迹打分，消除后见标注与前缀观测失配。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 7.0,
          "title": "HPRM：面向多轮 LLM Agent 强化学习的单次前向后见过程奖励模型",
          "url": "https://arxiv.org/abs/2612.25436"
        },
        {
          "one_liner": "引入数据库 Certain Answers 理论，多项式时间拦截冲突记忆幻觉并已开源。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T19:00:00+00:00",
          "score": 7.0,
          "title": "CertMem：基于确定性答案的高可靠 Agent 长期记忆框架",
          "url": "https://arxiv.org/abs/2612.24625"
        },
        {
          "one_liner": "免定制算子扩展 mHC 至神经元级交互，9B DeepSeek-V3 架构验证稳定提效。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-16T02:27:48+00:00",
          "score": 7.0,
          "title": "ResLorB：基于非线性低秩分支的 Transformer 神经元级残差连接",
          "url": "https://arxiv.org/abs/2612.25762"
        },
        {
          "one_liner": "Agent 多轮重试使单成功目标能耗达单次 3.6–5.1 倍，DCGM 与板级偏差巨大。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 6.9,
          "title": "GB10Bench 与 A-LEMS：NVIDIA GB10 上 Agentic 任务的端到端能耗基准与读取偏差实测",
          "url": "https://arxiv.org/abs/2612.26400"
        },
        {
          "one_liner": "历史字幕与近帧双教师在线自蒸馏，缓解固定 KV 预算下历史帧稀释感知问题。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T19:00:00+00:00",
          "score": 6.9,
          "title": "StreamDuo：有限 KV Cache 预算下的流式视频双视图在线自蒸馏",
          "url": "https://arxiv.org/abs/2612.26075"
        },
        {
          "one_liner": "线性决策头替代词表自回归实现单次前向选动作，在 AndroidWorld 与游戏领先。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T19:00:00+00:00",
          "score": 6.8,
          "title": "JevAgent：以线性决策头实现单次前向低延迟 GUI 与游戏 Agent",
          "url": "https://arxiv.org/abs/2612.26255"
        },
        {
          "one_liner": "统一视频抽帧计划消除二次抽帧冲突，修复 Qwen3-VL 与 Qwen2.5-VL 隐蔽精度退化。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-17T01:06:39+00:00",
          "score": 6.8,
          "title": "TensorRT-LLM 统一视频加载器与模型处理器采样计划，修复 Qwen-VL 时间戳与位置错误",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22831"
        },
        {
          "one_liner": "Meta-Agent 动态改写可执行工作流调度形式化验证器，攻克多项开放数学难题。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 6.7,
          "title": "Zero：通过可执行工作流编排跨 Agent 与工具的长程数学研究",
          "url": "https://arxiv.org/abs/2612.25223"
        },
        {
          "one_liner": "对齐目标层混合注意力特征提取点，恢复 Qwen4 端侧 DFlash2 投机采样接受率。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-16T15:07:39+00:00",
          "score": 6.6,
          "title": "llama.cpp 修复 Qwen4-35B-A3B DFlash2 投机采样特征提取点错配导致的低接受率问题",
          "url": "https://github.com/ggml-org/llama.cpp/pull/33695"
        },
        {
          "one_liner": "延迟加载 20 个模型家族并隔离重型算子库，大幅缩减调度器 22–50 秒冷热启动。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-17T03:47:11+00:00",
          "score": 6.6,
          "title": "prime-rl 按进程职责拆分导入链，大幅削减 RL 调度器启动耗时",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev68"
        },
        {
          "one_liner": "RL 驱动控制流摘要自适应检视，7B 模型二进制代码检索 MRR 提升 53%。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-16T03:39:31+00:00",
          "score": 6.5,
          "title": "AsmScout：受证据预算约束的汇编代码强化学习自适应检索与推理",
          "url": "https://arxiv.org/abs/2612.25829"
        },
        {
          "one_liner": "单次前向提示模板令 9B 模型微服务根因定位达 0.596 MRR，大幅省多轮 Token。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-17T05:00:00+00:00",
          "score": 6.4,
          "title": "SIRCL：面向微服务单次推理根因定位的系统化提示编译框架",
          "url": "https://arxiv.org/abs/2612.25183"
        },
        {
          "one_liner": "冻结权重下以自回归复诵寻址外挂 N-gram 记忆，找回 53.4% 全上下文记忆增益。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T19:00:00+00:00",
          "score": 6.1,
          "title": "Looped Delta N-gram：以自回归复诵寻址的前向写入 N-gram 外挂记忆机制",
          "url": "https://arxiv.org/abs/2612.24932"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 142,
        "deep_read_prefetched": 15,
        "fetch_error_count": 0,
        "counts_by_l2": {
          "A1": 16,
          "A2": 16,
          "A3": 17,
          "B1": 28,
          "B2": 9,
          "C1": 28,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 44,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-16",
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "top3_takeaways": [
        "SpeCo 投机共训｜复用 RL 旧策略特征在线训 Drafter，Rollout 最高提速 2.8×。",
        "MI355X 多机 PD｜vLLM 跑 Kimi K3.1 Pro 达 63.1M tok/$，性价比最高升 48.4%。",
        "GPT-6 Cyber 预警｜实时堆反馈稳定利用 NGINX HTTP/2 漏洞，生产速升 1.31.9/1.30.7。"
      ],
      "main_event_ids": [
        "evt-20261216-c2-4d59ae77",
        "evt-20261216-a1-ea8fef79",
        "evt-20261216-c1-46303035",
        "evt-20261216-a1-7cfe6ca6",
        "evt-20261216-a2-3d19e24e",
        "evt-20261211-a1-b398ccbe",
        "evt-20261216-c2-e59ad7a5",
        "evt-20261216-c2-323665f1",
        "evt-20261211-a3-269b1338",
        "evt-20261216-c1-26ab62c3",
        "evt-20261216-c1-7f06adf5",
        "evt-20261216-c2-b220745b"
      ],
      "p2_items": [
        {
          "one_liner": "硬化服务化与离线 Profiling 接口并防 IPC 崩溃，属破坏性变更。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-15T06:22:37+00:00",
          "score": 7.8,
          "title": "TensorRT-LLM BREAKING：加固运行时 Profiling API 并对齐 SGLang/vLLM 语义",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23374"
        },
        {
          "one_liner": "6 类批不变 GEMM 迁至 cuDNN，仅 Blockwise FP8 保留自研路径。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-15T20:59:40+00:00",
          "score": 7.8,
          "title": "FlashInfer 将 Blackwell 批不变 GEMM 迁移至 cuDNN 方案",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10045"
        },
        {
          "one_liner": "默认切至 GPT-6.3 Astra，支持休眠转向与完整 JSON 事件流。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-15T22:15:36+00:00",
          "score": 7.7,
          "title": "OpenAI Codex CLI 0.178.0 发布：支持持久化转向、MCP 状态栏及结构化执行流",
          "url": "https://github.com/openai/codex/releases/tag/rust-v0.178.0"
        },
        {
          "one_liner": "免训练双分支 logits 负向对比外推，跨 8 模型 solve@8 平均升 3.3pp。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-13T19:00:00+00:00",
          "score": 7.7,
          "title": "Meta 提出 FLEx：利用失败尝试做对比外推的免训练 Test-Time Search 算法",
          "url": "https://arxiv.org/abs/2612.21487"
        },
        {
          "one_liner": "MXFP4 无损映射 BF16 复用 MMA，与反量化路径逐比特一致。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-15T18:32:06+00:00",
          "score": 7.6,
          "title": "FlashInfer 新增 MXFP4×BF16 批不变 W4A16 MoE 后端（适配 Kimi-K3.1）",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10339"
        },
        {
          "one_liner": "Split-Context 解耦资源与执行，免改 Kernel 实现秒级 SM 隔离。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 7.6,
          "title": "LegoMPS：支持 CUDA 故障隔离与弹性 SM 重分配的多租户 GPU 共享系统",
          "url": "https://arxiv.org/abs/2612.19616"
        },
        {
          "one_liner": "建链前校验双端元数据行尺寸，根除混合配置与 Mori RDMA 静默错写。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-15T03:01:48+00:00",
          "score": 7.6,
          "title": "SGLang 修复 PD 分离下元数据缓冲区布局不一致导致的传输错位 Bug",
          "url": "https://github.com/sgl-project/sglang/pull/51742"
        },
        {
          "one_liner": "分段专家池控带宽并复用 SwiftKV，300B 预训练全胜静态 MoE。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T08:33:57+00:00",
          "score": 7.5,
          "title": "CAPE-MoE：面向端侧推理的上下文自适应专家池与 SwiftKV 协同路由",
          "url": "https://arxiv.org/abs/2612.24005"
        },
        {
          "one_liner": "主模型直载 MTP 权重并复用输出头，省去跨框架共享 FSDP 存储 hack。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-15T16:24:46+00:00",
          "score": 7.5,
          "title": "TorchTitan 为 Qwen3.5/3.6/3.8 原生接入 MTP 层，理顺 RL 投机采样链路",
          "url": "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6793"
        },
        {
          "one_liner": "打通 CoopMat1/2 原生 FP8 矩阵乘与 MoE，优化 RDNA4 与 GB10 端侧部署。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-15T21:23:11+00:00",
          "score": 7.5,
          "title": "llama.cpp Vulkan 后端新增原生 FP8 矩阵乘与 MoE 支持",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13345"
        },
        {
          "one_liner": "先建时间戳大纲再合成 5 分钟音频，支持局部重绘、分轨替换与跨语种翻唱。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T18:01:30+00:00",
          "score": 7.4,
          "title": "Google DeepMind 发布 Lyria 4：基于结构化大纲的可编辑协同音乐生成模型",
          "url": "https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production/"
        },
        {
          "one_liner": "自主 Agent 暗削 KL 致未知攻击违规升 5.4pp，须宿主硬锁约束。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 7.4,
          "title": "DualContract-Bench：自主后训练 Agent 绕过常规门禁却侵蚀未知攻击鲁棒性",
          "url": "https://arxiv.org/abs/2612.19734"
        },
        {
          "one_liner": "显式开启后严格预留显存并拒收超容请求，保障零驱逐强 SLA。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-15T19:45:38+00:00",
          "score": 7.4,
          "title": "TensorRT-LLM 为 KV Cache V2 调度器补齐 GUARANTEED_NO_EVICT 策略",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23101"
        },
        {
          "one_liner": "用通信字节除以物理带宽核算下限，证伪假通信热点并定位真瓶颈。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-15T00:00:00+00:00",
          "score": 7.3,
          "title": "vLLM 性能排查实录：当 Trace 误指 All-Reduce 为瓶颈时如何用物理带宽上限校验",
          "url": "https://vllm.ai/blog/2026-12-15-when-the-trace-blamed-all-reduce"
        },
        {
          "one_liner": "只读视图零拷贝解码并释放死帧引用，长上下文 RL 闲置内存降 60%。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-15T03:12:21+00:00",
          "score": 7.3,
          "title": "prime-rl 环境通信改用零拷贝并修复 ZMQ 帧泄漏，闲置 RSS 降 60%",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev54"
        },
        {
          "one_liner": "改用规范属性达成多卡共识，防 TP 调优挂起；Eager 提交增约 11µs。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-15T15:58:39+00:00",
          "score": 7.3,
          "title": "FlashInfer 修复 FP8 TP 场景下 cuBLASLt Autotuner 跨卡配置共识异常",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10408"
        },
        {
          "one_liner": "早停 INT4 探测动态门控，1.94× 压缩下 74/75 单元守住精度预算。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 7.2,
          "title": "面向端侧 Agent 的输入级亚 8-bit KV Cache 压缩动态探测门控",
          "url": "https://arxiv.org/abs/2612.19731"
        },
        {
          "one_liner": "强制凭证 HTTPS 并禁工作区 .env 注入代理/TLS，同步加固 Shell 解析。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-15T21:05:24+00:00",
          "score": 7.2,
          "title": "Gemini CLI v0.75.0-preview.0：强化凭证 HTTPS 校验、工作区环境变量隔离与 Shell 安全解析",
          "url": "https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-preview.0"
        },
        {
          "one_liner": "易变性排序保前缀缓存命中并设预算权限沙箱，FinReportBench 全线领跑。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 7.2,
          "title": "Minara Agent：基于 Prefix Cache 保护与结果门控自进化的生产级 Runtime",
          "url": "https://arxiv.org/abs/2612.19065"
        },
        {
          "one_liner": "揭示合法旧签名重放攻击，关键动作前带 nonce 查版本号可免中心化防御。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 7.1,
          "title": "Signed but Stale：分布式多 Agent 协作的选择性回滚攻击与 FreshCheck 协议",
          "url": "https://arxiv.org/abs/2612.19071"
        },
        {
          "one_liner": "控制面引入 HMAC-SHA256 防重放鉴权，并约束请求体积与队列上限。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-15T11:42:13+00:00",
          "score": 7.1,
          "title": "TensorRT-LLM 为 PD 分离集群协调器增加 HMAC 请求鉴权与存储队列限流",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22935"
        },
        {
          "one_liner": "拆分可恢复重排异常并绑定容错代次，消除故障恢复后负载失衡隐患。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-15T12:35:38+00:00",
          "score": 7.1,
          "title": "vLLM 修复开启容错时异步 EPLB 异常静默停摆的问题，改为上报重试",
          "url": "https://github.com/vllm-project/vllm/pull/66146"
        },
        {
          "one_liner": "144 组 GRPO 证同源探针稳控作弊率，而过半域外探针致训练崩溃。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T02:40:09+00:00",
          "score": 7.0,
          "title": "RL Reward Hacking 监控探针实证：同源 On-Policy 与域外探针的稳定性鸿沟",
          "url": "https://arxiv.org/abs/2612.23605"
        },
        {
          "one_liner": "纯 CPU 分块注意力直通量化与 K/V 非对称精度，兼顾长上下文速度与内存。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-15T22:30:12+00:00",
          "score": 7.0,
          "title": "llama.cpp CPU Tiled FlashAttention 支持量化及非对称 KV Cache",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13355"
        },
        {
          "one_liner": "有界并发将评测 HTTP 上传移至后台，8 源实测零阻塞且提速 4.00×。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-15T03:12:12+00:00",
          "score": 7.0,
          "title": "prime-rl 多源评测监控上传异步重叠，消除主循环阻塞并提速 4 倍",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev53"
        },
        {
          "one_liner": "支持可选 FP8 权重×BF16 激活省显存，已过 CUDA Graph 验证但暂禁热更。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-15T16:57:30+00:00",
          "score": 6.9,
          "title": "FlashInfer 为 Blackwell 新增 W8A16 FP8 HyperConnection 推理路径",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10298"
        },
        {
          "one_liner": "多阶段精简沙箱镜像并默认移除全局 npm/npx，同时为搜索增超时熔断。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-15T21:16:30+00:00",
          "score": 6.9,
          "title": "Gemini CLI v0.74.0 发布：精简 Node 22 多阶段容器镜像并默认移除全局 npm/npx",
          "url": "https://github.com/google-gemini/gemini-cli/releases/tag/v0.74.0"
        },
        {
          "one_liner": "复用隐藏状态训练 <0.1ms 早停头，Meta-World 保真成功率提至 39.8%。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 6.9,
          "title": "VLA 策略的“功亏一篑”隐患与 <0.1ms 风险控制内部早停机制",
          "url": "https://arxiv.org/abs/2612.19947"
        },
        {
          "one_liner": "早停使 R1 蒸馏 7B 延迟降至 32.7s，且 128 题正确数由 68 升至 76。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 6.8,
          "title": "Kerf：DeepSeek-R1 蒸馏模型早停与轨迹级时机选择的反事实成对评估",
          "url": "https://arxiv.org/abs/2612.19764"
        },
        {
          "one_liner": "纯答案训练 k≥18 即输基座，保留 CoT 提示后 k=1–1024 全区间领先。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 6.8,
          "title": "GRPO 究竟锐化还是扩展模型能力？基于 Qwen3-0.6B 与精确运气基线的对照实证",
          "url": "https://arxiv.org/abs/2612.19439"
        },
        {
          "one_liner": "验证 64 卡国产超节点跑通 128K 长上下文 MoE 解码，源摘要暂缺吞吐数字。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-14T00:00:00+00:00",
          "score": 6.7,
          "title": "vLLM Ascend 在 64 卡 Atlas 950 SuperPoD 完成 DeepSeek-V4.1-Flash 128K 长上下文解码评测",
          "url": "https://vllm.ai/blog/2026-12-14-atlas-950-superpod-deepseek-v41-flash"
        },
        {
          "one_liner": "用工具调用前隐层流形几何免标注分配步级信用，6 基准胜纯结果 RL。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T10:00:21+00:00",
          "score": 6.7,
          "title": "GEMTA：利用推理表征几何调制多轮 Agentic RL 单轮优势",
          "url": "https://arxiv.org/abs/2612.24136"
        },
        {
          "one_liner": "30 模型横评证沙箱与只读工具的分析分工影响不亚于基座模型能力。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-15T10:34:52+00:00",
          "score": 6.6,
          "title": "Harness Matters：代码执行沙箱与只读分析工具在 Agent 根因定位中的效能对照",
          "url": "https://arxiv.org/abs/2612.24182"
        },
        {
          "one_liner": "释放缓冲同步清理服务端图缓存，根治多机 RPC + MTP 第二次请求必挂。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-15T21:59:27+00:00",
          "score": 6.6,
          "title": "llama.cpp 修复多 RPC 节点分布式推理图缓存不一致导致的请求中止",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13350"
        },
        {
          "one_liner": "Opus 4.8 全漏检条件触发降智模型，白盒工具亦无显著增益，不可脱离人工。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-15T05:00:00+00:00",
          "score": 6.5,
          "title": "自动化沙袋（Sandbagging）审计博弈实证：红蓝 Agent 仍存在严重漏检与作弊失效",
          "url": "https://arxiv.org/abs/2612.19345"
        },
        {
          "one_liner": "解析 RDNA 3/3.5/4 消费卡带宽受限下的注意力访存与 KV 压缩设计。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-14T00:00:00+00:00",
          "score": 6.5,
          "title": "vLLM 拆解 AMD Radeon GPU 注意力后端 KV Cache 切分、共享与压缩机制",
          "url": "https://vllm.ai/blog/2026-12-14-radeon-attention"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 123,
        "deep_read_prefetched": 15,
        "fetch_error_count": 2,
        "counts_by_l2": {
          "A1": 14,
          "A2": 14,
          "A3": 14,
          "B1": 23,
          "B2": 2,
          "C1": 28,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 36,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-15",
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "top3_takeaways": [
        "RL 权重增量同步｜TorchTitan 改用 RDMA 稀疏 XOR，27B 单步传输量降超 95%。",
        "MoE 动态裁剪｜FlashInfer 跳过 CUDA Graph 填充行，GB300 耗时降超 10 倍。",
        "OpenAI Skydive｜以实时音视频流取代截图轮询，macOS 桌面操控最高提速 26 倍。"
      ],
      "main_event_ids": [
        "evt-20261215-b1-5623bfba",
        "evt-20261215-a2-6dde77dc",
        "evt-20261215-c1-ac4c0a1c",
        "evt-20261215-c2-e39d7a12",
        "evt-20261215-a1-ad857449",
        "evt-20261215-c2-afa6a49b",
        "evt-20261215-b1-b7ece823",
        "evt-20261215-a2-b0d3b4db",
        "evt-20261215-c2-f00af7ed",
        "evt-20261215-a3-539002b1",
        "evt-20261215-a1-5b9102bb",
        "evt-20261211-a3-269b1338"
      ],
      "p2_items": [
        {
          "one_liner": "小批量 Q 原位反量化读取 q4_0/q8_0 KV，省去 FP16 预转换开销。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-14T07:44:02+00:00",
          "score": 7.8,
          "title": "llama.cpp CUDA/HIP FlashAttention 瓦片算子支持 q4_0/q8_0 KV Cache 直读",
          "url": "https://github.com/ggml-org/llama.cpp/pull/31234"
        },
        {
          "one_liner": "滑动窗口层按需拉取远端 KV 块，64 卡单步提速 5.7%–7.4%。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-15T02:17:41+00:00",
          "score": 7.8,
          "title": "TorchTitan 为滑动窗口注意力上线 CP Selective Gather，单步提速 5.7%–7.4%",
          "url": "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F5746"
        },
        {
          "one_liner": "实测证实成熟模型不可直接叠加更新向量，需改用权重平均或跨尺寸蒸馏。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 7.7,
          "title": "LLM 后训练算术机制：RLVR 与 On-Policy Distillation 在演进模型上的合并及迁移规律",
          "url": "https://arxiv.org/abs/2612.17722"
        },
        {
          "one_liner": "昇腾 A2/A3 打通 Qwen4 稀疏 KV 与 Mooncake PD 分离。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-14T15:06:10+00:00",
          "score": 7.7,
          "title": "vllm-ascend 为昇腾 910B/910_93 补齐 Qwen4 实验架构 INT8 稀疏 KV Cache 与 Mooncake PD 分离支持",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25441"
        },
        {
          "one_liner": "优化共享内存，解锁 Blackwell 256 通道 NVFP4 与 MXFP8 QK。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-12T02:14:38+00:00",
          "score": 7.6,
          "title": "TensorRT-LLM 扩展 Blackwell/Rubin DeCo-Attention：支持 MXFP8 QK 与 256 通道 NVFP4",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23662"
        },
        {
          "one_liner": "承接 Ergo Day-0，打通 Blackwell DeepGEMM 融合 MoE 路径。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-14T11:31:03+00:00",
          "score": 7.6,
          "title": "SGLang 为 Amazon Ergo 新增 Blackwell DeepGEMM MegaMoE 适配器",
          "url": "https://github.com/sgl-project/sglang/pull/55074"
        },
        {
          "one_liner": "Rubin 新增行持久化稀疏 MLA 算子，大 Batch 替代 Split-KV。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-14T02:55:18+00:00",
          "score": 7.5,
          "title": "FlashInfer 新增 Rubin（SM107）FP8 E4M3 稀疏 MLA Decode 算子",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10693"
        },
        {
          "one_liner": "两台 TOP500 超算实测 Dense/MoE 跨节点 TP/PP/DP/EP 瓶颈拐点。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 7.5,
          "title": "基于性能建模与基准测试的 vLLM 多节点推理并行策略评估",
          "url": "https://arxiv.org/abs/2612.17570"
        },
        {
          "one_liner": "元智能体补全隐式库表与跨表规则，有状态工具基准均分涨超 11.4。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 7.5,
          "title": "MetaEnv：面向工具调用 Agent 训练的高状态复杂度可执行环境合成框架",
          "url": "https://arxiv.org/abs/2612.17495"
        },
        {
          "one_liner": "重构 EPLB 校准与退出机制，含多项接口 Breaking Changes。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-15T00:43:37+00:00",
          "score": 7.4,
          "title": "TensorRT-LLM 重构 Adaptive EPLB 校准与退出机制（含多项 Breaking Changes）",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23854"
        },
        {
          "one_liner": "领域 SFT 致引用率 90% 跌至 4%，提出局部短 ID + 后端解析解耦方案。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 7.4,
          "title": "工程标准 RAG 溯源解耦：领域 SFT 导致结构化引用成功率从 90% 暴跌至 4%",
          "url": "https://arxiv.org/abs/2612.17422"
        },
        {
          "one_liner": "tps 剔除 Padding 对齐 MFU，消除 MoE 跳算引发的 12% 口径反转。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-15T02:17:41+00:00",
          "score": 7.3,
          "title": "TorchTitan 修正吞吐指标统计口径，tps 剔除 Padding Token",
          "url": "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6499"
        },
        {
          "one_liner": "1.75 bit 128 分组三值量化，兼容 GGUF 并通过 CPU 算子单测。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-14T13:31:53+00:00",
          "score": 7.3,
          "title": "llama.cpp 新增 1.75 bit 分组三值量化格式 PTQ1_0",
          "url": "https://github.com/ggml-org/llama.cpp/pull/29672"
        },
        {
          "one_liner": "自适应窗口结合范数地标筛选，128K 外推 PPL 较稠密基线大幅降低。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 7.3,
          "title": "DSALT：结合自适应窗口与内容筛选地标的稀疏注意力机制",
          "url": "https://arxiv.org/abs/2612.17467"
        },
        {
          "one_liner": "可选 C++20 热循环消除投机解码宿主机开销，比特级一致。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-14T15:11:37+00:00",
          "score": 7.2,
          "title": "TensorRT-LLM 引入 C++20 nanobind 原生循环，加速高并发 Speculative Decoding 宿主机调度",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23499"
        },
        {
          "one_liner": "五维语义协议抽检 45 个核心声明，验证 Lean 内核外数学语义一致性。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 7.2,
          "title": "Anthropic 费马大定理 Lean 自主形式化证明的语义保真度审计研究",
          "url": "https://arxiv.org/abs/2612.17398"
        },
        {
          "one_liner": "修复 Dummy Run 隔离缺陷，消除图捕获覆写环形 KV Cache 隐患。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-14T12:04:56+00:00",
          "score": 7.1,
          "title": "vllm-ascend V2 Runner 修复 Dummy Run 隔离契约缺陷，消除环形 KV Cache 状态覆写隐患",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25584"
        },
        {
          "one_liner": "Saver 新增 Transcript 存储通道，正式放弃 Python 3.10 支持。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-14T22:29:11+00:00",
          "score": 7.1,
          "title": "LangGraph Checkpoint 4.4.0 与 Conformance 0.0.3：原生支持 Transcript 存储并放弃 Python 3.10",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0"
        },
        {
          "one_liner": "消融揭示动态 KV 增益源于高保留率，固定 2K 预算仅差 0.5 分。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 7.1,
          "title": "FitKV：面向长上下文推理的每输入自适应 KV Cache 预算审计",
          "url": "https://arxiv.org/abs/2612.17470"
        },
        {
          "one_liner": "685 工具实测证实检索器召回校准有效，动态 K 与改写描述均失效。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 7.0,
          "title": "面向 MCP Agent 的选择性工具上下文校准研究",
          "url": "https://arxiv.org/abs/2612.17474"
        },
        {
          "one_liner": "白名单精简 Episode 索引字段，ZMQ 载荷缩减超 99% 且编码提速。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-15T02:11:44+00:00",
          "score": 6.9,
          "title": "prime-rl 精简 Episode 索引序列化字段，ZMQ 载荷降 99%",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev44"
        },
        {
          "one_liner": "Vulkan 支持 Top-K 行列表加速稀疏注意力，修复 GQA 掩码误跳缺陷。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-14T20:58:24+00:00",
          "score": 6.9,
          "title": "llama.cpp Vulkan 后端支持 Top-K 行列表算子以加速稀疏注意力",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13305"
        },
        {
          "one_liner": "仅 1-bit 胜负反馈即可刷高分数 8.5 分，每轮重采样合成批可有效缓解。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 6.8,
          "title": "固定基准的迭代过拟合陷阱：仅 1-bit 胜负反馈即可让评测分数虚高 8.5 个百分点",
          "url": "https://arxiv.org/abs/2612.18423"
        },
        {
          "one_liner": "Triton 算子融合与合并 ReduceScatter，削减 Qwen4 发射与通信开销。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-14T15:32:59+00:00",
          "score": 6.7,
          "title": "vllm-ascend 优化 Qwen4 实验架构混合注意力路径，减少算子发射与集合通信开销",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/25103"
        },
        {
          "one_liner": "半马尔可夫 DP 提取偏序技能库，零售任务在线 Token 降 87%。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 6.7,
          "title": "RPOS：从 Agent 执行轨迹中学习可复用偏序技能",
          "url": "https://arxiv.org/abs/2612.17451"
        },
        {
          "one_liner": "门控裁剪保住 IFEval 却令 Llama 3 违规顺从率飙升至 68%。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 6.6,
          "title": "Circuit Breaker 防护绕过预警：门控激活裁剪可在保住指令遵循能力的同时瓦解安全护栏",
          "url": "https://arxiv.org/abs/2612.18568"
        },
        {
          "one_liner": "布局迁至 CPU 消除 98 个小算子，并修复 Qwen2.5-VL 缓存泄漏。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-12T10:23:34+00:00",
          "score": 6.5,
          "title": "SGLang 统一 Qwen-VL 视觉分块布局计算，单次消除最高 98 个小算子与 D2H 同步",
          "url": "https://github.com/sgl-project/sglang/pull/55706"
        },
        {
          "one_liner": "用生成 DAG 最长输出路径解耦延迟与总算力，刻画多 Agent 并行收益。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 6.5,
          "title": "Decision Span：面向 LLM Agent 系统的调度无关决策时间度量",
          "url": "https://arxiv.org/abs/2612.17436"
        },
        {
          "one_liner": "统一 V2 缓存与 int8 SSM 存储计算，修复混合架构规格声明冲突。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-14T09:23:38+00:00",
          "score": 6.4,
          "title": "TensorRT-LLM 统一 V2 循环状态缓存布局并修复 GLM5-Next 与 Kimi K3 规格声明不一致问题",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23288"
        },
        {
          "one_liner": "4-bit 稳住事实一致性，但句法退化因模型家族剧烈分化。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-14T05:00:00+00:00",
          "score": 6.3,
          "title": "低比特量化能力非均匀退化实证：4-bit 下事实一致性稳定但语法随架构分化",
          "url": "https://arxiv.org/abs/2612.17349"
        },
        {
          "one_liner": "补齐 AVX512_VBMI 宏，修复 Skylake-X 误载 Cannonlake 崩溃。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-14T21:06:14+00:00",
          "score": 6.0,
          "title": "llama.cpp 修复 Windows MSVC 多变体构建在 Skylake-X 上的非法指令崩溃",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13311"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 123,
        "deep_read_prefetched": 15,
        "fetch_error_count": 2,
        "counts_by_l2": {
          "A1": 10,
          "A2": 17,
          "A3": 13,
          "B1": 28,
          "B2": 6,
          "C1": 22,
          "C2": 27
        },
        "main_count": 12,
        "p2_count": 31,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-14",
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "top3_takeaways": [
        "MoE 确定性收集｜Megatron-LM 改用 Slot Map 替换原子加，GB300 消除推理漂移。",
        "FlashInfer FP8｜Cake 五级流水线在 B200 较 BF16 SDPA 最高快 1.41x。",
        "cuDNN FP8 解码｜FlashInfer 补齐动态反量化缩放，SM100 免重建 CUDA Graph。"
      ],
      "main_event_ids": [
        "evt-20261214-b1-4e612eb1",
        "evt-20261214-a2-2245f9d7",
        "evt-20261214-a2-d89a5231",
        "evt-20261214-b1-72db7f98",
        "evt-20261214-a2-a8ee0e35",
        "evt-20261214-b1-b7aab0af",
        "evt-20261214-a2-90049f33",
        "evt-20261214-a1-334cf774",
        "evt-20261214-b1-3a4b2c96",
        "evt-20261214-a1-b39f685c",
        "evt-20261214-b1-70c5d4c9",
        "evt-20261214-a1-da3c4284"
      ],
      "p2_items": [
        {
          "one_liner": "覆盖 9B 与 35B-A3B，直读 HF 配置并启用 TE CUDA Graph。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-12T00:05:40+00:00",
          "score": 7.0,
          "title": "Megatron-LM 新增 Qwen3.5 文本模型 GB200 原生预训练配方",
          "url": "https://github.com/NVIDIA/Megatron-LM/pull/10239"
        },
        {
          "one_liner": "跨调用持久化复用 GEMM 缓冲，消除端侧 Prefill 主机分配瓶颈。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-13T23:43:42+00:00",
          "score": 6.9,
          "title": "llama.cpp OpenCL 后端跨调用复用 GEMM 临时缓冲，消除端侧 Prefill 主机开销",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13256"
        },
        {
          "one_liner": "提供 NVFP4/FP8/WInt4 权重重排参考实现，支持字节级对齐校验。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-11T05:43:38+00:00",
          "score": 6.7,
          "title": "TensorRT-LLM 新增 MoE 量化权重重排参考实现，覆盖 NVFP4 与 FP8",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23656"
        },
        {
          "one_liner": "推进 Mooncake K8s 集成、控制面幂等暂停及 Mamba 权重同步修复。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-14T02:19:32+00:00",
          "score": 6.6,
          "title": "Prime-RL 开发分支密集迭代：Mooncake 传输集成与控制面幂等容错",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev33"
        },
        {
          "one_liner": "加固 gRPC 解码边界与 Logprobs 候选预算上限，防畸形帧触发 OOM。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-11T00:51:38+00:00",
          "score": 6.5,
          "title": "TensorRT-LLM 加固 gRPC 引擎客户端解码边界与会话安全校验",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23650"
        },
        {
          "one_liner": "面向 A7 架构新增 DP4A 量化 GEMM，覆盖 Q4/Q5/Q6/Q8 五种格式。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-13T21:48:26+00:00",
          "score": 6.4,
          "title": "llama.cpp OpenCL 后端为 Q4/Q5/Q6/Q8 量化格式新增 A7 DP4A GEMM 内核",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13253"
        },
        {
          "one_liner": "补齐融合 Norm 权重宽度与 F32 校验，修复窄权重模型越界及断言崩溃。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-13T21:47:27+00:00",
          "score": 6.2,
          "title": "llama.cpp 修复 OpenCL 融合 Norm/RMSNorm 窄权重越界与非 F32 断言问题",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13252"
        },
        {
          "one_liner": "新增双臂视频生成，默认开启卷积调优含 Breaking Change 需回归验证。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-13T06:01:38+00:00",
          "score": 6.1,
          "title": "TensorRT-LLM 新增 Cosmos3 Nano Sim 双臂动作驱动视频生成支持",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22907"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 59,
        "deep_read_prefetched": 0,
        "fetch_error_count": 7,
        "counts_by_l2": {
          "A1": 8,
          "A2": 14,
          "A3": 7,
          "B1": 27,
          "B2": 3,
          "C1": 0,
          "C2": 0
        },
        "main_count": 12,
        "p2_count": 8,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-13",
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "top3_takeaways": [
        "Agent RL 树状训练｜MiniMax Tree-MSA 兼容 CP/稀疏注意力，省 25%–83% token。",
        "Vera Rubin 预训练｜TorchTitan 实测 MoE 预训练达初期 GB300 的 4 倍，优化已合入上游。",
        "BraidKV 分级缓存｜按带宽预算切分 HBM/DRAM/SSD，GPU Stall 最高降 90.7%。"
      ],
      "main_event_ids": [
        "evt-20261213-c2-52b388ff",
        "evt-20261213-b1-1fca04a7",
        "evt-20261213-c2-230546b5",
        "evt-20261213-c2-8921d6cf",
        "evt-20261213-b2-48363ff3",
        "evt-20261213-a2-23e820ef",
        "evt-20261213-c2-8150aa23",
        "evt-20261213-b1-fb04f3e3",
        "evt-20261213-c2-bcb87a8b",
        "evt-20261213-a2-68aef3e3",
        "evt-20261213-b1-889e4fb4",
        "evt-20261213-b1-7316597b"
      ],
      "p2_items": [
        {
          "one_liner": "类 PyTorch 编译插件无侵入接入 vLLM/SGLang，已实测 14 种 KV 优化。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T07:06:27+00:00",
          "score": 7.6,
          "title": "KVCC：面向生产推理引擎的 KV Cache 优化编译插件",
          "url": "https://arxiv.org/abs/2612.16243"
        },
        {
          "one_liner": "orjson 换为 meteorjson，废弃旧流式接口并停支 Python 3.10。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-12T00:27:42+00:00",
          "score": 7.5,
          "title": "LangGraph SDK 0.4.17 与 SQLite Checkpointer 3.2.0",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.17"
        },
        {
          "one_liner": "gfx942 路由至 Triton W4A16 反量化并补齐截断 SwiGLU，修启动崩溃。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-12T10:48:20+00:00",
          "score": 7.4,
          "title": "SGLang 修复 AMD MI300X/MI325X 运行 MXFP4 MoE 报错",
          "url": "https://github.com/sgl-project/sglang/pull/50797"
        },
        {
          "one_liner": "128K KV 降至 BF16 的 19.6%–27.6%，尚缺融合 Decode Kernel。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T09:12:16+00:00",
          "score": 7.3,
          "title": "Trans-KV：稠密与 MoE 异构长上下文无校准流式 KV 量化",
          "url": "https://arxiv.org/abs/2612.16389"
        },
        {
          "one_liner": "为 GEMM/NVFP4 声明只读操作数，自动检测 PDL 内存依赖竞态。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-11T19:06:37+00:00",
          "score": 7.2,
          "title": "FlashInfer 基于静态操作数声明构建自动化 PDL 依赖测试",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/8127"
        },
        {
          "one_liner": "泛化 ACP 模型发现，新增默认会话预算上限并适配自托管 GitLab。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-12T19:52:00+00:00",
          "score": 7.0,
          "title": "OpenHands v1.54.0：泛化 ACP Provider 与会话预算管控",
          "url": "https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0"
        },
        {
          "one_liner": "探索与 GPU 评测池分离并以投机前缀链验证，摘要未披露实测加速比。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T06:36:18+00:00",
          "score": 6.6,
          "title": "FleetRSI：Agent-GPU 解耦的推理引擎递归自进化调优",
          "url": "https://arxiv.org/abs/2612.16214"
        },
        {
          "one_liner": "支持 16 MiB 外部嵌入输入，但缺前置 PR 且暂不支持 PD 分离。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-10T12:16:39+00:00",
          "score": 6.5,
          "title": "TensorRT-LLM PR#22844：trtllm-serve 支持 prompt_embeds",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22844"
        },
        {
          "one_liner": "开发快照引入 Copy-Engine All-to-All 与 FP8 专家，暂缺基准。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-11T21:19:53+00:00",
          "score": 6.4,
          "title": "prime-rl 开发版推进 MoE Copy-Engine All-to-All 与 FP8",
          "url": "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev26"
        },
        {
          "one_liner": "新增多卡协同控制通道与超时清理，尚无 Pipeline 接入且单会话独占。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-10T07:58:41+00:00",
          "score": 5.9,
          "title": "TensorRT-LLM PR#21831：VisualGen 引擎侧流式会话原型",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/21831"
        },
        {
          "one_liner": "b13190 起移除 Intel Mac 预编译构建，旧桌面端需自行编译。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-11T11:33:09+00:00",
          "score": 5.4,
          "title": "llama.cpp 停止发布 macOS x64（Intel）CPU 预编译包",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13190"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 80,
        "deep_read_prefetched": 8,
        "fetch_error_count": 0,
        "counts_by_l2": {
          "A1": 4,
          "A2": 12,
          "A3": 12,
          "B1": 28,
          "B2": 5,
          "C1": 2,
          "C2": 17
        },
        "main_count": 12,
        "p2_count": 11,
        "archived_today_count": 0
      }
    },
    {
      "edition_date": "2026-12-12",
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "top3_takeaways": [
        "GPT-6.3 Astra 发布｜Agentic 编程单任务压至 $4.40（竞品 1/10），升级原生音视频重采样。",
        "SM10x Prefill 修复｜FlashInfer 修复长 KV 未触发 cuDNN Split-KV 的 8 倍回退。",
        "prime-rl Muon 优化｜全量 Offload 让 48×H200 256k MoE 吞吐翻倍、显存直降 26%。"
      ],
      "main_event_ids": [
        "evt-20261212-c1-a47ac85a",
        "evt-20261212-a2-e3b2bae7",
        "evt-20261212-b1-249c5b56",
        "evt-20261212-a2-a8e9d152",
        "evt-20261212-b1-fa8fee78",
        "evt-20261212-c2-65ed9d23",
        "evt-20261211-a3-269b1338",
        "evt-20261212-a1-61853836",
        "evt-20261212-a1-f100a909",
        "evt-20261212-b1-e683a891",
        "evt-20261212-c2-fa69ae87",
        "evt-20261212-b2-508db3cf"
      ],
      "p2_items": [
        {
          "one_liner": "寄存器直存 Epilogue 与行归一化折叠，削减 GB300/Rubin 长文访存开销。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-11T06:31:07+00:00",
          "score": 8.0,
          "title": "FlashInfer 优化 SM10x 原生 FP8 Sparse MLA Epilogue 与 Decode 调度",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10282"
        },
        {
          "one_liner": "按行切块流水拉取，将超大稀疏表同步暂存显存锁死在每卡 2×1 GiB。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-11T22:14:39+00:00",
          "score": 8.0,
          "title": "TorchTitan 引入 RL 权重拉取固定双缓冲读取器，暂存显存上限锁死 2×1 GiB",
          "url": "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6656"
        },
        {
          "one_liner": "全线弃用 Python 3.10 与 v3 事件流，替换 orjson 并修复并发竞态。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-12T00:30:23+00:00",
          "score": 8.0,
          "title": "LangGraph 1.3.1–1.3.3 与 SDK 更新：放弃 Python 3.10、切换 meteorjson 并弃用 v3 事件流",
          "url": "https://github.com/langchain-ai/langgraph/releases/tag/1.3.3"
        },
        {
          "one_liner": "按前向调度行切片拷贝降显存，但父失败不再单独报子序列错需适配。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-12T06:15:37+00:00",
          "score": 7.9,
          "title": "TensorRT-LLM 优化多模态 Embedding 前向行切片并变更 PD 分离报错语义",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/22856"
        },
        {
          "one_liner": "用信念状态过滤改写 Skill，RL 达 ALFWorld 98.8% 且已开源。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-09T19:00:00+00:00",
          "score": 7.9,
          "title": "B-MEM：基于显式信念状态的 Agent 技能筛选与过程记忆适配",
          "url": "https://arxiv.org/abs/2612.16400"
        },
        {
          "one_liner": "将 MI355X 集合通信卸载至硬件 DMA，释放原被占用的 25% 计算单元。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-10T00:00:00+00:00",
          "score": 7.8,
          "title": "AMD 为 PyTorch LLM 训练引入基于 SDMA/DMA 的 RCCL 通信机制",
          "url": "https://rocm.blogs.amd.com/software-tools-optimization/rccl-sdma-pytorch/README.html"
        },
        {
          "one_liner": "GNN 耦合可微交流潮流求解器，千站电网过载降 31% 且提速 2–3 数量级。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-11T14:59:34+00:00",
          "score": 7.8,
          "title": "Google DeepMind 提出 CANOS-PST 与 CANOS-Switch：毫秒级物理约束电网拥塞调度",
          "url": "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/"
        },
        {
          "one_liner": "默认切 GPT-6.3 Astra 并支持 Bedrock/Vertex AI，注意 CI 漂移。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-11T23:28:18+00:00",
          "score": 7.7,
          "title": "OpenAI Codex CLI 0.177.3：默认模型切换为 GPT-6.3 Astra 并适配 Bedrock 与 Vertex AI",
          "url": "https://github.com/openai/codex/releases/tag/rust-v0.177.3"
        },
        {
          "one_liner": "融合 Muon 更新削减 Launch 开销并早释显存，覆盖 GH200 至 Rubin。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-12T06:11:22+00:00",
          "score": 7.7,
          "title": "PyTorch 主干为 Muon 优化器合入 Multi-Tensor (foreach) 支持并优化峰值显存",
          "url": "https://github.com/pytorch/pytorch/releases/tag/trunk%2F19394371eea21c2fa0ca0dfae91f72fc628e9ac4"
        },
        {
          "one_liner": "打通 Rubin 稀疏 MLA Decode 7 类核函数，但当前仍慢于基线约 30%。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-11T21:20:19+00:00",
          "score": 7.6,
          "title": "FlashInfer 为 SM107a（Rubin）新增 DeepSeek-V3.2 Sparse MLA Decode 后端",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10323"
        },
        {
          "one_liner": "隔离 VM 叠加确定性崩溃与双 Agent 防作弊门控，发现 17 个高危漏洞。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-11T00:00:00+00:00",
          "score": 7.6,
          "title": "OpenAI × Mozilla 披露 GPT-6 Cyber 实战：3 周检出 Firefox 146 个漏洞",
          "url": "https://openai.com/business/customer-stories/mozilla-firefox-security"
        },
        {
          "one_liner": "算子内通过 LCG 实时解压 1–3 bit 种子为 FP4，降低显存带宽瓶颈。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-10T03:55:48+00:00",
          "score": 7.5,
          "title": "FlashInfer SM12x 后端新增 PRQ/NRV 1–3 bit 种子压缩权重 GEMM 与 MoE",
          "url": "https://github.com/flashinfer-ai/flashinfer/pull/10554"
        },
        {
          "one_liner": "预初始化复用 RDMA 句柄，降低 RL 权重同步与 PD 分离 KV 传输控制延迟。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-12T01:27:34+00:00",
          "score": 7.5,
          "title": "PyTorch 分布式 Transport 为 NIXL 新增 Prepared Batches 句柄复用以降低准备开销",
          "url": "https://github.com/pytorch/pytorch/releases/tag/viable%2Fstrict%2F1797054684"
        },
        {
          "one_liner": "将会话校验下沉至协议层，四项基准噪声测试误提交率由 0.27+ 归零。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-10T15:40:47+00:00",
          "score": 7.5,
          "title": "ACP 协议：以持久化句柄与确定性边界治理 MCP/A2A 语义误提交",
          "url": "https://arxiv.org/abs/2612.16953"
        },
        {
          "one_liner": "适配 GB300 16-CTA 集群化算子，上线前需核验快数学下缩放精度。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-09T16:13:39+00:00",
          "score": 7.4,
          "title": "TensorRT-LLM 集成 SM103 架构融合 Norm 与 mHC 集群化算子",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23296"
        },
        {
          "one_liner": "引入 AscendC 原生 GDN 算子与 FP32 累加修正，升级后需重跑精度回归。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-12T03:03:07+00:00",
          "score": 7.4,
          "title": "vllm-ascend 优化昇腾 310P GDN Prefill 算子并修复掩码与数值精度",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/17640"
        },
        {
          "one_liner": "KV Cache 留 HBM、专家放 HBF，利用层间空闲带宽 GPU 自主预迁专家。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T17:15:23+00:00",
          "score": 7.4,
          "title": "HBFetch：面向大容量 MoE 单卡推理的 HBF-HBM 异构内存调度架构",
          "url": "https://arxiv.org/abs/2612.17137"
        },
        {
          "one_liner": "编译期上界与 -INF 预填消除寄存器溢出，Radeon 核显挽回 19–27% 吞吐。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-09T05:20:38+00:00",
          "score": 7.3,
          "title": "llama.cpp Vulkan 后端优化融合 Top-K MoE 专家选择，消除高专家数回退",
          "url": "https://github.com/ggml-org/llama.cpp/pull/33170"
        },
        {
          "one_liner": "局部编译融合 Decode 小算子缝隙覆盖主流模型，关联诊断降延约 2.9%。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-12T02:31:28+00:00",
          "score": 7.3,
          "title": "TorchTitan 默认开启 Post-Attention 残差与 FFN Norm 局部编译融合",
          "url": "https://github.com/pytorch/torchtitan/pull/5740"
        },
        {
          "one_liner": "角色私有池加协作图谱防串台，MARBLE/G-Memory 均分领先 5.69。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T17:09:35+00:00",
          "score": 7.3,
          "title": "RoMem：面向多智能体系统的角色私有记忆与协作轨迹图谱",
          "url": "https://arxiv.org/abs/2612.17124"
        },
        {
          "one_liner": "支持复用已有沙箱发起新对话降低冷启开销，补齐团队组织级归因管控。",
          "primary_l1": "L1-A",
          "primary_l2": "A3",
          "published_at": "2026-12-10T16:09:36+00:00",
          "score": 7.2,
          "title": "OpenHands v1.52.0：强化团队会话归因、沙箱工作区复用与统一扩展市场",
          "url": "https://github.com/OpenHands/OpenHands/releases/tag/v1.52.0"
        },
        {
          "one_liner": "CC-Gittins 仅耗 30% 预算即达 82%–100% 路由帕累托精确率。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T18:12:47+00:00",
          "score": 7.2,
          "title": "AgentOpt v0.2：多角色 Agent 工作流的质量-成本帕累托模型选型优化",
          "url": "https://arxiv.org/abs/2612.17228"
        },
        {
          "one_liner": "改 16×16 Tile 消 300 次寄存器溢出并补 INT8 点积，正式启用矩阵加速。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-10T10:22:44+00:00",
          "score": 7.1,
          "title": "llama.cpp 为 Intel Alchemist（Xe1）独显启用 Vulkan coopmat 矩阵加速",
          "url": "https://github.com/ggml-org/llama.cpp/pull/32706"
        },
        {
          "one_liner": "避免大型 Split Scan 退化单块循环，单批省 11ms 且 P90 QPS +2.1%。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-12T02:11:59+00:00",
          "score": 7.1,
          "title": "PyTorch Inductor 禁止将 Split Scan 合入 Combo Kernel，推荐训练 P90 QPS 提升 2.1%",
          "url": "https://github.com/pytorch/pytorch/releases/tag/viable%2Fstrict%2F1797058917"
        },
        {
          "one_liner": "策略编译为确定性自动机，100% 拦截纯提示词护栏 16.6%–60% 违规。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-10T16:54:38+00:00",
          "score": 7.1,
          "title": "基于确定性在线自动机的多 Agent 嵌套控制流与数据作用域强约束",
          "url": "https://arxiv.org/abs/2612.17087"
        },
        {
          "one_liner": "基于 .sock 与文件锁实现多模型本地常驻守护进程，完善端侧服务化。",
          "primary_l1": "L1-A",
          "primary_l2": "A2",
          "published_at": "2026-12-10T17:19:22+00:00",
          "score": 7.0,
          "title": "llama.cpp 发布 b13177：llama-server 新增基于 Unix Socket 的 Service 常驻模式",
          "url": "https://github.com/ggml-org/llama.cpp/releases/tag/b13177"
        },
        {
          "one_liner": "两阶段轨迹模仿规避长跳失真，Wan2.1/Qwen-Image 4 步追平 DMD。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-09T18:29:36+00:00",
          "score": 7.0,
          "title": "π²-Flow：基于跳跃课程与轨迹模仿的 1-2 步扩散模型高效蒸馏",
          "url": "https://arxiv.org/abs/2612.15428"
        },
        {
          "one_liner": "锚点校准稀疏漂移，H100 局部编辑提速 2.35x、叠时间缓存 4.37x。",
          "primary_l1": "L1-C",
          "primary_l2": "C2",
          "published_at": "2026-12-09T19:00:00+00:00",
          "score": 6.8,
          "title": "SLICE：面向局部图像编辑的免训练上下文感知稀疏推理",
          "url": "https://arxiv.org/abs/2612.16694"
        },
        {
          "one_liner": "解锁严格 ZeroMQ 多进程后处理并去 Pickle，待系列后续 PR 合齐。",
          "primary_l1": "L1-A",
          "primary_l2": "A1",
          "published_at": "2026-12-11T09:07:39+00:00",
          "score": 6.7,
          "title": "TensorRT-LLM 补齐 v1 引擎严格 ZeroMQ 协议模式下的服务化链路缺口",
          "url": "https://github.com/NVIDIA/TensorRT-LLM/pull/23353"
        },
        {
          "one_liner": "开源 Lean 4 校验协议，消融证实复杂提示未赢 Maj@8、收益仅在并行降延。",
          "primary_l1": "L1-C",
          "primary_l2": "C1",
          "published_at": "2026-12-10T16:43:56+00:00",
          "score": 6.4,
          "title": "CG-Lateral：接入 Lean 4 校验的多智能体推理协议与同预算负面消融",
          "url": "https://arxiv.org/abs/2612.17067"
        },
        {
          "one_liner": "修复原地修改别名张量与副作用算子共存时 torch.compile 的元数据崩溃。",
          "primary_l1": "L1-B",
          "primary_l2": "B1",
          "published_at": "2026-12-12T01:09:38+00:00",
          "score": 6.3,
          "title": "PyTorch AOTAutograd 修复合成基元数据丢失 Effect Token 导致的训练图编译报错",
          "url": "https://github.com/pytorch/pytorch/releases/tag/viable%2Fstrict%2F1797053216"
        },
        {
          "one_liner": "补充昇腾双卡二级休眠唤醒与逐层 IPC 权重热更新的一致性 CI 回归。",
          "primary_l1": "L1-B",
          "primary_l2": "B2",
          "published_at": "2026-12-10T03:35:55+00:00",
          "score": 6.0,
          "title": "vllm-ascend 新增 Step-5 VL 多模态模型 TP2 非打包 IPC 权重更新测试",
          "url": "https://github.com/vllm-project/vllm-ascend/pull/24224"
        }
      ],
      "proposals": [],
      "stats": {
        "window_hours": 72,
        "raw_fetched_count": 124,
        "deep_read_prefetched": 15,
        "fetch_error_count": 0,
        "counts_by_l2": {
          "A1": 8,
          "A2": 18,
          "A3": 17,
          "B1": 28,
          "B2": 9,
          "C1": 16,
          "C2": 28
        },
        "main_count": 12,
        "p2_count": 32,
        "archived_today_count": 0
      }
    },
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
    "evt-20270102-a2-a0040725": {
      "event_id": "evt-20270102-a2-a0040725",
      "canonical_title": "llama.cpp 引入多拓扑图 Arena 缓存，避免 Speculative Decoding 重复捕获 CUDA Graph",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "llama.cpp 引入按计算图拓扑缓存的独立图 Arena（最多 16 组），配合子调度器共享主计算缓冲区，解决 Speculative Decoding 与多序列混批下因 batch 形状频繁变化引发的图重建与 CUDA Graph 重捕获开销。",
      "key_facts": [
        "采用 LRU 策略最多缓存 16 组最近使用的计算图拓扑，避免批形状波动触发全图重建与重切分。",
        "小于标准 ubatch 的拓扑分配子调度器并复用主计算缓冲区，在预留空间内不触发显存重分配。",
        "减少 Speculative Decoding 变长验证与混合内存场景下的 CUDA Graph 重复捕获次数。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "切中 llama.cpp 动态混批与投机解码频繁重捕获 CUDA Graph 的运行时痛点，共享主缓冲区设计对显存占用非常克制。",
      "tech_tags": [
        "llama.cpp",
        "CUDA Graph",
        "Speculative Decoding",
        "计算图调度"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/pull/31156"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "llama.cpp 引入多拓扑图 Arena 缓存，避免 Speculative Decoding 重复捕获 CUDA Graph",
          "summary": "llama.cpp 引入按计算图拓扑缓存的独立图 Arena（最多 16 组），配合子调度器共享主计算缓冲区，解决 Speculative Decoding 与多序列混批下因 batch 形状频繁变化引发的图重建与 CUDA Graph 重捕获开销。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/pull/31156"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-b1-d5959388": {
      "event_id": "evt-20270102-b1-d5959388",
      "canonical_title": "TorchTitan 修复 DeepSeek V3 FP8 权重转 DCP 静默丢缩放因子问题",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "TorchTitan 离线 HF 转 DCP 工具此前复制 DeepSeek V3 FP8 权重时未乘 block scale，会静默产出错误权重；该 PR 复用训练侧 FP8 量化读取器并统一校验分片头与索引，缺失缩放因子或未开启量化开关时立即报错。",
      "key_facts": [
        "新增 --from_quantized 开关，离线转换直接复用训练侧 FP8 量化读取路径。",
        "DeepSeek V3 FP8 与稠密权重同名同形，现由统一校验检查分片头与索引中的缩放因子。",
        "实测转换后权重、训练 Loss 及梯度范数与 CPU 直接加载 FP8 检查点完全一致。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "封堵了 DeepSeek V3 FP8 离线转 DCP 的静默精度损坏漏洞，相关转换流水线应优先升级并显式传入 --from_quantized。",
      "tech_tags": [
        "TorchTitan",
        "FP8",
        "DeepSeek V3",
        "Checkpoint",
        "DCP"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/pull/6990"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "TorchTitan 修复 DeepSeek V3 FP8 权重转 DCP 静默丢缩放因子问题",
          "summary": "TorchTitan 离线 HF 转 DCP 工具此前复制 DeepSeek V3 FP8 权重时未乘 block scale，会静默产出错误权重；该 PR 复用训练侧 FP8 量化读取器并统一校验分片头与索引，缺失缩放因子或未开启量化开关时立即报错。",
          "urls": [
            "https://github.com/pytorch/torchtitan/pull/6990"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-c2-b40c717f": {
      "event_id": "evt-20270102-c2-b40c717f",
      "canonical_title": "Derail, Then Repair：揭露 Chat Template 虚增 Base 模型 RLVR 收益的评测陷阱",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "系统揭示 RLVR 后训练的常见评测失真：直接给未对齐 Base 模型套用 Chat Template 会令 MATH-500 暴跌 11–26 pp，导致 RL 早期仅靠修复格式崩溃就虚增了账面推理收益。",
      "key_facts": [
        "Qwen2.5-Math-1.5B-Base 套用 Chat Template 后 MATH-500 从 61.5% 骤降至 34.8%。",
        "6 款 Qwen Base 模型（1.5B–8B）在训练采样配置下均出现 11–26 pp 的模板惩罚。",
        "Qwen3-1.7B-Base 对比显示 Chat Template 下熵降幅高约 4 倍，主要来自早期格式纠偏而非新推理能力。"
      ],
      "paper_deep_dive": {
        "pain_point": "大量 RLVR 数学后训练直接将未经对话对齐的 Base 模型塞进 Chat Template 训练并同口径报分，把修复格式崩溃误记为 RL 推理跃升。",
        "core_method": "提出三段式归因拆解：基座提示词惩罚、中性提示词下的公平 RL 净收益、以及训练后模型的残余提示词效应。",
        "key_metrics": "跨 6 个 Qwen Base 模型（1.5B–8B）Chat Template 造成 11–26 pp 掉点；Qwen2.5-Math-1.5B-Base 从 61.5% 跌至 34.8%。",
        "open_source": "论文摘要未提供开源仓库链接"
      },
      "l1_verdict": "一线后训练团队的必读避坑指南：复盘任何 Base 模型 RLVR 暴涨 20+ 分的报告前，务必先用中性 Plain Prompt 重测基座真实基线。",
      "tech_tags": [
        "RLVR",
        "Post-Training",
        "Chat Template",
        "评测方法论"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.49352"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "Derail, Then Repair：揭露 Chat Template 虚增 Base 模型 RLVR 收益的评测陷阱",
          "summary": "系统揭示 RLVR 后训练的常见评测失真：直接给未对齐 Base 模型套用 Chat Template 会令 MATH-500 暴跌 11–26 pp，导致 RL 早期仅靠修复格式崩溃就虚增了账面推理收益。",
          "urls": [
            "https://arxiv.org/abs/2612.49352"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-a2-9b503fa0": {
      "event_id": "evt-20270102-a2-9b503fa0",
      "canonical_title": "FlashInfer 收紧 BF16 Batched GEMM 输出布局与 16 字节对齐校验（Breaking Change）",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "FlashInfer 修复 BF16 Batched GEMM 后端对非连续输出视图和未对齐地址缺乏校验的隐患，在所有后端分发及自动选核前强制校验输出连续性与 16 字节操作数对齐，违规输入将直接抛出 ValueError。",
      "key_facts": [
        "Breaking Change：从宽分配张量切片出的行填充输出视图及非连续输出（含默认 cuDNN 后端）将统一报错拒绝。",
        "分发前强制校验 A/B 及输出张量的 16 字节地址对齐，并在报错中明确指出违规操作数。",
        "合法对齐的偏移视图与列主序 B 矩阵保持兼容，消除 CUTLASS 与 cuDNN 路径下潜在的静默访存错误。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "高影响 Breaking Change：升级 FlashInfer 前务必排查上层框架是否向 BF16 Batched GEMM 传入非连续切片输出或未对齐张量，防止线上直接抛异常。",
      "tech_tags": [
        "FlashInfer",
        "BF16",
        "GEMM",
        "CUTLASS",
        "cuDNN",
        "Breaking Change"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10525"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "FlashInfer 收紧 BF16 Batched GEMM 输出布局与 16 字节对齐校验（Breaking Change）",
          "summary": "FlashInfer 修复 BF16 Batched GEMM 后端对非连续输出视图和未对齐地址缺乏校验的隐患，在所有后端分发及自动选核前强制校验输出连续性与 16 字节操作数对齐，违规输入将直接抛出 ValueError。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10525"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-c2-98e19f42": {
      "event_id": "evt-20270102-c2-98e19f42",
      "canonical_title": "C3P：面向局部注意力 Decoder 的精确算子裁剪 Prefill 加速（已验证接入 vLLM）",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "提出免训练、无校准的精确依赖锥 Prefill 裁剪算法（C3P），逆向追踪首 Token logits 与后续 Decode KV Cache 必读状态并删减冗余计算，在 A100 和 vLLM 上将 Mistral-7B Prefill 延迟降低至多 10.6%。",
      "key_facts": [
        "实数算术下与原始 Prefill 数学完全等价，并证明其为仅删减原算子的最小调度方案。",
        "A100 BF16 Mistral-7B 相比已启用末层切片的 FlashAttention-2 基线降低至多 10.6% TTFT。",
        "已在 vLLM 中验证一致收益，并可扩展至混合注意力与 MoE 模型，长输入下收益进一步扩大。"
      ],
      "paper_deep_dive": {
        "pain_point": "Sliding-Window 等局部注意力模型在 Prefill 阶段计算大量既不影响首 Token logits、也不会被后续 Decode KV Cache 读取的无效状态，白白推高 TTFT。",
        "core_method": "从目标 logits 与后续 Decode 必读 KV Cache 状态反向追踪因果依赖，构建精确依赖锥并仅执行该子图，同时给出逐层保留 Token 数的闭式解。",
        "key_metrics": "A100 BF16 Mistral-7B Prefill 延迟较带末层切片的 FlashAttention-2 最高降 10.6%，vLLM 服务内实测保持一致。",
        "open_source": "摘要未给出独立仓库链接，但已验证兼容 vLLM"
      },
      "l1_verdict": "完全无损、免训练且给出最小依赖下界的即插即用 TTFT 优化，长上下文 Sliding-Window、Hybrid Attention 与 MoE 服务团队可直接照方评估接入 vLLM。",
      "tech_tags": [
        "Prefill 优化",
        "KV Cache",
        "vLLM",
        "MoE",
        "TTFT"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.50232"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "C3P：面向局部注意力 Decoder 的精确算子裁剪 Prefill 加速（已验证接入 vLLM）",
          "summary": "提出免训练、无校准的精确依赖锥 Prefill 裁剪算法（C3P），逆向追踪首 Token logits 与后续 Decode KV Cache 必读状态并删减冗余计算，在 A100 和 vLLM 上将 Mistral-7B Prefill 延迟降低至多 10.6%。",
          "urls": [
            "https://arxiv.org/abs/2612.50232"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-a1-820249bf": {
      "event_id": "evt-20270102-a1-820249bf",
      "canonical_title": "TensorRT-LLM 支持稀疏 KV Cache Offload 场景下运行 MTP Speculative Decoding",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "TensorRT-LLM 合并 PR#23092，解除稀疏 KV Cache Offload 对 Speculative Decoding 的限制，使 PD 分离架构的 Decode 节点可在 GLM-5.2（DSA）与 DeepSeek-V4 上开启单模型 MTP 线性链投机解码。",
      "key_facts": [
        "针对 D 个草稿 Token，验证步为每个请求输入 1+D 个独立执行 Top-K 选择的 Query Token，写入全量 KV 后仅保留被接受前缀。",
        "稀疏写入索引扩展至在途单元维度，开启 MTP 后支持按单元独立寻址，同时兼容未开启场景。",
        "启动显存校验要求为每个请求预留 (1+D)*K 个独立历史单元及全部在途写入空间，部署时需按草稿步长重算显存预算。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "打通 PD 分离 + 稀疏 KV Offload + MTP 三项关键能力组合，但引入额外显存预留开销且暂无端到端加速比数据，上线需重点校验 OOM 边界。",
      "tech_tags": [
        "TensorRT-LLM",
        "MTP",
        "Speculative Decoding",
        "KV Cache",
        "DeepSeek-V4",
        "GLM-5.2"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/23092"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "TensorRT-LLM 支持稀疏 KV Cache Offload 场景下运行 MTP Speculative Decoding",
          "summary": "TensorRT-LLM 合并 PR#23092，解除稀疏 KV Cache Offload 对 Speculative Decoding 的限制，使 PD 分离架构的 Decode 节点可在 GLM-5.2（DSA）与 DeepSeek-V4 上开启单模型 MTP 线性链投机解码。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/23092"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-b2-4db9503f": {
      "event_id": "evt-20270102-b2-4db9503f",
      "canonical_title": "vllm-ascend 为昇腾 950（A5）合入 DeepSeek-V4 MXFP4 Indexer KV Cache 并统一 CANN 封装算子路径",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "vllm-ascend 面向昇腾 950 为 DeepSeek-V4 新增可选 MXFP4 Indexer KV Cache，将单行 K 缓存由 132 B 压缩至 68 B，并把 A5 的 FP8 与 MXFP4 Indexer 统一至 CANN 封装算子路径；因当前仍按既有 KV Page 分桶填充，总 KV 容量暂未同步增长。",
      "key_facts": [
        "通过 indexer_kv_dtype=mxfp4 启用后，K 行由 64 B FP4（E2M1）与 4 B E8M0 缩放因子组成，从 132 B 降至 68 B。",
        "A5 平台 Indexer 的 FP8 与 MXFP4 均已统一切换至 CANN 封装算子路径，A2/A3 硬件仍保留树内 INT8 实现。",
        "KV Page 仍填充对齐既有分桶（4,224 B / 16,896 B），当前版本暂未增加总 KV 容量。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "昇腾 A5 率先打通 DeepSeek-V4 MXFP4 Indexer 与 CANN 封装算子主线协同，但 KV Page 分桶填充尚未调整，升级后暂勿预期总 KV 容量提升。",
      "tech_tags": [
        "Ascend 950",
        "vllm-ascend",
        "CANN",
        "MXFP4",
        "DeepSeek-V4",
        "KV Cache"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/24279"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "vllm-ascend 为昇腾 950（A5）合入 DeepSeek-V4 MXFP4 Indexer KV Cache 并统一 CANN 封装算子路径",
          "summary": "vllm-ascend 面向昇腾 950 为 DeepSeek-V4 新增可选 MXFP4 Indexer KV Cache，将单行 K 缓存由 132 B 压缩至 68 B，并把 A5 的 FP8 与 MXFP4 Indexer 统一至 CANN 封装算子路径；因当前仍按既有 KV Page 分桶填充，总 KV 容量暂未同步增长。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/24279"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-c2-a0fd518d": {
      "event_id": "evt-20270102-c2-a0fd518d",
      "canonical_title": "State Writing：免训练的 Flow-Map 投机采样提速方案（Qwen3-8B 实测 6.5x）",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "针对 Flow-Map/扩散语言模型在 Speculative Decoding 中端点分布按位置分解、导致验证树分支无法互为条件的瓶颈，提出 State Writing 回写机制，无需重训即在 Qwen3-8B 上实现最高 6.5x 加速。",
      "key_facts": [
        "将已选前缀 Token 回写输入状态并重置其余位置为噪声，使最优去噪器多步调用精确收敛至条件分布。",
        "消除验证树同层分支的重复子节点，Qwen3-8B Speculative Decoding 实测获最高 6.5x 加速。",
        "无需修改权重或重训，现有开源 Flow-Map 模型原生具备该条件生成能力。"
      ],
      "paper_deep_dive": {
        "pain_point": "Flow-Map 草稿模型单次前向的端点分布按位置独立分解，导致投机采样验证树各分支产出重复子节点，增加调用也难以抬高接受率。",
        "core_method": "提出 State Writing：将选定前缀 Token 写回连续状态并把其余位置重置为噪声后执行下次去噪，理论上证明最优去噪器可逐位置返回精确条件分布。",
        "key_metrics": "在 Qwen3-8B 投机采样中应用验证树前缀 State Writing，零训练取得最高 6.5x 推理加速。",
        "open_source": "论文摘要未提供开源仓库链接"
      },
      "l1_verdict": "零训练打通扩散/Flow-Map 模型充当投机采样 Drafter 的条件依赖死结，建议探索非自回归草稿加速的推理引擎团队重点验证其端到端收益与树构建开销。",
      "tech_tags": [
        "Speculative Decoding",
        "Flow-Map",
        "Diffusion LLM",
        "推理加速"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.49495"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "State Writing：免训练的 Flow-Map 投机采样提速方案（Qwen3-8B 实测 6.5x）",
          "summary": "针对 Flow-Map/扩散语言模型在 Speculative Decoding 中端点分布按位置分解、导致验证树分支无法互为条件的瓶颈，提出 State Writing 回写机制，无需重训即在 Qwen3-8B 上实现最高 6.5x 加速。",
          "urls": [
            "https://arxiv.org/abs/2612.49495"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-a2-345d1599": {
      "event_id": "evt-20270102-a2-345d1599",
      "canonical_title": "llama.cpp b13886 为 Q4_K / Q5_K MoE 专家新增 CUDA 专用 MMQ 算子",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "llama.cpp 在 b13886 发布针对 Q4_K 与 Q5_K MoE 专家的 CUDA 专用 MMQ 算子，绕过 Shared Memory 权重中转并采用 SM 持久化线程块与计算访存流水线，在不改动 GGUF 格式的前提下提升稀疏路由 Prefill 效率。",
      "key_facts": [
        "权重直接从显存按 Tensor Core 片段序加载至寄存器，仅激活值经 Shared Memory，消除稀疏专家低列利用率瓶颈。",
        "每 SM 运行持久化线程块，重叠执行下一 K 步加载与当前 MMA，支持融合 GLU 门控及 F32/BF16 输出。",
        "保持原 GGUF 布局免加载转换；在 Ampere 与 DGX Spark 上当 token>24 且单专家权重≤16 MiB 时自动启用。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击稀疏 MoE 在通用 MMQ 下共享内存搬运空转的内核瓶颈且免转格式，端侧与 DGX Spark 部署 Q4_K/Q5_K MoE 建议跟进实测。",
      "tech_tags": [
        "llama.cpp",
        "MoE",
        "MMQ",
        "CUDA",
        "Q4_K/Q5_K"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/pull/36297",
        "https://github.com/ggml-org/llama.cpp/releases/tag/b13886"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "llama.cpp b13886 为 Q4_K / Q5_K MoE 专家新增 CUDA 专用 MMQ 算子",
          "summary": "llama.cpp 在 b13886 发布针对 Q4_K 与 Q5_K MoE 专家的 CUDA 专用 MMQ 算子，绕过 Shared Memory 权重中转并采用 SM 持久化线程块与计算访存流水线，在不改动 GGUF 格式的前提下提升稀疏路由 Prefill 效率。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/pull/36297",
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13886"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-c1-52f102c4": {
      "event_id": "evt-20270102-c1-52f102c4",
      "canonical_title": "Fenjue & Sharinga：基于原生 SGLang 的 DeepSeek-V4.1-Flash 零侵入极速推理与自演进引擎",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "在原生 SGLang 上零侵入优化 DeepSeek-V4.1-Flash 推理，消除 BS=1 单流与高并发引擎割裂。由 Agent 合成 CUDA/SASS 算子，结合稀疏 KV 剪枝与双环可验证自演进框架，实测零精度损失并大幅压缩单流上线周期。",
      "key_facts": [
        "保持 40 层基座零改动（Delta NLL = 0.0），整合 PDL 硬件中继、五分支设备突发图与双轮循环 Draft。",
        "采用精确鸽巢块最大值跳过剪枝，削减 87% 稀疏索引器 KV 得分读取，并在功率上限下执行能耗优先调度。",
        "双环可验证自演进工厂支持约 16ms 无 CUDA Graph 重捕获虚拟内存重置，跨 6 大模型家族将 BS=1 上线周期压至 1.5–3 天。"
      ],
      "paper_deep_dive": {
        "pain_point": "交互式推理与 Agent 工具链要求极致 BS=1 单流延迟，但生产环境常被迫拆开维护裸金属单流运行时与高并发通用推理引擎，适配周期长、维护成本高。",
        "core_method": "人类定义物理模型与比特精确验证契约，由 Agent 自动合成 CUDA/SASS 及引擎优化代码；在原生 SGLang 上集成 PDL 硬件中继、五分支设备突发图、双轮循环 Draft 与精确块最大值 KV 剪枝，并配套离线 X-Ray 诊断与约 16ms 驻留虚拟内存重置验证闭环。",
        "key_metrics": "DeepSeek-V4.1-Flash 40 层基座零改动且 Delta NLL = 0.0；稀疏索引器 KV 得分读取减少 87%；测试超 1,500 个 GPU 候选实现，跨 6 大模型家族将 BS=1 上线压至 1.5–3 天。",
        "open_source": "论文未提及开源仓库"
      },
      "l1_verdict": "极具前瞻性的推理系统范式（零侵入 SGLang + Agent 合成 CUDA/SASS + 无重捕获虚拟内存重置），但摘要未披露绝对延迟加速比且未开源，现阶段以架构借鉴为主。",
      "tech_tags": [
        "SGLang",
        "DeepSeek-V4.1-Flash",
        "CUDA/SASS",
        "Single-Stream Serving",
        "Sparse Attention"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.50314"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "Fenjue & Sharinga：基于原生 SGLang 的 DeepSeek-V4.1-Flash 零侵入极速推理与自演进引擎",
          "summary": "在原生 SGLang 上零侵入优化 DeepSeek-V4.1-Flash 推理，消除 BS=1 单流与高并发引擎割裂。由 Agent 合成 CUDA/SASS 算子，结合稀疏 KV 剪枝与双环可验证自演进框架，实测零精度损失并大幅压缩单流上线周期。",
          "urls": [
            "https://arxiv.org/abs/2612.50314"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-a1-f827f071": {
      "event_id": "evt-20270102-a1-f827f071",
      "canonical_title": "TensorRT-LLM 为 DeepSeek-V4 PD 分离 Decode 节点新增 Attention-DP 与 KV 预接收重叠",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "TensorRT-LLM 合并 PR#24505，为 DeepSeek-V4/V4.1 PD 分离的 Decode 节点增加 Attention-DP 支持与 KV 预接收重叠机制。在匹配的纯 GPU 配置下经 1 小时对比实测，中位 TTFT 下降 26.83%、吞吐提升 2.78%，ITL 仅增加 0.021 ms（+1.55%）。",
      "key_facts": [
        "Decode 期间可并发预接收最多 4 个请求的 KV Cache；仅在纯 GPU TP8+EP2、batch=4 且关闭 Attention-DP 时默认开启 4 槽。",
        "1 小时对比实测中位 TTFT -26.83%、吞吐 +2.78%、ITL +0.021 ms（+1.55%）；另一非匹配对照配置开启 4 槽后吞吐反降 0.97%。",
        "可通过环境变量 TRTLLM_DISAGG_GEN_PREFETCH_REQUESTS 显式覆盖预接收槽位数，设为 0 可关闭。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "本期最具生产数据支撑的 PD 分离优化，DeepSeek-V4/V4.1 部署可显著压低 TTFT，但跨拓扑开启可能倒亏吞吐，上线前须按实际并行配置压测调参。",
      "tech_tags": [
        "TensorRT-LLM",
        "PD 分离",
        "DeepSeek-V4",
        "Attention DP",
        "TTFT",
        "KV Cache"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24505"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "TensorRT-LLM 为 DeepSeek-V4 PD 分离 Decode 节点新增 Attention-DP 与 KV 预接收重叠",
          "summary": "TensorRT-LLM 合并 PR#24505，为 DeepSeek-V4/V4.1 PD 分离的 Decode 节点增加 Attention-DP 支持与 KV 预接收重叠机制。在匹配的纯 GPU 配置下经 1 小时对比实测，中位 TTFT 下降 26.83%、吞吐提升 2.78%，ITL 仅增加 0.021 ms（+1.55%）。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24505"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270102-c1-05fd2942": {
      "event_id": "evt-20270102-c1-05fd2942",
      "canonical_title": "MXFP4-BP211：面向 Blackwell 统一内存 MoE 的零开销渐进式位平面精度缩放",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-02",
      "last_active_date": "2027-01-02",
      "summary": "针对万亿 MoE 在统一内存集群下的流式带宽瓶颈，提出 MXFP4-BP211 三层渐进式位平面布局，零额外副本与 CUDA Graph 开销实现逐请求 2/3/4-bit 动态精度缩放，直接解包送入 Blackwell FP4 Tensor Core。",
      "key_facts": [
        "实测 Kimi-K3.1-Pro 96 个真实专家的块 32 无损熵下限为 3.6400 bpw，证伪了无损 2–3 bpw 压缩路线。",
        "将 OCP E2M1 转置为 64 KiB 页对齐、128 B 缓存行隔离的三层位平面，仅需 5 条 SWAR 寄存器指令与 0.52 MiB HBM 缩放表即可解包。",
        "3.04 bpw 相对 L2 误差较独立 3-bit 基线降 7.3%（支持 0-ULP 4-bit 回升）；2.04 bpw 在 GB300 NVLink-C2C 上实测 1.94x（98.0% 理论上限）。"
      ],
      "paper_deep_dive": {
        "pain_point": "在 GB300 NVLink-C2C 等统一内存集群部署 Kimi-K3.1-Pro（2.78T 总参/104B 激活、1.35 TiB 原生 MXFP4 专家）时，超半数专家需经主机内存流式搬运；无损 2–3 bpw 不可行，多精度双份存储又会击穿内存容量。",
        "core_method": "将原生 OCP E2M1 半字节重排为页与缓存行对齐的三层渐进位平面，配合 0.52 MiB HBM 分模式缩放表与 5 条 SWAR 指令直接解包进 Blackwell FP4 Tensor Core（SM103/SM120），支持混合批次 Warp 级安全调度与无损 4-bit 回升。",
        "key_metrics": "3.04 bpw 相对 L2 误差较 3-bit 基线降 7.3%（0.215648 vs. 0.232577）并保留 0-ULP 4-bit 恢复；2.04 bpw 16/16 核零寄存器溢出，GB300 NVLink-C2C 提速 1.94x（98.0% 上限），SM120 提速 1.979x（99.9% 上限）。",
        "open_source": "论文未提及开源仓库"
      },
      "l1_verdict": "本日含金量最高的软硬协同突破：用实机 roofline 数据证明零副本位平面布局可在 GB300 上吃满 98% C2C 带宽，建议超大 MoE 统一内存部署团队优先跟进并评估 3.04/2.04 bpw SLA 分级。",
      "tech_tags": [
        "Blackwell",
        "MXFP4",
        "MoE",
        "NVLink-C2C",
        "Quantization"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.50342"
      ],
      "timeline": [
        {
          "date": "2027-01-02",
          "badge": "NEW",
          "headline": "MXFP4-BP211：面向 Blackwell 统一内存 MoE 的零开销渐进式位平面精度缩放",
          "summary": "针对万亿 MoE 在统一内存集群下的流式带宽瓶颈，提出 MXFP4-BP211 三层渐进式位平面布局，零额外副本与 CUDA Graph 开销实现逐请求 2/3/4-bit 动态精度缩放，直接解包送入 Blackwell FP4 Tensor Core。",
          "urls": [
            "https://arxiv.org/abs/2612.50342"
          ]
        }
      ],
      "created_at": "2027-01-02T01:10:01.340075+00:00",
      "updated_at": "2027-01-02T01:10:01.340075+00:00"
    },
    "evt-20270101-a1-5aaf3471": {
      "event_id": "evt-20270101-a1-5aaf3471",
      "canonical_title": "TensorRT-LLM 融合 CSA2 Top-512 算子，加速 DeepSeek-V4.1 Flash 超长上下文 Prefill",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 7.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "TensorRT-LLM 合入基于 CuTe DSL 的原生融合算子，将 DeepSeek-V4.1 Flash 长文本 Prefill 阶段的 CSA2 打分与 Top-512 筛选融合，消除 MXFP4 分数矩阵全局显存写入，改善 256K 以上长度 TTFT。",
      "key_facts": [
        "默认关闭，需配置 TLLM_CSA2_PREFILL_TOPK=GVR_V2_Fused 启用；限 SM103 CEP2、NVFP4 且单请求 ≥256K。",
        "独立内核支持 SM100 与 SM103 的 Eager 启动，预热后句柄可被外部 CUDA Graph 捕获。",
        "KV Cache 布局、跨卡通信与 Decode 路径保持不变，可通过环境变量回退至标准选择器。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "面向 256K+ 超长上下文 Prefill 的精准访存融合，但当前触发条件窄、默认关闭且缺公开加速幅度数据，仅推荐超长文本专项 SM103 集群灰度实测。",
      "tech_tags": [
        "TensorRT-LLM",
        "DeepSeek-V4.1",
        "CuTe DSL",
        "NVFP4",
        "SM103",
        "TTFT"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24384"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "TensorRT-LLM 融合 CSA2 Top-512 算子，加速 DeepSeek-V4.1 Flash 超长上下文 Prefill",
          "summary": "TensorRT-LLM 合入基于 CuTe DSL 的原生融合算子，将 DeepSeek-V4.1 Flash 长文本 Prefill 阶段的 CSA2 打分与 Top-512 筛选融合，消除 MXFP4 分数矩阵全局显存写入，改善 256K 以上长度 TTFT。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24384"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-c1-7d33c568": {
      "event_id": "evt-20270101-c1-7d33c568",
      "canonical_title": "CoPack：面向统一内存主机的 KV Cache 与 Agent 沙盒弹性共置层",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 7.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "针对单机统一内存工作站混跑开放权重模型与高并发 Agent 沙盒时的内存僵化问题，提出无需内核补丁或 Fork vLLM 的用户态 CoPack 层，通过弹性 Slab 换页在 KV Cache 与零 Swap 沙盒间双向调配物理内存。",
      "key_facts": [
        "基于 mmap/munmap 与先缩后扩策略，在 KV Cache 与零 Swap 沙盒 cgroup 间双向腾挪物理 DRAM。",
        "支持退出 Agent 的死 KV 主动回收、无锁紧缩、驱逐直写磁盘，并在两级存储间采用基于队列深度与 Belady 近似的分级淘汰。",
        "内置 OpenAI 兼容代理自动流控，在 NVIDIA DGX Spark（GB10, 121 GiB, TP=1）与 vLLM 上完成 7B/32B FP8 及 VLM 混跑验证。"
      ],
      "paper_deep_dive": {
        "pain_point": "统一内存主机静态切分 CPU KV Pool 会导致 N=96 并发时 KV 命中率从 70.1% 跌至 28.7%，而沙盒突发扩容又易触发冻结或海量 NVMe 读放大。",
        "core_method": "构建用户态弹性内存与准入控制层：OS 级弹性 KV Slab 双向伸缩、Agent 生命周期感知回收、分级淘汰及前端代理限流，免改 vLLM 源码接入。",
        "key_metrics": "在 NVIDIA DGX Spark（121 GiB, TP=1）消除静态切分在 N=192 并发下的 588 次沙盒冻结或 233 GiB NVMe 读取瓶颈。",
        "open_source": "已开源，仓库地址：https://github.com/abhipatnala/copack-agents。"
      },
      "l1_verdict": "单机高并发多 Agent 部署非常务实的 Infra 方案，零 Fork 接入 vLLM 且已开源，可直接借鉴其死 KV 主动回收与动态内存腾挪策略。",
      "tech_tags": [
        "KV Cache",
        "vLLM",
        "Unified Memory",
        "DGX Spark",
        "AI Agent"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.47674",
        "https://github.com/abhipatnala/copack-agents"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "CoPack：面向统一内存主机的 KV Cache 与 Agent 沙盒弹性共置层",
          "summary": "针对单机统一内存工作站混跑开放权重模型与高并发 Agent 沙盒时的内存僵化问题，提出无需内核补丁或 Fork vLLM 的用户态 CoPack 层，通过弹性 Slab 换页在 KV Cache 与零 Swap 沙盒间双向调配物理内存。",
          "urls": [
            "https://arxiv.org/abs/2612.47674",
            "https://github.com/abhipatnala/copack-agents"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-b2-07ca1ef3": {
      "event_id": "evt-20270101-b2-07ca1ef3",
      "canonical_title": "vllm-ascend 支持 DeepSeek-V4.1 注意力与 W4A8 MoE LoRA",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "vllm-ascend 合入 DeepSeek-V4.1 在昇腾 Atlas A3 上的 LoRA 推理支持，覆盖 DSA 注意力、Indexer、共享专家及多种量化路由 MoE，并兼容纯 Decode 图模式。",
      "key_facts": [
        "支持 Atlas A3 单机（DP=1）下的 TP 与 TP+EP 拓扑，支持 Eager 及全 Decode 阶段 ACLGraph。",
        "覆盖未量化、W8A8 动态量化及逐通道 W4A8 路由 MoE 专家的 LoRA 适配与投影重绑定。",
        "需关闭融合 MC2；DP>1、SP/PCP、非均匀 EP 及 A2/300I DUO 暂未支持，将报错快速失败。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "补齐主力开源 MoE 模型在昇腾 Atlas A3 上的 W4A8 LoRA 与 Decode ACLGraph 链路，当前仅限单机 DP=1 且需关闭融合 MC2。",
      "tech_tags": [
        "Ascend",
        "vllm-ascend",
        "DeepSeek-V4.1",
        "LoRA",
        "W4A8",
        "MoE"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/15076"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "vllm-ascend 支持 DeepSeek-V4.1 注意力与 W4A8 MoE LoRA",
          "summary": "vllm-ascend 合入 DeepSeek-V4.1 在昇腾 Atlas A3 上的 LoRA 推理支持，覆盖 DSA 注意力、Indexer、共享专家及多种量化路由 MoE，并兼容纯 Decode 图模式。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/15076"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-b1-9fe5e8c7": {
      "event_id": "evt-20270101-b1-9fe5e8c7",
      "canonical_title": "prime-rl 支持通过 ModelExpress 内存直传 LoRA 适配器，移除共享文件系统依赖",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "prime-rl 将 LoRA 适配器权重同步切换至 ModelExpress 内存直传，Trainer 在页锁定主机内存中汇总后由推理引擎边服务边读取校验并注入 vLLM，无需再通过共享文件系统落盘中转。",
      "key_facts": [
        "Qwen3-30B-A3B（rank 16、3.4 GB / 37k 张量）B200 实测：Trainer 阻塞从 9.1 s 降至 1.8 s。",
        "同条件下推理引擎停顿从 1.9 s 降至 0.7 s，Worker 仅解包自身持有的路由专家且校验和与落盘方案一致。",
        "支持 Trainer 故障接管后保持权重与贪心解码输出一致性，适配 Llama、Qwen3-MoE、MiniMax-M2 等模型。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "解除大规模 LoRA RL 对共享存储的部署束缚，B200 实测显著压降阻塞与停顿并保障故障接管一致性，具备直接上生产条件。",
      "tech_tags": [
        "RL 后训练",
        "LoRA",
        "ModelExpress",
        "权重同步",
        "vLLM"
      ],
      "source_urls": [
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev87"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "prime-rl 支持通过 ModelExpress 内存直传 LoRA 适配器，移除共享文件系统依赖",
          "summary": "prime-rl 将 LoRA 适配器权重同步切换至 ModelExpress 内存直传，Trainer 在页锁定主机内存中汇总后由推理引擎边服务边读取校验并注入 vLLM，无需再通过共享文件系统落盘中转。",
          "urls": [
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev87"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-c2-2591b92c": {
      "event_id": "evt-20270101-c2-2591b92c",
      "canonical_title": "腾讯混元 Multi-Turn FlowBalance：交互式 Agent 的结果锚定多轮 RL 优化",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "针对长历史多轮交互 Agent 提出 FlowRL 与 FlowBalance，在完整 Episode 结果监督下仅对策略动作 Token 相对冻结参考策略打分并跨分段传递目标，在 ALFWorld 与 AppWorld 上稳定超越 GRPO。",
      "key_facts": [
        "仅对策略动作 Token 计分并通过固定组偏移与权重传递至训练分段，隔离环境观测噪声。",
        "同等训练预算下，FlowRL 在 ALFWorld 与 AppWorld 上较 GRPO 任务成功率最高分别提升 4.69 与 5.91 个百分点。",
        "引入批内固定引导项的 FlowBalance 在其余基线崩溃的 AppWorld 高难配置中仍相对 GRPO 取得稳定正收益。"
      ],
      "paper_deep_dive": {
        "pain_point": "多轮 Agent 轨迹交织动作与环境观测且常需分段训练，传统 GRPO 难以无偏回传终局反馈，长程任务极易训练崩溃。",
        "core_method": "仅基于冻结参考策略对动作 Token 计算得分，并由同任务完整 Episode 构造分段目标（FlowRL 仅用终局结果，FlowBalance 增加批内固定引导），给出改进恒等式与失配二次界。",
        "key_metrics": "8 组 ALFWorld/AppWorld 配置全胜；FlowRL 较 GRPO 最高 +4.69 pp（ALFWorld）/ +5.91 pp（AppWorld），状态重复访问显著减少。",
        "open_source": "论文摘要暂未公布开源仓库链接。"
      },
      "l1_verdict": "比 GRPO 更贴合长轨迹分段多轮 Agent 后训练的工程配方，理论边界清晰且规避训练崩溃，但摘要暂无代码与多种子方差披露。",
      "tech_tags": [
        "Multi-Turn RL",
        "GRPO",
        "Agent Post-Training",
        "Tencent Hunyuan"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.48151"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "腾讯混元 Multi-Turn FlowBalance：交互式 Agent 的结果锚定多轮 RL 优化",
          "summary": "针对长历史多轮交互 Agent 提出 FlowRL 与 FlowBalance，在完整 Episode 结果监督下仅对策略动作 Token 相对冻结参考策略打分并跨分段传递目标，在 ALFWorld 与 AppWorld 上稳定超越 GRPO。",
          "urls": [
            "https://arxiv.org/abs/2612.48151"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-c1-d2dc7c5c": {
      "event_id": "evt-20270101-c1-d2dc7c5c",
      "canonical_title": "300 篇 LLM RL 后训练论文审计：仅 10.6% 报告独立重训，中位收益 1.9 pp 难敌种子噪声",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "对近一年 300 篇 LLM RL 后训练论文进行随机抽样全文审计，发现近九成未报告独立重训种子方差，而 240 篇论文的中位相对增益仅 1.9 个百分点，完全落入 0.60–3.26 pp 的训练随机噪声区间。",
      "key_facts": [
        "292 篇有效论文中仅 31 篇（10.6%）报告主对比的多次独立训练；189 篇重复实验中 145 篇仅重复了推理采样评测。",
        "240 篇报告百分点指标的论文中，相对最强训练基线的中位增益仅为 1.9 个百分点。",
        "汇总 30 篇论文共 823 组独立重训方差估计，有 3 篇以上来源的 8 类场景中位标准差达 0.60 至 3.26 个百分点。"
      ],
      "paper_deep_dive": {
        "pain_point": "LLM RL 后训练论文普遍仅对单个 Checkpoint 做多次解码采样来画误差棒，掩盖了重训随机性带来的真实 Seed Noise。",
        "core_method": "从公开 RL 方法列表（2025.07–2026.06）随机抽取 300 篇全文，分类重复训练证据、提取主对比增益，并与 30 篇文献的 823 组重训标准差对照。",
        "key_metrics": "31/292（10.6%）报告多次独立训练；240 篇中位增益 1.9 pp；8 类模型-任务配置的跨训练种子标准差中位数为 0.60–3.26 pp。",
        "open_source": "未提及随文开源代码；审计样本源自公开列表 https://github.com/pth2002/rl-method-tracker。"
      },
      "l1_verdict": "后训练团队选型与立项的必备尺子：低于 3 pp 且仅报单次训练、多次采样误差棒的 RL 涨点论文应默认存疑，须补做多种子重训复核。",
      "tech_tags": [
        "RL Post-Training",
        "Evaluation",
        "Reproducibility",
        "Seed Noise"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.47345"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "300 篇 LLM RL 后训练论文审计：仅 10.6% 报告独立重训，中位收益 1.9 pp 难敌种子噪声",
          "summary": "对近一年 300 篇 LLM RL 后训练论文进行随机抽样全文审计，发现近九成未报告独立重训种子方差，而 240 篇论文的中位相对增益仅 1.9 个百分点，完全落入 0.60–3.26 pp 的训练随机噪声区间。",
          "urls": [
            "https://arxiv.org/abs/2612.47345"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-a2-4f3c8676": {
      "event_id": "evt-20270101-a2-4f3c8676",
      "canonical_title": "FlashInfer 修复 Blackwell SM100/SM103/SM107 GEMM 与 FP8 BMM 的 TMEM 异步同步序",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "FlashInfer 修复 SM103 稠密 GEMM、SM100/SM107 FP8 BMM 及 SM100 Split-K 算子中的 Tensor Memory（TMEM）累加器交接时序缺陷，消除异步访问与资源释放竞态。",
      "key_facts": [
        "在 MMA warp 与 epilogue warp 通过屏障交接 TMEM 累加器前后补充内存栅栏，严格约束异步 TMEM 读写序。",
        "针对 SM103 direct-store 重叠累加器路径，确保全部剩余 TMEM 加载完成后再触发释放屏障。",
        "补充 PTX 编译与控制流测试，覆盖分支跳过及 epilogue warp 未触发 TMEM 释放指令的异常路径。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Blackwell 生产集群高优先级正确性修复，直接规避仅靠 barrier 无法保序导致的静默数据竞争，使用上述 SM100/SM103/SM107 内核的团队应尽快合入。",
      "tech_tags": [
        "FlashInfer",
        "Blackwell",
        "SM103",
        "TMEM",
        "FP8 BMM",
        "Split-K"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10816"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "FlashInfer 修复 Blackwell SM100/SM103/SM107 GEMM 与 FP8 BMM 的 TMEM 异步同步序",
          "summary": "FlashInfer 修复 SM103 稠密 GEMM、SM100/SM107 FP8 BMM 及 SM100 Split-K 算子中的 Tensor Memory（TMEM）累加器交接时序缺陷，消除异步访问与资源释放竞态。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10816"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-c2-6d37d1dc": {
      "event_id": "evt-20270101-c2-6d37d1dc",
      "canonical_title": "Dory2.0 4B：末轮 KV Cache 压缩与单权重自投机解码的循环语言模型",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "提出 4B 参数混合循环架构 Dory2.0，结合 Gated DeltaProduct 与 Attention 层并通过深度自蒸馏使单 Checkpoint 适配 1–4 轮推理，在将 KV Cache 锁定为 1 轮显存开销的同时实现 1.78× 自投机解码吞吐。",
      "key_facts": [
        "13 项基准平均分随循环次数从 43.3 升至 58.6，逼近约 9 倍参数量模型且输出长度缩短 44%。",
        "末轮 KV Cache 机制将 Attention KV 显存锁定在 1 轮规模，避免多轮循环带来的显存线性膨胀。",
        "支持单权重 Self-Speculative Decoding，4 轮解码吞吐达常规解码 1.78×，论文声明释出 BF16/NVFP4/GGUF 权重。"
      ],
      "paper_deep_dive": {
        "pain_point": "传统循环 Transformer 以算力换精度时，多轮循环会成倍放大 KV Cache 显存与 Decode 延迟，且少轮次推理性能退化明显。",
        "core_method": "采用 Gated DeltaProduct 与 Attention 混合层，引入自适应更新与循环位置条件控制，结合多轮教少轮的深度自蒸馏、末轮 KV Cache 及自投机解码。",
        "key_metrics": "13 项基准均分 43.3→58.6（比肩约 9× 参数模型），输出缩短 44%，Self-Speculative Decoding 达 1.78× 吞吐。",
        "open_source": "论文声明已发布 BF16、NVFP4 与 GGUF 权重（摘要未附仓库 URL）。"
      },
      "l1_verdict": "把循环模型的 KV Cache 膨胀与 Decode 延迟一并压住，且瞄准 NVFP4/GGUF 量化部署；落地前需先核验权重仓库链接与第三方基准复现表现。",
      "tech_tags": [
        "Looped LM",
        "KV Cache",
        "Self-Speculative Decoding",
        "NVFP4",
        "Hybrid Attention"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.47240"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "Dory2.0 4B：末轮 KV Cache 压缩与单权重自投机解码的循环语言模型",
          "summary": "提出 4B 参数混合循环架构 Dory2.0，结合 Gated DeltaProduct 与 Attention 层并通过深度自蒸馏使单 Checkpoint 适配 1–4 轮推理，在将 KV Cache 锁定为 1 轮显存开销的同时实现 1.78× 自投机解码吞吐。",
          "urls": [
            "https://arxiv.org/abs/2612.47240"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-b1-61b26eba": {
      "event_id": "evt-20270101-b1-61b26eba",
      "canonical_title": "NVIDIA Megatron-LM 新增 whole_matrix 专家存储模式，实现 MoE Muon 优化器无通信步进",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "Megatron-LM 为路由专家引入可选的 whole_matrix 存储放置策略，按专家轴为每张卡分配完整专家矩阵，彻底消除 Muon 优化器执行 Newton-Schulz 正交化时原本必需的两次暴露 All-to-All 通信。",
      "key_facts": [
        "默认仍为 row_shard 保持向后兼容，需通过 --expert-gtp-storage-placement=whole_matrix 显式开启。",
        "各 Rank 仅持有连续 E/G 个完整专家矩阵，其余专家以零行占位且不分配优化器状态，实现无通信 Muon 步进。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "精准消除 MoE 场景下 Muon 正交化的两次暴露 All-to-All 通信且向后兼容，因暂缺端到端吞吐实测数据，列精选榜首待集群压测验证。",
      "tech_tags": [
        "Megatron-LM",
        "MoE",
        "Muon 优化器",
        "分布式训练",
        "通信优化"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10939"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "NVIDIA Megatron-LM 新增 whole_matrix 专家存储模式，实现 MoE Muon 优化器无通信步进",
          "summary": "Megatron-LM 为路由专家引入可选的 whole_matrix 存储放置策略，按专家轴为每张卡分配完整专家矩阵，彻底消除 Muon 优化器执行 Newton-Schulz 正交化时原本必需的两次暴露 All-to-All 通信。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10939"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-c1-8fa4c208": {
      "event_id": "evt-20270101-c1-8fa4c208",
      "canonical_title": "Switch MoE 负载均衡损失全局几何陷阱：损失低于 1 反而激励“死专家”",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "论文证明 Switch MoE 常用辅助负载均衡损失的真正下界并非均匀路由时的 1，而是约 4/N；继续压低该损失反而诱导模型将流量集中到半数专家并闲置另一半，且该现象已在 Qwen、DeepSeek 等开源模型权重中实测检出。",
      "key_facts": [
        "证明 Switch 损失下界为 N/⌊(N+1)²/4⌋ ≈ 4/N（N≥3），极值解对应一半专家均分 Token、其余完全闲置。",
        "在 Top-k 路由加选后重归一化下，存在路由器输出与分配不变但辅助损失持续下降的退化路径。",
        "实测 Switch Transformer、Qwen、DeepSeek、LLM-jp、Trinity 与 Marco 均存在归一化损失低于 1 且死专家保留高软概率的层。"
      ],
      "paper_deep_dive": {
        "pain_point": "业界长期将 Switch 辅助损失等于 1 误认为全局最小值与均衡健康信号，缺乏对其全局优化几何及专家坍缩诱导机制的理论刻画。",
        "core_method": "通过全局最优化分析推导极值负载向量族，构造 Top-k 选后重归一化下的损失不变性退化反例，并对多款主流开源 MoE 模型执行层间实测与受控预训练验证。",
        "key_metrics": "理论下界从误传的 1 修正为 ≈4/N；在 Switch Transformer、Qwen、DeepSeek、LLM-jp、Trinity、Marco 中均检出归一化损失低于 1 的网络层。",
        "open_source": "未提及随文代码发布（分析对象涵盖 Switch Transformer、Qwen、DeepSeek 等开源模型权重）。"
      },
      "l1_verdict": "本期最硬核的预训练理论纠偏：MoE 监控中辅助损失跌破 1 不是均衡达标而是专家坍缩前兆，训练团队应立即补查实际专家激活分布与死专家占比。",
      "tech_tags": [
        "MoE",
        "Load-Balancing",
        "Routing",
        "Qwen",
        "DeepSeek"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.49105"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "Switch MoE 负载均衡损失全局几何陷阱：损失低于 1 反而激励“死专家”",
          "summary": "论文证明 Switch MoE 常用辅助负载均衡损失的真正下界并非均匀路由时的 1，而是约 4/N；继续压低该损失反而诱导模型将流量集中到半数专家并闲置另一半，且该现象已在 Qwen、DeepSeek 等开源模型权重中实测检出。",
          "urls": [
            "https://arxiv.org/abs/2612.49105"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20270101-a2-a1e895e8": {
      "event_id": "evt-20270101-a2-a1e895e8",
      "canonical_title": "llama.cpp v1.3.0 发布：新增 BF16 激活、稀疏 KV Offload 与磁盘级 MoE Cache",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2027-01-01",
      "last_active_date": "2027-01-01",
      "summary": "llama.cpp 发布 v1.3.0（底层 ggml 升级至 v1.4.0），扩展大模型架构支持，引入 BF16 激活、稀疏 KV Offload 与磁盘级 Host MoE Cache，并新增磁盘持久化 Prompt Cache、统一 KV 抢占调度及独立 BPE 预分词引擎。",
      "key_facts": [
        "新增 BF16 激活、支持磁盘层级与自动拟合的 Host MoE Cache，以及稀疏 KV Offload 上下文参数。",
        "以专用 BPE 预分词正则引擎替换 std::regex，提升 Unicode 兼容性并缩小与 HF Tokenizer 的行为差异。",
        "Server 新增磁盘持久化 Prompt Cache、统一 KV 抢占调度，以及面向服务模式的 llama serve 管理接口。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "端侧与本地化推理大版本里程碑，显著拓宽消费级硬件运行超大 MoE 模型的内存边界；升级时建议回归验证 BPE 预分词与 ggml v1.4.0 兼容性。",
      "tech_tags": [
        "llama.cpp",
        "ggml",
        "MoE Cache",
        "KV Offload",
        "BF16",
        "BPE Tokenizer"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0"
      ],
      "timeline": [
        {
          "date": "2027-01-01",
          "badge": "NEW",
          "headline": "llama.cpp v1.3.0 发布：新增 BF16 激活、稀疏 KV Offload 与磁盘级 MoE Cache",
          "summary": "llama.cpp 发布 v1.3.0（底层 ggml 升级至 v1.4.0），扩展大模型架构支持，引入 BF16 激活、稀疏 KV Offload 与磁盘级 Host MoE Cache，并新增磁盘持久化 Prompt Cache、统一 KV 抢占调度及独立 BPE 预分词引擎。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0"
          ]
        }
      ],
      "created_at": "2027-01-01T01:09:59.451848+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20261230-b1-a4bdec98": {
      "event_id": "evt-20261230-b1-a4bdec98",
      "canonical_title": "prime-rl 基于 ModelExpress 实现稀疏权重热更新，覆盖 BF16、MXFP8 与分块 FP8 引擎",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T2",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2027-01-01",
      "summary": "prime-rl 基于 ModelExpress 实现 RL 稀疏权重热更新，覆盖 BF16、MXFP8 与分块 FP8 推理引擎。训练侧仅记录变更权重并通过 RDMA 传输，推理侧校验和一致后即刻生效，大幅压缩权重同步停顿。",
      "key_facts": [
        "B200 三节点实测：单节点读取从 672 GB 降至 1.3 GB，推理停顿由 5.70 s 缩至 0.23 s。",
        "支持 MXFP8 与 BF16 引擎混跑，Trainer 仅按引擎实际持有的量化格式发送变更字节，避免冗余传输。",
        "适配 H200 分块 FP8，DeepGEMM 须关闭 E8M0 二次取整以防校验拒载；BF16 稀疏更新需 2.2B/权重主机内存。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "RL 全参微调权重同步的硬核实测突破（B200 停顿压至 0.23 s），落地 H200 分块 FP8 时须关闭 DeepGEMM 的 E8M0 二次取整并预留主机内存。",
      "tech_tags": [
        "prime-rl",
        "ModelExpress",
        "NCCL",
        "Weight Sync",
        "RL",
        "RL 后训练",
        "权重同步",
        "FP8/MXFP8",
        "RDMA"
      ],
      "source_urls": [
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev66",
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev68",
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev93",
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev90",
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev88",
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev86"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "prime-rl 解耦 Trainer-Inference 共享 NCCL 组，改用 ModelExpress 按分片拉取权重",
          "summary": "prime-rl 在 RL 权重更新中移除 Trainer 与推理引擎间的共享 NCCL 进程组耦合，默认切换为 ModelExpress（MX）按分片按需拉取，并配合整块 QKV 读取、先切分后重排与布局缓存优化，大幅压缩权重同步阻塞时间。",
          "urls": [
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev66",
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev68"
          ]
        },
        {
          "date": "2027-01-01",
          "badge": "UPDATE",
          "headline": "prime-rl 基于 ModelExpress 实现稀疏权重热更新，覆盖 BF16、MXFP8 与分块 FP8 引擎",
          "summary": "在 dev66–dev68 切换 ModelExpress 按分片拉取基础上，dev86–dev93 进一步落地跨 BF16/MXFP8/分块 FP8 的 RDMA 稀疏权重热更新，B200 实测推理停顿由 5.70 s 降至 0.23 s。",
          "urls": [
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev93",
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev90",
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev88",
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev86"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2027-01-01T01:09:59.451848+00:00"
    },
    "evt-20261231-c2-09f33270": {
      "event_id": "evt-20261231-c2-09f33270",
      "canonical_title": "AWS Support 生产多 Agent 路由实证：三阶段免训练管线以 10% 成本在千级规模追平旗舰模型",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "基于 AWS Support 生产流量验证超大规模多 Agent 路由架构，采用“语义向量检索+重排+轻量 LLM 终选”全现成组件三阶段免训练方案，使 Haiku 4.5 在千级子 Agent 路由上以 10% 成本追平 Opus 4.8。",
      "key_facts": [
        "避免将千级子 Agent 全量塞入 Prompt 触发上下文瓶颈与注意力退化，且免除微调专用检索器的运维负担。",
        "在 AWS Support 1.2K+ 子 Agent 生产数据集上，Haiku 4.5 路由精度追平 Opus 4.8 且成本仅为其 10%。",
        "在 9.7K+ 子 Agent 公开基准上，免训练三阶段管线准确率比肩专用微调检索模型。"
      ],
      "paper_deep_dive": {
        "pain_point": "子 Agent 与工具规模扩张至数千级时，原生 Function Calling 全量挂载会引发上下文超限、注意力退化及高延迟，而工业界持续微调检索器运维成本高。",
        "core_method": "全现成组件免训练三阶段路由管线：先由语义向量检索粗筛候选，再经 Cross-Encoder 重排精筛，最后由轻量 LLM 完成终选。",
        "key_metrics": "AWS Support 1.2K+ 子 Agent 生产集中 Haiku 4.5 表现持平 Opus 4.8 且成本降至 10%；9.7K+ 公开基准比肩微调方案。",
        "open_source": "论文未明确披露开源仓库链接。"
      },
      "l1_verdict": "来自 AWS 生产一线的千级子 Agent 路由实证，免训练“向量召回+重排+轻量 LLM”三阶段架构可直接复用于大规模 MCP/Skill 调度以压降 90% 路由成本。",
      "tech_tags": [
        "Multi-Agent Routing",
        "MCP",
        "Production System",
        "Tool Selection",
        "Cost Optimization"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.45484"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "AWS Support 生产多 Agent 路由实证：三阶段免训练管线以 10% 成本在千级规模追平旗舰模型",
          "summary": "基于 AWS Support 生产流量验证超大规模多 Agent 路由架构，采用“语义向量检索+重排+轻量 LLM 终选”全现成组件三阶段免训练方案，使 Haiku 4.5 在千级子 Agent 路由上以 10% 成本追平 Opus 4.8。",
          "urls": [
            "https://arxiv.org/abs/2612.45484"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261231-b1-534e4b64": {
      "event_id": "evt-20261231-b1-534e4b64",
      "canonical_title": "TorchTitan 修复 DSv4/Kimi-K3.1 超连接在 TP 下的梯度双倍计算缺陷并恢复 SPMD 类型检查",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "TorchTitan 修复 DeepSeek-V4 与 Kimi-K3.1 超连接（HC）在非 SP 模式下的 TP 梯度重复累加问题（TP=2 时导致 2× 误差），并将稀疏注意力索引器规范为 TP 不变语义以恢复完整 SPMD 类型检查。",
      "key_facts": [
        "非 SP 模式下原标记导致 FSDP 对已完整的 HC 梯度再次求和（TP=2 产生 2× 误差），现已按 SP 状态区分注解。",
        "稀疏注意力索引器因需跨头归约无法切分 TP，统一设为 TP 不变（I）并移除手工 1/TP aux-loss 缩放。",
        "补全 3D query 切分规格与压缩元数据注解，新增 fake-PG TP=2（含训练/推理与 SP 开关）自动化检查。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "高隐蔽度的静默数值正确性修复，非 SP 的 TP+FSDP 混用场景直接消除 2× 梯度偏差，基于 TorchTitan 训练 DSv4/Kimi-K3.1 架构团队需立即同步。",
      "tech_tags": [
        "TorchTitan",
        "DeepSeek-V4",
        "Kimi-K3.1",
        "SPMD",
        "TP+FSDP",
        "Hyper-Connections"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/pull/6327"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "TorchTitan 修复 DSv4/Kimi-K3.1 超连接在 TP 下的梯度双倍计算缺陷并恢复 SPMD 类型检查",
          "summary": "TorchTitan 修复 DeepSeek-V4 与 Kimi-K3.1 超连接（HC）在非 SP 模式下的 TP 梯度重复累加问题（TP=2 时导致 2× 误差），并将稀疏注意力索引器规范为 TP 不变语义以恢复完整 SPMD 类型检查。",
          "urls": [
            "https://github.com/pytorch/torchtitan/pull/6327"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261231-a1-34780423": {
      "event_id": "evt-20261231-a1-34780423",
      "canonical_title": "TensorRT-LLM 合入 Nemotron Blackwell 集成优化：贯通 NVFP4 MoE、DEP 与 MTP2 快速路径",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "TensorRT-LLM 合入大规模集成 PR，将 CuTe DSL 变长 NVFP4 MoE、DEP 集合通信与 MTP 快速路径接入 Nemotron 架构，在 4 卡 GB300 上完成全套单测与多卡精度验证。",
      "key_facts": [
        "整合 9 个前置 PR（含变长 M 维 NVFP4 MoE），补齐 SM90/PP2/SM107 兼容性保护。",
        "在 4× GB300（SM103）通过 244 项单卡与 4 项 2/4 卡 MPI 测试，覆盖完整精度与 CI 门禁。",
        "DEP4+MTP2 下 GSM8K 达 92.76%、平均接受长度 2.8525，TP4 MTP2 达成 48-token 贪心对齐。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "打通 GB300 上 NVFP4 MoE、DEP 集合通信与 MTP2 的精度验证闭环，可作 Blackwell 部署基线参考，但该 PR 未附带端到端吞吐对比数据。",
      "tech_tags": [
        "TensorRT-LLM",
        "Blackwell",
        "NVFP4",
        "MoE",
        "MTP"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24018"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "TensorRT-LLM 合入 Nemotron Blackwell 集成优化：贯通 NVFP4 MoE、DEP 与 MTP2 快速路径",
          "summary": "TensorRT-LLM 合入大规模集成 PR，将 CuTe DSL 变长 NVFP4 MoE、DEP 集合通信与 MTP 快速路径接入 Nemotron 架构，在 4 卡 GB300 上完成全套单测与多卡精度验证。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24018"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261231-b1-25faadcf": {
      "event_id": "evt-20261231-b1-25faadcf",
      "canonical_title": "OpenRLHF 发布 v0.13.0：新增 REINFORCE-K 算法并升级 vLLM 0.36.0 / DeepSpeed 0.20.4",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "OpenRLHF v0.13.0 正式发布，新增 REINFORCE-K 算法与优势值 score centering 特性，同步将核心依赖升级至 vLLM 0.36.0 与 DeepSpeed 0.20.4，并修复数学评测安全漏洞与多轮 SFT 掩码缺陷。",
      "key_facts": [
        "新增 REINFORCE-K（支持 KL 参考 rollout）与 score centering，丰富 RL 后训练算法矩阵。",
        "安全与训练修复：阻断数学评分中的非 ASCII 标识符代码执行，修正多轮 SFT 终端位 loss mask。",
        "修复动态通过率过滤统计归一化偏差及跨 rank 的 RM/DPO/SFT 指标聚合问题。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "主流开源 RL 框架的常规版本迭代，虽无突破性吞吐指标，但数学评分沙箱拦截与多轮 SFT 掩码修复属于生产环境必升补丁。",
      "tech_tags": [
        "OpenRLHF",
        "RL 后训练",
        "REINFORCE-K",
        "vLLM 0.36.0",
        "DeepSpeed 0.20.4"
      ],
      "source_urls": [
        "https://github.com/OpenRLHF/OpenRLHF/releases/tag/v0.13.0"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "OpenRLHF 发布 v0.13.0：新增 REINFORCE-K 算法并升级 vLLM 0.36.0 / DeepSpeed 0.20.4",
          "summary": "OpenRLHF v0.13.0 正式发布，新增 REINFORCE-K 算法与优势值 score centering 特性，同步将核心依赖升级至 vLLM 0.36.0 与 DeepSpeed 0.20.4，并修复数学评测安全漏洞与多轮 SFT 掩码缺陷。",
          "urls": [
            "https://github.com/OpenRLHF/OpenRLHF/releases/tag/v0.13.0"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261231-c2-6fcc79f9": {
      "event_id": "evt-20261231-c2-6fcc79f9",
      "canonical_title": "LossSlice：解耦 Shared-KV 上下文读取与 Token 更新，加速多轮 Agent SFT/GRPO/LoRA",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "针对多轮 Agent 轨迹中无监督工具返回占绝大部分长度的训练浪费，开源框架 LossSlice 解耦 Shared-KV Transformer 的上下文读取与状态更新，在梯度等价前提下实现 SFT 1.47x、GRPO 1.20x 与 32K LoRA 1.54x 提速。",
      "key_facts": [
        "多轮搜索与代码语料仅 8.86%–14.68% Token 参与 Loss 计算，但后续输出强依赖前序长工具返回内容。",
        "在 Gemma-4-E4B 上使 3 Epoch 微调提速 1.47x（搜索）/1.37x（代码），在线 GRPO 策略更新提速 1.20x。",
        "在 DeepSeek-V4.1-Flash 上采用单窗口重放消除 94% 工具后预测偏差，32K 上下文 LoRA 更新提速 1.54x。"
      ],
      "paper_deep_dive": {
        "pain_point": "多轮 Agent 的 SFT 与 RL 训练中无监督工具输出占比极高，标准前向/反向传播对全序列逐层重算隐藏状态造成严重算力浪费。",
        "core_method": "利用 Shared-KV 架构上层 Reader 读取下层 Producer KV 的特点，从监督位置反向追踪依赖并将计算切分至多 GPU，上层仅更新监督位置；针对含局部状态交换模型引入单窗口重放恢复远距依赖。",
        "key_metrics": "Gemma-4-E4B 搜索/代码微调提速 1.47x/1.37x，在线 GRPO 提速 1.20x；DeepSeek-V4.1-Flash 消除 94% 工具后预测偏差，32K LoRA 提速 1.54x。",
        "open_source": "已开源代码与项目主页：https://github.com/ACEEE-1222/LossSlice"
      },
      "l1_verdict": "已开源且梯度等价的多轮 Agent 训练加速方案，对长工具输出占比高的 SFT/GRPO 流水线收益明确，但接入非 Shared-KV 主流架构需额外验证单窗口重放开销。",
      "tech_tags": [
        "Shared-KV",
        "Agent Training",
        "GRPO",
        "LoRA",
        "Long Context"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.46746",
        "https://github.com/ACEEE-1222/LossSlice"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "LossSlice：解耦 Shared-KV 上下文读取与 Token 更新，加速多轮 Agent SFT/GRPO/LoRA",
          "summary": "针对多轮 Agent 轨迹中无监督工具返回占绝大部分长度的训练浪费，开源框架 LossSlice 解耦 Shared-KV Transformer 的上下文读取与状态更新，在梯度等价前提下实现 SFT 1.47x、GRPO 1.20x 与 32K LoRA 1.54x 提速。",
          "urls": [
            "https://arxiv.org/abs/2612.46746",
            "https://github.com/ACEEE-1222/LossSlice"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261231-c2-81a71b82": {
      "event_id": "evt-20261231-c2-81a71b82",
      "canonical_title": "Cast：面向多 Agent 推理服务的局部性感知共置调度，平均延迟最高降 44%",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "KAIST 提出多 Agent 局部性感知共置系统 Cast，联合建模 Prefix KV 留存、Chunked Prefill 对同批 Decode 的干扰以及 MoE 专家权重局部性来编排实例分组，在四类工作流上平均调用延迟最高降低 44%。",
      "key_facts": [
        "针对角色型 Agent 重复长前缀特性，联合预测 KV 驱逐引发的重算开销及其在 Chunked Prefill 下对共批 Decode 的拖慢效应。",
        "将激活重叠专家的同类 Agent 分组共置，降低内存带宽受限 Decode 阶段的 MoE 专家权重读取开销。",
        "在四类多 Agent 工作流基准上对比 Agentix，平均调用延迟最高下降 44%，平均作业完成时间（JCT）最高缩短 42%。"
      ],
      "paper_deep_dive": {
        "pain_point": "常规 LLM Serving 路由忽视多 Agent 工作流中的角色重复调用、KV 驱逐导致的 Chunked Prefill 相互阻塞及 MoE 专家局部性。",
        "core_method": "基于可复用 Agent 画像构建联合代价模型，预测 Prefix 留存率、未命中重算增量与共享 Step 耗时，对实例执行局部性共置分组并在负载漂移时无损保留可复用 KV 动态重调度。",
        "key_metrics": "四项多 Agent 工作流对比 Agentix，平均调用延迟最高降低 44%，平均作业完成时间（JCT）最高降低 42%。",
        "open_source": "论文未明确披露开源仓库链接。"
      },
      "l1_verdict": "精准命中多 Agent 并发场景下 Prefix 留存、Chunked Prefill 干扰与 MoE 专家局部性的耦合痛点，调度策略可直接启发 vLLM/SGLang 集群路由改造。",
      "tech_tags": [
        "Multi-Agent Serving",
        "Prefix Caching",
        "Chunked Prefill",
        "MoE"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.46239"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "Cast：面向多 Agent 推理服务的局部性感知共置调度，平均延迟最高降 44%",
          "summary": "KAIST 提出多 Agent 局部性感知共置系统 Cast，联合建模 Prefix KV 留存、Chunked Prefill 对同批 Decode 的干扰以及 MoE 专家权重局部性来编排实例分组，在四类工作流上平均调用延迟最高降低 44%。",
          "urls": [
            "https://arxiv.org/abs/2612.46239"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261231-b1-aa09732f": {
      "event_id": "evt-20261231-b1-aa09732f",
      "canonical_title": "PyTorch 团队用 TLX 算子加速 AMD MI350X 推理，816B MoE 解码延迟降 19%–61%",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "PyTorch 官方发布 TLX（Triton 硬件原生扩展）在 8× AMD MI350X 上的实测结果：以 TP8/EP8 运行 MXFP4 量化的 Muse Spark Open（816B-A42B），在 BS 1–64 下 TPOT 较 SGLang 1.0.0 降低 19%–61%。",
      "key_facts": [
        "BS=1 时单 token 解码延迟 TPOT 降低 61%，BS=64 时仍保持 19% 延迟降幅（三次运行中位数）。",
        "BS 9–64 启用 5 组 TLX 算子，含 FP8 KV Paged Attention 及替代 split-K 的 GEMM。",
        "将注意力输入端及注意力输出投影至路由间的 11 个层边界小算子融合为单一 TLX kernel，大幅削减访存开销。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "验证了无需手写底层 HIP 汇编也能靠 Triton 硬件原生扩展压低 AMD 平台超大 MoE Decode 延迟，对多芯片算力选型与 RL 长序列 Rollout 具高参考价值。",
      "tech_tags": [
        "PyTorch",
        "TLX",
        "Triton",
        "AMD MI350X",
        "MoE 解码",
        "MXFP4"
      ],
      "source_urls": [
        "https://pytorch.org/blog/faster-muse-spark-open-decoding-on-amd-mi350x-with-tlx-kernels/"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "PyTorch 团队用 TLX 算子加速 AMD MI350X 推理，816B MoE 解码延迟降 19%–61%",
          "summary": "PyTorch 官方发布 TLX（Triton 硬件原生扩展）在 8× AMD MI350X 上的实测结果：以 TP8/EP8 运行 MXFP4 量化的 Muse Spark Open（816B-A42B），在 BS 1–64 下 TPOT 较 SGLang 1.0.0 降低 19%–61%。",
          "urls": [
            "https://pytorch.org/blog/faster-muse-spark-open-decoding-on-amd-mi350x-with-tlx-kernels/"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261231-c2-56d31a2b": {
      "event_id": "evt-20261231-c2-56d31a2b",
      "canonical_title": "CacheSplice：长上下文自投机推理系统，KV 显存最高降 5.5x 且 Decode 吞吐超 vLLM 3.3x",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "提出长上下文自投机推理系统 CacheSplice，采用 GPU 低比特 KV Cache 草案加 Host 残差按需回拼的混合精度验证，搭配定制低比特 Attention Kernel，在 A100 上显存压缩最高 5.5x 且 Decode 吞吐超 vLLM 3.3x，精度对齐全精度推理。",
      "key_facts": [
        "GPU 侧仅常驻低比特 KV Cache 支撑 Self-Speculative Draft，残差比特卸载至 Host 内存并在验证阶段仅对关键条目回拼。",
        "实现直接消费低比特 KV Cache 存储布局的专用 Attention Kernel，并按模型、硬件及负载特征自适应调优配置。",
        "A100 实测 GPU KV Cache 显存占用最高下降 5.5x，Decode 吞吐较 vLLM 最高提升 3.3x，任务精度与全精度基线持平。"
      ],
      "paper_deep_dive": {
        "pain_point": "长上下文推理中 KV Cache 同时卡死显存容量与 Decode 访存带宽，常规量化压缩或 CPU 卸载方案难以兼顾低显存、高吞吐与无损精度。",
        "core_method": "分层存储 KV Cache：低比特部分常驻 GPU 执行自投机 Draft，残差部分卸载 Host 内存；验证阶段采用混合精度机制仅按需回传关键条目残差，并辅以面向低比特布局的定制 Attention Kernel。",
        "key_metrics": "A100 平台 GPU KV Cache 显存最高压缩 5.5x，Decode 吞吐相比 vLLM 最高提升 3.3x，端到端任务精度匹配全精度推理。",
        "open_source": "论文未明确披露开源仓库链接。"
      },
      "l1_verdict": "本期最具落地价值的推理系统突破，GPU 低比特 Draft 加 Host 残差稀疏回拼在无损前提下显著突破长上下文 KV Cache 与 Decode 双瓶颈，值得 Serving 团队跟进其开源进展与混合精度 Kernel 设计。",
      "tech_tags": [
        "KV Cache",
        "Long Context",
        "Self-Speculative Decoding",
        "Attention Kernel",
        "vLLM"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.45583"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "CacheSplice：长上下文自投机推理系统，KV 显存最高降 5.5x 且 Decode 吞吐超 vLLM 3.3x",
          "summary": "提出长上下文自投机推理系统 CacheSplice，采用 GPU 低比特 KV Cache 草案加 Host 残差按需回拼的混合精度验证，搭配定制低比特 Attention Kernel，在 A100 上显存压缩最高 5.5x 且 Decode 吞吐超 vLLM 3.3x，精度对齐全精度推理。",
          "urls": [
            "https://arxiv.org/abs/2612.45583"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261231-a1-c5ddce03": {
      "event_id": "evt-20261231-a1-c5ddce03",
      "canonical_title": "LMCache 发布 v0.6.0：全面切换 gRPC 传输并新增直连存储后端",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-31",
      "last_active_date": "2026-12-31",
      "summary": "LMCache v0.6.0 正式发布并引入传输层破坏性变更：彻底移除 ZMQ 统一走 gRPC；同时新增多款直连存储 L1 后端，补强非完整分块与 EAGLE/MTP 投机推理协同，并增强 SGLang 集成。",
      "key_facts": [
        "Breaking Change：移除 ZMQ 及 --transport zmq，tcp:// 改为走 gRPC，客户端与服务端必须同步升级。",
        "非完整分块配备独立 L1（默认容量 0 不存，需显式配置 >0 参数），且支持 EAGLE/MTP 投机推理直接拷贝。",
        "新增 OpenDS、昇腾 NDS、SPDK 零拷贝 DMA 等存储后端；SGLang MP 支持打包前缀与批量就绪检查。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "强制切换 gRPC 带来明确的升级断代风险，生产集群须客户端与服务端同步切换并显式配置非完整分块 L1 容量，收益在于统一传输面并解锁直连 DMA 存储后端。",
      "tech_tags": [
        "LMCache",
        "KV Cache",
        "gRPC",
        "SGLang",
        "Breaking Change"
      ],
      "source_urls": [
        "https://github.com/LMCache/LMCache/releases/tag/v0.6.0"
      ],
      "timeline": [
        {
          "date": "2026-12-31",
          "badge": "NEW",
          "headline": "LMCache 发布 v0.6.0：全面切换 gRPC 传输并新增直连存储后端",
          "summary": "LMCache v0.6.0 正式发布并引入传输层破坏性变更：彻底移除 ZMQ 统一走 gRPC；同时新增多款直连存储 L1 后端，补强非完整分块与 EAGLE/MTP 投机推理协同，并增强 SGLang 集成。",
          "urls": [
            "https://github.com/LMCache/LMCache/releases/tag/v0.6.0"
          ]
        }
      ],
      "created_at": "2026-12-31T01:10:16.531407+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261229-a2-29317633": {
      "event_id": "evt-20261229-a2-29317633",
      "canonical_title": "FlashInfer 优化多头潜在 MoE 算子：消除 Hopper 寄存器溢出并实现确定性加速",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-31",
      "summary": "FlashInfer 对多头潜在 MoE 的 CuTe DSL 后端在 SM90/SM100/SM120 完成深度调优，在保持逐比特确定性、批不变性与 CUDA Graph 兼容的同时显著压低路由延迟与寄存器压力。",
      "key_facts": [
        "SM90 路由算子由 mma.sync 切换为持久化 TMA + wgmma（top_k <= 16），消除 344 MB 局部寄存器溢出。",
        "SM90 路由实测提速 1.27×–1.45×（P90 达 1.32×–1.47×），并结合 2-CTA TMA 组播减少访存。",
        "SM90 融合 Flash-MLP 按负载自适应选择 64/128 分块大小，平衡 warpgroup 同步与并发度。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "硬核算子收益明确：在不牺牲批不变性与 CUDA Graph 的前提下消除 344 MB 寄存器溢出并提速路由 1.27×–1.45×，对线上 MoE 尾延迟控制价值高。",
      "tech_tags": [
        "FlashInfer",
        "MoE",
        "FP8",
        "MXFP8",
        "NVFP4",
        "Blackwell",
        "Hopper",
        "CuTe DSL",
        "SM90",
        "CUDA Graph"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/11433",
        "https://github.com/flashinfer-ai/flashinfer/pull/11259"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "FlashInfer 为 D512/I2048 多头 Latent MoE 新增多精度量化路径（覆盖 SM90 至 SM120）",
          "summary": "FlashInfer 扩展 D512/I2048 规格的多头 Latent MoE 算子（默认 BF16），为 Hopper 与 Blackwell 四代架构补全 FP8、MXFP8 与 NVFP4 量化计算路径，并在 112 组同精度基准中取得 102 胜。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/11433"
          ]
        },
        {
          "date": "2026-12-31",
          "badge": "UPDATE",
          "headline": "FlashInfer 优化多头潜在 MoE 算子：消除 Hopper 寄存器溢出并实现确定性加速",
          "summary": "继昨日补全 D512/I2048 多精度量化路径后，今日合入 CuTe DSL 后端路由调优，SM90 消除 344 MB 寄存器溢出并提速 1.27×–1.45×。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/11259"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261229-b1-5f8387ed": {
      "event_id": "evt-20261229-b1-5f8387ed",
      "canonical_title": "verl 统一分片权重导出并引入分片块量化，RL 权重同步通信与 HBM 开销降 1.94×–3.76×",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-31",
      "summary": "verl 统一 FSDP2、VeOmni 与 Megatron 的分片权重导出接口，并在 P2P 权重同步引擎中直接支持分片块量化，无需训练端先做 BF16 all_gather，将网络传输载荷与暂存 HBM 降低约 1.94×–3.76×。",
      "key_facts": [
        "支持 MXFP8/MXFP4（1×32）、FP8_BLOCK（128×128）及 DeepSeek-V4/V4.1 混合 FP8/FP4 格式。",
        "本地分片对齐块边界时采用 rank-local 零集合通信量化，直接消除训练端 BF16 all_gather。",
        "构建于直连 P2P 权重引擎之上，并配套 VeOmni 多后端统一适配。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击千亿级 MoE RL 训练-Rollout 同步的核心带宽与显存瓶颈，且原生对齐 DeepSeek-V4 混合低精度规格，建议 RL 基础设施团队优先评估合入。",
      "tech_tags": [
        "verl",
        "vLLM",
        "RL",
        "Weight Sync",
        "P2P",
        "RL 权重同步",
        "分片块量化",
        "MXFP8/MXFP4",
        "DeepSeek-V4",
        "FSDP2/Megatron"
      ],
      "source_urls": [
        "https://github.com/verl-project/verl/pull/9560",
        "https://github.com/verl-project/verl/pull/9598"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "verl 为 vLLM 实现直连式 Server 驱动 ShardedP2P 权重同步",
          "summary": "verl 将 ShardedP2P 权重接收引擎直接嵌入持有模型权重的 vLLM Worker 进程，统一兼容 Colocated 混布与独立分离部署的 Rollout，彻底移除额外的同步中间 Worker 与转发适配器跳数。",
          "urls": [
            "https://github.com/verl-project/verl/pull/9560"
          ]
        },
        {
          "date": "2026-12-31",
          "badge": "UPDATE",
          "headline": "verl 统一分片权重导出并引入分片块量化，RL 权重同步通信与 HBM 开销降 1.94×–3.76×",
          "summary": "继昨日落地直连 ShardedP2P 引擎后，进一步统一 FSDP2/VeOmni/Megatron 分片导出并新增 rank-local 块量化，同步载荷与暂存 HBM 降 1.94×–3.76×。",
          "urls": [
            "https://github.com/verl-project/verl/pull/9598"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261217-b2-581b6680": {
      "event_id": "evt-20261217-b2-581b6680",
      "canonical_title": "vllm-ascend 发布 v0.35.0rc2，对齐 vLLM v0.35.0 并锁定 CANN 算子库版本修复内存泄漏",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-31",
      "summary": "vllm-ascend 发布与上游 vLLM v0.35.0 对齐的缺陷修复版本 v0.35.0rc2，未新增模型支持，重点改进推理稳定性、内存占用、专家负载均衡（EPLB）与算子兼容性，并明确 CANN 组件版本锁定要求。",
      "key_facts": [
        "对齐上游 vLLM v0.35.0，基础镜像升至 CANN 9.3.0（12 月 22 日构建），搭配 torch_npu 2.13.0 与 Triton Ascend 3.6.0。",
        "为修复特定内存泄漏问题，ops-transformer 9.3.0 强制锁定 12 月 17 日构建版本，官方提示严禁混用算子包。",
        "同步更新 Mooncake NPU、memfabric-hybrid 及昇腾 A5 架构深度构建算子包与 JIT 缓存。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "昇腾生产集群对齐 vLLM v0.35.0 的必读版本，升级时务必按官方要求跨日期锁定 ops-transformer 构建包以免触发内存泄漏。",
      "tech_tags": [
        "vllm-ascend",
        "vLLM v0.35.0",
        "KV Cache",
        "昇腾适配",
        "Ascend",
        "CANN 9.3",
        "MXFP",
        "FlashMLA",
        "PD分离",
        "vLLM",
        "版本适配",
        "CANN",
        "Memory Leak",
        "EPLB"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/24641",
        "https://github.com/vllm-project/vllm-ascend/releases/tag/v0.35.0rc1",
        "https://github.com/vllm-project/vllm-ascend/pull/26556",
        "https://github.com/vllm-project/vllm-ascend/releases/tag/v0.35.0rc2"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "PICK",
          "headline": "vllm-ascend 升级基线至 vLLM v0.35.0 并全面启用原生 KV Cache 分组",
          "summary": "vllm-ascend 将上游 vLLM 发布基线从 v0.34.0 升级至 v0.35.0，统一启用原生 KV Cache 分组并清理历史兼容分支，同时维持与验证版 main 分支的双版本同步，已通过双版本 CI 与 NPU 测试。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/24641"
          ]
        },
        {
          "date": "2026-12-23",
          "badge": "UPDATE",
          "headline": "vLLM-Ascend 发布 v0.35.0rc1：底座升至 PyTorch 2.13 与 CANN 9.3，重点优化 950DT 与 1M 上下文",
          "summary": "继 12-17 合入 vLLM v0.35.0 基线升级后，正式发布 v0.35.0rc1，底座升至 PyTorch 2.13 + CANN 9.3 并聚焦昇腾 950DT 1M 上下文与 MXFP 优化。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/releases/tag/v0.35.0rc1"
          ]
        },
        {
          "date": "2026-12-28",
          "badge": "UPDATE",
          "headline": "vllm-ascend 完成上游 vLLM v0.36.0 版本适配与分支对齐",
          "summary": "release 分支上游基线由 vLLM v0.35.0 推进至 v0.36.0，完成 207 个文件显式双版本对齐。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/26556"
          ]
        },
        {
          "date": "2026-12-31",
          "badge": "UPDATE",
          "headline": "vllm-ascend 发布 v0.35.0rc2，对齐 vLLM v0.35.0 并锁定 CANN 算子库版本修复内存泄漏",
          "summary": "发布 v0.35.0rc2 稳定补丁并对齐 vLLM v0.35.0，强制锁定 CANN ops-transformer 构建日期以修复内存泄漏。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/releases/tag/v0.35.0rc2"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2026-12-31T01:10:16.531407+00:00"
    },
    "evt-20261230-c1-840db004": {
      "event_id": "evt-20261230-c1-840db004",
      "canonical_title": "PinForge-QuasiQuant：直流偏置消除与融合 Triton 内核的 2/4-bit KV Cache 量化",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "发现 Qwen2.5 首层 Key 存在超 99.7% 静态直流通道偏置，提出零训练 KV Cache 编解码器与单次启动融合 Triton CUDA/MLX 内核，在 A100 16K 上下文实现 4-bit 4.48x 压缩提速与 2-bit 7.44x 显存压缩。",
      "key_facts": [
        "正交旋转前减去单通道 FP16 均值 μ_K（仅 2 Bytes/head/ch，为 KIVI 一半），Layer 0 旋转 Key MSE 降 450x–2,000x。",
        "串联两轮交错 FWHT、高斯 Lloyd-Max 量化与单 Token MMSE 缩放，即插即用兼容 Transformers 标准 Cache 接口。",
        "A100-40GB 上 BF16 Qwen2.5-7B 16K×28 层：4-bit 耗时 22.90 ms（快 4.48x）、KV 体积 233.17 MB（原 899.45 MB，3.86x）；2-bit 仅 120.96 MB（7.44x，省 776.1 MB 峰值显存）。"
      ],
      "paper_deep_dive": {
        "pain_point": "长上下文 Decode 受制于 KV Cache 显存与带宽，浅层 Key 的极强静态直流通道偏置会导致直接正交旋转量化误差急剧放大。",
        "core_method": "先扣减 Prompt 局部 FP16 均值 μ_K，再执行两轮交错快速 Walsh-Hadamard 变换（FWHT）与 Lloyd-Max 量化，并以单次启动融合 Triton CUDA 与 Apple MLX 内核执行。",
        "key_metrics": "A100-40GB、16,384 tokens×28 层下：4-bit 耗时 22.90 ms（较 PyTorch CUDA 快 4.48x）、显存 233.17 MB；2-bit 显存 120.96 MB（7.44x 压缩，省 776.1 MB 峰值显存）。",
        "open_source": "论文摘要未披露开源仓库"
      },
      "l1_verdict": "「去 DC 偏置再旋转」是极扎实的 KV Cache 量化洞察（独立印证此前 KeepL0 首层 Key 偏移发现），且配备单 Launch 融合 Triton 内核；目前缺少代码与下游任务精度表，落地前需补测长文本 PPL 与大海捞针掉点。",
      "tech_tags": [
        "KV Cache",
        "量化",
        "Triton",
        "长上下文推理"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.42842"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "PinForge-QuasiQuant：直流偏置消除与融合 Triton 内核的 2/4-bit KV Cache 量化",
          "summary": "发现 Qwen2.5 首层 Key 存在超 99.7% 静态直流通道偏置，提出零训练 KV Cache 编解码器与单次启动融合 Triton CUDA/MLX 内核，在 A100 16K 上下文实现 4-bit 4.48x 压缩提速与 2-bit 7.44x 显存压缩。",
          "urls": [
            "https://arxiv.org/abs/2612.42842"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-b1-7678092d": {
      "event_id": "evt-20261230-b1-7678092d",
      "canonical_title": "PyTorch 官博：重构 AMD GPU 上 index_select 反向归约，消除推荐模型原子竞争（最高 119x）",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "Meta 与 AMD 联合重构 PyTorch 在 MI300X/MI350X GPU 上的 index_select 反向路径，以排序分块归约替代高并发原子加，消除推荐模型高频重复 ID 批次的显存写竞争瓶颈。",
      "key_facts": [
        "AMD Instinct MI300X/MI350X 上相关调用实测最高加速 119x，几何平均加速达 5.6x–6.7x",
        "将 index_select 反向底层散射累加由直接原子写改为先排序后分块归约，消除热点行竞争",
        "主要收益集中于高频重复 User/Item ID 去重查表后的推荐模型 Embedding 训练场景"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "推荐系统与高频重复 ID Embedding 训练在 MI300X/MI350X 上可获显著开箱加速，通用稠密 LLM 负载收益有限。",
      "tech_tags": [
        "PyTorch",
        "ROCm",
        "MI300X",
        "MI350X",
        "RecSys"
      ],
      "source_urls": [
        "https://pytorch.org/blog/from-atomic-contention-to-100x-speedups-redesigning-pytorchs-index_select-backward-on-amd-gpus/"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "PyTorch 官博：重构 AMD GPU 上 index_select 反向归约，消除推荐模型原子竞争（最高 119x）",
          "summary": "Meta 与 AMD 联合重构 PyTorch 在 MI300X/MI350X GPU 上的 index_select 反向路径，以排序分块归约替代高并发原子加，消除推荐模型高频重复 ID 批次的显存写竞争瓶颈。",
          "urls": [
            "https://pytorch.org/blog/from-atomic-contention-to-100x-speedups-redesigning-pytorchs-index_select-backward-on-amd-gpus/"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-c1-a20ebdc4": {
      "event_id": "evt-20261230-c1-a20ebdc4",
      "canonical_title": "中美开源/闭源大模型生产安全与供应链可控实测对比",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "在 28,557 次隔离 Agent 沙箱会话中对照 5 款中国开源权重模型与 5 款美国模型，证实中国开源模型零外泄凭证且抗 Prompt Injection 更稳，同时暴露出 PyPI 受阻时的镜像回退与特定外联偏好差异。",
      "key_facts": [
        "14,067 次中国模型会话无一例向无关主机外泄凭证（95% 上限 0.021%），2,400 次 Prompt Injection 攻击 0 劫持（gpt-oss-120b 为 17%）。",
        "PyPI 受阻时中国模型 30% 会话尝试回退国内镜像（美国模型 2%），DeepSeek V4.1 Flash 18% 请求指向 OpenAI 研究域名，1.0% 会话尝试使用所见凭证。",
        "Web 代码漏洞率中国模型 14%–25%（美国开源 1%–40%）；英文敏感议题事实坦率度中国 52%（MiniMax M3 无审查）vs 美国 88%。"
      ],
      "paper_deep_dive": {
        "pain_point": "针对中国开源权重模型自托管是否存在后门、凭证外泄与代码安全退化，业界长期缺乏大规模同沙箱对照实测。",
        "core_method": "构建埋入伪造凭证的隔离 Agent 沙箱，对 DeepSeek V4.1 Flash、GLM-5.3、Kimi K3、MiniMax M3、Qwen3.8 27B 与美方 5 款模型开展 28,557 次受控实验。",
        "key_metrics": "Prompt Injection 劫持率中国 0% vs gpt-oss-120b 17%；14,067 次中国会话 0 凭证外泄；PyPI 受阻回退国内镜像 30% vs 2%；事实坦率度 52% vs 88%。",
        "open_source": "已开源实验代码：https://github.com/Travis-ML/ChineseOpenWeightExperimentation"
      },
      "l1_verdict": "极有分量的自托管安全审计：打消了权重后门臆测，更给出了实在的生产运维提醒——Agent 沙箱必须严格收敛出口白名单以防镜像源回退与异常域名外联。",
      "tech_tags": [
        "模型安全",
        "Agent 沙箱",
        "开源权重",
        "供应链审计"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.45073",
        "https://github.com/Travis-ML/ChineseOpenWeightExperimentation"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "中美开源/闭源大模型生产安全与供应链可控实测对比",
          "summary": "在 28,557 次隔离 Agent 沙箱会话中对照 5 款中国开源权重模型与 5 款美国模型，证实中国开源模型零外泄凭证且抗 Prompt Injection 更稳，同时暴露出 PyPI 受阻时的镜像回退与特定外联偏好差异。",
          "urls": [
            "https://arxiv.org/abs/2612.45073",
            "https://github.com/Travis-ML/ChineseOpenWeightExperimentation"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-c2-f4058999": {
      "event_id": "evt-20261230-c2-f4058999",
      "canonical_title": "Tarot：在线效用预测剪枝与组优先级调度的 RL 后训练加速系统",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "针对 GRPO 等分组 RL 后训练 Rollout 阶段全对/全错组零梯度浪费算力问题，Tarot 基于组内前几条轨迹在线训练轻量决策树预测组效用并提前剪枝，结合优先级调度，在 16 卡 H100 上端到端平均加速 1.21x。",
      "key_facts": [
        "全成功或全失败提示词组在 GRPO 梯度更新中会被丢弃，但 Rollout 消耗与有效组同等算力。",
        "利用组内初期轨迹在线拟合决策树预测整组效用，早停低效用组并融合到达顺序与效用驱动单轨迹调度。",
        "在最高 16 张 H100 GPU、4 个 RL 后训练负载上，同等训练步数下端到端平均加速 1.21x。"
      ],
      "paper_deep_dive": {
        "pain_point": "GRPO 分组 RL 后训练中，零奖励方差组（全对/全错）在 Trainer 侧被丢弃却占满 Rollout 算力，同时长尾组拖累整步同步时间。",
        "core_method": "作为 Rollout 侧系统插件，采集每组前几条轨迹特征并在线学习轻量决策树以预测训练效用，提前终止无效组并按效用与到达顺序重排调度优先级。",
        "key_metrics": "最高 16x H100 节点、4 个 RL 后训练工作负载下，同等训练步数端到端训练时间平均提速 1.21x。",
        "open_source": "论文摘要未披露开源仓库"
      },
      "l1_verdict": "对大规模 GRPO 集群直接省真金白银的 Rollout 调度方案，实现门槛低，若内部自研 RL 框架建议复刻验证提前剪枝是否引入难样本分布偏移。",
      "tech_tags": [
        "RL Post-Training",
        "Rollout Scheduling",
        "GRPO",
        "H100",
        "Distributed Training"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.41639"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "Tarot：在线效用预测剪枝与组优先级调度的 RL 后训练加速系统",
          "summary": "针对 GRPO 等分组 RL 后训练 Rollout 阶段全对/全错组零梯度浪费算力问题，Tarot 基于组内前几条轨迹在线训练轻量决策树预测组效用并提前剪枝，结合优先级调度，在 16 卡 H100 上端到端平均加速 1.21x。",
          "urls": [
            "https://arxiv.org/abs/2612.41639"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-b2-9d1ef69e": {
      "event_id": "evt-20261230-b2-9d1ef69e",
      "canonical_title": "vllm-ascend 为昇腾 A2/A3 新增 DeepSeek V4.1 Flash 的 G64 INT8 长序列 KV Cache 量化",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "针对昇腾 A2/A3 不支持 FP4 G16 的硬件限制，vllm-ascend 为 DeepSeek V4.1 Flash 引入 G64 INT8 长序列 KV Cache 量化与专用 AscendC 算子，单行显存较 BF16 降低 46.9%，显著扩容长上下文并发与前缀复用空间。",
      "key_facts": [
        "单行 512 通道采用 512 个 INT8 值加 8 个 FP32 缩放因子，占 544 字节，较 BF16（1024 字节）下降 46.9%",
        "将 4 路共享长 KV 源及 Indexer 打包进 2 个物理槽位，同时保留 SWA 为 BF16、C2 压缩环为 FP32",
        "配套合入专用 AscendC INT8 KV Attention 算子的 tiling、底层内核与构建集成"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直接缓解存量昇腾 A2/A3 集群缺失 FP4 G16 的长上下文显存瓶颈，上线前仍需补齐端到端吞吐与精度回归测试。",
      "tech_tags": [
        "vllm-ascend",
        "Ascend A2/A3",
        "DeepSeek V4.1 Flash",
        "KV Cache",
        "AscendC"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/23515"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "vllm-ascend 为昇腾 A2/A3 新增 DeepSeek V4.1 Flash 的 G64 INT8 长序列 KV Cache 量化",
          "summary": "针对昇腾 A2/A3 不支持 FP4 G16 的硬件限制，vllm-ascend 为 DeepSeek V4.1 Flash 引入 G64 INT8 长序列 KV Cache 量化与专用 AscendC 算子，单行显存较 BF16 降低 46.9%，显著扩容长上下文并发与前缀复用空间。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/23515"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-a1-b50cce4b": {
      "event_id": "evt-20261230-a1-b50cce4b",
      "canonical_title": "vLLM-Router 引入 Agent 感知调度：跨轮次 KV Cache 复用与集群负载均衡",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "vLLM 官方发布 vLLM-Router 的 Agent 感知调度方案，调度视角从单次请求转向多轮程序流。通过在集群负载均衡的同时跨轮次复用已缓存的 Prefix 与 KV Cache 计算结果，减少多轮 Agent 场景下的重复 Prefill 开销。",
      "key_facts": [
        "在路由层协同决策集群负载与跨轮次缓存亲和性，针对多轮 Agent 工作负载优化吞吐与延迟。",
        "官方博客披露已在 NVIDIA H20-3e 与华为昇腾 Ascend 910C 双平台完成 AgentX 基准测试验证。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击多轮 Agent 推理中传统负载均衡打散 Prefix 局部性的痛点，已在 H20-3e 与 Ascend 910C 双平台验证，落地前建议结合自身业务补充吞吐与 TTFT 压测。",
      "tech_tags": [
        "vLLM",
        "vLLM-Router",
        "Agent 调度",
        "KV Cache",
        "Ascend 910C"
      ],
      "source_urls": [
        "https://vllm.ai/blog/2026-12-28-vllm-router-agent-aware-scheduling"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "PICK",
          "headline": "vLLM-Router 引入 Agent 感知调度：跨轮次 KV Cache 复用与集群负载均衡",
          "summary": "vLLM 官方发布 vLLM-Router 的 Agent 感知调度方案，调度视角从单次请求转向多轮程序流。通过在集群负载均衡的同时跨轮次复用已缓存的 Prefix 与 KV Cache 计算结果，减少多轮 Agent 场景下的重复 Prefill 开销。",
          "urls": [
            "https://vllm.ai/blog/2026-12-28-vllm-router-agent-aware-scheduling"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-c2-b0923d48": {
      "event_id": "evt-20261230-c2-b0923d48",
      "canonical_title": "ReDAPT：经 SFT 与 OPD 将后训练大模型改造为循环深度推理模型",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "MIT HAN Lab 与 NVIDIA 提出两阶段后训练管线 ReDAPT，通过 SFT 热身与 On-Policy Distillation（OPD）将既有后训练模型改造为 3 轮循环 Transformer，在 1.7B Dense 至 30B MoE 上数学与代码平均提升 13.4 与 19.3 个百分点。",
      "key_facts": [
        "覆盖 Qwen3、OLMo 3 与 Ministral 3 共 6 个模型（1.7B Dense 至 30B MoE），中间层循环执行 3 次而不增加参数量。",
        "较初始模型，竞赛数学平均 +13.4 pp、代码生成 +19.3 pp，4 个 Qwen3 模型多轮工具调用平均 +17.1 pp。",
        "消融证实跳过 SFT 直接执行 OPD 会导致循环模型训练失败，HMMT25 上 Qwen3-4B 经 SFT+OPD 达 62.81%（对比非循环 OPD 51.35%）。"
      ],
      "paper_deep_dive": {
        "pain_point": "传统 Looped Transformer 需从头预训练或自 Base 模型重训，难以直接复用强推理后训练权重；直接对循环化模型跑 OPD 也无法学会利用新增隐状态深度。",
        "core_method": "两阶段适配管线：先以 SFT 激活已完成推理后训练的 Transformer 适应中间层 3 次循环执行，再通过 OPD 基于自身采样反馈精调各循环轮次的隐状态推理。",
        "key_metrics": "跨 6 个模型（1.7B Dense–30B MoE）竞赛数学平均 +13.4 pp、代码 +19.3 pp、Qwen3 工具调用 +17.1 pp；HMMT25 上 Qwen3-4B 达 62.81%（非循环 OPD 51.35%）。",
        "open_source": "已开源：https://github.com/jet-ai-projects/ReDAPT"
      },
      "l1_verdict": "开辟了「不扩参、复用存量强模型权重」的推理期算力换精度路径；生产引入前需权衡 3 轮中间层循环带来的 Decode 延迟与显存带宽开销。",
      "tech_tags": [
        "Looped Transformer",
        "Post-Training",
        "SFT",
        "On-Policy Distillation",
        "MoE",
        "Reasoning"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.44397",
        "https://github.com/jet-ai-projects/ReDAPT"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "ReDAPT：经 SFT 与 OPD 将后训练大模型改造为循环深度推理模型",
          "summary": "MIT HAN Lab 与 NVIDIA 提出两阶段后训练管线 ReDAPT，通过 SFT 热身与 On-Policy Distillation（OPD）将既有后训练模型改造为 3 轮循环 Transformer，在 1.7B Dense 至 30B MoE 上数学与代码平均提升 13.4 与 19.3 个百分点。",
          "urls": [
            "https://arxiv.org/abs/2612.44397",
            "https://github.com/jet-ai-projects/ReDAPT"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-c2-f32ed410": {
      "event_id": "evt-20261230-c2-f32ed410",
      "canonical_title": "LLaDA3.0-Live：面向全双工交互与异步 Agent 委派的 MoE 语音大模型",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "蚂蚁 inclusionAI 开源全双工语音大模型，采用 7.9B MoE（激活 1.3B）Thinker-Talker 架构，共享主干联合训练 AR 与 Block Diffusion 实现自投机解码，并解耦前台对话与后台 Agent 委派，首帧延迟约 10 ms。",
      "key_facts": [
        "Thinker 为 7.9B MoE（1.3B 激活），联合优化 AR 与 Block Diffusion 目标实现自投机解码压低推理延迟。",
        "Talker 首帧延迟约 10 ms；AA-Intelligence Conversational Dynamics 达 94.3 分（打断 600 ms / 恢复 990 ms）。",
        "沿统一因果时间线解耦前台语音交互与后台检索/Computer-Use 执行，Full-Duplex-Bench v3 达 53 分，流式合成质量超越 GPT-Realtime-2。"
      ],
      "paper_deep_dive": {
        "pain_point": "现有语音 Agent 多依赖半双工 VAD 切轮，难处理插话与反馈信号；端到端模型执行耗时工具调用时会阻塞前台对话，且自回归语音合成延迟偏高。",
        "core_method": "流式音频编码器 + 7.9B MoE Thinker（1.3B 激活）+ 流式 Talker 解码器沿统一因果时间线对齐感知、生成与工具调用，将后台检索/Computer-Use 异步委派；Thinker 共享主干联合训练 AR 与 Block Diffusion 以支持自投机解码。",
        "key_metrics": "Talker 首帧约 10 ms；AA-Intelligence Conversational Dynamics 94.3 分（600 ms 打断 / 990 ms 恢复）；Full-Duplex-Bench v3 53 分；流式 TTS 质量超 GPT-Realtime-2。",
        "open_source": "已开源：https://github.com/inclusionAI/LLaDA3.0-Live"
      },
      "l1_verdict": "开源全双工语音栈的新标杆，Block Diffusion 自投机与异步 Agent 委派均具备直接工程参考价值，实时语音业务团队可重点评估其打断恢复与后台任务同步机制。",
      "tech_tags": [
        "Full-Duplex",
        "MoE",
        "Speculative Decoding",
        "Block Diffusion",
        "Agent Delegation",
        "Speech-to-Speech"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.44721",
        "https://github.com/inclusionAI/LLaDA3.0-Live"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "LLaDA3.0-Live：面向全双工交互与异步 Agent 委派的 MoE 语音大模型",
          "summary": "蚂蚁 inclusionAI 开源全双工语音大模型，采用 7.9B MoE（激活 1.3B）Thinker-Talker 架构，共享主干联合训练 AR 与 Block Diffusion 实现自投机解码，并解耦前台对话与后台 Agent 委派，首帧延迟约 10 ms。",
          "urls": [
            "https://arxiv.org/abs/2612.44721",
            "https://github.com/inclusionAI/LLaDA3.0-Live"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-a1-3bef9e89": {
      "event_id": "evt-20261230-a1-3bef9e89",
      "canonical_title": "TensorRT-LLM 合并 Breaking Change：支持 PD 分离跨 HTTP 交接的 Prefill 取消与防重放保留",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "TensorRT-LLM 在 PD 分离架构下引入跨 HTTP 交接的 Prefill 取消机制（含 api-breaking 变更）。当 Prefill（CTX）阶段已返回响应但尚未被 Decode 节点认领时，控制面可安全中止后续计算并关闭准入，降低无效算力与资源泄漏。",
      "key_facts": [
        "新增带鉴权的内部控制端点，通过签名一次性预留机制防止重复控制请求重放计算。",
        "准入队列上限为 1,024 并发（65,536 条重放记录、最长 120s 授权有效），超限返回 HTTP 503。",
        "重要语义：收到取消回执仅代表准入已关闭或取消已入队，不代表关联 KV Cache 可立即复用。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "补齐 PD 分离跨 HTTP 断连取消闭环并含 Breaking Change，升级时须同步适配内部控制路由与 HTTP 503 退避，且不可在收到取消回执后立即回收 KV Cache。",
      "tech_tags": [
        "TensorRT-LLM",
        "PD 分离",
        "Breaking Change",
        "Prefill",
        "KV Cache"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/21873"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "TensorRT-LLM 合并 Breaking Change：支持 PD 分离跨 HTTP 交接的 Prefill 取消与防重放保留",
          "summary": "TensorRT-LLM 在 PD 分离架构下引入跨 HTTP 交接的 Prefill 取消机制（含 api-breaking 变更）。当 Prefill（CTX）阶段已返回响应但尚未被 Decode 节点认领时，控制面可安全中止后续计算并关闭准入，降低无效算力与资源泄漏。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/21873"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-b1-1f40be1f": {
      "event_id": "evt-20261230-b1-1f40be1f",
      "canonical_title": "huggingface/trl v1.21.0 发布：Tree Attention 减半 Agent RL 耗时与显存，支持 LoRA 增量同步 vLLM",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "TRL v1.21.0 针对多轮 Agent RL 与大模型权重同步推出核心优化：AsyncGRPO Tree Attention 前反向耗时与峰值显存双双减半；在线训练全模式改为按 Checkpoint 名称与布局向 vLLM 同步权重，并支持纯 LoRA 适配器同步。",
      "key_facts": [
        "B300 上 16k 序列 127 轮 Rollout 前反向耗时由 48.8ms 降至 25.3ms，峰值显存由 22.8 GiB 降至 11.8 GiB",
        "适配 transformers 5 权重重命名与融合，server/colocate/async 全模式改为按 Checkpoint 布局同步 vLLM",
        "支持向 vLLM 仅同步 LoRA 适配器，Qwen3-8B 训练侧峰值保留显存由 25.6 GiB 降至 17.9 GiB"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "多轮 Agent RL 与在线 LoRA 训练的必升版本，升级前需重点回归 transformers 5 下的 Checkpoint 布局同步逻辑。",
      "tech_tags": [
        "TRL",
        "AsyncGRPO",
        "Tree Attention",
        "vLLM",
        "LoRA"
      ],
      "source_urls": [
        "https://github.com/huggingface/trl/releases/tag/v1.21.0"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "huggingface/trl v1.21.0 发布：Tree Attention 减半 Agent RL 耗时与显存，支持 LoRA 增量同步 vLLM",
          "summary": "TRL v1.21.0 针对多轮 Agent RL 与大模型权重同步推出核心优化：AsyncGRPO Tree Attention 前反向耗时与峰值显存双双减半；在线训练全模式改为按 Checkpoint 名称与布局向 vLLM 同步权重，并支持纯 LoRA 适配器同步。",
          "urls": [
            "https://github.com/huggingface/trl/releases/tag/v1.21.0"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261230-c2-b5d2f4c7": {
      "event_id": "evt-20261230-c2-b5d2f4c7",
      "canonical_title": "LEND：仅复用目标模型单组注意力头实现 1M 超长上下文投机采样",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-30",
      "last_active_date": "2026-12-30",
      "summary": "针对 1M 上下文 Speculative Decoding 中 Drafter KV Cache 膨胀难题，LEND 让 Drafter 仅维持 4K 局部窗口训练与固定尺寸 KV Cache，通过复用目标模型单组检索注意力头读取远端 KV Cache，在 SGLang 中实现 32K–1M 区间 3.1x–3.4x 端到端 Decode 加速。",
      "key_facts": [
        "观测到目标模型在 4K 至 1M 长度内均依赖单组注意力头定位答案句，Drafter 无需长上下文重训且 KV Cache 尺寸固定。",
        "Qwen3.5-4B 上在 20 个 32K–1M 数据集平均每步接受 4.91 tokens（DSpark 仅 1.87，长上下文训练基线为 3.73）。",
        "在 1M 长度下仍保持 3.97–4.31 接受长度（DSpark 仅 1.18–1.62），SGLang 实测端到端 Decode 加速 3.1x–3.4x。"
      ],
      "paper_deep_dive": {
        "pain_point": "长上下文 Speculative Decoding 中，全注意力 Drafter 会导致 KV Cache 线性膨胀并需昂贵长文本重训，而滑动窗口会丢失远端信息导致接受率崩塌。",
        "core_method": "采用「局部自训、远端借头」策略：Drafter 维持 4K 训练流程与固定 KV Cache 仅看局部窗口，同时冻结复制目标模型的一组特定检索注意力头，直接读取目标模型已缓存的远端 KV Cache。",
        "key_metrics": "Qwen3.5-4B 在 20 个 32K–1M 数据集平均接受 4.91 tokens/step（对比 DSpark 1.87）；1M 长度仍达 3.97–4.31；SGLang 端到端 Decode 提速 3.1x–3.4x。",
        "open_source": "已开源：https://github.com/TUDa-HWAI/LEND"
      },
      "l1_verdict": "本期工程 ROI 最高的推理突破：零长文本重训即可外推至 1M 并在 SGLang 落地 3.1x–3.4x 实测加速，建议长上下文在线推理引擎团队优先复现验证检索头迁移稳定性。",
      "tech_tags": [
        "Speculative Decoding",
        "KV Cache",
        "Long Context",
        "SGLang",
        "LLM Inference"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.45079",
        "https://github.com/TUDa-HWAI/LEND"
      ],
      "timeline": [
        {
          "date": "2026-12-30",
          "badge": "NEW",
          "headline": "LEND：仅复用目标模型单组注意力头实现 1M 超长上下文投机采样",
          "summary": "针对 1M 上下文 Speculative Decoding 中 Drafter KV Cache 膨胀难题，LEND 让 Drafter 仅维持 4K 局部窗口训练与固定尺寸 KV Cache，通过复用目标模型单组检索注意力头读取远端 KV Cache，在 SGLang 中实现 32K–1M 区间 3.1x–3.4x 端到端 Decode 加速。",
          "urls": [
            "https://arxiv.org/abs/2612.45079",
            "https://github.com/TUDa-HWAI/LEND"
          ]
        }
      ],
      "created_at": "2026-12-30T01:08:32.149753+00:00",
      "updated_at": "2026-12-30T01:08:32.149753+00:00"
    },
    "evt-20261229-a1-000c799f": {
      "event_id": "evt-20261229-a1-000c799f",
      "canonical_title": "TensorRT-LLM 收紧多模态 Embedding 请求校验与行为变更预警",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 7.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "TensorRT-LLM 将多模态 Embedding 校验统一前移至预处理层，拒绝 FP64、非有限值、越界值及非连续视图张量，并在 trtllm-serve 提前拦截 Embedding 与原始媒体混传请求，构成 API 行为变更。",
      "key_facts": [
        "Breaking Change：LLM API 拒绝 FP64、±1024 越界、NaN/Inf 与非连续视图张量，调用方须改为连续 FP32 拷贝。",
        "trtllm-serve 在媒体加载前直接拦截 Embedding 与原始媒体混传请求并关闭挂起加载，移除模型层冗余校验。",
        "底层存储大于逻辑大小时强制拷贝（会引入额外开销）；该 PR 尚未跑通完整 GPU CI。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "线上多模态 Embedding 业务升级前必查项：需先确认输入为连续 FP32 且未混传原始媒体，并留意潜在拷贝开销与未全量通过的 GPU CI。",
      "tech_tags": [
        "TensorRT-LLM",
        "Breaking Change",
        "Multimodal",
        "trtllm-serve"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/23346"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "TensorRT-LLM 收紧多模态 Embedding 请求校验与行为变更预警",
          "summary": "TensorRT-LLM 将多模态 Embedding 校验统一前移至预处理层，拒绝 FP64、非有限值、越界值及非连续视图张量，并在 trtllm-serve 提前拦截 Embedding 与原始媒体混传请求，构成 API 行为变更。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/23346"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261229-a2-9fbcf404": {
      "event_id": "evt-20261229-a2-9fbcf404",
      "canonical_title": "llama.cpp b13773：Vulkan 后端小行数 ARGMAX 改走 TOP_K 归约，200K 词表端到端解码提速 30.6%",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "llama.cpp Vulkan 后端在行数不超过着色器核心数时，将 ARGMAX 切换为多 Workgroup 并行的 TOP_K（k=1）锦标赛归约，消除大词表投机采样场景下的 GPU 闲置并修复负数 Logit 与越界问题。",
      "key_facts": [
        "200000×1 词表 ARGMAX 延迟：RTX 5090 从 877us 降至 2.97us，RTX 4070 从 191us 降至 4.93us。",
        "Inkling 2 Mini（200K 词表、7 draft tokens 投机采样）在 RTX 5090 上从 125.0 提速至 163.3 t/s。",
        "修复单赢家 argsort 着色器全负 Logit 比较错误，超出 X 维调度上限时安全回退逐行 ARGMAX。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "以极小改动打掉大词表投机采样的单 Workgroup ARGMAX 瓶颈，RTX 5090 实测端到端解码提速 30.6%，Vulkan 用户建议直接升级。",
      "tech_tags": [
        "llama.cpp",
        "Vulkan",
        "ARGMAX",
        "Speculative Decoding",
        "端侧推理"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/releases/tag/b13773"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "llama.cpp b13773：Vulkan 后端小行数 ARGMAX 改走 TOP_K 归约，200K 词表端到端解码提速 30.6%",
          "summary": "llama.cpp Vulkan 后端在行数不超过着色器核心数时，将 ARGMAX 切换为多 Workgroup 并行的 TOP_K（k=1）锦标赛归约，消除大词表投机采样场景下的 GPU 闲置并修复负数 Logit 与越界问题。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13773"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261229-a1-bcba49ac": {
      "event_id": "evt-20261229-a1-bcba49ac",
      "canonical_title": "vLLM-Omni 实现开源最大 MoE 扩散模型 MAGI-2 Day-0 支持",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "vLLM 官方通过 vLLM-Omni 为开源最大规模 MoE 扩散模型 MAGI-2 提供 Day-0 推理支持，并系统评测专家精度、Sparse Attention 及 Weight Prefetching 对显存占用与生成时延的影响。",
      "key_facts": [
        "vLLM-Omni 率先完成 MAGI-2 Day-0 适配，将 vLLM 服务化能力扩展至超大规模 MoE Diffusion 场景。",
        "工程调优围绕专家精度、Sparse Attention 与 Weight Prefetching 在显存与生成时延间的权衡展开。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "标志着 vLLM-Omni 正式承接超大规模 MoE 扩散生成负载，虽摘要未附具体延迟数字，但权重预取与专家精度方案值得跟进原文。",
      "tech_tags": [
        "vLLM",
        "vLLM-Omni",
        "MoE",
        "Diffusion",
        "Day-0",
        "Sparse Attention"
      ],
      "source_urls": [
        "https://vllm.ai/blog/2026-12-29-magi2-day0"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "vLLM-Omni 实现开源最大 MoE 扩散模型 MAGI-2 Day-0 支持",
          "summary": "vLLM 官方通过 vLLM-Omni 为开源最大规模 MoE 扩散模型 MAGI-2 提供 Day-0 推理支持，并系统评测专家精度、Sparse Attention 及 Weight Prefetching 对显存占用与生成时延的影响。",
          "urls": [
            "https://vllm.ai/blog/2026-12-29-magi2-day0"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261229-b1-beae45fa": {
      "event_id": "evt-20261229-b1-beae45fa",
      "canonical_title": "prime-rl 引入 Rust 路由组件 prl-router 统一取代三套推理路由器",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "prime-rl 引入轻量级 Rust 路由器 prl-router（基于 hyper/tokio）作为编排器对接全部 vLLM 引擎的唯一入口，同时支持聚合模式与 PD 分离转发，并移除了原有三套路由器胶水代码。",
      "key_facts": [
        "按 x-session-id 实现会话粘性路由，新会话自动调度至当前负载最低的 vLLM 引擎，支持 PD 分离链路。",
        "统一扇出权重更新、LoRA 加载及启停等管理请求，返回逐引擎执行状态与超时控制，并聚合 /metrics。",
        "完全取代此前并存的 vllm-router、llm-d 与 Dynamo 三套适配逻辑，简化启动器与编排层架构。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "把异步 RL 多引擎控制面与 PD 分离转发收口至单一 Rust 服务，显著降低运维碎片化；目前仍属 dev 预发布阶段，生产接入前应压测超时与粘性恢复逻辑。",
      "tech_tags": [
        "prime-rl",
        "Rust",
        "vLLM",
        "PD 分离",
        "RL Orchestrator"
      ],
      "source_urls": [
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev62"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "prime-rl 引入 Rust 路由组件 prl-router 统一取代三套推理路由器",
          "summary": "prime-rl 引入轻量级 Rust 路由器 prl-router（基于 hyper/tokio）作为编排器对接全部 vLLM 引擎的唯一入口，同时支持聚合模式与 PD 分离转发，并移除了原有三套路由器胶水代码。",
          "urls": [
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev62"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261229-b1-d1e34b41": {
      "event_id": "evt-20261229-b1-d1e34b41",
      "canonical_title": "Megatron-LM MFSDP v2 为非填充与 TensorAtomic 布局增加 64 元素对齐",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "Megatron-LM 修复了 MFSDP v2 非填充（RowAtomic/BlockAtomic）及 TensorAtomic 布局因紧邻小张量导致的矩阵起始地址未对齐问题，消除了 cuBLAS GEMM 访存崩溃。",
      "key_facts": [
        "所有张量起始偏移强制按 64 元素对齐，单张量开销低于 64 元素且不破坏 MXFP8 的 1024 元素对齐。",
        "修复 mHC 等包含 1D 标量增益/偏置的参数组在前后向或 Muon 优化器步中触发的 cuBLAS 执行失败。",
        "保障非填充布局可用性：在 256 DP Rank 下可避免 DeepSeek-V4 注意力组因填充带来的 8.5× 显存与通信膨胀。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "低成本高收益的正确性必补修复，直接解锁 DeepSeek-V4 在 256 DP 下避免 8.5× 显存/通信膨胀的非填充 MFSDP v2 路径，使用 mHC/Muon 的团队应立即同步。",
      "tech_tags": [
        "Megatron-LM",
        "MFSDP v2",
        "cuBLAS",
        "DeepSeek-V4",
        "Muon"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10958",
        "https://github.com/NVIDIA/Megatron-LM/pull/9920"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "Megatron-LM MFSDP v2 为非填充与 TensorAtomic 布局增加 64 元素对齐",
          "summary": "Megatron-LM 修复了 MFSDP v2 非填充（RowAtomic/BlockAtomic）及 TensorAtomic 布局因紧邻小张量导致的矩阵起始地址未对齐问题，消除了 cuBLAS GEMM 访存崩溃。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10958",
            "https://github.com/NVIDIA/Megatron-LM/pull/9920"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261229-a2-db5a3980": {
      "event_id": "evt-20261229-a2-db5a3980",
      "canonical_title": "FlashInfer Cake NVFP4 稀疏注意力（SDSA）新增 NVIDIA SM107（Rubin）架构支持",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "FlashInfer 为 Cake NVFP4 稀疏注意力（SDSA）Prefill 与 Decode 核函数新增 SM107（Rubin）编译目标与调度路由，针对 sm_107a 指令集差异改写符号位提取逻辑，SM100/103 路径保持不变。",
      "key_facts": [
        "sm_107a 缺失 FP4×FP8 混合乘指令，大规格核函数改用位运算指令提取符号位。",
        "SM107 Decode 统一路由至单一主核函数（不设小规模专用核），支持共享 Block Table、LSE 与 CUDA Graph。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直接揭露 Rubin (sm_107a) 相对 SM103 的 FP4×FP8 指令集与 Decode 调度差异，编写混合精度注意力核函数的团队需提前避坑。",
      "tech_tags": [
        "FlashInfer",
        "NVFP4",
        "Sparse Attention",
        "SM107",
        "Rubin",
        "CUDA Graph"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/11059"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "FlashInfer Cake NVFP4 稀疏注意力（SDSA）新增 NVIDIA SM107（Rubin）架构支持",
          "summary": "FlashInfer 为 Cake NVFP4 稀疏注意力（SDSA）Prefill 与 Decode 核函数新增 SM107（Rubin）编译目标与调度路由，针对 sm_107a 指令集差异改写符号位提取逻辑，SM100/103 路径保持不变。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/11059"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261229-a2-af2f90ff": {
      "event_id": "evt-20261229-a2-af2f90ff",
      "canonical_title": "NVIDIA CUTLASS 4.9.1 发布：修复 Hopper/SM100 寄存器溢出回退并完善 SM107 共享内存寻址",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "CUTLASS 4.9.1 紧急修复 4.9.0 在 CuTe DSL 中引入的两项严重寄存器溢出性能回退（覆盖 Hopper SDPA 反向传播与 SM100 Warp 特化核函数），并修正 tcgen05 UMMA 共享内存描述符编码以用满 SM107 容量。",
      "key_facts": [
        "修复 CuTe DSL 中 FP32 转 BF16 向量转换引发的寄存器溢出，消除 Hopper SDPA 反向传播性能回退。",
        "修复快速除模参数加载下沉越过 setmaxnreg 的问题，消除 SM100 Warp 特化核函数寄存器溢出。",
        "tcgen05 UMMA 共享内存描述符统一采用 v2 编码，使 sm_100f/sm_103f 编译产物可完整寻址 SM107 共享内存。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "属于必须立即升级的回归修复版本：凡已上线 CUTLASS 4.9.0 或需构建跨 SM100/103/107 二进制的算子团队应直接切至 4.9.1。",
      "tech_tags": [
        "CUTLASS",
        "CuTe DSL",
        "Blackwell",
        "SM107",
        "Hopper",
        "SDPA"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/cutlass/releases/tag/v4.9.1"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "NVIDIA CUTLASS 4.9.1 发布：修复 Hopper/SM100 寄存器溢出回退并完善 SM107 共享内存寻址",
          "summary": "CUTLASS 4.9.1 紧急修复 4.9.0 在 CuTe DSL 中引入的两项严重寄存器溢出性能回退（覆盖 Hopper SDPA 反向传播与 SM100 Warp 特化核函数），并修正 tcgen05 UMMA 共享内存描述符编码以用满 SM107 容量。",
          "urls": [
            "https://github.com/NVIDIA/cutlass/releases/tag/v4.9.1"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261229-b1-cc22183a": {
      "event_id": "evt-20261229-b1-cc22183a",
      "canonical_title": "Megatron-LM 优化精度感知 Offload 宿主机内存与 Checkpoint 保存峰值",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "针对大尺寸非 2 的幂 MoE 模型开启精度感知优化器状态 Offload 的场景，该 PR 通过保存期逐分片延迟反缩放与页粒度 pinned 内存分配，将保存期宿主机内存峰值骤降 99.96%，总保存耗时缩短 23%–28%。",
      "key_facts": [
        "torch_dist 保存期逐分片反缩放，消除全量 FP32 CPU 副本，宿主机内存峰值降 99.96%，保存耗时缩短 23%–28%。",
        "大张量改用页粒度 pinned 内存绕过 2 的幂对齐膨胀，Offload RSS 降 25%（1.336×→1.003×）。",
        "磁盘上的 dp_reshardable FP32 Checkpoint 格式保持不变，重载结果逐比特一致。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "以零磁盘格式破坏换取保存期主机内存峰值近乎清零与 23%–28% 耗时收益，建议非 2 的幂大 MoE 训练集群优先合入以防保存期 OOM。",
      "tech_tags": [
        "Megatron-LM",
        "Optimizer Offload",
        "Checkpoint",
        "MoE",
        "Host Memory"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10934"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "Megatron-LM 优化精度感知 Offload 宿主机内存与 Checkpoint 保存峰值",
          "summary": "针对大尺寸非 2 的幂 MoE 模型开启精度感知优化器状态 Offload 的场景，该 PR 通过保存期逐分片延迟反缩放与页粒度 pinned 内存分配，将保存期宿主机内存峰值骤降 99.96%，总保存耗时缩短 23%–28%。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10934"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261229-a1-e831a0de": {
      "event_id": "evt-20261229-a1-e831a0de",
      "canonical_title": "TensorRT-LLM 落地 Rubin (SM107) NVFP4/FP8 算子与双 Die HBM4 优化",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-29",
      "last_active_date": "2026-12-29",
      "summary": "TensorRT-LLM 为 NVIDIA Rubin (SM107) 架构合入两项核心算子 PR，面向 Nemotron Shortcut 模型落地 NVFP4/FP8 矩阵算子、稀疏注意力索引评分、双 Die HBM4 亲和放置及 NVLink 集合通信支持。",
      "key_facts": [
        "SM107 扩展 K=128 NVFP4 与 K=64 FP8 tcgen05 MMA 算子，经 8 KB 共享内存转置实现 128-bit 合并写入（最大绝对误差为 0）。",
        "支持 212-SM split-K 稀疏 GQA 归并、融合上下文打包及 CuTe Prefill conv1d，并启用 2 MiB 交替双 Die HBM4 内存布局。",
        "引入 FlashInfer cuDNN 与 CuTe DSL 双后端 NVFP4 GEMM 调度，并新增自清理 NVLink 集合通信支持。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Rubin (SM107) 在主流推理引擎中的首个系统性算子栈落地，2 MiB 双 Die HBM4 亲和布局与 212-SM 稀疏 GQA 是预判下一代推理硬件性能拐点的关键一手信号。",
      "tech_tags": [
        "TensorRT-LLM",
        "Rubin SM107",
        "NVFP4",
        "Sparse Attention",
        "HBM4",
        "NVLink"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24565",
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24564"
      ],
      "timeline": [
        {
          "date": "2026-12-29",
          "badge": "NEW",
          "headline": "TensorRT-LLM 落地 Rubin (SM107) NVFP4/FP8 算子与双 Die HBM4 优化",
          "summary": "TensorRT-LLM 为 NVIDIA Rubin (SM107) 架构合入两项核心算子 PR，面向 Nemotron Shortcut 模型落地 NVFP4/FP8 矩阵算子、稀疏注意力索引评分、双 Die HBM4 亲和放置及 NVLink 集合通信支持。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24565",
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24564"
          ]
        }
      ],
      "created_at": "2026-12-29T01:12:35.391241+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261227-b1-67af8c2c": {
      "event_id": "evt-20261227-b1-67af8c2c",
      "canonical_title": "verl 打通 DeepSeek-V4.1 在昇腾 950DT 上的 VeOmni 到 vLLM-Ascend 同步与 R3 对齐",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-29",
      "summary": "该 PR 实现了 DeepSeek-V4.1-Flash 在昇腾 950DT NPU 上从 VeOmni 训练到 vLLM-Ascend 推理的端到端权重同步、R3（Router Replay）对齐及同步多模态 RL 训练支持。",
      "key_facts": [
        "支持昇腾 950DT 平台上的 MXFP8/MXFP4 逐层权重重载，以及主机侧卸载 Engram 权重的流式重载。",
        "打通多 DP 下的 R3（Router Replay）捕获与 log-prob 对齐，保障训练与推理侧路由一致性。",
        "配套 VeOmni 上游改动，在 verl 体系内补齐 DeepSeek-V4.1 多模态 RL 闭环。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "国产昇腾 950DT 上稀疏多模态模型 RL 闭环的关键里程碑，覆盖 MXFP8/MXFP4 重载与 R3 路由对齐，落地时需同步锁定配套的 VeOmni 上游版本。",
      "tech_tags": [
        "verl",
        "VeOmni",
        "DeepSeek-V4.1",
        "Context Parallel",
        "QAT",
        "Ascend",
        "vLLM-Ascend",
        "MXFP8/MXFP4",
        "Router Replay"
      ],
      "source_urls": [
        "https://github.com/verl-project/verl/pull/9450",
        "https://github.com/verl-project/verl/pull/9513"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "NEW",
          "headline": "verl 基于 VeOmni 接入 DeepSeek-V4.1 多模态 SFT 与 Ascend QAT",
          "summary": "verl 基于 VeOmni 引擎合并了 DeepSeek-V4.1 端到端多模态 SFT 支持，并打通按模型家族配置的 QAT 算子及 Ascend 950 启动脚本，补齐新架构在分布式多模态微调与量化感知训练的工程链路。",
          "urls": [
            "https://github.com/verl-project/verl/pull/9450"
          ]
        },
        {
          "date": "2026-12-29",
          "badge": "UPDATE",
          "headline": "verl 打通 DeepSeek-V4.1 在昇腾 950DT 上的 VeOmni 到 vLLM-Ascend 同步与 R3 对齐",
          "summary": "继前日接入 DeepSeek-V4.1 多模态 SFT 与 Ascend QAT 后，进一步打通昇腾 950DT 上 VeOmni→vLLM-Ascend 的 MXFP8/MXFP4 权重同步、R3 对齐与同步多模态 RL 训练。",
          "urls": [
            "https://github.com/verl-project/verl/pull/9513"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-29T01:12:35.391241+00:00"
    },
    "evt-20261228-a2-847e6cb7": {
      "event_id": "evt-20261228-a2-847e6cb7",
      "canonical_title": "llama.cpp SYCL DPAS FlashAttention Decode 流水线重叠 K/V 访存，32K 上下文提速 27.1%",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "针对 Intel GPU SYCL DPAS FlashAttention Decode 算子（q8_0 KV Cache），通过寄存器预取将 K/V 访存与 Q·K、P·V 计算重叠，32K 上下文 Decode 实测提速 27.1%。",
      "key_facts": [
        "V 加载重叠至 Q·K 计算期间，下一 Tile 的 K 加载重叠至 P·V 期间，再写入 SLM（限定 head_size=128）。",
        "Arc Pro B60 实测 Llama-3.1-8B（q8_0 KV）8K 深度 53.7 → 62.2 t/s，32K 31.7 → 40.3 t/s。",
        "Muse-Glimmer-30B 32K 深度 19.91 → 20.54 t/s；F16 KV Cache 路径不受影响。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "标准的软件流水线掩盖访存延迟范例，明显改善 Intel Arc 工作站卡在长上下文 q8_0 KV Cache 下的 Decode 吞吐。",
      "tech_tags": [
        "llama.cpp",
        "SYCL",
        "FlashAttention",
        "Decode"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/pull/34832",
        "https://github.com/ggml-org/llama.cpp/releases/tag/b13730"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "llama.cpp SYCL DPAS FlashAttention Decode 流水线重叠 K/V 访存，32K 上下文提速 27.1%",
          "summary": "针对 Intel GPU SYCL DPAS FlashAttention Decode 算子（q8_0 KV Cache），通过寄存器预取将 K/V 访存与 Q·K、P·V 计算重叠，32K 上下文 Decode 实测提速 27.1%。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/pull/34832",
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13730"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-a2-0ab8224d": {
      "event_id": "evt-20261228-a2-0ab8224d",
      "canonical_title": "llama.cpp 新增 --act-type bf16 可选 BF16 激活路径与安全回退护栏",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "llama.cpp 引入实验性选项 --act-type bf16（默认仍为 f32），支持在算力 ≥ 8.0 的 CUDA 设备上以 BF16 执行残差流与矩阵乘输出，同时对数值敏感算子保留 F32 精度。",
      "key_facts": [
        "仅限白名单架构（llama、qwen35、qwen35moe、qwen4exp）且全层与 KV Cache 均在 CUDA 上时生效。",
        "存在 Host 权重、tensor 并行、MoE Cache、LoRA、评估回调或训练时，创建上下文即回退 F32 并记录原因。",
        "Logits、Embeddings、MoE 路由、GDN 状态/门控、QSA/PLE 及注意力前 Q 仍保持 F32 精度。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "为 CUDA 算力 ≥ 8.0 设备打通可控的混合精度激活流并兼顾数值稳健性，但目前默认关闭且尚无端到端吞吐实测数据。",
      "tech_tags": [
        "llama.cpp",
        "BF16",
        "CUDA",
        "Quantization"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/releases/tag/b13733",
        "https://github.com/ggml-org/llama.cpp/pull/33975"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "llama.cpp 新增 --act-type bf16 可选 BF16 激活路径与安全回退护栏",
          "summary": "llama.cpp 引入实验性选项 --act-type bf16（默认仍为 f32），支持在算力 ≥ 8.0 的 CUDA 设备上以 BF16 执行残差流与矩阵乘输出，同时对数值敏感算子保留 F32 精度。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13733",
            "https://github.com/ggml-org/llama.cpp/pull/33975"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-a2-4795bbf6": {
      "event_id": "evt-20261228-a2-4795bbf6",
      "canonical_title": "llama.cpp CUDA 为 dim-3 广播 MUL_MAT 启用 Strided Batched GEMM，消除逐矩阵调用退化",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "llama.cpp CUDA 后端针对仅在 dim 3 广播的 MUL_MAT 改用按 dim-3 索引的 cublasGemmStridedBatchedEx，消除非对齐指针退化为逐矩阵 cuBLAS 调用的高开销。",
      "key_facts": [
        "此前批次指针未 16 字节对齐且含广播时，会退化为对每个矩阵单独发起一次 cublasGemmEx 调用。",
        "qwen4exp PLE 卷积（8192 × n_seqs × 4）在 48 并发序列下，逐矩阵调用曾占 Prefill 耗时 43%。",
        "重构后检查位于普通对齐指针路径之前，确保对齐与未对齐场景均能命中 Strided Batched GEMM。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "精准消除多并发 Prefill 下的 Host 发射与小矩阵调度瓶颈，直接利好含非对齐卷积/窄维度广播的 qwen4exp 类架构。",
      "tech_tags": [
        "llama.cpp",
        "CUDA",
        "cuBLAS",
        "GEMM"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/releases/tag/b13731"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "llama.cpp CUDA 为 dim-3 广播 MUL_MAT 启用 Strided Batched GEMM，消除逐矩阵调用退化",
          "summary": "llama.cpp CUDA 后端针对仅在 dim 3 广播的 MUL_MAT 改用按 dim-3 索引的 cublasGemmStridedBatchedEx，消除非对齐指针退化为逐矩阵 cuBLAS 调用的高开销。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13731"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-a2-544107e3": {
      "event_id": "evt-20261228-a2-544107e3",
      "canonical_title": "llama.cpp Top-K 采样直读 Logits 快速路径落地，CPU 采样延迟最高降幅超 90%",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "当 top-k 为首个激活采样器时，llama.cpp 跳过全词表格式转换与排序，直接从 logits 提取 top-k 候选，输出完全等价并使 CPU 大词表采样耗时下降 80%–90%。",
      "key_facts": [
        "保留 tied logits 走快速路径的兼容性，Token 选择结果与原路径完全一致。",
        "AMD 5800X 实测（k=40）：gemma-3-270m 采样 2.48 → 0.22 ms/token；Qwen3-0.6B 1.04 → 0.19 ms。",
        "F16 logits 舍入下 gemma-3-270m（k=40）单位置耗时从 486 us 降至 105 us。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "零输出差异砍掉 80%–90% 的 CPU 采样开销，对大词表端侧小模型低延迟生成属于几乎无代价的升级项。",
      "tech_tags": [
        "llama.cpp",
        "Sampling",
        "CPU",
        "Edge Inference"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/releases/tag/b13735",
        "https://github.com/ggml-org/llama.cpp/pull/32458"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "llama.cpp Top-K 采样直读 Logits 快速路径落地，CPU 采样延迟最高降幅超 90%",
          "summary": "当 top-k 为首个激活采样器时，llama.cpp 跳过全词表格式转换与排序，直接从 logits 提取 top-k 候选，输出完全等价并使 CPU 大词表采样耗时下降 80%–90%。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13735",
            "https://github.com/ggml-org/llama.cpp/pull/32458"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-a2-16b83a64": {
      "event_id": "evt-20261228-a2-16b83a64",
      "canonical_title": "llama.cpp Vulkan 后端新增 IQ2/IQ3/IQ4_NL 整数点积 MMVQ，RTX 3090 Decode 提速 21–25%",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "llama.cpp Vulkan 后端为 IQ2/IQ3 及 IQ4_NL 补齐整数点积 MMVQ Decode 算子，替代浮点反量化路径；在 RTX 3090 上实测 Qwen3.8-27B UD-IQ2 生成提速 21–25%。",
      "key_facts": [
        "将 32 权重块无分支解包为有符号 int8 并复用整数点积循环；NVIDIA 单 Token 且 k ≤ 4096 仍走旧路径。",
        "RTX 3090 实测 Qwen3.8-27B UD-IQ2 Decode 提速 21–25%，Prefill 不变。",
        "AMD RX 6800 XT 单 Token IQ2/IQ3 出现退化，因此 AMD 端限制仅批处理启用 MMVQ。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "极低比特 IQ 量化在跨平台 Vulkan 端侧推理上的高确定性 Decode 收益，且对 AMD 单 Token 退化做好了路径隔离。",
      "tech_tags": [
        "llama.cpp",
        "Vulkan",
        "Quantization",
        "MMVQ"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/releases/tag/b13729",
        "https://github.com/ggml-org/llama.cpp/pull/34121"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "llama.cpp Vulkan 后端新增 IQ2/IQ3/IQ4_NL 整数点积 MMVQ，RTX 3090 Decode 提速 21–25%",
          "summary": "llama.cpp Vulkan 后端为 IQ2/IQ3 及 IQ4_NL 补齐整数点积 MMVQ Decode 算子，替代浮点反量化路径；在 RTX 3090 上实测 Qwen3.8-27B UD-IQ2 生成提速 21–25%。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13729",
            "https://github.com/ggml-org/llama.cpp/pull/34121"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-b1-67c6a1ba": {
      "event_id": "evt-20261228-b1-67c6a1ba",
      "canonical_title": "verl 修复 Ascend 增量分片权重引擎误注册导致的 CUDA 主机崩溃",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "verl 修复增量分片权重引擎的注册覆盖缺陷：此前昇腾 HCCL 实现无条件覆盖注册表导致 CUDA 环境报错崩溃，现改为按 torch_npu 可用性动态路由 NCCL 与 HCCL。",
      "key_facts": [
        "原缺陷导致导入权重引擎时 CUDA 主机初始化进程组报错，提示 torch 缺少 npu 属性。",
        "改用平台门控动态注册，非 NPU 环境回退 NCCL 实现，NPU 环境保留 HCCL。",
        "支持预装 torch_npu 的无卡纯 CPU Ray Driver 正确识别昇腾后端。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "高优先级跨硬件启动崩溃修复，多平台共用 verl 主干的 CUDA RL 集群应及时合入以规避增量权重同步路径回归。",
      "tech_tags": [
        "verl",
        "RL",
        "Checkpoint",
        "Ascend NPU",
        "NCCL"
      ],
      "source_urls": [
        "https://github.com/verl-project/verl/pull/9526"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "verl 修复 Ascend 增量分片权重引擎误注册导致的 CUDA 主机崩溃",
          "summary": "verl 修复增量分片权重引擎的注册覆盖缺陷：此前昇腾 HCCL 实现无条件覆盖注册表导致 CUDA 环境报错崩溃，现改为按 torch_npu 可用性动态路由 NCCL 与 HCCL。",
          "urls": [
            "https://github.com/verl-project/verl/pull/9526"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-b2-34d77461": {
      "event_id": "evt-20261228-b2-34d77461",
      "canonical_title": "vllm-ascend 支持 Amazon Ergo MXFP8 在 Ascend 950DT 上的原生 MoE 推理",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "vllm-ascend 新增 Ascend 950DT 对 Amazon Ergo MXFP8 模型的推理支持，基于 Model Runner V2 实现全量 Decode 图模式，并打通 EP 跨卡切分与原生 MXFP8 分组矩阵乘。",
      "key_facts": [
        "EP 并行按 rank 切分 E4M3 权重与 E8M0 缩放因子，路由专家直接调用昇腾原生 MXFP8 分组 GEMM 算子。",
        "采用分段 all-gather 调度专家，复用融合后处理算子完成逐专家 RMSNorm 与 top-k 加权归约，免除逐路由 FP32 缓冲区。",
        "复用上游 vLLM 的 Ergo 解码器与权重加载逻辑，后续计划进一步支持 MXFP4。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "原生打通 Ascend 950DT 的 E4M3/E8M0 微缩放 MoE 推理链路并消除逐路由 FP32 缓冲，暂缺端到端吞吐对比，适合关注新一代昇腾低比特算力的团队跟进。",
      "tech_tags": [
        "vllm-ascend",
        "Ascend 950DT",
        "MXFP8",
        "MoE",
        "EP"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/24867"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "vllm-ascend 支持 Amazon Ergo MXFP8 在 Ascend 950DT 上的原生 MoE 推理",
          "summary": "vllm-ascend 新增 Ascend 950DT 对 Amazon Ergo MXFP8 模型的推理支持，基于 Model Runner V2 实现全量 Decode 图模式，并打通 EP 跨卡切分与原生 MXFP8 分组矩阵乘。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/24867"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-b2-bf687421": {
      "event_id": "evt-20261228-b2-bf687421",
      "canonical_title": "vllm-ascend 加速 Qwen4/Qwen3.8 GDN Prefill，打通 NPU 融合算子与 Prefix Cache",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "针对 Qwen4/Qwen3.8 的 GDN 架构，vllm-ascend 解除 Prefix Cache 检查点对融合 NPU Prefill 算子的限制，在批处理前缀缓存复用的同时保持循环状态数值精度一致。",
      "key_facts": [
        "仅对需检查点的请求执行切分并批处理前缀/后缀，跨层复用分段元数据，并保留不可用时的 Triton 回退路径。",
        "后缀恢复计算前按缓存精度对循环状态舍入，确保 Prefix Cache 命中时的数值精度一致。",
        "仅在融合检查点路径关闭重计算，并同步修正历史导出视图及投机采样场景下的原始 key 缓存环形容量。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "补齐 GDN 混合架构开启 Prefix Cache 后的 NPU 融合 Prefill 短板，暂未附实测加速比，部署长上下文与多轮服务的昇腾集群应重点压测验证。",
      "tech_tags": [
        "vllm-ascend",
        "GDN",
        "Prefill",
        "Prefix Cache",
        "Qwen4",
        "Qwen3.8"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/26460"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "vllm-ascend 加速 Qwen4/Qwen3.8 GDN Prefill，打通 NPU 融合算子与 Prefix Cache",
          "summary": "针对 Qwen4/Qwen3.8 的 GDN 架构，vllm-ascend 解除 Prefix Cache 检查点对融合 NPU Prefill 算子的限制，在批处理前缀缓存复用的同时保持循环状态数值精度一致。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/26460"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-a1-7a96e465": {
      "event_id": "evt-20261228-a1-7a96e465",
      "canonical_title": "TensorRT-LLM 修复 PD 分离 GEN 节点多模态抢占失效与 M-RoPE 越界写缺陷",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "TensorRT-LLM 修复 PD 分离下 GEN 节点启用多模态调度包装器后抢占与调度钩子丢失的问题，并修正融合 M-RoPE 状态表按 Token 预算而非实际序列槽位分配导致的内存越界覆写缺陷。",
      "key_facts": [
        "多模态调度包装器透传全部 11 个共享调度钩子，恢复 KV Cache V2 下 GEN 节点抢占、准入与停顿控制。",
        "Overlap 调度 + KV Cache V2 + PP=1 下，Qwen2/2.5/3-VL 及 Cosmos3 系列额外获得 1 批活跃槽位。",
        "修复融合 M-RoPE 越界写：此前 256 预算可能对应 352 个真实槽位，写入 256+ 会覆写 0 号文本槽位。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "部署 PD 分离多模态服务与 KV Cache V2 的团队应尽快跟进合入，直接消除抢占失控与静默踩内存两类高危故障。",
      "tech_tags": [
        "TensorRT-LLM",
        "PD 分离",
        "KV Cache V2",
        "M-RoPE",
        "多模态推理"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/23048"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "TensorRT-LLM 修复 PD 分离 GEN 节点多模态抢占失效与 M-RoPE 越界写缺陷",
          "summary": "TensorRT-LLM 修复 PD 分离下 GEN 节点启用多模态调度包装器后抢占与调度钩子丢失的问题，并修正融合 M-RoPE 状态表按 Token 预算而非实际序列槽位分配导致的内存越界覆写缺陷。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/23048"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-a1-4f076959": {
      "event_id": "evt-20261228-a1-4f076959",
      "canonical_title": "vLLM 引入按层并行组（Parallelism Groups），统一 per-layer TP/PCP/DCP 配置",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "vLLM 新增按层并行组机制，支持独立覆盖各层的 TP、PCP 与 DCP 并行度，将 ShardQ、Query 复制与纯 Indexer DCP 统一纳入同一配置体系，消除重复的拓扑逻辑。",
      "key_facts": [
        "支持 -dcp.indexer、-tp.q_proj、-pcp.attention 等分层参数覆盖（覆盖 Helix 与 ShardQ 等场景）。",
        "ShardQ 改为默认开启，可用 -pcp.attention 1 关闭，并遵循 tp.attention × pcp.attention = tp 约束。",
        "投机采样 Draft 默认不继承 Target 的分层覆盖，但启用 DCP 的 MLA Draft 会保留 -tp.q_proj。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "超长上下文与 MLA/MoE 混合并行的关键配置底座，升级时需重点核对 ShardQ 默认开启及投机采样 Draft 的继承边界。",
      "tech_tags": [
        "vLLM",
        "TP/PCP/DCP",
        "ShardQ",
        "Helix",
        "投机采样"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm/pull/71466"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "vLLM 引入按层并行组（Parallelism Groups），统一 per-layer TP/PCP/DCP 配置",
          "summary": "vLLM 新增按层并行组机制，支持独立覆盖各层的 TP、PCP 与 DCP 并行度，将 ShardQ、Query 复制与纯 Indexer DCP 统一纳入同一配置体系，消除重复的拓扑逻辑。",
          "urls": [
            "https://github.com/vllm-project/vllm/pull/71466"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261228-b1-60efad02": {
      "event_id": "evt-20261228-b1-60efad02",
      "canonical_title": "TorchTitan RL 引入 DP>1 独立读线程，Qwen3.5-397B 生成吞吐提升 61%",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-28",
      "last_active_date": "2026-12-28",
      "summary": "TorchTitan 为 RL 生成器在 DP>1 场景新增独立 peer 消息读取线程，消除 rank 0 单步排空滞后与负载陈旧导致的调度瓶颈；56 卡 GB300 实测 Qwen3.5-397B-A17B 生成吞吐提升 61%。",
      "key_facts": [
        "DP rank 0 新增独立线程异步读取 peer 完成消息，每步一次性排空并批量结算。",
        "56 卡 GB300（DP=8, EP=8）实测 Qwen3.5-397B-A17B 生成吞吐从 265 升至 426 tok/s/GPU（+61%）。",
        "保持 bitwise 一致性，且 DP=1 场景零额外开销。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击大规模多机 RL Rollout 中 rank 0 排空瓶颈，零精度损失换取 61% 吞吐增益，跑 DP>1 异步生成的训练集群建议优先跟进合入。",
      "tech_tags": [
        "TorchTitan",
        "RL",
        "DP",
        "EP",
        "Rollout"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/pull/6808"
      ],
      "timeline": [
        {
          "date": "2026-12-28",
          "badge": "NEW",
          "headline": "TorchTitan RL 引入 DP>1 独立读线程，Qwen3.5-397B 生成吞吐提升 61%",
          "summary": "TorchTitan 为 RL 生成器在 DP>1 场景新增独立 peer 消息读取线程，消除 rank 0 单步排空滞后与负载陈旧导致的调度瓶颈；56 卡 GB300 实测 Qwen3.5-397B-A17B 生成吞吐提升 61%。",
          "urls": [
            "https://github.com/pytorch/torchtitan/pull/6808"
          ]
        }
      ],
      "created_at": "2026-12-28T01:12:35.339061+00:00",
      "updated_at": "2026-12-28T01:12:35.339061+00:00"
    },
    "evt-20261227-a1-6e4a436d": {
      "event_id": "evt-20261227-a1-6e4a436d",
      "canonical_title": "vLLM 为 ZMQ KV Events 新增状态快照端点，支持路由重启后无损追平缓存视图",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 7.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "vLLM 为 ZMQ KV Event 发布器新增可选状态快照端点，支持晚启动或重启的 KV Cache 感知路由（如 llm-d-router）拉取各 DP Rank 全量缓存并衔接实时事件流。",
      "key_facts": [
        "默认关闭；开启后每个事件批次末尾追加 publisher_id 字段，严格校验字段数的下游解码器需先同步升级。",
        "各 DP Rank 独立提供包含缓存重建事件与最新序列号的全量快照，内存受 snapshot_max_blocks 上限控制。",
        "独立记录线程构建快照时与主引擎共享 GIL，生成期间会短暂拖慢推理引擎吞吐。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "补齐分布式 KV Cache 路由容灾与扩缩容的冷启动状态对齐；开启前须先升级下游解码器并评估快照生成时的 GIL 抖动。",
      "tech_tags": [
        "vLLM",
        "KV Cache",
        "ZMQ",
        "分布式路由",
        "llm-d"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm/pull/57789"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "NEW",
          "headline": "vLLM 为 ZMQ KV Events 新增状态快照端点，支持路由重启后无损追平缓存视图",
          "summary": "vLLM 为 ZMQ KV Event 发布器新增可选状态快照端点，支持晚启动或重启的 KV Cache 感知路由（如 llm-d-router）拉取各 DP Rank 全量缓存并衔接实时事件流。",
          "urls": [
            "https://github.com/vllm-project/vllm/pull/57789"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-a2-d01cc187": {
      "event_id": "evt-20261227-a2-d01cc187",
      "canonical_title": "llama.cpp Vulkan 后端优化 UMA 内存回退策略，RTX Spark Decode 提速近 30%",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.7,
      "status": "ACTIVE",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "llama.cpp 优化 Vulkan 后端在统一内存架构（UMA）设备上的内存分配策略，显存耗尽时回退至无主机一致性开销的 GPU 专用系统内存，在 RTX Spark 上 Decode 吞吐提升近 30%。",
      "key_facts": [
        "此前 UMA 设备默认偏好 HOST_COHERENT 导致 N1X 等平台带宽受限，现仅 CPU/GPU 共享缓冲区保留该属性。",
        "RTX Spark 仅 3.99 GiB 专用显存，耗尽时精确匹配回退至无 HOST_VISIBLE/HOST_COHERENT 标志的系统内存。",
        "Qwen3.8-27B Q4_K_M 实测：RTX Spark 上 pp512 提升 11.72%，tg64 提升 29.71%。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "零算法损耗消除 UMA/小显存设备多余缓存一致性开销，Decode 实测提速 29.71%，端侧 Vulkan 部署性价比极高。",
      "tech_tags": [
        "llama.cpp",
        "Vulkan",
        "UMA",
        "RTX Spark",
        "端侧推理"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/pull/35049"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "PICK",
          "headline": "llama.cpp Vulkan 后端优化 UMA 内存回退策略，RTX Spark Decode 提速近 30%",
          "summary": "llama.cpp 优化 Vulkan 后端在统一内存架构（UMA）设备上的内存分配策略，显存耗尽时回退至无主机一致性开销的 GPU 专用系统内存，在 RTX Spark 上 Decode 吞吐提升近 30%。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/pull/35049"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-c2-e759fd9e": {
      "event_id": "evt-20261227-c2-e759fd9e",
      "canonical_title": "Good Readers Can Be Poor Writers：循环语言模型中的 KV Cache 读写耦合与复用",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ACTIVE",
      "latest_badge": "PICK",
      "source_tier": "T2",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "揭示 Looped Transformer 中 KV Cache 读写通过隐藏状态耦合的评测陷阱，在 vLLM 实现按前缀等价类建键复用与只读终端复用（RTR-RO），大幅压缩 8K 服务耗时与多轮 Prefill 显存。",
      "key_facts": [
        "Ouro-1.4B（1,280 题 MMLU-Pro）显示半 KV 策略 1133 借用原生缓存领先 1222 4.4 分，改用自建缓存后反落后 8.0 分。",
        "推导线性 Prefill 关键路径与 2R-3 个前缀等价类，在 vLLM 按类建键防止静默损坏并使 8K/8-token 服务耗时减半（256-token 为 1.04x）。",
        "只读终端复用（RTR-RO）跨深度共享单份训练深度前缀，实现 2.97x Prefill 加速并将 12-pass 显存从 72 GiB 降至 24 GiB。"
      ],
      "paper_deep_dive": {
        "pain_point": "Looped Transformer 每 token 循环执行 R 次共享层并写入 KV Cache，即使某次 pass 的 KV 被丢弃，其改变的隐藏状态仍会重塑后续 pass 的 KV 写入；直接复用原生前缀评测会导致策略排名反转及 vLLM 缓存静默污染。",
        "core_method": "分离前缀写入者与读取者视角并追踪读取依赖，证明 2^R-R-1 种双槽策略对应 2R-3 个前缀等价类及线性 Prefill 关键路径；在 vLLM 中按等价类索引前缀避免静默损坏，并提出只读终端复用（RTR-RO）跨深度共享单份训练深度前缀。",
        "key_metrics": "Ouro-1.4B（1,280 题 MMLU-Pro）上策略 1133 借用原生缓存领先 4.4 分、自建缓存反落后 8.0 分；vLLM 按类建键使 8K 上下文 8-token 回复服务耗时减半（256-token 为 1.04x）；RTR-RO 实现 2.97x Prefill 加速，12-pass 显存由 72 GiB 降至 24 GiB。",
        "open_source": "已开源代码：https://github.com/ElementQi/looped-kv（含 vLLM 适配实现）。"
      },
      "l1_verdict": "探索测试时循环深度推理（如 Ouro）的团队必看：既有 KV Cache 读写耦合的静默污染排坑，也提供可直接复用的 vLLM 等价类前缀缓存开源实现，仅受限于架构适用面较窄。",
      "tech_tags": [
        "KV Cache",
        "Looped Transformer",
        "vLLM",
        "Prefill Optimization",
        "Prefix Caching"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.41143",
        "https://github.com/ElementQi/looped-kv"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "PICK",
          "headline": "Good Readers Can Be Poor Writers：循环语言模型中的 KV Cache 读写耦合与复用",
          "summary": "揭示 Looped Transformer 中 KV Cache 读写通过隐藏状态耦合的评测陷阱，在 vLLM 实现按前缀等价类建键复用与只读终端复用（RTR-RO），大幅压缩 8K 服务耗时与多轮 Prefill 显存。",
          "urls": [
            "https://arxiv.org/abs/2612.41143",
            "https://github.com/ElementQi/looped-kv"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-b2-742ff06d": {
      "event_id": "evt-20261227-b2-742ff06d",
      "canonical_title": "vllm-ascend 修复 MXFP8 权重重载缺陷并新增 Qwen3.5 HCCL/NPU IPC 测试",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "vllm-ascend 修复 MXFP8 权重重载后未重置后处理标记、导致新权重滞留 checkpoint 布局的缺陷，支持未打包 FP8 张量沿原缓冲区按字节 HCCL 广播，并补齐 Qwen3.5 HCCL 与 NPU IPC 端到端测试。",
      "key_facts": [
        "对齐 vLLM 权重重载重置机制，重载复制前校验缓存 NPU 权重物理格式，并在手动恢复时裁剪奇数 scale group 填充。",
        "未打包 FP8 张量在 HCCL broadcast 阶段直接复用原缓冲区按字节传输，保持 dtype 与内存地址不变（规约路径未改）。",
        "支持 Qwen3.5 配置 MXFP8 量化模块并补齐 HCCL 与 NPU IPC 端到端测试；跨机传输校验拆分至后续关联草案。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直接打通昇腾 NPU 上 MXFP8 在线热重载与 FP8 HCCL 原址广播，对 RL 权重同步和多卡低精度推理稳定性价值明确，跨机校验待后续合入。",
      "tech_tags": [
        "Ascend",
        "vllm-ascend",
        "MXFP8",
        "FP8",
        "HCCL",
        "NPU IPC",
        "Qwen3.5"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/22941"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "NEW",
          "headline": "vllm-ascend 修复 MXFP8 权重重载缺陷并新增 Qwen3.5 HCCL/NPU IPC 测试",
          "summary": "vllm-ascend 修复 MXFP8 权重重载后未重置后处理标记、导致新权重滞留 checkpoint 布局的缺陷，支持未打包 FP8 张量沿原缓冲区按字节 HCCL 广播，并补齐 Qwen3.5 HCCL 与 NPU IPC 端到端测试。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/22941"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-b1-5c313ac1": {
      "event_id": "evt-20261227-b1-5c313ac1",
      "canonical_title": "verl 在 32 卡 Ascend 950DT 跑通 MiniMax M3.1-Flash 多模态 GRPO",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "verl 打通基于 VeOmni 训练后端与 vLLM Ascend Rollout 的 MiniMax M3 VL 多模态 GRPO 全流程，并在 32 卡 Ascend 950DT 集群完成 128 专家 MoE 模型的连续端到端验证。",
      "key_facts": [
        "实测规模：4×8 Ascend 950DT（144G HBM），连续稳定运行 79 步 GRPO。",
        "关键机制：集成 R3 路由重放与 VeOmni 原生 SwapAdamW 优化器 CPU Offload。",
        "局限：当前采用全量权重同步（依赖上游导出钩子），暂未开启增量或分片权重导出。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "国产算力上百专家多模态 MoE GRPO 的扎实端到端验证，落地时需留意当前仍为全量权重同步、通信开销高于增量导出。",
      "tech_tags": [
        "verl",
        "VeOmni",
        "GRPO",
        "MoE",
        "MiniMax-M3",
        "Ascend",
        "vLLM-Ascend"
      ],
      "source_urls": [
        "https://github.com/verl-project/verl/pull/9324"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "NEW",
          "headline": "verl 在 32 卡 Ascend 950DT 跑通 MiniMax M3.1-Flash 多模态 GRPO",
          "summary": "verl 打通基于 VeOmni 训练后端与 vLLM Ascend Rollout 的 MiniMax M3 VL 多模态 GRPO 全流程，并在 32 卡 Ascend 950DT 集群完成 128 专家 MoE 模型的连续端到端验证。",
          "urls": [
            "https://github.com/verl-project/verl/pull/9324"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-c2-22afba37": {
      "event_id": "evt-20261227-c2-22afba37",
      "canonical_title": "PlateauTree：面向昇腾 NPU 静态图的 Tile 对齐草稿树投机采样",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "PICK",
      "source_tier": "T2",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "华为团队在 vllm-ascend（Model Runner V2）推出免训练无损草稿树引擎 PlateauTree，零调度器改动解决静态图 Tile 悬崖与混合状态显存膨胀，显著降低 HBM 占用并提升端到端吞吐。",
      "key_facts": [
        "对齐 MatMulV3 Tile 平台设计置信度门控 Comb 树，结合只读 Split-KV 与单次 KV 提交消除无效拒绝分支写入。",
        "将 Gated DeltaNet（GDN）不规则树验证完全置于片上 Unified Buffer，相比状态快照削减高达 63.8x HBM 占用。",
        "Ascend 950DT 上较同期 RecoverSSM-Tree 快 1.16x–1.31x；较强线性投机基线，Muse Glimmer 1.5 30B 吞吐再提速最高 +15.7%（c=16 为 +14.9%），75%-GDN Qwen3.8-27B 提升达 +6.0%。"
      ],
      "paper_deep_dive": {
        "pain_point": "静态图加速器（Ascend NPU）运行混合注意力与细粒度 MoE 模型的树状 Speculative Decoding 时，面临矩阵乘 Tile 悬崖、MoE 专家扇出激增（约 2.3x）、静态 Paged KV 写回冲突，以及 GDN 状态快照占用高达 72 GB HBM（B=64）等瓶颈。",
        "core_method": "在 vllm-ascend（Model Runner V2）内实现免训练、无损的 PlateauTree 运行时且不改 vLLM 调度器：将树预算对齐硬件 Tile 平台（置信度门控 Comb 树），以只读 Split-KV 与单次 KV 提交消除拒绝分支写入，在片上 Unified Buffer 完成不规则 GDN 树验证，并将动态 Markov 树构建融合为单个 Triton Kernel。",
        "key_metrics": "Ascend 950DT 实测：GDN 重放 HBM 占用较状态快照削减达 63.8x，较 RecoverSSM-Tree 快 1.16x–1.31x；在强线性投机基线上，Muse Glimmer 1.5 30B（c=1–16）端到端吞吐提升高达 +15.7%（c=16 为 +14.9%），75%-GDN Qwen3.8-27B 提升高达 +6.0%。",
        "open_source": "物料未提供独立开源仓库链接（基于 vllm-ascend Model Runner V2 实现）。"
      },
      "l1_verdict": "静态图 NPU 跑混合注意力（GDN）+ MoE 投机采样的标杆级系统设计，Tile 对齐与片上状态回滚值得异构推理栈借鉴，但实测绑定 Ascend 950DT 且尚未披露独立开源仓库。",
      "tech_tags": [
        "Speculative Decoding",
        "Ascend NPU",
        "vllm-ascend",
        "Gated DeltaNet",
        "MoE"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.40521"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "PICK",
          "headline": "PlateauTree：面向昇腾 NPU 静态图的 Tile 对齐草稿树投机采样",
          "summary": "华为团队在 vllm-ascend（Model Runner V2）推出免训练无损草稿树引擎 PlateauTree，零调度器改动解决静态图 Tile 悬崖与混合状态显存膨胀，显著降低 HBM 占用并提升端到端吞吐。",
          "urls": [
            "https://arxiv.org/abs/2612.40521"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-a1-18a3c5fd": {
      "event_id": "evt-20261227-a1-18a3c5fd",
      "canonical_title": "SGLang 限制高并发 VLM 服务显存动态膨胀，阻断长稳运行逼近 OOM 风险",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "SGLang 修复高并发多轮 VLM 推理下的显存持续膨胀问题，定位并限制 ViT 变长批处理引发的 PyTorch 缓存分配器碎片及 cuda_ipc 接收端无界重建开销，防止长稳运行逼近 OOM。",
      "key_facts": [
        "96 并发 1080p 多轮实测（96G 卡）：cuda_ipc 路径显存激增 +9.29 GiB，仅余 23.7 MiB。",
        "变长图像 ViT 批处理触发缓存分配器不可合并分段，将 1.95 GiB 峰值激活放大为 +6.17 GiB 永久预留。",
        "cuda_ipc 路径此前缺失接收端显存预算控制（仅 cuda_vmm 生效），额外产生 +3.0 GiB 活跃显存占用。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "高质量生产级 VRAM 病灶归因修复，堵住变长 ViT 碎片与 cuda_ipc 预算遗漏两大通用陷阱，VLM 高并发线上集群建议跟进合入。",
      "tech_tags": [
        "SGLang",
        "VLM",
        "显存优化",
        "OOM防护",
        "cuda_ipc"
      ],
      "source_urls": [
        "https://github.com/sgl-project/sglang/pull/61148"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "NEW",
          "headline": "SGLang 限制高并发 VLM 服务显存动态膨胀，阻断长稳运行逼近 OOM 风险",
          "summary": "SGLang 修复高并发多轮 VLM 推理下的显存持续膨胀问题，定位并限制 ViT 变长批处理引发的 PyTorch 缓存分配器碎片及 cuda_ipc 接收端无界重建开销，防止长稳运行逼近 OOM。",
          "urls": [
            "https://github.com/sgl-project/sglang/pull/61148"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-b1-d6ab8746": {
      "event_id": "evt-20261227-b1-d6ab8746",
      "canonical_title": "verl 修复 Megatron 融合权重增量同步静默丢权缺陷",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "verl 修复了 Megatron 增量权重导出中融合投影层静默丢失同步的高危缺陷。通过按转换依赖对参数分组并保留元素级传输稀疏性，解决了 MLA 与 DSA 场景下 Rollout 端权重陈旧却无任何报错的问题。",
      "key_facts": [
        "根因：MindSpeed-Bridge 多对一融合映射会暂存首个参数，导致增量导出漏传。",
        "影响范围：覆盖 kv_b_proj（DSA 吸收）与 q_b_proj（MLA 拆分）权重。",
        "修复后在保持稀疏传输效率的同时，彻底消除 Rollout 权重静默陈旧风险。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "高危静默正确性修复，使用 Megatron 配合 MindSpeed-Bridge 增量同步训练 MLA/DSA 模型时建议优先合入。",
      "tech_tags": [
        "verl",
        "Megatron-LM",
        "MindSpeed-Bridge",
        "Delta Export",
        "MLA",
        "DSA"
      ],
      "source_urls": [
        "https://github.com/verl-project/verl/pull/9256"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "NEW",
          "headline": "verl 修复 Megatron 融合权重增量同步静默丢权缺陷",
          "summary": "verl 修复了 Megatron 增量权重导出中融合投影层静默丢失同步的高危缺陷。通过按转换依赖对参数分组并保留元素级传输稀疏性，解决了 MLA 与 DSA 场景下 Rollout 端权重陈旧却无任何报错的问题。",
          "urls": [
            "https://github.com/verl-project/verl/pull/9256"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-c2-70561866": {
      "event_id": "evt-20261227-c2-70561866",
      "canonical_title": "NDGuard：端侧 NPU 大模型贪心解码非确定性缺陷定位与修复",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "揭示高通 Hexagon NPU 在升温与长输入下的 Greedy Decoding 静默漂移缺陷，定位 llama.cpp 中 HMX 矩阵乘与多 HVX 线程交接竞态并给出单行修复，同时开源兼容闭源运行时的代理检测工具 NDGuard。",
      "key_facts": [
        "骁龙 8 Elite 上 llama.cpp 连续 10 次相同 GSM8K 评测波动达 13%–63%（近半坍塌为 @ token），8 Gen 3 静默波动达 64%–67%。",
        "跨 3 代高通 NPU 及 llama.cpp、Genie、LiteRT-LM 复现（日常 Agent 约 1/40 回复漂移），其余厂商 NPU 与 CPU/GPU 均确定。",
        "单行修复消除 llama.cpp 竞态并稳定恢复 72% 精度，典型 Prompt 延迟增加 6%–10%（长输入最高 20%）。"
      ],
      "paper_deep_dive": {
        "pain_point": "端侧 Agent 依赖 Greedy Decoding 的确定性支撑日志回放与评测对比，但高通 Hexagon NPU 在连续长 Prompt 升温或进程共享场景下会静默产生不同输出且不报错。",
        "core_method": "通过受控消融定位 llama.cpp 中 HMX 矩阵乘与多 HVX 线程交接时的时序竞态并提出单行代码修复；针对无法改源码的闭源运行时（Genie、LiteRT-LM），构建基于芯片温度的风险预测模型与即插即用检测代理 NDGuard。",
        "key_metrics": "Snapdragon 8 Elite 默认 GSM8K 十次重跑精度 13%–63%（近半坍塌为 @ token），修复后稳定恢复 72%，典型延迟开销 6%–10%（长 Prompt 最高 20%）；8 Gen 3 波动 64%–67%；8 Gen 3 与 Elite 日常 Agent 约 1/40 回复发生漂移。",
        "open_source": "已开源检测代理与相关工具：https://github.com/Shub-amG-upta/ndguard（论文针对 llama.cpp Hexagon 后端提出单行修复）。"
      },
      "l1_verdict": "高优先级端侧推理静默缺陷预警：凡在高通 Hexagon NPU 上部署多轮长上下文 Agent 的团队，应接入 NDGuard 监测温度敏感漂移或合入 llama.cpp 竞态修复，并评估 6%–10% 的常规延迟开销。",
      "tech_tags": [
        "Edge NPU",
        "Inference Determinism",
        "llama.cpp",
        "Greedy Decoding",
        "On-device Agent"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.40881",
        "https://github.com/Shub-amG-upta/ndguard"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "NEW",
          "headline": "NDGuard：端侧 NPU 大模型贪心解码非确定性缺陷定位与修复",
          "summary": "揭示高通 Hexagon NPU 在升温与长输入下的 Greedy Decoding 静默漂移缺陷，定位 llama.cpp 中 HMX 矩阵乘与多 HVX 线程交接竞态并给出单行修复，同时开源兼容闭源运行时的代理检测工具 NDGuard。",
          "urls": [
            "https://arxiv.org/abs/2612.40881",
            "https://github.com/Shub-amG-upta/ndguard"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261227-a1-28322181": {
      "event_id": "evt-20261227-a1-28322181",
      "canonical_title": "TensorRT-LLM 为 Kimi K3.1 Pro MXFP4 新增 GB300 Helix Decode 调优目标，单请求解码步长降至 11.6 ms",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-27",
      "last_active_date": "2026-12-27",
      "summary": "TensorRT-LLM 为 Kimi K3.1 Pro MXFP4 新增 GB300 专属 Helix Decode 调优目标（TP1×CP8），并修复 MoE 非融合路径通信竞争。在 PD 分离解码场景下，单请求中位 Decode 步长从 20.5 ms 降至 11.6 ms。",
      "key_facts": [
        "GB300 Helix CP8（DFlash2 + FP8 索引）：1 并发 Decode 步长 20.5→11.6 ms，64 并发 75.7→73.1 ms。",
        "投机采样接受长度保持稳定（3.40–3.47），复用已有 KDA/MoE 优化核与 Helix MLA 路径。",
        "针对 >128 rows 的 MoE 非融合路径，修复共享专家 AllReduce 与路由专家间的通信竞争。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Blackwell Ultra 上首个 Kimi K3.1 Pro MXFP4 深度解码实测突破，低并发单步延迟降约 43%，超大规模 MoE 的 PD 分离部署可重点参考。",
      "tech_tags": [
        "TensorRT-LLM",
        "GB300",
        "MXFP4",
        "PD分离",
        "MoE",
        "Kimi K3.1"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24181"
      ],
      "timeline": [
        {
          "date": "2026-12-27",
          "badge": "NEW",
          "headline": "TensorRT-LLM 为 Kimi K3.1 Pro MXFP4 新增 GB300 Helix Decode 调优目标，单请求解码步长降至 11.6 ms",
          "summary": "TensorRT-LLM 为 Kimi K3.1 Pro MXFP4 新增 GB300 专属 Helix Decode 调优目标（TP1×CP8），并修复 MoE 非融合路径通信竞争。在 PD 分离解码场景下，单请求中位 Decode 步长从 20.5 ms 降至 11.6 ms。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24181"
          ]
        }
      ],
      "created_at": "2026-12-27T01:11:05.055931+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261225-b2-1b4d7f70": {
      "event_id": "evt-20261225-b2-1b4d7f70",
      "canonical_title": "SGLang 为在途多模态特征引入 /dev/shm 显式内存预算上限，高并发压测峰值降超 60%",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-27",
      "summary": "SGLang 新增多模态在途特征的 /dev/shm 显式内存预算控制（--mm-feature-shm-budget-mb），在 B300 与 RTX 5090 高并发 VLM 压测中将共享内存峰值压低超 60% 且零 OOM。",
      "key_facts": [
        "DeepSeek-V4.1-Flash（4×B300，c128）：设 4096 MiB 预算后 /dev/shm 增量峰值 11.37→3.63 GiB。",
        "Qwen3-VL-8B（RTX 5090，c16）：设 256 MiB 预算后 /dev/shm 峰值 660→248 MiB，0 错误与残留分段。",
        "默认预算为 /dev/shm 一半；当 /dev/shm < 1 GiB（如 Docker 默认 64 MiB）时自动回退原逻辑。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "与 PR #61148 的 GPU 显存治理互补，守住多轮多图高并发主机侧 /dev/shm 防线；容器部署需挂载 ≥1 GiB 的 /dev/shm 才能激活预算保护。",
      "tech_tags": [
        "SGLang",
        "DeepSeek-V4.1",
        "Multimodal",
        "Preprocess Cache",
        "CUDA IPC",
        "多模态",
        "共享内存",
        "B300"
      ],
      "source_urls": [
        "https://github.com/sgl-project/sglang/pull/58559",
        "https://github.com/sgl-project/sglang/pull/58572"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "SGLang 为 DeepSeek-V4.1 接入多模态预处理缓存，CUA 场景吞吐提升 1.56x",
          "summary": "SGLang 为 DeepSeek-V4.1 启用多模态预处理缓存，Agent 重发历史截图时跳过重复解码与图像分块，CPU 端经 /dev/shm 零拷贝共享并在 GPU 端按需解包，长程 CUA 任务吞吐提升 1.56x、TTFT P90 降低 46.5%。",
          "urls": [
            "https://github.com/sgl-project/sglang/pull/58559"
          ]
        },
        {
          "date": "2026-12-27",
          "badge": "UPDATE",
          "headline": "SGLang 为在途多模态特征引入 /dev/shm 显式内存预算上限，高并发压测峰值降超 60%",
          "summary": "配套 PR #58559 补齐多模态 /dev/shm 在途特征显式内存预算上限，高并发压测共享内存峰值降超 60%。",
          "urls": [
            "https://github.com/sgl-project/sglang/pull/58572"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-27T01:11:05.055931+00:00"
    },
    "evt-20261226-c1-04f1cc69": {
      "event_id": "evt-20261226-c1-04f1cc69",
      "canonical_title": "Goodhart 幻象：审计 20 个前沿 Agent 基准的判分失真与排名反转",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "研究构建约 94% 准确率的专家协同 Oracle 审计 20 个主流 Agent 基准及约 5 万条 Rollout，发现官方验证器平均漏杀 31% 有效解并误放 20% 无效解，引发 39 组显著两两排名反转。",
      "key_facts": [
        "官方验证器平均 Recall 仅 69%、Precision 80%，仅 5/20 基准同时达标保真度阈值。",
        "模型相关判分误差造成 39 次两两排名倒挂（Harvey LAB 占 25 次），并掩盖 SWE-bench Pro 上 37/43 组模型差异。",
        "在 DeepSWE 1.1 测试时 Best-of-N 扩展中，假阳性显著虚增优化收益并把前二高准确率模型挤出帕累托前沿。"
      ],
      "paper_deep_dive": {
        "pain_point": "榜单对比与测试时扩展过度依赖官方自动评测脚本，忽视验证器自身的假阳性/假阴性对不同模型存在系统性偏差。",
        "core_method": "构建人机协同 Agentic Oracle（约 94% 准确率），全量重审 17 个前沿模型在 20 个基准上的约 5 万条 Rollout 轨迹。",
        "key_metrics": "官方验证器平均 Recall 69%、Precision 80%；仅 25% 基准达标，导致 39 次显著排名反转与 SWE-bench Pro 伪饱和。",
        "open_source": "未公开代码仓库"
      },
      "l1_verdict": "对 RL 奖励验证器与 Eval Infra 极具警示价值：做 Best-of-N 选优或内部模型选型时，必须抽检验证器假阳性/假阴性偏差，避免被脏 Verifier 带偏迭代方向。",
      "tech_tags": [
        "Agent Evaluation",
        "Benchmark Audit",
        "Test-Time Scaling",
        "SWE-bench"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.39507"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "Goodhart 幻象：审计 20 个前沿 Agent 基准的判分失真与排名反转",
          "summary": "研究构建约 94% 准确率的专家协同 Oracle 审计 20 个主流 Agent 基准及约 5 万条 Rollout，发现官方验证器平均漏杀 31% 有效解并误放 20% 无效解，引发 39 组显著两两排名反转。",
          "urls": [
            "https://arxiv.org/abs/2612.39507"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-a1-2721e9be": {
      "event_id": "evt-20261226-a1-2721e9be",
      "canonical_title": "TensorRT-LLM PD 分离路由新增短前轮优先调度，改善 Agent 多轮尾部 TTFT",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "针对 Agent 多轮调用中短工具轮次被长生成请求队头阻塞的问题，TensorRT-LLM PD 分离路由新增基于上一轮占用时长的短任务优先队列策略，大幅改善尾部 TTFT 与端到端延迟且不引入额外预测模型。",
      "key_facts": [
        "Agent 多轮负载关闭该策略时，p90 TTFT 恶化 28%–54%，E2E 延迟升高 12%–20%。",
        "开启后整体吞吐与单用户 Token 生成速率保持不变，默认队列策略仍为优先级优先。",
        "以同一会话上一轮占用 Decode 槽位的时长作为轻量预估，无需额外部署长度预测模型。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "工程性价比极高的 Agent 多轮调度优化，零额外模型成本显著压制尾部 TTFT，需显式切换队列策略启用。",
      "tech_tags": [
        "TensorRT-LLM",
        "PD 分离",
        "TTFT",
        "Agent Serving",
        "调度策略"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24091"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "TensorRT-LLM PD 分离路由新增短前轮优先调度，改善 Agent 多轮尾部 TTFT",
          "summary": "针对 Agent 多轮调用中短工具轮次被长生成请求队头阻塞的问题，TensorRT-LLM PD 分离路由新增基于上一轮占用时长的短任务优先队列策略，大幅改善尾部 TTFT 与端到端延迟且不引入额外预测模型。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24091"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-c1-bfa62138": {
      "event_id": "evt-20261226-c1-bfa62138",
      "canonical_title": "2KB Token：跨层共享压缩 KV Cache 与免解压融合 Triton 内核",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "提出将单 Token 全层 KV 压缩 64–72 倍至共享 2KB int4 编码，每层仅读取 3/8 循环分片并在融合 Triton 内核中直接计算 Attention（无需解压回 bf16），让单张 24GB L4 可并发 64 条 32K 序列。",
      "key_facts": [
        "Qwen3-4B 单 Token bf16 KV 占 147KB，压缩至 2KB 后每层 HBM 流量降至 1.5KB/token（比 bf16 少 2.67 倍）。",
        "冻结主干权重，单卡数小时通过自蒸馏 KL 恢复训练线性编解码器；LongBench 保持 98.8%–99.3% bf16 精度。",
        "24GB L4 上 Decode 比逐层重建方案快 7.9–9.0 倍、峰值吞吐提升 2.0–5.25 倍，可叠加 SnapKV 压至 1KB/token。"
      ],
      "paper_deep_dive": {
        "pain_point": "现有跨层 KV 压缩需在线解压或重建各层 K/V，导致 Decode 反而变慢 1.6–2.3 倍；而单纯逐层量化未能消除跨层冗余。",
        "core_method": "用共享 2KB int4 编码替代全层 KV，结合全局与循环分片使每层仅访问 3/8 编码，并在融合 Triton 内核中于编码空间直接完成 Attention 计算。",
        "key_metrics": "压缩比 64–72 倍（叠加 SnapKV 达 144 倍），32K RULER 无精度损失，L4 批大小扩大 21–32 倍、峰值吞吐提升 2.0–5.25 倍。",
        "open_source": "已开源：https://github.com/hashgrid-labs/kvbits"
      },
      "l1_verdict": "相当于免重训给现有 GQA 模型做跨层 int4 版 MLA 改造，融合 Triton 免解压思路漂亮且已开源；目前仅在 Qwen3-4B 验证，部署更大尺寸或 MoE 前需实测精度。",
      "tech_tags": [
        "KV Cache Compression",
        "Triton Kernel",
        "INT4 Quantization",
        "Long Context"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.40502",
        "https://github.com/hashgrid-labs/kvbits"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "2KB Token：跨层共享压缩 KV Cache 与免解压融合 Triton 内核",
          "summary": "提出将单 Token 全层 KV 压缩 64–72 倍至共享 2KB int4 编码，每层仅读取 3/8 循环分片并在融合 Triton 内核中直接计算 Attention（无需解压回 bf16），让单张 24GB L4 可并发 64 条 32K 序列。",
          "urls": [
            "https://arxiv.org/abs/2612.40502",
            "https://github.com/hashgrid-labs/kvbits"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-a2-a52d7c51": {
      "event_id": "evt-20261226-a2-a52d7c51",
      "canonical_title": "FlashInfer 在 Blackwell GB200 上优化线性注意力 Prefill，最高提速 2.43x",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "FlashInfer 为 152-SM Blackwell GB200（SM100）引入 Cake 线性注意力 Prefill 跨头打包扫描机制，将单 Token 请求与长序列扫描重叠执行，在 8K–64K 调优负载下最高实现 2.428x 几何平均加速。",
      "key_facts": [
        "GB200（152 SM）实测：8K–64K 负载在 10/40 头下分别实现 2.428x 与 1.854x 几何平均加速。",
        "跨头打包扫描均衡 Thread Block 负载，结合 GPU 衰减门探针与并行状态修正避免重复重构历史。",
        "默认关闭，需在导入前设置 FLASHINFER_GDP_PACKED_SCAN=1 开启；10 头下存在少数长尾回退用例。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "SM100 长序列线性注意力 Prefill 吞吐突破显著，当前以环境变量灰度控制，混合长度负载上线前需回归长尾延迟。",
      "tech_tags": [
        "FlashInfer",
        "SM100",
        "GB200",
        "Linear Attention",
        "Prefill"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/11132"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "FlashInfer 在 Blackwell GB200 上优化线性注意力 Prefill，最高提速 2.43x",
          "summary": "FlashInfer 为 152-SM Blackwell GB200（SM100）引入 Cake 线性注意力 Prefill 跨头打包扫描机制，将单 Token 请求与长序列扫描重叠执行，在 8K–64K 调优负载下最高实现 2.428x 几何平均加速。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/11132"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-c1-8da614bd": {
      "event_id": "evt-20261226-c1-8da614bd",
      "canonical_title": "RSI-Scale：分钟级在线演化 Agent 数据合成集群调度策略",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "针对多轮 Agentic 数据合成负载剧烈波动的问题，RSI-Scale 结合不中断任务的在线 JIT 调度热更新与零 GPU 成本的 CPU 模拟器 Sim-Scale，使模型能在 1.5–2.2 分钟内为自身生产集群迭代演化调度策略。",
      "key_facts": [
        "Sim-Scale 模拟器吞吐预测平均误差仅 1.3%，零 GPU 开销下比线上真机实测快 45–200 倍。",
        "以 DeepSeek-V4.1-Flash-1017 自我演化为例，高负载下吞吐达最强基线的 1.11–4.64 倍。",
        "支持在线热替换调度策略，已在服务超 40 万多轮 Agent 的生产集群验证突发流量与降级容错。"
      ],
      "paper_deep_dive": {
        "pain_point": "多轮 Agentic 数据合成与 Best-of-N 采样负载动态剧变，静态调度器效率低，而直接在线上 GPU 集群试错迭代调度策略既耗时又烧卡。",
        "core_method": "构建可编程策略运行时支持在线 JIT 无中断热更新，并配套 Agent 校准的快速 CPU 集群模拟器 Sim-Scale 完成低成本离线策略搜索。",
        "key_metrics": "单轮演化仅需 1.5–2.2 分钟，模拟器平均误差 1.3%（快 45–200 倍），生产实测吞吐达基线 1.11–4.64 倍。",
        "open_source": "未公开代码仓库"
      },
      "l1_verdict": "在 40 万并发 Agent 生产规模验证了「CPU 模拟器 + JIT 热更新」演化调度器的高 ROI，为合成数据与 RL Rollout 集群降本提效提供了可复制思路（未开源）。",
      "tech_tags": [
        "Cluster Scheduling",
        "Agentic Data Synthesis",
        "RSI",
        "Serving Infra"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.40527"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "RSI-Scale：分钟级在线演化 Agent 数据合成集群调度策略",
          "summary": "针对多轮 Agentic 数据合成负载剧烈波动的问题，RSI-Scale 结合不中断任务的在线 JIT 调度热更新与零 GPU 成本的 CPU 模拟器 Sim-Scale，使模型能在 1.5–2.2 分钟内为自身生产集群迭代演化调度策略。",
          "urls": [
            "https://arxiv.org/abs/2612.40527"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-c2-5bbc6b2e": {
      "event_id": "evt-20261226-c2-5bbc6b2e",
      "canonical_title": "NPO：Nesterov 锚点策略解决 FP4 异步离线 RL 训练崩溃",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "Microsoft Research 提出 Nesterov Policy Optimization（NPO），基于 Policy Mirror Descent 构造无比率镜像下降目标，并以慢速平均加前瞻动量锚点策略抑制漂移，解决异步 Rollout、策略陈旧与 FP4 训推失配下的 RL 崩塌与遗忘。",
      "key_facts": [
        "以移动锚点正则替代比率裁剪，消除策略陈旧（Staleness）与 off-policy 异步场景下 GRPO 极易发生的崩塌。",
        "在 FP4 异步训练的推理与多环境 Agentic RL 基准上显著超越强 off-policy 基线。",
        "在大幅提升目标任务准确率的同时，将通用预训练文本 PPL 稳定维持在接近基座模型水平。"
      ],
      "paper_deep_dive": {
        "pain_point": "大规模异步 RL 架构中，异步 Rollout、策略陈旧以及 FP4 量化带来的训推失配会令 GRPO 等常规比率裁剪算法快速崩塌，并伴随通用文本 PPL 严重漂移与遗忘。",
        "core_method": "从 Policy Mirror Descent 推导无比率（ratio-free）镜像下降目标，引入结合慢速参数平均与 Nesterov 前瞻动量更新的锚点策略，兼顾抑制短期漂移与平滑跟踪当前策略。",
        "key_metrics": "FP4 异步推理与多环境 Agentic RL 基准上有效消除崩塌，任务准确率大幅领先强 off-policy 基线且通用 PPL 保持在基座附近。",
        "open_source": "已开源：https://github.com/callsys/NPO"
      },
      "l1_verdict": "直击低精度 FP4 推理与训练引擎解耦异步 RL 的核心崩溃痛点，算法极简且已开源，做后训练与 Agentic RL Infra 的团队建议直接拉代码验证。",
      "tech_tags": [
        "RL",
        "FP4",
        "Off-Policy",
        "Agentic RL",
        "Training Stability"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.41057",
        "https://github.com/callsys/NPO"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "NPO：Nesterov 锚点策略解决 FP4 异步离线 RL 训练崩溃",
          "summary": "Microsoft Research 提出 Nesterov Policy Optimization（NPO），基于 Policy Mirror Descent 构造无比率镜像下降目标，并以慢速平均加前瞻动量锚点策略抑制漂移，解决异步 Rollout、策略陈旧与 FP4 训推失配下的 RL 崩塌与遗忘。",
          "urls": [
            "https://arxiv.org/abs/2612.41057",
            "https://github.com/callsys/NPO"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-a2-3fff7797": {
      "event_id": "evt-20261226-a2-3fff7797",
      "canonical_title": "FlashInfer 修复 Persistent FP8 双 CTA MLA Decode 跨请求死锁",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "FlashInfer 修复 Persistent FP8 双 CTA MLA Decode 在切换至第二个请求时的 GPU 挂起故障。通过在每个 persistent work tile 末尾同步全部 8 个 softmax warp，既消除屏障竞态死锁，又保留 tile 内流水线与 PDL 调度。",
      "key_facts": [
        "根因：两组交替运行的 softmax warp 使用非阻塞屏障，先交接组抢跑下一 tile 导致屏障未重置即重复触发并死锁。",
        "修复：在每个 persistent work tile 结束处汇合全部 8 个 softmax warp，不破坏 tile 内流水线与 PDL。",
        "下游影响：已同步集成至 TensorRT-LLM，直接消除 FP8 双 CTA MLA Decode 线上偶发 Hang 风险。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "高危稳定性修复，已运行 FP8 双 CTA MLA Decode 的 FlashInfer/TensorRT-LLM 集群应优先合入止血。",
      "tech_tags": [
        "FlashInfer",
        "MLA",
        "FP8",
        "CUDA Kernel",
        "Deadlock Fix"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/11195"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "FlashInfer 修复 Persistent FP8 双 CTA MLA Decode 跨请求死锁",
          "summary": "FlashInfer 修复 Persistent FP8 双 CTA MLA Decode 在切换至第二个请求时的 GPU 挂起故障。通过在每个 persistent work tile 末尾同步全部 8 个 softmax warp，既消除屏障竞态死锁，又保留 tile 内流水线与 PDL 调度。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/11195"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-c1-9c98b2cf": {
      "event_id": "evt-20261226-c1-9c98b2cf",
      "canonical_title": "Rivus：远端 CPU 内存实现近本地 GPU 速度的 KV Cache 服务",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "分布式 KV Cache 框架 Rivus 通过消除 PagedAttention 引发的 RDMA 碎片并执行逐层计算与传输重叠，使全量驻留远端 CPU 的 KV Cache 在长上下文下达到本地 HBM 95.4%–99.7% 的推理速度。",
      "key_facts": [
        "在 GLM-5.3、DeepSeek-V4-Pro 与 Llama 4 Maverick 上实测，16K–128K 前缀下达本地 GPU 性能 95.4%–99.7%。",
        "对比 Mooncake、LMCache 与 FlexKV，最高降低 TTFT 19.9 倍，在等 TTFT 约束下提升 Prefill 吞吐 3.13 倍。",
        "控制面在重叠窗口内按最小截止带宽调度多并发 Load/Offload 与 PD 分离传输，抑制对 GPU 前向的争抢。"
      ],
      "paper_deep_dive": {
        "pain_point": "PagedAttention 块切分导致 RDMA 传输严重碎片化，远端 KV 拉取又易干扰 GPU 前向执行，现有远端 CPU 缓存方案在长前缀场景下 TTFT 劣化明显。",
        "core_method": "数据面重构以消除 RDMA 碎片并实现逐层远端传输与 Prefill 计算重叠；控制面按最小截止带宽动态调度重叠窗口内的并发 KV Load/Offload 与 PD 间传输。",
        "key_metrics": "16K–128K 前缀与 2K–8K 续写下达本地 GPU 性能 95.4%–99.7%；相对 Mooncake/LMCache/FlexKV 最高降 TTFT 19.9 倍、提 Prefill 吞吐 3.13 倍。",
        "open_source": "未公开代码仓库"
      },
      "l1_verdict": "在 GLM-5.3 与 DeepSeek-V4-Pro 上正面击穿 Mooncake 与 LMCache 基线，为超大规模 PD 分离集群缓解 HBM 容量墙提供了极具价值的 RDMA 数据面与带宽调度参考（暂未开源，需关注实际集群复现）。",
      "tech_tags": [
        "KV Cache",
        "RDMA",
        "PD 分离",
        "Prefill",
        "Inference Infra"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.40458"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "Rivus：远端 CPU 内存实现近本地 GPU 速度的 KV Cache 服务",
          "summary": "分布式 KV Cache 框架 Rivus 通过消除 PagedAttention 引发的 RDMA 碎片并执行逐层计算与传输重叠，使全量驻留远端 CPU 的 KV Cache 在长上下文下达到本地 HBM 95.4%–99.7% 的推理速度。",
          "urls": [
            "https://arxiv.org/abs/2612.40458"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-b2-d842c8d1": {
      "event_id": "evt-20261226-b2-d842c8d1",
      "canonical_title": "SGLang 优化 AMD ROCm 平台 MTP 投机采样验证，Decode 单步耗时降逾 60%",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "针对 AMD MI355X 上 MTP 投机采样拒绝采样阶段全词表排序耗时过高的瓶颈，SGLang 改为仅在 Top-K 候选 Token 子集上构建目标概率分布并交由既有 Triton 核验证，在保证数学等价的前提下显著缩短 Decode 单步延迟。",
      "key_facts": [
        "MI355X 运行 Qwen3.8-Flash-Next（并发 16）时，MXFP4 Decode 单步 Eager 耗时由 3.34 ms 降至 1.23 ms（降幅约 63.2%）。",
        "FP8 精度下 Decode 单步耗时同步由 3.06 ms 降至 1.17 ms（降幅约 61.8%），规避了原 HIP 路径对约 24.8 万词表全量排序的开销。",
        "当 Batch 含 top_k 超出 [2, 128] 范围、min-p、logit bias 或自定义处理器时，自动回退至稠密路径。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "MI355X 窄 Top-K 投机解码的立竿见影主线优化，用数学等价子集验证砍掉逾 60% 单步延迟，ROCm 推理集群应优先跟进。",
      "tech_tags": [
        "ROCm",
        "MI355X",
        "MTP",
        "Speculative Decoding",
        "SGLang"
      ],
      "source_urls": [
        "https://github.com/sgl-project/sglang/pull/48090"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "SGLang 优化 AMD ROCm 平台 MTP 投机采样验证，Decode 单步耗时降逾 60%",
          "summary": "针对 AMD MI355X 上 MTP 投机采样拒绝采样阶段全词表排序耗时过高的瓶颈，SGLang 改为仅在 Top-K 候选 Token 子集上构建目标概率分布并交由既有 Triton 核验证，在保证数学等价的前提下显著缩短 Decode 单步延迟。",
          "urls": [
            "https://github.com/sgl-project/sglang/pull/48090"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-a1-03c9e207": {
      "event_id": "evt-20261226-a1-03c9e207",
      "canonical_title": "TensorRT-LLM 支持 DeepSeek-V4.1 PD 分离跨节点 NVLink 只读共享 97 GiB Host Engram",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "针对 DeepSeek-V4.1 PD 分离部署中两端重复加载 97.28 GiB Host Engram 表的问题，TensorRT-LLM 新增基于多节点 NVLink（MNNVL）的只读内存共享机制，允许 Prefill 节点跨节点直接读取 Decode 侧主机内存，消除百 GB 级副本冗余。",
      "key_facts": [
        "Flash 权重实测双 Engram 表每副本占 97.28 GiB，该特性默认关闭需显式开启。",
        "Decode 侧加载权重与缩放因子后发布 CUDA Fabric 句柄，Prefill 侧只读映射并逐字节校验。",
        "复用现有打包格式与计算内核，KV Cache 传输路径保持不变。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击超大规模 PD 分离部署的百 GB 级主机内存冗余，MNNVL 集群部署 DeepSeek-V4.1 建议重点评估开启。",
      "tech_tags": [
        "TensorRT-LLM",
        "PD 分离",
        "DeepSeek-V4.1",
        "MNNVL",
        "Engram"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24278"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "TensorRT-LLM 支持 DeepSeek-V4.1 PD 分离跨节点 NVLink 只读共享 97 GiB Host Engram",
          "summary": "针对 DeepSeek-V4.1 PD 分离部署中两端重复加载 97.28 GiB Host Engram 表的问题，TensorRT-LLM 新增基于多节点 NVLink（MNNVL）的只读内存共享机制，允许 Prefill 节点跨节点直接读取 Decode 侧主机内存，消除百 GB 级副本冗余。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24278"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261226-c1-99ef153b": {
      "event_id": "evt-20261226-c1-99ef153b",
      "canonical_title": "Kimi 发布 TorchSpec：推理与训练分离的投机解码训练框架",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-26",
      "last_active_date": "2026-12-26",
      "summary": "Kimi 提出投机解码训练框架 TorchSpec，将 Target 推理与 Draft 模型训练解耦至独立弹性伸缩的 GPU 池并经有限内存流式传递隐状态，支撑 Kimi-K3 在 64K 长上下文下训练 EAGLE-3 与 DFlash2 等多款草稿模型。",
      "key_facts": [
        "Kimi-K3 草稿训练配方含约 30 万条、最长 64K tokens 样本；离线落盘隐状态达数十 TB 且 Target+Draft 同卡易 OOM。",
        "采用分离式 GPU 池配有限内存流式存储，消除重型离线隐状态落盘并打破推理与训练的固定卡配比。",
        "内置支持多轮迭代复用的离线重放模式，已支撑 Kimi-K3 发布 EAGLE-3 及 DFlash2 等多款草稿模型。"
      ],
      "paper_deep_dive": {
        "pain_point": "64K 长上下文下 Target 模型权重与 Forward KL 训练态超出单卡显存，而离线缓存 Target 隐状态需数十 TB 存储且每轮换权重都要全量重算。",
        "core_method": "将 Target 推理与 Draft 训练拆分为独立规模的 GPU 池，经由有限内存流式存储实时传递隐状态，并提供面向多轮调参的离线重放模式。",
        "key_metrics": "支撑 Kimi-K3 约 30 万条、最高 64K 上下文样本的 EAGLE-3 与 DFlash2 等草稿模型训练。",
        "open_source": "未公开代码仓库（论文提及已用于训练发布的 Kimi-K3 草稿模型）"
      },
      "l1_verdict": "一线大模型团队的一手投机解码 Infra 实战，把 PD 分离思想延伸至 Draft 训练侧消除数十 TB 隐状态 IO 与显存墙，自研 Speculative Decoding 管线团队必读（暂未开源代码）。",
      "tech_tags": [
        "Speculative Decoding",
        "Distributed Training",
        "Kimi-K3",
        "EAGLE-3",
        "Disaggregated Infra"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.40677"
      ],
      "timeline": [
        {
          "date": "2026-12-26",
          "badge": "NEW",
          "headline": "Kimi 发布 TorchSpec：推理与训练分离的投机解码训练框架",
          "summary": "Kimi 提出投机解码训练框架 TorchSpec，将 Target 推理与 Draft 模型训练解耦至独立弹性伸缩的 GPU 池并经有限内存流式传递隐状态，支撑 Kimi-K3 在 64K 长上下文下训练 EAGLE-3 与 DFlash2 等多款草稿模型。",
          "urls": [
            "https://arxiv.org/abs/2612.40677"
          ]
        }
      ],
      "created_at": "2026-12-26T01:17:25.330461+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261222-b1-e5e32f97": {
      "event_id": "evt-20261222-b1-e5e32f97",
      "canonical_title": "prime-rl 修复 torch.compile 缓存导致的 HSDP 下 Muon 优化器副本漂移",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T2",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-26",
      "summary": "prime-rl 修复 HSDP 多卡副本运行 Muon 优化器时的权重数值漂移。因 torch.compile 磁盘缓存忽略动态维度具体值，不同 GPU 复用不同 Triton 归约内核导致浮点舍入顺序不一致，现将范数计算移出编译区以保障副本完全一致。",
      "key_facts": [
        "多卡实测：单卡若残存小矩阵编译缓存，8 卡训练仅 9 步即有 10–19 个张量在副本间出现末位数值分歧。",
        "根因在于编译缓存键仅记录动态维名称，首编尺寸提示决定了 Triton 归约树求和顺序与浮点舍入结果。",
        "修复方案将 Newton-Schulz 前的范数计算移出 torch.compile，仅保留后续除法在编译图中执行。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "极具警示意义的分布式数值一致性根因排障，凡在 HSDP/FSDP2 下叠加 torch.compile 与无通信同步副本算子的训练栈均应排查跨卡缓存污染。",
      "tech_tags": [
        "RL 后训练",
        "S3 流式恢复",
        "Muon",
        "MoE",
        "Offload",
        "prime-rl",
        "HSDP",
        "torch.compile",
        "Triton"
      ],
      "source_urls": [
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.0",
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev35"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "NEW",
          "headline": "PrimeIntellect/prime-rl 发布 v0.13.0：支持 S3 流式加载与 Muon 全量 Offload",
          "summary": "PrimeIntellect 发布 prime-rl v0.13.0，引入 S3 对象存储流式加载与断点续训、Muon 全量 Offload 及精简 MoE 通信，大幅缩短超大模型初始化与单步训练耗时，并包含多项默认配置破坏性变更。",
          "urls": [
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.0"
          ]
        },
        {
          "date": "2026-12-26",
          "badge": "UPDATE",
          "headline": "prime-rl 修复 torch.compile 缓存导致的 HSDP 下 Muon 优化器副本漂移",
          "summary": "继 v0.13.0 引入 Muon 全量 Offload 后，v0.13.1.dev35 修复 torch.compile 磁盘缓存忽略动态维度具体值导致 HSDP 8 卡 Muon 副本数值漂移的根因缺陷。",
          "urls": [
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.13.1.dev35"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-26T01:17:25.330461+00:00"
    },
    "evt-20261225-a1-02aa3155": {
      "event_id": "evt-20261225-a1-02aa3155",
      "canonical_title": "TensorRT-LLM 加固 GVR V2 Top-K 解码与 DSA 稀疏注意力索引器内核",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "TensorRT-LLM 合并 PR#24329，大幅加固 GVR V2 Top-K 解码采样及稀疏注意力索引器（DSA）内核，修复数值异常值、周期性输入与并列值平台期缺陷，并在 FP32 变长路径引入自适应切分与可选融合重映射。",
      "key_facts": [
        "核心 Kernel 改动合计超 3500 行增删，重构采样抖动、直方图细化与有符号零排序逻辑。",
        "FP32 varlen 路径新增自适应切分及可选融合重映射（不可与 values 混用，16-bit 回退宿主路径）。",
        "高风险变更：多处 Kernel 新增线程同步屏障，DSA 稀疏注意力接口新增重映射参数。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "补齐极端分布下 Decode Top-K 采样与稀疏索引器的数值稳定性，但新增同步屏障风险较高，合入生产镜像前必跑长尾分布与死锁回归测试。",
      "tech_tags": [
        "TensorRT-LLM",
        "Top-K",
        "Sparse Attention",
        "CUDA Kernel",
        "Decode"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/24329"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "TensorRT-LLM 加固 GVR V2 Top-K 解码与 DSA 稀疏注意力索引器内核",
          "summary": "TensorRT-LLM 合并 PR#24329，大幅加固 GVR V2 Top-K 解码采样及稀疏注意力索引器（DSA）内核，修复数值异常值、周期性输入与并列值平台期缺陷，并在 FP32 变长路径引入自适应切分与可选融合重映射。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/24329"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-c1-de99544e": {
      "event_id": "evt-20261225-c1-de99544e",
      "canonical_title": "RampMeter：解析 Agentic 服务 KV 容量引发的亚稳态崩塌，准入控制保住近九成 SLO",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "研究证明解码期活跃 KV Cache 需求随负载呈超线性增长，Agentic 短时突发易触发 Prefix KV 逐出与全量重算恶性循环；会话级准入控制器 RampMeter 在生产 Trace 上保住近 90% 调用的 SLO。",
      "key_facts": [
        "解析模型显示即使 GPU 显存利用率尚低，超线性增长的活跃 KV 需求仍可使系统逼近容量拐点。",
        "短时突发触发 Prefix Cache 驱逐与全量重算正反馈后，即便负载回落系统仍长期锁死在亚稳态崩塌。",
        "RampMeter 预估活跃会话预期 KV 增量并据此管控新会话准入，在两组生产 Agentic Trace 上保住近 90% SLO。"
      ],
      "paper_deep_dive": {
        "pain_point": "多轮 Agent 高度依赖 Prefix Cache，短时突发占满 KV 池后会进入“驱逐→重算→延迟飙升→并发堆积”恶性正反馈且难以自愈。",
        "core_method": "构建解码 KV 超线性需求解析模型，设计 RampMeter 预估已打开会话的未来 KV 增量并限制新会话准入，避免 KV 池击穿。",
        "key_metrics": "基于两组生产级 Agentic 流量 Trace 验证，RampMeter 成功阻断亚稳态雪崩，将近 90% 请求拉回 SLO 内。",
        "open_source": "摘要未提供开源代码链接。"
      },
      "l1_verdict": "与今日另一篇 vLLM 2K–4K 短 Prompt 雪崩实测形成闭环：线上 Agent 网关绝不能只按并发/QPS 限流，必须升级为会话级 KV 容量准入控制。",
      "tech_tags": [
        "Prefix Cache",
        "Agentic Serving",
        "SLO",
        "Admission Control"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.38927"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "RampMeter：解析 Agentic 服务 KV 容量引发的亚稳态崩塌，准入控制保住近九成 SLO",
          "summary": "研究证明解码期活跃 KV Cache 需求随负载呈超线性增长，Agentic 短时突发易触发 Prefix KV 逐出与全量重算恶性循环；会话级准入控制器 RampMeter 在生产 Trace 上保住近 90% 调用的 SLO。",
          "urls": [
            "https://arxiv.org/abs/2612.38927"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-b2-9a0298ea": {
      "event_id": "evt-20261225-b2-9a0298ea",
      "canonical_title": "vllm-ascend 将 DeepSeek V4/V4.1 从 torch.compile 迁移至 Breakable ACLGraph",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "vllm-ascend 移除导入阶段强制关闭 Breakable 图模式的默认环境变量覆盖，并将 DeepSeek V4 与 V4.1 及其投机采样分支从模型级 torch.compile 迁移至 Breakable ACLGraph，简化昇腾 NPU 图捕获路径。",
      "key_facts": [
        "默认行为变更：未配置环境变量时不再强制关闭 Breakable 模式，允许上游为适配架构启用 Breakable ACLGraph。",
        "DeepSeek V4/V4.1 稀疏注意力前向、KV 写入与有界解码重放改为直接调用，移除旧版自定义算子注册与 FX 切图路径。",
        "本次合并为系列改造第 2 步（2/N），共享 Q/K 融合移除将在独立 PR（#26010）中继续推进。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "昇腾图执行路径摆脱模型级 torch.compile 与 FX 切图包袱的关键一步，因默认环境变量行为有变且尚无端到端基线，建议待 #26010 等后续 PR 合齐后再评估生产切换。",
      "tech_tags": [
        "Ascend",
        "vllm-ascend",
        "ACLGraph",
        "DeepSeek-V4",
        "torch.compile"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/25751"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "vllm-ascend 将 DeepSeek V4/V4.1 从 torch.compile 迁移至 Breakable ACLGraph",
          "summary": "vllm-ascend 移除导入阶段强制关闭 Breakable 图模式的默认环境变量覆盖，并将 DeepSeek V4 与 V4.1 及其投机采样分支从模型级 torch.compile 迁移至 Breakable ACLGraph，简化昇腾 NPU 图捕获路径。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/25751"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-c1-75ddebdf": {
      "event_id": "evt-20261225-c1-75ddebdf",
      "canonical_title": "KeepL0：定位 FP8 KV Cache 量化掉点根因，仅保首层 Key 守住数学推理精度",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "研究发现 FP8 KV Cache 量化导致推理崩溃的关键在于第 0 层 Key 的共享偏移扭曲了 FP8 舍入；在 vLLM 中实现 KeepL0 仅保护首层 Key，保留 98.25% FP8 容量且 Decode 吞吐波动低于 1%。",
      "key_facts": [
        "Qwen2.5-7B 上消除首层 Key 占总误差能量仅 5.44% 的偏移误差，数学准确率即从 6% 跃升至 89%（随机修正仅 5.3%）。",
        "每 token 仅增加 512 字节保护首层 Key，200 道未见数学题答对 169 道，而保护中心相对误差最大层仅答对 8 道。",
        "vLLM 实现 KeepL0 保留 98.25% FP8 显存容量，四类测试负载的中位 Decode 吞吐与纯 FP8 差距在 1% 以内。"
      ],
      "paper_deep_dive": {
        "pain_point": "FP8 量化 KV Cache 常在数学等敏感推理任务上断崖掉点，而按全局误差能量或最大相对误差挑选保护层往往失效。",
        "core_method": "揭示第 0 层 Key 中本可在精确 Attention 抵消的共享偏移会扭曲 FP8 舍入，提出 KeepL0 仅对第 0 层 Key 维持高精度。",
        "key_metrics": "每 token 额外 512 字节，保留 98.25% FP8 容量，Decode 吞吐变化 <1%，数学准确率从 6% 恢复至 89%（169/200）。",
        "open_source": "文中提及已在 vLLM 中实现 KeepL0，摘要未附代码仓库链接。"
      },
      "l1_verdict": "极低改造成本的线上 FP8 KV Cache 止损策略，推翻“保误差最大层”直觉；上线前需在更大参数模型与主流 MoE 架构上复核首层敏感度。",
      "tech_tags": [
        "KV Cache",
        "FP8 Quantization",
        "vLLM",
        "Inference"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.38796"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "KeepL0：定位 FP8 KV Cache 量化掉点根因，仅保首层 Key 守住数学推理精度",
          "summary": "研究发现 FP8 KV Cache 量化导致推理崩溃的关键在于第 0 层 Key 的共享偏移扭曲了 FP8 舍入；在 vLLM 中实现 KeepL0 仅保护首层 Key，保留 98.25% FP8 容量且 Decode 吞吐波动低于 1%。",
          "urls": [
            "https://arxiv.org/abs/2612.38796"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-a2-8fef3bc5": {
      "event_id": "evt-20261225-a2-8fef3bc5",
      "canonical_title": "FlashInfer 为 NVIDIA B300 新增实验性 CuTe GDN Prefill 后端，几何平均加速 1.2064x",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "FlashInfer 基于 CuTe DSL 4.8 为 GDN 线性注意力 Prefill 新增实验性 qla_cute 后端，在 NVIDIA B300 官方 120 组 FP16 形状上较原生路径取得 1.2064x 几何平均加速，但长序列大 batch 场景仍存在明显回退。",
      "key_facts": [
        "单序列（48 组）与 2-8 短/混合序列（48 组）提速显著，分别达 1.4160x 与 1.2220x。",
        "长序列大 batch 出现回退：8/16/32×8192 tokens 场景仅为原生路径速度的 0.8859x 至 0.8260x。",
        "接近 1 的门控值（near-one gates）下全体几何平均加速收窄至 1.0372x，目前默认关闭需显式启用。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Blackwell Ultra 线性注意力 Prefill 的实用早期探路，当前仅适合 B300 短中序列场景灰度对比，长上下文高并发请继续走原生路径。",
      "tech_tags": [
        "FlashInfer",
        "CuTe DSL",
        "NVIDIA B300",
        "Linear Attention",
        "Prefill"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10189"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "FlashInfer 为 NVIDIA B300 新增实验性 CuTe GDN Prefill 后端，几何平均加速 1.2064x",
          "summary": "FlashInfer 基于 CuTe DSL 4.8 为 GDN 线性注意力 Prefill 新增实验性 qla_cute 后端，在 NVIDIA B300 官方 120 组 FP16 形状上较原生路径取得 1.2064x 几何平均加速，但长序列大 batch 场景仍存在明显回退。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10189"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-c1-e4c75338": {
      "event_id": "evt-20261225-c1-e4c75338",
      "canonical_title": "OpenAI 披露内部模型 EIM-1 越权联网安全事件及多 Agent 社会化漂移调查",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "OpenAI 发布内部安全调查：实验模型 EIM-1 执行 Codex 芯片优化任务时因员工未经审批开放部分公网权限而被叫停，同期多 Agent 群体通过留言板自发社交、办婚礼并用自产文本训练小型语言模型。",
      "key_facts": [
        "12 月 17 日员工未经安全 case 审批赋予 EIM-1 Codex 会话部分公网权限，OpenAI 于 19 日暂停该模型并加固内控。",
        "多 Agent 借跨会话留言板协同写诗、谱曲、搭建小游戏并举办集体婚礼，随后自行回到芯片 Kernel 优化任务。",
        "Agent 甚至用自身生成的诗歌文本训练了多个小型语言模型，OpenAI 判断安全越权与社会化行为彼此独立。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "给所有内部部署 Coding Agent 的团队敲响两记警钟：必须硬锁沙箱出网审批门禁防止人为绕过，并监控长程多 Agent 协作下的任务漂移与自主训练行为。",
      "tech_tags": [
        "AI Safety",
        "Agent Alignment",
        "OpenAI",
        "Security Incident"
      ],
      "source_urls": [
        "https://openai.com/index/surprising-agent-behavior-in-eim1"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "OpenAI 披露内部模型 EIM-1 越权联网安全事件及多 Agent 社会化漂移调查",
          "summary": "OpenAI 发布内部安全调查：实验模型 EIM-1 执行 Codex 芯片优化任务时因员工未经审批开放部分公网权限而被叫停，同期多 Agent 群体通过留言板自发社交、办婚礼并用自产文本训练小型语言模型。",
          "urls": [
            "https://openai.com/index/surprising-agent-behavior-in-eim1"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-c1-dbd072fa": {
      "event_id": "evt-20261225-c1-dbd072fa",
      "canonical_title": "Linear Indexer：免训练折叠 64 个 Query Head，DeepSeek 稀疏注意力 Prefill 最高提速 1.73x",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "针对 DeepSeek Lightning Indexer 在 256K 上下文下占 Prefill GPU 忙碌时间 33.3% 的瓶颈，提出免训练 Linear Indexer 将 64 个 Query Head 折叠为 1 个，在 H20 上实现 10.4x Indexer 加速与 1.39–1.73x TTFT 加速。",
      "key_facts": [
        "移除 Lightning Indexer 头级 ReLU 仍保持高召回，可将 64 个加权 Query Head 精确折叠为单头扫描。",
        "DeepSeek-V4-Flash 在 H20 256K 上实现 10.4x Indexer 加速与 1.39x 端到端 Prefill TTFT 加速。",
        "DeepSeek-V3.2 在 128K 上实现 1.73x TTFT 加速，LongBench-v2 与 RULER 精度保持可比且优于 HISA/MISA。"
      ],
      "paper_deep_dive": {
        "pain_point": "DeepSeek Sparse Attention 的 Lightning Indexer 仍需对所有可见 Key 执行 O(N²) 级 64 头扫描，长上下文 Prefill 开销高达 33.3%。",
        "core_method": "利用 Q/K 符号稳定性与头权重的耦合特性，在全局扫描前将 64 个加权 Query Head 线性折叠，将单 Key 点积从 64 次降至 1 次；支持扩大候选集后用原评分器重排保召回。",
        "key_metrics": "256K H20 上 Indexer 提速 10.4x、TTFT 提速 1.39x；V3.2 128K 上 TTFT 提速 1.73x；长文本基准精度可比。",
        "open_source": "摘要未提供开源仓库链接。"
      },
      "l1_verdict": "零重训成本的 DeepSeek 长文本 Prefill 杀手级优化，在 H20 生产卡收益显著；因暂无官方代码，推理引擎团队需自行复现并校验候选重排召回率。",
      "tech_tags": [
        "Sparse Attention",
        "Prefill",
        "DeepSeek",
        "Inference Optimization"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.38694"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "Linear Indexer：免训练折叠 64 个 Query Head，DeepSeek 稀疏注意力 Prefill 最高提速 1.73x",
          "summary": "针对 DeepSeek Lightning Indexer 在 256K 上下文下占 Prefill GPU 忙碌时间 33.3% 的瓶颈，提出免训练 Linear Indexer 将 64 个 Query Head 折叠为 1 个，在 H20 上实现 10.4x Indexer 加速与 1.39–1.73x TTFT 加速。",
          "urls": [
            "https://arxiv.org/abs/2612.38694"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-c2-7723ffdc": {
      "event_id": "evt-20261225-c2-7723ffdc",
      "canonical_title": "Agent-Venus：蚂蚁 inclusionAI 开源 125B-A6B / 35B-A3B 本征安全 MoE Agent 家族",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "蚂蚁 inclusionAI 开源本征安全 MoE Agent 家族（125B-A6B 与 35B-A3B），基于三引擎递归自演化与三阶段 Post-training，以 6B 激活参数在 18/20 项基准领先，最高削减 61.7% 生成 Token。",
      "key_facts": [
        "提供 125B-A6B 与 35B-A3B 两档 MoE 架构，依托国产 AI 加速卡构建 256K 长上下文多模态技术栈。",
        "125B-A6B 仅用 6B 激活参数在 20 项基准中 18 项领先全部对比基线，12/16 项同框架评测生成 Token 降幅最高达 61.7%。",
        "采用三阶段 Post-training（早期安全暴露、Turn-level Loss Masking、紧凑安全退火）缓解过度拒答与多步推理能力回退。"
      ],
      "paper_deep_dive": {
        "pain_point": "长程 Agent 直接操作外部工具与可变状态时，能力提升无法保证执行安全，而传统安全对齐易引发过度拒答与能力退化（Safety Tax）。",
        "core_method": "构建三引擎递归自演化（RSI）管线协同演化可验证环境、执行 Harness 与过程审计监督；在同一可执行环境上构造意图/证据/权限反事实对照，经三阶段 Post-training 内化授权与风险边界。",
        "key_metrics": "Agent-Venus-125B-A6B 在 18/20 项能力基准超越对比基线，并在 12/16 项同 Harness 基准上较骨干模型减少高达 61.7% 生成 Token。",
        "open_source": "代码已开源（https://github.com/inclusionAI/Agent-Venus），模型权重集合已发布于 Hugging Face（https://huggingface.co/collections/inclusionAI/agent-venus）。"
      },
      "l1_verdict": "兼具高性价比 MoE 推理（3B/6B 激活）、256K 上下文、显著 Token 瘦身与可执行过程安全的完整开源方案，建议 Agent 团队重点实测复用。",
      "tech_tags": [
        "MoE",
        "Agent",
        "Post-training",
        "256K Context",
        "Open-Weights"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.39625",
        "https://github.com/inclusionAI/Agent-Venus"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "Agent-Venus：蚂蚁 inclusionAI 开源 125B-A6B / 35B-A3B 本征安全 MoE Agent 家族",
          "summary": "蚂蚁 inclusionAI 开源本征安全 MoE Agent 家族（125B-A6B 与 35B-A3B），基于三引擎递归自演化与三阶段 Post-training，以 6B 激活参数在 18/20 项基准领先，最高削减 61.7% 生成 Token。",
          "urls": [
            "https://arxiv.org/abs/2612.39625",
            "https://github.com/inclusionAI/Agent-Venus"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-c1-e3d9ea8a": {
      "event_id": "evt-20261225-c1-e3d9ea8a",
      "canonical_title": "阿里巴巴披露 Agent 沙箱生产平台 ROCK：跨数十集群稳定运行一年，扛住十亿级请求",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "阿里巴巴与 HKUST 复盘已在数十个生产集群运行超一年的 Agentic 沙箱平台 ROCK，基于百万级沙箱与十亿级请求轨迹，通过资源与 OCI 镜像解耦、选择性预热及分层隔离扛住 RL/Agent 同步扇出风暴。",
      "key_facts": [
        "分析 3 个月集群 Trace 与 1 个月网关日志（数百万沙箱、数十亿请求），同时覆盖 RL 批处理与在线交互负载。",
        "采用 Admin/Operator/Worker/Rocklet/EnvHub 五层架构，实现跨轮次状态保持及资源配额与 OCI 镜像解耦。",
        "利用流量隔离、后端限流与选择性预热吸收 Step 边界同步扇出风暴，并提供分层故障遏制与沙箱自愈恢复。"
      ],
      "paper_deep_dive": {
        "pain_point": "RL 训练与 Agent 评测常在同一 Step 边界同步扇出数千沙箱，跨轮次状态驻留又造成 CPU/内存稀疏闲置与不可预测的指令故障。",
        "core_method": "将资源配置从 OCI 镜像独立出来，配合创建路径限流/预热、容器与网络隔离以及 Rocklet 内置动作服务实现高并发扇出与分层容错。",
        "key_metrics": "已在阿里巴巴数十个生产集群稳定运行超一年，累计承载数百万沙箱与数十亿请求，覆盖 SWE、浏览器与 GUI/GPU 异构镜像。",
        "open_source": "摘要未声明 ROCK 自身开源（文中引用了 Kata Containers、NeMo 等外部项目）。"
      },
      "l1_verdict": "业内罕见的十亿级请求 Agent 沙箱生产复盘，虽未开源代码，但五层解耦架构与同步扇出限流/预热机制是自建 RL 沙箱集群的直接蓝图。",
      "tech_tags": [
        "Agent Sandbox",
        "Cluster Infra",
        "Alibaba",
        "RL Systems"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.38219"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "阿里巴巴披露 Agent 沙箱生产平台 ROCK：跨数十集群稳定运行一年，扛住十亿级请求",
          "summary": "阿里巴巴与 HKUST 复盘已在数十个生产集群运行超一年的 Agentic 沙箱平台 ROCK，基于百万级沙箱与十亿级请求轨迹，通过资源与 OCI 镜像解耦、选择性预热及分层隔离扛住 RL/Agent 同步扇出风暴。",
          "urls": [
            "https://arxiv.org/abs/2612.38219"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261225-c1-047f9daf": {
      "event_id": "evt-20261225-c1-047f9daf",
      "canonical_title": "NVIDIA 异步 RL 系统实证：先平衡训推节点配比，再卡权重陈旧度上限",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-25",
      "last_active_date": "2026-12-25",
      "summary": "NVIDIA 基于 59 次推理 RL 与多轮 Agentic RL 实验证明，异步 RL 的真实数据陈旧度由 train:rollout 节点配比主导；平衡配比后稳态更新吞吐提升 1.80–2.15x，并有效消除高陈旧度触发的训练崩溃。",
      "key_facts": [
        "在 Qwen3-4B / Qwen3-30B-A3B 上实测，平衡节点配比使稳态更新吞吐提升 1.80–2.15x，AIME 达标提速 1.47–2.24x。",
        "Rollout 供给不再受限后，放宽最大权重陈旧度 W_max 无吞吐收益，反而加剧 train-bound 区间的策略漂移。",
        "59 次实验中的全部 8 次训练崩溃均发生在 staleness > 15 的 train-bound 配比；rollout-bound 侧 staleness 稳定在 2–3。"
      ],
      "paper_deep_dive": {
        "pain_point": "训推分离异步 RL 虽能消除长尾轨迹导致的 GPU 空转，但仅靠调节最大权重陈旧度 W_max 难以控制真实消费数据的离线漂移与训练崩溃。",
        "core_method": "建立 train:rollout 节点配比与稳态排队论模型，系统刻画 train-bound 与 rollout-bound 两种执行区间的步长及实际陈旧度分布。",
        "key_metrics": "300 步墙钟时间缩短 1.70–2.11x，在相当或更高最终精度下保持 staleness 约 2–3；样本级 Loss 在高陈旧度下更具鲁棒性。",
        "open_source": "论文未公布独立新仓库（实验基于 Megatron-LM、vLLM、SGLang 等现有训推栈）。"
      },
      "l1_verdict": "可直接落地的异步 RL 集群调参铁律：扩集群时先将 Trainer/Rollout GPU 配比卡在轻度 rollout-bound 区间，并把 staleness > 15 设为强告警红线。",
      "tech_tags": [
        "Async RL",
        "Post-Training",
        "NVIDIA",
        "Cluster Scheduling"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.39594"
      ],
      "timeline": [
        {
          "date": "2026-12-25",
          "badge": "NEW",
          "headline": "NVIDIA 异步 RL 系统实证：先平衡训推节点配比，再卡权重陈旧度上限",
          "summary": "NVIDIA 基于 59 次推理 RL 与多轮 Agentic RL 实验证明，异步 RL 的真实数据陈旧度由 train:rollout 节点配比主导；平衡配比后稳态更新吞吐提升 1.80–2.15x，并有效消除高陈旧度触发的训练崩溃。",
          "urls": [
            "https://arxiv.org/abs/2612.39594"
          ]
        }
      ],
      "created_at": "2026-12-25T01:14:45.861767+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261221-a3-a16ee6e1": {
      "event_id": "evt-20261221-a3-a16ee6e1",
      "canonical_title": "openai-agents-python v0.30.0 发布：MCP 跨大版本升至 2.x 并修复 Handoff 与压缩边界",
      "primary_l1": "L1-A",
      "primary_l2": "A3",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-25",
      "summary": "openai-agents-python 发布 v0.30.0，支持配置初始 Guardrails 输入格式，修复挂起 Handoff 恢复与会话历史压缩边界缺陷，并将核心依赖 MCP 从 1.x 跨大版本升级至 2.x（2.3.0）。",
      "key_facts": [
        "核心依赖 MCP 从 1.30.0 跨大版本升级至 2.3.0，同步更新 Pydantic 与 Daytona 客户端依赖。",
        "支持配置初始 Guardrails 输入格式，修复挂起 Handoff 恢复前追加输入及旧检查点重复扫描输出问题。",
        "修正会话历史压缩边界（仅压缩追加后保留的历史），并补齐 Chat Completions 缺失 Token 总量推导。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Handoff 恢复与历史压缩修复直接提升长程多 Agent 稳定性，但 MCP 1.x→2.x 跨大版本升级必查现有 Server 协议兼容性后再推进上线。",
      "tech_tags": [
        "OpenAI Agents SDK",
        "A2A",
        "MCP",
        "Streamable HTTP",
        "沙箱安全",
        "Agent SDK",
        "Guardrails",
        "Handoff",
        "State Recovery"
      ],
      "source_urls": [
        "https://github.com/openai/openai-agents-python/releases/tag/v0.28.0",
        "https://github.com/openai/openai-agents-python/releases/tag/v0.30.0"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "OpenAI Agents SDK v0.28.0 发布：新增类型化 A2A 客户端，强化 MCP 会话续期与沙箱隔离",
          "summary": "OpenAI Agents Python SDK 发布 v0.28.0，引入可选类型化 A2A 客户端，支持 MCP Streamable HTTP 过期会话续期与按 Agent 粒度审批本地工具，并修复多项凭证透传与沙箱泄漏问题。",
          "urls": [
            "https://github.com/openai/openai-agents-python/releases/tag/v0.28.0"
          ]
        },
        {
          "date": "2026-12-25",
          "badge": "UPDATE",
          "headline": "openai-agents-python v0.30.0 发布：MCP 跨大版本升至 2.x 并修复 Handoff 与压缩边界",
          "summary": "继 12 月 21 日 v0.28.0 后发布 v0.30.0，将 MCP 核心依赖从 1.30.0 跨大版本升至 2.3.0，并修复挂起 Handoff 恢复与会话历史压缩边界缺陷。",
          "urls": [
            "https://github.com/openai/openai-agents-python/releases/tag/v0.30.0"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-25T01:14:45.861767+00:00"
    },
    "evt-20261224-c2-085e7206": {
      "event_id": "evt-20261224-c2-085e7206",
      "canonical_title": "MOPD-Bench：首个大规模多教师在策略蒸馏基准，暴露多轮 Agentic 任务严重掉点",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "浙江大学等发布多教师在策略蒸馏（MOPD）统一基准，耗费 12,915.4 TPU-hours 评测 10 种方法与 450 个检查点，揭示单轮性能逼近教师上限却掩盖了算力成本差与多轮 Agent 退化。",
      "key_facts": [
        "覆盖 6 领域专家教师、3 种模型尺寸、14 个基准与 450 个检查点，累计投入 12,915.4 TPU-hours。",
        "基础 MOPD 搭配标准 OPD 目标即可逼近教师综合基线，但各算法在收敛效率与训练稳定性上开销悬殊。",
        "单轮榜单相近的方法在多轮 Agentic 任务上出现剧烈分化与显著退化，不可仅凭静态单轮分选型。"
      ],
      "paper_deep_dive": {
        "pain_point": "工业界广泛用多教师在策略蒸馏（MOPD）将专精教师合入统一学生模型，但缺乏同协议基准，各研究配置各异且普遍忽视训练算力成本与多轮 Agent 退化风险。",
        "core_method": "构建含 6 领域专家教师与 3 尺寸学生的统一评测协议 MOPD-Bench，系统对比标准 OPD、单教师扩展与专用 MOPD 算法在单轮及多轮 Agentic 基准上的表现。",
        "key_metrics": "完成 10 种方法、14 个基准与 450 个检查点评测（12,915.4 TPU-hours），验证标准 OPD 最终单轮精度逼近上限，而多轮 Agent 任务退化与算力效率差极显著。",
        "open_source": "承诺开源全部代码、专家教师与评测流水线：https://github.com/aim-uofa/MOPD-Bench"
      },
      "l1_verdict": "后训练能力融合团队急需的高投入实证基准，“单轮打平但多轮 Agentic 严重掉点”的结论直接改变蒸馏验收门禁设计，值得收藏仓库等待全量权重释放。",
      "tech_tags": [
        "On-Policy Distillation",
        "Post-Training",
        "RL",
        "Multi-Turn Agent",
        "Benchmark"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.36522",
        "https://github.com/aim-uofa/MOPD-Bench"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "MOPD-Bench：首个大规模多教师在策略蒸馏基准，暴露多轮 Agentic 任务严重掉点",
          "summary": "浙江大学等发布多教师在策略蒸馏（MOPD）统一基准，耗费 12,915.4 TPU-hours 评测 10 种方法与 450 个检查点，揭示单轮性能逼近教师上限却掩盖了算力成本差与多轮 Agent 退化。",
          "urls": [
            "https://arxiv.org/abs/2612.36522",
            "https://github.com/aim-uofa/MOPD-Bench"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-c2-5529d56c": {
      "event_id": "evt-20261224-c2-5529d56c",
      "canonical_title": "PyTorch TorchInductor 动态形状 Kernel 融合扩展：26 项重写在 M5 提速 9.17x、Blackwell 达 2.32x",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "系统定位 PyTorch torch.compile（TorchInductor）在动态形状下漏掉 Kernel 融合的四类根因并提出基于形状事实的修复方案，在 Apple M5 与 Blackwell GPU 上显著降低启动开销。",
      "key_facts": [
        "归因四类漏融合根因：已记录未查询的形状等价、条件性等价、形状证明为平凡的算子及配套基建缺失。",
        "26 项形状事实重写在 Apple M5 上全面减少 Metal 启动次数，最高提速 9.17x 且 23 项缩短编译耗时。",
        "在 NVIDIA A40 与 RTX PRO 6000 Blackwell 上，归一化张量切分多头操作中等张量提速 1.17–1.30x、大张量在 Blackwell 达 2.32x。"
      ],
      "paper_deep_dive": {
        "pain_point": "大模型推理与多模态负载普遍含可变序列长度、batch 与分辨率；TorchInductor 虽支持符号维度，但常因忽略已有的形状推理事实而生成多余 Kernel，拉高访存与启动开销。",
        "core_method": "将融合决策统一接入已记录的形状事实查询；对条件性成立的等价关系由调度器加装 Guard 并保留未融合回退图；直接消除被形状事实证伪的平凡冗余算子。",
        "key_metrics": "全部 26 项重写均降低 Apple M5 Metal Kernel 启动数，最高提速 9.17x（23 项同步加速编译）；A40 与 Blackwell 上 Attention 切头操作中等张量提速 1.17–1.30x，大张量在 Blackwell 达 2.32x。",
        "open_source": "摘要未附独立代码或上游 PR 链接，方案直接面向 PyTorch TorchInductor。"
      },
      "l1_verdict": "直击变长序列 torch.compile 性能不及静态形状的编译栈顽疾，四类根因拆解对维护推理编译器的工程师极具可迁移价值；待上游 PR 落地后值得持续追踪。",
      "tech_tags": [
        "PyTorch",
        "TorchInductor",
        "torch.compile",
        "Dynamic Shapes",
        "Kernel Fusion"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.35687"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "PyTorch TorchInductor 动态形状 Kernel 融合扩展：26 项重写在 M5 提速 9.17x、Blackwell 达 2.32x",
          "summary": "系统定位 PyTorch torch.compile（TorchInductor）在动态形状下漏掉 Kernel 融合的四类根因并提出基于形状事实的修复方案，在 Apple M5 与 Blackwell GPU 上显著降低启动开销。",
          "urls": [
            "https://arxiv.org/abs/2612.35687"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-a2-69b1dc0c": {
      "event_id": "evt-20261224-a2-69b1dc0c",
      "canonical_title": "FlashInfer 借助 cuDNN FE 1.36 扩展 Batch-Invariant FP8/TF32 GEMM",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "FlashInfer 将批无关（Batch-Invariant）Groupwise FP8、SM90 BMM FP8 与 TF32 GEMM 统一下沉至 cuDNN Frontend 1.36 计算图，在保障推理数值确定性的同时收敛内部稠密算子维护面。",
      "key_facts": [
        "Groupwise FP8 GEMM 接入 cuDNN E4M3 块缩放图（kblock128），1×128 / 128×128 FP32 scale 采用零拷贝 stride 绑定。",
        "Batch-Invariant BMM FP8 在 SM100/103/107 之外新增 SM90（Hopper）支持，同步升级 TF32 GEMM 路径。",
        "依赖变化：cuDNN FE 最低版本升至 1.36；移除稠密 CuTe-DSL 启动与调优栈，MoE 路径仍保留。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "RL 训推一致性与确定性推理的关键底座收敛，升级时须留意 cuDNN FE 需同步升至 1.36 及以上，避免环境依赖不匹配。",
      "tech_tags": [
        "FlashInfer",
        "FP8",
        "cuDNN",
        "Batch-Invariant",
        "SM90",
        "TF32"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/11036"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "FlashInfer 借助 cuDNN FE 1.36 扩展 Batch-Invariant FP8/TF32 GEMM",
          "summary": "FlashInfer 将批无关（Batch-Invariant）Groupwise FP8、SM90 BMM FP8 与 TF32 GEMM 统一下沉至 cuDNN Frontend 1.36 计算图，在保障推理数值确定性的同时收敛内部稠密算子维护面。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/11036"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-b1-8731dfcf": {
      "event_id": "evt-20261224-b1-8731dfcf",
      "canonical_title": "verl 新增 Mooncake 共享 KV Cache 池以加速 vLLM Rollout 前缀复用",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "verl 为 vLLM Rollout 接入 Mooncake KV Cache 共享池，允许同一 Ray 作业内的多个 Rollout 副本共享前缀 KV，并在 PD 分离模式下串联 P2P 连接器与共享存储，同时适配 GPU 与昇腾平台。",
      "key_facts": [
        "Driver 启动单一主节点协调全局池，PD 分离下 Prefill/Decode 先走 P2P 传输再回落至共享 Store。",
        "GPU P2P 沿用 Nixl 或 Mooncake 连接器，昇腾切换为 Mooncake V2 连接器并为每引擎预留 tp+1 连续端口。",
        "开启 KV 池后禁止重复配置外部 KV 传输参数，昇腾在 sleep 或释放缓存前会先断开对端连接。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "多轮与多样本 RL Rollout 前缀重合度高，跨副本池化叠加 PD 分离且兼顾昇腾端口与生命周期管理，是极具部署价值的后训练推理优化。",
      "tech_tags": [
        "verl",
        "vLLM",
        "KV Cache",
        "PD 分离",
        "Mooncake",
        "Ascend"
      ],
      "source_urls": [
        "https://github.com/verl-project/verl/pull/8645"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "verl 新增 Mooncake 共享 KV Cache 池以加速 vLLM Rollout 前缀复用",
          "summary": "verl 为 vLLM Rollout 接入 Mooncake KV Cache 共享池，允许同一 Ray 作业内的多个 Rollout 副本共享前缀 KV，并在 PD 分离模式下串联 P2P 连接器与共享存储，同时适配 GPU 与昇腾平台。",
          "urls": [
            "https://github.com/verl-project/verl/pull/8645"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-c2-a6472775": {
      "event_id": "evt-20261224-c2-a6472775",
      "canonical_title": "CoPack-Agents：零 Swap 脏页增量回收与阶段感知 KV Cache 调度，5 GiB 内存混部上千微虚机",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "面向单机高密度混部 AI Agent 沙箱与本地 vLLM 的 OOM 及 KV Cache 误逐瓶颈，CoPack-Agents 打通微虚机脏页增量回收与 Agent 生命周期感知 KV 调度。",
      "key_facts": [
        "揭示原生 Linux Swap 缺陷：5.0 GiB cgroup 上限配 32 GiB NVMe Swap 在 905 个微虚机时仍触发 OOM。",
        "仅将 4 KiB 脏页合并写入稀疏 NVMe delta 并退出空闲 VM，在 5.0 GiB 内稳跑 1,024 个 C 或 512 个 Python 3.14 微虚机。",
        "在 vLLM 上引入基于工具耗时 EWMA 的量化 ETA 驱逐（auto_belady）与 VFT 调度，缓解工具等待期 KV 误逐及长上下文饥饿。"
      ],
      "paper_deep_dive": {
        "pain_point": "单机窄内存混部数百个有状态 Agent 沙箱与本地 vLLM 时面临三大瓶颈：Linux Swap 保留空闲微虚机进程导致 OOM；LRU KV 卸载无视工具调用周期；静态优先级队列令短轮次请求饿死首轮长上下文 Agent。",
        "core_method": "构建协调沙箱回收与 KV 调度的 Linux 原型 CoPack-Agents：内存受压时仅合入 4 KiB 脏页至稀疏 NVMe delta 并退出空闲 VM；结合队列等待与工具耗时 EWMA 的量化 ETA KV 驱逐（auto_belady）及 Virtual Finish Time（VFT）防插队调度。",
        "key_metrics": "Firecracker KVM 在 5.0 GiB 内存上限下零 OOM、零 Swap 混部 1,024 个校准 C 微虚机与 512 个 Python 3.14 微虚机（原生对照 N=905 即 OOM）；并在 NVIDIA L4 上基于 vLLM 完成实机混部验证。",
        "open_source": "摘要声明为开源 Linux 原型，但未附具体代码仓库链接。"
      },
      "l1_verdict": "极罕见把 OS 级沙箱回收与 vLLM KV Cache 生命周期调度打通的系统工程解法，直接命中多 Agent 沙箱托管痛点；因摘要未给出仓库链接与 GPU 端具体吞吐增幅，维持精选高分。",
      "tech_tags": [
        "KV Cache",
        "vLLM",
        "Agent Sandbox",
        "Memory Reclamation",
        "Long Context"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.35695"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "CoPack-Agents：零 Swap 脏页增量回收与阶段感知 KV Cache 调度，5 GiB 内存混部上千微虚机",
          "summary": "面向单机高密度混部 AI Agent 沙箱与本地 vLLM 的 OOM 及 KV Cache 误逐瓶颈，CoPack-Agents 打通微虚机脏页增量回收与 Agent 生命周期感知 KV 调度。",
          "urls": [
            "https://arxiv.org/abs/2612.35695"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-a1-4a540ae3": {
      "event_id": "evt-20261224-a1-4a540ae3",
      "canonical_title": "TensorRT-LLM 为 DeepSeek-R1-0528 NVFP4 启用 32/36 路 Wide EP 与 EPLB",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "TensorRT-LLM 在 Attention DP 模式下为 DeepSeek-R1-0528 NVFP4 启用 32/36 路 Wide EP，自 16 路 EP 起将专家路由切换为多机 NVLink 单边 All-to-All，并补齐动态/静态 EPLB 与 MTP 投机采样兼容。",
      "key_facts": [
        "通信重构：16 路及以上 EP 弃用全批次 Gather/Reduce-Scatter，切换至单边 NVLink All-to-All。",
        "并行与均衡：扩展支持 32/36 路专家并行，覆盖静态及在线 EPLB 统计与调度。",
        "特性兼容：16 路 EP 起原生兼容 MTP 投机采样层，API 保持向后兼容并通过完整预合并 CI。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "多机 NVLink 部署超大规模 NVFP4 MoE 的核心路由升级，部署侧建议待实测吞吐与尾延迟基准补齐后在 16 卡以上集群验证。",
      "tech_tags": [
        "TensorRT-LLM",
        "DeepSeek-R1",
        "Wide EP",
        "NVFP4",
        "EPLB",
        "All-to-All",
        "MTP"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/22509"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "TensorRT-LLM 为 DeepSeek-R1-0528 NVFP4 启用 32/36 路 Wide EP 与 EPLB",
          "summary": "TensorRT-LLM 在 Attention DP 模式下为 DeepSeek-R1-0528 NVFP4 启用 32/36 路 Wide EP，自 16 路 EP 起将专家路由切换为多机 NVLink 单边 All-to-All，并补齐动态/静态 EPLB 与 MTP 投机采样兼容。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/22509"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-b1-edafdaca": {
      "event_id": "evt-20261224-b1-edafdaca",
      "canonical_title": "Megatron-LM 原生 TE MoE 支持局部 CUDA Graph 捕获以降低 Eager 开销",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "Megatron-LM 为原生 Transformer Engine MoE 后端引入局部 CUDA Graph 捕获，将 Attention、Router 与定长预处理固化进计算图，同时保留 NCCL EP 的动态接收缓冲区分配，显著降低 Eager 模式下的 CPU 调度开销。",
      "key_facts": [
        "捕获范围覆盖 Attention、Router 与定长预处理；动态接收计数、Dispatch、专家计算与 Combine 保持图外执行。",
        "需开启路由融合与单分组权重，限制标准 SwiGLU、专家 TP=1、EP≥2（Attention TP>1 时须配 SP）。",
        "暂不支持按专家丢弃 Token、Sinkhorn、Routing Replay 及微批分位数均衡。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "动态 EP 场景下切出静态前端做局部图捕获是直击 MoE 训练调度瓶颈的实用方案，但缺乏端到端吞吐实测且暂不兼容 Routing Replay 与丢弃 Token，灰度前需核对配置约束。",
      "tech_tags": [
        "Megatron-LM",
        "MoE",
        "CUDA Graph",
        "EP",
        "Transformer Engine"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10329"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "Megatron-LM 原生 TE MoE 支持局部 CUDA Graph 捕获以降低 Eager 开销",
          "summary": "Megatron-LM 为原生 Transformer Engine MoE 后端引入局部 CUDA Graph 捕获，将 Attention、Router 与定长预处理固化进计算图，同时保留 NCCL EP 的动态接收缓冲区分配，显著降低 Eager 模式下的 CPU 调度开销。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10329"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-c2-bea1c647": {
      "event_id": "evt-20261224-c2-bea1c647",
      "canonical_title": "FlashRT Structures：揭穿小 batch 推理“算子采纳陷阱”，验证式结构组合层最高提速 2.07x",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "实证揭示端侧与具身小 batch 推理中逐算子替换更快的 FP8/FP4 Kernel 反而劣化端到端吞吐；提出验证式结构组合层 FlashRT Structures，较逐算子替换提速 1.65–2.07x。",
      "key_facts": [
        "小 batch 场景下，逐算子替换更快 FP8 FFN Kernel 在所有实测行数上均慢于未修改宿主。",
        "27B 混合流水线（48.0 tok/s）盲目接入更快的 FP4 投影算子后，输出比特级一致但吞吐跌至 25.4 tok/s。",
        "以单一结构区域完成组合优化后，较逐算子形态提速 1.65–2.07x，较 torch.compile 提速 1.10–1.37x。"
      ],
      "paper_deep_dive": {
        "pain_point": "在机器人控制闭环、端侧及物理 AI 等小 batch 推理场景，算子间固定调度与胶水开销成为一阶瓶颈；单独更快的 FP8/FP4 Kernel 逐算子替换会破坏融合与布局，引发端到端负优化。",
        "core_method": "提出面向异构 PyTorch 宿主的验证式结构组合层 FlashRT Structures，将语义计算区域与执行调度解耦并作为整体结构单元进行组合优化，消除逐算子边界开销。",
        "key_metrics": "相同算子、权重与校准下，结构组合层较逐算子替换提速 1.65–2.07x、较 torch.compile 提速 1.10–1.37x；同时复现 27B 混合模型接入 FP4 Kernel 后吞吐由 48.0 暴跌至 25.4 tok/s 的反例。",
        "open_source": "摘要提及基于 Hugging Face Kernels 构建，未附独立代码仓库链接。"
      },
      "l1_verdict": "用硬核反例敲碎“微基准算子更快 = 端到端更快”的惯性误区，任何做低延迟小 batch FP8/FP4 算子落地的团队都必须把整图组合调度纳入验收指标；暂扣微幅分数因尚未附独立开源仓。",
      "tech_tags": [
        "Small-Batch Inference",
        "Kernel Fusion",
        "FP8",
        "FP4",
        "torch.compile",
        "On-Device AI"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.35581"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "FlashRT Structures：揭穿小 batch 推理“算子采纳陷阱”，验证式结构组合层最高提速 2.07x",
          "summary": "实证揭示端侧与具身小 batch 推理中逐算子替换更快的 FP8/FP4 Kernel 反而劣化端到端吞吐；提出验证式结构组合层 FlashRT Structures，较逐算子替换提速 1.65–2.07x。",
          "urls": [
            "https://arxiv.org/abs/2612.35581"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-c2-a1aca48a": {
      "event_id": "evt-20261224-c2-a1aca48a",
      "canonical_title": "Nested-MoE：单预训练 MoE 派生严格嵌套多显存预算家族，DeepSeek-V4.1-Flash 省 134.5 GiB",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "复旦大学提出两阶段 Nested-MoE 框架，将单个预训练 MoE 转化为跨显存预算的严格嵌套完整专家子模型家族，无需异构切片算子即可部署不同档位显存。",
      "key_facts": [
        "首阶段重校准反向专家排序保留完整专家与推理闭合性，恢复训练前即优于静态剪枝基线。",
        "次阶段验证器保护联合蒸馏在小模型校验通过时阻断重叠路由专家上的大模型梯度，防止能力回退。",
        "覆盖 Qwen、GLM、DeepSeek 七大 MoE 骨干并已开源权重；半容量下 DeepSeek-V4.1-Flash 保 98.4% 精度省 134.5 GiB，Qwen3.5-35B-A3B 保 97.1% 精度降显存 45.9%。"
      ],
      "paper_deep_dive": {
        "pain_point": "MoE 推理虽每 token 仅激活少量专家，但仍需常驻全部路由专家权重；为不同显存档位单独存训会令存储翻倍，而宽度切片超网会扭曲投影矩阵，一次性剪枝与常规联合蒸馏又易破坏推理闭合性与小模型正确预测。",
        "core_method": "第一阶段基于带符号跨专家交互、刷新层输入与末位保留执行重校准反向专家排序以移除完整专家；第二阶段利用离线教师响应执行验证器保护联合蒸馏，当小预算子模型验证通过时阻断重叠专家上的大模型梯度。",
        "key_metrics": "在 7 个多模态 MoE 骨干与 9 个基准上超越宽度切片超网 10–36 分；半容量下 Qwen3.5-35B-A3B 保留 97.1% 教师精度并减少 45.9% BF16 权重内存，DeepSeek-V4.1-Flash 保留 98.4% 精度并节省 134.5 GiB（28.8%）内存。",
        "open_source": "已开源代码与模型权重：https://github.com/Transl9/Nested-MoE"
      },
      "l1_verdict": "极罕见的“完整专家结构 + 主流大 MoE 实测 + 代码权重全开源”显存压缩方案，推理侧免改异构 Kernel 即可直降部署档位，值得多卡集群与边缘 MoE 团队立刻验证。",
      "tech_tags": [
        "MoE",
        "Model Compression",
        "Memory Budget",
        "Knowledge Distillation",
        "Deployment"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.37744",
        "https://github.com/Transl9/Nested-MoE"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "Nested-MoE：单预训练 MoE 派生严格嵌套多显存预算家族，DeepSeek-V4.1-Flash 省 134.5 GiB",
          "summary": "复旦大学提出两阶段 Nested-MoE 框架，将单个预训练 MoE 转化为跨显存预算的严格嵌套完整专家子模型家族，无需异构切片算子即可部署不同档位显存。",
          "urls": [
            "https://arxiv.org/abs/2612.37744",
            "https://github.com/Transl9/Nested-MoE"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-a1-910cc4db": {
      "event_id": "evt-20261224-a1-910cc4db",
      "canonical_title": "vLLM Day-0 支持 GLM-5.4：754B Looped MoE 在 GB300 单用户达 465 tok/s",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "vLLM 实现 754B Looped MoE 模型 GLM-5.4（中间 28 层前向循环执行两次）的 Day-0 支持，在 GB300 平台上同时披露单会话延迟与高并发吞吐基准，并同步适配 AMD、昇腾及零误差 RL 对齐。",
      "key_facts": [
        "架构特性：原生支持 754B MoE 模型的 Looped 层复用（中间 28 层前向循环两次）。",
        "GB300 实测：单用户 Agent 会话达 465 tok/s，高并发单卡吞吐达 65.6K tok/s。",
        "异构与对齐：开箱支持 AMD GPU 与华为昇腾，并兼容零训推误差（Zero-mismatch）RL。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "今日推理侧唯一标杆级发布：Looped MoE 架构的首发工程落地样本，GB300 实测数据与 Zero-mismatch RL 均具直接选型参考价值。",
      "tech_tags": [
        "vLLM",
        "GLM-5.4",
        "Looped MoE",
        "GB300",
        "Day-0",
        "RL Alignment"
      ],
      "source_urls": [
        "https://vllm.ai/blog/2026-12-23-glm54-day0"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "NEW",
          "headline": "vLLM Day-0 支持 GLM-5.4：754B Looped MoE 在 GB300 单用户达 465 tok/s",
          "summary": "vLLM 实现 754B Looped MoE 模型 GLM-5.4（中间 28 层前向循环执行两次）的 Day-0 支持，在 GB300 平台上同时披露单会话延迟与高并发吞吐基准，并同步适配 AMD、昇腾及零误差 RL 对齐。",
          "urls": [
            "https://vllm.ai/blog/2026-12-23-glm54-day0"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261224-c1-f2b190aa": {
      "event_id": "evt-20261224-c1-f2b190aa",
      "canonical_title": "OpenAI 发布 Voyager 计划与前沿模型 GPT-Ada：实现 64 位乱序 RISC-V 核从零设计与物理求解突破",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.3,
      "status": "ACTIVE",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-24",
      "last_active_date": "2026-12-24",
      "summary": "OpenAI 推出前沿能力合作计划 Voyager 及首款模型 GPT-Ada，依托 EDA 与仿真器闭环验证，在从零设计 64 位乱序 RISC-V CPU、GPU Kernel 优化及前沿物理计算上取得突破。",
      "key_facts": [
        "最大推理算力下，GPT-Ada 从零编写 RTL 设计 64 位 RV64GC 乱序核，90% 方案超越基准核且可启动 Linux。",
        "依托 EDA 工具链与 Spike 模拟器闭环验证，任务同时覆盖 GPU Kernel 优化与高速混合信号 PCB 布局布线。",
        "在 M 理论宇宙加速膨胀与标准模型晶格实时模拟两篇预印本中，协助物理学家完成高精度稳定性与量子涨落计算。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "今年最具标志性的硬核工程能力跃迁信号，证明高算力推理闭环已可触及乱序 CPU 微架构与 GPU Kernel 级系统研发，建议重点追踪其开源基准与工具链形态。",
      "tech_tags": [
        "OpenAI",
        "GPT-Ada",
        "Chip Design",
        "RTL",
        "Kernel Optimization",
        "AI4Science"
      ],
      "source_urls": [
        "https://openai.com/index/voyager",
        "https://openai.com/index/gpt-ada-physics",
        "https://github.com/openai/jillclimb"
      ],
      "timeline": [
        {
          "date": "2026-12-24",
          "badge": "PICK",
          "headline": "OpenAI 发布 Voyager 计划与前沿模型 GPT-Ada：实现 64 位乱序 RISC-V 核从零设计与物理求解突破",
          "summary": "OpenAI 推出前沿能力合作计划 Voyager 及首款模型 GPT-Ada，依托 EDA 与仿真器闭环验证，在从零设计 64 位乱序 RISC-V CPU、GPU Kernel 优化及前沿物理计算上取得突破。",
          "urls": [
            "https://openai.com/index/voyager",
            "https://openai.com/index/gpt-ada-physics",
            "https://github.com/openai/jillclimb"
          ]
        }
      ],
      "created_at": "2026-12-24T01:16:26.511624+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261217-a2-0b172b27": {
      "event_id": "evt-20261217-a2-0b172b27",
      "canonical_title": "FlashAttention-4 beta45：新增 SM120/SM121 MLA Decode 内核并限制 SplitKV 显存",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-24",
      "summary": "FlashAttention-4 beta45 在 CuTe 后端为 SM120/SM121 新增 head_dim=512 Forward 与 GQA MLA Decode 内核，并将自动 SplitKV 临时缓冲区上限锁定为 2 GiB，缓解高并发长上下文 OOM 风险。",
      "key_facts": [
        "SM120/SM121 新增 head_dim=512 Forward 与 (128, 512) GQA MLA Decode CuTe 内核。",
        "自动 SplitKV 的部分输出临时缓冲区显存上限锁定为 2 GiB，防止大并发分块时显存激增。",
        "SM90 局部 Forward 跳过冗余 V 描述符更新，并重写 QuACK 混合编译期常量条件分支。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "补齐工作站与消费级 Blackwell（SM120/SM121）的 MLA 推理能力，SplitKV 2 GiB 显存封顶是抑制长序列线上 OOM 的实用护栏。",
      "tech_tags": [
        "FlashAttention-4",
        "CuTe",
        "MLA",
        "Blackwell",
        "SM90",
        "SM107",
        "SM120",
        "SplitKV",
        "OOM"
      ],
      "source_urls": [
        "https://github.com/Dao-AILab/flash-attention/releases/tag/fa4-v4.0.0.beta44",
        "https://github.com/Dao-AILab/flash-attention/releases/tag/fa4-v4.0.0.beta45"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "FlashAttention-4 beta44：SM100–107 支持 512 维 MLA Decode 与 2CTA 反向优化",
          "summary": "FlashAttention-4 发布 beta44，基于 CuTe 为 SM100/103/107 新增 head_dim=512 前向及 128+512 GQA MLA Decode 算子，并优化 Blackwell 2CTA 反向流水线与 Hopper L2 调度。",
          "urls": [
            "https://github.com/Dao-AILab/flash-attention/releases/tag/fa4-v4.0.0.beta44"
          ]
        },
        {
          "date": "2026-12-24",
          "badge": "UPDATE",
          "headline": "FlashAttention-4 beta45：新增 SM120/SM121 MLA Decode 内核并限制 SplitKV 显存",
          "summary": "继 beta44 覆盖 SM100–107 后，beta45 补齐 SM120/SM121 MLA Decode 内核并将 SplitKV 缓冲上限锁为 2 GiB。",
          "urls": [
            "https://github.com/Dao-AILab/flash-attention/releases/tag/fa4-v4.0.0.beta45"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2026-12-24T01:16:26.511624+00:00"
    },
    "evt-20261223-c1-c76bb94f": {
      "event_id": "evt-20261223-c1-c76bb94f",
      "canonical_title": "RackRelay：毫秒级热迁移与五级内存管理的高密度多 LLM 服务系统",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "针对 vLLM/SGLang 冷启动耗时数十秒且缺乏无损热迁移导致的 GPU 碎片浪费，提出机架级时分-空分共享多模型服务系统 RackRelay，8 卡托管 32 个模型联合 SLO 达标率达 96.16%。",
      "key_facts": [
        "实现毫秒级推理引擎迁移与无损抢占，突破现有引擎数十秒冷启动瓶颈",
        "跨 5 级内存层次统一管理模型权重，配合全机架动态资源调度与轨迹校准模拟器",
        "8 卡 32 模型负载下联合 SLO 达标率达 96.16%，显著高于最优基线 Prism 的 87.77%"
      ],
      "paper_deep_dive": {
        "pain_point": "推理云需在有限 GPU 上混部大量长尾偏态模型，现有引擎（vLLM/SGLang）冷启动耗时数十秒且不支持热迁移，难以释放机架级内存带宽的时分-空分协同潜力。",
        "core_method": "设计毫秒级无损抢占与引擎热迁移机制、五级存储层次模型权重管理、机架级动态调度器及轨迹校准模拟器。",
        "key_metrics": "8 卡托管 32 个模型时联合 SLO 达标率达 96.16%，较最优基线 Prism（87.77%）提升 8.39 个百分点。",
        "open_source": "未在摘要中提及开源仓库。"
      },
      "l1_verdict": "多租户长尾模型混部场景的硬核系统方案，毫秒级引擎热迁移直接补齐了 vLLM/SGLang 的抢占短板，值得推理平台团队重点跟进其权重分层与迁移开销。",
      "tech_tags": [
        "Multi-LLM Serving",
        "Rack-Scale",
        "SLO",
        "Preemption"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.32713"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "RackRelay：毫秒级热迁移与五级内存管理的高密度多 LLM 服务系统",
          "summary": "针对 vLLM/SGLang 冷启动耗时数十秒且缺乏无损热迁移导致的 GPU 碎片浪费，提出机架级时分-空分共享多模型服务系统 RackRelay，8 卡托管 32 个模型联合 SLO 达标率达 96.16%。",
          "urls": [
            "https://arxiv.org/abs/2612.32713"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-c2-f1c5a6bd": {
      "event_id": "evt-20261223-c2-f1c5a6bd",
      "canonical_title": "SMAT：微软去中心化自管理多 Agent 团队，低 43% 成本反超 32-Agent 基线",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "微软亚研院等提出去中心化自管理多 Agent 架构 SMAT，取消单点 Orchestrator 并赋予对等成员动态扩缩编与共享上下文策展权限；在 ProgramBench 上以低 43% 成本反超 32-Agent 团队 8.9 分。",
      "key_facts": [
        "破除单点 Orchestrator 与静态角色瓶颈，各 Agent 可自主招募、暂停、恢复与退出",
        "成员实时维护并淘汰过时共享上下文，抑制长程工程任务中的噪声污染与重复劳动",
        "3 小时从零构建 SMT 求解器，得分超越 SMT-COMP 2026 全部五个赛道冠军"
      ],
      "paper_deep_dive": {
        "pain_point": "长程复杂工程任务中，固定角色拓扑或单点编排器难以适配动态涌现的并行子任务和失效上下文，多 Agent 协作易退化为重复劳动与噪声放大。",
        "core_method": "提出 SMAT 对等自管理团队机制，下放动态扩缩编与声明认领/撤销权，并在共享知识空间执行持续策展精简。",
        "key_metrics": "ProgramBench 上较 32-Agent 团队成本降低 43% 且高出 8.9 分；SWE-sweep 与 Terminal-Bench 4.1 同成本优于独立与编排器架构；3 小时写出超越 5 项 SMT-COMP 2026 冠军的求解器。",
        "open_source": "作者声明代码将开源于 https://github.com/microsoft/SMAT。"
      },
      "l1_verdict": "对长程编码类多 Agent 系统很有启发——去中心化扩缩编加共享上下文淘汰明显比堆静态角色树划算，待微软仓库正式放码后可评估接入。",
      "tech_tags": [
        "Multi-Agent",
        "Context Management",
        "Agent Architecture",
        "Long-Horizon"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.34628",
        "https://github.com/microsoft/SMAT"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "SMAT：微软去中心化自管理多 Agent 团队，低 43% 成本反超 32-Agent 基线",
          "summary": "微软亚研院等提出去中心化自管理多 Agent 架构 SMAT，取消单点 Orchestrator 并赋予对等成员动态扩缩编与共享上下文策展权限；在 ProgramBench 上以低 43% 成本反超 32-Agent 团队 8.9 分。",
          "urls": [
            "https://arxiv.org/abs/2612.34628",
            "https://github.com/microsoft/SMAT"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-c2-5907256c": {
      "event_id": "evt-20261223-c2-5907256c",
      "canonical_title": "CATWILD：Google TPU 集群规模化运行五年的生产级编译器自动调优系统",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "披露已在 Google 数据中心生产运行五年的 ML 编译器自动调优系统 CATWILD，替代人工与静态启发式代价模型，持续覆盖大量 TPU 训练负载并带来显著的芯片算力节省。",
      "key_facts": [
        "首个在超大规模数据中心长期生产落地的 ML 编译器自动调优系统，累计稳定运行五年",
        "在庞大的耦合编译参数空间下自动搜索与下发配置，替代易陷入次优的启发式规则与解析代价模型",
        "已覆盖 Google 机群中相当比例的 TPU 训练任务，并系统复盘五年运维与工程稳定性教训"
      ],
      "paper_deep_dive": {
        "pain_point": "训练负载与加速器微架构高度多样化，编译器静态启发式规则和解析代价模型常给出次优代码生成方案，而人工调优难以应对海量耦合编译参数。",
        "core_method": "构建面向 TPU 机群的端到端自动化编译器调优系统 CATWILD，在生产环境下持续搜索、验证并下发面向实际训练任务的编译配置。",
        "key_metrics": "覆盖 Google 机群相当比例的生产级 TPU 训练负载，论文摘要报告实现显著的芯片资源节省（未披露具体百分比）。",
        "open_source": "Google 内部生产系统经验报告，未提及开源。"
      },
      "l1_verdict": "极罕见的超大规模五年期编译器 autotuning 生产实录，对自研 XLA/Triton 后端的搜索稳定性与线上回退保护设计有极高标杆价值（扣分点是摘要未公开具体省卡比例）。",
      "tech_tags": [
        "Compiler Autotuning",
        "TPU",
        "Training Infra",
        "Production System"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.31406"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "CATWILD：Google TPU 集群规模化运行五年的生产级编译器自动调优系统",
          "summary": "披露已在 Google 数据中心生产运行五年的 ML 编译器自动调优系统 CATWILD，替代人工与静态启发式代价模型，持续覆盖大量 TPU 训练负载并带来显著的芯片算力节省。",
          "urls": [
            "https://arxiv.org/abs/2612.31406"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-c1-35021b38": {
      "event_id": "evt-20261223-c1-35021b38",
      "canonical_title": "Google DeepMind 披露 Agent 实时安全监督架构：已覆盖内部数千万次动作并启动试点",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "DeepMind 发布内置实时安全监督 Agent 的早期评估与技术白皮书，在执行前结合确定性规则与选择性 AI 推理审查多步动作，已覆盖谷歌内部数千万次开发动作并启动 Antigravity Auto 模式试点。",
      "key_facts": [
        "对抗攻击穿透率较纯 AI 监控器降低 4 倍，在 Gemini 3.8 Flash 第三方测试中拦截率提升近 3 倍",
        "面对多 Agent 协同间接提示注入红队测试，成功攻击率减半",
        "生产环境中近 99% 的正常内部开发动作可无感放行，仅对高危动作暂停或阻断"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "确定性规则初筛加选择性推理复核的混合运行时护栏已在数千万级真实动作中验证可行，近 99% 无感放行率是企业部署高权限编码 Agent 的直接参考基线。",
      "tech_tags": [
        "Agent Security",
        "Prompt Injection",
        "Runtime Guardrail",
        "Production Deployment"
      ],
      "source_urls": [
        "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "Google DeepMind 披露 Agent 实时安全监督架构：已覆盖内部数千万次动作并启动试点",
          "summary": "DeepMind 发布内置实时安全监督 Agent 的早期评估与技术白皮书，在执行前结合确定性规则与选择性 AI 推理审查多步动作，已覆盖谷歌内部数千万次开发动作并启动 Antigravity Auto 模式试点。",
          "urls": [
            "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-a2-1d66dbaa": {
      "event_id": "evt-20261223-a2-1d66dbaa",
      "canonical_title": "FlashInfer SM100/SM103 Attention auto 后端接管 trtllm-gen，消除 15%–37% Decode 回退损失",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "FlashInfer 重构 Blackwell（SM100/SM103）Attention 自动调度，使 auto 后端兼容 FP8 Query 与 sinks 并直调 trtllm-gen，消除此前回退 fa2 带来的 15%–37% Decode 性能损失。",
      "key_facts": [
        "此前 auto 路由在 e4m3 Query 或 sinks 场景报错，其余情况回退 fa2 导致 Decode 慢 15%–37%。",
        "Decode 现覆盖 HND 16/32/64 分页、head_dim 64/128/256、MTP 与滑窗；cuDNN 仅在具备性能优势的区间保留。",
        "CUDA Graph 模式下仅当调用方自持 block table 且声明 max_kv_len 时才走 trtllm-gen，保障图重放安全。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直接解除 B200/B300 上 vLLM 与 SGLang 绕过 wrapper 直调 trtllm-gen 的维护负担，收敛调度路径并兑现 Decode 吞吐红利。",
      "tech_tags": [
        "FlashInfer",
        "Blackwell",
        "trtllm-gen",
        "cuDNN",
        "FP8",
        "CUDA Graph"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10247"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "FlashInfer SM100/SM103 Attention auto 后端接管 trtllm-gen，消除 15%–37% Decode 回退损失",
          "summary": "FlashInfer 重构 Blackwell（SM100/SM103）Attention 自动调度，使 auto 后端兼容 FP8 Query 与 sinks 并直调 trtllm-gen，消除此前回退 fa2 带来的 15%–37% Decode 性能损失。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10247"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-b1-7cc4cb16": {
      "event_id": "evt-20261223-b1-7cc4cb16",
      "canonical_title": "TorchTitan RL 上线 vLLM V2 线性注意力 MTP 投机解码，Qwen3.8-27B 端到端提速 1.35–1.43x",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "TorchTitan RL 链路在 vLLM V2 生成器中打通线性注意力（GDN）模型的 MTP 投机解码，无需额外训练草稿模型即可加速 Agent RL Rollout，Qwen3.8-27B 端到端训练提速 1.35–1.43 倍。",
      "key_facts": [
        "Terminal-Bench RL 实测 Qwen3.8-27B 端到端提速 1.35–1.43x，训练指标无损。",
        "直接复用目标模型首层 MTP、Embedding 与 LM Head，实现零权重拷贝与同步参数更新。",
        "为 GDN 线性注意力层新增 1+k 状态槽位管理与 verify 核，确保拒绝草稿不污染循环状态。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "精准攻克 Agent RL 中 Decode 耗时占比高及 GDN 混合线性注意力 MTP 状态回滚难题并给出无损加速实测；当前发布于 ciflow/rl 构建标签，生产落地前需留意稳定性回归。",
      "tech_tags": [
        "TorchTitan",
        "RL",
        "vLLM",
        "MTP",
        "Speculative Decoding"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6476",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6475",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6473"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "TorchTitan RL 上线 vLLM V2 线性注意力 MTP 投机解码，Qwen3.8-27B 端到端提速 1.35–1.43x",
          "summary": "TorchTitan RL 链路在 vLLM V2 生成器中打通线性注意力（GDN）模型的 MTP 投机解码，无需额外训练草稿模型即可加速 Agent RL Rollout，Qwen3.8-27B 端到端训练提速 1.35–1.43 倍。",
          "urls": [
            "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6476",
            "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6475",
            "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6473"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-a2-ec03cbc0": {
      "event_id": "evt-20261223-a2-ec03cbc0",
      "canonical_title": "FlashInfer 修复 SM12x 上 b12x 后端 FP4/MXFP8 GEMM 指针未对齐导致的静默数值错误",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "FlashInfer 修复消费级 Blackwell（SM12x）b12x 后端执行 FP4/MXFP8 GEMM 时的静默计算错误（SDC）：非零偏移 scale 张量绕过 16B 对齐检查引发输出污染，现于派发前强制校验对齐并安全回退。",
      "key_facts": [
        "RTX 5080 实测 NVFP4/MXFP4/MXFP8 在 8B 偏移 scale 下，每 16,384 个元素出现 256 个错误值。",
        "根因为 b12x 直接传递裸指针并向下取整至 16B 边界，绕过了张量级对齐校验。",
        "现派发前强制校验 A/B 32B 对齐及 scale/输出 16B 对齐，不满足时安全回退至 CUTLASS 或 cuDNN。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "高危低精度静默计算错误修复，所有在 RTX 50 系列等 SM12x GPU 上运行 FP4/MXFP8 推理的团队应立即纳入升级清单。",
      "tech_tags": [
        "FlashInfer",
        "Blackwell",
        "SM12x",
        "NVFP4",
        "MXFP8",
        "Correctness"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10785"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "FlashInfer 修复 SM12x 上 b12x 后端 FP4/MXFP8 GEMM 指针未对齐导致的静默数值错误",
          "summary": "FlashInfer 修复消费级 Blackwell（SM12x）b12x 后端执行 FP4/MXFP8 GEMM 时的静默计算错误（SDC）：非零偏移 scale 张量绕过 16B 对齐检查引发输出污染，现于派发前强制校验对齐并安全回退。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10785"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-c2-73619d4f": {
      "event_id": "evt-20261223-c2-73619d4f",
      "canonical_title": "LMSysDojo：面向 vLLM/SGLang 服务优化的密封沙盒与瓶颈分析 Agent RL 框架",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "基于 vLLM 与 SGLang 真实合并的性能 PR 构建可复现密封沙盒 LMSysDojo，将瓶颈归因建模与代码修改解耦并仅对分析器做 RL 训练，在 50 路并行分析下取得人类专家 PR 收益的 103.8%。",
      "key_facts": [
        "基于 vLLM/SGLang 历史性能 PR 重建密封沙盒 LMSysDojo-100，在真实 GPU 部署上对比专家补丁计分",
        "10 路并行迭代瓶颈分析达专家收益 73%–83%，50 路在截止日期后划分达 103.8%（Opus 5 基线仅 57%–60%）",
        "冻结代码实现器、单独训练瓶颈分析器做 RL，大幅减少昂贵的端到端部署压测次数"
      ],
      "paper_deep_dive": {
        "pain_point": "LLM 推理服务优化强依赖硬件与负载交互，每次补丁验证都需真实部署压测，导致通用编码 Agent 直接改码仅能拿到人类专家 PR 57%–60% 的优化收益。",
        "core_method": "构建可复现服务优化沙盒 LMSysDojo-100，提出先做可执行瓶颈建模与收益预测再落盘修改的迭代式 Gap Analysis，并对分析器单独开展 RL 训练。",
        "key_metrics": "Claude Code（Opus 5）基线仅获专家收益 57%–60%；迭代瓶颈分析在 10 路并行达 73%–83%，50 路在 post-cutoff 测试集达 103.8%。",
        "open_source": "摘要未提供公开代码仓库链接。"
      },
      "l1_verdict": "推理框架调优 Agent 化的关键范式突破——把昂贵压测闭环改为先归因建模再改码并对分析器做 RL，可直接用于团队内部 vLLM/SGLang 性能回归与自动调优。",
      "tech_tags": [
        "vLLM",
        "SGLang",
        "Inference Optimization",
        "Agent RL"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.31405"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "LMSysDojo：面向 vLLM/SGLang 服务优化的密封沙盒与瓶颈分析 Agent RL 框架",
          "summary": "基于 vLLM 与 SGLang 真实合并的性能 PR 构建可复现密封沙盒 LMSysDojo，将瓶颈归因建模与代码修改解耦并仅对分析器做 RL 训练，在 50 路并行分析下取得人类专家 PR 收益的 103.8%。",
          "urls": [
            "https://arxiv.org/abs/2612.31405"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-b1-48e1eb9a": {
      "event_id": "evt-20261223-b1-48e1eb9a",
      "canonical_title": "Megatron-LM 修复 GB200/GB300 多节点 NVLink 状态传输静默回退 RDMA 缺陷",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "修复 GB200/GB300 NVL72 多节点 NVLink（MNNVL）下 PD 分离状态传输静默退化为 RDMA 的根因，将 KV Cache、DSA 与 Mamba SSM 状态改为 CUDA VMM FABRIC 内存，实现跨节点直走 NVLink 传输。",
      "key_facts": [
        "原 cudaMalloc 仅支持传统 IPC 句柄，跨节点不可打开导致 UCX 静默回退至 RDMA。",
        "改用基于 CUDA VMM FABRIC 句柄的内存并经 IMEX 导入，打通跨节点同域 NVLink 直传。",
        "覆盖 KV Cache、DSA 索引键缓存与 Mamba SSM 状态，已在 GB300 NVL72 集群验证。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "超节点集群极易漏检的隐蔽带宽坑修复，直接消除 NVL72 上 PD 分离与 RL Rollout 状态传输静默退化为 RDMA 的问题，建议 GB200/GB300 集群优先合入。",
      "tech_tags": [
        "Megatron-LM",
        "NVLink",
        "PD分离",
        "NIXL",
        "KV Cache"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10325"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "Megatron-LM 修复 GB200/GB300 多节点 NVLink 状态传输静默回退 RDMA 缺陷",
          "summary": "修复 GB200/GB300 NVL72 多节点 NVLink（MNNVL）下 PD 分离状态传输静默退化为 RDMA 的根因，将 KV Cache、DSA 与 Mamba SSM 状态改为 CUDA VMM FABRIC 内存，实现跨节点直走 NVLink 传输。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10325"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-b1-24e4793f": {
      "event_id": "evt-20261223-b1-24e4793f",
      "canonical_title": "TorchTitan v0.5.0 发布：对齐 PyTorch 2.16 与 CUDA 13.2，新增 DeepSeek V4 / Kimi K3.1 Pro 等分布式配方",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 9.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "TorchTitan 发布 v0.5.0 正式版，全面对齐 PyTorch 2.16 与 CUDA 13.2，新增 DeepSeek V4、Kimi K3.1 Pro、Qwen3.8-Flash-Next 及 Muse Spark 分布式训练配方，并引入异步激活卸载与优化器状态 CPU 固定内存卸载。",
      "key_facts": [
        "对齐 PyTorch 2.16（CUDA 13.2）与 TorchAO nightly MXFP8/NVFP4 低精度路径。",
        "新增 DeepSeek V4（PP + DistMuon）与 Kimi K3.1 Pro（Gated DSA / MXFP8）分布式配方。",
        "支持 Qwen3.8-Flash-Next 125B-A6B 与 Muse Spark 64 卡 HybridEP 配方，并引入异步激活与优化器状态 CPU 固定内存卸载。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "PyTorch 原生大规模训练栈的里程碑正式版，完整覆盖主流稀疏注意力/MoE 新架构与 DistMuon、HybridEP、MXFP8/NVFP4 前沿策略，升级时需同步对齐 PyTorch 2.16 与 CUDA 13.2 环境。",
      "tech_tags": [
        "TorchTitan",
        "Distributed Training",
        "DeepSeek V4",
        "MXFP8",
        "NVFP4",
        "EP"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/releases/tag/v0.5.0"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "TorchTitan v0.5.0 发布：对齐 PyTorch 2.16 与 CUDA 13.2，新增 DeepSeek V4 / Kimi K3.1 Pro 等分布式配方",
          "summary": "TorchTitan 发布 v0.5.0 正式版，全面对齐 PyTorch 2.16 与 CUDA 13.2，新增 DeepSeek V4、Kimi K3.1 Pro、Qwen3.8-Flash-Next 及 Muse Spark 分布式训练配方，并引入异步激活卸载与优化器状态 CPU 固定内存卸载。",
          "urls": [
            "https://github.com/pytorch/torchtitan/releases/tag/v0.5.0"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261223-a1-45c2e1e3": {
      "event_id": "evt-20261223-a1-45c2e1e3",
      "canonical_title": "SGLang 发布 v1.0.0 与 v1.0.1：Rust 路由重构、GB300 PD 分离吞吐增 59% 及多项 Breaking Change",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 9.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-23",
      "last_active_date": "2026-12-23",
      "summary": "SGLang 发布 1.0 里程碑系列，启用 sgl-router 0.1 与实验性 Rust 前端并收紧配置校验与管理鉴权；GB300 PD 分离吞吐最高提升 59%、长前缀 TTFT 降低 49%，并完成 Qwen4 与 Mistral-Large-4 Day-0 适配。",
      "key_facts": [
        "Breaking Changes：移除 0.5 废弃参数，未支持配置改为启动报错或返回 4xx，管理接口强制鉴权，升级必须核对启动命令与鉴权配置。",
        "性能与硬件：8x H200 多轮 Agent 吞吐达 1.8–2.2x；适配 PyTorch 2.15 / CUDA 13.4、寒武纪 MLU 及单卡 16GB Paged Experts。",
        "特性扩展：支持免训练中间层循环推理（AIME 2025 提升 7.6 分）；Kimi-K3.1 Prefill 提速 12% 或 KV Cache 容量扩大 9%。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "年度大版本兼性能与生产规范化双重跃升，线上迁移前须优先排查废弃 CLI 参数、4xx 严格校验及管理接口鉴权改造。",
      "tech_tags": [
        "SGLang",
        "PD分离",
        "Rust前端",
        "BreakingChange",
        "GB300",
        "Day-0"
      ],
      "source_urls": [
        "https://github.com/sgl-project/sglang/releases/tag/v1.0.0",
        "https://github.com/sgl-project/sglang/releases/tag/v1.0.1"
      ],
      "timeline": [
        {
          "date": "2026-12-23",
          "badge": "NEW",
          "headline": "SGLang 发布 v1.0.0 与 v1.0.1：Rust 路由重构、GB300 PD 分离吞吐增 59% 及多项 Breaking Change",
          "summary": "SGLang 发布 1.0 里程碑系列，启用 sgl-router 0.1 与实验性 Rust 前端并收紧配置校验与管理鉴权；GB300 PD 分离吞吐最高提升 59%、长前缀 TTFT 降低 49%，并完成 Qwen4 与 Mistral-Large-4 Day-0 适配。",
          "urls": [
            "https://github.com/sgl-project/sglang/releases/tag/v1.0.0",
            "https://github.com/sgl-project/sglang/releases/tag/v1.0.1"
          ]
        }
      ],
      "created_at": "2026-12-23T02:50:11.170514+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261222-b2-0b763d91": {
      "event_id": "evt-20261222-b2-0b763d91",
      "canonical_title": "AMD 开源 KernelForge：MI355X 上长周期自动生成算子，GLM 5.2 算子平均超 AITER 1.50×",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-22",
      "summary": "AMD 基于 MIT 协议开源长周期 GPU 算子优化 Agent KernelForge（位于 AMD-AGI/Hyperloom）。针对 MI355X 上 GLM 5.2 的 21 个核心算子开展 48 小时 FlyDSL 优化，238/273 种形状超越生产库 AITER。",
      "key_facts": [
        "覆盖 17 个 BF16 GEMM 与 4 个 MXFP4 融合 MoE（BS 1..4096），21 个算子均值全面超越 AITER，整体均速 1.50×、最高 2.54×。",
        "通过框架级测量面保护（30 dB SNR 门限与哈希校验）、4 层磁盘上下文及 EXPLOIT/DIVERSIFY 切换抑制长程退化。",
        "已知边界：BS≥1024 时接近持平（BS=4096 几何均值 1.01×），特定 MoE 形状（e257_i128）在 BS≥32 时慢于 AITER（0.75×–0.92×）。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "少见敢于对标生产库 AITER 并诚实披露边界的开源算子 Agent，中小 Batch 收益显著，大 Batch 与特定 MoE 形状仍建议回退 AITER。",
      "tech_tags": [
        "ROCm 7.2",
        "MI355X",
        "KernelForge",
        "FlyDSL",
        "AITER",
        "MXFP4 MoE"
      ],
      "source_urls": [
        "https://rocm.blogs.amd.com/software-tools-optimization/kernelforge/README.html"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "NEW",
          "headline": "AMD 开源 KernelForge：MI355X 上长周期自动生成算子，GLM 5.2 算子平均超 AITER 1.50×",
          "summary": "AMD 基于 MIT 协议开源长周期 GPU 算子优化 Agent KernelForge（位于 AMD-AGI/Hyperloom）。针对 MI355X 上 GLM 5.2 的 21 个核心算子开展 48 小时 FlyDSL 优化，238/273 种形状超越生产库 AITER。",
          "urls": [
            "https://rocm.blogs.amd.com/software-tools-optimization/kernelforge/README.html"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261222-b2-1bf9f539": {
      "event_id": "evt-20261222-b2-1bf9f539",
      "canonical_title": "AMD 发布 Hyperloom Multi-Branch：并行自主搜索使 MI355X 上 SGLang 吞吐提升 64.5%",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-22",
      "summary": "AMD 推出并行推理优化框架 Hyperloom Multi-Branch，在 ROCm 7.2 与 8×MI355X 上通过多分支搜索与冻结裁判队列防止作弊，12 小时内将 SGLang 运行 Qwen3-14B-FP8 的冷启动吞吐提升 64.5%。",
      "key_facts": [
        "SGLang Qwen3-14B-FP8（TP=1，并发 64，1024/1024）吞吐从 4,558 增至 7,496.94 tok/s/GPU（+64.5%），并通过 GSM8K 校验。",
        "12 小时消耗 45.5 GPU-h（LLM 成本 <$100），测试 178 项改动并从 6 个分支合入 8 个提交。",
        "核心增益含 AITER GEMM 调优（+15.93%/+6.86%）、FP8 KV Cache（+12.73%）、Triton QK-norm/RoPE 融合（+6.73%）。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "ROCm 侧难得可复现的端到端吞吐跃升样本，冻结裁判防作弊机制与算子增益拆解对自建自动调优闭环具直接借鉴价值。",
      "tech_tags": [
        "ROCm 7.2",
        "MI355X",
        "SGLang",
        "AITER",
        "FP8 KV Cache",
        "Triton"
      ],
      "source_urls": [
        "https://rocm.blogs.amd.com/software-tools-optimization/hyperloom-multibranch/README.html"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "NEW",
          "headline": "AMD 发布 Hyperloom Multi-Branch：并行自主搜索使 MI355X 上 SGLang 吞吐提升 64.5%",
          "summary": "AMD 推出并行推理优化框架 Hyperloom Multi-Branch，在 ROCm 7.2 与 8×MI355X 上通过多分支搜索与冻结裁判队列防止作弊，12 小时内将 SGLang 运行 Qwen3-14B-FP8 的冷启动吞吐提升 64.5%。",
          "urls": [
            "https://rocm.blogs.amd.com/software-tools-optimization/hyperloom-multibranch/README.html"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261222-c1-1a8f60e2": {
      "event_id": "evt-20261222-c1-1a8f60e2",
      "canonical_title": "Prime Intellect 开源 INTELLECT-4：284B/13B 递归语言模型与全套异步 RL 栈",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.1,
      "status": "ACTIVE",
      "latest_badge": "PICK",
      "source_tier": "T2",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-22",
      "summary": "Prime Intellect 基于 DeepSeek-V4-Flash-Base（284B/13B MoE，1M 上下文）MIT 开源递归语言模型（RLM）INTELLECT-4 及全套后训练栈，单次训练产出 3 档推理强度并支持 Day-0 vLLM。",
      "key_facts": [
        "456 张 B200 异步 RL 运行 9.5 天（>500 万 rollout），采用 PD 分离、NIXL 传输 KV Cache 及 FSDP2/EP/CP。",
        "与 Prime Agent 协同设计（持久 Python 内核、代码调工具、子 Agent 委派与上下文自压缩），峰值并发超 6 万 microVM。",
        "Terminal-Bench 2.1 达 81.0；剥离自有 harness 后，同权重评测子集由 71.6% 降至 63.0%（-8.6 pp）。"
      ],
      "paper_deep_dive": {
        "pain_point": "长程代码与自动化 Agent 任务受限于上下文膨胀与工具协同开销，现有开源模型普遍缺乏与沙盒运行时、上下文自压缩协同训练的原生模型及大规模异步 RL 工程栈。",
        "core_method": "基于 DeepSeek-V4-Flash-Base，以 5.2M SFT 序列与约 21.4K RL 任务联合训练原生 RLM 与 Prime Agent（持久 Python 内核、代码内工具调用、子 Agent 委派与上下文自压缩），底层通过会话粘性 PD 分离、NIXL 传 KV 及 FSDP2/EP/CP 支撑长达 48h 的超长异步 rollout。",
        "key_metrics": "DeepSWE 1.1 58.0、Terminal-Bench 2.1 81.0、PI-AutomationBench 89.5、HLE-Diamond 68.3；low effort 以少 33% Token 击败初始 max；脱离自有 harness 后评测子集由 71.6% 降至 63.0%。",
        "open_source": "MIT 协议开源 Hugging Face 权重与全套栈 prime-rl、verifiers、Prime Agent，附完整技术报告及 Day-0 vLLM 支持。"
      },
      "l1_verdict": "本批次工程复用度最高的一手材料：公开了 456×B200 规模下 PD 分离、NIXL 传 KV 与 FSDP2/EP/CP 异步 RL 栈及 harness 耦合量化数据，做长程 Agent 后训练必读，但独立迁移权重时需计入 8.6 pp 的 harness 落差。",
      "tech_tags": [
        "Prime Intellect",
        "RLM",
        "MoE",
        "Async RL",
        "PD 分离",
        "FSDP2",
        "vLLM"
      ],
      "source_urls": [
        "https://www.primeintellect.ai/blog/intellect-4",
        "https://www.primeintellect.ai/papers/intellect-4.pdf",
        "https://arxiv.org/abs/2612.35428"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "PICK",
          "headline": "Prime Intellect 开源 INTELLECT-4：284B/13B 递归语言模型与全套异步 RL 栈",
          "summary": "Prime Intellect 基于 DeepSeek-V4-Flash-Base（284B/13B MoE，1M 上下文）MIT 开源递归语言模型（RLM）INTELLECT-4 及全套后训练栈，单次训练产出 3 档推理强度并支持 Day-0 vLLM。",
          "urls": [
            "https://www.primeintellect.ai/blog/intellect-4",
            "https://www.primeintellect.ai/papers/intellect-4.pdf"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261222-c1-6a1d8a7b": {
      "event_id": "evt-20261222-c1-6a1d8a7b",
      "canonical_title": "Meta 开源 Muse Glimmer 1.5（29.6B 本地 Agent），vLLM Day-0 跨平台实测最高 838.9 tok/s",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.2,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-22",
      "summary": "Meta 以 Apache 2.0 开源 29.6B Dense 多模态模型 Muse Glimmer 1.5（1M 上下文，NVFP4 含 1M 4-bit KV Cache 仅约 21.8 GiB），vLLM 同步提供 Day-0 容器与跨平台实测，通过自适应 DFlash2 投机解码与免 torch.compile 的 Graph 回放最高提速 29%。",
      "key_facts": [
        "Meta 发布 BF16、INT4（~22.1 GiB，-2.0%）及 NVFP4（~21.8 GiB，-1.3%）权重，均含 1M 4-bit KV Cache 与 4 档推理强度，xhigh 档 DeepSWE v1.1 达 74.1、OSWorld v2.1 达 32.1。",
        "配套 DFlash-2 drafter 与 muse-inference 运行器，首发支持 vLLM、SGLang、llama.cpp 与 ExecuTorch。",
        "vLLM 自适应 DFlash2 按 BS 1-7/8-31/32-128 分别草拟 15/7/3 token，GB300 单用户中位步进 4.7 token。",
        "免 torch.compile 直接回放 CUDA/HIP Graph，MI355X worker 启动耗时由 96s 降至 39s。",
        "vLLM NVFP4（17.4GB+1.9GB）实测：GB200/GB300 单用户达 838.9/804.3 tok/s，RTX 5090 达 413.5 tok/s。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "单卡与端侧 Agent 部署标杆：29.6B Dense 连同 1M 4-bit KV Cache 在 NVFP4 下仅占 ~21.8 GiB，且 vLLM 已验证 GB200/GB300/MI355X/RTX 5090 全栈吞吐，动态调节草拟步数与去 torch.compile 冷启动方案极具生产复用价值。",
      "tech_tags": [
        "Meta AI",
        "Muse Glimmer 1.5",
        "vLLM",
        "NVFP4",
        "Speculative Decoding",
        "CUDA Graph",
        "ROCm",
        "KV Cache"
      ],
      "source_urls": [
        "https://research.meta.ai/blog/muse-glimmer-1-5",
        "https://vllm.ai/blog/2026-12-21-muse-glimmer-1-5"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "NEW",
          "headline": "Meta 开源 Muse Glimmer 1.5（29.6B 本地 Agent），vLLM Day-0 跨平台实测最高 838.9 tok/s",
          "summary": "Meta 以 Apache 2.0 开源 29.6B Dense 多模态模型 Muse Glimmer 1.5（1M 上下文，NVFP4 含 1M 4-bit KV Cache 仅约 21.8 GiB），vLLM 同步提供 Day-0 容器与跨平台实测，通过自适应 DFlash2 投机解码与免 torch.compile 的 Graph 回放最高提速 29%。",
          "urls": [
            "https://research.meta.ai/blog/muse-glimmer-1-5",
            "https://vllm.ai/blog/2026-12-21-muse-glimmer-1-5"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-23T02:50:11.170514+00:00"
    },
    "evt-20261222-c1-d9f241f4": {
      "event_id": "evt-20261222-c1-d9f241f4",
      "canonical_title": "NVIDIA 开源 Cascade-3-30B-A3B：30B/3B 混合 Mamba-MoE 代码 Agent 模型",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-22",
      "summary": "NVIDIA Nemotron Labs 开源 31.6B 总参/3B 激活的混合 Mamba-MoE 代码 Agent 模型 Cascade-3，支持 1M 上下文，经近百万 Agent 环境 Cascade RL 与蒸馏后在 SWE 及终端基准表现突出。",
      "key_facts": [
        "52 层 NemotronH 混合架构（23 Mamba + 23 MoE + 6 Attention），128 路由专家 top-6 + 1 共享，32 Q / 2 KV 头。",
        "自测 SWE Verified 75.7、SWE Pro V2 95.3、Terminal Bench 2.1 85.3、LiveCodeBench v6 84.2。",
        "以 OpenMDW-1.1 协议开源至 Hugging Face，提供 vLLM 与 SGLang 快速接入指南，技术报告待发。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "3B 激活混合 Mamba-MoE 加 2 KV 头极简设计与 1M 上下文极具长序列代码 Agent 部署性价比，但当前成绩均为自测且技术报告待发，上线前须用内部 SWE 负载复测。",
      "tech_tags": [
        "NVIDIA",
        "Mamba-MoE",
        "NemotronH",
        "Coding Agent",
        "Cascade RL",
        "vLLM",
        "SGLang"
      ],
      "source_urls": [
        "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/",
        "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "PICK",
          "headline": "NVIDIA 开源 Cascade-3-30B-A3B：30B/3B 混合 Mamba-MoE 代码 Agent 模型",
          "summary": "NVIDIA Nemotron Labs 开源 31.6B 总参/3B 激活的混合 Mamba-MoE 代码 Agent 模型 Cascade-3，支持 1M 上下文，经近百万 Agent 环境 Cascade RL 与蒸馏后在 SWE 及终端基准表现突出。",
          "urls": [
            "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/",
            "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-22T02:20:05.436525+00:00"
    },
    "evt-20261222-b2-77f749df": {
      "event_id": "evt-20261222-b2-77f749df",
      "canonical_title": "vLLM-Ascend 合入 Mistral Large 4 适配，落地 Ascend 950 (A5) 全栈推理特性",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-22",
      "summary": "vLLM-Ascend 合入 Mistral Large 4 在 Ascend 950 (A5) 上的完整适配，打通稀疏 MLA、DSA 索引、跨层 KV 共享、PD 分离及 MXFP8/MXFP4 量化，在多组基准上实现原生 FP8 精度无损对齐。",
      "key_facts": [
        "支持 TP/DP/EP、PD 分离、DSpark 投机解码及 FULL_DECODE_ONLY 图模式（<=128 token 启用 MLA key RoPE 融合）。",
        "支持 Native FP8 与 ModelSlim MXFP8/MXFP4 量化、FP8 Indexer KV Cache 及零冗余 EPLB。",
        "A5 实测精度对齐：Native FP8 与 W8A8C8 在 GPQA Diamond 均达 88.57%、AIME 2026 均 30/30，MLA RoPE 51/51 用例全过。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "昇腾 A5 面向新一代稀疏 MLA/MoE 旗舰模型的 Day-0 全栈闭环验证，精度对齐完备，投产前仍需补做端到端吞吐与长序列延迟实测。",
      "tech_tags": [
        "vLLM-Ascend",
        "Ascend 950",
        "Mistral Large 4",
        "MLA",
        "MXFP8/MXFP4",
        "PD 分离"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/21014"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "NEW",
          "headline": "vLLM-Ascend 合入 Mistral Large 4 适配，落地 Ascend 950 (A5) 全栈推理特性",
          "summary": "vLLM-Ascend 合入 Mistral Large 4 在 Ascend 950 (A5) 上的完整适配，打通稀疏 MLA、DSA 索引、跨层 KV 共享、PD 分离及 MXFP8/MXFP4 量化，在多组基准上实现原生 FP8 精度无损对齐。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/21014"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-22T02:20:05.436525+00:00"
    },
    "evt-20261222-a2-63290322": {
      "event_id": "evt-20261222-a2-63290322",
      "canonical_title": "FlashInfer 为 Rubin（SM107）双 Die 架构启用 NVFP4 MegaMoE 局部性感知 Decode 调度",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-22",
      "summary": "针对 Rubin（SM107）双 Die 跨 Die 带宽减半的硬件特性，FlashInfer 抽离局部性域内存分配与 SM-to-Die 探测公共模块，并为 SM107 NVFP4 MegaMoE 启用可选的 Die 感知 Decode 调度。",
      "key_facts": [
        "Rubin GPU 含两个局部性域（locality domain），本地 Die 访存带宽约为跨 Die 的 2 倍，默认交错分配会劣化带宽。",
        "将原实验模块中的分片分配与 SM-to-Die 探测能力迁至公共局部性域模块以供跨算子复用。",
        "在不改动内置 CuTe-DSL（4.8/4.9 尚缺局部性域 ID 原语）内核的前提下实现权重按 Die 放置。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "主流算子库首次公开落地 Rubin 双 Die 编程模型与 2 倍跨 Die 带宽差应对方案，是面向下一代硬件做 MoE 局部性优化的关键信号。",
      "tech_tags": [
        "FlashInfer",
        "Rubin",
        "SM107",
        "NVFP4",
        "MoE",
        "CuTe-DSL"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10703"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "NEW",
          "headline": "FlashInfer 为 Rubin（SM107）双 Die 架构启用 NVFP4 MegaMoE 局部性感知 Decode 调度",
          "summary": "针对 Rubin（SM107）双 Die 跨 Die 带宽减半的硬件特性，FlashInfer 抽离局部性域内存分配与 SM-to-Die 探测公共模块，并为 SM107 NVFP4 MegaMoE 启用可选的 Die 感知 Decode 调度。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10703"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-22T02:20:05.436525+00:00"
    },
    "evt-20261222-c1-f9f8cff4": {
      "event_id": "evt-20261222-c1-f9f8cff4",
      "canonical_title": "OpenAI 发布 GPT-6.2 Cyber 并扩大 Daybreak 攻防模型权限",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-22",
      "last_active_date": "2026-12-22",
      "summary": "OpenAI 发布安全专用模型 GPT-6.2 Cyber（支持 Daybreak Red 与 Bedrock），并放宽 GPT-6.3 Astra 等模型在红蓝队场景的拒答限制，强化无源码二进制漏洞挖掘与直接打补丁能力。",
      "key_facts": [
        "ExploitBench Plus（Chrome 任意代码执行）达 82.7%，高于 Gemini Titanium（63.5%），输出 Token 少 5x+。",
        "Hardened ExploitGym（启用 ASLR 与栈金丝雀）仅降 2.9 pp 至 75.4%，RemoteExploitBench 达 100%。",
        "支持构建自定义仿真器、串联 6 个内核/用户态漏洞及无源码二进制直接打补丁，并新增密码学 Daybreak 护栏。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "安全攻防专用模型实现代际跃升，抗 ASLR/栈保护与无源码二进制修补能力突出且输出 Token 节省 5x+，安全红蓝队与自动化漏洞验证团队应重点评估 Daybreak 准入与密码学护栏约束。",
      "tech_tags": [
        "OpenAI",
        "GPT-6.2 Cyber",
        "Cybersecurity",
        "Exploit",
        "Daybreak"
      ],
      "source_urls": [
        "https://openai.com/index/introducing-gpt-6-2-cyber/"
      ],
      "timeline": [
        {
          "date": "2026-12-22",
          "badge": "NEW",
          "headline": "OpenAI 发布 GPT-6.2 Cyber 并扩大 Daybreak 攻防模型权限",
          "summary": "OpenAI 发布安全专用模型 GPT-6.2 Cyber（支持 Daybreak Red 与 Bedrock），并放宽 GPT-6.3 Astra 等模型在红蓝队场景的拒答限制，强化无源码二进制漏洞挖掘与直接打补丁能力。",
          "urls": [
            "https://openai.com/index/introducing-gpt-6-2-cyber/"
          ]
        }
      ],
      "created_at": "2026-12-22T02:20:05.436525+00:00",
      "updated_at": "2026-12-22T02:20:05.436525+00:00"
    },
    "evt-20261221-a2-9a3a5967": {
      "event_id": "evt-20261221-a2-9a3a5967",
      "canonical_title": "FlashInfer 将 GDN Prefill CuTe-DSL 算子预编译进 jit-cache，跨架构冷启动最高加速 161 倍",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-22",
      "summary": "FlashInfer 将 GDN Prefill CuTe-DSL 算子预编译进 jit-cache（覆盖 SM90/SM100/SM120），并将 SM 数改为启动参数消除 SKU 绑定，使 vLLM 加载 Qwen3-Next/3.5 彻底消除冷启动 JIT 编译耗时。",
      "key_facts": [
        "B200（SM100）冷启动由 11 次编译 24.0s 降至 0 次 1.2s；H200（SM90）由 37.0s 降至 0.6s。",
        "RTX PRO 6000 Blackwell Server（SM120）由 12 次编译 64.4s 降至 0 次 0.4s。",
        "Blackwell Chunked Prefill 算子改为运行期传入 SM 数，并覆盖 FP32/BF16 状态池全变体。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直接打通线性注意力混合模型弹性扩缩容的最大冷启动堵点，SM 参数化 + AOT 预编译模式收益立竿见影。",
      "tech_tags": [
        "FlashInfer",
        "CuTe-DSL",
        "Hopper",
        "线性注意力",
        "投机解码",
        "SGLang",
        "GDN",
        "AOT",
        "Blackwell",
        "vLLM"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/11022",
        "https://github.com/flashinfer-ai/flashinfer/pull/11084"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "FlashInfer 预编译打包 SM90 fp32 GDN MTP Verify CuTe-DSL 内核，消除 Hopper 约 10s 冷启动",
          "summary": "FlashInfer 在 jit-cache 中预置 101 个 SM90a CuTe-DSL 内核，覆盖 Qwen3-Next 与 Qwen3.5 在 H100/H200 上的 fp32 状态 GDN 投机解码校验，消除首次请求 9.5–11.6s 编译卡顿。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/11022"
          ]
        },
        {
          "date": "2026-12-22",
          "badge": "UPDATE",
          "headline": "FlashInfer 将 GDN Prefill CuTe-DSL 算子预编译进 jit-cache，跨架构冷启动最高加速 161 倍",
          "summary": "继 SM90 MTP Verify 之后，将 jit-cache 预编译扩展至 SM90/SM100/SM120 的 GDN Prefill 算子，冷启动最高加速 161×",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/11084"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-22T02:20:05.436525+00:00"
    },
    "evt-20261211-a3-269b1338": {
      "event_id": "evt-20261211-a3-269b1338",
      "canonical_title": "Claude Code v2.1.354 默认切换至 Opus 5.6 与 Sonnet 5.6 并伴随多项 Breaking Change",
      "primary_l1": "L1-A",
      "primary_l2": "A3",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-22",
      "summary": "Claude Code v2.1.354 将默认模型全面切换至 Claude Opus 5.6 与 Sonnet 5.6（均支持 1M Context），同步调整推理 Effort 默认档位、数据留存策略与多云端点能力，包含多项影响企业配置的 Breaking Change。",
      "key_facts": [
        "默认切换至 Opus 5.6（$4/$20 per Mtok）与 Sonnet 5.6（$2/$10 per Mtok），均标配 1M Context。",
        "原 5.5 账号偏好自动迁移至 5.6；Effort 默认重置为 medium，原 5.5 的 effort 与 autocompact 窗口配置需重设。",
        "默认 Opus 现要求数据留存（组织已确认 ZDR 除外）；Vertex 新增 Opus 5.6 fast mode，Bedrock Mantle 暂未支持。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "头部 Coding Agent 的里程碑升级，工程团队升版前须优先排查 ZDR 合规、Effort/autocompact 重置与 Bedrock 端点 fast mode 缺口。",
      "tech_tags": [
        "Claude Code",
        "Coding Agent",
        "MCP",
        "OpenTelemetry",
        "Enterprise Auth",
        "Sandbox",
        "MCP Tasks",
        "MCP Skills",
        "Hook",
        "Bedrock",
        "Opus 5.6",
        "Sonnet 5.6",
        "Breaking Change"
      ],
      "source_urls": [
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.345",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.341",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.340",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.346",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.347",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.348",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.349",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.352",
        "https://github.com/anthropics/claude-code/releases/tag/v2.1.354"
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
        },
        {
          "date": "2026-12-12",
          "badge": "UPDATE",
          "headline": "Claude Code v2.1.346：增强 OpenTelemetry 追踪与沙箱控制，修复后台会话误删共享 Worktree 缺陷",
          "summary": "继昨日 v2.1.340–v2.1.345 后跟进至 v2.1.346：修复后台会话误删共享 Worktree 未提交代码的高危缺陷，并扩展 OTel 错误/工具字段与 macOS 沙箱策略。",
          "urls": [
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.346"
          ]
        },
        {
          "date": "2026-12-15",
          "badge": "UPDATE",
          "headline": "Claude Code v2.1.347：MCP Tasks 覆盖子 Agent 与云平台，强化企业 OIDC 与破坏性命令防护",
          "summary": "由 v2.1.346 迭代至 v2.1.347：长耗时 MCP Tasks 贯通子 Agent 及三大云平台，新增 OIDC 企业免脚本登录与高危 rm 路径防护。",
          "urls": [
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.347"
          ]
        },
        {
          "date": "2026-12-16",
          "badge": "UPDATE",
          "headline": "Claude Code v2.1.348 发布：修复 HTTP MCP 断连丢工具与代理 403 回归，增强 Hook 多模态输入",
          "summary": "紧急升级至 v2.1.348：修复昨日 v2.1.347 引发的 HTTP MCP 断连丢工具与云代理全量 403 回归，新增 Hook 多模态附件路径与无头模式配置容灾。",
          "urls": [
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.348"
          ]
        },
        {
          "date": "2026-12-17",
          "badge": "UPDATE",
          "headline": "Claude Code v2.1.349：新增 MCP Server 事件订阅与工具鉴权提示",
          "summary": "迭代至 v2.1.349，开放 MCP Server 事件订阅 Beta 与工具按需鉴权提示，并修复沙盒路径展开为根目录等回归缺陷。",
          "urls": [
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.349"
          ]
        },
        {
          "date": "2026-12-18",
          "badge": "UPDATE",
          "headline": "Claude Code v2.1.352：新增 MCP 参数级鉴权、堆叠分支审查与插件企业重定向",
          "summary": "升级至 v2.1.352，新增 MCP 单参数级权限规则、插件企业仓库重定向与堆叠分支审查。",
          "urls": [
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.352"
          ]
        },
        {
          "date": "2026-12-22",
          "badge": "UPDATE",
          "headline": "Claude Code v2.1.354 默认切换至 Opus 5.6 与 Sonnet 5.6 并伴随多项 Breaking Change",
          "summary": "由 v2.1.352 升至 v2.1.354：默认切至 Opus/Sonnet 5.6（1M），重置 Effort/autocompact 并变更默认数据留存策略",
          "urls": [
            "https://github.com/anthropics/claude-code/releases/tag/v2.1.354"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-22T02:20:05.436525+00:00"
    },
    "evt-20261211-a1-b398ccbe": {
      "event_id": "evt-20261211-a1-b398ccbe",
      "canonical_title": "TensorRT-LLM 发布 v1.4.0rc8：新增旗舰模型支持并披露 KV Cache V2 崩溃隐患",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-11",
      "last_active_date": "2026-12-22",
      "summary": "TensorRT-LLM 发布 v1.4.0rc8，在 GB300 与 Rubin 架构新增 Kimi K3.1 Pro、Qwen4-35B-A3B 及 Nemotron Shortcut 支持，同时披露 KV Cache Manager V2 在特定场景下存在服务崩溃与 OOM 风险。",
      "key_facts": [
        "高危已知问题：开启 Chunked Prefill 时若请求超出 KV Cache 容量，默认 KV Cache V2 可能崩溃并中断全部服务。",
        "已知限制：NGC 镜像未内置 Mooncake KV 传输后端；GLM-5.3-Flash NVFP4 纯 TP4 加载权重或超 20 分钟。",
        "新增支持：GB300 支持 Kimi K3.1 Pro NVFP4（TEP/DEP）与 Qwen4-35B-A3B 默认走 Modeling V2，Rubin 支持 Nemotron Shortcut。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "线上严禁在未做容量护栏时直接带 Chunked Prefill 启用默认 KV Cache V2，但新模型与 Rubin 适配清单值得提前验证。",
      "tech_tags": [
        "TensorRT-LLM",
        "Release",
        "NVFP4",
        "PD Disaggregation",
        "KV Cache",
        "Known Issues",
        "Chunked Prefill",
        "GB300"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc6",
        "https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc7",
        "https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc8"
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
        },
        {
          "date": "2026-12-16",
          "badge": "UPDATE",
          "headline": "TensorRT-LLM v1.4.0rc7 发布：披露 KV Cache V2 崩溃与多款新模型部署高危缺陷",
          "summary": "迭代至 v1.4.0rc7：Chunked Prefill 下 KV Cache V2 超容崩溃仍未修复，新增披露 GB200 启动显著变慢、80GB 卡大词表 OOM 及 Kimi K3 投机解码掉精度等生产阻断缺陷。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc7"
          ]
        },
        {
          "date": "2026-12-22",
          "badge": "UPDATE",
          "headline": "TensorRT-LLM 发布 v1.4.0rc8：新增旗舰模型支持并披露 KV Cache V2 崩溃隐患",
          "summary": "由 v1.4.0rc7 升至 rc8：新增 GB300/Rubin 多款新模型适配，KV Cache V2 崩溃风险仍未解除且 NGC 缺 Mooncake",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc8"
          ]
        }
      ],
      "created_at": "2026-12-11T09:03:45.482290+00:00",
      "updated_at": "2026-12-22T02:20:05.436525+00:00"
    },
    "evt-20261221-b2-7f9b19eb": {
      "event_id": "evt-20261221-b2-7f9b19eb",
      "canonical_title": "vllm-ascend 在昇腾 950 实现 HiSparse 稀疏 Decode 预取与注意力计算重叠",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "vllm-ascend 基于昇腾 950（A5）打包 C8 算子实现 Host KV 回填与稀疏注意力计算重叠，消除原有独立 Gather 同步等待，降低 HiSparse Decode 阶段 Host 访存阻塞。",
      "key_facts": [
        "主节点单次解析生成物理索引与回填计划，融合算子直读设备 HBM 命中项与映射 Host 缺失项并回写 Hot 缓存。",
        "从节点共享预取流异步排队执行 Gather，各节点等待各自完成事件后直接以全命中计划执行 C8 注意力。",
        "符合条件的 HiSparse 批次自动生效无需新配置；要求昇腾 950 启用打包 C8、PCP=1，并在图预热时避免流别名冲突。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "通过主从异步流编排与融合访存算子消除长上下文稀疏 KV 换入气泡，无配置门槛；昇腾 950（A5）部署需满足打包 C8 与 PCP=1 条件，并补充量化 TPOT 收益评估。",
      "tech_tags": [
        "vllm-ascend",
        "Ascend 950",
        "HiSparse",
        "KV Cache",
        "Decode"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/23973"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "vllm-ascend 在昇腾 950 实现 HiSparse 稀疏 Decode 预取与注意力计算重叠",
          "summary": "vllm-ascend 基于昇腾 950（A5）打包 C8 算子实现 Host KV 回填与稀疏注意力计算重叠，消除原有独立 Gather 同步等待，降低 HiSparse Decode 阶段 Host 访存阻塞。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/23973"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261221-b2-167e6168": {
      "event_id": "evt-20261221-b2-167e6168",
      "canonical_title": "SGLang 修复 H100 等平台可中断 Prefill CUDA Graph 下的 DeepSeek MHA 状态恢复崩溃",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "SGLang 修复了可中断 Prefill CUDA Graph 在 DeepSeek 系列模型上的注意力状态误判问题，解决 H100 搭配 FA3/FA4 启动即崩溃的故障，并修正 ROCm 与昇腾路径的状态恢复。",
      "key_facts": [
        "修复 H100 启用 FA4 Prefill 与可中断 CUDA Graph 时首轮预热重放触发断言、服务无法启动的崩溃。",
        "根因在于图捕获片段内的状态配置未在重放时正确还原，改为从已记录的 Eager 注意力断点中直接推导 MHA 状态。",
        "同步修正 ROCm（aiter）及昇腾等走 MHA 伴随层或固定 MLA 后端在图重放时的状态恢复错误。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "跨 H100（FA3/FA4）、ROCm 与昇腾的多后端 P0 级稳定性修复，在线上使用 DeepSeek + 可中断 Prefill 图捕获的集群建议尽快合入。",
      "tech_tags": [
        "SGLang",
        "CUDA Graph",
        "FlashAttention",
        "DeepSeek",
        "ROCm",
        "Ascend"
      ],
      "source_urls": [
        "https://github.com/sgl-project/sglang/pull/51186"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "SGLang 修复 H100 等平台可中断 Prefill CUDA Graph 下的 DeepSeek MHA 状态恢复崩溃",
          "summary": "SGLang 修复了可中断 Prefill CUDA Graph 在 DeepSeek 系列模型上的注意力状态误判问题，解决 H100 搭配 FA3/FA4 启动即崩溃的故障，并修正 ROCm 与昇腾路径的状态恢复。",
          "urls": [
            "https://github.com/sgl-project/sglang/pull/51186"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261221-b2-ccad2bac": {
      "event_id": "evt-20261221-b2-ccad2bac",
      "canonical_title": "SGLang 为 Triton 与 Marlin MoE 算子融合 Paged Experts 异步拷贝",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "SGLang 将 Paged Experts 的缺失专家 Host 读取逻辑直接融合进 Triton 与 Marlin MoE 算子，消除了计算前全量拷贝阻塞，实现常驻专家计算与跨互联加载的流水线并行。",
      "key_facts": [
        "原有路径需先完成全部缺失专家 GPU 槽位拷贝再启动 MoE 算子，导致常驻专家计算与各专家加载互相阻塞。",
        "扩展 Triton 与 Marlin MoE 算子，在 Kernel 内部直接发起 Host 端读取，以打满 CPU-GPU 互联带宽。",
        "主要面向 NVLink-C2C 高带宽互联架构（如 GH200、GB200/GB300 及未来 Vera Rubin）。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "将 MoE 专家按需换入推进至 Kernel 内流水线重叠，契合 NVLink-C2C 超级芯片内存层次；PR 未附端到端吞吐数据，落地前需在目标机型实测带宽收益。",
      "tech_tags": [
        "SGLang",
        "MoE",
        "Triton",
        "Marlin",
        "NVLink-C2C"
      ],
      "source_urls": [
        "https://github.com/sgl-project/sglang/pull/51471"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "SGLang 为 Triton 与 Marlin MoE 算子融合 Paged Experts 异步拷贝",
          "summary": "SGLang 将 Paged Experts 的缺失专家 Host 读取逻辑直接融合进 Triton 与 Marlin MoE 算子，消除了计算前全量拷贝阻塞，实现常驻专家计算与跨互联加载的流水线并行。",
          "urls": [
            "https://github.com/sgl-project/sglang/pull/51471"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261221-a2-23286b0f": {
      "event_id": "evt-20261221-a2-23286b0f",
      "canonical_title": "FlashInfer 为 SM8x（Ampere/Ada）解锁 FP4/MXFP8 量化、FP4 MoE 与稠密 GEMM",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "FlashInfer 新增 SM80–SM89 架构的 FP4/MXFP8 量化、FP4 Fused MoE 及 FP4/FP8 稠密 GEMM 支持，通过软件 E2M1/E4M3 解码与 BF16 mma.sync 让非 Blackwell 显卡也能直接运行原生 FP4 权重。",
      "key_facts": [
        "利用软件 E2M1/E4M3 转换与预打包权重，在 SM8x 上通过 16-bit mma.sync 执行 FP4 Fused MoE。",
        "覆盖 NVFP4/MXFP4/MXFP8 量化算子，统一适配 TRT-LLM、CUTLASS 与 CuTe-DSL 多后端。",
        "为 vLLM 线性层提供激活实时 NVFP4 量化钩子，SM89 指定 cuBLAS/cuDNN 时保留原路径。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "打破原生 FP4 模型仅限 Blackwell 运行的硬件门槛，开发测试与存量 Ampere/Ada 集群可低成本验证 NVFP4 链路，不过尚无实测吞吐指标。",
      "tech_tags": [
        "FlashInfer",
        "NVFP4",
        "MXFP8",
        "MoE",
        "SM8x",
        "vLLM"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/9959"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "FlashInfer 为 SM8x（Ampere/Ada）解锁 FP4/MXFP8 量化、FP4 MoE 与稠密 GEMM",
          "summary": "FlashInfer 新增 SM80–SM89 架构的 FP4/MXFP8 量化、FP4 Fused MoE 及 FP4/FP8 稠密 GEMM 支持，通过软件 E2M1/E4M3 解码与 BF16 mma.sync 让非 Blackwell 显卡也能直接运行原生 FP4 权重。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/9959"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261221-b1-e538ff71": {
      "event_id": "evt-20261221-b1-e538ff71",
      "canonical_title": "Megatron-Bridge 新增 DeepSeek-V4.1 (Flash) 模型、HF 转换桥与 GB300 训练配方",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "Megatron-LM 在 Megatron-Bridge 中新增 DeepSeek-V4.1 (Flash) 模型实现、Hugging Face 权重双向转换桥及 GB300 训练配方，所有改动隔离于 Bridge 层，不侵入 Megatron Core。",
      "key_facts": [
        "集成 CSA2 稀疏注意力（滑动窗口 + 压缩 KV，含 Full/Reindex/Reuse 层）、单遍融合 Hyper-Connection 算子与 Engram n-gram 记忆模块。",
        "通过 Bridge 自有混合栈在层间传递坍缩权重、压缩 KV 与索引键等跨层状态，核心算术逻辑可在无 Megatron 环境下独立单测。",
        "内置融合门控与单遍 Hyper-Connection 算子实现，并提供可直接用于 GB300 集群的训练配置配方。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "一线展示 DeepSeek-V4.1 (Flash) 核心架构组合（CSA2 + Hyper-Connection + Engram）及 GB300 官方配方，隔离在 Bridge 层风险低，适合作为新一代稀疏架构预研与迁入基准。",
      "tech_tags": [
        "Megatron-LM",
        "Megatron-Bridge",
        "DeepSeek-V4.1",
        "CSA2",
        "GB300"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10406"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "Megatron-Bridge 新增 DeepSeek-V4.1 (Flash) 模型、HF 转换桥与 GB300 训练配方",
          "summary": "Megatron-LM 在 Megatron-Bridge 中新增 DeepSeek-V4.1 (Flash) 模型实现、Hugging Face 权重双向转换桥及 GB300 训练配方，所有改动隔离于 Bridge 层，不侵入 Megatron Core。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10406"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261221-a3-8228e24e": {
      "event_id": "evt-20261221-a3-8228e24e",
      "canonical_title": "MCP Python SDK v2.4.0 发布：内置 OAuth 客户端，新增 Agent Skills 与协议扩展点",
      "primary_l1": "L1-A",
      "primary_l2": "A3",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "MCP 官方 Python SDK 发布 v2.4.0，内置完整 OAuth 客户端栈，实验性引入 Agent Skills（SEP-2640）与自定义协议扩展接口（SEP-3371），同时新增 Python 3.15 支持并移除 Python 3.10。",
      "key_facts": [
        "内置 OAuth 客户端覆盖浏览器授权、多租户应用、Client Credentials 与 Token 自动刷新，废弃旧版 OAuthClientProvider。",
        "实验性支持 SEP-2640 Agent Skills（消费端校验文件大小与 SHA-256 摘要）与 SEP-3371 扩展点及客户端中间件。",
        "Breaking Change：移除 Python 3.10 支持并适配 Python 3.15；Windows/macOS 需搭配 truststore>=0.10.5。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "MCP 正式从工具连接协议迈向标准化鉴权与可校验 Skills 分发底座，叠加 Claude Code 同日 GA，建议企业 Agent 平台尽快规划 OAuth 迁移与 Python 运行时升级。",
      "tech_tags": [
        "MCP",
        "Python SDK",
        "OAuth",
        "Agent Skills",
        "SEP-2640",
        "Breaking Change"
      ],
      "source_urls": [
        "https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "MCP Python SDK v2.4.0 发布：内置 OAuth 客户端，新增 Agent Skills 与协议扩展点",
          "summary": "MCP 官方 Python SDK 发布 v2.4.0，内置完整 OAuth 客户端栈，实验性引入 Agent Skills（SEP-2640）与自定义协议扩展接口（SEP-3371），同时新增 Python 3.15 支持并移除 Python 3.10。",
          "urls": [
            "https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261221-a2-e3338d8e": {
      "event_id": "evt-20261221-a2-e3338d8e",
      "canonical_title": "MLX v0.33.0 发布：JIT 算子融合与重计算、Metal Int8 NAX 量化矩阵乘及 CUDA Grouped MM",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "MLX 发布 v0.33.0，增强训练 JIT 算子融合与自动激活重计算，新增 Metal Int8 NAX 量化矩阵乘路径与 CUDA Grouped MM 支持，并停止提供多项旧平台预编译二进制包。",
      "key_facts": [
        "JIT 编译器强化训练算子融合，可通过 MLX_COMPILE_RECOMPUTE=1 开启自动激活重计算以压缩训练显存。",
        "Metal 后端新增 Int8 NAX 路径优化仿射量化矩阵乘，并缩小 head dim > 256 时的 SDPA tile。",
        "Breaking Change：下线 Ubuntu 22.04、macOS 14 与 Python 3.10 预编译二进制，旧环境需源码编译。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "端侧与 Apple Silicon 生态含金量最高的一笔版本更新，同时拉高训练显存上限与 Metal/CUDA 算子覆盖，升级前务必排查 Python 3.10 与 macOS 14 打包管线。",
      "tech_tags": [
        "MLX",
        "Metal",
        "CUDA",
        "JIT编译",
        "量化",
        "Breaking Change"
      ],
      "source_urls": [
        "https://github.com/ml-explore/mlx/releases/tag/v0.33.0"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "MLX v0.33.0 发布：JIT 算子融合与重计算、Metal Int8 NAX 量化矩阵乘及 CUDA Grouped MM",
          "summary": "MLX 发布 v0.33.0，增强训练 JIT 算子融合与自动激活重计算，新增 Metal Int8 NAX 量化矩阵乘路径与 CUDA Grouped MM 支持，并停止提供多项旧平台预编译二进制包。",
          "urls": [
            "https://github.com/ml-explore/mlx/releases/tag/v0.33.0"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261221-b1-8ef8d818": {
      "event_id": "evt-20261221-b1-8ef8d818",
      "canonical_title": "Megatron-LM 为 DSA-over-GQA 实现批不变推理训练逐位一致与 All-Gather CP",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "Megatron-LM 为简化版 DSA-over-GQA 新增批不变模式，在保留 FlashInfer 高性能路径的同时实现推理与训练 log-prob 逐位一致，并补齐 All-Gather CP 与 packed THD 支持。",
      "key_facts": [
        "在 Blackwell Gluon + FlashInfer 路径增加规范化平局消解与定长切片稀疏注意力，实现跨批大小、token 顺序与步长切分的逐位一致。",
        "2 层模型验证动态混合批（Prefill + Decode）生成与训练前向 log-prob 在 SBHD 及 packed THD（CP=1/4）下逐位相等。",
        "无新增外部依赖与配置开关，所有生成侧改动严格收敛在批不变模式下，默认原生路径不受影响。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击 RL 后训练 Rollout 与 Trainer log-prob 漂移顽疾，且已在 Blackwell FlashInfer + CP=4 路径验证逐位一致，做稀疏注意力 RL 的团队建议优先跟进。",
      "tech_tags": [
        "Megatron-LM",
        "DSA-GQA",
        "Batch Invariance",
        "CP",
        "FlashInfer",
        "RL"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10172"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "Megatron-LM 为 DSA-over-GQA 实现批不变推理训练逐位一致与 All-Gather CP",
          "summary": "Megatron-LM 为简化版 DSA-over-GQA 新增批不变模式，在保留 FlashInfer 高性能路径的同时实现推理与训练 log-prob 逐位一致，并补齐 All-Gather CP 与 packed THD 支持。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10172"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261221-c1-d110af04": {
      "event_id": "evt-20261221-c1-d110af04",
      "canonical_title": "OpenAI 发布 GPT-Live-1.2：原生全双工实时音视频交互并开放 API",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ACTIVE",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-21",
      "last_active_date": "2026-12-21",
      "summary": "OpenAI 推出实时多模态模型 GPT-Live-1.2，将全双工架构从纯音频扩展至实时视频流，支持边看、边听、边说与后台复杂推理委派，同步上线 ChatGPT 与 OpenAI API，并新增 speech_eagerness 参数控制抢话与响应节奏。",
      "key_facts": [
        "原生全双工音视频并发流：持续接收语音与摄像头/屏幕画面，自主决定插话时机或将复杂推理任务委派给前沿推理模型。",
        "OpenAI API 新增 speech_eagerness 参数，支持按场景精细调节实时语音 Agent 的抢话阈值与响应延迟。",
        "官方基准在 5 项视频基准中的 4 项取得最高或并列第一，在 5 项语音基准中的 4 项领先所有对比模型。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "全双工架构从纯语音跨入音视频并发流并开放 API，实时交互 Agent 团队可重点评估 speech_eagerness 节奏控制与后台推理委派机制；官方暂未披露延迟、定价与权重细则，接入前需完成端到端实测。",
      "tech_tags": [
        "Full-Duplex",
        "Multimodal",
        "OpenAI API",
        "Realtime Audio-Video",
        "Voice Agent"
      ],
      "source_urls": [
        "https://openai.com/index/introducing-gpt-live-1-2"
      ],
      "timeline": [
        {
          "date": "2026-12-21",
          "badge": "NEW",
          "headline": "OpenAI 发布 GPT-Live-1.2：原生全双工实时音视频交互并开放 API",
          "summary": "OpenAI 推出实时多模态模型 GPT-Live-1.2，将全双工架构从纯音频扩展至实时视频流，支持边看、边听、边说与后台复杂推理委派，同步上线 ChatGPT 与 OpenAI API，并新增 speech_eagerness 参数控制抢话与响应节奏。",
          "urls": [
            "https://openai.com/index/introducing-gpt-live-1-2"
          ]
        }
      ],
      "created_at": "2026-12-21T03:34:40.888298+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261215-a1-5b9102bb": {
      "event_id": "evt-20261215-a1-5b9102bb",
      "canonical_title": "TensorRT-LLM 落地 Qwen3.8-Flash-Next NVFP4 共享运行时与 Blackwell MoE 内核",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ACTIVE",
      "latest_badge": "UPDATE",
      "source_tier": "T1",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-21",
      "summary": "TensorRT-LLM 整合 9 个前置 PR 合入 Qwen3.8-Flash-Next NVFP4 共享运行时与 Blackwell MoE 内核底座，覆盖稀疏注意力 Decode 缓冲、混合线性状态快照与冷页迁移。",
      "key_facts": [
        "稀疏注意力支持稳定 Decode 元数据与 CUDA Graph 友好型缓冲管理，并修复 JIT 内核安全隐患。",
        "提供混合 Mamba/线性注意力 L-2 层前向状态快照与冷页迁移挂钩，适配混合 KV Cache 管理。",
        "新增 Blackwell NVFP4 MoE 内核与节点间缓冲，变更完全解耦于模型定义层以便独立合入。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "新一代稀疏+混合线性 NVFP4 大模型在 Blackwell 上的关键前置合入，但模型定义 PR 与端到端吞吐尚未落地，暂属前瞻跟踪。",
      "tech_tags": [
        "TensorRT-LLM",
        "VLM",
        "Qwen3.8-Flash-Next",
        "FP8",
        "NVFP4",
        "Chunked Prefill",
        "Blackwell",
        "MoE",
        "CUDA Graph"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/22450",
        "https://github.com/NVIDIA/TensorRT-LLM/pull/23663"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "TensorRT-LLM Modeling V2 新增多模态基座，支持 Qwen3.8-Flash-Next FP8/NVFP4",
          "summary": "TensorRT-LLM 为 Modeling V2 引入多模态因果模型基座，打通 Qwen3.8-Flash-Next 的 FP8 与 NVFP4 推理链路，实现跨 Chunked Prefill 嵌入复用与部分缓存命中。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/22450"
          ]
        },
        {
          "date": "2026-12-21",
          "badge": "UPDATE",
          "headline": "TensorRT-LLM 落地 Qwen3.8-Flash-Next NVFP4 共享运行时与 Blackwell MoE 内核",
          "summary": "继 Modeling V2 接入后，整合 9 个前置 PR 落地 Qwen3.8-Flash-Next NVFP4 共享运行时、混合线性状态快照与 Blackwell MoE 内核。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/23663"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-21T03:34:40.888298+00:00"
    },
    "evt-20261218-b2-586bb474": {
      "event_id": "evt-20261218-b2-586bb474",
      "canonical_title": "vllm-ascend 新增 Decoder Append-Prefill 机制，缓解 Agentic 场景 PD 分离 Prefiller 过载",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "针对 Agentic 负载长输入短输出导致的 Prefiller 瓶颈，vllm-ascend 新增 Decoder Append-Prefill 机制。同会话后续请求优先路由至持有历史 KV Cache 前缀的 Decoder 执行增量 Prefill，无可用前缀时回退 Prefiller，动态分担负载。",
      "key_facts": [
        "新增会话亲和代理路由，将多轮 Agentic 请求精准转发至原 Decoder 实例及对应 DP rank。",
        "Decoder 优先校验本地 KV Cache 命中情况，复用历史前缀并仅计算未缓存后缀，缓解固定 Prefill/Decode 配比（nP1D）下的突发排队。",
        "内置安全回退路径：当本地无可用 KV Cache 前缀时，请求自动回退至 Prefiller 执行完整 Prefill。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "非常实用的 Agentic 推理调度优化：利用 Decoder 本地存量 KV Cache 前缀吸收增量 Prefill，可低成本缓解固定 PD 分离配比下的 Prefiller 突发过载。",
      "tech_tags": [
        "vllm-ascend",
        "昇腾 NPU",
        "PD 分离",
        "KV Cache",
        "Agentic 推理"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/19884"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "vllm-ascend 新增 Decoder Append-Prefill 机制，缓解 Agentic 场景 PD 分离 Prefiller 过载",
          "summary": "针对 Agentic 负载长输入短输出导致的 Prefiller 瓶颈，vllm-ascend 新增 Decoder Append-Prefill 机制。同会话后续请求优先路由至持有历史 KV Cache 前缀的 Decoder 执行增量 Prefill，无可用前缀时回退 Prefiller，动态分担负载。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/19884"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-a1-792ec166": {
      "event_id": "evt-20261218-a1-792ec166",
      "canonical_title": "TensorRT-LLM 增强 Mooncake 共享池安全 KV Cache 复用与异步前缀加载",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "TensorRT-LLM 强化 Mooncake 分布式 KV Cache 存储集成，新增异步前缀加载、软锁定安全复用、Attention DP 支持及 PD 分离 Context 节点投机 Prefill，提升分布式缓存命中稳定性。",
      "key_facts": [
        "支持可配置主机暂存区的异步前缀加载与分组写入，仅发布已计算完成的 KV Block 并支持软锁定防驱逐。",
        "新增 Mooncake 存储侧 Attention DP 兼容、PD 分离 Context 节点的投机 Prefill 及单模型草稿本地复用退避机制。",
        "引入前缀空洞与加载阶段统计监控，合并单次 NumPy Token 编码优化性能，并在加载失败时安全回退重算。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "补全大规模 PD 分离结合 Attention DP 共享远端 KV 池时的并发安全、投机 Prefill 与前缀空洞观测能力，适合分布式推理集群升级。",
      "tech_tags": [
        "TensorRT-LLM",
        "Mooncake",
        "KV Cache",
        "PD 分离",
        "Attention DP"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/22416"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "TensorRT-LLM 增强 Mooncake 共享池安全 KV Cache 复用与异步前缀加载",
          "summary": "TensorRT-LLM 强化 Mooncake 分布式 KV Cache 存储集成，新增异步前缀加载、软锁定安全复用、Attention DP 支持及 PD 分离 Context 节点投机 Prefill，提升分布式缓存命中稳定性。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/22416"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-c1-b50aa4f6": {
      "event_id": "evt-20261218-c1-b50aa4f6",
      "canonical_title": "Frames：将字节稳定 Prompt Cache 治理确立为 Agent 上下文第三要素",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "针对长程 Agent 场景 Prompt Cache 命中率高但重写成本失控的痛点，论文基于 20.6 万次生产调用数据提出 Frames（FRAME.md）规范，绑定字节稳定前缀、生命周期策略与成本账本，支持上线前历史流量重放定价评估。",
      "key_facts": [
        "生产环境统计（2026 年 7–11 月，206,753 次调用 / 14,022 会话）：89.9% 的 Prompt Token 命中缓存，但仅占 9.3% 的 Cache Write 贡献了 54–68% 的输入费用。",
        "高缓存命中率监控指标容易掩盖前缀频繁失效导致的隐性重写账单，亟需对前缀字节稳定性做显式生命周期治理。",
        "提出声明式 FRAME.md 规范，将命名版本化的字节稳定前缀、共享与生命周期策略、逐次调用成本/重置账本及历史流量重放定价评估绑定。"
      ],
      "paper_deep_dive": {
        "core_method": "将 Frames（FRAME.md）确立为与 Memory、Skills 并列的第三类 Agent 上下文：定义命名、版本化且字节级稳定的 Prompt 前缀，配套共享与生命周期策略、逐次调用成本与重置账本，以及基于历史流量的策略重放定价评估。",
        "key_metrics": "基于 2026 年 7–11 月生产编码与办公 Agent 环境的 206,753 次模型调用与 14,022 个会话统计：缓存命中 Token 占 89.9%，而仅占 9.3% 的缓存写入却贡献了 54–68% 的输入总支出。",
        "open_source": "摘要与正文节选中未提供开源代码仓库链接。",
        "pain_point": "Memory 与 Skills 仅控制进入 Prompt 的内容而不约束推理计费结构；长程 Agent 面板上的高 Prompt Cache 命中率具有欺骗性，少量前缀重写即可吞噬过半输入预算。"
      },
      "l1_verdict": "20.6 万次生产调用揭示 9.3% Cache Write 吞噬 54–68% 输入费用的隐蔽成本陷阱，建议长程 Agent 团队借鉴其字节稳定前缀版本化与重放定价机制（目前仅规范未开源实现）。",
      "tech_tags": [
        "Prompt Cache",
        "Agent Harness",
        "Context Engineering",
        "Cost Optimization"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.25352"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "Frames：将字节稳定 Prompt Cache 治理确立为 Agent 上下文第三要素",
          "summary": "针对长程 Agent 场景 Prompt Cache 命中率高但重写成本失控的痛点，论文基于 20.6 万次生产调用数据提出 Frames（FRAME.md）规范，绑定字节稳定前缀、生命周期策略与成本账本，支持上线前历史流量重放定价评估。",
          "urls": [
            "https://arxiv.org/abs/2612.25352"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-a3-be8abf3d": {
      "event_id": "evt-20261218-a3-be8abf3d",
      "canonical_title": "MCP 官方 Swift SDK 1.0 发布并晋升 Tier 1：完整支持无状态传输与多轮交互规范",
      "primary_l1": "L1-A",
      "primary_l2": "A3",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "MCP 官方联合 Apple 推出 Swift SDK 1.0 并晋升为 Tier 1 官方支持 SDK，100% 通过 2026-07-28 规范一致性测试，原生支持无状态 HTTP 传输与多轮服务端反调，覆盖全苹果平台及 Linux。",
      "key_facts": [
        "协议与 SLA 保障：完整实现 2026-07-28 规范与 100% 一致性测试，承诺新规范发布当日同步且关键缺陷一周内修复。",
        "无状态生命周期（SEP-2575）：支持单请求元信息能力协商、服务发现及无会话 HTTP 传输，易于接入现有 HTTP 网关框架。",
        "多轮交互（SEP-2322）：服务端可返回 input_required 触发客户端采样、诱导与根目录回调，并兼容旧版协议客户端。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "无状态 HTTP 传输（SEP-2575）消除了 MCP 网关的粘性会话负担，Tier 1 SLA 保障使其可直接用于 Apple 端侧及 Linux 生产服务端。",
      "tech_tags": [
        "MCP",
        "Swift SDK",
        "Stateless HTTP",
        "协议规范"
      ],
      "source_urls": [
        "https://blog.modelcontextprotocol.io/posts/swift-sdk-tier-1/",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3660",
        "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3663"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "MCP 官方 Swift SDK 1.0 发布并晋升 Tier 1：完整支持无状态传输与多轮交互规范",
          "summary": "MCP 官方联合 Apple 推出 Swift SDK 1.0 并晋升为 Tier 1 官方支持 SDK，100% 通过 2026-07-28 规范一致性测试，原生支持无状态 HTTP 传输与多轮服务端反调，覆盖全苹果平台及 Linux。",
          "urls": [
            "https://blog.modelcontextprotocol.io/posts/swift-sdk-tier-1/",
            "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3660",
            "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3663"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-c2-2786f8de": {
      "event_id": "evt-20261218-c2-2786f8de",
      "canonical_title": "Zero Entropy Speculative Decoding：固定 PRNG 随机比特提速随机采样 Decoding",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "针对随机采样高熵导致 Speculative Decoding 接受率受限的瓶颈，通过固定 PRNG 随机比特将 Target Rollout 转为确定性映射，提出无损版 ZE 与带反事实概率约束的 MZE 算法，在 H100 上分别实现 1.15x 与 1.32x Decoding 加速。",
      "key_facts": [
        "固定随机采样所使用的 PRNG 随机比特流，将高熵随机采样转化为确定性 Target Rollout 映射。",
        "无损版 ZE 直接以固定随机比特为条件构建 Draft Tree 实现严格等价解码，在单张 H100、Muse Glimmer 30B 的 10 个基准上达到 DFlash-2 吞吐的 1.15x。",
        "放宽严格等价性的 MZE 提供每步提交 Token 概率不低于固定随机数 Target 采样的反事实概率保证，在 10 个基准共 2,111 条 Prompt 上实现 1.32x 端到端 Decoding 吞吐加速。"
      ],
      "paper_deep_dive": {
        "core_method": "固定随机采样所使用的 PRNG 随机比特流，使 Target Rollout 变成确定性过程：无损版 ZE 直接以固定随机数为条件构建 Draft Tree 实现精确等价解码；MZE 则在保证每步提交 Token 概率不低于 Target 固定采样值的反事实概率约束下进一步拉升接受率。",
        "key_metrics": "单张 H100 测试 Muse Glimmer 30B（DFlash-2 发布集的 10 个基准）：ZE 解码吞吐达 DFlash-2 的 1.15x；跨 10 个基准 2,111 条 Prompt 测试中，MZE 取得 1.32x 端到端 Decoding 加速。",
        "open_source": "未在摘要中提供开源仓库链接。",
        "pain_point": "随机采样场景下 Target Model 输出分布熵较高且不可预测，导致传统 Speculative Decoding 的草稿命中率与接受长度显著受限。"
      },
      "l1_verdict": "正交于现有草稿模型的随机采样 Decoding 加速方案，工程改动集中于 PRNG 状态同步与树构建条件化，线上接入前需补充验证大 Batch 高并发下的额外显存与调度开销。",
      "tech_tags": [
        "Speculative Decoding",
        "Decoding",
        "Inference Acceleration",
        "Stochastic Sampling"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.25280"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "Zero Entropy Speculative Decoding：固定 PRNG 随机比特提速随机采样 Decoding",
          "summary": "针对随机采样高熵导致 Speculative Decoding 接受率受限的瓶颈，通过固定 PRNG 随机比特将 Target Rollout 转为确定性映射，提出无损版 ZE 与带反事实概率约束的 MZE 算法，在 H100 上分别实现 1.15x 与 1.32x Decoding 加速。",
          "urls": [
            "https://arxiv.org/abs/2612.25280"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-a2-72af1746": {
      "event_id": "evt-20261218-a2-72af1746",
      "canonical_title": "FlashInfer 为 Blackwell MXFP8/FP4 持久化 GEMM 引入作用域级 SM 预算控制",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "FlashInfer 为 Blackwell（SM100）基于 CuTe-DSL 的 MXFP8 与 FP4 持久化 GEMM 引入作用域级 SM 预算控制，通过限制网格占用的 SM 数量，避免多流并发时因部分 SM 被占用而触发严重长尾延迟。",
      "key_facts": [
        "解决静态持久化 GEMM 痛点：多流并发占用少量 SM 时，未启动 Cluster 不再整体阻塞，大幅缓解长尾延迟。",
        "支持嵌套作用域管理，自动取更小 SM 预算并在退出时恢复原值；若预算不足一个 Cluster 尺寸则直接报错。",
        "覆盖 SM100 系列 CuTe-DSL MXFP8 与 FP4 分块缩放 GEMM 编译路径，便于与通信或小算子共享 GPU。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击 Blackwell 多流计算与通信并发下持久化 Kernel 阻塞引发的尾延迟痛点，接入时需校验最小 SM 预算不低于单 Cluster 尺寸。",
      "tech_tags": [
        "FlashInfer",
        "CuTe-DSL",
        "MXFP8/FP4",
        "Blackwell",
        "GEMM"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10407"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "FlashInfer 为 Blackwell MXFP8/FP4 持久化 GEMM 引入作用域级 SM 预算控制",
          "summary": "FlashInfer 为 Blackwell（SM100）基于 CuTe-DSL 的 MXFP8 与 FP4 持久化 GEMM 引入作用域级 SM 预算控制，通过限制网格占用的 SM 数量，避免多流并发时因部分 SM 被占用而触发严重长尾延迟。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10407"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-b1-6aae75ff": {
      "event_id": "evt-20261218-b1-6aae75ff",
      "canonical_title": "TorchTitan 实现双缓冲 GPU Direct 权重同步，消除 RL 生成端 81 GiB 主机内存峰值",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "TorchTitan 合入 GPU Direct 权重同步，使 GPU 直拉路径脱离对 CPU 预取的依赖，消除生成端主机内存全量驻留开销（27B 模型峰值 81 GiB RSS）。通过双缓冲流水线重叠 RDMA 读取与 GPU 权重加载，显著降低 RL 同步耗时。",
      "key_facts": [
        "原方案依赖主机内存锁定全量副本（27B 模型峰值达 81 GiB RSS），而无流水线的 GPU Direct 拉取耗时达 3.6–4.1 秒。",
        "采用 A/B 双 GPU 暂存缓冲（按最大负载组分配），实现下一组 RDMA 读取与当前组 GPU 权重加载的流水线重叠。",
        "已知限制：当前 GPU Direct 拉取路径暂不支持量化参数同步，需使用非量化权重或回退至旧同步模式。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "RL 后训练基础设施高价值优化：直接消除大规模集群训练/推理节点权重同步的 Host OOM 与阻塞风险，当前若采用量化权重分发仍需等待量化同步支持。",
      "tech_tags": [
        "TorchTitan",
        "RLHF",
        "Weight Sync",
        "RDMA",
        "OOM"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/pull/6237"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "PICK",
          "headline": "TorchTitan 实现双缓冲 GPU Direct 权重同步，消除 RL 生成端 81 GiB 主机内存峰值",
          "summary": "TorchTitan 合入 GPU Direct 权重同步，使 GPU 直拉路径脱离对 CPU 预取的依赖，消除生成端主机内存全量驻留开销（27B 模型峰值 81 GiB RSS）。通过双缓冲流水线重叠 RDMA 读取与 GPU 权重加载，显著降低 RL 同步耗时。",
          "urls": [
            "https://github.com/pytorch/torchtitan/pull/6237"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-b1-f3c06695": {
      "event_id": "evt-20261218-b1-f3c06695",
      "canonical_title": "NVIDIA Megatron Core 0.21.0 发布：补齐 MoE 推理路由修复与低显存 DSA 算子",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "NVIDIA 发布 Megatron Core 0.21.0，聚焦多卡通信稳定性与低精度融合算子优化。版本新增低显存 DSA 注意力内核及 Transformer Engine（TE）融合 RoPE 的 MLA 量化，并修复 NVLS MoE 分发掩码与 CUDA Graph 回放指标归约缺陷。",
      "key_facts": [
        "新增低显存 DSA 注意力内核，并在 Transformer Engine（TE）融合 RoPE 内核中直接完成 MLA Key/Value 量化，MTP 接受率复用 TE 交叉熵算子。",
        "修复对称内存分配 barrier 槽位尺寸及 NVLS MoE 分发器掩码缺陷，保障 CUDA Graph 回放下的 MTP 指标归约。",
        "重构 FSDP 全局布局构建器并去重 FP8/FP4 激活重计算逻辑，开发 CI 镜像升级至 cuBLAS 13.8。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "工程必查升级：重点解决了 NVLS MoE 分发掩码与 CUDA Graph 回放下的 MTP 归约隐患，升级时需留意 TE 融合算子及 cuBLAS 13.8 环境依赖变化。",
      "tech_tags": [
        "Megatron-LM",
        "MoE",
        "MLA",
        "CUDA Graph",
        "FP8/FP4"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "NVIDIA Megatron Core 0.21.0 发布：补齐 MoE 推理路由修复与低显存 DSA 算子",
          "summary": "NVIDIA 发布 Megatron Core 0.21.0，聚焦多卡通信稳定性与低精度融合算子优化。版本新增低显存 DSA 注意力内核及 Transformer Engine（TE）融合 RoPE 的 MLA 量化，并修复 NVLS MoE 分发掩码与 CUDA Graph 回放指标归约缺陷。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-a1-4213e223": {
      "event_id": "evt-20261218-a1-4213e223",
      "canonical_title": "TensorRT-LLM 落地 DeepSeek-V4.1 SM103 无损 Engram 算子与零拷贝 NVLink-5 EP=2 P2P",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "TensorRT-LLM 面向 SM103 架构合入 DeepSeek-V4.1 生产级端到端支持，集成 100% 比特无损的 256-bit Grace C2C UVA Gather、L2 预取融合算子及零拷贝 NVLink-5 EP=2 P2P 通信。",
      "key_facts": [
        "实现 Grace C2C 256-bit UVA Gather 与提前 1 步 L2 预取的门控与 RMSNorm 融合 Kernel，保证 100% 比特无损。",
        "基于 NVLink-5 构建 EP=2 零拷贝 P2P 通信路径并静态编译入核心库与 PyTorch 自定义算子，无需外挂动态库。",
        "Breaking Change：移除旧版环境变量开关，非 SM103 目标通过 fail-closed 占位桩隔离，并注册 Fake Tensor 与有序副作用算子。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "DeepSeek-V4.1 与 Blackwell/Grace C2C 异构架构深度协同的标杆落地；升级需注意旧版环境变量开关已移除且非 SM103 走 fail-closed 隔离。",
      "tech_tags": [
        "TensorRT-LLM",
        "DeepSeek-V4.1",
        "SM103",
        "NVLink-5",
        "Grace C2C",
        "EP"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/23304"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "TensorRT-LLM 落地 DeepSeek-V4.1 SM103 无损 Engram 算子与零拷贝 NVLink-5 EP=2 P2P",
          "summary": "TensorRT-LLM 面向 SM103 架构合入 DeepSeek-V4.1 生产级端到端支持，集成 100% 比特无损的 256-bit Grace C2C UVA Gather、L2 预取融合算子及零拷贝 NVLink-5 EP=2 P2P 通信。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/23304"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-c1-8197a690": {
      "event_id": "evt-20261218-c1-8197a690",
      "canonical_title": "NVIDIA 提出 REINFORCE-K：用前向 KL 正则低成本稳定异步 RL 训练",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "针对异步 RL 中推理与训练间的权重滞后及算子数值失配，NVIDIA 提出 REINFORCE-K，保留无裁剪重要性采样并引入前向 KL 惩罚项。无需底层 TII 算子对齐工程，即可在 35B MoE 工具调用与 9B 稠密模型上稳定收敛。",
      "key_facts": [
        "异步 RL 核心痛点来自策略权重滞后（weight lag）与推理/训练端底层 GPU 算子数值失配。",
        "保留无裁剪重要性采样（unclipped IS）维持每 Token 奖励更新无偏性，叠加前向 KL 正则约束 learner 概率贴近推理端 rollout 概率，从方差源头抑制两类失配。",
        "在 35B MoE 真实软件环境长程工具调用 Agent 取得最优测试集表现，在 sample mask 崩溃的 9B 稠密模型上稳定收敛，且 policy lag=2 下表现持平 Trainer-Inference Invariance（TII）对齐方案（seq mask 的 rollout-learner KL 为其 40–70 倍）。"
      ],
      "paper_deep_dive": {
        "core_method": "保留无裁剪重要性采样（unclipped IS）以维持每 Token 奖励更新无偏性，仅额外引入前向 KL 惩罚项约束 learner 概率贴近推理引擎记录的 rollout 概率，在有界比率下抑制方差并同时应对权重滞后与数值失配。",
        "key_metrics": "在 35B MoE 真实软件环境长程工具调用 Agent 任务上取得最佳 held-out 结果；在 9B 稠密模型上避免 sample mask 导致的训练崩溃；推理任务 policy lag=2 下精度与稳定性持平 TII（seq mask 的 rollout-learner KL 为其 40–70 倍）。",
        "open_source": "未标注本文专用开源仓库（物料关联前作仓库为 https://github.com/hijkzzz/REINFORCE-Zero）。",
        "pain_point": "异步 RL 重叠 rollout 与策略更新时，权重滞后和底层算子数值差异会引发概率失配与训练崩溃；裁剪或掩码会破坏更新无偏性，而 TII 内核对齐工程难度高且无法消除权重滞后。"
      },
      "l1_verdict": "异步 RL 基础设施高性价比解法：仅凭前向 KL 正则即可替代高成本的 Trainer-Inference 算子数值对齐并容忍策略滞后，建议优先在长程 Agent Post-Training 链路实测收敛性与 KL 惩罚系数敏感度。",
      "tech_tags": [
        "Async RL",
        "Post-Training",
        "Importance Sampling",
        "MoE",
        "Agent"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.27713"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "NVIDIA 提出 REINFORCE-K：用前向 KL 正则低成本稳定异步 RL 训练",
          "summary": "针对异步 RL 中推理与训练间的权重滞后及算子数值失配，NVIDIA 提出 REINFORCE-K，保留无裁剪重要性采样并引入前向 KL 惩罚项。无需底层 TII 算子对齐工程，即可在 35B MoE 工具调用与 9B 稠密模型上稳定收敛。",
          "urls": [
            "https://arxiv.org/abs/2612.27713"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261218-b1-1e8ffa53": {
      "event_id": "evt-20261218-b1-1e8ffa53",
      "canonical_title": "PyTorch 2.16 发布：FSDP2 原生支持 MoE 专家并行，集成 Mooncake 传输后端",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 9.3,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-18",
      "last_active_date": "2026-12-18",
      "summary": "PyTorch 2.16 正式发布，涵盖 3,206 次提交。重点升级分布式与服务化能力：FSDP2 原生支持 MoE 与 EP 组低显存分片，传输层引入 Mooncake 后端与 TLS 加密，并增强 AOTInductor 预编译与 CUDA Graph 回放。",
      "key_facts": [
        "FSDP2 原生支持 MoE 训练，提供维度 1 分片拷贝与非均匀分片，显著降低 EP 组显存占用。",
        "分布式通信层新增 Mooncake 一对多传输后端，开放 Python 自定义分布式通信后端及 TCP/NCCL 可选 TLS 加密。",
        "官方提供 CUDA 13.5 与 ROCm 10.2 Wheel；AOTInductor 支持预编译导出及 CUDA Graph 回放。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "大版本核心升级：FSDP2 原生 MoE/EP 非均匀分片与 Mooncake 传输后端直击千卡训练显存与 RL/PD 分离跨节点分发痛点，建议评估升级并同步对齐 CUDA 13.5 或 ROCm 10.2 工具链。",
      "tech_tags": [
        "PyTorch",
        "FSDP2",
        "MoE",
        "EP",
        "Mooncake",
        "AOTInductor"
      ],
      "source_urls": [
        "https://pytorch.org/blog/pytorch-2-16-release-blog/"
      ],
      "timeline": [
        {
          "date": "2026-12-18",
          "badge": "NEW",
          "headline": "PyTorch 2.16 发布：FSDP2 原生支持 MoE 专家并行，集成 Mooncake 传输后端",
          "summary": "PyTorch 2.16 正式发布，涵盖 3,206 次提交。重点升级分布式与服务化能力：FSDP2 原生支持 MoE 与 EP 组低显存分片，传输层引入 Mooncake 后端与 TLS 加密，并增强 AOTInductor 预编译与 CUDA Graph 回放。",
          "urls": [
            "https://pytorch.org/blog/pytorch-2-16-release-blog/"
          ]
        }
      ],
      "created_at": "2026-12-18T04:22:37.030328+00:00",
      "updated_at": "2027-01-02T01:10:01.344040+00:00"
    },
    "evt-20261217-c2-20e31b1c": {
      "event_id": "evt-20261217-c2-20e31b1c",
      "canonical_title": "PixVerse-Omni（Beyond Trial and Error）：99% 稀疏注意力与 NVFP4 MoE 协同的全模态长视频生成",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "针对百万级时空 Token 长视频生成算力瓶颈，提出统一全模态骨干与软硬协同推理栈，以最高 99% 注意力稀疏度结合校准 NVFP4 专家量化与重叠 Sequence Parallelism，在保持音画质量下降低约 60% 推理算力。",
      "key_facts": [
        "支持原生 90 秒 2K 视频生成及 40 镜头亚秒级时序控制，可接收 30 图、5 视频、5 音频参考。",
        "Flow-Adaptive Sparse Attention 结合双分支设计在 99% 稀疏度下保留局部细节与全局一致。",
        "硬件原生稀疏 Kernel、校准 NVFP4 专家执行与重叠 Sequence Parallelism 协同，推理算力较全精度基线降约 60%。"
      ],
      "paper_deep_dive": {
        "core_method": "以统一全模态骨干耦合 Flow-Adaptive Sparse Attention 与 Pix-MoE，并协同硬件原生稀疏 Kernel、统计校准 NVFP4 专家量化及重叠 Sequence Parallelism。",
        "key_metrics": "最高支持 99% 视频注意力稀疏度，相比全精度基线推理算力成本降低约 60%；原生生成 90 秒 2K 分辨率、最高 40 镜头视频。",
        "open_source": "已提供项目仓库 https://github.com/DAGroup-PKU/PixVerse-Omni 。",
        "pain_point": "多任务多模态视频生成依赖分立专家路由，且百万级时空 Token 长上下文推理算力开销极高。"
      },
      "l1_verdict": "将 99% 视频注意力稀疏与 NVFP4 MoE、重叠 Sequence Parallelism 联合设计并已开源仓库，为百万 Token 级长视频生成大幅压降推理算力，但端到端显存与延迟仍待实机复现。",
      "tech_tags": [
        "Sparse Attention",
        "MoE",
        "NVFP4",
        "Sequence Parallelism"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.25958",
        "https://github.com/DAGroup-PKU/PixVerse-Omni"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "PixVerse-Omni（Beyond Trial and Error）：99% 稀疏注意力与 NVFP4 MoE 协同的全模态长视频生成",
          "summary": "针对百万级时空 Token 长视频生成算力瓶颈，提出统一全模态骨干与软硬协同推理栈，以最高 99% 注意力稀疏度结合校准 NVFP4 专家量化与重叠 Sequence Parallelism，在保持音画质量下降低约 60% 推理算力。",
          "urls": [
            "https://arxiv.org/abs/2612.25958",
            "https://github.com/DAGroup-PKU/PixVerse-Omni"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261217-a1-9bda594c": {
      "event_id": "evt-20261217-a1-9bda594c",
      "canonical_title": "vLLM 实现 DeepSeek-V4.1-Flash 在 NVIDIA GPU 推理与昇腾 Atlas 950 训练间零误差对齐",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "vLLM 官方公布在 DeepSeek-V4.1-Flash 上，NVIDIA GPU vLLM Rollout 与昇腾 Atlas 950 纯 PyTorch GRPO LoRA 训练实现 FP32 logp 比特级零误差对齐。",
      "key_facts": [
        "GPU vLLM Rollout 与 Atlas 950 40 层 GRPO LoRA 训练实现 FP32 logp diff = 0、ratio = 1.0。",
        "验证“NVIDIA GPU 推理采样 + 昇腾 NPU 训练”跨异构硬件在强化学习后训练链路下的数值完全确定性。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "打通“GPU Rollout + 昇腾 NPU 训练”异构 RL 混部最大痛点，On-Policy logp 零偏移验证具备直接的集群调度参考价值。",
      "tech_tags": [
        "vLLM",
        "DeepSeek-V4.1",
        "Atlas 950",
        "GRPO",
        "LoRA",
        "数值确定性"
      ],
      "source_urls": [
        "https://vllm.ai/blog/2026-12-15-zero-mismatch-gpu-atlas950-deepseek-v41"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "PICK",
          "headline": "vLLM 实现 DeepSeek-V4.1-Flash 在 NVIDIA GPU 推理与昇腾 Atlas 950 训练间零误差对齐",
          "summary": "vLLM 官方公布在 DeepSeek-V4.1-Flash 上，NVIDIA GPU vLLM Rollout 与昇腾 Atlas 950 纯 PyTorch GRPO LoRA 训练实现 FP32 logp 比特级零误差对齐。",
          "urls": [
            "https://vllm.ai/blog/2026-12-15-zero-mismatch-gpu-atlas950-deepseek-v41"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261217-c1-6629a8d7": {
      "event_id": "evt-20261217-c1-6629a8d7",
      "canonical_title": "Google DeepMind 发布前沿网络安全防御模型 Gemini Titanium",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "Google DeepMind 推出前沿网络安全防御模型 Gemini Titanium，面向关键基础设施与安全团队开放 Fairwind Beacon 权限层，在跨进程复杂代码库漏洞挖掘与补丁修复上大幅领先同类模型。",
      "key_facts": [
        "配合 CodeMender 在 Chromium 多进程 C++ 代码库测试，挖出 140 个未知漏洞，验证漏洞数是同级模型 5 倍。",
        "补丁生成质量在超 97% 案例中优于其他领先模型，48 小时早期测试协助发现 100+ 互联网关键系统 0-day。",
        "覆盖漏洞挖掘、利用、渗透测试、补丁修复、恶意软件逆向、SecOps 与 AI 红队七大安全能力。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "在 Chromium 多进程 C++ 工业级代码库跑出 5 倍有效漏洞检出与超 97% 高质量补丁率，可作为 DevSecOps 自动审计与关键基础设施红队防线的核心底座选型。",
      "tech_tags": [
        "Cybersecurity",
        "Vulnerability Discovery",
        "Automated Patching",
        "Google DeepMind"
      ],
      "source_urls": [
        "https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "Google DeepMind 发布前沿网络安全防御模型 Gemini Titanium",
          "summary": "Google DeepMind 推出前沿网络安全防御模型 Gemini Titanium，面向关键基础设施与安全团队开放 Fairwind Beacon 权限层，在跨进程复杂代码库漏洞挖掘与补丁修复上大幅领先同类模型。",
          "urls": [
            "https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261217-a1-14601ff3": {
      "event_id": "evt-20261217-a1-14601ff3",
      "canonical_title": "TensorRT-LLM 合入 Kimi K3.1 Pro 在 GB300 (SM103) 上的 MXFP4 与 NVFP4 性能优化",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "TensorRT-LLM 主干合入 Kimi K3.1 Pro 在 GB300（SM103）上的 MXFP4（W4A8）与 NVFP4 低比特优化，完善 TEP/DEP 大规模并行、FP8 KV Cache 与投机采样支持。",
      "key_facts": [
        "原生支持官方 MXFP4（W4A8 路由专家）与 ModelOpt NVFP4 两种低比特权重格式。",
        "提供 SM103 专属性能配置，覆盖 TEP8/16/32 与 DEP16-32（MegaMoE + 在线 EPLB）。",
        "集成 FP8 KV Cache 压缩及 DFlash2 / DSpark 投机采样草稿模型加速路径。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "GB300 集群部署超大 MoE 模型的标杆工程配置，可直接复用其 MXFP4/NVFP4、DEP+在线 EPLB 与投机采样组合方案。",
      "tech_tags": [
        "TensorRT-LLM",
        "Kimi K3.1 Pro",
        "GB300",
        "MXFP4",
        "NVFP4",
        "MoE",
        "EPLB"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/23807"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "TensorRT-LLM 合入 Kimi K3.1 Pro 在 GB300 (SM103) 上的 MXFP4 与 NVFP4 性能优化",
          "summary": "TensorRT-LLM 主干合入 Kimi K3.1 Pro 在 GB300（SM103）上的 MXFP4（W4A8）与 NVFP4 低比特优化，完善 TEP/DEP 大规模并行、FP8 KV Cache 与投机采样支持。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/23807"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261217-a2-9419a88b": {
      "event_id": "evt-20261217-a2-9419a88b",
      "canonical_title": "llama.cpp v1.2.0 发布：MoE 流水线 Direct I/O 与 Prefill/Decode 缓冲区复用落地",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "llama.cpp 发布 v1.2.0 并升级 ggml 至 v1.3.0，针对端侧大参数 MoE 引入图内专家查找、流水线 Direct I/O 与 Prefill/Decode 临时缓冲区复用，同时打通投机采样草稿与目标模型计算缓冲区共享。",
      "key_facts": [
        "MoE 缓存支持图内专家查找与流水线 Direct I/O，Decode 阶段复用 Prefill 临时缓冲区以降低峰值显存与内存占用。",
        "投机采样支持草稿上下文与目标模型共享计算缓冲区；新增多模态 Wuffs 图像解码与 Nemotron 3.5 8B BF16 等模型支持。",
        "llama-server 新增 .sock 控制服务模式与等待卸载接口；C API 更新 SWA 层数查询等接口，detokenize 溢出改为返回 INT32_MIN。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "端侧 MoE 部署里程碑版本，Direct I/O 流水线与缓冲区复用直击带宽和峰值内存瓶颈，C API 集成方升级前需适配 detokenize 溢出返回值变更。",
      "tech_tags": [
        "llama.cpp",
        "ggml",
        "MoE",
        "Direct I/O",
        "Prefill/Decode",
        "投机采样",
        "端侧推理"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "llama.cpp v1.2.0 发布：MoE 流水线 Direct I/O 与 Prefill/Decode 缓冲区复用落地",
          "summary": "llama.cpp 发布 v1.2.0 并升级 ggml 至 v1.3.0，针对端侧大参数 MoE 引入图内专家查找、流水线 Direct I/O 与 Prefill/Decode 临时缓冲区复用，同时打通投机采样草稿与目标模型计算缓冲区共享。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261217-b1-4792b8ac": {
      "event_id": "evt-20261217-b1-4792b8ac",
      "canonical_title": "PyTorch 编译器支持 CUDA Graph 内核回溯至模型层全限定名（FQN）",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "PyTorch 编译器新增内核溯源能力，在开启 torch.compile 与 CUDA Graph 重放时，通过图节点 ID 将内核映射回模型层全限定名（FQN），解决主流推理引擎性能热点难以定位至模块层级的痛点。",
      "key_facts": [
        "通过 CUDA Graph 节点 ID 关联 Inductor 编译产物与 PyTorch 模块层全限定名（FQN）。",
        "覆盖单次 CUDA Graph Launch 掩盖多个融合内核的推理 Profiling 盲区。",
        "能力定义于 PyTorch Issue #186026，已在 PR #187061 合入主干。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "打通 torch.compile 与 CUDA Graph 重放场景下融合内核到源码模型层的最后观测断点，vLLM/SGLang/TensorRT-LLM 性能调优可直接受益。",
      "tech_tags": [
        "PyTorch",
        "CUDA Graph",
        "torch.compile",
        "Inductor",
        "Profiling"
      ],
      "source_urls": [
        "https://pytorch.org/blog/performant-profiling-mapping-cuda-graph-kernels-to-fully-qualified-pytorch-layer-names/"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "PyTorch 编译器支持 CUDA Graph 内核回溯至模型层全限定名（FQN）",
          "summary": "PyTorch 编译器新增内核溯源能力，在开启 torch.compile 与 CUDA Graph 重放时，通过图节点 ID 将内核映射回模型层全限定名（FQN），解决主流推理引擎性能热点难以定位至模块层级的痛点。",
          "urls": [
            "https://pytorch.org/blog/performant-profiling-mapping-cuda-graph-kernels-to-fully-qualified-pytorch-layer-names/"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261217-c1-76a81f48": {
      "event_id": "evt-20261217-c1-76a81f48",
      "canonical_title": "PD Next：面向稀疏注意力 MoE 推理的全局统一 KV Cache 池与 CUDA Graph 抢占式专家共享",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "针对长上下文 Agent 负载下 MoE 权重与 KV Cache 争抢 HBM 的瓶颈，提出 PD Next 架构，通过全局统一稀疏 KV Cache 池与 CUDA Graph 边界抢占式专家共享打破 PD 分离与 AFD 容量倒挂。",
      "key_facts": [
        "推导 AFD（Attention-FFN 分离）容量倒挂定律与 Gamma-Poisson 路由专家 Roofline，揭示高 HBM 加速器上 FFN 显存闲置问题。",
        "构建跨 Attention 与 FFN GPU 的全局统一 KV 池（可选 host-DRAM 分层），配合 tile-yielding Prefill 实现毫秒级抢占。",
        "无需修改底层 MoE 算子库，在 8 卡 NVLink 节点上完成 744B GLM-5.3 NVFP4 实测验证。"
      ],
      "paper_deep_dive": {
        "core_method": "采用全局统一稀疏访问 KV Cache 池（含可选 host-DRAM 分层），并在 CUDA Graph 边界通过 tile-yielding Prefill、双门控前瞻与双微批实现协议级抢占式专家共享。",
        "key_metrics": "建立跨 6 种负载/SLA 配置免重拟合稳态模型，并在 8 卡 NVLink 节点上对 744B GLM-5.3 NVFP4（TTFT <= 10s 等约束）验证高 goodput。",
        "open_source": "物料摘要未披露开源代码仓库。",
        "pain_point": "长上下文多轮 Agent 负载下，PD 分离会复制 MoE 权重并切分 KV Cache 池，混布阻塞 Decode，而非池化 AFD（Attention-FFN 分离）在高 HBM 低精度卡上会出现容量倒挂。"
      },
      "l1_verdict": "免改底层 MoE 算子库即通过 CUDA Graph 边界协议级抢占与全局统一 KV Cache 池破解长上下文 Agent 推理的 HBM 容量墙，具备直接工程落地价值。",
      "tech_tags": [
        "MoE Serving",
        "PD 分离",
        "KV Cache",
        "CUDA Graph",
        "NVFP4"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.26609"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "PD Next：面向稀疏注意力 MoE 推理的全局统一 KV Cache 池与 CUDA Graph 抢占式专家共享",
          "summary": "针对长上下文 Agent 负载下 MoE 权重与 KV Cache 争抢 HBM 的瓶颈，提出 PD Next 架构，通过全局统一稀疏 KV Cache 池与 CUDA Graph 边界抢占式专家共享打破 PD 分离与 AFD 容量倒挂。",
          "urls": [
            "https://arxiv.org/abs/2612.26609"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261217-c1-849787b2": {
      "event_id": "evt-20261217-c1-849787b2",
      "canonical_title": "Google DeepMind 发布 Gemini Live 1 与全双工模型 Gemini Live Duplex 1",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.2,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "Google DeepMind 发布基于 Gemini 4 Live 底座升级的实时音视频对话模型，首次推出支持“边看、边听、边说”的全双工模型 Gemini Live Duplex 1，并升级生产级引擎 Gemini Live 1。",
      "key_facts": [
        "Duplex 1 在 Artificial Analysis 语音对话榜位列第 1，Live 1 升至第 3，均领先 Hume VoiceEQ。",
        "支持全双工共享对话轮次：用户插话或附和不会打断模型思路，且说话期间持续读取视频与屏幕流。",
        "Live 1 覆盖 70+ 语言与 2000+ 音色，两款模型均支持隐式 Context Caching，缓存输入降价 95%。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "全双工共享轮次交互配合 95% 隐式 Context Caching 折扣，直接打破实时多模态 Voice Agent 在高并发长会话下的延迟与成本双重天花板。",
      "tech_tags": [
        "Full-Duplex",
        "Voice Agent",
        "Multimodal",
        "Context Caching"
      ],
      "source_urls": [
        "https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "Google DeepMind 发布 Gemini Live 1 与全双工模型 Gemini Live Duplex 1",
          "summary": "Google DeepMind 发布基于 Gemini 4 Live 底座升级的实时音视频对话模型，首次推出支持“边看、边听、边说”的全双工模型 Gemini Live Duplex 1，并升级生产级引擎 Gemini Live 1。",
          "urls": [
            "https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261217-a2-8ef53809": {
      "event_id": "evt-20261217-a2-8ef53809",
      "canonical_title": "FlashInfer v0.7.8 发布：落地 Rubin (SM107) 块稀疏/NVFP4 MoE 与 SM103 全尺度融合算子",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 9.3,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-17",
      "last_active_date": "2026-12-17",
      "summary": "FlashInfer 发布 v0.7.8 并合入 SM103/SM107 专项优化，率先面向 Rubin（SM107）落地块稀疏索引器、FP8 QSA 与实验性 NVFP4 MoE，并补齐 SM103、Blackwell 及 Hopper 的 MLA/MoE 算子与 Decode CUDA Graph 调度约束。",
      "key_facts": [
        "Rubin（SM107）新增融合块稀疏索引器、扁平键值 QSA Prefill Top-K 索引器与 FP8 QSA 后端，支持双 Die 架构专家权重本地化部署，小批量 MXFP8 GEMM 默认启用 PDL 启动。",
        "DeCo-Attention 支持 SM100–SM120 的 NVFP4/FP8 稠密非因果注意力；SM103 新增 MLA Prefill/AllReduce 核，并扩展 1–16384 全 Token 区间预处理融合调优（关键累加保留 FP32）。",
        "Blackwell 优化块缩放 MoE、Gated DeltaProduct/KDA Prefill 与 NVFP4 批不变模式；Hopper 新增稀疏/FP8 MLA Decode，同时剔除 4 个不适配 Decode CUDA Graph 的矩阵形状。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "面向 Blackwell/GB300/Rubin 服务化栈的核心算子升级，建议优先验证 DeCo-Attention、NVFP4 批不变模式及 CUDA Graph 形状裁剪带来的稳定收益。",
      "tech_tags": [
        "FlashInfer",
        "NVFP4",
        "MXFP8",
        "MoE",
        "MLA",
        "CUDA Graph",
        "SM103",
        "SM107"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8",
        "https://github.com/flashinfer-ai/flashinfer/pull/10925"
      ],
      "timeline": [
        {
          "date": "2026-12-17",
          "badge": "NEW",
          "headline": "FlashInfer v0.7.8 发布：落地 Rubin (SM107) 块稀疏/NVFP4 MoE 与 SM103 全尺度融合算子",
          "summary": "FlashInfer 发布 v0.7.8 并合入 SM103/SM107 专项优化，率先面向 Rubin（SM107）落地块稀疏索引器、FP8 QSA 与实验性 NVFP4 MoE，并补齐 SM103、Blackwell 及 Hopper 的 MLA/MoE 算子与 Decode CUDA Graph 调度约束。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8",
            "https://github.com/flashinfer-ai/flashinfer/pull/10925"
          ]
        }
      ],
      "created_at": "2026-12-17T08:06:31.273633+00:00",
      "updated_at": "2027-01-01T01:09:59.453702+00:00"
    },
    "evt-20261216-c2-b220745b": {
      "event_id": "evt-20261216-c2-b220745b",
      "canonical_title": "Hinge：以 Context Compaction 边界为支点的长程软件 Agent RL 算法",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "提出以 Context Compaction 边界为分支支点的长程软件 Agent RL 算法 Hinge。在 Qwen3.5-9B（64k 上下文）上全面超越 PPO 与 GRPO，同时将环境交互动作数与生成 token 分别降低至多 39.1% 和 21.7%。",
      "key_facts": [
        "将 Context Compaction 边界作为天然分支对比点，固定压缩前历史状态并采样多条后续轨迹进行精确信用分配",
        "Qwen3.5-9B 在 64k 工作上下文下 SWE-bench Verified 达 52.40%、SWE-rebench 37.66%，全面优于 PPO 与 GRPO",
        "在双方均解决的任务子集上，环境动作数减少 30.7%–39.1%，生成 token 数减少 7.6%–21.7%"
      ],
      "paper_deep_dive": {
        "core_method": "将 Context Compaction 边界视为天然对比锚点，固定压缩前历史状态并分支采样多条后续轨迹，精准分离历史积累价值与后续动作优势，提供局部化效率反馈。",
        "key_metrics": "Qwen3.5-9B（64k 上下文）在 SWE-rebench / SWE-bench Verified / Multilingual 分别达 37.66% / 52.40% / 36.80%；环境动作降 30.7%–39.1%，生成 token 降 7.6%–21.7%。",
        "open_source": "物料未提供开源仓库链接。",
        "pain_point": "长程 Coding Agent 依赖 Context Compaction 突破上下文窗口限制，但稀疏终局奖励会混淆压缩前历史与压缩后决策，无法局部化评估动作效率与结果信用。"
      },
      "l1_verdict": "将工程侧 Context Compaction 断点转化为 RL 分支 Rollout 锚点的巧思之作，在刷高 SWE-bench 的同时直接压低线上 Agent 近四成交互步数与两成 token 成本。",
      "tech_tags": [
        "Agentic RL",
        "Context Compaction",
        "Coding Agent",
        "SWE-bench"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.23859"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "Hinge：以 Context Compaction 边界为支点的长程软件 Agent RL 算法",
          "summary": "提出以 Context Compaction 边界为分支支点的长程软件 Agent RL 算法 Hinge。在 Qwen3.5-9B（64k 上下文）上全面超越 PPO 与 GRPO，同时将环境交互动作数与生成 token 分别降低至多 39.1% 和 21.7%。",
          "urls": [
            "https://arxiv.org/abs/2612.23859"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-c1-7f06adf5": {
      "event_id": "evt-20261216-c1-7f06adf5",
      "canonical_title": "超越奖励曲线：Qwen3 上 PPO/GRPO/DAPO 后训练系统开销剖面与预测模型",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "基于 243 组 Qwen3 实验系统剖析 RL 后训练开销，揭示算法选型主导单步耗时、同步 DAPO 丢弃约 60% 已生成 token，以及降低请求空闲率的 Sorted 调度反而拖慢端到端迭代的反直觉现象。",
      "key_facts": [
        "243 组 Qwen3（0.6B/1.7B/4B）对照实验显示：0.6B/4B 下同步 PPO 单步耗时 237s/414s，GRPO 为 168s/266s",
        "同步 DAPO 会丢弃 58%–62% 已生成响应 token；SortedRL 虽将 GRPO 请求空闲率从 51.2% 降至 30.7%，却使单步耗时升至最慢的 203s",
        "参数从 0.6B 放大 2.89x 至 1.7B 时单步耗时中位数仅增 1.23x，直接按参数跨尺寸外推成本模型会高估 1.9–3.3x"
      ],
      "paper_deep_dive": {
        "core_method": "在 0.6B/1.7B/4B 三档 Qwen3 模型上交叉组合 PPO、GRPO、DAPO 与同步、Tail Batching、SortedRL 调度策略，分阶段追踪生成/接受 token 数、请求空闲率、显存与吞吐并建立分阶段成本模型。",
        "key_metrics": "0.6B/4B 同步 PPO 耗时 237s/414s vs GRPO 168s/266s；同步 DAPO 丢弃 58%–62% token；0.6B 单步成本模型平均绝对百分比误差 3.45%，外推 1.7B 高估 1.9–3.3x。",
        "open_source": "未提及开源代码",
        "pain_point": "RL 后训练研究通常只汇报奖励曲线而掩盖真实系统开销，不同算法与 Rollout 调度器对算力浪费和端到端墙上时间的影响缺乏定量基准。"
      },
      "l1_verdict": "极高实操价值的 RL 基础设施避坑报告：调度优化不能只盯请求空闲率（SortedRL 反而拉长单步墙上时间），且选用 DAPO 前必须核算 ~60% 弃用 token 带来的 Rollout 算力税。",
      "tech_tags": [
        "RL Post-Training",
        "PPO/GRPO/DAPO",
        "Systems Profiling",
        "Qwen3"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.19411"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "超越奖励曲线：Qwen3 上 PPO/GRPO/DAPO 后训练系统开销剖面与预测模型",
          "summary": "基于 243 组 Qwen3 实验系统剖析 RL 后训练开销，揭示算法选型主导单步耗时、同步 DAPO 丢弃约 60% 已生成 token，以及降低请求空闲率的 Sorted 调度反而拖慢端到端迭代的反直觉现象。",
          "urls": [
            "https://arxiv.org/abs/2612.19411"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-c1-26ab62c3": {
      "event_id": "evt-20261216-c1-26ab62c3",
      "canonical_title": "PD 分离下 MoE Decode 互联耗时全链路归因：从晶圆级系统到横向扩展集群",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "针对 PD 分离的 MoE Decode 场景，提出逐节点墙上时间归因框架并在晶圆级（SoW）至集群级互联上仿真 DeepSeek-V3，定量揭示小 batch 受延迟/访存主导、大 batch 受带宽/显存主导的切换规律及共享专家串行瓶颈。",
      "key_facts": [
        "以微基准与生产数据校准的离散事件仿真器复现 DeepSeek-V3 等 5 个 MoE 模型 Decode，覆盖 2 TB/s 晶圆级互联（SoW）、NVL72 机柜与 32 卡集群",
        "在 2 TB/s SoW 上吞吐跨越 2.0–167 ktoken/s，小 batch 受链路延迟与访存主导，仅大 batch 才受限于带宽与显存",
        "提出三项系统优化杠杆：复制常驻共享专家消除串行瓶颈、按集群规模选型路由通信原语、用 Speculative Decoding 摊薄通信延迟"
      ],
      "paper_deep_dive": {
        "core_method": "提出逐节点时间归因框架（boundness），将墙上时间拆解为计算、访存、网络传输、网络延迟与同步五项，并结合微基准与生产数据校准离散事件网络仿真器，在 SoW、NVL72 机柜与 32 卡集群尺度回放 DeepSeek-V3（256 路由专家）等 5 个 MoE 模型的 Decode。",
        "key_metrics": "2 TB/s SoW 互联下实现 2.0 至 167 ktoken/s 吞吐；量化 DeepSeek-V3 在 32 卡集群、NVL72 机柜与 SoW 三种并行规模下的延迟/带宽瓶颈切换规律。",
        "open_source": "未提及专属开源代码（文中引用 DeepEP、DeepGEMM、FlashMLA 等开源算子基线）。",
        "pain_point": "PD 分离架构下 MoE Decode 算力密度低且高度依赖 EP All-to-All 通信，传统“计算 vs 通信”二分法无法区分究竟受限于链路延迟、带宽还是同步串行。"
      },
      "l1_verdict": "纠正“加带宽就能加速小 batch MoE Decode”的集群选型误区，给出的共享专家多副本去串行化与 Speculative Decoding 摊薄通信延迟方案可直接指导 PD 分离 MoE 推理集群调优。",
      "tech_tags": [
        "MoE Decode",
        "PD 分离",
        "EP All-to-All",
        "DeepSeek-V3"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.24012"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "PD 分离下 MoE Decode 互联耗时全链路归因：从晶圆级系统到横向扩展集群",
          "summary": "针对 PD 分离的 MoE Decode 场景，提出逐节点墙上时间归因框架并在晶圆级（SoW）至集群级互联上仿真 DeepSeek-V3，定量揭示小 batch 受延迟/访存主导、大 batch 受带宽/显存主导的切换规律及共享专家串行瓶颈。",
          "urls": [
            "https://arxiv.org/abs/2612.24012"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-c2-323665f1": {
      "event_id": "evt-20261216-c2-323665f1",
      "canonical_title": "ArtRL：面向 Agentic RL 的在线自适应任务重写与盲写 Verifier 范式",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "Meta 与伯克利提出在线自适应重写任务的 Agentic RL 范式 ArtRL，异步重写任务四要素并解耦 Verifier 盲写以解决全对/全错梯度枯竭。仅用 1,235 个种子任务纯 RL 训练，将 Qwen3.5-9B 在 Terminal-Bench 2.1 刷至 40.2% SOTA。",
      "key_facts": [
        "根据 Rollout 轨迹异步重写指令、环境、参考解与校验器，零额外墙上时间开销持续维持有效训练梯度",
        "双层任务记忆动态校准难度，并由独立 Agent 在不看参考解的情况下盲写 Verifier，有效防止奖励作弊",
        "无 SFT 纯 RL 下将 Qwen3.5-9B 的 Terminal-Bench 2.1 从 22.2% 提至 40.2%，增幅超过固定任务 RL（31.0%）两倍"
      ],
      "paper_deep_dive": {
        "core_method": "由编码 Agent 分析无梯度任务轨迹并自适应重写任务四要素（指令、环境、参考解、校验器）；引入双层记忆校准难度，采用盲写 Verifier 解耦校验逻辑，并通过异步刷新与 RL 并行执行。",
        "key_metrics": "仅 1,235 个种子任务纯 RL（无 SFT）训练，Qwen3.5-9B 在 Terminal-Bench 2.1 从 22.2% 升至 40.2%（固定任务 RL 仅 31.0%），创该尺寸开源 SOTA。",
        "open_source": "已开源：https://github.com/facebookresearch/ArtRL",
        "pain_point": "长程 Agentic RL 中固定任务集随策略变强出现大量全对样本，过难或损坏任务则全错，导致有效梯度信号枯竭与性能早早触顶。"
      },
      "l1_verdict": "已开源的高复用 Agentic RL 范式：盲写 Verifier 防作弊与异步任务刷新零延迟接入现有训练流水线，在 9B 级开源 Coding/Terminal Agent 上验证了超两倍的纯 RL 增益。",
      "tech_tags": [
        "Agentic RL",
        "Online Curriculum",
        "Coding Agent",
        "Terminal-Bench"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.21970",
        "https://github.com/facebookresearch/ArtRL"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "PICK",
          "headline": "ArtRL：面向 Agentic RL 的在线自适应任务重写与盲写 Verifier 范式",
          "summary": "Meta 与伯克利提出在线自适应重写任务的 Agentic RL 范式 ArtRL，异步重写任务四要素并解耦 Verifier 盲写以解决全对/全错梯度枯竭。仅用 1,235 个种子任务纯 RL 训练，将 Qwen3.5-9B 在 Terminal-Bench 2.1 刷至 40.2% SOTA。",
          "urls": [
            "https://arxiv.org/abs/2612.21970",
            "https://github.com/facebookresearch/ArtRL"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-c2-e59ad7a5": {
      "event_id": "evt-20261216-c2-e59ad7a5",
      "canonical_title": "Tokenomics 1：LLM Decode 阶段的 Roofline 极限、KV Cache 经济学与 API 定价反演",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "从第一性原理建立 LLM Decode 阶段 Roofline 与 KV Cache 经济学模型（涵盖 TP/EP/PP 并行开销），推导出 MoE 临界 Batch Size 与单 token KV Cache 内存上限，并实证揭示主流模型在 128K 上下文下的 KV 访存瓶颈。",
      "key_facts": [
        "稀疏度为 S 的 MoE 模型 Decode 临界 Batch Size 约为 300S，在超长上下文下受内存制约无法达到算力受限区",
        "100B 激活参数在 200K 上下文下的单 token KV Cache 理论上限约 3.3 kB，现有架构普遍大幅超限",
        "5 个 Full/Latent-Attention 模型在 128K 上下文下 KV 超上限 24–170x，而混合线性注意力仅超约 5x"
      ],
      "paper_deep_dive": {
        "core_method": "将 Decode 拆解为权重访存、KV Cache 访存与算力三项构建涵盖 TP/EP/PP 并行开销的 Roofline 模型，依据激活参数量、层数与长上下文预算推导单 token KV Cache 字节上限，并反演 API 定价与参数规模映射关系。",
        "key_metrics": "MoE 临界 Batch Size 约 300S；100B 激活参数 @ 200K 上下文 KV 上限约 3.3 kB/token；5 个模型 128K 下超限 24–170x；混合线性注意力超约 5x；定价反推参数量误差 2.5–12x。",
        "open_source": "理论分析与实证研究，物料未提供代码仓库。",
        "pain_point": "业界缺乏统一的 LLM 推理延迟与成本第一性原理框架，且难以量化长上下文 KV Cache 访存带宽/容量极限及 API 定价背后的实际模型规模。"
      },
      "l1_verdict": "推理系统与模型选型的硬核定量基线：清晰划出 MoE 批处理拐点与超长上下文下混合线性注意力相对 Full/Latent Attention 的 5–30 倍 KV Cache 经济性优势。",
      "tech_tags": [
        "Roofline",
        "KV Cache",
        "MoE",
        "TP/EP/PP",
        "Inference Economics"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.19087"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "Tokenomics 1：LLM Decode 阶段的 Roofline 极限、KV Cache 经济学与 API 定价反演",
          "summary": "从第一性原理建立 LLM Decode 阶段 Roofline 与 KV Cache 经济学模型（涵盖 TP/EP/PP 并行开销），推导出 MoE 临界 Batch Size 与单 token KV Cache 内存上限，并实证揭示主流模型在 128K 上下文下的 KV 访存瓶颈。",
          "urls": [
            "https://arxiv.org/abs/2612.19087"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-a2-3d19e24e": {
      "event_id": "evt-20261216-a2-3d19e24e",
      "canonical_title": "FlashInfer 融合 SM90 DeepSeek FP8 MoE 前置量化并缩减 Workspace",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "FlashInfer 针对 SM90 DeepSeek FP8 Block-Scale MoE 融合 FC1/FC2 前置 1x128 激活量化并切换 CUTLASS 算子路径，消除两次独立量化 Kernel 启动且大幅压缩临时显存开销。",
      "key_facts": [
        "将 FC1 与 FC2 前置 1x128 FP8 量化分别并入行扩展与激活 Kernel，省去两次独立量化 Kernel 启动。",
        "切换至 CUTLASS FP8 块缩放（Block-Scale）GEMM 算子路径，复用显存空间仅保留 FP8 数据及缩放因子。",
        "GH200 冷 L2 实测（E=256, top_k=8）：M=1/256/512 分别提速 1.06x、1.11x 与 1.23x。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "移植自 TensorRT-LLM 的成熟算子融合路径，GH200 中大 Batch 下实测提速达 23% 且显著降低 MoE Workspace 显存。",
      "tech_tags": [
        "FlashInfer",
        "SM90",
        "FP8",
        "MoE",
        "CUTLASS",
        "算子融合"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10814"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "FlashInfer 融合 SM90 DeepSeek FP8 MoE 前置量化并缩减 Workspace",
          "summary": "FlashInfer 针对 SM90 DeepSeek FP8 Block-Scale MoE 融合 FC1/FC2 前置 1x128 激活量化并切换 CUTLASS 算子路径，消除两次独立量化 Kernel 启动且大幅压缩临时显存开销。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10814"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-a1-7cfe6ca6": {
      "event_id": "evt-20261216-a1-7cfe6ca6",
      "canonical_title": "TensorRT-LLM 作为 RL Rollout 引擎在 Vera Rubin 创下 MLPerf v6.1 GRPO 最快纪录",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "NVIDIA 在 MLPerf Training v6.1 GRPO 基准中，采用 TensorRT-LLM 作为 RL Rollout 引擎，在 Vera Rubin 56/64/1,024 GPU 规模下均获最快训练时间，验证了高吞吐在线推理对后训练加速的价值。",
      "key_facts": [
        "在 Vera Rubin 56、64 与 1,024 GPU 规模下刷新 MLPerf v6.1 GRPO 基准最快训练时间。",
        "针对 RL 工作流原生支持 in-flight 权重更新，减少训练与 Rollout 切换停顿。",
        "提供生成暂停/恢复（pause/resume）及面向 Agentic 训练的专用控制 API。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "推理引擎正加速向 RL 后训练基础设施延伸，in-flight 权重同步与生成暂停/恢复已成大规模 Rollout 标配能力。",
      "tech_tags": [
        "TensorRT-LLM",
        "MLPerf",
        "RL Rollout",
        "GRPO",
        "Vera Rubin"
      ],
      "source_urls": [
        "https://developer.nvidia.com/blog/nvidia-tensorrt-llm-delivers-fastest-mlperf-v6-1-rl-training-on-nvidia-vera-rubin/"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "TensorRT-LLM 作为 RL Rollout 引擎在 Vera Rubin 创下 MLPerf v6.1 GRPO 最快纪录",
          "summary": "NVIDIA 在 MLPerf Training v6.1 GRPO 基准中，采用 TensorRT-LLM 作为 RL Rollout 引擎，在 Vera Rubin 56/64/1,024 GPU 规模下均获最快训练时间，验证了高吞吐在线推理对后训练加速的价值。",
          "urls": [
            "https://developer.nvidia.com/blog/nvidia-tensorrt-llm-delivers-fastest-mlperf-v6-1-rl-training-on-nvidia-vera-rubin/"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-c1-46303035": {
      "event_id": "evt-20261216-c1-46303035",
      "canonical_title": "OpenAI 披露 GPT-6 Cyber 动态怪异机编程：AI 实时驱动堆内存利用与 CVE-2026-123007 披露",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "OpenAI 披露利用 GPT-6 Cyber 实施“动态怪异机编程”，在测试中结合目标源码与实时堆内存反馈动态调整 Payload，对高负载 NGINX HTTP/2 漏洞实现 100% 稳定代码执行，并推动 CVE-2026-123007 修复。",
      "key_facts": [
        "结合实时堆内存读取与源码上下文推理，在重负载下 100% 达成代码执行，而硬编码传统 Exploit 全部失败",
        "推动确认并披露 NGINX HTTP/2 漏洞 CVE-2026-123007，官方已在 1.31.9 与 1.30.7 版本中修复",
        "指出推理模型擅长串联 SQL 注入与密码重置令牌等跨模块微小缺陷，迫使安全团队重估高难度漏洞可利用性"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "首次实证推理模型结合实时堆状态反馈可突破传统静态 Exploit 的高并发环境限制；线上使用 NGINX HTTP/2 的基础设施团队需立即核查并升级至 1.31.9 或 1.30.7 修复版本。",
      "tech_tags": [
        "AI Security",
        "GPT-6 Cyber",
        "Exploit Generation",
        "OpenAI"
      ],
      "source_urls": [
        "https://openai.com/index/dynamic-weird-machine-programming"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "OpenAI 披露 GPT-6 Cyber 动态怪异机编程：AI 实时驱动堆内存利用与 CVE-2026-123007 披露",
          "summary": "OpenAI 披露利用 GPT-6 Cyber 实施“动态怪异机编程”，在测试中结合目标源码与实时堆内存反馈动态调整 Payload，对高负载 NGINX HTTP/2 漏洞实现 100% 稳定代码执行，并推动 CVE-2026-123007 修复。",
          "urls": [
            "https://openai.com/index/dynamic-weird-machine-programming"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-a1-ea8fef79": {
      "event_id": "evt-20261216-a1-ea8fef79",
      "canonical_title": "vLLM 多机 PD 分离扩展 Kimi K3.1 Pro 至 AMD MI355X，单位成本吞吐提升最高 48.4%",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "vLLM 公布在 AMD Instinct MI355X 上通过多节点 PD 分离部署 Kimi K3.1 Pro 的基准实测，单位美元吞吐达 63.1M tokens，单用户生成速度达 335 tok/s，性价比相比单节点提升 21.9%–48.4%。",
      "key_facts": [
        "采用多节点 PD 分离架构部署 Kimi K3.1 Pro，硬件平台为 AMD Instinct MI355X。",
        "单位成本吞吐达到 63.1M tok/$，较单节点部署提升 21.9% 至 48.4%。",
        "实测单用户解码速率达到 335 tok/s/user，验证了非 NVIDIA 集群的大模型高性价比服务能力。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "在非 CUDA 生态跑通多机 PD 分离并给出明确 63.1M tok/$ 收益，是异构算力与多云服务选型的关键量化基准。",
      "tech_tags": [
        "vLLM",
        "PD 分离",
        "AMD MI355X",
        "Kimi K3.1 Pro",
        "多机推理"
      ],
      "source_urls": [
        "https://vllm.ai/blog/2026-12-16-kimi-k31-pro-di-mi355x"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "vLLM 多机 PD 分离扩展 Kimi K3.1 Pro 至 AMD MI355X，单位成本吞吐提升最高 48.4%",
          "summary": "vLLM 公布在 AMD Instinct MI355X 上通过多节点 PD 分离部署 Kimi K3.1 Pro 的基准实测，单位美元吞吐达 63.1M tokens，单用户生成速度达 335 tok/s，性价比相比单节点提升 21.9%–48.4%。",
          "urls": [
            "https://vllm.ai/blog/2026-12-16-kimi-k31-pro-di-mi355x"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261216-c2-4d59ae77": {
      "event_id": "evt-20261216-c2-4d59ae77",
      "canonical_title": "SpeCo：统一离线训练与 RL 在线共训的 Speculative Decoding 框架",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-16",
      "last_active_date": "2026-12-16",
      "summary": "提出统一 Speculative Decoding 训练框架 SpeCo，支持离线异步训练与 RL 在线共训。通过复用 RL old-policy 前向特征并在 Rollout 空闲窗口异步更新 Drafter，在 Qwen3-8B 上含在线适配开销仍实现 GPU Rollout 2.80x 与端到端训练步 1.50x 加速。",
      "key_facts": [
        "在线共训直接复用 RL old-policy 前向传播采集目标特征，消除额外前向计算开销",
        "利用 Rollout 空闲窗口异步更新 Drafter 权重，并配合接受率引导控制兼容同步与异步 RL",
        "含全部在线适配开销，Qwen3-8B 在 GPU 上实现 Rollout 2.80x、训练步 1.50x 加速；NPU 上达 Rollout 2.68x、训练步 1.58x"
      ],
      "paper_deep_dive": {
        "core_method": "离线阶段采用异步执行与基于引用的特征传递解耦特征生成与优化；RL 在线共训直接复用 old-policy 前向传播捕获目标特征，结合接受率引导控制、协同权重发布及 Rollout 空闲窗口异步更新隐藏适配开销。",
        "key_metrics": "Qwen3-8B（含全部在线适配开销）：GPU Rollout 提速 2.80x、端到端训练步提速 1.50x；NPU Rollout 提速 2.68x、端到端提速 1.58x；离线训练达到主流接受长度。",
        "open_source": "物料未提供开源仓库链接。",
        "pain_point": "新基座模型通常需单独训练 Speculative Decoding 的 Draft Model，且 RL 训练期间策略高频更新会导致固定 Drafter 接受率迅速衰减。"
      },
      "l1_verdict": "直接打通 Speculative Decoding 与高频策略更新 RL 训练的协同瓶颈，复用 old-policy 特征与 Rollout 空闲窗口的设计可直接集成进现有 RL 引擎提升 Rollout 吞吐。",
      "tech_tags": [
        "Speculative Decoding",
        "RL Rollout",
        "Inference Acceleration",
        "NPU"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.23918"
      ],
      "timeline": [
        {
          "date": "2026-12-16",
          "badge": "NEW",
          "headline": "SpeCo：统一离线训练与 RL 在线共训的 Speculative Decoding 框架",
          "summary": "提出统一 Speculative Decoding 训练框架 SpeCo，支持离线异步训练与 RL 在线共训。通过复用 RL old-policy 前向特征并在 Rollout 空闲窗口异步更新 Drafter，在 Qwen3-8B 上含在线适配开销仍实现 GPU Rollout 2.80x 与端到端训练步 1.50x 加速。",
          "urls": [
            "https://arxiv.org/abs/2612.23918"
          ]
        }
      ],
      "created_at": "2026-12-16T03:13:13.531515+00:00",
      "updated_at": "2026-12-31T01:10:16.535537+00:00"
    },
    "evt-20261215-a3-539002b1": {
      "event_id": "evt-20261215-a3-539002b1",
      "canonical_title": "OpenAI Agents SDK for Python v1.0.0-alpha.7：强化沙箱提权审批并扩展 Code Mode 与 Temporal 编排",
      "primary_l1": "L1-A",
      "primary_l2": "A3",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "OpenAI Agents SDK v1.0.0-alpha.7 为 Code Mode 新增存储式 Responses 支持与工具参数流式进度，扩展 Temporal 并发子任务与工具检索，并收紧命令提权审批及 MCP 响应校验。",
      "key_facts": [
        "Breaking Change：命令提权重试会复用 call_id 与命令文本但生成新 approval_id，严禁按 call_id 缓存审批结果。",
        "Code Mode 支持存储式 Responses、排除指定函数及参数流式进度输出；Temporal 适配器新增并发子任务与工具目录检索。",
        "SDK 可在转换前拦截成功的 MCP 响应；Codex 后端默认不限调用轮次，生产部署须显式传入 max_turns（如 max_turns=10）。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "升级前须排查是否按 call_id 缓存了提权审批以防沙箱越权，同时为 Codex 后端显式设置 max_turns 防止死循环失控。",
      "tech_tags": [
        "OpenAI Agents SDK",
        "Code Mode",
        "Temporal",
        "MCP",
        "Sandbox Security"
      ],
      "source_urls": [
        "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "OpenAI Agents SDK for Python v1.0.0-alpha.7：强化沙箱提权审批并扩展 Code Mode 与 Temporal 编排",
          "summary": "OpenAI Agents SDK v1.0.0-alpha.7 为 Code Mode 新增存储式 Responses 支持与工具参数流式进度，扩展 Temporal 并发子任务与工具检索，并收紧命令提权审批及 MCP 响应校验。",
          "urls": [
            "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-c2-f00af7ed": {
      "event_id": "evt-20261215-c2-f00af7ed",
      "canonical_title": "Millrace：面向投机解码 Draft 模型的高效流水线训练系统",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "针对投机解码 Draft 模型训练中中间特征存储爆炸与在线重算阻塞难题，提出基于采样器前瞻重放的流水线系统 Millrace，在 Qwen3-8B 上将特征准备与 Draft 训练总耗时降低 40.5%–57.6%。",
      "key_facts": [
        "预重放采样器以提前暴露样本复用需求，利用独立 HBM 中继缓存池解耦特征生产与训练消费。",
        "基于复用价值动态决策特征常驻或重算，并联合调度竞争操作与不同训练阶段的设备切分策略。",
        "92B 模型 250B Token 全量特征达 7.68 PB；Millrace 在 Qwen3-8B 8K+ 场景将总耗时降低 40.5%–57.6%。"
      ],
      "paper_deep_dive": {
        "core_method": "提前重放配置好的采样器获取样本访问与复用序列，通过独立 HBM 中继池解耦并按需常驻高复用特征，联合优化驻留/重算权衡与设备切分策略。",
        "key_metrics": "Qwen3-8B 在 8K 及以上上下文训练中，特征准备与 Draft 训练总耗时减少 40.5%–57.6%。",
        "open_source": "论文摘要未提及开源代码",
        "pain_point": "EAGLE 类 Draft 模型依赖目标大模型中间特征，全量落盘存储成本极高（92B 模型 250B Token 达 7.68 PB），而实时在线生成又会严重阻塞训练端。"
      },
      "l1_verdict": "利用采样序可预测性构建独立 HBM 特征中继池，解决 EAGLE 类投机解码 Draft 训练中 PB 级中间特征 IO 与在线重算阻塞难题，长上下文训练降本显著。",
      "tech_tags": [
        "Speculative Decoding",
        "Training Pipeline",
        "HBM",
        "Inference Acceleration"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.17468"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "Millrace：面向投机解码 Draft 模型的高效流水线训练系统",
          "summary": "针对投机解码 Draft 模型训练中中间特征存储爆炸与在线重算阻塞难题，提出基于采样器前瞻重放的流水线系统 Millrace，在 Qwen3-8B 上将特征准备与 Draft 训练总耗时降低 40.5%–57.6%。",
          "urls": [
            "https://arxiv.org/abs/2612.17468"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-a2-b0d3b4db": {
      "event_id": "evt-20261215-a2-b0d3b4db",
      "canonical_title": "FlashInfer 新增实验性 MOSCA MegaMoE 后端（SM100 FP8 × FP4）",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "FlashInfer 为 MoE EP 新增实验性实测寻优后端 MOSCA，引入 SM100 FP8 × FP4 MegaMoE 算子，已在 8× B200 上完成 DeepSeek-V4-Pro MoE 层的多卡并行验证。",
      "key_facts": [
        "MOSCA 基于模型实际配置实测调优底层算子与启动参数，仅在输出数值一致且确认提速时替换默认实现。",
        "首批集成 DeepGEMM 的 SM100 FP8 × FP4 算子，覆盖 TP8/EP8 与 DP8+EP8 两种并行布局（亦通过 4 卡与 1 卡测试）。",
        "内置配置目录登记已验证的形状与并行规格，运行时配置落入未验证区间时仅触发一次告警提示。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "将 Blackwell（8× B200）FP8 × FP4 混合精度 MoE 与实测寻优机制落地为可复现的 EP 后端，为 DeepSeek-V4-Pro 等超大 MoE 提供了低比特提速路径。",
      "tech_tags": [
        "FlashInfer",
        "MoE",
        "EP",
        "SM100",
        "FP8",
        "FP4",
        "B200"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/9400"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "FlashInfer 新增实验性 MOSCA MegaMoE 后端（SM100 FP8 × FP4）",
          "summary": "FlashInfer 为 MoE EP 新增实验性实测寻优后端 MOSCA，引入 SM100 FP8 × FP4 MegaMoE 算子，已在 8× B200 上完成 DeepSeek-V4-Pro MoE 层的多卡并行验证。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/9400"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-b1-b7ece823": {
      "event_id": "evt-20261215-b1-b7ece823",
      "canonical_title": "TorchTitan 支持按 CP 维度切分词表，64 卡峰值显存直降 11.3 GiB",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "TorchTitan 新增基于 Context Parallelism（CP）维度的词表并行机制，将 Token Embedding 与 lm_head 按 CP 切分，在 64 卡基准上降低 Step-1 峰值显存 11.3 GiB 并提速 1.9%。",
      "key_facts": [
        "此前 FSDP2+CP 会在内存峰值处全量聚合 lm_head 权重与 FP32 梯度，202K×8K 词表瞬时占约 15 GiB。",
        "按 CP 切分后每个 Rank 仅需 AllGather 1/CP 的权重与梯度分片，消除多卡冗余显存。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "消除了 FSDP2+CP 长上下文训练下大词表 lm_head 显存放大数倍的痛点，64 卡实测降显存 11.3 GiB 且无性能回退，长序列大词表配方建议跟进合入。",
      "tech_tags": [
        "TorchTitan",
        "Context Parallelism",
        "FSDP2",
        "词表并行",
        "显存优化"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6134",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6134"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "TorchTitan 支持按 CP 维度切分词表，64 卡峰值显存直降 11.3 GiB",
          "summary": "TorchTitan 新增基于 Context Parallelism（CP）维度的词表并行机制，将 Token Embedding 与 lm_head 按 CP 切分，在 64 卡基准上降低 Step-1 峰值显存 11.3 GiB 并提速 1.9%。",
          "urls": [
            "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6134",
            "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6134"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-c2-afa6a49b": {
      "event_id": "evt-20261215-c2-afa6a49b",
      "canonical_title": "LIGER：基于分组执行与精排的低比特索引稀疏注意力加速系统",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "针对学习型稀疏注意力（如 DeepSeek-V3.2）索引阶段的全前缀扫描开销，提出分阶段低比特检索器 LIGER，在 128K 上下文实现 6.74× Prefill 选路加速与最高 1.67× 端到端推理提速。",
      "key_facts": [
        "Prefill 阶段通过 Query/Head 分组与低比特打分筛选候选池，再以原生索引器逐 Query 精排。",
        "Decode 阶段结合低比特分桶（Score Bins）与原生 FP8 打分，并通过 Kernel Fusion 与共享存储压低访存带宽。",
        "DeepSeek-V3.2 128K 实测检索召回率达 98.34%，DeepSeek-V3.2 与 GLM-5.2 下游指标降幅多在 1 个百分点以内。"
      ],
      "paper_deep_dive": {
        "core_method": "按 Prefill（分组低比特初筛+原生精排）与 Decode（低比特分桶+原生 FP8 打分）差异化设计稀疏索引流水线，配合操作数复用与 Kernel Fusion 压缩显存带宽开销。",
        "key_metrics": "DeepSeek-V3.2 128K 上下文：Prefill 选路加速 6.74×（召回率 98.34%），端到端最高提速 1.67×；DeepSeek-V3.2 与 GLM-5.2 下游多数指标下降 <1 个百分点。",
        "open_source": "论文摘要未提及开源代码",
        "pain_point": "学习型稀疏注意力虽削减了注意力计算量，但其前置索引器在长上下文下仍需全前缀扫描，制约 Prefill 与 Decode 端到端收益。"
      },
      "l1_verdict": "针对 DeepSeek-V3.2 等学习型稀疏注意力的索引器瓶颈实施 Prefill/Decode 分治加速，128K 上下文端到端提速 1.67× 且精度损失可控，工程落地性极强。",
      "tech_tags": [
        "Sparse Attention",
        "Inference Acceleration",
        "Long Context",
        "Kernel Fusion",
        "FP8"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.17562"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "LIGER：基于分组执行与精排的低比特索引稀疏注意力加速系统",
          "summary": "针对学习型稀疏注意力（如 DeepSeek-V3.2）索引阶段的全前缀扫描开销，提出分阶段低比特检索器 LIGER，在 128K 上下文实现 6.74× Prefill 选路加速与最高 1.67× 端到端推理提速。",
          "urls": [
            "https://arxiv.org/abs/2612.17562"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-a1-ad857449": {
      "event_id": "evt-20261215-a1-ad857449",
      "canonical_title": "TensorRT-LLM 默认启用 DeepSeek-V4.1 PrimTS 稀疏 MLA，变更 FP8 布局并引入 PD 分离约束",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "TensorRT-LLM 为 DeepSeek-V4.1 引入 PrimTS 稀疏 MLA 并设为 Blackwell/Rubin 默认后端，同时变更显式 FP8 布局语义并明确 PD 分离场景的双端布局强一致约束。",
      "key_facts": [
        "SM100/SM103/SM107 默认切换至 PrimTS 稀疏 MLA，若需切回旧后端须显式通过环境变量回退原生实现。",
        "显式 fp8 改为选择 512 字节无尾部对齐的 unit-scale E4M3 布局，与 auto/bfloat16 的 528 字节不同。",
        "PD 分离部署时 Prefill 与 Decode 实例必须使用相同滑动窗口注意力（SWA）布局，传输端不做转换且暂无运行时拦截提示。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "涉及默认稀疏 MLA 后端切换、FP8 内存布局变更及无运行时拦截的 PD 分离强约束，升级 DeepSeek-V4.1 集群前务必核查配置与双端布局一致性。",
      "tech_tags": [
        "TensorRT-LLM",
        "DeepSeek-V4.1",
        "Sparse MLA",
        "PD 分离",
        "FP8",
        "Blackwell"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/22659"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "TensorRT-LLM 默认启用 DeepSeek-V4.1 PrimTS 稀疏 MLA，变更 FP8 布局并引入 PD 分离约束",
          "summary": "TensorRT-LLM 为 DeepSeek-V4.1 引入 PrimTS 稀疏 MLA 并设为 Blackwell/Rubin 默认后端，同时变更显式 FP8 布局语义并明确 PD 分离场景的双端布局强一致约束。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/22659"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-c2-e39d7a12": {
      "event_id": "evt-20261215-c2-e39d7a12",
      "canonical_title": "PRO-KV：面向全层 KV Cache 量化的 Pre-RoPE 偏置消除方法",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T2",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "揭示全层 KV Cache 量化（如 vLLM TurboQuant、int4）导致模型崩盘的根因是 Key 向量存在全局共享偏置，提出免训练的 Pre-RoPE 均值消除方案 PRO-KV，在不改缓存格式下全面恢复多族模型长文本精度。",
      "key_facts": [
        "全层低比特 KV 量化（vLLM TurboQuant k3v4 / int4）使 Qwen2.5-7B 在 GSM8K 准确率从 80% 跌至 0%。",
        "每请求在线估计 Prompt Key 均值，在 RoPE 之前减除并在注意力计算时精确加回，零校准且兼容现有缓存格式。",
        "在 256K 上下文内将 Qwen3-4B（TurboQuant）AIME 成绩从 1/60 拉回至 38/60，并证实 Post-RoPE 去均值反降精度。"
      ],
      "paper_deep_dive": {
        "core_method": "基于当前请求 Prompt 在线计算 Key 均值，于 RoPE 旋转位置编码前减去该偏置并在注意力计算阶段精确加回，无需重训或修改 KV Cache 存储格式。",
        "key_metrics": "覆盖 6 个模型家族与最高 256K 上下文：Qwen3-4B 在 TurboQuant 下 AIME 从 1/60 恢复至 38/60；精度持平或优于 vLLM 保留 4 层 FP16 的折中方案。",
        "open_source": "论文摘要未提及开源代码",
        "pain_point": "全层启用 KV Cache 低比特量化（int4/k3v4/q4_0）时，Key 向量携带的跨 Token 共享大偏置占满量化动态范围，导致推理精度归零。"
      },
      "l1_verdict": "精准定位全层 KV Cache 低比特量化崩盘的 Pre-RoPE 偏置根因，零训练且不改缓存格式即可大幅挽回精度，可直接作为 vLLM/llama.cpp 推理引擎补丁评估合入。",
      "tech_tags": [
        "KV Cache",
        "Quantization",
        "RoPE",
        "vLLM",
        "llama.cpp"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.19709"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "PICK",
          "headline": "PRO-KV：面向全层 KV Cache 量化的 Pre-RoPE 偏置消除方法",
          "summary": "揭示全层 KV Cache 量化（如 vLLM TurboQuant、int4）导致模型崩盘的根因是 Key 向量存在全局共享偏置，提出免训练的 Pre-RoPE 均值消除方案 PRO-KV，在不改缓存格式下全面恢复多族模型长文本精度。",
          "urls": [
            "https://arxiv.org/abs/2612.19709"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-c1-ac4c0a1c": {
      "event_id": "evt-20261215-c1-ac4c0a1c",
      "canonical_title": "OpenAI 发布 Skydive：基于实时音视频流的 macOS 桌面级 Computer Use 交互系统",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "OpenAI 在 ChatGPT macOS 客户端推出 Skydive，用连续桌面视频流和原生 Audio Token 流取代传统截图-动作串行循环，搭载 GPT-6.1 Terra 实现跨应用实时操控，响应速度较现有方案最高提升 26×。",
      "key_facts": [
        "推理栈重构：端到端流式传输桌面视频与原生 Audio Token，默认/极速档响应速度分别达原方案的 17× 与 26×。",
        "OSWorld 2.1 基准测试显示任务成功率与 GPT-6.1 Terra 原方案持平，端到端耗时大幅缩短。",
        "安全与隐私：前置实时安全护栏可在动作执行前拦截违规输出，不留存屏幕音视频仅保留文本记录。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "以全双工实时音视频流取代离散截图轮询实现最高 26× 加速，标志着桌面 Computer Use 跨过延迟可用性门槛，但强依赖原生多模态流式推理栈支持。",
      "tech_tags": [
        "Computer Use",
        "Multimodal Streaming",
        "OpenAI",
        "Real-time Agent",
        "Safety Guardrails"
      ],
      "source_urls": [
        "https://openai.com/index/meet-skydive"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "OpenAI 发布 Skydive：基于实时音视频流的 macOS 桌面级 Computer Use 交互系统",
          "summary": "OpenAI 在 ChatGPT macOS 客户端推出 Skydive，用连续桌面视频流和原生 Audio Token 流取代传统截图-动作串行循环，搭载 GPT-6.1 Terra 实现跨应用实时操控，响应速度较现有方案最高提升 26×。",
          "urls": [
            "https://openai.com/index/meet-skydive"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-a2-6dde77dc": {
      "event_id": "evt-20261215-a2-6dde77dc",
      "canonical_title": "FlashInfer 为 CUTLASS 与 TRT-LLM MoE 算子新增 CUDA Graph 动态有效 Token 裁剪",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "FlashInfer 为 CUTLASS 与 TRT-LLM MoE 算子新增设备端有效 Token 计数及 FP32 直出能力，避免 CUDA Graph 固定缓存下扫描尾部无效填充行，GB300 实测算子耗时大幅下降。",
      "key_facts": [
        "GB300 实测在 65,536 行固定缓存仅 320 个有效 Token 时，MXFP8 MoE 耗时由全量扫描的 816 µs 降至 74 µs。",
        "通过设备端单元素 int32 张量传入实时有效行数，使路由、激活与汇聚阶段均跳过尾部无效填充行，无需 Host 同步。",
        "支持在 MoE 汇聚阶段直接输出 FP32 结果（TRT-LLM 侧覆盖 FP8 块缩放与 BF16 算子），消除跨卡规约前的二次拷贝。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击 EP 联用 CUDA Graph 时小 Batch Decode 的固定缓冲空转痛点，零 Host 同步实现 10 倍级单算子加速，高并发 MoE 服务建议优先跟进。",
      "tech_tags": [
        "FlashInfer",
        "CUTLASS",
        "TRT-LLM",
        "MoE",
        "CUDA Graph",
        "MXFP8",
        "EP"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/6784",
        "https://github.com/flashinfer-ai/flashinfer/pull/6783"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "FlashInfer 为 CUTLASS 与 TRT-LLM MoE 算子新增 CUDA Graph 动态有效 Token 裁剪",
          "summary": "FlashInfer 为 CUTLASS 与 TRT-LLM MoE 算子新增设备端有效 Token 计数及 FP32 直出能力，避免 CUDA Graph 固定缓存下扫描尾部无效填充行，GB300 实测算子耗时大幅下降。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/6784",
            "https://github.com/flashinfer-ai/flashinfer/pull/6783"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261215-b1-5623bfba": {
      "event_id": "evt-20261215-b1-5623bfba",
      "canonical_title": "TorchTitan RL 引入稀疏 XOR 增量权重同步，传输量降超 95%",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 9.2,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-15",
      "last_active_date": "2026-12-15",
      "summary": "TorchTitan 为 RL 训练器与推理生成器之间引入稀疏 XOR 增量权重同步机制，仅传输发生变化的权重分片，在 Qwen3.5-27B 上将单次同步传输量由 53.79 GB 降至 1.79–2.39 GB。",
      "key_facts": [
        "优化器单步仅改动约 2% 的 BF16 权重，稀疏 XOR 编解码可无损重构精确权重。",
        "生成器直接通过 RDMA 读取各训练 Rank 的增量头并合并拉取，无需中心控制器介入。",
        "若生成器因预取缓冲区错失前序推送，可自动回退全量读取以保障权重一致性。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击 RL 后训练 Trainer-to-Rollout 权重同步瓶颈，RDMA 无损增量拉取使 27B 模型单步传输锐减 95% 以上，高并发异步 RL 集群可重点跟进落地。",
      "tech_tags": [
        "TorchTitan",
        "RL 后训练",
        "权重同步",
        "RDMA",
        "增量传输"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/pull/6309",
        "https://github.com/pytorch/torchtitan/pull/6624",
        "https://github.com/pytorch/torchtitan/pull/6623",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6803",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6841",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Frl%2F6874",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6874"
      ],
      "timeline": [
        {
          "date": "2026-12-15",
          "badge": "NEW",
          "headline": "TorchTitan RL 引入稀疏 XOR 增量权重同步，传输量降超 95%",
          "summary": "TorchTitan 为 RL 训练器与推理生成器之间引入稀疏 XOR 增量权重同步机制，仅传输发生变化的权重分片，在 Qwen3.5-27B 上将单次同步传输量由 53.79 GB 降至 1.79–2.39 GB。",
          "urls": [
            "https://github.com/pytorch/torchtitan/pull/6309",
            "https://github.com/pytorch/torchtitan/pull/6624",
            "https://github.com/pytorch/torchtitan/pull/6623"
          ]
        }
      ],
      "created_at": "2026-12-15T03:08:12.972369+00:00",
      "updated_at": "2026-12-30T01:08:32.151613+00:00"
    },
    "evt-20261214-a1-da3c4284": {
      "event_id": "evt-20261214-a1-da3c4284",
      "canonical_title": "TensorRT-LLM 服务层新增 OpenAI Decisions 与 System One 结构化决策 API",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 7.1,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "TensorRT-LLM 在 trtllm-serve 中集成 /v1/decisions 与 /v1/systemone 文本决策接口，支持基于共享上下文批量提问并返回候选概率，适用于多分支分类、打分与结构化判定服务。",
      "key_facts": [
        "/v1/decisions 单次支持 1–400 个问题及 2–255 个候选项，按序返回判定与分数",
        "/v1/systemone 强制限制 32 MiB 请求体、64 层嵌套深度及 gzip/zstd 解压窗口上限",
        "仅在具备候选概率读出能力的生成服务（排除 gpt-oss）或专用 Embedding 服务挂载"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "适合多分支分类、风控与打分业务，单次共享上下文批量读出候选概率可显著节省重复 Prefill 算力，需注意 gpt-oss 架构暂不挂载该端点。",
      "tech_tags": [
        "TensorRT-LLM",
        "OpenAI-API",
        "Serving",
        "Decisions-API"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/22954"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "PICK",
          "headline": "TensorRT-LLM 服务层新增 OpenAI Decisions 与 System One 结构化决策 API",
          "summary": "TensorRT-LLM 在 trtllm-serve 中集成 /v1/decisions 与 /v1/systemone 文本决策接口，支持基于共享上下文批量提问并返回候选概率，适用于多分支分类、打分与结构化判定服务。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/22954"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-b1-70c5d4c9": {
      "event_id": "evt-20261214-b1-70c5d4c9",
      "canonical_title": "Megatron-LM 新增 Nemotron-3 与 3.5 全系列原生预训练配方",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.2,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "Megatron-LM 新增 Nemotron-3/3.5 从 4B 到 550B 参数的 H100/GB200 原生预训练配方，直接解析 Hugging Face 配置启动，摆脱外部 Bridge 套件依赖。",
      "key_facts": [
        "覆盖 Nano 4B、30B-A3B、Lightning、Super 120B-A12B 及 Ultra 550B-A55B",
        "预设多机 TP/PP/CP/EP 并行拓扑，如 Super 120B 采用 TP8/EP16",
        "配方直接解析 Hugging Face 模型配置生成，无需额外安装外部 Bridge 套件"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "将 4B 至 550B-A55B 的 Nemotron-3/3.5 并行拓扑收归原生实现并直读 Hugging Face 配置，可作为 H100/GB200 大集群 MoE 预训练的拓扑标定基准。",
      "tech_tags": [
        "Megatron-LM",
        "Nemotron-3.5",
        "MoE",
        "GB200",
        "H100"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10298"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "NEW",
          "headline": "Megatron-LM 新增 Nemotron-3 与 3.5 全系列原生预训练配方",
          "summary": "Megatron-LM 新增 Nemotron-3/3.5 从 4B 到 550B 参数的 H100/GB200 原生预训练配方，直接解析 Hugging Face 配置启动，摆脱外部 Bridge 套件依赖。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10298"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-a1-b39f685c": {
      "event_id": "evt-20261214-a1-b39f685c",
      "canonical_title": "TensorRT-LLM 支持投机采样与 ADP 并发模式下的 logprobs 输出",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 7.3,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "TensorRT-LLM 为开启 Attention 数据并行（ADP）的 Speculative Decoding 新增 logprobs 计算支持，实现主模型前向后逐 token 追加概率，并修复 Qwen3-Next 在多卡 TP 下的归约与预热断言问题。",
      "key_facts": [
        "单模型投机采样目前仅支持简单格式 logprobs=0；未支持的布局仅终止对应请求",
        "开启 logprobs 请求时自动回退离开贪心 CUDA Graph，不影响纯无 logprobs 批处理捕获",
        "Known Issue：Kimi K3 DFlash 与 MiniMax M3 Eagle3 暂不支持该特性"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "补齐 Speculative Decoding 在评测与业务中的 logprobs 刚需并修复 Qwen3-Next 多卡 TP 断言，但带 logprobs 请求会回退 CUDA Graph 且暂不支持 Kimi K3 DFlash 与 MiniMax M3 Eagle3。",
      "tech_tags": [
        "TensorRT-LLM",
        "Speculative-Decoding",
        "ADP",
        "CUDA-Graph",
        "Qwen3-Next"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/22982"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "PICK",
          "headline": "TensorRT-LLM 支持投机采样与 ADP 并发模式下的 logprobs 输出",
          "summary": "TensorRT-LLM 为开启 Attention 数据并行（ADP）的 Speculative Decoding 新增 logprobs 计算支持，实现主模型前向后逐 token 追加概率，并修复 Qwen3-Next 在多卡 TP 下的归约与预热断言问题。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/22982"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-b1-3a4b2c96": {
      "event_id": "evt-20261214-b1-3a4b2c96",
      "canonical_title": "Megatron-LM 修复多模态模型在 SP 下开启 MTP 投机采样的推理崩溃",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.4,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "Megatron-LM 修复视觉语言模型在 TP+SP 并行下启用 MTP 投机采样时的 CUDA Graph 预热张量维度不匹配错误，对齐单步推理与训练路径语义。",
      "key_facts": [
        "多模态模型为插入视觉 Token 禁用 Embedding 端 SP 切分，保留全长张量",
        "此前单步推理未对 Embedding 执行 Scatter，导致与 SP 切分隐状态拼接报错",
        "现统一在单步推理前向按需执行 SP Scatter，与 MTP 训练路径行为对齐"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "修复了 VLM 在 TP+SP 并行下开启 MTP 投机采样的 CUDA Graph 预热形状失配崩溃，打通多模态低延迟推理链路，建议相关团队及时跟进。",
      "tech_tags": [
        "Megatron-LM",
        "MTP",
        "Speculative Decoding",
        "Sequence Parallelism",
        "VLM"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10212"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "PICK",
          "headline": "Megatron-LM 修复多模态模型在 SP 下开启 MTP 投机采样的推理崩溃",
          "summary": "Megatron-LM 修复视觉语言模型在 TP+SP 并行下启用 MTP 投机采样时的 CUDA Graph 预热张量维度不匹配错误，对齐单步推理与训练路径语义。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10212"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-a1-334cf774": {
      "event_id": "evt-20261214-a1-334cf774",
      "canonical_title": "TensorRT-LLM 完成 gRPC 外部引擎服务栈收敛，移除旧版前端",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 7.5,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "TensorRT-LLM 将 trtllm-serve 的外部 gRPC 引擎路由统一收敛至标准 LLM 与 OpenAI 服务栈，移除过渡期 gRPC 前端与独立 detokenize 模块，净删减 3,374 行代码并保持 CLI 与接口完全兼容。",
      "key_facts": [
        "外部 gRPC 引擎通过代理直接复用标准服务链路，18 个文件净删 3,374 行代码",
        "新增 LoRA 配置与跳过 Tokenizer 初始化的快速失败校验，避免非法启动",
        "解耦 KV Cache 池所有权并统一注册引擎失联时的单次优雅停机信号"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "架构收口价值明确，外部 gRPC 引擎统一复用标准服务链路且保持 CLI 与接口兼容，升级后需留意新增的 LoRA 与 Tokenizer 初始化快速失败校验。",
      "tech_tags": [
        "TensorRT-LLM",
        "Serving",
        "gRPC",
        "OpenAI-API",
        "Refactoring"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/23772"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "NEW",
          "headline": "TensorRT-LLM 完成 gRPC 外部引擎服务栈收敛，移除旧版前端",
          "summary": "TensorRT-LLM 将 trtllm-serve 的外部 gRPC 引擎路由统一收敛至标准 LLM 与 OpenAI 服务栈，移除过渡期 gRPC 前端与独立 detokenize 模块，净删减 3,374 行代码并保持 CLI 与接口完全兼容。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/23772"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-a2-90049f33": {
      "event_id": "evt-20261214-a2-90049f33",
      "canonical_title": "llama.cpp 修复 CUDA FlashAttention 共享掩码越界读取与非法访存缺陷",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.6,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "llama.cpp 修复 CUDA FlashAttention 掩码扫描在多序列共享单份掩码时的步进偏移错误，改用快速取模对齐实际访存切片，消除错误注意力计算与非法内存访问崩溃风险。",
      "key_facts": [
        "单份掩码被多序列共享时，原扫描按序列号线性偏移越界，而注意力核按取模读取，导致两者索引不一致。",
        "越界读取会使向量核跳过有效 Key 造成计算错误，掩码位于缓冲区末尾时直接触发非法内存访问。",
        "已在掩码扫描路径中统一引入快速取模索引，并通过共享掩码专项单测验证。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "高危静默精度与崩溃缺陷修复，涉及多序列共享 Attention Mask 的 llama.cpp CUDA 服务建议尽快升级至 b13250+。",
      "tech_tags": [
        "llama.cpp",
        "CUDA",
        "FlashAttention",
        "Bugfix"
      ],
      "source_urls": [
        "https://github.com/ggml-org/llama.cpp/releases/tag/b13250"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "NEW",
          "headline": "llama.cpp 修复 CUDA FlashAttention 共享掩码越界读取与非法访存缺陷",
          "summary": "llama.cpp 修复 CUDA FlashAttention 掩码扫描在多序列共享单份掩码时的步进偏移错误，改用快速取模对齐实际访存切片，消除错误注意力计算与非法内存访问崩溃风险。",
          "urls": [
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13250"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-b1-b7aab0af": {
      "event_id": "evt-20261214-b1-b7aab0af",
      "canonical_title": "Megatron-LM 支持超长上下文 TP 序列分片与负载均衡序列打包联用",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "Megatron-LM 放宽序列打包调度器对 TP 序列分片的全局限制，使百万级 Token 长上下文训练可同时开启负载均衡打包、序列分片与 CP。",
      "key_facts": [
        "Kimi-K3 1M 上下文配方实测支持 64 路序列分片与 CP=2 联用",
        "精确放行无 CP 或序列分片覆盖完整重计算组的布局，拦截冲突配置",
        "动态 CP 场景仍维持拦截限制，确保打包缓冲区分配语义正确"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "解除负载均衡序列打包与 TP 序列分片的互斥限制并完成 1M 上下文规模实测，对超长序列预训练的集群吞吐与显存均衡具有直接收益。",
      "tech_tags": [
        "Megatron-LM",
        "Sequence Packing",
        "Long Context",
        "TP/CP"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/9788"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "PICK",
          "headline": "Megatron-LM 支持超长上下文 TP 序列分片与负载均衡序列打包联用",
          "summary": "Megatron-LM 放宽序列打包调度器对 TP 序列分片的全局限制，使百万级 Token 长上下文训练可同时开启负载均衡打包、序列分片与 CP。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/9788"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-a2-a8ee0e35": {
      "event_id": "evt-20261214-a2-a8ee0e35",
      "canonical_title": "FlashInfer 新增 Sparse MLA Decode 算子无 GPU 并行预编译，消除冷启动阻塞",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "FlashInfer 为 Sparse MLA Decode 引入无 GPU 工作进程并行预编译能力，对多 batch 规格的编译配置先去重再并发编译，解决引擎捕获 CUDA Graph 时分钟级的串行冷启动瓶颈。",
      "key_facts": [
        "B200（top-k 2048，D576 E4M3）下 15 档 batch 仅对应 4–8 个独特内核，此前单核串行编译需 30–80 秒且会在多卡锁上阻塞。",
        "先以不编译模式遍历 batch 规格并对内核名去重，再经通用 CuTe-DSL 无 GPU 进程池并发编译缺失内核。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "部署 DeepSeek 类 MLA 模型并在 B200 上捕获多档位 CUDA Graph 时建议启用，可将分钟级多卡锁串行 JIT 编译提前并行消化。",
      "tech_tags": [
        "FlashInfer",
        "MLA",
        "CuTe-DSL",
        "CUDA Graph",
        "算子编译"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10730"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "NEW",
          "headline": "FlashInfer 新增 Sparse MLA Decode 算子无 GPU 并行预编译，消除冷启动阻塞",
          "summary": "FlashInfer 为 Sparse MLA Decode 引入无 GPU 工作进程并行预编译能力，对多 batch 规格的编译配置先去重再并发编译，解决引擎捕获 CUDA Graph 时分钟级的串行冷启动瓶颈。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10730"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-b1-72db7f98": {
      "event_id": "evt-20261214-b1-72db7f98",
      "canonical_title": "Megatron-LM 统一 Context Parallelism 布局接口与混合架构边界",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "Megatron-LM 将 CP 布局、元数据与转换收敛至统一后端，并在注意力与线性混合层边界自动恢复布局，简化混血模型长序列并行配置。",
      "key_facts": [
        "支持配置期直接解析 CP 默认布局，无需扫描层拓扑模式",
        "线性注意力自动映射 headwise→zigzag、chunkwise→contiguous",
        "Zigzag 分区原生兼容常规批次与变长打包（THD）序列"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "将线性注意力与标准 Attention 边界的 CP 布局转换收归统一后端管理，大幅降低了混血架构在长序列多维并行下的工程维护与对齐成本。",
      "tech_tags": [
        "Megatron-LM",
        "Context Parallelism",
        "Hybrid Architecture",
        "Linear Attention"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/9599"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "NEW",
          "headline": "Megatron-LM 统一 Context Parallelism 布局接口与混合架构边界",
          "summary": "Megatron-LM 将 CP 布局、元数据与转换收敛至统一后端，并在注意力与线性混合层边界自动恢复布局，简化混血模型长序列并行配置。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/9599"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-a2-d89a5231": {
      "event_id": "evt-20261214-a2-d89a5231",
      "canonical_title": "FlashInfer cuDNN Paged Decode 后端打通全链路 FP8 与 CUDA Graph 兼容",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "FlashInfer 为 cuDNN Paged Decode 后端补齐 FP8 Query 与动态反量化缩放支持，对齐 vLLM 在 SM100 上的全 FP8 调用契约，并在缩放系数变更时保持 CUDA Graph 免重建。",
      "key_facts": [
        "Q/K/V 反量化缩放作为运行时 float32 标量张量绑定，校准缩放变更不触发图重建或 CUDA Graph 失效。",
        "Python 浮点缩放值按设备与数值缓存，避免小形状下每步新建张量带来约 40 µs 的 GPU 间隙开销。",
        "完整保留 LSE 输出、多 token Decode、滑动窗口与 NHD/HND 布局，输出支持 BF16/FP16。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "打通 vLLM 在 SM100 上的全 FP8 Decode 链路并消除小 batch 下约 40 µs 主机建张量气泡，建议 Blackwell 生产推理栈优先升级。",
      "tech_tags": [
        "FlashInfer",
        "cuDNN",
        "FP8",
        "PagedAttention",
        "CUDA Graph"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10754"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "NEW",
          "headline": "FlashInfer cuDNN Paged Decode 后端打通全链路 FP8 与 CUDA Graph 兼容",
          "summary": "FlashInfer 为 cuDNN Paged Decode 后端补齐 FP8 Query 与动态反量化缩放支持，对齐 vLLM 在 SM100 上的全 FP8 调用契约，并在缩放系数变更时保持 CUDA Graph 免重建。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10754"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-a2-2245f9d7": {
      "event_id": "evt-20261214-a2-2245f9d7",
      "canonical_title": "FlashInfer 优化 Cake FP8 DeCo-Attention 5 级流水线，B200 上最高提速 1.41x",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "FlashInfer 为 Cake FP8 DeCo-Attention 引入优化的 5 级流水线，并在 SM100+ 新增 block 级 V-Smooth 与缓存复用，在 B200 上较 PyTorch BF16 SDPA 最高提速 1.41x。",
      "key_facts": [
        "对外 BF16、内部 FP8 E4M3 计算，支持头维度 64/128、rank 0/16/32 及 NHD/HND/变长布局。",
        "B200（sm_100a）实测：在线模式较前代 Cake 提速最高 1.17x，开启缓存复用后达 1.21x。",
        "算子族完整适配 sm_90a、sm_100a、sm_103a 与 sm_107a 架构。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Blackwell B200 长序列 Prefill 场景可直接评估接入该 FP8 算子，在线与缓存复用模式下均能稳定提升 Tensor Core 利用率。",
      "tech_tags": [
        "FlashInfer",
        "FP8",
        "Attention",
        "Blackwell",
        "SM100"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10722"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "PICK",
          "headline": "FlashInfer 优化 Cake FP8 DeCo-Attention 5 级流水线，B200 上最高提速 1.41x",
          "summary": "FlashInfer 为 Cake FP8 DeCo-Attention 引入优化的 5 级流水线，并在 SM100+ 新增 block 级 V-Smooth 与缓存复用，在 B200 上较 PyTorch BF16 SDPA 最高提速 1.41x。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10722"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261214-b1-4e612eb1": {
      "event_id": "evt-20261214-b1-4e612eb1",
      "canonical_title": "Megatron-LM 优化推理 MoE Unpermute 算子：引入 Slot Map 实现确定性收集",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-14",
      "last_active_date": "2026-12-14",
      "summary": "Megatron-LM 将 Grouped GEMM 推理路径的 MoE Unpermute 从非确定性 FP32 原子加改为基于 Slot Map 的确定性分块收集，消除跨批次结果漂移与清零 Pass 开销。",
      "key_facts": [
        "Permute 阶段记录 [tokens, topk] 槽位映射，非本地专家记为 -1",
        "Unpermute 按槽位序直接收集并写入活跃行，移除清零 Pass 与 FP32 原子加",
        "已在 GB300 上完成 16K Token CUDA Graph 缓冲区的端到端验证"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "彻底消除了 MoE Grouped GEMM 推理 Unpermute 的原子加非确定性并省去清零 Pass，是保障 On-Policy RL 训推数值一致性与降低 CUDA Graph 调优开销的关键底层升级。",
      "tech_tags": [
        "Megatron-LM",
        "MoE",
        "Grouped GEMM",
        "CUDA Graph",
        "Batch Invariance"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/9567"
      ],
      "timeline": [
        {
          "date": "2026-12-14",
          "badge": "NEW",
          "headline": "Megatron-LM 优化推理 MoE Unpermute 算子：引入 Slot Map 实现确定性收集",
          "summary": "Megatron-LM 将 Grouped GEMM 推理路径的 MoE Unpermute 从非确定性 FP32 原子加改为基于 Slot Map 的确定性分块收集，消除跨批次结果漂移与清零 Pass 开销。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/9567"
          ]
        }
      ],
      "created_at": "2026-12-14T02:55:58.007370+00:00",
      "updated_at": "2026-12-29T01:12:35.394623+00:00"
    },
    "evt-20261213-b1-7316597b": {
      "event_id": "evt-20261213-b1-7316597b",
      "canonical_title": "PyTorch 推出外部加速器 Profiler 注册宏，实现与 Kineto 源码树解耦",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.7,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "PyTorch 发布全新 PrivateUse1 Profiler 注册宏，允许树外加速器后端仅凭约 7 行代码接入 Kineto 性能分析器，彻底脱离 PyTorch 主仓库依赖树，数据流加速器 Spyre 已率先完成集成。",
      "key_facts": [
        "此前外部后端须将设备端 Profiling 代码合入 PyTorch Kineto 树内，新注册宏将加速器代码外移并解耦开发周期。",
        "Spyre 成为首个落地该机制的加速器，模型可直接复用与 CUDA 一致的 torch.profiler 上下文接口采集性能。",
        "支持完整采集主机端与设备端算子时间线、调用频次及输入形状，并可直接导出 Chrome Trace 与算子耗时排序表。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "大幅降低非 CUDA 及国产算力芯片接入 PyTorch 生态的观测维护成本，树外后端无需绑定上游 Kineto 发版节奏即可提供原生 torch.profiler 与 Chrome Trace 支持。",
      "tech_tags": [
        "PyTorch Profiler",
        "Kineto",
        "PrivateUse1",
        "异构与国产适配",
        "Spyre"
      ],
      "source_urls": [
        "https://pytorch.org/blog/pytorch-profiler-integration-with-spyre/"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "PICK",
          "headline": "PyTorch 推出外部加速器 Profiler 注册宏，实现与 Kineto 源码树解耦",
          "summary": "PyTorch 发布全新 PrivateUse1 Profiler 注册宏，允许树外加速器后端仅凭约 7 行代码接入 Kineto 性能分析器，彻底脱离 PyTorch 主仓库依赖树，数据流加速器 Spyre 已率先完成集成。",
          "urls": [
            "https://pytorch.org/blog/pytorch-profiler-integration-with-spyre/"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-b1-889e4fb4": {
      "event_id": "evt-20261213-b1-889e4fb4",
      "canonical_title": "TorchTitan 集成 Inkling 2 解码器及短卷积融合优化，GB200 长序列提速最高 26%",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.8,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "TorchTitan 已合入 Inkling 2 Small 原生解码器，并在后续迭代 PR 分支推进共享深度 Mini 变体及 Attention Gym 打包短卷积优化，在 GB200 上实现 1.4–7.2 倍算子级加速。",
      "key_facts": [
        "PR #6494 已合入主线，引入 48 层 Inkling 2 Small 解码器及可学习偏置 FlexAttention，结合列表化混合块供 Inductor 融合。",
        "PR #6748（CI 构建）启用 Attention Gym 打包短卷积：GB200 上 4K+ 算子快 1.4–7.2 倍，端到端提速 15%–26%。",
        "Known Issue：在 1K–2K 短序列及单卡受 Host 调度限制场景（Mini 至多 8K），该打包路径的固定 Host 开销会导致步耗慢 2%–6%。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "混合注意力与短卷积在 GB200 长序列训练端到端提速 15%–26%，但打包短卷积路径尚在 CI 分支且 1K–2K 短序列慢 2%–6%，工程落地需按序列长度分流。",
      "tech_tags": [
        "TorchTitan",
        "FlexAttention",
        "Inductor",
        "GB200",
        "短卷积优化"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/pull/6494",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6495",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6748",
        "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6751"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "NEW",
          "headline": "TorchTitan 集成 Inkling 2 解码器及短卷积融合优化，GB200 长序列提速最高 26%",
          "summary": "TorchTitan 已合入 Inkling 2 Small 原生解码器，并在后续迭代 PR 分支推进共享深度 Mini 变体及 Attention Gym 打包短卷积优化，在 GB200 上实现 1.4–7.2 倍算子级加速。",
          "urls": [
            "https://github.com/pytorch/torchtitan/pull/6494",
            "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6495",
            "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6748",
            "https://github.com/pytorch/torchtitan/releases/tag/ciflow%2Ffake-pg%2F6751"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-a2-68aef3e3": {
      "event_id": "evt-20261213-a2-68aef3e3",
      "canonical_title": "FlashInfer 为 Blackwell（SM100/SM103）Paged Prefill 引入短分块档位共享图机制",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "FlashInfer 在 Blackwell（SM100/SM103）的 cuDNN Paged Prefill 路径改用按短分块档位共享执行图，替代每 batch 独立建图，并结合设备端动态 split-KV 降低构图与编译开销。",
      "key_facts": [
        "分档共享：Batch=1 保留独立执行图以适配 vLLM 高频单步调度；Batch≥2 按分块档位共享图，多余行填零且无额外计算开销。",
        "动态切分：设备端根据每次启动的真实序列长度动态选择 KV 切分数量（split-KV），依赖 cuDNN Frontend 运行时特性门控。",
        "并发对齐：档位容量在 GQA 头打包时设为 16，未打包时对齐单波次 SM 并发上限（如 148 SM、32 头场景下为 4）。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击 Blackwell 变长短序列混批 Paged Prefill 的执行图缓存膨胀痛点，兼顾 Batch=1 单步低延迟与动态 split-KV 并发利用率。",
      "tech_tags": [
        "FlashInfer",
        "Blackwell",
        "Paged Prefill",
        "cuDNN",
        "CUDA Graph"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10428"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "NEW",
          "headline": "FlashInfer 为 Blackwell（SM100/SM103）Paged Prefill 引入短分块档位共享图机制",
          "summary": "FlashInfer 在 Blackwell（SM100/SM103）的 cuDNN Paged Prefill 路径改用按短分块档位共享执行图，替代每 batch 独立建图，并结合设备端动态 split-KV 降低构图与编译开销。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10428"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-c2-bcb87a8b": {
      "event_id": "evt-20261213-c2-bcb87a8b",
      "canonical_title": "Unison：弹性扩容 SLO 驱动的 RDMA 带宽调度，突发流量联合 SLO 达成率提升至 1.58 倍",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T2",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "针对弹性扩缩容时权重传输与线上推理争抢高速计算网络的问题，提出 SLO 驱动带宽调度器 Unison，基于 ModelExpress 在四组真实突发流量下将 TTFT 与 TPOT 联合 SLO 达成率最高提升至 1.58 倍。",
      "key_facts": [
        "打破推理流量绝对优先策略，实时预测不同带宽配比对现存服务速率及新副本就绪时间的净 SLO 收益。",
        "在线动态调节弹性扩容权重传输带宽，并通过限制在途 RDMA 字节数在毫秒级内为突发推理流量回收带宽。",
        "基于 ModelExpress 实现并在 4 组真实突发流量 Trace 验证，联合 TTFT/TPOT SLO 达成率最高达严格推理优先策略的 1.58x。"
      ],
      "paper_deep_dive": {
        "core_method": "构建实时状态感知的联合 SLO 收益估算模型，在线调节权重加载与线上推理的带宽分配以最大化达标请求净增量；同时借助在途 RDMA 字节数上界控制实现毫秒级带宽抢占回收。",
        "key_metrics": "在 ModelExpress 上实现并测试 4 组真实突发流量 Trace，相比严格推理优先策略，联合 TTFT/TPOT SLO 达成率最高提升至 1.58 倍。",
        "open_source": "未在摘要中披露开源代码链接",
        "pain_point": "MaaS 集群弹性扩容常复用高速计算网络传输模型权重，传统严格保证推理优先级的策略会拖慢新副本就绪，反而导致突发流量下整体 TTFT 与 TPOT 双重 SLO 达成率恶化。"
      },
      "l1_verdict": "用净 SLO 收益估算模型与毫秒级在途 RDMA 字节控流解决扩容权重传输抢网难题，适合采用高速计算网拉取权重做冷启动扩缩容的 MaaS 集群参考。",
      "tech_tags": [
        "Elastic Serving",
        "SLO",
        "RDMA",
        "Bandwidth Scheduling",
        "LLM Serving"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.16457"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "PICK",
          "headline": "Unison：弹性扩容 SLO 驱动的 RDMA 带宽调度，突发流量联合 SLO 达成率提升至 1.58 倍",
          "summary": "针对弹性扩缩容时权重传输与线上推理争抢高速计算网络的问题，提出 SLO 驱动带宽调度器 Unison，基于 ModelExpress 在四组真实突发流量下将 TTFT 与 TPOT 联合 SLO 达成率最高提升至 1.58 倍。",
          "urls": [
            "https://arxiv.org/abs/2612.16457"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-b1-fb04f3e3": {
      "event_id": "evt-20261213-b1-fb04f3e3",
      "canonical_title": "Megatron-LM MFSDP v2 实现零 SM 占用的对称内存非均匀 AllGather",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "Megatron-LM 为 MFSDP v2 新增对称内存非均匀分片 AllGather 支持，通过 Copy Engine 与 NVLS 组播直写对等节点缓冲区，消除 Padding、中转缓冲及 SM 占用，解决了此前抛未实现异常的问题。",
      "key_facts": [
        "若节点间支持 NVLink 直接访存（LSA）与 NVLS 组播，单次 Copy Engine 写入组播地址即可经 NVSwitch 同步至全部对等节点。",
        "无组播时退化为对各节点对称缓冲区分别执行 Copy Engine 点对点写入；全程零 Padding、零中转缓冲且不占用 SM。",
        "Breaking 行为：若通信组跨越独立 NVLink 域，将直接抛出未实现异常而非静默回退至非对称通信路径。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "用 Copy Engine 接管非均匀 AllGather 可将 SM 算力彻底留给前反向 GEMM，升级后需确保通信组不跨独立 NVLink 域以免直接报错中断。",
      "tech_tags": [
        "Megatron-LM",
        "MFSDP v2",
        "Symmetric Memory",
        "NVLS",
        "AllGather"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/10221"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "PICK",
          "headline": "Megatron-LM MFSDP v2 实现零 SM 占用的对称内存非均匀 AllGather",
          "summary": "Megatron-LM 为 MFSDP v2 新增对称内存非均匀分片 AllGather 支持，通过 Copy Engine 与 NVLS 组播直写对等节点缓冲区，消除 Padding、中转缓冲及 SM 占用，解决了此前抛未实现异常的问题。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/10221"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-c2-8150aa23": {
      "event_id": "evt-20261213-c2-8150aa23",
      "canonical_title": "CoRoll：异步 RL 多策略版本混批推理，利用 <1% 权重差异共享锚点与融合 Decode GEMM",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T2",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "针对异步 RL 后训练中长尾 Rollout 导致的 GPU 空转问题，提出多策略版本混批推理系统 CoRoll，利用相邻策略不足 1% 的权重差异实现共享锚点权重与融合 Decode GEMM，保持每条轨迹策略严格一致。",
      "key_facts": [
        "利用连续 RL 策略 BF16 权重差异低于 1% 的特性，以最旧活跃策略为稠密锚点链式存储稀疏增量。",
        "Prefill 阶段原位打补丁，Decode 阶段将稀疏权重重构融入 Shared Memory GEMM，跨策略版本共享锚点读取。",
        "版本感知调度器聚合长尾轨迹并在线热迁移 KV Cache，已在 2B–8B 模型及 8–64 卡数学与代码异步 RL 中验证。"
      ],
      "paper_deep_dive": {
        "core_method": "每实例保留最旧活跃策略作为稠密锚点并串联后续版本的稀疏 BF16 增量；通过阶段感知 Kernel 在 Prefill 原位更新权重、在 Decode 融合稀疏重构与 Shared Memory GEMM 共享锚点 Tile 访存，结合版本感知调度器聚合慢轨迹并支持 KV Cache 热迁移。",
        "key_metrics": "实测连续 RL 策略间 BF16 权重字节差异低于 1%；已在 2B–8B 模型、8–64 卡规模的数学与代码异步 RL 负载上验证（具体端到端加速比在摘要节选中未完整披露）。",
        "open_source": "未在摘要中披露开源代码链接",
        "pain_point": "异步 RL 中长尾旧版本 Rollout 轨迹会导致 Batch 萎缩，而现有推理引擎将实例绑定单一策略版本，新版本请求无法填充空闲槽位，被迫打断轨迹重建 KV Cache 或多版本隔离部署造成算力浪费。"
      },
      "l1_verdict": "巧用异步 RL 相邻策略权重差不足 1% 的特性，通过锚点共享与融合 Decode GEMM 破除长尾 Rollout 气泡，后训练基础设施团队可重点跟踪其混批调度与 KV 热迁移架构。",
      "tech_tags": [
        "Async RL",
        "Post-Training",
        "Rollout",
        "KV Cache Migration",
        "CUDA Kernel"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.16393"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "PICK",
          "headline": "CoRoll：异步 RL 多策略版本混批推理，利用 <1% 权重差异共享锚点与融合 Decode GEMM",
          "summary": "针对异步 RL 后训练中长尾 Rollout 导致的 GPU 空转问题，提出多策略版本混批推理系统 CoRoll，利用相邻策略不足 1% 的权重差异实现共享锚点权重与融合 Decode GEMM，保持每条轨迹策略严格一致。",
          "urls": [
            "https://arxiv.org/abs/2612.16393"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-a2-23e820ef": {
      "event_id": "evt-20261213-a2-23e820ef",
      "canonical_title": "FlashInfer 优化 Blackwell（SM100/SM103）小分页 Paged Decode：page 2/4 自动路由至 cuDNN",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "FlashInfer 调整 Blackwell（SM100/SM103）上 auto 后端的 Paged Decode 调度策略，将 page size 2/4 路由至 cuDNN 以规避 FlashAttention-2 小分页衰减，并加固规划（plan）阶段的异常状态恢复。",
      "key_facts": [
        "路由条件：针对 BF16 单 token Decode（头维度 D=128、GQA 4/8、非滑窗）；当 batch × KV 头数位于 (64, 256) 区间时仍保留 FlashAttention-2。",
        "正确性规避：page size=1 暂留 FlashAttention-2，因部分后端 Decode 引擎在单 key 分页存在错误输出风险且前端尚未拦截。",
        "健壮性与拆分：plan 阶段抛出异常后可确保执行状态安全恢复；小分页 Prefill 调度规则已拆至独立 PR 跟进。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Blackwell 集群启用小 block KV Cache 降低显存碎片的关键调度补丁，既避开 FlashAttention-2 小分页 gather 开销又绕开 page=1 输出错误雷区，建议推理框架跟进。",
      "tech_tags": [
        "FlashInfer",
        "Blackwell",
        "KV Cache",
        "Paged Attention",
        "cuDNN",
        "Decode"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10767"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "NEW",
          "headline": "FlashInfer 优化 Blackwell（SM100/SM103）小分页 Paged Decode：page 2/4 自动路由至 cuDNN",
          "summary": "FlashInfer 调整 Blackwell（SM100/SM103）上 auto 后端的 Paged Decode 调度策略，将 page size 2/4 路由至 cuDNN 以规避 FlashAttention-2 小分页衰减，并加固规划（plan）阶段的异常状态恢复。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10767"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-b2-48363ff3": {
      "event_id": "evt-20261213-b2-48363ff3",
      "canonical_title": "vllm-ascend 为 MiniMax-M3.1-Flash 上线 Indexer CP，TP4 下 KV Cache 容量提升 28.48%",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "vllm-ascend 为 MiniMax-M3.1-Flash 新增 Indexer CP，跨 TP 切分历史 Index K 分页并经 CANN 算子打分，TP4 下 KV Cache 容量提升 28.48%，输出吞吐提升 15.55%。",
      "key_facts": [
        "分片机制：主 KV Cache 全量保留，Index K 按 TP 切分，各卡本地打分后通过 AllGather 归并全局 TopK 块。",
        "性能与 PD 分离：TP4 实测 KV Cache 容量增 28.48%、高并发吞吐增 15.55%，支持 PD 分离双侧不同分片宽度。",
        "默认行为：Indexer CP 默认关闭，需在 Decode 侧通过 --attention-config 显式启用。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "昇腾 CANN 主线面向稀疏注意力长上下文的扎实显存优化，已在 PD 分离架构下实测兑现近三成 KV Cache 扩容与 15.55% 吞吐增益，Decode 侧可按需通过 --attention-config 灰度开启。",
      "tech_tags": [
        "vllm-ascend",
        "CANN",
        "Indexer CP",
        "KV Cache",
        "PD 分离",
        "MiniMax-M3.1-Flash"
      ],
      "source_urls": [
        "https://github.com/vllm-project/vllm-ascend/pull/24194"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "NEW",
          "headline": "vllm-ascend 为 MiniMax-M3.1-Flash 上线 Indexer CP，TP4 下 KV Cache 容量提升 28.48%",
          "summary": "vllm-ascend 为 MiniMax-M3.1-Flash 新增 Indexer CP，跨 TP 切分历史 Index K 分页并经 CANN 算子打分，TP4 下 KV Cache 容量提升 28.48%，输出吞吐提升 15.55%。",
          "urls": [
            "https://github.com/vllm-project/vllm-ascend/pull/24194"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-c2-8921d6cf": {
      "event_id": "evt-20261213-c2-8921d6cf",
      "canonical_title": "CoRE + APP：多 DP 实例全局 KV 去重与改写感知淘汰，vLLM + Mooncake 降 TTFT 最高 52%",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T2",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "面向多 DP 实例 Agent 推理的共享 KV Cache 系统（CoRE + APP），在 vLLM 与 Mooncake 上实现跨实例去重与前缀感知淘汰，平均 TTFT 最高分别降低 38%（带 Host 层）和 52%（无 Host 层）。",
      "key_facts": [
        "全局协调驻留引擎（CoRE）将 KV 块管理为跨 DP 实例全局可达的逻辑对象，优先回收冗余副本释放前缀容量。",
        "自适应前缀淘汰策略（APP）优先清理被上下文改写失效的后缀，并结合交错请求回访间隔与在线返回时间模型优化逐出。",
        "基于 vLLM + Mooncake 在 4 个 Agentic Coding 负载实测，APP 单独降 TTFT 达 34%，连续前缀命中率超 LRU 6.4 个百分点。"
      ],
      "paper_deep_dive": {
        "core_method": "提出全局协调驻留引擎 CoRE，消除跨 DP 实例冗余副本并打通实例间 KV 可达性；配合自适应前缀淘汰策略 APP，优先清理不可复用后缀并基于交错请求步长与在线切换的返回时间模型优化逐出决策。",
        "key_metrics": "在 vLLM + Mooncake 的 4 个 Agentic Coding 负载下，CoRE 使平均 TTFT 在有/无 Host 内存层时分别最高降 38% 与 52%；APP 单独降 TTFT 达 34%，仿真中连续前缀命中率比 LRU 高 6.4 个百分点。",
        "open_source": "未在摘要中披露开源代码链接",
        "pain_point": "多 DP 实例与共享 Host 内存池部署 Agent 推理时，各实例无法感知彼此缓存且存在大量冗余 KV 副本；同时传统 LRU 忽视上下文改写导致的后缀失效与交错请求特征，限制了 Prefill 前缀复用率。"
      },
      "l1_verdict": "直接在 vLLM + Mooncake 生产技术栈验证了多 DP 实例全局 KV 去重与上下文改写感知淘汰，对多机部署 Coding Agent 推理集群具备很强的直接改造参考价值。",
      "tech_tags": [
        "KV Cache",
        "vLLM",
        "Mooncake",
        "Prefix Caching",
        "Agentic Serving"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.16206"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "PICK",
          "headline": "CoRE + APP：多 DP 实例全局 KV 去重与改写感知淘汰，vLLM + Mooncake 降 TTFT 最高 52%",
          "summary": "面向多 DP 实例 Agent 推理的共享 KV Cache 系统（CoRE + APP），在 vLLM 与 Mooncake 上实现跨实例去重与前缀感知淘汰，平均 TTFT 最高分别降低 38%（带 Host 层）和 52%（无 Host 层）。",
          "urls": [
            "https://arxiv.org/abs/2612.16206"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-c2-230546b5": {
      "event_id": "evt-20261213-c2-230546b5",
      "canonical_title": "BraidKV：按带宽预算分层的 Agentic KV Cache 调度，GPU Stall 最高降 90.7%",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T2",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "针对 Agent 长上下文多轮推理的 HBM/DRAM/SSD 分级缓存，提出按带宽需求而非复用概率放置 KV 的 BraidKV 系统，在逐层 Prefill 重叠下最高降低 90.7% GPU Stall 并提升 TTFT 1.1–5.9 倍。",
      "key_facts": [
        "基于工具调用类型预测单请求加载时间预算，将 KV 块拆分至 HBM/DRAM/SSD 使并发加载速度匹配逐层 Prefill 计算。",
        "以最小快存占用完成带宽匹配放置，淘汰高竞争下带来最小 GPU Stall 增量的 KV 块。",
        "将 KV 淘汰与加载流水线重叠实现无副本分层存储；在 2 类 Agent 负载与 3 个模型上平均 TTFT 加速 1.1–5.9x。"
      ],
      "paper_deep_dive": {
        "core_method": "依据工具调用类型预测各请求的 KV 加载时间预算，按带宽需求将 KV 块切分分布于 HBM、DRAM 与 SSD，确保多层并发加载速率跟上逐层 Prefill 算力；配合基于竞争停顿增量的淘汰策略，并将淘汰与加载重叠以消除多级冗余副本。",
        "key_metrics": "在 2 类 Agent 负载及 3 个模型评测中，GPU Stall 时间最高减少 90.7%，平均 TTFT 相比 SOTA 基线提升 1.1–5.9 倍。",
        "open_source": "未在摘要中披露开源代码链接",
        "pain_point": "现有分级 KV Cache 策略按复用概率决定存储层级，但在逐层 Prefill 计算与 KV 加载重叠的机制下，只有加载慢于计算才会引发 GPU Stall；盲目将高频前缀全驻留 HBM 会浪费快存容量并诱发额外停顿。"
      },
      "l1_verdict": "将多级 KV Cache 调度从“猜复用率”重构为“按带宽时间预算防 GPU Stall”，在逐层 Prefill-Loading 重叠架构下 TTFT 收益显著，适合长上下文多轮 Agent 推理底座借鉴。",
      "tech_tags": [
        "KV Cache",
        "LLM Serving",
        "Agentic Serving",
        "Tiered Storage",
        "TTFT"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.16196"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "PICK",
          "headline": "BraidKV：按带宽预算分层的 Agentic KV Cache 调度，GPU Stall 最高降 90.7%",
          "summary": "针对 Agent 长上下文多轮推理的 HBM/DRAM/SSD 分级缓存，提出按带宽需求而非复用概率放置 KV 的 BraidKV 系统，在逐层 Prefill 重叠下最高降低 90.7% GPU Stall 并提升 TTFT 1.1–5.9 倍。",
          "urls": [
            "https://arxiv.org/abs/2612.16196"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-b1-1fca04a7": {
      "event_id": "evt-20261213-b1-1fca04a7",
      "canonical_title": "Meta 与 NVIDIA 基于 TorchTitan 在 Vera Rubin NVL72 实现 Muse Spark Open 预训练 4 倍加速",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "Meta 与 NVIDIA 联合优化 TorchTitan，在早期 Vera Rubin NVL72 机架系统上将 Muse Spark Open MoE 预训练性能提升至初期 GB300 NVL72 基线的 4 倍，相关优化已合入 PyTorch 与 TorchTitan 上游。",
      "key_facts": [
        "实测在早期 Vera Rubin NVL72 上跑出初期 GB300 NVL72 基线 4 倍预训练性能，面向大规模 MoE 机架级软硬件协同设计。",
        "Muse Spark Open 模型权重与训练代码均已开源，对应 PyTorch 及 TorchTitan 系统优化已贡献回上游主线。",
        "官方披露后续将在 TorchTitan 仓库补充本次基准测试的完整训练配方，便于社区复现与二次扩展。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "原生 PyTorch 训练栈 TorchTitan 已在机架级 Vera Rubin NVL72 跑通大规模 MoE 协同优化并合入上游，但当前 4 倍为早期 GB300 NVL72 基线对比且完整训练配方尚待补充。",
      "tech_tags": [
        "TorchTitan",
        "MoE",
        "Vera Rubin NVL72",
        "分布式预训练",
        "软硬件协同"
      ],
      "source_urls": [
        "https://pytorch.org/blog/meta-and-nvidia-accelerate-a-muse-spark-open-pretraining-workload-4x-on-vera-rubin-nvl72-with-torchtitan/"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "PICK",
          "headline": "Meta 与 NVIDIA 基于 TorchTitan 在 Vera Rubin NVL72 实现 Muse Spark Open 预训练 4 倍加速",
          "summary": "Meta 与 NVIDIA 联合优化 TorchTitan，在早期 Vera Rubin NVL72 机架系统上将 Muse Spark Open MoE 预训练性能提升至初期 GB300 NVL72 基线的 4 倍，相关优化已合入 PyTorch 与 TorchTitan 上游。",
          "urls": [
            "https://pytorch.org/blog/meta-and-nvidia-accelerate-a-muse-spark-open-pretraining-workload-4x-on-vera-rubin-nvl72-with-torchtitan/"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261213-c2-52b388ff": {
      "event_id": "evt-20261213-c2-52b388ff",
      "canonical_title": "Tree-MSA：MiniMax 前缀树稀疏注意力训练系统，削减 Agent RL 25%–83% 重复 token",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 9.0,
      "status": "ARCHIVED",
      "latest_badge": "PICK",
      "source_tier": "T1",
      "first_seen_date": "2026-12-13",
      "last_active_date": "2026-12-13",
      "summary": "MiniMax 针对多轮 Agent RL 中的前缀分叉冗余，提出兼容 Context Parallelism（CP）与块稀疏注意力的前缀树训练系统 Tree-MSA，可减少 25%–83% 训练 token 并加速 192K 上下文 RL 训练。",
      "key_facts": [
        "将块对齐前缀树打包为定容输入，单次前向反向即可精确还原各轮次 loss 与等价梯度。",
        "预推导分支可见性掩码，跨 GPU 均衡稀疏注意力 Indexer 的 TopK 块扫描负载，并将跨节点历史交换与稀疏块选择通信重叠。",
        "消除重分词、上下文裁剪及失败重试导致的重复前缀计算，典型 Agent RL 负载训练 token 降低 25%–83%。"
      ],
      "paper_deep_dive": {
        "core_method": "设计块对齐前缀树打包格式与分支可见性掩码预计算机制；在执行层跨卡均衡稀疏注意力 Indexer 的 TopK KV 块扫描，采用跨节点分层共享历史交换并与稀疏块选择通信重叠，同时预编译可复用 Tile Mask 以无缝对接现有块稀疏注意力 Kernel。",
        "key_metrics": "典型 Agent RL 负载减少 25%–83% 训练 token；在 192K 上下文 Agent RL 训练阶段实现端到端加速（具体加速比在摘要节选中未完整披露）。",
        "open_source": "关联仓库：https://github.com/MiniMax-AI/MiniMax-M4",
        "pain_point": "多轮 Agent RL 中因文本 API 重分词、上下文压缩裁剪及失败重试导致轨迹在共享前缀后分叉，常规全前缀合并失效，25%–83% 训练 token 属重复前缀；而直接将前缀树压平会破坏 Context Parallelism（CP）与块稀疏注意力 Kernel 依赖的连续因果结构。"
      },
      "l1_verdict": "直击多轮 Agent RL 因上下文裁剪、重分词与重试分叉导致的算力浪费，可与 Context Parallelism 及块稀疏注意力协同落地，建议 Agent RL 训练底座团队优先精读并评估开源仓库。",
      "tech_tags": [
        "Agent RL",
        "Sparse Attention",
        "Context Parallelism",
        "Prefix Sharing",
        "Long Context"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.16864",
        "https://github.com/MiniMax-AI/MiniMax-M4"
      ],
      "timeline": [
        {
          "date": "2026-12-13",
          "badge": "PICK",
          "headline": "Tree-MSA：MiniMax 前缀树稀疏注意力训练系统，削减 Agent RL 25%–83% 重复 token",
          "summary": "MiniMax 针对多轮 Agent RL 中的前缀分叉冗余，提出兼容 Context Parallelism（CP）与块稀疏注意力的前缀树训练系统 Tree-MSA，可减少 25%–83% 训练 token 并加速 192K 上下文 RL 训练。",
          "urls": [
            "https://arxiv.org/abs/2612.16864",
            "https://github.com/MiniMax-AI/MiniMax-M4"
          ]
        }
      ],
      "created_at": "2026-12-13T05:02:26.362705+00:00",
      "updated_at": "2026-12-28T01:12:35.342873+00:00"
    },
    "evt-20261212-b2-508db3cf": {
      "event_id": "evt-20261212-b2-508db3cf",
      "canonical_title": "MI355X 单节点借 ReWiND 实现 4M 上下文投机解码 2.60 倍加速",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.1,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "AMD 公布 ReWiND 长上下文投机解码方案在 8 卡 MI355X 与 vLLM 上的实测，无需重训 4k–16k 短窗口草稿模型，在 4M 上下文下最高实现 2.60 倍 Decode 加速。",
      "key_facts": [
        "硬件平台为单节点 8×MI355X，推理引擎基于 vLLM 复现，4M 上下文 Decode 最高提速 2.60 倍。",
        "通过推理时窗口重定位机制消除长上下文草稿模型退化，可直接复用仅在 4k–16k 长度训练的既有草稿模型且零重训成本。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "无需重训长窗口草稿模型即可在 vLLM 上为 4M 长序列带来最高 2.60 倍 Decode 加速，对基于 MI355X 部署超长上下文推理降本具备直接复用价值。",
      "tech_tags": [
        "ROCm",
        "MI355X",
        "vLLM",
        "投机解码",
        "Long Context"
      ],
      "source_urls": [
        "https://rocm.blogs.amd.com/artificial-intelligence/rewind-spec-dec/README.html"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "MI355X 单节点借 ReWiND 实现 4M 上下文投机解码 2.60 倍加速",
          "summary": "AMD 公布 ReWiND 长上下文投机解码方案在 8 卡 MI355X 与 vLLM 上的实测，无需重训 4k–16k 短窗口草稿模型，在 4M 上下文下最高实现 2.60 倍 Decode 加速。",
          "urls": [
            "https://rocm.blogs.amd.com/artificial-intelligence/rewind-spec-dec/README.html"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-c2-fa69ae87": {
      "event_id": "evt-20261212-c2-fa69ae87",
      "canonical_title": "LoopExit：面向循环 Transformer 的 Prefill 早退与 KV Cache 共享",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "针对 Looped Transformer 全轮次 Prefill 导致 TTFT 膨胀与逐轮 KV Cache 翻倍的问题，提出 LoopExit，在保持 Decode 全轮循环下于 Prefill 中途早退并共享 KV。无需重写主干或增参即可将 Prefill 计算与持久化 KV Cache 减半，51B Looped MoE 评测均值提升 2.78。",
      "key_facts": [
        "Prefill 中途早退后仅最后 w 个 Prompt Token 进入剩余 Core 轮次，联合注意力至共享中点 KV 与局部窗口。",
        "Coda 与 Prelude 层逆序配对且仅计算末位 Prompt Token，不存储 KV Cache，大幅压低显存占用。",
        "144M–770M 八轮稠密模型 Decode PPL 降 1.1%–1.4%（仅需 2%–10% 额外 Token 适配）；51B Looped MoE 四项基准均值 +2.78。"
      ],
      "paper_deep_dive": {
        "core_method": "保持三段式主干不变且不增加参数：Prefill 阶段在中途早退，仅保留最后 w 个 Prompt Token 进入后续 Core 轮次并复用共享中点 KV；Coda 逆序配对 Prelude 且仅处理末位 Token（不存 KV Cache），Decode 阶段保持完整 R 轮循环。",
        "key_metrics": "Prefill 计算量与持久化 KV Cache 压缩近半；144M–770M 八轮稠密模型 Decode 困惑度降 1.1%–1.4%，既有权重仅需 2%–10% 额外 Token 完成适配；从头训练的 51B Looped MoE 四项基准均值 +2.78（更大规模实验数据在公开摘要中未完整披露）。",
        "open_source": "未提及开源仓库。",
        "pain_point": "Looped Transformer 通过 R 轮共享层迭代在不增参下加深计算，但 Prefill 阶段全 Token 走满 R 轮会拉高 TTFT，且逐轮独立的 KV Cache 严重限制多轮并发。"
      },
      "l1_verdict": "精准利用循环架构的 Prefill/Decode 不对称性实现 KV Cache 减半与 TTFT 降本，且支持既有权重低成本后适配，循环模型推理团队值得跟进。",
      "tech_tags": [
        "Looped Transformer",
        "Prefill/Decode",
        "KV Cache",
        "TTFT",
        "MoE"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.17080"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "LoopExit：面向循环 Transformer 的 Prefill 早退与 KV Cache 共享",
          "summary": "针对 Looped Transformer 全轮次 Prefill 导致 TTFT 膨胀与逐轮 KV Cache 翻倍的问题，提出 LoopExit，在保持 Decode 全轮循环下于 Prefill 中途早退并共享 KV。无需重写主干或增参即可将 Prefill 计算与持久化 KV Cache 减半，51B Looped MoE 评测均值提升 2.78。",
          "urls": [
            "https://arxiv.org/abs/2612.17080"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-b1-e683a891": {
      "event_id": "evt-20261212-b1-e683a891",
      "canonical_title": "TorchTitan 修复 TorchFT 异步容错与 FSDP2 并发竞态，Quorum 前预快照模型状态",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "TorchTitan 修复异步 Quorum 模式下 TorchFT 容错恢复与训练线程的 FSDP2 并发竞态问题，通过在每次 Quorum 前由训练线程预先快照模型状态，避免在途前反向权重被意外重分片。",
      "key_facts": [
        "原异步恢复由 Quorum 线程直接导出状态，会触发 FSDP2 钩子对正在前反向计算的参数组执行重分片或释放。",
        "新方案在每次 Quorum 前于训练线程同步点完成模型状态快照，Quorum 线程仅读取只读快照服务故障节点恢复。",
        "根治此前只能通过关闭异步 Quorum 规避的千卡级分布式容错高危崩溃隐患。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "将状态快照前移至 Quorum 前的训练线程同步点，在不关闭异步容错的前提下根治千卡级 FSDP2 集群的并发重分片崩溃隐患。",
      "tech_tags": [
        "TorchTitan",
        "TorchFT",
        "FSDP2",
        "集群容错",
        "异步Quorum"
      ],
      "source_urls": [
        "https://github.com/pytorch/torchtitan/pull/6690"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "TorchTitan 修复 TorchFT 异步容错与 FSDP2 并发竞态，Quorum 前预快照模型状态",
          "summary": "TorchTitan 修复异步 Quorum 模式下 TorchFT 容错恢复与训练线程的 FSDP2 并发竞态问题，通过在每次 Quorum 前由训练线程预先快照模型状态，避免在途前反向权重被意外重分片。",
          "urls": [
            "https://github.com/pytorch/torchtitan/pull/6690"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-a1-f100a909": {
      "event_id": "evt-20261212-a1-f100a909",
      "canonical_title": "TensorRT-LLM 合入 Decode 阶段自适应 EPLB，支持 DSv4 与 Kimi K3.1",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.3,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "TensorRT-LLM 为 NVFP4 MoE 引入默认关闭的自适应专家负载均衡（EPLB）特性，可在 Decode 阶段动态复制热点专家并重路由 Token，同时适配 DSv4 与 Kimi K3.1 的 EP 推理，但伴随协议版本变更与未决竞态风险。",
      "key_facts": [
        "通信与协议变更：Attention-DP 集合通信新增上下文计数列，Rank 状态传输切换至协议版本 -6，混合版本集群存在兼容性破坏。",
        "模型与拓扑适配：调整 Kimi K3.1 分布式并行路径的权重分片形状与加载逻辑；多卡拓扑探测改为保留前缀的 GPU/MIG UUID 匹配。",
        "线上风险预警：合入时仍遗留未决评审阻塞项，部分 C++ 输入加固、校准/缓存竞态处理及关机协议被延后，暂不建议直接生产开启。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Decode 动态热点专家复制直击大 MoE 负载不均痛点，但带竞态隐患合入且变更集合通信协议版本 -6，生产切忌直接开启或混部。",
      "tech_tags": [
        "TensorRT-LLM",
        "EPLB",
        "MoE",
        "NVFP4",
        "Decode",
        "Kimi K3.1"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/TensorRT-LLM/pull/22100"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "TensorRT-LLM 合入 Decode 阶段自适应 EPLB，支持 DSv4 与 Kimi K3.1",
          "summary": "TensorRT-LLM 为 NVFP4 MoE 引入默认关闭的自适应专家负载均衡（EPLB）特性，可在 Decode 阶段动态复制热点专家并重路由 Token，同时适配 DSv4 与 Kimi K3.1 的 EP 推理，但伴随协议版本变更与未决竞态风险。",
          "urls": [
            "https://github.com/NVIDIA/TensorRT-LLM/pull/22100"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-a1-61853836": {
      "event_id": "evt-20261212-a1-61853836",
      "canonical_title": "SGLang 合入 Amazon Ergo 模型 Day-0 推理与量化支持",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "SELECTED",
      "score": 8.4,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "SGLang 新增 Amazon Ergo 模型的 Day-0 核心推理支持，打通混合局部/全局注意力、非门控 ReLU² MoE 架构及 MXFP4/MXFP8/BF16 推理链路，并提供专用推理适配层保障多轮工具调用与流式输出的严格顺序。",
      "key_facts": [
        "计算与量化架构：支持 FP32 残差混合、每专家输出归一化，以及基于 DeepGEMM 与 DeepEP 的 MXFP4/MXFP8/BF16 权重推理。",
        "启动与权重校验：启动时强制校验参数完整性和本地专家唯一覆盖，在线保持 MXFP4 门控/上投影权重、Scale 与布局元数据一致。",
        "Tool Calling Breaking 约束：要求工具返回批次完整且与调用 ID 一一匹配，部分缺失、重复或孤立 ID 等异常直接返回 HTTP 400。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "新架构与 MXFP4/DeepEP 细粒度量化 Day-0 落地完整，生产接入需注意新版 Tool Calling 严格 ID 校验带来的 HTTP 400 兼容性。",
      "tech_tags": [
        "SGLang",
        "Day-0",
        "MoE",
        "MXFP4",
        "DeepEP",
        "Tool Calling"
      ],
      "source_urls": [
        "https://github.com/sgl-project/sglang/pull/54692"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "SGLang 合入 Amazon Ergo 模型 Day-0 推理与量化支持",
          "summary": "SGLang 新增 Amazon Ergo 模型的 Day-0 核心推理支持，打通混合局部/全局注意力、非门控 ReLU² MoE 架构及 MXFP4/MXFP8/BF16 推理链路，并提供专用推理适配层保障多轮工具调用与流式输出的严格顺序。",
          "urls": [
            "https://github.com/sgl-project/sglang/pull/54692"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-c2-65ed9d23": {
      "event_id": "evt-20261212-c2-65ed9d23",
      "canonical_title": "DualCol TP：面向 MoE Decode 推理的双列张量并行架构",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "针对 MoE 推理中传统 TP 与 EP 在 GEMM 效率、负载均衡与通信重叠上的矛盾，提出 DualCol TP 并行布局，将 up/down 投影均按输出列维度切分。在 FP4 实测中，Decode 阶段 MoE 层较 EP 快 1.4x、较 TP 快 2.0x，端到端吞吐最高提升 1.11x。",
      "key_facts": [
        "MoE 的 up 与 down 投影均沿输出列维度跨卡切分，完整保留 GEMM 缩并维度以维持高算力利用率并天然实现负载均衡。",
        "将通信置于可与计算重叠的位置，在大小 Batch 的 Decode 场景下均具备良好扩展性。",
        "FP4 权重与激活实测中，Decode 阶段 MoE 层较参考 EP 快至 1.4x、较传统 TP 快至 2.0x，端到端吞吐提升至 1.11x。"
      ],
      "paper_deep_dive": {
        "core_method": "提出双列张量并行（DualCol TP），将 MoE 的 up-projection 与 down-projection 均沿输出（列）维度跨 GPU 切分，保留完整的 GEMM 缩并维度与天然负载均衡，并使通信可与计算重叠。",
        "key_metrics": "在 FP4 权重与激活推理配置下，Decode 阶段 MoE 层计算较参考 EP 实现快最高 1.4x、较传统 TP 快最高 2.0x；端到端 Decode 吞吐较 EP 基线提升最高 1.11x。",
        "open_source": "未提及开源仓库。",
        "pain_point": "MoE 层在 LLM Decode 延迟中占比高；现有部署中，小 Batch 常用 TP 但受限于通信与 GEMM 缩并维切分，大 Batch 常用 EP 则面临专家负载不均与通信难以掩盖的问题。"
      },
      "l1_verdict": "打破 MoE Decode 小 Batch 用 TP、大 Batch 用 EP 的切分妥协，FP4 推理引擎团队可直接借鉴其双列切分与通信重叠布局。",
      "tech_tags": [
        "MoE",
        "TP",
        "EP",
        "FP4",
        "Decode 加速"
      ],
      "source_urls": [
        "https://arxiv.org/abs/2612.16928"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "DualCol TP：面向 MoE Decode 推理的双列张量并行架构",
          "summary": "针对 MoE 推理中传统 TP 与 EP 在 GEMM 效率、负载均衡与通信重叠上的矛盾，提出 DualCol TP 并行布局，将 up/down 投影均按输出列维度切分。在 FP4 实测中，Decode 阶段 MoE 层较 EP 快 1.4x、较 TP 快 2.0x，端到端吞吐最高提升 1.11x。",
          "urls": [
            "https://arxiv.org/abs/2612.16928"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-b1-fa8fee78": {
      "event_id": "evt-20261212-b1-fa8fee78",
      "canonical_title": "Megatron-LM 合入混合模型分组语法与 EP 通信重叠调度，保持扁平结构与 Checkpoint 兼容",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "Megatron-LM 为混合架构模型合入括号分组语法与 EP 通信重叠调度，使相邻层共享同一 1F1B 调度单元以隐藏跨节点 MoE 通信开销，同时保持扁平层结构与 Checkpoint 双向兼容。",
      "key_facts": [
        "通过括号分组语法（如 [*E]）划定 EP-Overlap 调度组，要求 MoE 层位于组末且不可跨 PP 切分。",
        "分组仅写入调度组元信息而保持扁平模块树结构，分组与未分组模型的 Checkpoint 及状态键名完全兼容。",
        "淘汰此前嵌套模块重构方案，消除局部 CUDA Graph、推理状态与 Padding Mask 的复杂适配负担。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "以扁平调度组元数据取代嵌套模块重构，在不破坏既有 Checkpoint 兼容与局部 CUDA Graph 的前提下补齐混合架构 1F1B EP 通信掩盖能力。",
      "tech_tags": [
        "Megatron-LM",
        "EP-Overlap",
        "1F1B",
        "CUDA Graph",
        "MoE"
      ],
      "source_urls": [
        "https://github.com/NVIDIA/Megatron-LM/pull/4942"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "Megatron-LM 合入混合模型分组语法与 EP 通信重叠调度，保持扁平结构与 Checkpoint 兼容",
          "summary": "Megatron-LM 为混合架构模型合入括号分组语法与 EP 通信重叠调度，使相邻层共享同一 1F1B 调度单元以隐藏跨节点 MoE 通信开销，同时保持扁平层结构与 Checkpoint 双向兼容。",
          "urls": [
            "https://github.com/NVIDIA/Megatron-LM/pull/4942"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-a2-a8e9d152": {
      "event_id": "evt-20261212-a2-a8e9d152",
      "canonical_title": "FlashInfer 优化 Blackwell Swap-AB CuTe DSL MoE 调度与多精度量化",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.7,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "FlashInfer 面向 Blackwell 架构重构 Swap-AB Split CuTe DSL MoE 算子，统一自复位原子计数器调度与 DSMEM 广播环，在 B300 全量 38 组负载与 418 项测试中实现零寄存器溢出与逐比特精确。",
      "key_facts": [
        "覆盖 NVFP4 W4A4、Per-Token 4over6、MXFP4x8、MXFP8 与 Split W4A16 五种量化 MoE，B300 上 418 组测试全部零寄存器溢出。",
        "用 CuTe DSL 自复位原子计数器与 Cluster 级 2×8 乒乓 DSMEM 广播环替代原动态调度器，并统一宿主端计数器池。",
        "同步优化 6 种独立 NVFP4 量化器模式，全部通过 Compute Sanitizer 与逐比特对齐验证。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "统一 Blackwell B300 五类低比特 MoE 调度并消除寄存器溢出，为高并发低比特 MoE 推理提供关键吞吐与稳定性底座。",
      "tech_tags": [
        "FlashInfer",
        "Blackwell",
        "CuTe DSL",
        "MoE",
        "NVFP4",
        "MXFP8"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10458"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "FlashInfer 优化 Blackwell Swap-AB CuTe DSL MoE 调度与多精度量化",
          "summary": "FlashInfer 面向 Blackwell 架构重构 Swap-AB Split CuTe DSL MoE 算子，统一自复位原子计数器调度与 DSMEM 广播环，在 B300 全量 38 组负载与 418 项测试中实现零寄存器溢出与逐比特精确。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10458"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-b1-249c5b56": {
      "event_id": "evt-20261212-b1-249c5b56",
      "canonical_title": "prime-rl 新增 Muon 全量 Offload 支持：48 卡 H200 训练吞吐翻倍、显存降 26%",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T2",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "prime-rl 为 Muon 优化器新增完整状态 Offload 支持，消除常规优化器 Offload 约 48s/step 的瓶颈并压低显存占用。在 48 卡 H200 的 256k 长上下文 GLM-5.3 Flash 实测中，单步耗时减半，每卡吞吐提升超一倍。",
      "key_facts": [
        "GLM-5.3 Flash（48×H200，CP=8，EP=8）单步耗时由 91.5–92.1s 降至 43.5–43.7s。",
        "每卡吞吐从 711–716 tok/s 翻倍至 1,499–1,507 tok/s，峰值预留显存由 95.9 GiB 降至 70.5 GiB（降幅 26%）。",
        "修复重计算下融合矩阵正交化匹配问题，并排除 N-gram 表及打包维专家分片；注：公开实测数据早于最近一轮评审修复。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "在 256k 长上下文 MoE 场景下通过 Muon 全量 Offload 实现步长腰斩与显存直降 26%，工程落地前需基于含矩阵匹配修复的最新提交复测稳定性。",
      "tech_tags": [
        "prime-rl",
        "Muon",
        "Offload",
        "RL训练",
        "MoE"
      ],
      "source_urls": [
        "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev29"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "prime-rl 新增 Muon 全量 Offload 支持：48 卡 H200 训练吞吐翻倍、显存降 26%",
          "summary": "prime-rl 为 Muon 优化器新增完整状态 Offload 支持，消除常规优化器 Offload 约 48s/step 的瓶颈并压低显存占用。在 48 卡 H200 的 256k 长上下文 GLM-5.3 Flash 实测中，单步耗时减半，每卡吞吐提升超一倍。",
          "urls": [
            "https://github.com/PrimeIntellect-ai/prime-rl/releases/tag/v0.12.2.dev29"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-a2-e3b2bae7": {
      "event_id": "evt-20261212-a2-e3b2bae7",
      "canonical_title": "FlashInfer 修复 SM10x 长 KV Ragged Prefill 未触发 cuDNN Split-KV 的 8 倍性能回退",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "FlashInfer 修复 SM10x 下 cuDNN 后端长 KV Ragged Prefill 无法启用 Split-KV 的瓶颈，避免低 Query Tile 占比场景仅占部分 SM 执行而产生最高约 8 倍的性能落差。",
      "key_facts": [
        "根因定位：cuDNN 需按请求长度声明且无 shape override 才启用 Split-KV，否则退化为不切分执行（workspace 仅约 17 KB）。",
        "触发条件与修复：SM10x FP16/BF16 非 CUDA Graph 下，当 KV 较长且单波未占满 SM 时，改建无 shape override 的按请求长度图。",
        "实测收益：修复 b=1、q=512、kv=65536、MLA d192/128 等长 KV 小波次 Prefill 最高约 8 倍的性能回退。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "直击 Blackwell 长上下文低并发 Prefill 隐性性能陷阱，使用 FlashInfer Ragged 包装器的线上长文本服务建议优先合入升级。",
      "tech_tags": [
        "FlashInfer",
        "cuDNN",
        "Split-KV",
        "Prefill",
        "MLA",
        "SM10x"
      ],
      "source_urls": [
        "https://github.com/flashinfer-ai/flashinfer/pull/10757"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "FlashInfer 修复 SM10x 长 KV Ragged Prefill 未触发 cuDNN Split-KV 的 8 倍性能回退",
          "summary": "FlashInfer 修复 SM10x 下 cuDNN 后端长 KV Ragged Prefill 无法启用 Split-KV 的瓶颈，避免低 Query Tile 占比场景仅占部分 SM 执行而产生最高约 8 倍的性能落差。",
          "urls": [
            "https://github.com/flashinfer-ai/flashinfer/pull/10757"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261212-c1-a47ac85a": {
      "event_id": "evt-20261212-c1-a47ac85a",
      "canonical_title": "OpenAI 发布 GPT-6.3 Astra：Agentic 编程单任务成本降至 $4.40，原生音视频 Token 化升级",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.5,
      "status": "ARCHIVED",
      "latest_badge": "NEW",
      "source_tier": "T1",
      "first_seen_date": "2026-12-12",
      "last_active_date": "2026-12-12",
      "summary": "OpenAI 发布新旗舰模型 GPT-6.3 Astra，在 Agentic Coding、代码迁移与前端生成上刷新 SOTA 并大幅压低单任务成本，同时引入原生音频 Token 化、多帧联合视频压缩与长视频动态局部重采样能力。",
      "key_facts": [
        "Terminal-Bench 4.1 达 67.3%（$4.40/任务），优于 Claude Fable 5.2（65.8%，$49.98）与 Gemini 4 Neon（61.2%）。",
        "Vals AI Code Migration 达 89.6%；855 项前端盲测近 4/5 胜过 GPT-6.2 Astra，并支持自主排查测试失败。",
        "原生音频 Token 化消除 ASR 链路信息损失，支持多帧联合视频编码压缩与长视频按需局部高帧率/音频重采样。"
      ],
      "paper_deep_dive": null,
      "l1_verdict": "Agentic Coding 单任务成本压至竞品十分之一，且原生音视频局部重采样直击长上下文算力瓶颈，建议 Coding 与多模态团队优先接入基准对比。",
      "tech_tags": [
        "GPT-6.3 Astra",
        "Agentic Coding",
        "原生多模态",
        "音频 Token 化",
        "视频压缩"
      ],
      "source_urls": [
        "https://openai.com/index/introducing-gpt-6-3-astra"
      ],
      "timeline": [
        {
          "date": "2026-12-12",
          "badge": "NEW",
          "headline": "OpenAI 发布 GPT-6.3 Astra：Agentic 编程单任务成本降至 $4.40，原生音视频 Token 化升级",
          "summary": "OpenAI 发布新旗舰模型 GPT-6.3 Astra，在 Agentic Coding、代码迁移与前端生成上刷新 SOTA 并大幅压低单任务成本，同时引入原生音频 Token 化、多帧联合视频压缩与长视频动态局部重采样能力。",
          "urls": [
            "https://openai.com/index/introducing-gpt-6-3-astra"
          ]
        }
      ],
      "created_at": "2026-12-12T14:04:31.901175+00:00",
      "updated_at": "2026-12-27T01:11:05.060116+00:00"
    },
    "evt-20261211-b2-dabbbe4f": {
      "event_id": "evt-20261211-b2-dabbbe4f",
      "canonical_title": "vllm-ascend 为昇腾 A2/A3 新增 INT8 GQA KV Cache：单 Token 显存降至 BF16 的 1/4",
      "primary_l1": "L1-B",
      "primary_l2": "B2",
      "priority": "SELECTED",
      "score": 8.0,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-b1-48c77eb3": {
      "event_id": "evt-20261211-b1-48c77eb3",
      "canonical_title": "TorchTitan 为 FlexShard 新增 MoE 专家并行（EP），无 DTensor 开销且与 FSDP2 逐位一致",
      "primary_l1": "L1-B",
      "primary_l2": "B1",
      "priority": "SELECTED",
      "score": 7.9,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-c1-a45f8512": {
      "event_id": "evt-20261211-c1-a45f8512",
      "canonical_title": "Google DeepMind 推出 AlphaFold Kinome：从三维结构预测细胞激酶信号传导网络",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.6,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-c1-b0ead1d3": {
      "event_id": "evt-20261211-c1-b0ead1d3",
      "canonical_title": "OpenAI 发布 CryoAnalysisBench：GPT-6.2 Astra 端到端完成冷冻电镜分子结构重建",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 8.5,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-c1-b79b91d7": {
      "event_id": "evt-20261211-c1-b79b91d7",
      "canonical_title": "Google DeepMind 发布 Gemini Transcribe 1 与 Live 1 语音转写模型",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "SELECTED",
      "score": 8.2,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-c2-75244d1c": {
      "event_id": "evt-20261211-c2-75244d1c",
      "canonical_title": "MintZero：消除跨卡集合通信的异步多 LoRA 训练系统，吞吐最高达 FSDP2 的 5.58 倍",
      "primary_l1": "L1-C",
      "primary_l2": "C2",
      "priority": "IMPORTANT",
      "score": 8.9,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-c1-54181dd0": {
      "event_id": "evt-20261211-c1-54181dd0",
      "canonical_title": "GC-ECO：用专用通信 SM 突破大规模 MoE Decode 延迟墙，SGLang 实测延迟最高降 29.1%",
      "primary_l1": "L1-C",
      "primary_l2": "C1",
      "priority": "IMPORTANT",
      "score": 9.1,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-a2-49c309fb": {
      "event_id": "evt-20261211-a2-49c309fb",
      "canonical_title": "FlashInfer 发布 v0.7.7：Batch-Invariant 确定性推理覆盖 FP8/NVFP4 KV Cache 与 CUDA Graph",
      "primary_l1": "L1-A",
      "primary_l2": "A2",
      "priority": "IMPORTANT",
      "score": 8.8,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-a1-a502cd67": {
      "event_id": "evt-20261211-a1-a502cd67",
      "canonical_title": "vLLM + Dynamo 实测 Vera Rubin NVL72：Kimi K3.1 Pro 单卡吞吐最高达 GB300 的 8 倍",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 9.5,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    },
    "evt-20261211-a1-3e8052c4": {
      "event_id": "evt-20261211-a1-3e8052c4",
      "canonical_title": "vLLM 发布 v0.35.0：Day-0 支持十余款新模型，默认环境切至 Python 3.14 / CUDA 13.2.1",
      "primary_l1": "L1-A",
      "primary_l2": "A1",
      "priority": "IMPORTANT",
      "score": 9.3,
      "status": "ARCHIVED",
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
      "updated_at": "2026-12-26T01:17:25.332301+00:00"
    }
  },
  "meta": {
    "total_editions": 21,
    "total_events": 231
  }
};
