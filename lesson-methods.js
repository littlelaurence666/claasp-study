// 约束后端对照。
window.CLAASP_METHODS = [
  {
    "id": "sat",
    "name": "SAT",
    "source": "sat",
    "principle": "布尔变量的 CNF 子句必须同时成立。CMS 系列可用专门的 XOR 约束减少展开。",
    "example": "1 位 XOR 用 4 条子句，AND 用 3 条。S-box 可排除非法输入输出组合或用紧凑公式。模加可显式连接每位进位；差分需要允许传播与权重。",
    "model": "SatModel / SatXorDifferentialModel。v3.2.0 默认 CRYPTOMINISAT_EXT。固定权重可建计数条件，迭代权重并检查 SAT/UNSAT；区分求解超时。",
    "cost": "规模取决于变量、子句、S-box 编码、轮数和固定条件。"
  },
  {
    "id": "smt",
    "name": "SMT",
    "source": "smt",
    "principle": "在逻辑公式中引入位向量或其他理论，交给 SMT-LIB 后端判定。",
    "example": "精确执行可用 bvxor、bvand、bvadd，向量宽度决定模运算。S-box 可用条件或允许元组，传播代价需对应模型。",
    "model": "SmtModel / SmtXorDifferentialModel。v3.2.0 默认 Z3_EXT。结果状态、位值和权重以具体模型解析为准。",
    "cost": "位向量的紧凑表达常仍需底层位级求解。理论和表达式结构影响运行。"
  },
  {
    "id": "milp",
    "name": "MILP",
    "source": "milp",
    "principle": "变量可限制为二元或整数，通过线性不等式与目标表达允许关系。",
    "example": "XOR：a+b=z+2u；AND：z≤a、z≤b、z≥a+b−1。S-box 可用允许点的选择变量或有效不等式。模加用整数范围或逐位进位。",
    "model": "MilpModel / MilpXorDifferentialModel。v3.2.0 默认 GLPK。最小化权重和时记录可行、界和求解终止状态。",
    "cost": "模型的松弛强弱、变量数量和求解器配置决定分支搜索开销。"
  },
  {
    "id": "cp",
    "name": "CP",
    "source": "cp",
    "principle": "为变量指定有限域，使用表、等式等约束，先传播缩小域再搜索。",
    "example": "用表列出 XOR、AND、S-box 的合法元组，也可用辅助变量表达模加进位。截断模型的活动域与精确值域不同。",
    "model": "MznModel / MznXorDifferentialModel。MiniZinc 配所选后端，标签默认 Chuffed。按模型检查 solve satisfy 或 minimize 的语义。",
    "cost": "表尺寸、约束传播、变量选择及实际求解器决定性能。"
  }
];
