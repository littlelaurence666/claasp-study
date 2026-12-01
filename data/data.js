// 章节布局、阅读路线和来源入口。
window.CLAASP_DATA = {
  "groups": [
    {
      "id": "foundations",
      "name": "了解 CLAASP",
      "label": "FOUNDATIONS",
      "icon": "compass",
      "desc": "从框架的定位读到源码架构。"
    },
    {
      "id": "building",
      "name": "建模与执行",
      "label": "BUILD & RUN",
      "icon": "layers",
      "desc": "把密码算法拆成组件，组织连接并验证执行。"
    },
    {
      "id": "analysis",
      "name": "经典分析与统计",
      "label": "ANALYSIS",
      "icon": "activity",
      "desc": "从差分、线性与代数模型读到求解和统计证据。"
    },
    {
      "id": "neural",
      "name": "神经密码分析",
      "label": "NEURAL ANALYSIS",
      "icon": "nodes",
      "desc": "沿着样本、网络、训练与评估理解区分器。"
    },
    {
      "id": "implementation",
      "name": "能力核查与开发",
      "label": "SOURCE & SETUP",
      "icon": "code",
      "desc": "核对官方能力、环境与源码扩展位置。"
    },
    {
      "id": "research",
      "name": "科研与案例",
      "label": "RESEARCH",
      "icon": "flask",
      "desc": "复现已有结果，设计对照，验证一个新关系。"
    },
    {
      "id": "index",
      "name": "知识地图与索引",
      "label": "KNOWLEDGE MAP",
      "icon": "map",
      "desc": "查找功能、类、数学概念、学习路线和待核实项。"
    }
  ],
  "chapters": [
    {
      "id": "01",
      "group": "foundations",
      "short": "起源、定位与发展",
      "intro": "认识 CLAASP 要解决的研究问题，再判断它适合承担实验中的哪一步。",
      "needs": [],
      "sections": [
        {
          "id": "origin",
          "title": "项目起源与版本",
          "topics": [
            "开发动机与研究难题",
            "开发机构与原始论文",
            "开源许可与版本发展"
          ],
          "kind": "outline"
        },
        {
          "id": "position",
          "title": "工具定位与协作",
          "topics": [
            "密码算法实现库",
            "专业密码分析工具与约束求解器",
            "自动化分析平台与科研基础设施"
          ],
          "kind": "outline"
        },
        {
          "id": "boundary",
          "title": "研究任务与能力边界",
          "topics": [
            "适用问题与具体案例",
            "适用条件与限制"
          ],
          "kind": "outline"
        }
      ]
    },
    {
      "id": "02",
      "group": "foundations",
      "short": "完整系统架构",
      "intro": "从密码对象的内部图表示追踪到各分析入口和结果。",
      "needs": [
        "01"
      ],
      "sections": [
        {
          "id": "architecture",
          "title": "CLAASP 全景架构图",
          "topics": [
            "密码表示、执行与代码生成",
            "约束模型与求解器",
            "统计测试与神经分析",
            "Report 与结果输出"
          ],
          "kind": "figure"
        },
        {
          "id": "objects",
          "title": "核心对象与数据连接",
          "topics": [
            "Cipher、Component、Round 与 Rounds",
            "Input 与 Output",
            "组件间连接、比特位置和内部图表示"
          ],
          "kind": "outline"
        },
        {
          "id": "modules",
          "title": "模块调用关系图",
          "topics": [
            "算法模块、执行器与代码生成器",
            "模型、求解器与测试评估",
            "神经网络、报告与结果"
          ],
          "kind": "figure"
        },
        {
          "id": "module-index",
          "title": "模块职责与源码定位",
          "topics": [
            "模块职责",
            "核心类和方法",
            "输入、输出与协作关系",
            "对应源码"
          ],
          "kind": "matrix"
        }
      ]
    },
    {
      "id": "03",
      "group": "building",
      "short": "算法的组件化表示",
      "intro": "沿着输入、组件和输出三个位置，读懂一个简化轮函数。",
      "needs": [
        "02"
      ],
      "sections": [
        {
          "id": "practice",
          "title": "一轮练习",
          "topics": [
            "组件连接图",
            "输入输出观察",
            "比特位置核对",
            "知识自检"
          ],
          "kind": "practice"
        },
        {
          "id": "operations",
          "title": "操作与组件",
          "topics": [
            "XOR、AND、OR、NOT",
            "模加与模减",
            "循环移位与普通移位",
            "S-box 与线性层",
            "常量、输入、输出",
            "混合操作、复合轮函数和其他实际支持组件"
          ],
          "kind": "outline"
        },
        {
          "id": "connections",
          "title": "轮内连接与跨轮传播",
          "topics": [
            "数学定义、位宽、输入输出和比特索引",
            "单轮组件连接与多轮结构",
            "组件表示到数学约束",
            "密码结构的适应性与限制"
          ],
          "kind": "outline"
        },
        {
          "id": "toy-cipher",
          "title": "从零构建简化密码",
          "topics": [
            "完整 Python 示例",
            "逐行讲解",
            "代码与组件图的对应"
          ],
          "kind": "code"
        }
      ]
    },
    {
      "id": "04",
      "group": "building",
      "short": "密码算法体系",
      "intro": "把官方算法实现和对应的分析方法分开核查。",
      "needs": [
        "02",
        "03"
      ],
      "sections": [
        {
          "id": "catalog",
          "title": "算法分类与代表原语",
          "topics": [
            "分组密码",
            "流密码",
            "哈希函数",
            "密码置换",
            "其他密码原语"
          ],
          "kind": "algorithms"
        },
        {
          "id": "support",
          "title": "算法 × 分析模型支持矩阵",
          "topics": [
            "名称、类别与结构",
            "典型参数和官方实现",
            "类或模块路径",
            "适用分析模型、条件与证据"
          ],
          "kind": "matrix"
        }
      ]
    },
    {
      "id": "05",
      "group": "building",
      "short": "执行与数据生成",
      "intro": "沿着输入、执行、轮状态和数据集定位一次可验证的运行。",
      "needs": [
        "03"
      ],
      "sections": [
        {
          "id": "evaluation",
          "title": "单次执行、批量计算与中间状态",
          "topics": [
            "单次加密",
            "批量计算",
            "中间轮状态",
            "测试向量验证"
          ],
          "kind": "outline"
        },
        {
          "id": "datasets",
          "title": "实验数据生成",
          "topics": [
            "差分数据、随机数据与真实密码数据",
            "多轮实验组织"
          ],
          "kind": "outline"
        },
        {
          "id": "backends",
          "title": "执行方式与后端",
          "topics": [
            "性能比较",
            "Python 与 C 代码生成",
            "其他实际支持的后端",
            "完整可复用示例"
          ],
          "kind": "code"
        }
      ]
    },
    {
      "id": "06",
      "group": "analysis",
      "short": "差分密码分析",
      "intro": "从单个 S-box 的传播出发，跟踪多轮差分路径的建模、搜索与验证。",
      "needs": [
        "03",
        "05"
      ],
      "sections": [
        {
          "id": "concepts",
          "title": "差分、路径与概率",
          "topics": [
            "输入差分、输出差分、XOR 差分及其他差分类型",
            "差分传播与差分分布表（DDT）",
            "差分路径、概率与权重",
            "最优与候选路径、不可能差分",
            "多轮聚合、概率与独立性假设"
          ],
          "kind": "outline"
        },
        {
          "id": "propagation",
          "title": "差分传播图",
          "topics": [
            "差分输入与输出",
            "组件与轮间状态",
            "单组件转移与路径权重"
          ],
          "kind": "figure"
        },
        {
          "id": "search",
          "title": "条件、搜索与验证",
          "topics": [
            "模型构造和组件约束",
            "输入输出条件",
            "最低权重搜索",
            "路径枚举",
            "结果核验与结论边界"
          ],
          "kind": "outline"
        },
        {
          "id": "worked-example",
          "title": "从 S-box 到多轮 Speck",
          "topics": [
            "单组件实例",
            "多轮实例",
            "代码与结果形式"
          ],
          "kind": "code"
        }
      ]
    },
    {
      "id": "07",
      "group": "analysis",
      "short": "线性密码分析",
      "intro": "跟踪线性掩码、相关性和路径输出，并对照差分分析。",
      "needs": [
        "03",
        "06"
      ],
      "sections": [
        {
          "id": "linear-theory",
          "title": "线性逼近与传播",
          "topics": [
            "线性逼近和线性掩码",
            "相关性与偏差",
            "线性逼近表（LAT）",
            "线性路径与多轮传播"
          ],
          "kind": "outline"
        },
        {
          "id": "linear-model",
          "title": "CLAASP 编码与输出",
          "topics": [
            "数学编码与对应模块",
            "与差分分析的联系与区别",
            "实例结果解读"
          ],
          "kind": "outline"
        }
      ]
    },
    {
      "id": "08",
      "group": "analysis",
      "short": "自动化约束求解",
      "intro": "把轮函数中的局部关系组织成求解器可处理的问题。",
      "needs": [
        "02",
        "03",
        "06"
      ],
      "sections": [
        {
          "id": "models",
          "title": "建模与求解方式",
          "topics": [
            "SAT",
            "SMT",
            "MILP",
            "CP",
            "其他已核实机制"
          ],
          "kind": "methods"
        },
        {
          "id": "encoding",
          "title": "约束生成图",
          "topics": [
            "XOR、AND、S-box、模加的编码",
            "局部约束与全局模型",
            "求解器、目标与解的类型"
          ],
          "kind": "figure"
        },
        {
          "id": "comparison",
          "title": "方法对比与适用范围",
          "topics": [
            "类和函数、依赖与求解器",
            "求解性能与瓶颈",
            "适用算法和模型间区别"
          ],
          "kind": "outline"
        },
        {
          "id": "derive",
          "title": "简化轮函数的完整约束推导",
          "topics": [
            "数学表达式",
            "变量与假设",
            "推导步骤",
            "求解输入和输出"
          ],
          "kind": "code"
        }
      ]
    },
    {
      "id": "09",
      "group": "analysis",
      "short": "代数密码分析",
      "intro": "从布尔多项式跟到方程系统，区分模型构建与求解。",
      "needs": [
        "03",
        "08"
      ],
      "sections": [
        {
          "id": "algebra",
          "title": "代数基础",
          "topics": [
            "有限域、布尔多项式、代数正规形（ANF）",
            "多项式方程系统",
            "Gröbner 基、代数次数"
          ],
          "kind": "outline"
        },
        {
          "id": "algebra-model",
          "title": "代数模型及职责边界",
          "topics": [
            "模型的构建与求解",
            "CLAASP 实现、SageMath 依赖及理论背景"
          ],
          "kind": "outline"
        },
        {
          "id": "algebra-example",
          "title": "小型组件的代数建模",
          "topics": [
            "数学关系、方程和代码",
            "结果解释"
          ],
          "kind": "code"
        }
      ]
    },
    {
      "id": "10",
      "group": "analysis",
      "short": "统计测试与安全性质",
      "intro": "查看统计量的计算、跨轮比较以及可支持的结论。",
      "needs": [
        "05"
      ],
      "sections": [
        {
          "id": "statistics",
          "title": "测试项目与指标",
          "topics": [
            "雪崩效应、扩散性质、位影响关系",
            "随机性测试",
            "NIST、Dieharder 和其他统计测试",
            "指标计算与解读"
          ],
          "kind": "outline"
        },
        {
          "id": "rounds",
          "title": "不同轮数的行为对比",
          "topics": [
            "轮数、样本与对照",
            "轮数比较图表位",
            "统计结果与安全结论的边界"
          ],
          "kind": "matrix"
        }
      ]
    },
    {
      "id": "11",
      "group": "neural",
      "short": "神经密码分析",
      "intro": "把样本来源、网络训练和密码分析评价放到同一条可复现流程里。",
      "needs": [
        "05",
        "06",
        "10"
      ],
      "sections": [
        {
          "id": "distinguishers",
          "title": "区分器类型与网络",
          "topics": [
            "神经区分器、黑盒神经区分器、差分神经区分器",
            "Gohr 风格神经区分器与网络结构"
          ],
          "kind": "outline"
        },
        {
          "id": "data-flow",
          "title": "神经区分器数据流图",
          "topics": [
            "正负样本与输入差分",
            "数据表示",
            "训练、验证与独立测试"
          ],
          "kind": "figure"
        },
        {
          "id": "training",
          "title": "接口、模型与训练配置",
          "topics": [
            "官方 API 参数、返回值及调用关系",
            "轮数、数据量、模型容量",
            "自定义网络、导出及复用"
          ],
          "kind": "outline"
        },
        {
          "id": "evaluation",
          "title": "复现与评价",
          "topics": [
            "数据独立与数据泄漏",
            "高准确率的核查和密码分析价值",
            "Speck 可重复执行实验"
          ],
          "kind": "code"
        }
      ]
    },
    {
      "id": "12",
      "group": "neural",
      "short": "AutoND 自动化搜索",
      "intro": "区分候选搜索、训练筛选和研究人员需要确定的实验条件。",
      "needs": [
        "06",
        "11"
      ],
      "sections": [
        {
          "id": "pipeline",
          "title": "AutoND 工作流程图",
          "topics": [
            "设计动机与搜索目标",
            "候选输入差分构造、策略和评分",
            "数据生成与网络结构",
            "训练、筛选、轮数推进及评价"
          ],
          "kind": "figure"
        },
        {
          "id": "interfaces",
          "title": "主要接口与实验成本",
          "topics": [
            "NeuralNetworkTests.run_autond_pipeline",
            "接口输入输出",
            "样本与计算成本"
          ],
          "kind": "outline"
        },
        {
          "id": "decisions",
          "title": "失败模式与研究者决策",
          "topics": [
            "自动完成步骤",
            "研究人员设计步骤",
            "失败模式与限制"
          ],
          "kind": "outline"
        }
      ]
    },
    {
      "id": "13",
      "group": "implementation",
      "short": "其他重要功能审计",
      "intro": "对照版本、API 和源码，把各章之外的实际能力纳入覆盖表。",
      "needs": [
        "02",
        "04",
        "08"
      ],
      "sections": [
        {
          "id": "audit-scope",
          "title": "核查范围与未覆盖能力",
          "topics": [
            "API Reference 与源码目录",
            "其他重要功能的原理、实现、接口和用途"
          ],
          "kind": "outline"
        },
        {
          "id": "coverage",
          "title": "官方功能覆盖矩阵",
          "topics": [
            "能力项、适用版本和限制",
            "依赖、支持状态及证据",
            "对应章节与详解情况"
          ],
          "kind": "matrix"
        },
        {
          "id": "extra-audit",
          "title": "补充 · 首轮核查候选",
          "topics": [
            "Division trail search",
            "Continuous diffusion analysis",
            "Inverse cipher",
            "差分–线性模型"
          ],
          "kind": "extra-audit"
        }
      ]
    },
    {
      "id": "14",
      "group": "implementation",
      "short": "安装与运行环境",
      "intro": "按远程 Linux 和 Windows 开发端区分环境、依赖和最小验证步骤。",
      "needs": [
        "01"
      ],
      "sections": [
        {
          "id": "environment",
          "title": "环境与部署路径",
          "topics": [
            "Python 版本要求、SageMath",
            "Linux 与 Windows 的兼容性",
            "远程 Linux 隔离部署",
            "pip、源码、Docker"
          ],
          "kind": "outline"
        },
        {
          "id": "dependencies",
          "title": "求解与训练依赖",
          "topics": [
            "SAT、SMT、MILP 求解器",
            "TensorFlow、Keras、CPU 与 GPU",
            "依赖冲突与环境隔离"
          ],
          "kind": "outline"
        },
        {
          "id": "smoke",
          "title": "最小验证与运行命令",
          "topics": [
            "安装验证",
            "官方示例与测试",
            "命令和预期输出"
          ],
          "kind": "code"
        }
      ]
    },
    {
      "id": "15",
      "group": "implementation",
      "short": "源码架构与二次开发",
      "intro": "从已有执行链找扩展位置，分别验证正确性和兼容性。",
      "needs": [
        "02",
        "03",
        "08",
        "14"
      ],
      "sections": [
        {
          "id": "reading",
          "title": "源码阅读路线",
          "topics": [
            "先读的文件与入口",
            "核心执行链和调用关系"
          ],
          "kind": "outline"
        },
        {
          "id": "extensions",
          "title": "扩展点",
          "topics": [
            "新密码算法与自定义组件",
            "新约束模型和新统计测试",
            "自定义神经网络与数据生成"
          ],
          "kind": "outline"
        },
        {
          "id": "validation",
          "title": "扩展验证与最小示例",
          "topics": [
            "正确性测试",
            "与现有模块保持兼容",
            "最小扩展示例"
          ],
          "kind": "code"
        }
      ]
    },
    {
      "id": "16",
      "group": "research",
      "short": "在论文研究中的作用",
      "intro": "对照论文、仓库和实验，区分已证实用例与待验证应用。",
      "needs": [
        "06",
        "07",
        "11"
      ],
      "sections": [
        {
          "id": "cases",
          "title": "论文与开源用例",
          "topics": [
            "自动化差分搜索与线性路径",
            "神经区分器复现与安全评估",
            "新方法对比与自动化实验平台",
            "其他已证实用例"
          ],
          "kind": "outline"
        },
        {
          "id": "case-evidence",
          "title": "案例来源与证据",
          "topics": [
            "工具作者实验",
            "第三方研究",
            "待验证应用",
            "论文、仓库、实验链接"
          ],
          "kind": "matrix"
        }
      ]
    },
    {
      "id": "17",
      "group": "research",
      "short": "研究一种新的数学关系",
      "intro": "把一个数学关系的改动拆成可以核查的假设、对照与证据。",
      "needs": [
        "06",
        "08",
        "11",
        "16"
      ],
      "sections": [
        {
          "id": "hypothesis",
          "title": "定义关系与传播假设",
          "topics": [
            "新数学关系的形式定义",
            "密码分析意义",
            "轮函数中的传播",
            "何时需要自定义约束模型"
          ],
          "kind": "outline"
        },
        {
          "id": "experiment",
          "title": "样本、对照与公平比较",
          "topics": [
            "用 CLAASP 生成符合关系的样本",
            "严格随机对照",
            "新旧关系公平比较",
            "跨轮数区分能力、样本复杂度与计算成本"
          ],
          "kind": "outline"
        },
        {
          "id": "interpret",
          "title": "归因、消融与论文证据",
          "topics": [
            "关系、网络与数据构造的收益归因",
            "消融实验与准确率差异统计分析",
            "从实验发现到数学解释",
            "选题判断与论文贡献所需证据"
          ],
          "kind": "outline"
        },
        {
          "id": "hypothetical",
          "title": "假设性教学案例",
          "topics": [
            "案例目的和关系定义",
            "实验设计与结果形式",
            "示例性质与执行状态"
          ],
          "kind": "code"
        },
        {
          "id": "question-card",
          "title": "补充 · 研究问题卡",
          "topics": [
            "基线",
            "唯一主要改动",
            "随机对照",
            "独立评估",
            "反驳条件"
          ],
          "kind": "extra-question"
        }
      ]
    },
    {
      "id": "18",
      "group": "research",
      "short": "端到端科研案例",
      "intro": "把工具调用串成一份能够逐步复核的研究记录。",
      "needs": [
        "03",
        "05",
        "06",
        "10",
        "11"
      ],
      "sections": [
        {
          "id": "workflow",
          "title": "端到端科研流程图",
          "topics": [
            "算法选择",
            "密码构建",
            "正确性验证",
            "差分分析",
            "统计测试",
            "神经区分器",
            "数据整理",
            "指标计算",
            "结果解释"
          ],
          "kind": "figure"
        },
        {
          "id": "steps",
          "title": "每一步的实验记录",
          "topics": [
            "研究目的与所需数学知识",
            "对应模块、可执行代码和输入输出",
            "预期结果形式、常见错误、可支持结论与下一步"
          ],
          "kind": "matrix"
        },
        {
          "id": "reproduction",
          "title": "复现状态与来源",
          "topics": [
            "真实实验、官方示例或假设性演示",
            "版本、参数、数据与执行状态",
            "官方结果引用"
          ],
          "kind": "outline"
        }
      ]
    },
    {
      "id": "19",
      "group": "research",
      "short": "局限与替代工具",
      "intro": "围绕算法、模型、成本和扩展条件对比工具。",
      "needs": [
        "04",
        "08",
        "11",
        "15"
      ],
      "sections": [
        {
          "id": "limits",
          "title": "适用性与局限",
          "topics": [
            "算法支持边界和模型表达限制",
            "约束求解成本",
            "扩展成本和神经网络接口",
            "大规模科研实验适用性"
          ],
          "kind": "outline"
        },
        {
          "id": "tools",
          "title": "替代方案对照",
          "topics": [
            "SageMath",
            "Z3",
            "MILP 求解器",
            "PyTorch 与 TensorFlow",
            "可核实的差异与来源"
          ],
          "kind": "matrix"
        }
      ]
    },
    {
      "id": "20",
      "group": "index",
      "short": "知识地图与功能索引",
      "intro": "沿数学前置、分析方法、算法和源码四个维度查找章节。",
      "needs": [],
      "sections": [
        {
          "id": "map",
          "title": "功能与数学知识依赖图",
          "topics": [
            "功能分类和数学概念对照",
            "学习路线和前置知识",
            "功能与章节入口"
          ],
          "kind": "figure"
        },
        {
          "id": "index-table",
          "title": "功能、算法与 API 索引",
          "topics": [
            "功能分类索引",
            "类、方法、输入输出与源码",
            "算法类型和可用分析模型"
          ],
          "kind": "matrix"
        },
        {
          "id": "research-lists",
          "title": "科研任务清单",
          "topics": [
            "神经区分器研究功能清单",
            "新数学关系研究功能清单"
          ],
          "kind": "outline"
        },
        {
          "id": "open-questions",
          "title": "未核实能力与剩余问题",
          "topics": [
            "未验证的功能和信息缺口",
            "官方文档、源码、论文索引"
          ],
          "kind": "outline"
        }
      ]
    }
  ],
  "sources": [
    {
      "id": "repository",
      "type": "SOURCE",
      "title": "官方仓库",
      "url": "https://github.com/Crypto-TII/claasp",
      "desc": "README、依赖、源码、测试与历史标签"
    },
    {
      "id": "documentation",
      "type": "API REFERENCE",
      "title": "官方文档",
      "url": "https://claasp.readthedocs.io/en/latest/",
      "desc": "模块目录、接口与示例"
    },
    {
      "id": "paper",
      "type": "PAPER",
      "title": "原始论文",
      "url": "https://eprint.iacr.org/2023/622",
      "desc": "设计动机、组件表示与研究背景"
    },
    {
      "id": "releases",
      "type": "RELEASE NOTES",
      "title": "发布记录",
      "url": "https://github.com/Crypto-TII/claasp/releases",
      "desc": "版本差异与标签入口"
    },
    {
      "id": "autond",
      "type": "TAGGED SOURCE",
      "title": "AutoND 标签源码",
      "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/neural_network_tests.py#L556",
      "desc": "v3.2.0 的接口核查入口"
    },
    {
      "id": "gohr-paper",
      "type": "PAPER",
      "title": "Gohr · CRYPTO 2019",
      "url": "https://eprint.iacr.org/2019/037",
      "desc": "Speck 区分器和攻击研究的原始论文"
    },
    {
      "id": "autond-paper",
      "type": "PAPER",
      "title": "AutoND · ToSC 2023",
      "url": "https://doi.org/10.46586/tosc.v2023.i3.184-212",
      "desc": "候选输入差分与 DBitNET 的原始论文"
    }
  ],
  "routes": [
    {
      "id": "learn",
      "name": "第一次练手",
      "steps": [
        [
          "03",
          "组件与轮函数",
          "practice"
        ],
        [
          "05",
          "验证一次执行",
          "evaluation"
        ],
        [
          "06",
          "观察差分传播",
          "propagation"
        ],
        [
          "18",
          "串起一次实验",
          "workflow"
        ]
      ]
    },
    {
      "id": "research",
      "name": "研究新的数学关系",
      "steps": [
        [
          "06",
          "差分分析",
          "concepts"
        ],
        [
          "11",
          "神经区分器",
          "data-flow"
        ],
        [
          "12",
          "AutoND 搜索",
          "pipeline"
        ],
        [
          "17",
          "设计关系与对照",
          "hypothesis"
        ]
      ]
    }
  ],
  "checks": [
    {
      "title": "知识检查",
      "hint": "本章最重要的概念是什么？"
    },
    {
      "title": "实现检查",
      "hint": "CLAASP 通过哪些模块完成？"
    },
    {
      "title": "科研意义",
      "hint": "它能帮助解决什么研究问题？"
    },
    {
      "title": "能力边界",
      "hint": "哪些问题和结论仍需其他证据？"
    }
  ]
};
