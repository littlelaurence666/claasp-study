// 第 16–20 章内容。
Object.assign(window.CLAASP_LESSONS, {
  "16": {
    "question": "怎样从工具示例走到有可核查证据的论文实验？",
    "checks": [
      "文献、源码测试、本站示例与研究设想有各自的证据范围。",
      "用论文、源码、参数与原始输出对应同一个实验对象。",
      "可复用路径搜索、数据生成或对照脚本，保留复现差异。",
      "同名算法和任务并不保证模型、轮数和数据定义相同。"
    ],
    "sections": {
      "cases": {
        "blocks": [
          [
            "table",
            [
              "案例",
              "已公开的内容",
              "可怎么复核"
            ],
            [
              [
                [
                  "CLAASP 原始论文",
                  "paper"
                ],
                "作者展示同一组件表示派生评估、自动化差分与线性模型、统计和神经工具。",
                "对照论文任务和 v3.2.0 当前源码，核对模型与后端变化。"
              ],
              [
                [
                  "CLAASP 标签中的路径模型",
                  "sat-diff"
                ],
                "差分、线性搜索函数与官方示例；可检查输入、权重和结果字段。",
                "固定算法、轮数和边界条件，保存约束和求解状态。"
              ],
              [
                [
                  "Gohr 的 Speck 研究",
                  "gohr"
                ],
                "论文与补充仓库给出降轮区分器、经典对照及密钥排名实验。",
                "用论文仓库对齐观测、负样本、轮数和网络。若迁到 CLAASP，记录两种执行器对照。"
              ],
              [
                [
                  "AutoND 实现",
                  "autond"
                ],
                "按位偏差筛输入差分并接网络训练；另有作者论文。",
                "复核搜索预算、候选和跨轮结果，追加独立评估。"
              ]
            ]
          ],
          [
            "p",
            "可以用 CLAASP 复现同类任务，引用某篇论文时应核实该论文实际用的工具与数据协议。Gohr 2019 仓库是独立原始实现，可作为外部参考。"
          ]
        ],
        "sources": [
          "paper",
          "sat-diff",
          "sat-lin",
          "gohr",
          "deep-speck",
          "autond"
        ]
      },
      "case-evidence": {
        "blocks": [
          [
            "p",
            "写一份最小证据包：源版本与依赖、原语和参数、固定条件、随机与算力预算、运行命令、原始日志、结果表与统计方法。核对官方例子时保留论文／源码链接。做新方法对比时先冻结主指标、预算及测试数据。"
          ],
          [
            "note",
            "证据标签",
            "作者研究、第三方复现、本站教学演示和待验证设想分别记录。验证中的可行路径、有限样本和已证结果各有明确范围。"
          ]
        ],
        "sources": [
          "paper",
          "gohr",
          "deep-speck",
          "autond"
        ]
      }
    }
  },
  "17": {
    "question": "只改样本构造中的数学关系，怎样判断差异由它造成？",
    "checks": [
      "给关系、采样分布、观测量和威胁模型共同下定义。",
      "可复用 CLAASP 批量执行，把关系和随机对照写进独立生成器。",
      "用匹配的种子、预算和独立密钥组做成对复核，并追踪传播解释。",
      "候选筛选、测试统计及真实攻击证据处于不同阶段。"
    ],
    "sections": {
      "hypothesis": {
        "blocks": [
          [
            "p",
            "把关系写为 R(P,P′,K) 和明确的采样规则。固定 XOR 差分 R₀ 的例子是 P′=P⊕δ₀；假设新关系 R₁ 是 P′=P⊕δᵦ，其中 b 独立均匀取 0 或 1。给出 δ₀、δ₁、密钥设置、轮数和网络可见的观测。这里是教学上的关系改动，不主张新颖性。"
          ],
          [
            "p",
            "可检验假设是：R₁ 诱导的轮间分布在某些可观察分量上比 R₀ 更易区分。先用小规模数据看第 1–r 轮的转移、输出位相关和局部模加影响，判断是否有传播机制。若现有 XOR 差分模型可以逐个评估 δᵦ，可先分别分析；若关系跨样本或包含模型无法表达的谓词，再写自定义约束。"
          ]
        ],
        "sources": [
          "speck-code",
          "eval",
          "gohr"
        ]
      },
      "experiment": {
        "blocks": [
          [
            "table",
            [
              "环节",
              "固定条件",
              "变化与验收"
            ],
            [
              [
                "正样本",
                "同算法、轮数、同密钥策略、样本数和观测编码",
                "R₀ 单差分 vs R₁ 预定混合；记录两种差分实际比例。"
              ],
              [
                "负样本",
                "相同密钥与处理流程",
                "抽独立的不同明文对；类别共有的边际、编码与去重策略一致。"
              ],
              [
                "选择与训练",
                "相同模型族、预算、批大小和调参上限",
                "开发集选择差分、阈值和轮数，冻结后用新密钥组测试。"
              ],
              [
                "跨轮 / 成本",
                "预先确定轮数与指标",
                "报告每轮准确率、样本量、加密调用数、训练与搜索时间。"
              ]
            ]
          ],
          [
            "p",
            "使用加密后的 C₀∥C₁ 做一个比较，同时保留仅 ΔC 和简单统计基线。让每个方案的验证可使用等量预算，避免混合关系因多尝试一次获得额外机会。若混合成分是可见特征，对照也要匹配可见信息。"
          ]
        ],
        "sources": [
          "eval",
          "neural"
        ]
      },
      "interpret": {
        "blocks": [
          [
            "p",
            "消融建议至少比较 δ₀、δ₁、二者混合、开发阶段等预算选出的单差分；再对观测量和网络做单因素比较。冻结选择后报告多个种子或独立密钥组的配对差值和区间。单个测试集上只有独立样本时才直接使用二项区间；同钥或同结构分组时，按独立组重抽样。"
          ],
          [
            "formula",
            "一种可预先指定的比较量",
            "ΔAcc(r) = Acc_R₁(r) − Acc_R₀(r)。\n平衡二分类时，可同时报告 Advantage = 2 × Accuracy − 1。"
          ],
          [
            "p",
            "若模型差异稳定出现，再定位具体轮、输出位或差分簇，尝试用局部关系、聚合或可解释统计量说明来源。若只有一次峰值，或效果在简单对照下消失，先复查采样与多重选择。论文贡献需要清楚的新意、可复查的基线和成本证据，再根据主张补理论或攻击分析。"
          ]
        ],
        "sources": [
          "gohr",
          "neural"
        ]
      },
      "hypothetical": {
        "blocks": [
          [
            "p",
            "假设比较三到五轮 Speck32/64，先把单差分设为 0x00400000，混合加入 0x00000040。这两个值只用来说明协议。下方函数让两种方案的起始明文、随机对照和密钥可配对复用；用第 05 章执行器和第 11 章的独立划分完成后续实验。"
          ],
          [
            "code",
            "单差分和双差分混合的输入对生成器",
            "python",
            "可独立运行 · 假设性实验的采样检查",
            "from random import Random\n\nMASK = (1 << 32) - 1\nD0, D1 = 0x00400000, 0x00000040\n\ndef sample_pairs(n, deltas, seed):\n    rng = Random(seed)\n    choices = Random(seed ^ 0xACE5)\n    rows = []\n    for _ in range(n):\n        p = rng.getrandbits(32)\n        delta = choices.choice(deltas)\n        null = rng.randrange(1, MASK + 1)\n        k = rng.getrandbits(64)\n        rows.append((p, p ^ delta, p ^ null, k))\n    return rows\n\nbaseline = sample_pairs(1024, (D0,), 901)\nmixture = sample_pairs(1024, (D0, D1), 901)\nassert all(p ^ q == D0 for p, q, _, _ in baseline)\nassert all(p ^ q in (D0, D1) for p, q, _, _ in mixture)\nassert all((p, q0, k) == (p1, q1, k1)\n           for (p, _, q0, k), (p1, _, q1, k1) in zip(baseline, mixture))"
          ],
          [
            "p",
            "结果表预先定义为轮数、关系、组数、命中数、准确率与区间、加密调用数和训练成本。实际数值来自运行。"
          ]
        ],
        "sources": [
          "speck-code",
          "eval"
        ]
      },
      "question-card": {
        "blocks": [
          [
            "note",
            "反驳条件示例",
            "若按密钥分组的配对差值跨过零，且在第二个固定预算复查中消失，就暂不把改动当成稳定收益。"
          ],
          [
            "p",
            "记录基线、唯一主要改动、随机对照、独立评估和反驳条件。先锁定结论需要什么证据，再决定是否扩大实验。"
          ]
        ],
        "sources": []
      }
    }
  },
  "18": {
    "question": "如何把算法正确性、模型结果和独立测试串成一份可复查记录？",
    "checks": [
      "一次研究运行依次保存构造、校验、模型、统计、训练和独立测试证据。",
      "SpeckBlockCipher、SAT 模型、AvalancheTests 与 NeuralNetworkTests 提供各阶段入口。",
      "每个产物可检查输入、输出、成本和下一步。",
      "教学流程完成只说明该配置跑通，攻击和最优性还要各自证明。"
    ],
    "sections": {
      "workflow": {
        "blocks": [
          [
            "flow",
            "端到端学习实验的数据流",
            [
              [
                "Speck32/64 与标签",
                "构造 22 轮与降轮对象",
                "完整轮用于官方向量，降轮用于后续任务"
              ],
              [
                "官方向量",
                "标量／批量正确性",
                "核对 P、K、C 及字节序"
              ],
              [
                "降轮对象 + Δ",
                "差分路径与逐位统计",
                "求解记录与采样报告分别归档"
              ],
              [
                "降轮执行器",
                "同密钥正负样本",
                "固定观测布局并分离密钥集合"
              ],
              [
                "训练与验证",
                "独立测试 + 结果记录",
                "保存命中数、区间、成本和限制"
              ]
            ],
            "前一步的版本、对象或样本成为下一步的输入。输出结构与证据级别须保留。"
          ]
        ],
        "sources": [
          "speck-test",
          "sat-diff",
          "avalanche",
          "neural"
        ]
      },
      "steps": {
        "blocks": [
          [
            "table",
            [
              "步骤",
              "输入和执行",
              "结果与检查"
            ],
            [
              [
                "算法选择与构造",
                "用 Speck32/64；默认全轮与三轮对象分开。",
                "保存参数和组件身份，防止轮数混用。"
              ],
              [
                "正确性",
                "用官方向量比较 evaluate 与整数批量接口。",
                "应等于 0xA86842F2；失败先核对端序。"
              ],
              [
                "差分",
                "固定 ΔP、ΔK=0，用 SAT 查询一条路径。",
                "保留状态、权重和组件值；找到可行见证后按需验证。"
              ],
              [
                "统计",
                "计算雪崩概率向量，按标签整理。",
                "核对输入和输出位置；小样本仅作流程检查。"
              ],
              [
                "神经",
                "同密钥数据，分离 train/val/test，训练小网络。",
                "记录形状、阈值、命中数与独立评估。"
              ],
              [
                "整理与解释",
                "记录版本、输入分布、时间、测试数与区间。",
                "下一步增加独立组、对照模型或攻击级指标。"
              ]
            ]
          ],
          [
            "code",
            "跑完一次 Speck32/64 学习实验并输出记录",
            "python",
            "按 v3.2.0 源码核对 · 需 SageMath、SAT 求解器与 TensorFlow · 未执行整套实验",
            "import json\nimport platform\nfrom time import perf_counter\n\nimport numpy as np\nimport tensorflow as tf\nfrom claasp.cipher_modules.avalanche_tests import AvalancheTests\nfrom claasp.cipher_modules.models.sat.sat_models.sat_xor_differential_model import (\n    SatXorDifferentialModel,\n)\nfrom claasp.cipher_modules.models.utils import integer_to_bit_list, set_fixed_variables\nfrom claasp.cipher_modules.neural_network_tests import NeuralNetworkTests\nfrom claasp.ciphers.block_ciphers.speck_block_cipher import SpeckBlockCipher\n\nROUNDS, DELTA, SEED = 3, 0x00400000, 791\nSIZES = (8192, 2048, 4096)\n\ndef make_data(cipher, n, seed):\n    rng = np.random.default_rng(seed)\n    labels = np.tile(np.array([0, 1], dtype=np.uint8), n // 2)\n    rng.shuffle(labels)\n    a = rng.integers(0, 256, (4, n), dtype=np.uint8)\n    b = rng.integers(0, 256, (4, n), dtype=np.uint8)\n    equal = np.all(a == b, axis=0)\n    while np.any(equal):\n        b[:, equal] = rng.integers(0, 256, (4, int(equal.sum())), dtype=np.uint8)\n        equal = np.all(a == b, axis=0)\n    d = np.frombuffer(DELTA.to_bytes(4, \"big\"), dtype=np.uint8)[:, None]\n    b[:, labels == 1] = a[:, labels == 1] ^ d\n    k = rng.integers(0, 256, (8, n), dtype=np.uint8)\n    ca = cipher.evaluate_vectorized([a, k])[0]\n    cb = cipher.evaluate_vectorized([b, k])[0]\n    x = np.unpackbits(np.concatenate([ca, cb], axis=1), axis=1)\n    assert x.shape == (n, 64)\n    return x.astype(np.float32), labels, {row.tobytes() for row in k.T}\n\ndef main():\n    started = perf_counter()\n    full = SpeckBlockCipher(block_bit_size=32, key_bit_size=64, number_of_rounds=22)\n    p, k, c = 0x6574694C, 0x1918111009080100, 0xA86842F2\n    assert full.evaluate([p, k]) == c\n    assert full.evaluate_vectorized([p, k], evaluate_api=True) == c\n    cipher = SpeckBlockCipher(block_bit_size=32, key_bit_size=64, number_of_rounds=ROUNDS)\n    fixed = [\n        set_fixed_variables(\"plaintext\", \"equal\", list(range(32)),\n                            integer_to_bit_list(DELTA, 32, \"big\")),\n        set_fixed_variables(\"key\", \"equal\", list(range(64)), [0] * 64),\n    ]\n    trail = SatXorDifferentialModel(cipher).find_one_xor_differential_trail(\n        fixed_values=fixed\n    )\n    av = AvalancheTests(cipher).avalanche_probability_vectors(128)\n    tf.keras.utils.set_random_seed(SEED)\n    tr, va, te = (make_data(cipher, size, SEED + i + 1) for i, size in enumerate(SIZES))\n    assert tr[2].isdisjoint(va[2] | te[2]) and va[2].isdisjoint(te[2])\n    model = NeuralNetworkTests(cipher).get_neural_network(\"gohr_resnet\", 64, 16, 1)\n    model.fit(tr[0], tr[1], validation_data=va[:2], epochs=3, batch_size=256, verbose=2)\n    pred = model.predict(te[0], verbose=0).reshape(-1)\n    hits = int(np.count_nonzero((pred >= 0.5) == te[1]))\n    n = len(te[1])\n    acc = hits / n\n    z = 1.96\n    denominator = 1 + z*z/n\n    center = (acc + z*z/(2*n)) / denominator\n    radius = z * ((acc*(1-acc)/n + z*z/(4*n*n)) ** 0.5) / denominator\n    record = {\n        \"expected_source_tag\": \"v3.2.0\", \"python\": platform.python_version(),\n        \"tensorflow\": tf.__version__, \"numpy\": np.__version__,\n        \"cipher\": cipher.id, \"delta\": hex(DELTA), \"seed\": SEED, \"sizes\": SIZES,\n        \"null\": \"same_key_distinct_random_plaintexts\",\n        \"known_answer\": hex(c), \"trail_status\": trail.get(\"status\"),\n        \"trail_weight\": trail.get(\"total_weight\"),\n        \"trail_components\": trail.get(\"components_values\"),\n        \"avalanche_sample_count\": 128, \"avalanche_input_tags\": list(av),\n        \"test_hits\": hits, \"test_n\": n, \"accuracy\": acc, \"wilson95\": [center-radius, center+radius],\n        \"wall_seconds\": perf_counter() - started,\n    }\n    print(json.dumps(record, indent=2, default=str))\n\nif __name__ == \"__main__\":\n    main()"
          ]
        ],
        "sources": [
          "speck-code",
          "speck-test",
          "sat-diff",
          "avalanche",
          "neural"
        ]
      },
      "reproduction": {
        "blocks": [
          [
            "p",
            "运行前保存 Git 提交、Docker 摘要、求解器版本和限制。脚本中的 expected_source_tag 是期望版本，实际运行请保留 git rev-parse 与镜像信息。输出的置信区间针对独立测试对上的分类率，在相关样本时改用独立组分析。"
          ],
          [
            "note",
            "结果记录",
            "本站核过官方向量与代码接口；以上整套 CLAASP、求解器和神经训练未在本站执行。图和表用实际日志填数。"
          ]
        ],
        "sources": [
          "speck-test",
          "docker",
          "gohr"
        ]
      }
    }
  },
  "19": {
    "question": "何时继续用 CLAASP，何时直接操作另一个工具？",
    "checks": [
      "选择工具依据是对象表示、模型表达、结果可核查性和成本。",
      "各后端与统计、神经接口有特定数据和依赖约定。",
      "可以保留已验证的执行器，按需替换模型、求解器或训练。",
      "有限实例通过并不证明所有组件、参数和规模都适用。"
    ],
    "sections": {
      "limits": {
        "blocks": [
          [
            "p",
            "具体边界包括：算法类存在但某后端缺少组件语义；不同轮输出或宽度不符合数据生成器；可行性模型不覆盖要研究的概率；代数与路径模型随轮数、字长和变量爆炸；内置神经训练按验证峰值推进并依赖既定接口。大型实验应先测建模与求解时间、内存、数据吞吐和重试成本，再固定规模。"
          ],
          [
            "p",
            "遇到不支持的组件，先把算法化成最小实例，确定是输入、执行、模型还是求解器差异。只有模型表达不够时，增加明确语义的约束或替换相应模块。"
          ]
        ],
        "sources": [
          "component",
          "sat-diff",
          "smt",
          "milp",
          "cp",
          "neural"
        ]
      },
      "tools": {
        "blocks": [
          [
            "table",
            [
              "工具",
              "适合直接使用的情况",
              "需要额外承担的工作"
            ],
            [
              [
                "SageMath",
                "要控制 GF(2) 多项式环、消元和自定义代数指标。",
                "自行组织轮函数变量与方程验证。"
              ],
              [
                "Z3 或其他 SMT 求解器",
                "关系更容易写成位向量算术，或需要直接掌握 SMT 约束与状态。",
                "自行检查宽度、语义和模型到密码状态的还原。"
              ],
              [
                "MILP 求解器",
                "需要自己设计不等式、求解目标或优化参数。",
                "自行构造并验证允许集合，解释超时与最优性间隙。"
              ],
              [
                "PyTorch / TensorFlow",
                "希望完全控制数据、训练、分布式与模型结构。",
                "单独实现或复用加密数据管线，核对实验公平性。"
              ],
              [
                "CLAASP",
                "已有算法、组件与目标后端能覆盖任务，且想复用共同表示。",
                "仍需核对参数、模型、数据和输出结论。"
              ]
            ]
          ]
        ],
        "sources": [
          "algebraic",
          "smt",
          "milp",
          "cp",
          "neural"
        ]
      }
    }
  },
  "20": {
    "question": "下一次研究时，怎样从问题快速找到数学、接口和证据？",
    "checks": [
      "先明确要观察的量，再选择分析模型和输出字段。",
      "知识索引从术语连到模型、章节和对应版本源码。",
      "可以沿前置依赖安排最小实验与复查顺序。",
      "未核实的版本、组合、运行环境和研究结论要独立标记。"
    ],
    "sections": {
      "map": {
        "blocks": [
          [
            "flow",
            "从数学对象进入分析与实验",
            [
              [
                "比特 / 字 / 组件图",
                "可执行密码",
                "第 02–05 章，先验证输入位宽和输出"
              ],
              [
                "异或差分 / 掩码",
                "路径模型",
                "第 06–08 章，选固定条件与权重"
              ],
              [
                "布尔多项式",
                "代数系统",
                "第 09 章，组件方程与消元"
              ],
              [
                "翻转率 / 样本分布",
                "统计与神经评估",
                "第 10–12 章，明确采样与对照"
              ],
              [
                "实验协议 / 不确定性",
                "复现与新关系",
                "第 16–18 章，独立验证和成本"
              ]
            ],
            "左边是输入知识，箭头指向使用这些知识的章节和任务。以可独立验证的例子建立每一步的证据。"
          ]
        ],
        "sources": [
          "paper",
          "cipher",
          "sat-diff",
          "neural"
        ]
      },
      "index-table": {
        "blocks": [
          [
            "table",
            [
              "研究问题",
              "数学对象 / 入口",
              "下一步"
            ],
            [
              [
                "如何表示一轮？",
                "比特位置、组件图、Cipher.add_*",
                "[第 03 章] 连接、穷举和轮输出。"
              ],
              [
                "差分／掩码如何通过？",
                "DDT / LAT，SatXorDifferentialModel / SatXorLinearModel",
                "[第 06–08 章] 固定条件、权重与状态。"
              ],
              [
                "可否写成布尔方程？",
                "ANF，AlgebraicModel.polynomial_system()",
                "[第 09 章] 连接方程、次数与资源。"
              ],
              [
                "输出是否易区分？",
                "AvalancheTests，NeuralNetworkTests",
                "[第 10–12 章] 对照、数据切分和指标。"
              ],
              [
                "这个算法和后端可用吗？",
                "具体 Cipher 类与模型源码",
                "[第 04、13、14 章] 组件、版本和运行依赖。"
              ]
            ]
          ],
          [
            "jump",
            "检索全部术语与接口",
            "#/glossary"
          ],
          [
            "jump",
            "查看算法类和支持证据",
            "#/chapter/04/catalog"
          ]
        ],
        "sources": [
          "cipher",
          "eval",
          "sat-diff",
          "sat-lin",
          "algebraic",
          "neural"
        ]
      },
      "research-lists": {
        "blocks": [
          [
            "table",
            [
              "路线",
              "需要的功能",
              "何时用"
            ],
            [
              [
                "神经区分器",
                "evaluate_vectorized、NeuralNetworkTests、AutoND、独立采样",
                "第 05、11、12、18 章；先做向量与样本检查。"
              ],
              [
                "新的数学关系",
                "固定条件、约束模型、可复用执行、可控样本生成",
                "第 06、08、15、17 章；先写关系和对照。"
              ]
            ]
          ],
          [
            "jump",
            "打开端到端科研案例",
            "#/chapter/18/workflow"
          ]
        ],
        "sources": [
          "neural",
          "autond",
          "eval"
        ]
      },
      "open-questions": {
        "blocks": [
          [
            "p",
            "已定位源码但未在站内实跑的项目包括各求解器的环境组合、完整训练与统计外部程序。文档和标签有差异的能力单列，例如 Division trail search。新算法／新模型组合按实际组件与参数验证。"
          ],
          [
            "jump",
            "回到资料与版本",
            "#/sources"
          ],
          [
            "jump",
            "查看功能覆盖矩阵",
            "#/chapter/13/coverage"
          ]
        ],
        "sources": [
          "release",
          "docs",
          "division-doc",
          "docker"
        ]
      }
    }
  }
});
