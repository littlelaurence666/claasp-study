// 术语、别名、简释及其在研习内容中的作用。
window.CLAASP_TERMS = [
  {
    "id": "claasp",
    "name": "CLAASP",
    "en": "Cryptographic Library for the Automated Analysis of Symmetric Primitives",
    "group": "入门",
    "aliases": [
      "CLAASP 框架"
    ],
    "brief": "以组件连接表示密码原语，并据此生成执行、分析和实验接口的研究库。",
    "role": "第 02 章追踪同一份表示如何供不同分析使用。"
  },
  {
    "id": "crypto",
    "name": "密码学",
    "en": "Cryptography",
    "group": "入门",
    "aliases": [],
    "brief": "研究在明确威胁下怎样保护或分析信息的领域。",
    "role": "本站主要讨论对称原语的表示与分析。"
  },
  {
    "id": "symmetric",
    "name": "对称密码",
    "en": "Symmetric cryptography",
    "group": "入门",
    "aliases": [
      "对称密码学",
      "对称密码分析"
    ],
    "brief": "依靠共享秘密密钥运行的密码体制及其原语。",
    "role": "分析时先声明单密钥、相关密钥或无密钥情形。"
  },
  {
    "id": "primitive",
    "name": "密码原语",
    "en": "Cryptographic primitive",
    "group": "入门",
    "aliases": [
      "对称原语",
      "对称密码原语"
    ],
    "brief": "可供协议或构造使用的基本密码功能，例如分组密码、置换或哈希。",
    "role": "第 04 章按原语类别查找实现。"
  },
  {
    "id": "cryptanalysis",
    "name": "密码分析",
    "en": "Cryptanalysis",
    "group": "入门",
    "aliases": [
      "自动化密码分析",
      "密码分析工具"
    ],
    "brief": "在给定模型和资源下检验、区分或攻击密码构造的研究。",
    "role": "先把欲支持的结论写成具体任务。"
  },
  {
    "id": "cipher",
    "name": "Cipher 对象",
    "en": "Cipher",
    "group": "入门",
    "aliases": [
      "密码对象"
    ],
    "brief": "CLAASP 中描述原语的对象，保存输入、轮结构、组件及输出。",
    "role": "模型和执行器共同读取它。"
  },
  {
    "id": "component",
    "name": "组件",
    "en": "Component",
    "group": "组件与执行",
    "aliases": [
      "组件系统",
      "密码组件"
    ],
    "brief": "轮函数中的一个有端口、位宽和语义的运算节点。",
    "role": "用组件 ID 定位执行值或局部约束。"
  },
  {
    "id": "round",
    "name": "轮",
    "en": "Round",
    "group": "组件与执行",
    "aliases": [
      "Rounds",
      "单轮",
      "多轮"
    ],
    "brief": "迭代密码中按约定划分的一次运算阶段。",
    "role": "比较结果时用源码的轮计数约定。"
  },
  {
    "id": "round-function",
    "name": "轮函数",
    "en": "Round function",
    "group": "组件与执行",
    "aliases": [
      "复合轮函数"
    ],
    "brief": "把当前状态及该轮所需输入映射到下一状态的运算。",
    "role": "第 03 章从 XOR 和 S-box 构造简化轮。"
  },
  {
    "id": "round-count",
    "name": "轮数",
    "en": "Round count",
    "group": "组件与执行",
    "aliases": [
      "number_of_rounds"
    ],
    "brief": "指定运行或分析了多少轮。",
    "role": "区分完整轮、降轮和带末轮处理的变体。"
  },
  {
    "id": "round-state",
    "name": "轮状态",
    "en": "Round state",
    "group": "组件与执行",
    "aliases": [
      "中间轮状态"
    ],
    "brief": "执行到某轮边界时可观察的内部值。",
    "role": "比较差分、扩散时核对 round_output 标签。"
  },
  {
    "id": "round-key",
    "name": "轮密钥",
    "en": "Round key",
    "group": "组件与执行",
    "aliases": [
      "子密钥"
    ],
    "brief": "某轮实际用到的密钥材料。",
    "role": "同一主密钥可导出不同轮密钥。"
  },
  {
    "id": "key-schedule",
    "name": "密钥编排",
    "en": "Key schedule",
    "group": "组件与执行",
    "aliases": [
      "密钥扩展"
    ],
    "brief": "从主密钥产生各轮密钥的算法。",
    "role": "固定主密钥、轮密钥独立或相关密钥是不同假设。"
  },
  {
    "id": "input",
    "name": "输入",
    "en": "Input",
    "group": "组件与执行",
    "aliases": [
      "输入端口"
    ],
    "brief": "传给密码或组件的一个有名称和位宽的外部量。",
    "role": "evaluate 的参数顺序与 cipher.inputs 对齐。"
  },
  {
    "id": "output",
    "name": "输出",
    "en": "Output",
    "group": "组件与执行",
    "aliases": [
      "输出端口"
    ],
    "brief": "密码或组件产生的值或供观察的端口。",
    "role": "区分中间输出与 cipher_output。"
  },
  {
    "id": "bits",
    "name": "比特",
    "en": "Bit",
    "group": "组件与执行",
    "aliases": [],
    "brief": "取值为 0 或 1 的基本单位。",
    "role": "位序决定整数如何映射到组件的输入位置。"
  },
  {
    "id": "bit-position",
    "name": "比特位置",
    "en": "Bit position",
    "group": "组件与执行",
    "aliases": [
      "比特索引",
      "位索引"
    ],
    "brief": "对某个来源的位序列取位时使用的索引。",
    "role": "检查取位顺序、是否重复及端序。"
  },
  {
    "id": "bit-width",
    "name": "位宽",
    "en": "Bit width",
    "group": "组件与执行",
    "aliases": [
      "比特宽度"
    ],
    "brief": "一个字或端口所占的比特数。",
    "role": "w 位算术通常要按 2ʷ 截断。"
  },
  {
    "id": "graph",
    "name": "内部图表示",
    "en": "Graph representation",
    "group": "组件与执行",
    "aliases": [
      "组件连接图",
      "组件图",
      "组件表示"
    ],
    "brief": "把组件及其数据依赖写成节点与连线的表示。",
    "role": "用图连接同轮和跨轮的端口。"
  },
  {
    "id": "dag",
    "name": "有向无环图",
    "en": "Directed acyclic graph",
    "group": "组件与执行",
    "aliases": [
      "DAG"
    ],
    "brief": "沿有向边无法返回出发节点的图。",
    "role": "组件可以按依赖先后求值。"
  },
  {
    "id": "xor",
    "name": "异或",
    "en": "XOR",
    "group": "组件与执行",
    "aliases": [
      "⊕"
    ],
    "brief": "逐位异或，两位相同得 0，不同得 1。",
    "role": "GF(2) 加法与 XOR 差分使用此运算。"
  },
  {
    "id": "and",
    "name": "与操作",
    "en": "AND",
    "group": "组件与执行",
    "aliases": [
      "按位与"
    ],
    "brief": "逐位与，两个输入都为 1 时该位输出 1。",
    "role": "Simon 使用 AND；布尔多项式里它是乘法。"
  },
  {
    "id": "or",
    "name": "或操作",
    "en": "OR",
    "group": "组件与执行",
    "aliases": [
      "按位或"
    ],
    "brief": "逐位或，至少一个输入位为 1 时输出 1。",
    "role": "在 GF(2) 中可写为 x⊕y⊕xy。"
  },
  {
    "id": "not",
    "name": "非操作",
    "en": "NOT",
    "group": "组件与执行",
    "aliases": [
      "按位非"
    ],
    "brief": "逐位取反，0 变 1，1 变 0。",
    "role": "位宽决定对哪些位取反。"
  },
  {
    "id": "modadd",
    "name": "模加",
    "en": "Modular addition",
    "group": "组件与执行",
    "aliases": [
      "模加法"
    ],
    "brief": "把整数相加后取模，w 位字通常取模 2ʷ。",
    "role": "进位让 XOR 差分传播不同于逐位 XOR。"
  },
  {
    "id": "modsub",
    "name": "模减",
    "en": "Modular subtraction",
    "group": "组件与执行",
    "aliases": [
      "模减法"
    ],
    "brief": "把整数相减后取模，w 位字通常取模 2ʷ。",
    "role": "借位会耦合相邻比特。"
  },
  {
    "id": "mod-arithmetic",
    "name": "模加与模减",
    "en": "Modular arithmetic",
    "group": "组件与执行",
    "aliases": [
      "模加减"
    ],
    "brief": "在固定模数下运算，结果按模数归约。",
    "role": "字长和模数是建模的一部分。"
  },
  {
    "id": "rotation",
    "name": "循环移位",
    "en": "Rotation",
    "group": "组件与执行",
    "aliases": [
      "Rotate",
      "旋转操作"
    ],
    "brief": "把字向某方向移动，移出的一端绕回另一端。",
    "role": "保持位宽与信息，可表达为比特置换。"
  },
  {
    "id": "shift",
    "name": "普通移位",
    "en": "Shift",
    "group": "组件与执行",
    "aliases": [
      "逻辑移位"
    ],
    "brief": "将位向指定方向移动，空位用指定规则补齐。",
    "role": "逻辑移位补零，可能丢弃被移出的位。"
  },
  {
    "id": "s-box",
    "name": "代换盒",
    "en": "Substitution box",
    "group": "组件与执行",
    "aliases": [
      "S-box",
      "Sbox",
      "S 盒",
      "S盒"
    ],
    "brief": "把短输入位串映射到短输出位串的代换表。",
    "role": "同一张表可枚举 DDT、LAT 和 ANF。"
  },
  {
    "id": "linear-layer",
    "name": "线性层",
    "en": "Linear layer",
    "group": "组件与执行",
    "aliases": [
      "线性变换"
    ],
    "brief": "在指定域中保持加法和标量乘法的变换层。",
    "role": "常以矩阵或位布线表达扩散。"
  },
  {
    "id": "constant",
    "name": "常量",
    "en": "Constant",
    "group": "组件与执行",
    "aliases": [],
    "brief": "与输入无关的固定值。",
    "role": "常用于轮常量、固定偏移和测试构造。"
  },
  {
    "id": "arx",
    "name": "ARX 结构",
    "en": "Add–Rotate–XOR",
    "group": "组件与执行",
    "aliases": [
      "ARX"
    ],
    "brief": "由模加、循环移位和异或构成的设计方式。",
    "role": "Speck 和 ChaCha 的局部运算可用这些组件表示。"
  },
  {
    "id": "spn",
    "name": "代换置换网络",
    "en": "Substitution–permutation network",
    "group": "组件与执行",
    "aliases": [
      "SPN"
    ],
    "brief": "反复组合非线性代换与置换或线性扩散的网络。",
    "role": "AES 与 PRESENT 可从这两类层理解。"
  },
  {
    "id": "feistel",
    "name": "费斯妥结构",
    "en": "Feistel network",
    "group": "组件与执行",
    "aliases": [
      "Feistel",
      "费斯特尔结构"
    ],
    "brief": "把状态分支，通常把一支经函数处理后混入另一支的可逆结构。",
    "role": "轮内函数不必本身是置换。"
  },
  {
    "id": "test-vector",
    "name": "测试向量",
    "en": "Test vector",
    "group": "组件与执行",
    "aliases": [],
    "brief": "规范或可信实现提供的一组输入与预期输出。",
    "role": "先核对一个向量，再开展搜索或训练。"
  },
  {
    "id": "batch",
    "name": "批量执行",
    "en": "Batch evaluation",
    "group": "组件与执行",
    "aliases": [
      "批量计算",
      "向量化",
      "Vectorized evaluation"
    ],
    "brief": "一次组织许多独立输入以获得多组输出。",
    "role": "CLAASP 的字节矩阵接口用列存输入样本。"
  },
  {
    "id": "evaluator",
    "name": "执行器",
    "en": "Evaluator",
    "group": "组件与执行",
    "aliases": [
      "单次执行"
    ],
    "brief": "按密码组件语义对具体输入计算输出的执行模块。",
    "role": "在搜索见证和数据生成中可作交叉检查。"
  },
  {
    "id": "codegen",
    "name": "代码生成",
    "en": "Code generation",
    "group": "组件与执行",
    "aliases": [
      "Code generator",
      "代码生成器"
    ],
    "brief": "从组件连接生成可执行代码的过程。",
    "role": "比较生成的 Python、向量化或 C 路径时先验证等价。"
  },
  {
    "id": "plaintext",
    "name": "明文",
    "en": "Plaintext",
    "group": "组件与执行",
    "aliases": [],
    "brief": "加密前的消息或本次实验指定的输入块。",
    "role": "选择明文对决定差分实验的分布。"
  },
  {
    "id": "ciphertext",
    "name": "密文",
    "en": "Ciphertext",
    "group": "组件与执行",
    "aliases": [],
    "brief": "明文在指定密钥和算法参数下加密后的结果。",
    "role": "神经区分器可以观察密文对或其差分。"
  },
  {
    "id": "key",
    "name": "密钥",
    "en": "Key",
    "group": "组件与执行",
    "aliases": [],
    "brief": "控制密码映射的秘密输入。",
    "role": "同一密钥组产生的样本可能相关。"
  },
  {
    "id": "key-recovery",
    "name": "密钥恢复",
    "en": "Key recovery",
    "group": "研究与实验",
    "aliases": [],
    "brief": "利用观测与计算缩小或确定未知密钥的任务。",
    "role": "需要成功率、查询量、时间和密钥排名证据。"
  },
  {
    "id": "block-cipher",
    "name": "分组密码",
    "en": "Block cipher",
    "group": "算法与原语",
    "aliases": [],
    "brief": "对固定长度的分组，在每个密钥下实施一个置换的原语。",
    "role": "Speck32/64 的分组是 32 位，主密钥是 64 位。"
  },
  {
    "id": "stream-cipher",
    "name": "流密码",
    "en": "Stream cipher",
    "group": "算法与原语",
    "aliases": [],
    "brief": "生成密钥流并与数据组合以处理消息的原语。",
    "role": "检查计数器、nonce 与生成长度约定。"
  },
  {
    "id": "hash",
    "name": "哈希函数",
    "en": "Hash function",
    "group": "算法与原语",
    "aliases": [
      "散列函数"
    ],
    "brief": "把输入映射到固定长度摘要的一类函数。",
    "role": "碰撞、原像和差分任务须区分。"
  },
  {
    "id": "permutation",
    "name": "密码置换",
    "en": "Cryptographic permutation",
    "group": "算法与原语",
    "aliases": [],
    "brief": "对有限集合元素做一一对应的映射。",
    "role": "通常区分内部密码置换与加上密钥、初始化的完整算法。"
  },
  {
    "id": "aes",
    "name": "AES",
    "en": "Advanced Encryption Standard",
    "group": "算法与原语",
    "aliases": [
      "高级加密标准",
      "AESBlockCipher"
    ],
    "brief": "FIPS 197 规定的 128 位分组密码，可使用 128、192 或 256 位密钥。",
    "role": "具体 CLAASP 类的构造参数按源码核对。"
  },
  {
    "id": "speck",
    "name": "Speck",
    "en": "",
    "group": "算法与原语",
    "aliases": [
      "SpeckBlockCipher"
    ],
    "brief": "基于模加、旋转与异或的分组密码家族。",
    "role": "Speck32/64 用于本课的向量和降轮实验。"
  },
  {
    "id": "simon",
    "name": "Simon",
    "en": "",
    "group": "算法与原语",
    "aliases": [
      "SimonBlockCipher"
    ],
    "brief": "基于旋转、按位与和异或的分组密码家族。",
    "role": "可与 Speck 对比局部 AND 与模加关系。"
  },
  {
    "id": "present",
    "name": "PRESENT",
    "en": "",
    "group": "算法与原语",
    "aliases": [
      "PresentBlockCipher"
    ],
    "brief": "使用 4 位 S-box 和位排列的轻量分组密码。",
    "role": "其 S-box 用于本课的 16 项可穷举例子。"
  },
  {
    "id": "chacha",
    "name": "ChaCha",
    "en": "",
    "group": "算法与原语",
    "aliases": [
      "ChaCha20"
    ],
    "brief": "用 ARX 运算构成的密码流与置换家族。",
    "role": "区分 ChaCha20 流接口、置换及轮计数。"
  },
  {
    "id": "difference",
    "name": "差分",
    "en": "Difference",
    "group": "经典分析",
    "aliases": [],
    "brief": "按约定比较两条执行的输入或状态所得的量。",
    "role": "先声明差分用 XOR、模减还是别的群运算。"
  },
  {
    "id": "input-difference",
    "name": "输入差分",
    "en": "Input difference",
    "group": "经典分析",
    "aliases": [],
    "brief": "两个输入按约定计算的差异。",
    "role": "XOR 实验常固定 Δ 并令 x′=x⊕Δ。"
  },
  {
    "id": "output-difference",
    "name": "输出差分",
    "en": "Output difference",
    "group": "经典分析",
    "aliases": [],
    "brief": "两条执行输出按同一规则计算出的差异。",
    "role": "DDT 列或跨轮统计的观测量。"
  },
  {
    "id": "xor-difference",
    "name": "XOR 差分",
    "en": "XOR difference",
    "group": "经典分析",
    "aliases": [
      "异或差分",
      "XOR差分"
    ],
    "brief": "两个等宽位串逐位异或得到的差分。",
    "role": "相同密钥输入的 XOR 差分是零。"
  },
  {
    "id": "diff-crypt",
    "name": "差分密码分析",
    "en": "Differential cryptanalysis",
    "group": "经典分析",
    "aliases": [
      "差分分析"
    ],
    "brief": "利用输入差分与输出差分分布关系的密码分析。",
    "role": "区分一条路径的权重、全差分概率和攻击证据。"
  },
  {
    "id": "diff-propagation",
    "name": "差分传播",
    "en": "Differential propagation",
    "group": "经典分析",
    "aliases": [
      "差分传播图",
      "多轮差分传播"
    ],
    "brief": "指定差分经组件或轮可能产生哪些新差分。",
    "role": "线性层可直接计算，非线性层常需统计或约束。"
  },
  {
    "id": "ddt",
    "name": "差分分布表",
    "en": "Difference distribution table",
    "group": "经典分析",
    "aliases": [
      "DDT"
    ],
    "brief": "对每个输入 XOR 差分 a，统计 S(x)⊕S(x⊕a)=b 的次数。",
    "role": "次数除以输入数得到均匀输入下的局部概率。"
  },
  {
    "id": "diff-trail",
    "name": "差分路径",
    "en": "Differential trail",
    "group": "经典分析",
    "aliases": [
      "差分轨迹",
      "差分路径搜索",
      "自动化差分路径搜索"
    ],
    "brief": "指定各个中间轮或组件差分的一条传播方案。",
    "role": "相同首尾差分可以对应多条路径。"
  },
  {
    "id": "diff-probability",
    "name": "差分概率",
    "en": "Differential probability",
    "group": "经典分析",
    "aliases": [],
    "brief": "给定采样分布和输入差分时，某个差分事件的概率。",
    "role": "说明固定或随机密钥、以及测量的是路径还是全差分。"
  },
  {
    "id": "trail-weight",
    "name": "路径权重",
    "en": "Trail weight",
    "group": "经典分析",
    "aliases": [
      "差分路径权重",
      "最低权重"
    ],
    "brief": "常用负对数记录传播代价；差分中 w=−log₂ p。",
    "role": "权重可加时便于优化；具体实现的缩放须核对。"
  },
  {
    "id": "optimal-trail",
    "name": "最优路径",
    "en": "Optimal trail",
    "group": "经典分析",
    "aliases": [
      "最优差分路径"
    ],
    "brief": "在明确模型、目标与固定条件下权重最小的路径。",
    "role": "需要最优性证据，而非只有一条候选。"
  },
  {
    "id": "candidate-trail",
    "name": "候选路径",
    "en": "Candidate trail",
    "group": "经典分析",
    "aliases": [],
    "brief": "找到的一个可能路径或待复核见证。",
    "role": "可用真实执行或 checker 检查其可实现性。"
  },
  {
    "id": "impossible-difference",
    "name": "不可能差分",
    "en": "Impossible differential",
    "group": "经典分析",
    "aliases": [],
    "brief": "在明确条件下发生概率为零的输入—输出差分。",
    "role": "需要证明该范围不存在见证。"
  },
  {
    "id": "diff-aggregation",
    "name": "差分聚合",
    "en": "Differential aggregation",
    "group": "经典分析",
    "aliases": [
      "多轮聚合"
    ],
    "brief": "汇总同一端点差分下的中间传播事件。",
    "role": "不能把最佳路径的概率直接当作全差分概率。"
  },
  {
    "id": "truncated-differential",
    "name": "截断差分",
    "en": "Truncated differential",
    "group": "经典分析",
    "aliases": [
      "截断 XOR 差分"
    ],
    "brief": "只记录差分的部分信息，例如字是否活动。",
    "role": "粒度较粗；具体位差分需另查。"
  },
  {
    "id": "independence",
    "name": "独立性假设",
    "en": "Independence assumption",
    "group": "经典分析",
    "aliases": [
      "概率独立性",
      "独立性"
    ],
    "brief": "假设若干随机量或传播事件在指定条件下相互独立。",
    "role": "决定是否能乘局部概率以及怎样估计误差。"
  },
  {
    "id": "linear-crypt",
    "name": "线性密码分析",
    "en": "Linear cryptanalysis",
    "group": "经典分析",
    "aliases": [
      "线性分析"
    ],
    "brief": "利用选定输入输出位的奇偶关系偏离均匀的分析。",
    "role": "可从 LAT 选掩码，再分析多轮或攻击。"
  },
  {
    "id": "linear-approximation",
    "name": "线性逼近",
    "en": "Linear approximation",
    "group": "经典分析",
    "aliases": [],
    "brief": "用输入与输出掩码定义的近似二元等式。",
    "role": "观察它在给定输入分布上成立多少次。"
  },
  {
    "id": "linear-mask",
    "name": "线性掩码",
    "en": "Linear mask",
    "group": "经典分析",
    "aliases": [
      "掩码"
    ],
    "brief": "指定参与异或和的一组比特的位向量。",
    "role": "计算 a·x 即异或所有被 a 选中的位。"
  },
  {
    "id": "correlation",
    "name": "相关性",
    "en": "Correlation",
    "group": "经典分析",
    "aliases": [],
    "brief": "本课线性分析中 C=P[等式成立]−P[不成立]。",
    "role": "符号和绝对值都可能影响线性包络。"
  },
  {
    "id": "bias",
    "name": "偏差",
    "en": "Bias",
    "group": "经典分析",
    "aliases": [],
    "brief": "本课线性分析中 ε=P[等式成立]−1/2。",
    "role": "与相关性的关系是 C=2ε。"
  },
  {
    "id": "lat",
    "name": "线性逼近表",
    "en": "Linear approximation table",
    "group": "经典分析",
    "aliases": [
      "LAT"
    ],
    "brief": "按输入掩码与输出掩码列出线性偏差或相关的表。",
    "role": "先说明表项采用 Walsh 和、偏差计数还是归一化值。"
  },
  {
    "id": "linear-trail",
    "name": "线性路径",
    "en": "Linear trail",
    "group": "经典分析",
    "aliases": [
      "线性轨迹"
    ],
    "brief": "指定中间掩码的一条线性传播方案。",
    "role": "多条相同端点的贡献可能叠加或抵消。"
  },
  {
    "id": "linear-propagation",
    "name": "线性传播",
    "en": "Linear propagation",
    "group": "经典分析",
    "aliases": [
      "多轮线性传播"
    ],
    "brief": "考察掩码穿过组件或跨轮应满足的关系。",
    "role": "扇出合并的掩码关系与数据差分传播不同。"
  },
  {
    "id": "diff-linear",
    "name": "差分–线性模型",
    "en": "Differential-linear model",
    "group": "经典分析",
    "aliases": [
      "差分-线性",
      "差分线性",
      "差分–线性"
    ],
    "brief": "前段利用差分，后段利用线性关系的模型或分析。",
    "role": "注意中间划分、适用的独立性和验证条件。"
  },
  {
    "id": "constraint",
    "name": "约束",
    "en": "Constraint",
    "group": "约束与代数",
    "aliases": [
      "局部约束",
      "全局约束",
      "组件约束",
      "数学约束"
    ],
    "brief": "变量赋值必须满足的关系。",
    "role": "每个组件生成局部关系，连线和固定条件把它们组合。"
  },
  {
    "id": "solver",
    "name": "求解器",
    "en": "Solver",
    "group": "约束与代数",
    "aliases": [
      "约束求解器",
      "求解器集成"
    ],
    "brief": "判断约束是否可满足、寻找解或优化目标的程序。",
    "role": "检查终止状态、时间与是否证明最优。"
  },
  {
    "id": "model",
    "name": "分析模型",
    "en": "Analysis model",
    "group": "约束与代数",
    "aliases": [
      "约束模型",
      "数学模型"
    ],
    "brief": "用特定变量、关系和目标表示要分析的问题。",
    "role": "同一算法可有精确执行、差分和线性等模型。"
  },
  {
    "id": "constraint-solving",
    "name": "约束求解",
    "en": "Constraint solving",
    "group": "约束与代数",
    "aliases": [
      "自动化约束求解"
    ],
    "brief": "在给定条件下寻找、排除或优化变量赋值。",
    "role": "输出的结论只覆盖编码所表达的范围。"
  },
  {
    "id": "encoding",
    "name": "约束编码",
    "en": "Constraint encoding",
    "group": "约束与代数",
    "aliases": [
      "数学编码",
      "组件编码"
    ],
    "brief": "把组件语义转换成求解器可读的变量和约束。",
    "role": "先穷举小位宽验证允许集合。"
  },
  {
    "id": "sat",
    "name": "布尔可满足性",
    "en": "Boolean satisfiability",
    "group": "约束与代数",
    "aliases": [
      "SAT"
    ],
    "brief": "问是否存在使布尔公式为真的赋值。",
    "role": "CLAASP 的 SAT 模型常用子句与权重计数。"
  },
  {
    "id": "smt",
    "name": "可满足性模理论",
    "en": "Satisfiability modulo theories",
    "group": "约束与代数",
    "aliases": [
      "SMT"
    ],
    "brief": "在逻辑公式中加入位向量、整数等理论后判断可满足性。",
    "role": "可用 SMT-LIB 表达固定宽度位运算。"
  },
  {
    "id": "milp",
    "name": "混合整数线性规划",
    "en": "Mixed-integer linear programming",
    "group": "约束与代数",
    "aliases": [
      "MILP"
    ],
    "brief": "包含整数变量与线性约束的优化或可行性问题。",
    "role": "可用二元变量表达组件关系与路径代价。"
  },
  {
    "id": "cp",
    "name": "约束规划",
    "en": "Constraint programming",
    "group": "约束与代数",
    "aliases": [
      "CP"
    ],
    "brief": "在有限域上声明变量关系，通过传播和搜索求解。",
    "role": "标签源码常用 MiniZinc 建模。"
  },
  {
    "id": "minizinc",
    "name": "MiniZinc",
    "en": "",
    "group": "约束与代数",
    "aliases": [
      "MZN"
    ],
    "brief": "描述约束、变量和目标的建模语言及工具链。",
    "role": "选用 Chuffed 等实际后端执行模型。"
  },
  {
    "id": "objective",
    "name": "优化目标",
    "en": "Objective",
    "group": "约束与代数",
    "aliases": [
      "目标函数"
    ],
    "brief": "求解器要最小化或最大化的量。",
    "role": "最小权重搜索必须给出权重含义和终止证据。"
  },
  {
    "id": "enumeration",
    "name": "路径枚举",
    "en": "Trail enumeration",
    "group": "约束与代数",
    "aliases": [
      "枚举",
      "枚举路径"
    ],
    "brief": "按明确条件找出一批或全部不同的候选解。",
    "role": "定义哪些变量决定路径不同，以及枚举的预算。"
  },
  {
    "id": "algebraic",
    "name": "代数密码分析",
    "en": "Algebraic cryptanalysis",
    "group": "约束与代数",
    "aliases": [
      "代数分析",
      "代数模型"
    ],
    "brief": "用多项式方程表示密码关系并分析其性质或求解。",
    "role": "第 09 章从 S-box 真值表构造布尔系统。"
  },
  {
    "id": "field",
    "name": "有限域",
    "en": "Finite field",
    "group": "约束与代数",
    "aliases": [
      "伽罗瓦域"
    ],
    "brief": "加、减、乘和非零除法满足域公理的有限集合。",
    "role": "GF(2) 中加法是 XOR，乘法是 AND。"
  },
  {
    "id": "boolean-poly",
    "name": "布尔多项式",
    "en": "Boolean polynomial",
    "group": "约束与代数",
    "aliases": [],
    "brief": "在 GF(2) 上描述布尔函数的多项式，变量满足 x²=x。",
    "role": "适合表达逻辑门、S-box 的输出位及连线。"
  },
  {
    "id": "anf",
    "name": "代数正规形",
    "en": "Algebraic normal form",
    "group": "约束与代数",
    "aliases": [
      "ANF"
    ],
    "brief": "布尔函数写成平方自由单项式异或和的规范形式。",
    "role": "从真值表用 Möbius 变换计算系数。"
  },
  {
    "id": "polynomial-system",
    "name": "多项式方程系统",
    "en": "Polynomial system",
    "group": "约束与代数",
    "aliases": [
      "多项式方程组"
    ],
    "brief": "一组必须同时为零的多项式方程。",
    "role": "可加入输出方程、连线等式和已知明密文条件。"
  },
  {
    "id": "groebner",
    "name": "Gröbner 基",
    "en": "Gröbner basis",
    "group": "约束与代数",
    "aliases": [
      "Groebner 基",
      "格罗布纳基"
    ],
    "brief": "在选定单项式顺序下描述同一理想的一组特殊生成元。",
    "role": "用于消元、约简或判定矛盾，代价可能很高。"
  },
  {
    "id": "degree",
    "name": "代数次数",
    "en": "Algebraic degree",
    "group": "约束与代数",
    "aliases": [],
    "brief": "多项式非零项中所用变量次数之和的最大值。",
    "role": "布尔 ANF 的次数等于最大单项式的变量数。"
  },
  {
    "id": "stats",
    "name": "统计测试",
    "en": "Statistical test",
    "group": "研究与实验",
    "aliases": [
      "统计性质"
    ],
    "brief": "利用样本与统计量检验指定假设或描述现象。",
    "role": "报告样本方案、显著性和不确定性。"
  },
  {
    "id": "avalanche",
    "name": "雪崩效应",
    "en": "Avalanche effect",
    "group": "研究与实验",
    "aliases": [
      "雪崩测试",
      "雪崩"
    ],
    "brief": "输入的微小变化导致输出多位变化的性质。",
    "role": "可逐位估计翻转概率和跨轮扩散。"
  },
  {
    "id": "diffusion",
    "name": "扩散性质",
    "en": "Diffusion",
    "group": "研究与实验",
    "aliases": [
      "扩散"
    ],
    "brief": "输入信息扩散到多个输出位置的现象。",
    "role": "按轮或组件检查影响范围和强度。"
  },
  {
    "id": "bit-influence",
    "name": "位影响关系",
    "en": "Bit influence",
    "group": "研究与实验",
    "aliases": [],
    "brief": "在指定输入分布下，改变某输入位对输出位产生的影响。",
    "role": "常以翻转概率矩阵表示。"
  },
  {
    "id": "randomness",
    "name": "随机性测试",
    "en": "Randomness testing",
    "group": "研究与实验",
    "aliases": [],
    "brief": "用统计量检查位流是否显露特定偏差。",
    "role": "通过有限检验提供的是统计证据。"
  },
  {
    "id": "nist",
    "name": "NIST 统计测试",
    "en": "NIST statistical tests",
    "group": "研究与实验",
    "aliases": [
      "NIST",
      "NIST STS"
    ],
    "brief": "NIST 发布的随机性检验规范或其实现套件。",
    "role": "CLAASP 可调用外部程序，结论范围由数据和检验决定。"
  },
  {
    "id": "dieharder",
    "name": "Dieharder",
    "en": "",
    "group": "研究与实验",
    "aliases": [],
    "brief": "运行一组随机性检验的外部工具。",
    "role": "和 CLAASP 数据生成、文件和报告接口分开配置。"
  },
  {
    "id": "continuous-diffusion",
    "name": "连续扩散分析",
    "en": "Continuous diffusion analysis",
    "group": "研究与实验",
    "aliases": [],
    "brief": "用连续输入扰动和组件的连续近似刻画扩散的分析。",
    "role": "该度量与离散逐位翻转率分开解释。"
  },
  {
    "id": "division-trail",
    "name": "Division trail search",
    "en": "",
    "group": "经典分析",
    "aliases": [
      "除法路径搜索"
    ],
    "brief": "刻画单项式传播条件的一类路径，用于研究积分性质。",
    "role": "公开文档有条目，v3.2.0 的对应模块未定位。"
  },
  {
    "id": "inverse-cipher",
    "name": "逆密码",
    "en": "Inverse cipher",
    "group": "组件与执行",
    "aliases": [],
    "brief": "在可恢复连接与操作上反向构造的密码表示。",
    "role": "需要用正逆往返与已知向量验证。"
  },
  {
    "id": "distinguisher",
    "name": "区分器",
    "en": "Distinguisher",
    "group": "神经分析",
    "aliases": [],
    "brief": "根据观测判断它更可能来自哪一类分布的规则。",
    "role": "先声明两类数据和可观察量。"
  },
  {
    "id": "neural-dist",
    "name": "神经区分器",
    "en": "Neural distinguisher",
    "group": "神经分析",
    "aliases": [
      "神经区分"
    ],
    "brief": "由神经网络实现的分类或评分区分器。",
    "role": "评价需看独立测试、样本量和计算成本。"
  },
  {
    "id": "blackbox-dist",
    "name": "黑盒神经区分器",
    "en": "Black-box neural distinguisher",
    "group": "神经分析",
    "aliases": [
      "黑盒区分器"
    ],
    "brief": "基于可观察的输入输出或样本关系进行分类的神经测试。",
    "role": "具体任务由标签和随机替代方式决定。"
  },
  {
    "id": "diff-neural",
    "name": "差分神经区分器",
    "en": "Differential neural distinguisher",
    "group": "神经分析",
    "aliases": [],
    "brief": "使用指定差分构造的样本训练的神经区分器。",
    "role": "可观察密文对，也可只用输出差分。"
  },
  {
    "id": "neural-crypt",
    "name": "神经密码分析",
    "en": "Neural cryptanalysis",
    "group": "神经分析",
    "aliases": [
      "神经分析"
    ],
    "brief": "用机器学习建模、区分或辅助攻击密码原语的分析。",
    "role": "明确模型看到什么以及结果支持什么。"
  },
  {
    "id": "network",
    "name": "神经网络",
    "en": "Neural network",
    "group": "神经分析",
    "aliases": [],
    "brief": "由参数化层组成的可训练函数。",
    "role": "输入布局、损失、结构和预算要写进配置。"
  },
  {
    "id": "gohr",
    "name": "Gohr 风格神经区分器",
    "en": "Gohr-style neural distinguisher",
    "group": "神经分析",
    "aliases": [
      "Gohr",
      "Gohr 风格网络",
      "gohr_resnet"
    ],
    "brief": "Gohr 2019 研究中的基于残差网络的密码区分方案。",
    "role": "CLAASP 的 gohr_resnet 模板与论文配置需对齐后才能比较。"
  },
  {
    "id": "resnet",
    "name": "残差网络",
    "en": "Residual network",
    "group": "神经分析",
    "aliases": [
      "ResNet"
    ],
    "brief": "包含跳跃连接的网络，块输出通常加回块输入。",
    "role": "可以学习在原特征上增加的变化。"
  },
  {
    "id": "dbitnet",
    "name": "DBitNET",
    "en": "",
    "group": "神经分析",
    "aliases": [],
    "brief": "AutoND 论文中为密码位串设计的网络结构。",
    "role": "CLAASP 可通过 dbitnet 模板接入自动训练。"
  },
  {
    "id": "autond",
    "name": "AutoND",
    "en": "",
    "group": "神经分析",
    "aliases": [
      "AutoND 工作流程图"
    ],
    "brief": "将候选输入差分搜索与神经区分器训练连接的自动流程。",
    "role": "偏差筛选与最终独立测试是不同阶段。"
  },
  {
    "id": "nd-tests",
    "name": "NeuralNetworkTests",
    "en": "",
    "group": "神经分析",
    "aliases": [
      "神经网络测试"
    ],
    "brief": "CLAASP 中提供神经测试、数据、模型和训练入口的类。",
    "role": "第 11–12 章按标签核对具体方法。"
  },
  {
    "id": "nd-api",
    "name": "run_autond_pipeline",
    "en": "",
    "group": "神经分析",
    "aliases": [
      "NeuralNetworkTests.run_autond_pipeline"
    ],
    "brief": "NeuralNetworkTests 中串起 AutoND 搜索与训练的方法。",
    "role": "返回配置、起始轮、候选分数和验证记录。"
  },
  {
    "id": "nd-train",
    "name": "train_neural_distinguisher",
    "en": "",
    "group": "神经分析",
    "aliases": [
      "训练接口",
      "训练 API"
    ],
    "brief": "用数据生成器、已编译模型与轮数配置执行训练的方法。",
    "role": "v3.2.0 记录最高验证准确率，可按条件推进轮数。"
  },
  {
    "id": "nd-data",
    "name": "get_differential_dataset",
    "en": "",
    "group": "神经分析",
    "aliases": [
      "差分数据生成"
    ],
    "brief": "从指定各输入差分与轮数构造密文对特征和标签的接口。",
    "role": "内置负例随机化第二组各输入；对照自定义协议。"
  },
  {
    "id": "nd-search",
    "name": "find_good_input_difference_for_neural_distinguisher",
    "en": "",
    "group": "神经分析",
    "aliases": [
      "输入差分搜索"
    ],
    "brief": "按允许变化的输入与偏差评分搜索差分候选的接口。",
    "role": "输出候选、分数和评估到的轮相关信息。"
  },
  {
    "id": "sample",
    "name": "样本",
    "en": "Sample",
    "group": "研究与实验",
    "aliases": [],
    "brief": "一次从指定分布产生的观测及可选标签。",
    "role": "明确一条样本是一对密文、单个状态或一个结构。"
  },
  {
    "id": "dataset",
    "name": "数据集",
    "en": "Dataset",
    "group": "研究与实验",
    "aliases": [],
    "brief": "按同一协议收集的一批样本。",
    "role": "记录生成参数、样本轴、标签和分组。"
  },
  {
    "id": "sample-pair",
    "name": "正负样本",
    "en": "Positive and negative samples",
    "group": "研究与实验",
    "aliases": [
      "正样本",
      "负样本"
    ],
    "brief": "分类问题中按目标关系与对照条件定义的两类样本。",
    "role": "在密码实验中让编码、形状、成本等条件可比。"
  },
  {
    "id": "data-repr",
    "name": "数据表示",
    "en": "Data representation",
    "group": "研究与实验",
    "aliases": [],
    "brief": "把观测表示成整数、字节、比特向量或张量的方式。",
    "role": "改变表示可能改变模型获得的信息。"
  },
  {
    "id": "model-capacity",
    "name": "模型容量",
    "en": "Model capacity",
    "group": "神经分析",
    "aliases": [],
    "brief": "模型能够表达模式的能力，受结构和参数约束。",
    "role": "容量大时要检查过拟合与公平预算。"
  },
  {
    "id": "train",
    "name": "训练",
    "en": "Training",
    "group": "神经分析",
    "aliases": [
      "模型训练"
    ],
    "brief": "利用带标签样本优化模型参数的过程。",
    "role": "训练阶段不查看冻结的测试结果。"
  },
  {
    "id": "train-set",
    "name": "训练集",
    "en": "Training set",
    "group": "神经分析",
    "aliases": [
      "训练数据"
    ],
    "brief": "用于拟合参数的样本集合。",
    "role": "应按实验独立单位与其他集合分离。"
  },
  {
    "id": "validation-set",
    "name": "验证集",
    "en": "Validation set",
    "group": "神经分析",
    "aliases": [
      "验证数据"
    ],
    "brief": "用于选模型、阈值、epoch 或候选的开发样本。",
    "role": "多次选优会使验证峰值乐观。"
  },
  {
    "id": "test-set",
    "name": "测试集",
    "en": "Test set",
    "group": "神经分析",
    "aliases": [
      "测试数据",
      "独立测试"
    ],
    "brief": "配置冻结后用来报告泛化表现的样本集合。",
    "role": "尽量按新密钥或结构独立抽取。"
  },
  {
    "id": "data-independence",
    "name": "数据独立性",
    "en": "Data independence",
    "group": "研究与实验",
    "aliases": [
      "数据独立"
    ],
    "brief": "不同样本或数据划分没有实验所关心的共享依赖。",
    "role": "同密钥、同明文结构和重复对都要检查。"
  },
  {
    "id": "leakage",
    "name": "数据泄漏",
    "en": "Data leakage",
    "group": "研究与实验",
    "aliases": [
      "数据泄露"
    ],
    "brief": "模型或选择过程意外获得标签相关的捷径或测试信息。",
    "role": "排查重复、编码、密钥分组和筛选流程。"
  },
  {
    "id": "accuracy",
    "name": "准确率",
    "en": "Accuracy",
    "group": "研究与实验",
    "aliases": [
      "分类准确率"
    ],
    "brief": "预测正确的样本数除以总样本数。",
    "role": "平衡分类基线常为 1/2，报告命中数与误差。"
  },
  {
    "id": "neural-score",
    "name": "筛选评分",
    "en": "Screening score",
    "group": "神经分析",
    "aliases": [
      "候选评分"
    ],
    "brief": "训练前后用于排序候选的指标，例如输出位偏差。",
    "role": "筛选评分不等于独立准确率。"
  },
  {
    "id": "evaluate",
    "name": "独立评估",
    "en": "Independent evaluation",
    "group": "研究与实验",
    "aliases": [],
    "brief": "在冻结配置后，用未参与选择的数据检验表现。",
    "role": "输出指标及不确定性，说明独立单位。"
  },
  {
    "id": "random-control",
    "name": "随机对照",
    "en": "Random control",
    "group": "研究与实验",
    "aliases": [
      "对照数据"
    ],
    "brief": "按预先声明的随机规则产生的参照样本。",
    "role": "保证对照匹配密钥、编码、形状等非目标因素。"
  },
  {
    "id": "baseline",
    "name": "基线",
    "en": "Baseline",
    "group": "研究与实验",
    "aliases": [],
    "brief": "实验中用于参照的既有方法、简单规则或原配置。",
    "role": "明确预算、观察量和对照条件。"
  },
  {
    "id": "fair-comparison",
    "name": "公平比较",
    "en": "Fair comparison",
    "group": "研究与实验",
    "aliases": [],
    "brief": "除研究变量外尽量匹配影响结果的设置。",
    "role": "固定算法、轮数、样本、计算量和选优规则。"
  },
  {
    "id": "sample-complexity",
    "name": "样本复杂度",
    "en": "Sample complexity",
    "group": "研究与实验",
    "aliases": [],
    "brief": "达到某个误差、把握度或研究目标需要的样本规模。",
    "role": "注明独立单位和统计假设。"
  },
  {
    "id": "compute-budget",
    "name": "计算预算",
    "en": "Compute budget",
    "group": "研究与实验",
    "aliases": [
      "算力成本",
      "计算成本"
    ],
    "brief": "一次实验允许使用的算时、调用次数、内存或硬件额度。",
    "role": "比较方法时计入筛选、生成和训练成本。"
  },
  {
    "id": "ablation",
    "name": "消融实验",
    "en": "Ablation study",
    "group": "研究与实验",
    "aliases": [
      "消融"
    ],
    "brief": "一次去除或替换一个因素，观察结果变化的实验。",
    "role": "可区分关系、数据表示和网络结构的贡献。"
  },
  {
    "id": "statistics",
    "name": "统计分析",
    "en": "Statistical analysis",
    "group": "研究与实验",
    "aliases": [
      "统计显著性",
      "显著性"
    ],
    "brief": "用抽样分布、估计或检验描述数据及其不确定性。",
    "role": "明确依赖单位、区间及多重比较处理。"
  },
  {
    "id": "math-relation",
    "name": "数学关系",
    "en": "Mathematical relation",
    "group": "研究与实验",
    "aliases": [
      "新数学关系"
    ],
    "brief": "约束样本、状态或变量怎样相互关联的数学规则。",
    "role": "第 17 章把关系、采样与验证写成可检验假设。"
  },
  {
    "id": "reproduce",
    "name": "实验复现",
    "en": "Reproduction",
    "group": "研究与实验",
    "aliases": [
      "可复现",
      "复现实验",
      "论文复现"
    ],
    "brief": "按保存的版本、输入、流程和参数重新生成证据。",
    "role": "区分跑通同类任务与重现原论文数字。"
  },
  {
    "id": "dependency",
    "name": "依赖",
    "en": "Dependency",
    "group": "工具与接口",
    "aliases": [],
    "brief": "运行模块所需的库、解释器、工具或许可证条件。",
    "role": "按执行、求解、统计和神经任务分层检查。"
  },
  {
    "id": "python",
    "name": "Python",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "CLAASP 的主要接口语言之一，实际解释器与 Sage 环境相关。",
    "role": "通过 sage -python 核对标签运行环境。"
  },
  {
    "id": "c-language",
    "name": "C 语言",
    "en": "C",
    "group": "工具与接口",
    "aliases": [
      "C 代码"
    ],
    "brief": "可用于生成和编译评估代码的系统编程语言。",
    "role": "测性能前核对生成 C 路径的结果。"
  },
  {
    "id": "sagemath",
    "name": "SageMath",
    "en": "",
    "group": "工具与接口",
    "aliases": [
      "Sage"
    ],
    "brief": "集成代数、数值和其他数学工具的开源系统。",
    "role": "CLAASP 标签依赖其多项式和优化等能力。"
  },
  {
    "id": "linux",
    "name": "Linux",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "常用于运行 CLAASP 及外部求解器的操作系统环境。",
    "role": "本课用远程 Linux 容器路线做版本控制。"
  },
  {
    "id": "windows",
    "name": "Windows",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "可用于编辑和发起远程实验的桌面系统。",
    "role": "原生依赖支持须单独验证。"
  },
  {
    "id": "docker",
    "name": "Docker",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "将应用和依赖打包到容器镜像的工具。",
    "role": "记录 Dockerfile、标签、镜像摘要和运行参数。"
  },
  {
    "id": "pip",
    "name": "pip",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "Python 包安装工具。",
    "role": "对目标解释器使用对应的 pip，核对 Sage 和外部工具。"
  },
  {
    "id": "tensorflow",
    "name": "TensorFlow",
    "en": "",
    "group": "工具与接口",
    "aliases": [
      "TF"
    ],
    "brief": "用于构建和训练机器学习模型的框架。",
    "role": "标签的神经模块通过 TensorFlow/Keras 运行。"
  },
  {
    "id": "keras",
    "name": "Keras",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "定义、训练和保存神经网络的高层接口。",
    "role": "内置模型与训练循环要求特定输入和指标名。"
  },
  {
    "id": "pytorch",
    "name": "PyTorch",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "可独立定义数据与训练流程的机器学习框架。",
    "role": "可复用 CLAASP 生成的数据，自行核对训练协议。"
  },
  {
    "id": "z3",
    "name": "Z3",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "能判定多种逻辑理论约束的 SMT 求解器。",
    "role": "v3.2.0 的 SMT 默认指向外部 Z3。"
  },
  {
    "id": "gpu",
    "name": "GPU",
    "en": "Graphics processing unit",
    "group": "工具与接口",
    "aliases": [],
    "brief": "擅长并行计算的处理器，常用于加速神经训练。",
    "role": "记录设备、驱动和预算；小型检查也可在 CPU 运行。"
  },
  {
    "id": "cpu",
    "name": "CPU",
    "en": "Central processing unit",
    "group": "工具与接口",
    "aliases": [],
    "brief": "执行通用计算的处理器。",
    "role": "代码构造、最小运行及许多求解任务可先在 CPU 检查。"
  },
  {
    "id": "api",
    "name": "API",
    "en": "Application programming interface",
    "group": "工具与接口",
    "aliases": [
      "API Reference"
    ],
    "brief": "程序对外暴露的类、函数和参数约定。",
    "role": "以固定标签源码和测试确认实际参数和返回形状。"
  },
  {
    "id": "report",
    "name": "Report",
    "en": "",
    "group": "工具与接口",
    "aliases": [],
    "brief": "组织部分测试或分析结果的 CLAASP 类。",
    "role": "保留原始结果字典及版本，再生成报告。"
  },
  {
    "id": "tag",
    "name": "版本标签",
    "en": "Git tag",
    "group": "工具与接口",
    "aliases": [
      "Git 标签",
      "tag"
    ],
    "brief": "Git 中给特定版本或提交起的标记。",
    "role": "本站固定 v3.2.0 作为源码阅读基线。"
  },
  {
    "id": "commit",
    "name": "提交标识",
    "en": "Git commit",
    "group": "工具与接口",
    "aliases": [
      "commit"
    ],
    "brief": "Git 中标识某份源码快照的对象。",
    "role": "保存完整 SHA 便于确定版本。"
  },
  {
    "id": "matrix",
    "name": "功能覆盖矩阵",
    "en": "Feature coverage matrix",
    "group": "研究与实验",
    "aliases": [
      "覆盖矩阵"
    ],
    "brief": "按功能、后端、条件和证据记录覆盖范围的表。",
    "role": "静态定位、单元测试和独立实跑分别标记。"
  },
  {
    "id": "support-matrix",
    "name": "算法支持矩阵",
    "en": "Algorithm support matrix",
    "group": "研究与实验",
    "aliases": [
      "算法 × 分析模型支持矩阵"
    ],
    "brief": "把算法参数与执行或分析能力对应起来的表。",
    "role": "单独核对每组组件、模型和环境。"
  },
  {
    "id": "cipher-algorithm",
    "name": "密码算法",
    "en": "Cryptographic algorithm",
    "group": "入门",
    "aliases": [],
    "brief": "描述密码映射或处理流程的精确定义。",
    "role": "同一名称下的参数和实现边界要注明。"
  },
  {
    "id": "encryption",
    "name": "加密",
    "en": "Encryption",
    "group": "组件与执行",
    "aliases": [
      "单次加密"
    ],
    "brief": "用指定的算法和密钥把明文变为密文。",
    "role": "核对输入位宽、端序与已知向量。"
  },
  {
    "id": "port",
    "name": "端口",
    "en": "Port",
    "group": "组件与执行",
    "aliases": [],
    "brief": "组件或密码对象的一个命名输入或输出位置。",
    "role": "检查连线从哪个端口取哪些位。"
  },
  {
    "id": "intermediate-output",
    "name": "中间输出",
    "en": "Intermediate output",
    "group": "组件与执行",
    "aliases": [
      "轮输出"
    ],
    "brief": "计算过程中显式标记的可观察结果。",
    "role": "常用来分析逐轮传播和生成降轮数据。"
  },
  {
    "id": "data-generator",
    "name": "数据生成",
    "en": "Data generation",
    "group": "研究与实验",
    "aliases": [
      "样本构造",
      "样本生成"
    ],
    "brief": "按约定采样、执行并输出数据与标签的过程。",
    "role": "核对分布、随机源、样本形状与切分。"
  },
  {
    "id": "random-data",
    "name": "随机数据",
    "en": "Random data",
    "group": "研究与实验",
    "aliases": [],
    "brief": "按指定概率分布抽样得到的数据。",
    "role": "说明均匀性、随机源、是否独立和去重条件。"
  },
  {
    "id": "security",
    "name": "密码安全性",
    "en": "Cryptographic security",
    "group": "研究与实验",
    "aliases": [
      "密码安全"
    ],
    "brief": "在明确攻击模型与资源约束下抵抗指定攻击的性质。",
    "role": "先确定研究的是区分、恢复、碰撞还是其他任务。"
  },
  {
    "id": "attack",
    "name": "密码攻击",
    "en": "Cryptanalytic attack",
    "group": "研究与实验",
    "aliases": [
      "攻击有效性"
    ],
    "brief": "在特定威胁模型和预算下破坏目标安全性质的过程。",
    "role": "需要明确成功条件、成本和适用轮数。"
  },
  {
    "id": "experiment-config",
    "name": "实验配置",
    "en": "Experiment configuration",
    "group": "研究与实验",
    "aliases": [],
    "brief": "使实验可重复检查的一组版本、输入、模型和预算参数。",
    "role": "将每次运行的配置与日志绑定。"
  },
  {
    "id": "model-selection",
    "name": "模型筛选",
    "en": "Model selection",
    "group": "研究与实验",
    "aliases": [],
    "brief": "用开发数据决定模型结构、超参、epoch 或阈值。",
    "role": "冻结后用独立测试集报告结果。"
  },
  {
    "id": "hypothesis",
    "name": "假设",
    "en": "Hypothesis",
    "group": "研究与实验",
    "aliases": [
      "研究假设"
    ],
    "brief": "可以通过预先声明的观察被支持或推翻的主张。",
    "role": "第 17 章先写传播假设与反驳条件。"
  },
  {
    "id": "performance",
    "name": "性能",
    "en": "Performance",
    "group": "研究与实验",
    "aliases": [
      "性能瓶颈"
    ],
    "brief": "在指定输入和环境下的速度、吞吐、耗时或资源消耗。",
    "role": "把建模、求解、生成和训练开销分开。"
  },
  {
    "id": "probability",
    "name": "概率",
    "en": "Probability",
    "group": "经典分析",
    "aliases": [],
    "brief": "事件在给定采样分布和条件下发生的比例。",
    "role": "区分精确计算、模型假设与有限样本估计。"
  },
  {
    "id": "search-space",
    "name": "搜索空间",
    "en": "Search space",
    "group": "约束与代数",
    "aliases": [],
    "brief": "某任务中允许探索的候选集合。",
    "role": "固定条件、候选范围和预算决定比较范围。"
  },
  {
    "id": "cnf",
    "name": "合取范式",
    "en": "Conjunctive normal form",
    "group": "约束与代数",
    "aliases": [
      "CNF"
    ],
    "brief": "把布尔公式写成多个析取子句的合取。",
    "role": "通过排除非法元组构造局部 SAT 关系。"
  },
  {
    "id": "carry",
    "name": "进位",
    "en": "Carry bit",
    "group": "组件与执行",
    "aliases": [
      "借位"
    ],
    "brief": "一位加法的和超出一位时传给更高位的量；减法有对应借位。",
    "role": "模加的 XOR 差分不能逐位独立分析。"
  },
  {
    "id": "gf2",
    "name": "二元域",
    "en": "Binary field",
    "group": "约束与代数",
    "aliases": [
      "GF(2)",
      "F₂"
    ],
    "brief": "元素为 0 和 1 的有限域。",
    "role": "加法是 XOR，乘法是 AND。"
  },
  {
    "id": "walsh",
    "name": "Walsh 和",
    "en": "Walsh sum",
    "group": "经典分析",
    "aliases": [
      "Walsh"
    ],
    "brief": "对线性掩码关系的 ±1 符号在所有输入上求和。",
    "role": "本页 LAT 使用 W；除以输入数得到相关性。"
  },
  {
    "id": "linear-hull",
    "name": "线性包络",
    "en": "Linear hull",
    "group": "经典分析",
    "aliases": [
      "linear hull"
    ],
    "brief": "首尾掩码相同的一组线性路径及其总贡献。",
    "role": "聚合时保留各路径的符号与密钥影响。"
  },
  {
    "id": "mobius",
    "name": "Möbius 变换",
    "en": "Möbius transform",
    "group": "约束与代数",
    "aliases": [
      "Möbius"
    ],
    "brief": "按子集关系把布尔真值表转为 ANF 系数的变换。",
    "role": "第 09 章用逐位异或实现。"
  },
  {
    "id": "confidence",
    "name": "置信区间",
    "en": "Confidence interval",
    "group": "研究与实验",
    "aliases": [
      "区间估计"
    ],
    "brief": "用重复抽样意义上的覆盖率刻画估计的不确定性。",
    "role": "独立样本与同密钥成组样本采用不同估计方案。"
  },
  {
    "id": "wilson",
    "name": "Wilson 区间",
    "en": "Wilson score interval",
    "group": "研究与实验",
    "aliases": [
      "Wilson",
      "wilson95"
    ],
    "brief": "由二项得分检验反演得到的比例区间。",
    "role": "第 18 章对独立测试样本的命中率给出区间。"
  },
  {
    "id": "single-key",
    "name": "同密钥",
    "en": "Single-key setting",
    "group": "入门",
    "aliases": [
      "单密钥",
      "同钥"
    ],
    "brief": "每次样本对中的两条密码执行使用同一主密钥。",
    "role": "差分模型固定 ΔK=0，对照也要明确密钥规则。"
  },
  {
    "id": "related-key",
    "name": "相关密钥",
    "en": "Related-key setting",
    "group": "入门",
    "aliases": [
      "相关密钥情形"
    ],
    "brief": "允许多个受明确关系约束的密钥参与执行或攻击的模型。",
    "role": "不要把它的路径和同密钥实验直接比较。"
  },
  {
    "id": "nonce",
    "name": "Nonce",
    "en": "Number used once",
    "group": "组件与执行",
    "aliases": [
      "随机数 nonce"
    ],
    "brief": "在规定范围内不得重复使用的值，具体规则依原语。",
    "role": "检查流密码输入及规范的组合要求。"
  },
  {
    "id": "bit-vector",
    "name": "位向量",
    "en": "Bit-vector",
    "group": "约束与代数",
    "aliases": [
      "位向量算术"
    ],
    "brief": "有固定长度的比特序列及其运算类型。",
    "role": "SMT 中的位向量宽度决定加法按哪个模数截断。"
  },
  {
    "id": "status",
    "name": "求解状态",
    "en": "Solver status",
    "group": "约束与代数",
    "aliases": [
      "SATISFIABLE",
      "UNSATISFIABLE",
      "UNKNOWN"
    ],
    "brief": "求解器对可行性、不可行性或未知等情况的返回状态。",
    "role": "解释超时和最优性之前先检查状态与解析规则。"
  },
  {
    "id": "argmax",
    "name": "验证峰值",
    "en": "Peak validation accuracy",
    "group": "神经分析",
    "aliases": [
      "最高验证准确率"
    ],
    "brief": "一系列 epoch、候选或轮数中观察到的最佳验证值。",
    "role": "参与选择的峰值不作为独立评估的成绩。"
  },
  {
    "id": "sigmoid",
    "name": "Sigmoid",
    "en": "Logistic sigmoid",
    "group": "神经分析",
    "aliases": [],
    "brief": "把实数映射到 0 和 1 之间的函数，常写作 1/(1+e^(−x))。",
    "role": "可将神经网络输出作为二分类分数。"
  },
  {
    "id": "epoch",
    "name": "Epoch",
    "en": "Training epoch",
    "group": "神经分析",
    "aliases": [
      "epochs",
      "epoch"
    ],
    "brief": "训练中按既定规则遍历训练数据一遍的单位。",
    "role": "固定 epoch 和选择规则便于预算对齐。"
  },
  {
    "id": "conv",
    "name": "卷积",
    "en": "Convolution",
    "group": "神经分析",
    "aliases": [
      "卷积层",
      "扩张卷积"
    ],
    "brief": "用共享权重在输入位置上计算局部组合的运算。",
    "role": "卷积核和间距决定模型怎样观察相邻或隔位比特。"
  },
  {
    "id": "advantage",
    "name": "区分优势",
    "en": "Distinguishing advantage",
    "group": "研究与实验",
    "aliases": [
      "Advantage"
    ],
    "brief": "对给定区分规则，两个分布上输出事件概率差的度量。",
    "role": "平衡二分类中采用固定方向时可写成 2×准确率−1。"
  },
  {
    "id": "group-resample",
    "name": "成组重抽样",
    "en": "Grouped resampling",
    "group": "研究与实验",
    "aliases": [
      "按独立组重抽样"
    ],
    "brief": "以相对独立的密钥或数据结构为单位重新抽样。",
    "role": "用于相关测试对的置信区间和方案差值。"
  },
  {
    "id": "markov",
    "name": "马尔可夫假设",
    "en": "Markov assumption",
    "group": "经典分析",
    "aliases": [
      "Markov"
    ],
    "brief": "在给定状态表示和条件后，下一步的分布由当前状态决定。",
    "role": "说明何时能用局部差分概率近似多轮路径。"
  },
  {
    "id": "sbox-bias",
    "name": "位偏差",
    "en": "Bit bias",
    "group": "经典分析",
    "aliases": [
      "边际偏差"
    ],
    "brief": "某一比特取 1 的概率偏离 1/2 的量。",
    "role": "AutoND 用逐位边际偏差筛候选。"
  },
  {
    "id": "unsat-core",
    "name": "不可行性",
    "en": "Infeasibility",
    "group": "约束与代数",
    "aliases": [
      "无解证明"
    ],
    "brief": "在指定约束和范围内不存在符合条件的赋值。",
    "role": "区分经过证明的不可行与超时。"
  }
];
