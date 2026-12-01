// 第 11–15 章内容。
Object.assign(window.CLAASP_LESSONS, {
  "11": {
    "question": "神经网络在区分的两个分布是什么，怎样排除数据泄漏？",
    "checks": [
      "区分器区分事先声明的两类分布，标签定义由实验协议决定。",
      "NeuralNetworkTests 提供数据、网络和训练入口，研究也可单独控制这些环节。",
      "用冻结配置和独立测试比较跨轮能力、成本及统计不确定性。",
      "验证峰值不能代替最终测试，分类提升也不能直接推出密钥恢复。"
    ],
    "sections": {
      "distinguishers": {
        "blocks": [
          [
            "p",
            "区分器读取一个观测并预测它来自哪一类分布。黑盒测试可比较真实输入—输出关系与随机替代输出；差分神经区分器常看同密钥下、具有指定输入 XOR 差分的一对密文。选择两类数据时，先写清它们分别模拟什么。"
          ],
          [
            "p",
            "Gohr 风格以密文对位串为输入，把相应的字组织为卷积可以处理的张量。残差块学习局部与跨位关系，跳连把输入加回块输出；末端全连接与 sigmoid 输出分数。标签源码提供 gohr_resnet 与 dbitnet 两个模板。word_size、位序、输入表示和网络深度共同影响可学信号。"
          ],
          [
            "p",
            "C₀∥C₁ 与 C₀⊕C₁ 是不同观测。只给差分会丢失密文对的部分信息；比较时应说明基线看到的观测量，防止把表示改变的收益误归因于差分。"
          ]
        ],
        "sources": [
          "neural",
          "gohr",
          "deep-speck"
        ]
      },
      "data-flow": {
        "blocks": [
          [
            "flow",
            "差分区分器样本如何进入独立评估",
            [
              [
                "固定输入差分 Δ",
                "正样本明文对",
                "P′ = P ⊕ Δ，固定每对使用的密钥规则"
              ],
              [
                "预先声明的随机对照",
                "负样本明文或输出",
                "对照只改变目标关系，匹配编码和采样条件"
              ],
              [
                "两类样本",
                "Eₖ 执行 → 观测与标签",
                "统一轮数、字节序和密文对布局"
              ],
              [
                "训练 / 验证 / 测试",
                "独立评估",
                "验证用于选择，冻结后只在独立测试集报告指标"
              ]
            ],
            "节点表示数据集或执行步骤。箭头说明每一步改变的数据。依赖单位可取密钥、明文结构或生成批次，切分时按该单位分离。"
          ],
          [
            "p",
            "v3.2.0 的 get_differential_dataset 对正例在各输入加指定 XOR 差分，对负例另外随机化第二组的各输入；在有密钥的算法上，这也包括第二组密钥输入。Gohr 仓库的 Speck 生成器在负例中改动另一条明文，并按同一密钥计划加密。下面的自定义示例显式选择同密钥随机不同明文对。"
          ],
          [
            "p",
            "必须检查按类别的输入形状、重复样本、密钥重叠、数据生成顺序、填充位和来源。数据分块、标准化、候选差分和模型选择只能使用开发数据；标签洗牌与简单统计基线可以帮助发现漏泄或低级捷径。"
          ]
        ],
        "sources": [
          "neural",
          "gohr",
          "deep-speck",
          "eval"
        ]
      },
      "training": {
        "blocks": [
          [
            "table",
            [
              "v3.2.0 接口",
              "关键输入",
              "输出和范围"
            ],
            [
              [
                "neural_network_blackbox_distinguisher_tests / neural_network_differential_distinguisher_tests",
                "样本量、隐藏层、训练配置；差分入口另有扰动参数",
                "内置的黑盒或差分测试报告，任务定义见各方法源码。"
              ],
              [
                "get_differential_dataset",
                "每个输入的差分、轮数、样本数；输入宽度需符合字节打包",
                "X 为两组输出位串拼接，y 为标签；内部使用 OS 随机源。"
              ],
              [
                "get_neural_network",
                "网络名 gohr_resnet / dbitnet；input_size；残差网络的 word_size、depth",
                "已编译 Keras 模型，标签源码用 Adam、MSE 与 acc。"
              ],
              [
                "train_neural_distinguisher",
                "data_generator(nr, samples)，起始轮、已编译模型、样本量、epochs、pipeline、save_prefix",
                "按轮返回最高验证 acc；testing_samples 实际作验证，保存选项写按轮 H5。"
              ],
              [
                "train_gohr_neural_distinguisher",
                "固定输入差分、轮数、深度、字长、训练与验证参数",
                "用内置样本和 Gohr 模板走固定起始轮训练。"
              ]
            ]
          ],
          [
            "p",
            "自定义模型可直接对 X、y 调用 Keras fit/predict；若交给内置训练循环，需兼容其输入形状、生成器关键字和 val_acc 历史键。复用时保存模型、样本协议、字节位序、配置及测试集身份。"
          ]
        ],
        "sources": [
          "neural",
          "gohr"
        ]
      },
      "evaluation": {
        "blocks": [
          [
            "p",
            "本例固定三轮 Speck32/64、Δ=0x00400000，正例以同密钥加密 P 与 P⊕Δ，负例以同密钥加密均匀抽样且不同的明文对。训练、验证和测试分别采样并检查密钥集合无交集。下面的预算用于初次练手，最终测试记录命中数和样本数。"
          ],
          [
            "code",
            "Speck32/64 小规模神经区分器基线",
            "python",
            "适用 v3.2.0 · 需 SageMath/TensorFlow · 未训练",
            "import numpy as np\nimport tensorflow as tf\nfrom claasp.ciphers.block_ciphers.speck_block_cipher import SpeckBlockCipher\nfrom claasp.cipher_modules.neural_network_tests import NeuralNetworkTests\n\ntf.keras.utils.set_random_seed(901)\ncipher = SpeckBlockCipher(block_bit_size=32, key_bit_size=64, number_of_rounds=3)\ndelta = np.frombuffer((0x00400000).to_bytes(4, \"big\"), dtype=np.uint8)\n\ndef sample(n, seed):\n    assert n % 2 == 0\n    rng = np.random.default_rng(seed)\n    y = np.tile(np.array([0, 1], dtype=np.uint8), n // 2)\n    rng.shuffle(y)\n    a = rng.integers(0, 256, (n, 4), dtype=np.uint8)\n    b = rng.integers(0, 256, (n, 4), dtype=np.uint8)\n    equal = np.all(a == b, axis=1)\n    while np.any(equal):\n        b[equal] = rng.integers(0, 256, (int(equal.sum()), 4), dtype=np.uint8)\n        equal = np.all(a == b, axis=1)\n    b[y == 1] = a[y == 1] ^ delta\n    keys = rng.integers(0, 256, (n, 8), dtype=np.uint8)\n    c0 = cipher.evaluate_vectorized([a.T.copy(), keys.T.copy()])[0]\n    c1 = cipher.evaluate_vectorized([b.T.copy(), keys.T.copy()])[0]\n    features = np.unpackbits(np.concatenate([c0, c1], axis=1), axis=1)\n    assert features.shape == (n, 64)\n    return features.astype(np.float32), y, {row.tobytes() for row in keys}\n\ntrain_x, train_y, train_keys = sample(8192, 101)\nval_x, val_y, val_keys = sample(2048, 202)\ntest_x, test_y, test_keys = sample(4096, 303)\nassert train_keys.isdisjoint(val_keys | test_keys) and val_keys.isdisjoint(test_keys)\n\nnet = NeuralNetworkTests(cipher).get_neural_network(\n    \"gohr_resnet\", input_size=64, word_size=16, depth=1\n)\nnet.fit(train_x, train_y, validation_data=(val_x, val_y),\n        epochs=3, batch_size=256, verbose=2)\npred = net.predict(test_x, verbose=0).reshape(-1)\nhits = int(np.count_nonzero((pred >= 0.5) == test_y))\nprint({\"rounds\": 3, \"hits\": hits, \"n\": len(test_y), \"accuracy\": hits / len(test_y)})\nnet.save(\"speck3_study.h5\")"
          ],
          [
            "p",
            "研究时至少报告算法与威胁模型、样本量和成本、准确率及区间、每轮表现、不同种子或密钥分组、简单差分统计基线。增加轮数后信号可能变弱；更大模型也可能过拟合，需使用相同预算和独立评估。密钥恢复另需攻击流程、密钥排名和复杂度证据。"
          ]
        ],
        "sources": [
          "neural",
          "speck-code",
          "speck-test"
        ]
      }
    }
  },
  "12": {
    "question": "AutoND 搜索什么，在哪一步才训练网络？",
    "checks": [
      "先用采样偏差筛候选差分，再用网络评估候选。",
      "find_good_input_difference_for_neural_distinguisher 搜索，run_autond_pipeline 接数据与网络。",
      "可复用候选生成和评分，再设计独立复核。",
      "启发式最高分与最高验证准确率均不保证全局最优或攻击效果。"
    ],
    "sections": {
      "pipeline": {
        "blocks": [
          [
            "flow",
            "AutoND 由候选搜索接到逐轮训练",
            [
              [
                "Cipher + difference_positions",
                "候选输入差分",
                "按允许变化的输入打包差分，构造初始种群"
              ],
              [
                "候选 + 基准样本",
                "逐轮输出差分",
                "对基准和扰动输入批量求值"
              ],
              [
                "逐轮差分",
                "偏差评分与选择",
                "对输出比特偏离 1/2 的幅度取平均，累加轮权重"
              ],
              [
                "高分种群",
                "新候选",
                "异或交叉、随机位翻转、去重后保留高分"
              ],
              [
                "选中差分",
                "DBitNET 或 Gohr 网络",
                "生成数据，选择起始轮并训练"
              ],
              [
                "验证记录",
                "独立评估",
                "由研究者冻结候选与轮数，另行采样复核"
              ]
            ],
            "候选评分由样本的边际偏差产生。训练阶段才使用网络；用另取的数据判断候选是否稳定。"
          ],
          [
            "formula",
            "标签源码中的评分思路",
            "score(Δ) = Σᵢ i · meanⱼ |meanₛ ΔCᵢ,ⱼ,ₛ − 1/2|。"
          ],
          [
            "p",
            "i 为代码中的评估轮权重，j 为输出位，s 为样本。搜索会在当前候选的轮分数最大值低于阈值时停止继续评估。该指标衡量输出位边际偏差；位间相关和密文对中的其他结构可能不反映在分数中。"
          ]
        ],
        "sources": ["autond", "neural", "autond-paper"]
      },
      "interfaces": {
        "blocks": [
          [
            "p",
            "difference_positions 按 cipher.inputs 排列；Speck 这里用 [True, False] 搜索明文差分。v3.2.0 先调用候选搜索，选排序末尾的高分候选，再用 max(1, highest_round−3) 作训练起点。DBitNET 是可选默认网络，也能用 gohr_resnet。"
          ],
          [
            "p",
            "训练函数以按轮最高验证准确率决定是否推进，门槛写成 0.5+10√⌊N/4⌋/N，N 为验证样本量，且训练循环只在轮数小于对象总轮数时运行。这是实现里的推进规则，独立推断时需另外处理轮数、epoch 和候选选择。"
          ],
          [
            "code",
            "用小预算走一遍 AutoND 的接口",
            "python",
            "按 v3.2.0 源码核对 · 未执行 · 只用于接口检查",
            "from claasp.ciphers.block_ciphers.speck_block_cipher import SpeckBlockCipher\nfrom claasp.cipher_modules.neural_network_tests import NeuralNetworkTests\n\ncipher = SpeckBlockCipher(number_of_rounds=8)\ntester = NeuralNetworkTests(cipher)\nout = tester.run_autond_pipeline(\n    difference_positions=[True, False],\n    optimizer_samples=256,\n    optimizer_generations=3,\n    training_samples=4096,\n    testing_samples=2048,\n    number_of_epochs=1,\n    neural_net=\"dbitnet\",\n)\nprint(out[\"input_parameters\"][\"test_name\"])\nprint(out[\"test_results\"][\"round_start\"])\nprint(out[\"test_results\"][\"plaintext\"][\"cipher_output\"].keys())"
          ]
        ],
        "sources": ["autond", "neural", "autond-paper"]
      },
      "decisions": {
        "blocks": [
          [
            "table",
            [
              "自动步骤",
              "研究者决定",
              "要记录的限制"
            ],
            [
              [
                "候选打包、扰动求值、偏差评分",
                "允许改变的输入、轮数范围、采样和搜索预算",
                "字节对齐、可用轮输出、候选数量和峰值内存"
              ],
              [
                "生成数据、训练、推进和汇报",
                "正负样本定义、网络、种子、停止条件",
                "验证峰值、同批筛选、不同超参预算"
              ],
              [
                "选出评分较高的差分",
                "冻结候选后与人工差分、随机差分或已有基线比较",
                "稳定性、独立测试与计算成本"
              ]
            ]
          ],
          [
            "p",
            "批量评估的数组规模大致随候选数×每候选样本数×输出字节数增长。小规模先查看形状、轮输出标签和实际耗时。相关密钥、多输入差分和超出字节打包假设的情况应单独验证。"
          ]
        ],
        "sources": ["autond", "neural", "autond-paper"]
      }
    }
  },
  "13": {
    "question": "怎样区分标签源码、文档、官方测试与本站运行证据？",
    "checks": [
      "模型、算法和运行环境需要各自留证。",
      "源码目录、测试和发布说明可交叉核对接口和变化。",
      "用覆盖表定位已经可查的能力与实验需要。",
      "历史文档条目、静态类声明和通过运行是不同证据。"
    ],
    "sections": {
      "audit-scope": {
        "blocks": [
          [
            "p",
            "核查以 Git 标签 v3.2.0 和提交 071ab638… 为准。公开 API 目录可导航，标签源码用于确认入口与参数，官方测试显示发布者计划验证的行为。本站用可独立运行的教学例做核对，依赖 Sage 或求解器的片段标为未执行。"
          ],
          [
            "p",
            "模块族包括 Cipher 与组件，生成与评估，SAT/CMS、SMT、MILP、MiniZinc 和代数模型，测试与报告、逆向表示、统计数据、神经网络和 AutoND。按目录静态列出可用入口，再用任务配置补上支持条件。"
          ]
        ],
        "sources": [
          "release",
          "docs",
          "paper"
        ]
      },
      "coverage": {
        "blocks": [
          [
            "table",
            [
              "功能",
              "标签中可追溯证据",
              "使用条件与对应章"
            ],
            [
              [
                [
                  "组件表示 / 图",
                  "cipher"
                ],
                "Cipher、Component、Round、graph_generator",
                "端口位宽与拓扑；02–03"
              ],
              [
                [
                  "执行 / 代码生成",
                  "eval"
                ],
                "标量、向量化、C 入口；Speck 向量测试",
                "组件与后端、编译器和数据形状；05"
              ],
              [
                [
                  "差分 / 线性路径",
                  "sat-diff"
                ],
                "SAT/CMS、SMT、MILP、CP 各自模型类",
                "逐模型核对组件、位宽与权重；06–08"
              ],
              [
                [
                  "截断 / 不可能 / 差分—线性",
                  "diff-linear"
                ],
                "专用子类及固定条件接口",
                "不同变体分布在不同后端；06、08"
              ],
              [
                [
                  "代数",
                  "algebraic"
                ],
                "AlgebraicModel、AlgebraicTests",
                "SageMath 多项式和资源；09"
              ],
              [
                [
                  "雪崩 / 统计数据",
                  "avalanche"
                ],
                "AvalancheTests、DatasetGenerator",
                "样本模式与观察标签；10"
              ],
              [
                [
                  "随机性检验",
                  "nist-code"
                ],
                "NISTStatisticalTests、DieharderTests",
                "外部程序和测试数据；10"
              ],
              [
                [
                  "连续扩散 / 组件性质",
                  "cda"
                ],
                "ContinuousDiffusionAnalysis、CipherComponentsAnalysis",
                "核对连续模型和组件适用性；10、13"
              ],
              [
                [
                  "神经 / AutoND",
                  "neural"
                ],
                "NeuralNetworkTests 的数据、训练与搜索入口",
                "字节打包、轮输出、Keras；11–12"
              ],
              [
                [
                  "逆向表示 / 报告",
                  "inverse"
                ],
                "cipher_inverse、Report",
                "满足可逆组件连接，或符合报告输入；13"
              ],
              [
                [
                  "Division trail search",
                  "division-doc"
                ],
                "公开文档列出 MilpDivisionTrailModel；标签 Python 源码未定位对应模块",
                "文档可见，运行支持待核"
              ],
              [
                "新关系与自定义样本",
                "可复用执行器并自行定义生成器和约束",
                "研究扩展，明确检验协议；15、17"
              ]
            ]
          ],
          [
            "inventory",
            "models"
          ]
        ],
        "sources": [
          "cipher",
          "eval",
          "generator",
          "sat",
          "smt",
          "milp",
          "cp",
          "neural"
        ]
      },
      "extra-audit": {
        "blocks": [
          [
            "p",
            "连续扩散模块用连续输入表征和组件的连续评估近似来估计扩散、雪崩及中性等指标；它与离散单比特翻转矩阵使用不同度量。CipherComponentsAnalysis 分析已识别组件的性质，例如 S-box 的差分和线性指标。"
          ],
          [
            "p",
            "cipher_inverse() 尝试构造反向组件表示；给定图必须有可逆操作和足够的反向信息，需用正逆往返向量验证。差分—线性模型在指定划分下把前段差分与后段掩码约束联系起来，需检查定义、组件支持与独立验证。"
          ],
          [
            "note",
            "文档和标签差异",
            "公开文档有 Division trail search 页面，v3.2.0 标签的 claasp/ 源码树未找到对应 division_trail_search 模块。在此版本把它记作文档证据，使用前需找到实际实现版本。"
          ]
        ],
        "sources": [
          "components",
          "cda",
          "inverse",
          "diff-linear",
          "division-doc"
        ]
      }
    }
  },
  "14": {
    "question": "在远程 Linux 上怎样获得可追溯的 CLAASP 环境？",
    "checks": [
      "该标签依赖 SageMath 与多个可选后端；Python 和包要在实际运行环境中核对。",
      "官方 Dockerfile 提供 claasp-base 和 claasp-lib 目标。",
      "用固定标签、官方向量和指定求解器做分层验证。",
      "容器构建、许可证、GPU 和求解器是否可用取决于机器和配置。"
    ],
    "sections": {
      "environment": {
        "blocks": [
          [
            "p",
            "在 Windows 上编辑脚本和收集结果，先在远程 Linux 容器跑库与求解器。v3.2.0 的 Dockerfile 以 Ubuntu 22.04 为基底，安装 SageMath 9.5-4 并钉选依赖。用 sage -python 查看实际解释器和包路径。选择源码安装时，应先备好与标签相容的 Sage 环境，再按 Makefile 安装。"
          ],
          [
            "p",
            "官方用户指南包含 pip 入口。安装器能否解析包与运行时能否导入 Sage、调用求解器是不同检查；记录解释器、版本和依赖来源。Windows 原生外部可执行文件兼容性在此站未运行验证。"
          ]
        ],
        "sources": [
          "docker",
          "guide",
          "make",
          "release"
        ]
      },
      "dependencies": {
        "blocks": [
          [
            "table",
            [
              "任务",
              "主要运行依赖",
              "检查点"
            ],
            [
              [
                "算法执行 / 代数",
                "SageMath、Python、NumPy；C 执行另需编译工具",
                "确认 sys.executable，先过官方测试向量"
              ],
              [
                "SAT / SMT",
                "示例默认外部 CryptoMiniSat、Z3",
                "核对可执行文件与 CLAASP 的 solver_names() 列表"
              ],
              [
                "MILP / CP",
                "Sage 数值优化后端；MiniZinc 与所选求解器",
                "检查 GLPK／Chuffed 等实际后端，商用求解器另看许可证"
              ],
              [
                "神经",
                "标签 Dockerfile 固定 TensorFlow 2.13.0 与 Keras 2.13.1",
                "小样本可先在 CPU 验证接口。大量训练按硬件、驱动和预算决定 GPU。"
              ],
              [
                "NIST / Dieharder",
                "独立测试可执行文件与有效的输入参数",
                "先验证程序版本、可读写目录与样本长度"
              ]
            ]
          ]
        ],
        "sources": [
          "docker",
          "sat",
          "smt",
          "milp",
          "cp",
          "neural"
        ]
      },
      "smoke": {
        "blocks": [
          [
            "p",
            "以下命令用于已配置 Docker 的远程 Linux。最小验收包括标签与解释器记录、导入、Speck 官方向量，以及所需模型的单独小规模求解。官方 Dockerfile 的部分依赖从外部取回，长期复现时保存镜像摘要和工具版本。"
          ],
          [
            "code",
            "在远程 Linux 上按标签构建并运行最小验证",
            "bash",
            "官方 Dockerfile 的 claasp-lib 目标 · 命令未执行",
            "git clone --depth 1 --branch v3.2.0 https://github.com/Crypto-TII/claasp.git claasp-v320\ncd claasp-v320\ngit rev-parse HEAD\ndocker build -f docker/Dockerfile --target claasp-lib -t claasp:v3.2.0 .\ndocker run --rm claasp:v3.2.0 sage -python -c 'import sys; print(sys.version, sys.executable)'\ndocker run --rm claasp:v3.2.0 sage -python -m pytest -q tests/unit/ciphers/block_ciphers/speck_block_cipher_test.py"
          ]
        ],
        "sources": [
          "docker",
          "make",
          "speck-test"
        ]
      }
    }
  },
  "15": {
    "question": "想添加算法、约束或样本构造时，应从哪层改起？",
    "checks": [
      "先判断改动发生在算法表示、模型语义还是实验协议。",
      "从 cipher.py、editor.py、component.py 追到 evaluator 和各模型。",
      "使用小输入穷举和已知向量，把变更定位到一层验证。",
      "每新增一个后端声明都需要独立检查语义和结果，不从另一后端类推。"
    ],
    "sections": {
      "reading": {
        "blocks": [
          [
            "p",
            "先读一个熟悉算法的构造，例如 SpeckBlockCipher，然后看 Cipher 怎样添加轮与组件、保存输入位置和输出标签。用 as_python_dictionary() 与组件 ID 对照实际执行，沿 evaluator 到 code_generator。求解问题则从对应模型类的 build 方法找每个组件的约束入口，再读结果解析。"
          ]
        ],
        "sources": [
          "cipher",
          "editor",
          "component",
          "eval",
          "generator",
          "sat"
        ]
      },
      "extensions": {
        "blocks": [
          [
            "table",
            [
              "要改什么",
              "从哪里入手",
              "首个验收"
            ],
            [
              [
                "新算法",
                "在 Cipher 上用已有组件拼轮结构",
                "和规范向量或独立参考对比"
              ],
              [
                "新组件",
                "为组件增加表示、执行语义和所需后端编码",
                "穷举小位宽，覆盖异常尺寸与位序"
              ],
              [
                "新模型",
                "写清变量、允许关系、固定条件和权重，在对应后端建约束",
                "比较穷举允许集合与求解器输出"
              ],
              [
                "统计测试",
                "复用 evaluator / DatasetGenerator，明确采样与指标",
                "人工可算的对照组能检测指标实现"
              ],
              [
                "神经 / 新样本",
                "使用自定义 Keras 模型和数据生成器，或直接调用 fit/predict",
                "检查形状、类平衡、分组切分与公平预算"
              ]
            ]
          ]
        ],
        "sources": [
          "component",
          "editor",
          "sat",
          "neural",
          "stats-data"
        ]
      },
      "validation": {
        "blocks": [
          [
            "p",
            "示例扩展一个四位、由常量和 XOR 组成的置换，完整枚举输入验证。研究代码还应检查不同位宽、轮连接、输出标签、独立参考、需要的模型后端及历史调用参数。单独记录后端不支持的条件。"
          ],
          [
            "code",
            "扩展最小示例：固定常量的 4 位 XOR 原语",
            "python",
            "按 v3.2.0 对象接口核对 · 未执行 CLAASP",
            "from claasp.cipher import Cipher\n\nclass NibbleXor(Cipher):\n    def __init__(self, constant=3):\n        if not 0 <= constant < 16:\n            raise ValueError(\"constant must fit in 4 bits\")\n        super().__init__(\"nibble_xor\", \"permutation\", [\"input\"], [4], 4)\n        self.add_round()\n        k = self.add_constant_component(4, constant)\n        bits = list(range(4))\n        out = self.add_XOR_component([\"input\", k.id], [bits, bits], 4)\n        self.add_cipher_output_component([out.id], [bits], 4)\n\nfor constant in (0, 3, 15):\n    cipher = NibbleXor(constant)\n    assert all(cipher.evaluate([x]) == x ^ constant for x in range(16))\nprint(cipher.as_python_dictionary().keys())"
          ]
        ],
        "sources": [
          "cipher",
          "editor",
          "tester",
          "speck-test"
        ]
      }
    }
  }
});
