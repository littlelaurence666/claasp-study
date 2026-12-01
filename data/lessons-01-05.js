// 第 01–05 章内容。各节来源以 CLAASP_REFERENCES 中的 ID 引用。
Object.assign(window.CLAASP_LESSONS, {
  "01": {
    "question": "为什么同一个密码表示可以同时用来加密、生成约束和设计实验？",
    "checks": [
      "CLAASP 以可连接的密码组件表示为共同输入。",
      "算法类构建 Cipher，执行器与各分析模型读取这份结构。",
      "同一份定义可以用于交叉核对加密、路径和样本。",
      "求解得到的路径、统计量和模型准确率各自支持不同结论。"
    ],
    "sections": {
      "origin": {
        "blocks": [
          [
            "p",
            "手工重写同一个轮函数时，参考实现、差分模型和训练数据生成器很容易在位序、末轮处理或密钥编排上走散。CLAASP 把算法写成有向无环图上的组件连接。框架用这份描述派生执行代码、模型约束和分析入口，研究者可以沿同一组组件 ID 定位差异。"
          ],
          [
            "p",
            "项目由 Technology Innovation Institute 等研究人员在 ePrint 2023/622 介绍，源码以 GPLv3 发布。这里的示例固定到 v3.2.0 标签（071ab638…）。版本差异会影响调用和结果格式，例如该发布说明列出了 SAT 位 ID 生成和 MiniZinc 输入方式的变化。"
          ]
        ],
        "sources": [
          "paper",
          "release"
        ]
      },
      "position": {
        "blocks": [
          [
            "table",
            [
              "对象",
              "职责",
              "研究中怎样协作"
            ],
            [
              [
                "密码实现库",
                "按算法规范执行加解密或计算原语",
                "提供测试向量与独立参考，可用来检验 CLAASP 对象的执行。"
              ],
              [
                "CLAASP",
                "描述组件图，生成代码和特定分析模型，组织测试结果",
                "把加密、模型和样本对齐到同一轮结构。"
              ],
              [
                "SAT／SMT／MILP／CP 求解器",
                "在给定的变量、约束与目标下寻找或排除解",
                "接收已编码的问题，返回状态、见证或最优性信息。"
              ]
            ]
          ],
          [
            "p",
            "例如准备比较两个 Speck 输入差分时，先验证明文和密钥的字节序，再从固定轮数的对象生成候选路径和密文对。路径适合解释可能的传播机制，密文对适合检验给定数据分布下是否可区分。"
          ]
        ],
        "sources": [
          "paper",
          "cipher",
          "eval",
          "sat"
        ]
      },
      "boundary": {
        "blocks": [
          [
            "p",
            "适合的起点包括降轮路径搜索、组件表示的正确性检查、雪崩行为观察、差分数据生成与神经区分器基线。优先选择输出可独立检查、所需组件已有相应模型、样本规模可控的任务。"
          ],
          [
            "p",
            "研究问题若依赖设备侧信道、协议安全、生产级常时实现，或需要库中尚未编码的关系，需要另行定义模型与证据。路径存在性、实际概率、密钥恢复成本与完整密码安全性要分别论证。"
          ]
        ],
        "sources": [
          "paper",
          "speck-test"
        ]
      }
    }
  },
  "02": {
    "question": "一条加密或搜索请求会经过哪些对象和模块？",
    "checks": [
      "Cipher 持有输入描述、各轮和组件连接。",
      "执行走 evaluator 与 code_generator，求解走 component 编码与模型类。",
      "由组件 ID 与输入比特位置可从结果回到构造定义。",
      "执行覆盖某组件并不自动保证每个分析后端也支持它。"
    ],
    "sections": {
      "architecture": {
        "blocks": [
          [
            "flow",
            "同一份密码表示的四条用途",
            [
              [
                "算法类",
                "Cipher / 组件图",
                "构造轮、端口、组件及连线"
              ],
              [
                "Cipher / 组件图",
                "Evaluator / Code generator",
                "读取组件语义，产生标量、批量或 C 执行"
              ],
              [
                "Cipher / 组件图",
                "模型 → 求解器",
                "读取局部约束，拼接固定条件与目标"
              ],
              [
                "Evaluator",
                "统计测试 / 神经网络",
                "生成轮输出、数据集和标签"
              ],
              [
                "模型 / 测试",
                "结果字典 → Report",
                "保留模型、组件值、统计项或实验参数"
              ]
            ],
            "节点是实际的对象或模块职责。连线描述传递的结构、约束或数据。Report 是对结果的进一步整理，原始输出格式由调用接口决定。"
          ]
        ],
        "sources": [
          "paper",
          "cipher",
          "eval",
          "sat",
          "neural",
          "report"
        ]
      },
      "objects": {
        "blocks": [
          [
            "p",
            "Cipher 初始化时记录 family_name、cipher_type、输入名、输入位宽和输出位宽。add_round() 增加一个轮容器，组件通过 editor 加入当前轮。组件记录 ID、类型、输入来源 ID、从每个来源取出的比特位置、输出宽度和描述。"
          ],
          [
            "p",
            "input_id_links 与 input_bit_positions 按位置一一对应。若来源分别为 plaintext 与 key，位置分别为 [0,1,2,3] 与 [0,1,2,3]，后端先按这个顺序拼输入，再应用组件语义。跨轮连线与轮内连线使用同样的 ID 和位置机制。"
          ],
          [
            "p",
            "round_output 组件用来记录中间输出标签，cipher_output 表示最终输出。数值位序与代码中的索引约定必须一致，不能根据数组方向猜端序。"
          ]
        ],
        "sources": [
          "cipher",
          "component",
          "rounds",
          "editor"
        ]
      },
      "modules": {
        "blocks": [
          [
            "flow",
            "从一次调用追到执行或求解",
            [
              [
                "Cipher.evaluate(inputs)",
                "evaluator.evaluate",
                "交给 Python 评估入口"
              ],
              [
                "evaluator.evaluate",
                "code_generator",
                "生成 Python 评估函数，应用标量输入"
              ],
              [
                "Cipher.evaluate_vectorized",
                "向量化生成器",
                "按位宽组织批量输入和结果"
              ],
              [
                "SatXorDifferentialModel",
                "组件约束",
                "从每个组件得到变量与约束"
              ],
              [
                "模型求解入口",
                "结果字典",
                "解码状态、组件值和时间"
              ]
            ],
            "执行链传数值，模型链传约束与解。图生成工具可用来查看依赖，计算本身仍需执行或求解。"
          ]
        ],
        "sources": [
          "cipher",
          "eval",
          "generator",
          "graph",
          "model-util"
        ]
      },
      "module-index": {
        "blocks": [
          [
            "table",
            [
              "位置",
              "核心接口",
              "输入 → 输出"
            ],
            [
              [
                [
                  "核心对象",
                  "cipher"
                ],
                "Cipher · add_round · as_python_dictionary",
                "算法配置与组件 → 轮结构和可检查的字典"
              ],
              [
                [
                  "组件",
                  "component"
                ],
                "Component",
                "连线、比特位置与操作参数 → 组件对象"
              ],
              [
                [
                  "执行",
                  "eval"
                ],
                "evaluate · evaluate_vectorized · evaluate_using_c",
                "标量或字节矩阵 → 数值或按输出标签分组的结果"
              ],
              [
                [
                  "模型",
                  "sat"
                ],
                "SatModel 及各专用子类",
                "Cipher 与固定条件 → 约束、状态和组件解"
              ],
              [
                [
                  "神经",
                  "neural"
                ],
                "NeuralNetworkTests",
                "Cipher、差分与网络配置 → 数据或验证指标"
              ],
              [
                [
                  "报告",
                  "report"
                ],
                "Report",
                "支持的测试或分析结果 → 报告和图表接口"
              ]
            ]
          ]
        ],
        "sources": [
          "cipher",
          "component",
          "eval",
          "generator",
          "sat",
          "neural",
          "report"
        ]
      }
    }
  },
  "03": {
    "question": "怎样从输入端口构造一轮可以核对的密码？",
    "checks": [
      "一轮可以写成一组有输入、宽度和输出的组件。",
      "add_XOR_component 和 add_SBOX_component 用来源 ID 与比特位置建立连接。",
      "同一个 4 位轮函数可以手算、穷举、编码并与官方接口对照。",
      "小例子能验证表示和约束，不能推出完整 PRESENT 的安全结论。"
    ],
    "sections": {
      "practice": {
        "blocks": [
          [
            "p",
            "下面计算的是教学轮函数 F(P,K) = S(P ⊕ K)。P、K 和输入差分 Δ 都是 4 位数，S 使用 PRESENT 的 4 位代换表。改变任一输入，先观察混合值，再比较两条执行线的输出差分。"
          ],
          [
            "toy"
          ],
          [
            "p",
            "默认 P=3、K=6、Δ=1。可先手算 3 ⊕ 6 = 5 和 2 ⊕ 6 = 4，再对照 S(5)=0、S(4)=9。差分章节会解释，为什么这只是一组具体输入的结果。"
          ],
          [
            "jump",
            "用同一张 S-box 查看差分表",
            "#/chapter/06/concepts"
          ]
        ],
        "sources": [
          "present-code"
        ]
      },
      "operations": {
        "blocks": [
          [
            "table",
            [
              "操作",
              "数学含义",
              "模型与位宽检查"
            ],
            [
              [
                "XOR／AND／OR／NOT",
                "GF(2) 中异或是加法、与是乘法、非是 1⊕x，或可写成 x⊕y⊕xy。",
                "逐位对齐。多输入运算须检查拼接与分组。"
              ],
              [
                "模加／模减",
                "(x ± y) mod 2ʷ。",
                "进位或借位跨比特传播。输出按 w 位截断。"
              ],
              [
                "循环移位／普通移位",
                "循环移位把移出位绕回，逻辑移位对空位补零。",
                "循环移位是置换，逻辑移位可能丢失信息。接口方向用测试向量确定。"
              ],
              [
                "S-box／线性层",
                "S-box 按表映射；线性层可写成 y = A·x，运算所在域由组件决定。",
                "查表输入输出位宽；线性层需核对矩阵方向和元素表示。"
              ],
              [
                "常量／输入／输出",
                "常量产生固定值；输入与输出定义外部端口和观察位置。",
                "输出标签决定后端是否保存中间量；密钥、明文等输入各有独立宽度。"
              ]
            ]
          ]
        ],
        "sources": [
          "component",
          "editor",
          "sbox",
          "modadd"
        ]
      },
      "connections": {
        "blocks": [
          [
            "p",
            "第 0 轮的 XOR 组件读取 plaintext 与 key 的四个位置。S-box 读取 XOR 输出的四位。若接第二轮，可以把上一轮 S-box 的 ID 当成新组件的输入来源，并独立引入相应轮密钥。"
          ],
          [
            "formula",
            "端口连接",
            "z = P ⊕ K， y = S(z)， output = y。"
          ],
          [
            "p",
            "生成精确执行模型时，为每条连线共用变量或添加相等式；每个组件添加允许的输入输出关系。生成差分模型时，变量改为差分，局部关系与代价随组件和分析类型改变。图拓扑可复用，语义由后端选择。"
          ],
          [
            "p",
            "组件覆盖容易处理规则轮函数。涉及可变控制流、数据依赖索引、不同字长或后端缺少对应编码时，应先验证表示和相关分析方法，再选择扩展路径。"
          ]
        ],
        "sources": [
          "cipher",
          "component",
          "editor"
        ]
      },
      "toy-cipher": {
        "blocks": [
          [
            "p",
            "先声明两个 4 位端口和一个 4 位输出，再创建轮。mix 与 sub 的 ID 把组件接成有向图，输出组件把最后一段标为结果。末尾枚举 16×16 个输入组合，与纯 Python 查表一一对照。"
          ],
          [
            "code",
            "构造 4 位教学密码",
            "python",
            "按 v3.2.0 源码核对 · 需要 SageMath · 未执行 CLAASP",
            "from claasp.cipher import Cipher\n\nS = [12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]\nbits = list(range(4))\n\ntoy = Cipher(\"nibble_round\", \"block_cipher\", [\"plaintext\", \"key\"], [4, 4], 4)\ntoy.add_round()\nmix = toy.add_XOR_component([\"plaintext\", \"key\"], [bits, bits], 4)\nsub = toy.add_SBOX_component([mix.id], [bits], 4, S)\ntoy.add_cipher_output_component([sub.id], [bits], 4)\n\nfor p in range(16):\n    for k in range(16):\n        assert toy.evaluate([p, k]) == S[p ^ k]\nprint(toy.id, toy.evaluate([3, 6]))"
          ]
        ],
        "sources": [
          "cipher",
          "editor",
          "present-code"
        ]
      }
    }
  },
  "04": {
    "question": "为什么算法列表和分析支持矩阵必须分开看？",
    "checks": [
      "算法存在、参数有效、后端可用是三项不同的证据。",
      "ciphers 下按原语类别提供类，模型和组件编码在其他目录。",
      "先按问题选结构，再给实验配置写出精确参数。",
      "静态发现某算法类，只能确认该类出现在对应版本源码。"
    ],
    "sections": {
      "catalog": {
        "blocks": [
          [
            "p",
            "下方清单由 v3.2.0 的源码类声明生成，包含分组密码、流密码、哈希函数、密码置换和教学密码。点击类名可查看构造参数与实现。清单显示静态声明，求解与实验状态另行记录。"
          ],
          [
            "inventory",
            "algorithms"
          ],
          [
            "table",
            [
              "代表类",
              "结构与示例参数",
              "适合先观察"
            ],
            [
              [
                [
                  "AESBlockCipher",
                  "aes-code"
                ],
                "典型默认 128 位状态、128 位密钥与 10 轮，字节代换与线性扩散。",
                "官方向量；逐轮统计；S-box 与线性层编码。"
              ],
              [
                [
                  "SpeckBlockCipher",
                  "speck-code"
                ],
                "Speck32/64 默认 22 轮，字级模加、旋转与异或。",
                "标量与批量一致性；ARX 差分路径。"
              ],
              [
                [
                  "SimonBlockCipher",
                  "simon-code"
                ],
                "Simon32/64 默认 32 轮，旋转、按位与、异或。",
                "比较 AND 与模加的传播模型。"
              ],
              [
                [
                  "PresentBlockCipher",
                  "present-code"
                ],
                "64 位分组，80 或 128 位密钥，典型 31 轮后加轮密钥。",
                "4 位 S-box 的 DDT 和 LAT；按位布线。"
              ],
              [
                [
                  "ChachaStreamCipher",
                  "chacha-code"
                ],
                "ChaCha 流密码，默认 256 位密钥、512 位内部状态、20 轮。",
                "密钥、计数器、nonce 的输入顺序；与 ChachaPermutation 区分。"
              ]
            ]
          ]
        ],
        "sources": [
          "aes-code",
          "speck-code",
          "simon-code",
          "present-code",
          "chacha-code"
        ]
      },
      "support": {
        "blocks": [
          [
            "table",
            [
              "示例对象",
              "已核对证据",
              "下一项核查"
            ],
            [
              [
                "Speck32/64",
                "标签测试覆盖完整轮标量与整数向量化，SAT 差分模型和用例源码另见第 06 章。",
                "对计划使用的轮数、固定条件、求解器与时间限额跑最小实例。"
              ],
              [
                "AES / PRESENT / Simon",
                "版本中有算法构造；分析能力需按目标模型和组件逐项检查。",
                "核对代换盒、线性层或 AND 的对应约束实现。"
              ],
              [
                "ChaCha 流密码与置换",
                "分别核对类、输入布局和轮计数。",
                "先明确要测输出流、内部置换或中间态，再验证数据形状。"
              ],
              [
                "哈希与教学密码",
                "按实际类检查输入、输出和可变长度边界。",
                "普通碰撞、给定差分与统计测试各自要求不同模型。"
              ]
            ]
          ],
          [
            "jump",
            "查看覆盖证据与模型清单",
            "#/chapter/13/coverage"
          ]
        ],
        "sources": [
          "speck-test",
          "avalanche",
          "sat-diff",
          "chacha-code"
        ]
      }
    }
  },
  "05": {
    "question": "怎样用相同的测试向量验证标量、批量与中间输出？",
    "checks": [
      "位宽、位序、样本轴和轮输出标签共同决定数据的解释。",
      "evaluate 与 evaluate_vectorized 通过不同执行路径，官方向量可作交叉校验。",
      "确认批量第 i 行对应输入第 i 列后再做模型比较。",
      "吞吐取决于后端、生成开销、批量大小、轮数和硬件。"
    ],
    "sections": {
      "evaluation": {
        "blocks": [
          [
            "p",
            "单次执行给 Cipher.evaluate 一个与 cipher.inputs 同序的整数列表。Speck32/64 的一组官方测试向量是 P=0x6574694C、K=0x1918111009080100、C=0xA86842F2，使用默认 22 轮。位宽和端序均按标签测试检查。"
          ],
          [
            "p",
            "向量化接口在默认字节矩阵模式下接收每个输入一个 uint8 数组，形状为 (输入字节数, N)。最终输出列表中的矩阵是 (N, 输出字节数)。当 intermediate_output=True 时，结果按 round_output、round_key_output、cipher_output 等已定义标签组织。中间结果条目和轮编号要对照输出组件。"
          ],
          [
            "p",
            "evaluate_api=True 可以用整数输入对照 evaluate。C 接口独立通过生成代码和编译运行，返回形状按该入口的实现区分。"
          ]
        ],
        "sources": [
          "cipher",
          "eval",
          "speck-test"
        ]
      },
      "datasets": {
        "blocks": [
          [
            "p",
            "构造一组差分对时，先采 P 与 K，再令 P′ = P⊕Δ。对同一轮数计算 Eₖ(P)、Eₖ(P′)，记录是否使用同一密钥、输入差分的位序，以及输出究竟是密文对还是只有输出差分。"
          ],
          [
            "p",
            "随机对照可抽独立 P′ 后用同一密钥加密，也可抽均匀随机输出。两种对照回答的问题有细微差别，训练、验证和测试必须遵守已定协议。扫描轮数时，用相同数据分布和样本规模，并写清是否复用明文密钥对。"
          ],
          [
            "jump",
            "样本构造和泄漏检查",
            "#/chapter/11/data-flow"
          ]
        ],
        "sources": [
          "eval",
          "stats-data",
          "neural"
        ]
      },
      "backends": {
        "blocks": [
          [
            "p",
            "下面用一组固定向量先核对标量和整数模式，再把两组输入打包成列，检查输出的样本行。性能对比可分别记录准备／生成时间和实际计算时间，并在相同输入下预热、重复测量。"
          ],
          [
            "code",
            "校验 Speck32/64 的标量与批量接口",
            "python",
            "官方向量已核对 · 站内未执行 CLAASP",
            "import numpy as np\nfrom claasp.ciphers.block_ciphers.speck_block_cipher import SpeckBlockCipher\n\ncipher = SpeckBlockCipher(block_bit_size=32, key_bit_size=64, number_of_rounds=22)\np, k, expected = 0x6574694C, 0x1918111009080100, 0xA86842F2\nassert cipher.test_vector_check([[p, k]], [expected])\nassert cipher.evaluate([p, k]) == expected\nassert cipher.evaluate_vectorized([p, k], evaluate_api=True) == expected\n\ndef to_columns(values, nbytes):\n    rows = b\"\".join(int(v).to_bytes(nbytes, \"big\") for v in values)\n    return np.frombuffer(rows, dtype=np.uint8).reshape(-1, nbytes).T.copy()\n\nplain = [p, p ^ 1]\nkeys = [k, k]\nout = cipher.evaluate_vectorized([to_columns(plain, 4), to_columns(keys, 8)])[0]\nfor i, value in enumerate(plain):\n    assert int.from_bytes(out[i].tobytes(), \"big\") == cipher.evaluate([value, k])\ntrace = cipher.evaluate_vectorized(\n    [to_columns(plain, 4), to_columns(keys, 8)], intermediate_output=True\n)\nprint(out.shape, {tag: len(records) for tag, records in trace.items()})"
          ]
        ],
        "sources": [
          "cipher",
          "eval",
          "generator",
          "speck-test"
        ]
      }
    }
  }
});
