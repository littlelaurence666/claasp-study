// 第 06–10 章内容。
Object.assign(window.CLAASP_LESSONS, {
  "10": {
    "question": "翻转一个输入位后，怎样测量各轮的输出变化？",
    "checks": [
      "雪崩向量记录每个输入位扰动对各输出位的经验翻转率。",
      "AvalancheTests、DatasetGenerator、NIST 和 Dieharder 接口分别组织数据和结果。",
      "相同采样配置下的逐轮矩阵能定位扩散慢的部位。",
      "样本统计对分布、参数和多重比较敏感，安全性还需专门分析。"
    ],
    "sections": {
      "statistics": {
        "blocks": [
          [
            "p",
            "固定其他输入的采样规则，对选定输入 i 配对运行原值和翻转第 i 位后的值。统计输出 j 在 N 对样本中被翻转的频率。pᵢⱼ 接近 1/2 表示这一配置下的边际翻转较均衡；同时记录平均翻转数及位间差异。"
          ],
          [
            "formula",
            "经验翻转率",
            "p̂ᵢⱼ = (1/N) Σₛ 1{ F(xˢ)ⱼ ≠ F(xˢ ⊕ eᵢ)ⱼ }。"
          ],
          [
            "table",
            [
              "入口",
              "数据与输出",
              "关注的信号"
            ],
            [
              [
                "AvalancheTests",
                "成对输入与中间输出，按输入位和输出位置统计",
                "依赖性、均匀性和扩散随轮数变化"
              ],
              [
                "DatasetGenerator",
                "avalanche、random、correlation、CBC、high density、low density 等数据",
                "不同输入生成方案下的位流"
              ],
              [
                "NISTStatisticalTests / DieharderTests",
                "准备输入数据，调用外部测试程序并解析报告",
                "特定统计量与检验结果，须记录显著性阈值和样本长度"
              ],
              [
                "ContinuousDiffusionAnalysis",
                "连续扰动表征、采样与近似评估",
                "不同输入扰动下的扩散趋势，定义与布尔翻转率分开"
              ]
            ]
          ],
          [
            "p",
            "NIST 的文档明确说明统计测试不能替代密码分析。若对多轮、多位和多项检验同时筛选，报告检验数量、控制方法或预先指定的比较。"
          ]
        ],
        "sources": [
          "avalanche",
          "stats-data",
          "nist-code",
          "dieharder",
          "nist"
        ]
      },
      "rounds": {
        "blocks": [
          [
            "p",
            "固定明文、密钥分布、随机抽样规则、样本量和输出标签，按轮汇报矩阵和误差。相同密钥下生成的大量样本可能共享依赖；需要时按独立密钥批次估计不确定性。"
          ],
          [
            "code",
            "取 Speck 的雪崩概率向量",
            "python",
            "按标签单元测试核对 · 未执行 CLAASP",
            "from claasp.cipher_modules.avalanche_tests import AvalancheTests\nfrom claasp.ciphers.block_ciphers.speck_block_cipher import SpeckBlockCipher\n\ncipher = SpeckBlockCipher(block_bit_size=16, key_bit_size=32, number_of_rounds=5)\nprobe = AvalancheTests(cipher)\nvectors = probe.avalanche_probability_vectors(100)\nprint(vectors.keys())\nprint(probe.compute_criterion_from_avalanche_probability_vectors(vectors, 0.2).keys())"
          ],
          [
            "p",
            "代码首先查看结果键，避免把 round_output 与 cipher_output 混作同一轮。最小调用的样本数只用于检查数据形状；研究报告应另外给出样本规模、误差和复现实验。"
          ]
        ],
        "sources": [
          "avalanche",
          "cda",
          "speck-test"
        ]
      }
    }
  },
  "06": {
    "question": "怎样把输入差分、组件概率和整条路径区分开？",
    "checks": [
      "DDT 统计一对输入在 S-box 上得到指定输出差分的次数。",
      "SAT 差分模型拼接局部传播约束并编码权重。",
      "可把高概率候选用于采样或提出可检验的轮间传播假设。",
      "权重最小的路径与最可能的端到端差分是不同对象。"
    ],
    "sections": {
      "concepts": {
        "blocks": [
          [
            "p",
            "取两次执行的输入 x、x′，XOR 输入差分 a=x⊕x′，输出差分 b=F(x)⊕F(x′)。固定 a 后遍历 x；某些 b 出现更频繁，这就形成可利用的统计偏差。按模加定义的差分是另一种量，本文公式及标签 XOR 差分模型都使用异或。"
          ],
          [
            "formula",
            "差分分布表",
            "DDT[a,b] = #{x : S(x) ⊕ S(x ⊕ a) = b}\np(a → b) = DDT[a,b] / 2ⁿ；w = −log₂ p。"
          ],
          [
            "p",
            "n 是 S-box 输入位数，概率以均匀 x 为条件。第 03 章的 S-box 中，a=1 只产生 0x3、0x7、0x9、0xD，各 4 次。p=1/4，单次代换的权重是 2。零计数表示这个局部转移不可能。"
          ],
          [
            "spectrum",
            "ddt"
          ],
          [
            "code",
            "用 16 个输入枚举 DDT 的一行",
            "python",
            "可独立运行 · 教学穷举结果",
            "from collections import Counter\n\nS = [12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]\na = 1\nrow = Counter(S[x] ^ S[x ^ a] for x in range(16))\nassert sum(row.values()) == 16\nassert dict(row) == {3: 4, 7: 4, 9: 4, 13: 4}\nprint({hex(b): row[b] / 16 for b in sorted(row)})"
          ]
        ],
        "sources": [
          "present-code",
          "sat-diff"
        ]
      },
      "propagation": {
        "blocks": [
          [
            "flow",
            "从局部传播到多轮路径",
            [
              [
                "(ΔP, ΔK)",
                "第 0 轮差分",
                "固定密钥时令 ΔK=0"
              ],
              [
                "第 0 轮差分",
                "组件的候选差分",
                "线性组件给确定关系，非线性组件有允许转移和代价"
              ],
              [
                "候选组件差分",
                "第 1 轮及后续",
                "连线约束使差分一致，继续选择局部转移"
              ],
              [
                "一条指定路径",
                "端到端差分",
                "对相同首尾条件的各条路径区分并汇总"
              ]
            ],
            "箭头承载差分条件，路径明确中间状态。全差分对中间值求和；若模型乘局部概率，需要明确统计假设与密钥设置。"
          ],
          [
            "p",
            "严格地说，联合概率是逐步条件概率的乘积。把每步替换成仅依赖当前差分的 DDT 概率需要相应的分布或独立性条件。固定密钥及共享中间状态会带来依赖。研究中可用小规模穷举、样本估计或该标签提供的 checker 检查见证，再报告模型权重与实测频率。"
          ]
        ],
        "sources": [
          "paper",
          "sat-diff"
        ]
      },
      "search": {
        "blocks": [
          [
            "table",
            [
              "步骤",
              "怎么做",
              "如何解释"
            ],
            [
              [
                "构造",
                "取 Cipher 并建立 SatXorDifferentialModel，模型调用组件的 XOR 差分约束。",
                "局部支持程度由组件和后端决定。"
              ],
              [
                "固定",
                "使用 set_fixed_variables 指定输入 ID、位位置和值；还可固定目标输出 ID。",
                "位序先和标量执行对齐，排除全零差分等退化情形。"
              ],
              [
                "搜索",
                "find_one 查可行路径；find_lowest_weight 按权重迭代；固定权重/区间接口用于枚举。",
                "枚举数量受预算、去重变量及模型表达影响。"
              ],
              [
                "验证",
                "核对 status、total_weight、components_values、模型参数与求解器。",
                "未求到解与证明不可行须看终止状态；给不可行问题设显式外部限时。"
              ]
            ]
          ],
          [
            "p",
            "截断差分只保留某些比特或字的活动类别。不可能差分研究需要严格的模型和固定边界。一个限制模型在某权重下无解，证明的是该模型的该权重范围。"
          ]
        ],
        "sources": [
          "sat-diff",
          "sat",
          "model-util"
        ]
      },
      "worked-example": {
        "blocks": [
          [
            "p",
            "先用 DDT 解释一个局部代价，再用 Speck 的模加、旋转和异或组合观察三轮路径。下例指定明文差分 0x00400000 与零密钥差分；它查询可行路径，保存组件值以便复查。"
          ],
          [
            "code",
            "固定同密钥输入差分，查一条三轮 Speck 路径",
            "python",
            "按 v3.2.0 源码核对 · 需 SAT 求解器 · 未执行求解",
            "from claasp.ciphers.block_ciphers.speck_block_cipher import SpeckBlockCipher\nfrom claasp.cipher_modules.models.sat.sat_models.sat_xor_differential_model import (\n    SatXorDifferentialModel,\n)\nfrom claasp.cipher_modules.models.utils import integer_to_bit_list, set_fixed_variables\n\ncipher = SpeckBlockCipher(block_bit_size=32, key_bit_size=64, number_of_rounds=3)\ndelta = 0x00400000\nfixed = [\n    set_fixed_variables(\"key\", \"equal\", list(range(64)), [0] * 64),\n    set_fixed_variables(\"plaintext\", \"equal\", list(range(32)),\n                        integer_to_bit_list(delta, 32, \"big\")),\n]\nsolution = SatXorDifferentialModel(cipher).find_one_xor_differential_trail(\n    fixed_values=fixed\n)\nprint(solution.get(\"status\"), solution.get(\"total_weight\"))\nfor name, item in (solution.get(\"components_values\") or {}).items():\n    print(name, item)"
          ],
          [
            "p",
            "有了路径后可以逐轮提取指定组件，检查具体明文密钥对是否匹配，再将命中率、样本量与模型代价分开记录。"
          ]
        ],
        "sources": [
          "speck-code",
          "sat-diff",
          "model-util"
        ]
      }
    }
  },
  "07": {
    "question": "一条线性逼近的偏差、相关性和 LAT 表项有什么关系？",
    "checks": [
      "掩码选出异或求和的比特，相关性是线性等式成立与不成立的差。",
      "SatXorLinearModel 搜索由组件掩码与连线构成的路径。",
      "把同一 S-box 的 LAT 与 DDT 并排核对，可以区分奇偶关系和成对差分。",
      "多条同端点路径的符号与密钥影响必须进入线性包络分析。"
    ],
    "sections": {
      "linear-theory": {
        "blocks": [
          [
            "p",
            "掩码 a 与 x 的二元内积 a·x，是被掩码选中的比特异或。取输出掩码 b，考察 a·x ⊕ b·S(x) 是否等于 0。若 x 均匀，p 是等式成立的概率，ε=p−1/2，C=2p−1。"
          ],
          [
            "formula",
            "本章 LAT 表项约定",
            "W[a,b] = Σₓ (−1)^(a·x ⊕ b·S(x)) = #相等 − #不等\nC = W[a,b] / 2ⁿ；ε = C / 2。"
          ],
          [
            "p",
            "有些 LAT 用偏差计数或归一化相关性作为表项，本页显示 Walsh 和 W。4 位 S-box 中，a=0x1、b=0xF 时等式成立 12 次，W=8、C=1/2、ε=1/4；负值说明不相等更常见。"
          ],
          [
            "spectrum",
            "lat"
          ],
          [
            "code",
            "直接统计掩码方程成立的次数",
            "python",
            "可独立运行 · 教学穷举结果",
            "S = [12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]\na, b = 0x1, 0xF\nparity = lambda value: value.bit_count() & 1\nequal = sum(parity(a & x) == parity(b & S[x]) for x in range(16))\nwalsh = 2 * equal - 16\nassert (equal, walsh) == (12, 8)\nprint(equal / 16, walsh / 16)"
          ],
          [
            "p",
            "线性路径把各轮内部掩码固定。局部相关性可以作为路径贡献的因子，但同一首尾掩码的线性包络是有符号的和，密钥异或可能改变符号。只比较绝对代价会漏掉叠加或抵消。"
          ]
        ],
        "sources": [
          "sbox",
          "sat-lin"
        ]
      },
      "linear-model": {
        "blocks": [
          [
            "p",
            "差分路径沿数据依赖传递变化量；线性路径传递选择比特的掩码，扇出在掩码合并时要按异或规则处理。编码从 S-box 的非零相关表项和各组件关系构建。读模型输出时先核实所选版本、位序和权重定义，再从掩码回到组件。"
          ],
          [
            "code",
            "查一条两轮 XOR 线性路径",
            "python",
            "按 v3.2.0 源码核对 · 需 SAT 求解器 · 未执行求解",
            "from claasp.ciphers.block_ciphers.speck_block_cipher import SpeckBlockCipher\nfrom claasp.cipher_modules.models.sat.sat_models.sat_xor_linear_model import (\n    SatXorLinearModel,\n)\nfrom claasp.cipher_modules.models.utils import set_fixed_variables\n\ncipher = SpeckBlockCipher(number_of_rounds=2)\nnonzero = set_fixed_variables(\"plaintext\", \"not_equal\", list(range(32)), [0] * 32)\nresult = SatXorLinearModel(cipher).find_one_xor_linear_trail(fixed_values=[nonzero])\nprint(result.get(\"status\"), result.get(\"total_weight\"))\nprint(result.get(\"components_values\"))"
          ],
          [
            "p",
            "例子只查询非零明文掩码的一条可行路径。若要找最优模型权重，读取 find_lowest_weight_xor_linear_trail，明确密钥编排处理以及固定的输入、输出掩码。推断整体相关性时还需要符号和同端点路径。"
          ]
        ],
        "sources": [
          "sat-lin",
          "model-util",
          "sbox"
        ]
      }
    }
  },
  "08": {
    "question": "同一个 1 位轮函数怎样变成四种求解问题？",
    "checks": [
      "局部组件关系加连线等式构成全局模型。",
      "SAT/SMT/MILP/MiniZinc 子类组织变量、约束、代价与解析器。",
      "同一个教学函数可在四种后端用穷举检查关系等价。",
      "可行解、最优解、不可行与超时需要按求解器状态区分。"
    ],
    "sections": {
      "models": {
        "blocks": [
          [
            "p",
            "先明确任务是精确执行、差分、线性、截断还是不可能传播。相同轮函数可以产生不同变量和目标。切换下方方式，比较 1 位 XOR/AND、S-box 查表和模加如何表达。"
          ],
          [
            "methods"
          ]
        ],
        "sources": [
          "sat",
          "smt",
          "milp",
          "cp",
          "release"
        ]
      },
      "encoding": {
        "blocks": [
          [
            "flow",
            "组件关系与求解器之间的接口",
            [
              [
                "轮函数表达式",
                "按位／按字变量",
                "给输入、输出和需要的中间量命名"
              ],
              [
                "每个组件",
                "局部关系与代价",
                "按执行、差分或线性语义编码 XOR、AND、S-box、模加"
              ],
              [
                "连线 + 固定条件",
                "全局模型",
                "共享变量或添加等式；设置非零、端点或权重"
              ],
              [
                "全局模型",
                "SAT / SMT / MILP / CP 后端",
                "判断可行，按条件枚举或优化"
              ],
              [
                "求解器输出",
                "路径或见证",
                "解析状态、位值、代价及耗时"
              ]
            ],
            "原始边传送值，约束边传送变量间关系。判断的证据来自所用编码、求解器、范围和终止状态。"
          ],
          [
            "p",
            "一般的 n 位模加可以用进位递推表达，最终溢出丢弃。S-box 可列举允许元组，差分与线性使用各自的允许转移及代价。工程实现会依据组件、字宽和后端换用紧凑编码。"
          ]
        ],
        "sources": [
          "component",
          "sat-diff",
          "smt",
          "milp",
          "cp"
        ]
      },
      "comparison": {
        "blocks": [
          [
            "table",
            [
              "方式",
              "v3.2.0 入口与默认后端",
              "主要瓶颈与适用点"
            ],
            [
              [
                "SAT / CMS",
                "SatModel，默认外部 CryptoMiniSat；CMS 子类可使用 XOR 表达。",
                "布尔门及位级关系直接，权重计数、查表或轮数增加会扩大模型。"
              ],
              [
                "SMT",
                "SmtModel，默认外部 Z3。",
                "能用 SMT-LIB 布尔／位向量表达；代价比较仍依赖实际编码。"
              ],
              [
                "MILP",
                "MilpModel，默认 GLPK。",
                "以线性约束与整数变量表达关系和目标；注意松弛强弱、数值和可行间隙。"
              ],
              [
                "CP",
                "MznModel，MiniZinc，默认 Chuffed。",
                "有限域与表约束自然；传播强度受模型与求解器影响。"
              ]
            ]
          ],
          [
            "p",
            "跨后端比较要固定算法参数、组件语义、权重定义、硬件和时限，报告建模与求解两段时间。某后端的名称可列出，也要检查可执行文件、许可证和具体模型支持。"
          ]
        ],
        "sources": [
          "release",
          "sat",
          "smt",
          "milp",
          "cp"
        ]
      },
      "derive": {
        "blocks": [
          [
            "p",
            "设 1 位输入 p、k、q，令 t=p⊕k、y=t∧q。为 XOR 排除四个非法三元组，为 AND 写出必要充分的三条子句。"
          ],
          [
            "formula",
            "XOR 的 CNF",
            "(p ∨ k ∨ ¬t) ∧ (p ∨ ¬k ∨ t) ∧ (¬p ∨ k ∨ t) ∧ (¬p ∨ ¬k ∨ ¬t)"
          ],
          [
            "formula",
            "AND 的 CNF",
            "(¬t ∨ ¬q ∨ y) ∧ (t ∨ ¬y) ∧ (q ∨ ¬y)"
          ],
          [
            "formula",
            "同一个关系的 MILP 表达",
            "p + k = t + 2u，u ∈ {0,1}\ny ≤ t，y ≤ q，y ≥ t + q − 1，所有位 ∈ {0,1}。"
          ],
          [
            "p",
            "p=1、k=0、q=1 时，两个后端都只允许 t=1、y=1。可用这个有限检查复核编码；更大组件还要检查端序、字宽、接线以及对应语义。"
          ],
          [
            "code",
            "穷举验证两组件 CNF 的合法输出",
            "python",
            "可独立运行 · 教学穷举结果",
            "from itertools import product\n\ndef constraints(p, k, q, t, y):\n    clauses = (\n        p or k or not t,\n        p or not k or t,\n        not p or k or t,\n        not p or not k or not t,\n        not t or not q or y,\n        t or not y,\n        q or not y,\n    )\n    return all(clauses)\n\nfor p, k, q, t, y in product(range(2), repeat=5):\n    expected = (t == (p ^ k)) and (y == (t & q))\n    assert constraints(p, k, q, t, y) == expected"
          ]
        ],
        "sources": [
          "sat",
          "component",
          "modadd",
          "sbox"
        ]
      }
    }
  },
  "09": {
    "question": "布尔函数怎样转成可以消元的多项式系统？",
    "checks": [
      "ANF 把布尔函数写成 GF(2) 上的平方自由单项式异或。",
      "AlgebraicModel 构造组件多项式和连接关系，SageMath 处理布尔多项式。",
      "可比较轮数变化时的次数、项数和变量数。",
      "次数与求解时间受表示和问题条件影响，需要独立证据解释。"
    ],
    "sections": {
      "algebra": {
        "blocks": [
          [
            "p",
            "GF(2) 的元素只有 0、1，加法是 XOR，乘法是 AND。每个输入位满足 xᵢ²=xᵢ，因此可以用平方自由单项式表示布尔函数。输出位的代数次数是出现项中变量数的最大值。"
          ],
          [
            "formula",
            "代数正规形",
            "f(x₀,…,xₙ₋₁) = ⊕ₘ cₘ ∏ᵢ∈m xᵢ，cₘ ∈ GF(2)。"
          ],
          [
            "p",
            "通过真值表的 Möbius 变换可得到系数。以最低位编号为 x₀，本课 S-box 的最低输出位是 y₀ = x₀ ⊕ x₂ ⊕ x₁x₂ ⊕ x₃，次数为 2。换用最高位先编号会改变公式外观。"
          ]
        ],
        "sources": [
          "algebraic",
          "sbox"
        ]
      },
      "algebra-model": {
        "blocks": [
          [
            "p",
            "令输出变量 yⱼ 与对应的多项式 fⱼ 相等，把关系写成 yⱼ⊕fⱼ=0。为连接同一条线的变量建立关系，固定外部明文、密文、密钥中的已知位，然后选择消元或求解方法。"
          ],
          [
            "p",
            "AlgebraicModel.polynomial_system() 生成系统，connection_polynomials() 描述连线，AlgebraicTests 汇报变量、方程、项数、次数等统计及其设置下的判定。Gröbner 基是保持同一理想的另一组生成元，可帮助化简、消元或判断矛盾；需要 SageMath 的布尔多项式支持和足够资源。"
          ],
          [
            "note",
            "证据边界",
            "超时是该配置下未得判定。比较不同表示时记录是否消除了中间变量、所用单项式顺序、已知条件和资源限制。"
          ]
        ],
        "sources": [
          "algebraic",
          "algebraic-tests"
        ]
      },
      "algebra-example": {
        "blocks": [
          [
            "p",
            "下面从 16 项真值表独立得到 ANF，并枚举验证。若要把它接入第 03 章的 CLAASP 小例，可对该 Cipher 构造 AlgebraicModel，查看 polynomial_system() 返回的组件和连接关系。"
          ],
          [
            "code",
            "求 PRESENT S-box 最低输出位的 ANF",
            "python",
            "可独立运行 · 教学穷举结果",
            "S = [12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]\ncoeff = [y & 1 for y in S]\nfor bit in range(4):\n    for mask in range(16):\n        if mask & (1 << bit):\n            coeff[mask] ^= coeff[mask ^ (1 << bit)]\n\nactive = [mask for mask, value in enumerate(coeff) if value]\nassert active == [1, 4, 6, 8]\nfor x in range(16):\n    actual = sum((x & mask) == mask for mask in active) % 2\n    assert actual == (S[x] & 1)\nprint(active)"
          ]
        ],
        "sources": [
          "algebraic",
          "present-code"
        ]
      }
    }
  }
});
