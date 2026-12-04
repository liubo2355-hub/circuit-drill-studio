// 55 道《电路理论 A（下）》五套原卷全量题库（保姆级零跳步 LaTeX 精讲 + 39 张原卷高清图）
const R = String.raw;

window.CHAPTERS = [
  {
    id: 'ch10',
    code: 'CHAPTER 10 · COUPLED INDUCTORS',
    title: '第10章 · 含有耦合电感的电路',
    short: '耦合电感',
    desc: '同名端与开路互感电压、顺/反串与并联去耦、T型三端去耦等效、空心变压器、理想变压器最大功率匹配。'
  },
  {
    id: 'ch11',
    code: 'CHAPTER 11 · FREQUENCY & RESONANCE',
    title: '第11章 · 频率响应与 RLC 谐振',
    short: '频率响应与谐振',
    desc: 'RLC 串联谐振（电压谐振）与并联谐振（电流谐振）、品质因数 Q、过电压/过电流、LC 混联短路/开路频率。'
  },
  {
    id: 'ch12',
    code: 'CHAPTER 12 · THREE-PHASE CIRCUITS',
    title: '第12章 · 三相电路',
    short: '三相电路',
    desc: '对称 Y/Δ 联接功率 3 倍转换、Δ→Y 等效“一相计算法”、含端线阻抗的三相复功率、电机+单相跨接叠加法。'
  },
  {
    id: 'ch13',
    code: 'CHAPTER 13 · NON-SINUSOIDAL PERIODIC',
    title: '第13章 · 非正弦周期电流电路',
    short: '非正弦周期',
    desc: '非正弦电压/电流有效值、同频相乘求平均功率、谐波叠加法、利用 LC 串联谐振短路特定次谐波。'
  },
  {
    id: 'ch14',
    code: 'CHAPTER 14 · LAPLACE & H(s)',
    title: '第14章 · 复频域分析与网络函数 H(s)',
    short: '复频域与网络函数',
    desc: '由冲激响应 h(t) 求网络函数 H(s) 与零极点、由零输入/全响应反推 H(s)、s 域运算电路（含冲激电压）、状态方程。'
  },
  {
    id: 'ch16',
    code: 'CHAPTER 16 & 17 · TWO-PORT & NONLINEAR',
    title: '第16/17章 · 二端口网络与非线性电路',
    short: '二端口与非线性',
    desc: '含受控源/耦合电感的 Z、Y、T 参数矩阵、二端口级联矩阵乘法、静态/动态电阻与小信号线性化分析法。'
  }
];

window.PAPERS = [
  { id: 'all', name: '全部 9 套试卷' },
  { id: 'sample', name: '期末真题·第一套(样卷)' },
  { id: 'real2', name: '期末真题·第二套' },
  { id: 'real3', name: '期末真题·第三套' },
  { id: 'real4', name: '期末真题·第四套' },
  { id: 'real5', name: '期末真题·第五套' },
  { id: 'mockA', name: '模拟卷 A（带答案）' },
  { id: 'test1', name: '电路（下）测试题' },
  { id: 'paperA', name: '试卷 A' },
  { id: 'paperB', name: '试卷 B（带答案）' }
];

window.QUESTIONS = [
  // ==================== 第 10 章：含有耦合电感的电路 (12 题) ====================
  {
    id: 'mockA-f5', paper: 'mockA', paperLabel: '模拟卷A · 填空5', chapter: 'ch10',
    point: '开路互感电压', fig: 'figs/mockA-f5.png',
    stem: R`电路如图 1-1 所示，已知 $u_s(t) = 100\sqrt{2}\sin(10t)\text{ V}$，$L_1 = 2\text{ H}$，$L_2 = 1\text{ H}$，$M = 1\text{ H}$，求次级开路电压 $u_2(t)$。`,
    answer: R`$$u_2(t) = 50\sqrt{2}\sin(10t)\text{ V}$$`,
    formula: R`次级开路且原边无内阻时：$\dot{U}_2 = \pm\dfrac{M}{L_1}\dot{U}_s$`,
    steps: [
      R`**明确已知量与相量形式**：由 $u_s(t) = 100\sqrt{2}\sin(10t)\text{ V}$ 可知角频率 $\omega = 10\text{ rad/s}$，有效值 $U_s = 100\text{ V}$，设其有效值相量为 $\dot{U}_s = 100\angle 0^\circ\text{ V}$。`,
      R`**求原边电流 $\dot{I}_1$**：因为右侧次级端口**开路**，所以次级电流 $\dot{I}_2 = 0$，次级不会对原边产生任何互感反作用电压。原边电路仅由 $u_s$ 与自感 $L_1$ 构成，由相量欧姆定律：$$\dot{I}_1 = \frac{\dot{U}_s}{j\omega L_1} = \frac{100\angle 0^\circ}{j \times 10 \times 2} = \frac{100\angle 0^\circ}{20\angle 90^\circ} = 5\angle -90^\circ\text{ A}$$`,
      R`**判定次级互感电压极性（最关键一步）**：$\dot{I}_1$ 从线圈 1 的**同名端 $*$ 流入**，根据互感定律，它在线圈 2 中产生的互感电压一定是**同名端 $*$ 为 $+$ 极性**。观察图 1-1，线圈 2 的 $*$ 在上方，而题目设定的 $u_2(t)$ 也是上 $+$ 下 $-$，两者完全一致，故取**正号**！`,
      R`**计算 $\dot{U}_2$ 并还原时域**：$$\dot{U}_2 = +j\omega M\dot{I}_1 = (j \times 10 \times 1)\cdot(5\angle -90^\circ) = (10\angle 90^\circ)(5\angle -90^\circ) = 50\angle 0^\circ\text{ V}$$角度仍为 $0^\circ$，与 $u_s(t)$ 同相，故还原为时域瞬时值：$$u_2(t) = 50\sqrt{2}\sin(10t)\text{ V}$$`
    ],
    tip: R`记住捷径：只要次级开路且原边没有串联电阻，$j\omega$ 上下直接约掉，开路电压与 $\omega$ 无关，直接等于 $\pm\frac{M}{L_1}u_s(t)$！`
  },
  {
    id: 'mockA-f6', paper: 'mockA', paperLabel: '模拟卷A · 填空6', chapter: 'ch10',
    point: '同侧并联等效电感', fig: 'figs/mockA-f6.png',
    stem: R`电路如图 1-2 所示，$L_1 = 4\text{ H}$，$L_2 = 7\text{ H}$，$M = 5\text{ H}$，两同名端接在同一节点（同侧并联），求端口等效电感 $L_{\text{eq}}$。`,
    answer: R`$$L_{\text{eq}} = 3\text{ H}$$`,
    formula: R`同侧并联：$L_{\text{eq}} = \dfrac{L_1 L_2 - M^2}{L_1 + L_2 - 2M}$`,
    steps: [
      R`**识别并联类型**：看图 1-2，左侧 $4\text{ H}$ 的同名端 $*$ 与右侧 $7\text{ H}$ 的同名端 $*$ 都接在**上方同一个节点**，非同名端都接在下方同一个节点，这就是**同侧并联**。`,
      R`**代入同侧并联公式**（分子是行列式 $L_1 L_2 - M^2$，同侧并联分母是 $L_1 + L_2 - 2M$）：$$L_{\text{eq}} = \frac{L_1 L_2 - M^2}{L_1 + L_2 - 2M} = \frac{4\times 7 - 5^2}{4 + 7 - 2\times 5} = \frac{28 - 25}{11 - 10} = \frac{3}{1} = 3\text{ H}$$`,
      R`**用 T 型去耦交叉验算（防止背错公式）**：同侧接下方公共端 $\implies$ 两横臂为 $L_1 - M = -1\text{ H}$、$L_2 - M = +2\text{ H}$，并联后为 $\dfrac{(-1)\times 2}{-1 + 2} = -2\text{ H}$，再与公共竖臂 $+M = +5\text{ H}$ 串联：$-2 + 5 = 3\text{ H}$，完全一致！`
    ],
    tip: R`如果考场上突然忘了并联公式分母是 $+2M$ 还是 $-2M$，花 10 秒用 T 型去耦推一下，绝对万无一失！`
  },
  {
    id: 'mockA-c2', paper: 'mockA', paperLabel: '模拟卷A · 计算2（12分）', chapter: 'ch10',
    point: 'T型去耦 + 串联谐振', fig: 'figs/mockA-c2.png',
    stem: R`图 2-2 所示电路中，已知 $R = 50\ \Omega$，$\omega L_1 = 5\ \Omega$，$\omega L_2 = 15\ \Omega$，$\omega M = 5\ \Omega$，$\dfrac{1}{\omega C} = 10\ \Omega$，$\dot{U} = 100\angle 0^\circ\text{ V}$，求各支路电流相量 $\dot{I}$、$\dot{I}_1$ 和 $\dot{I}_2$。`,
    answer: R`$$\dot{I} = 2\angle 0^\circ\text{ A}, \quad \dot{I}_1 = \dot{I}_2 = 1\angle 0^\circ\text{ A}$$`,
    formula: R`异侧接公共端 T 型去耦：横臂 $j(\omega L + \omega M)$，公共竖臂 $-j\omega M$`,
    steps: [
      R`**解题切入点**：$L_1$ 与 $L_2$ 下端连接在同一个底部公共节点，只要两耦合电感有公共节点，**第一时间做 T 型去耦**消掉互感 $M$！`,
      R`**第 1 步（判断同名端并做 T 型去耦）**：观察图 2-2，$L_1$ 的同名端 $*$ 在**下端**（公共节点），而 $L_2$ 的同名端 $*$ 在**上端**（外侧），属于**异侧接公共端**。套口诀「横臂加，竖臂负」：<ul><li>$L_1$ 支路变为：$j\omega(L_1 + M) = j(5 + 5) = j10\ \Omega$</li><li>$L_2$ 支路变为：$j\omega(L_2 + M) = j(15 + 5) = j20\ \Omega$</li><li>公共底部串联臂（等价于移到上方输入干路）变为：$-j\omega M = -j5\ \Omega$</li></ul>（如上方等效电路图所示）`,
      R`**第 2 步（化简右侧两条并联支路）**：<ul><li>支路 1（$L_1$ 支路）总阻抗：$Z_1 = j10\ \Omega$</li><li>支路 2（$C$ 与去耦后的 $L_2$ 串联）总阻抗：$Z_2 = -j\dfrac{1}{\omega C} + j20 = -j10 + j20 = +j10\ \Omega$</li></ul>两条支路并联后的等效阻抗：$$Z_p = Z_1 \parallel Z_2 = \frac{(j10)(j10)}{j10 + j10} = \frac{-100}{j20} = +j5\ \Omega$$`,
      R`**第 3 步（求总输入阻抗与总电流 $\dot{I}$）**：干路上电阻 $R = 50\ \Omega$、公共去耦臂 $-j5\ \Omega$ 与并联组合 $+j5\ \Omega$ 串联：$$Z_{\text{in}} = 50 - j5 + j5 = 50\ \Omega$$电抗恰好完全抵消！总电流：$$\dot{I} = \frac{\dot{U}}{Z_{\text{in}}} = \frac{100\angle 0^\circ}{50} = 2\angle 0^\circ\text{ A}$$`,
      R`**第 4 步（并联分流求 $\dot{I}_1, \dot{I}_2$）**：因为 $Z_1 = Z_2 = j10\ \Omega$ 完全相等，总电流 $\dot{I}$ 均分给两条支路：$$\dot{I}_1 = \dot{I}_2 = \frac{1}{2}\dot{I} = 1\angle 0^\circ\text{ A}$$`
    ],
    tip: R`这道题如果硬列网孔方程要解复数二元一次方程组，很容易算错；用 T 型去耦 3 行口算就能出答案，这就是去耦的威力！`
  },
  {
    id: 'test1-f1', paper: 'test1', paperLabel: '测试题 · 填空1', chapter: 'ch10',
    point: '理想变压器阻抗变换', fig: 'figs/test1-f1.png',
    stem: R`图示理想变压器变比为 $1:2$，副边接 $2\ \Omega$ 纯电阻负载，求 $ab$ 端输入阻抗 $Z_{\text{in}}$。`,
    answer: R`$$Z_{\text{in}} = 0.5\ \Omega$$`,
    formula: R`$Z_{\text{in}} = \left(\dfrac{N_1}{N_2}\right)^2 Z_L$`,
    steps: [
      R`理想变压器的电压比 $\dfrac{\dot{U}_1}{\dot{U}_2} = \dfrac{N_1}{N_2} = \dfrac{1}{2}$，电流比 $\dfrac{\dot{I}_1}{\dot{I}_2} = \dfrac{N_2}{N_1} = 2$（副边电流出 $*$）。`,
      R`因此从原边 $ab$ 端看进去的等效输入阻抗：$$Z_{\text{in}} = \frac{\dot{U}_1}{\dot{I}_1} = \left(\frac{N_1}{N_2}\right)^2 \frac{\dot{U}_2}{\dot{I}_2} = \left(\frac{1}{2}\right)^2 \times 2 = \frac{1}{4}\times 2 = 0.5\ \Omega$$`
    ],
    tip: R`千万别把 $1:2$ 算成 $2^2 \times 2 = 8\ \Omega$！永远记住：匝数少的一边电压低、电流大、阻抗小。`
  },
  {
    id: 'test1-f2', paper: 'test1', paperLabel: '测试题 · 填空2', chapter: 'ch10',
    point: '耦合电感副边短路（去耦等效）', fig: 'figs/test1-f2.png',
    stem: R`电路如图所示，$L_1 = 10\text{ H}$，$L_2 = 4\text{ H}$，$M = 2\text{ H}$，求 $ab$ 两端的等效电感 $L_{ab}$。`,
    answer: R`$$L_{ab} = 9\text{ H}$$`,
    formula: R`副边短路等效电感：$L_{ab} = L_1 - \dfrac{M^2}{L_2}$（与同名端位置无关）`,
    steps: [
      R`**先看清拓扑**：$L_2$ 上方有一根短路线直接将 $L_2$ 左右两端短接（即 $L_2$ 被短路，端电压 $u_2 = 0$，且 $L_1$ 右端直接连到 $b$ 端，$u_{ab} = u_1$）。但因存在互感 $M$，$L_2$ 回路中仍有感应电流 $i_2 \neq 0$，**绝不能把 $L_2$ 直接扔掉**！`,
      R`**方法一（伏安方程法）**：设 $i_1$ 从 $a$ 流入 $L_1$（非 $*$ 进、$*$ 出），$i_2$ 在 $L_2$ 中自左向右流（$*$ 进、非 $*$ 出）。由 $u_2 = 0$ 得：$$u_2 = L_2\frac{di_2}{dt} - M\frac{di_1}{dt} = 0 \implies \frac{di_2}{dt} = \frac{M}{L_2}\frac{di_1}{dt}$$`,
      R`代入端口电压 $u_{ab} = u_1 = L_1\dfrac{di_1}{dt} - M\dfrac{di_2}{dt}$ 消元：$$u_{ab} = \left(L_1 - \frac{M^2}{L_2}\right)\frac{di_1}{dt} \implies L_{ab} = L_1 - \frac{M^2}{L_2} = 10 - \frac{2^2}{4} = 9\text{ H}$$`,
      R`**方法二（T 型去耦口算）**：$L_1$ 与 $L_2$ 两同名端均接中间公共节点（同侧接公共端：横减竖加），去耦后左横臂 $L_1 - M = 8\text{ H}$、右横臂 $L_2 - M = 2\text{ H}$、公共竖臂 $+M = 2\text{ H}$；上方短路线把公共竖臂与右横臂直接并联，故：$$L_{ab} = 8 + (2 \parallel 2) = 8 + 1 = 9\text{ H}$$`
    ],
    tip: R`大坑预警：看到上方短路线千万别误当成反串（$10\text{ H}$），也别把短路的 $L_2$ 直接删掉当 $10\text{ H}$！副边短路公式 $L_{ab} = L_1 - M^2/L_2$ 通用且与同名端位置无关。`
  },
  {
    id: 'test1-c1', paper: 'test1', paperLabel: '测试题 · 计算1（12分）', chapter: 'ch10',
    point: '耦合电感 + 电容并联（列方程/T型去耦）', fig: 'figs/test1-c1.png',
    stem: R`图示电路中 $R_1 = 50\ \Omega$，$L_1 = 70\text{ mH}$，$L_2 = 25\text{ mH}$，$M = 25\text{ mH}$，$C = 1\ \mu\text{F}$，正弦电源 $\dot{U} = 500\angle 0^\circ\text{ V}$，$\omega = 10^4\text{ rad/s}$。求各支路电流。`,
    answer: R`$$\dot{I}_1 = \dot{I}_2 \approx 1.10\angle -83.7^\circ\text{ A}, \quad \dot{I}_C = 0\text{ A}$$`,
    formula: R`先化电抗：$\omega L_1 = 700\ \Omega,\ \omega L_2 = 250\ \Omega,\ \omega M = 250\ \Omega,\ \dfrac{1}{\omega C} = 100\ \Omega$`,
    steps: [
      R`**第 1 步（单位换算与电抗计算）**：$1\text{ mH} = 10^{-3}\text{ H}$，$1\ \mu\text{F} = 10^{-6}\text{ F}$，代入 $\omega = 10^4\text{ rad/s}$：$$\omega L_1 = 10^4 \times 70 \times 10^{-3} = 700\ \Omega, \quad \omega L_2 = \omega M = 10^4 \times 25 \times 10^{-3} = 250\ \Omega$$$$\frac{1}{\omega C} = \frac{1}{10^4 \times 10^{-6}} = 100\ \Omega$$`,
      R`**第 2 步（设定支路电流并判断互感符号）**：设流入 $L_1$ 的总电流为 $\dot{I}_1$（从 $L_1$ 非 $*$ 端进、$*$ 端出），向下流过 $L_2$ 的电流为 $\dot{I}_2$（从 $L_2$ 上方 $*$ 端进），向下流过电容的电流为 $\dot{I}_C = \dot{I}_1 - \dot{I}_2$。因为 $\dot{I}_1$ 从非 $*$ 进、$\dot{I}_2$ 从 $*$ 进（一入一出），两者互感电压项取**负号**！`,
      R`**第 3 步（对右侧 $L_2$ 与 $C$ 并联回路列 KVL）**：因为 $L_2$ 与 $C$ 并联，端电压相等 $\dot{U}_{L_2} = \dot{U}_C$：$$j\omega L_2 \dot{I}_2 - j\omega M \dot{I}_1 = -j\frac{1}{\omega C}(\dot{I}_1 - \dot{I}_2)$$代入数值：$$j250\dot{I}_2 - j250\dot{I}_1 = -j100\dot{I}_1 + j100\dot{I}_2$$移项合并：$$j150\dot{I}_2 = j150\dot{I}_1 \implies \dot{I}_2 = \dot{I}_1, \quad \dot{I}_C = \dot{I}_1 - \dot{I}_2 = 0\text{ A}$$`,
      R`**第 4 步（对左侧外回路列 KVL 求 $\dot{I}_1$）**：因为 $\dot{I}_C = 0$，所以 $\dot{U}_C = \dot{U}_{L_2} = 0$。外回路 KVL 方程：$$\dot{U} = (R_1 + j\omega L_1)\dot{I}_1 - j\omega M\dot{I}_2 + \dot{U}_{L_2} = (50 + j700 - j250)\dot{I}_1 = (50 + j450)\dot{I}_1$$计算模与幅角：$|50 + j450| = 50\sqrt{1^2 + 9^2} = 50\sqrt{82} \approx 452.77\ \Omega$，$\arctan(9) \approx 83.7^\circ$：$$\dot{I}_1 = \dot{I}_2 = \frac{500\angle 0^\circ}{452.77\angle 83.7^\circ} \approx 1.10\angle -83.7^\circ\text{ A}$$`
    ],
    tip: R`这道题也可以用 T 型去耦：两 $*$ 同接上方公共节点 $\implies$ $L_2 - M = 0$（$L_2$ 支路直接变成一根导线把电容 $C$ 短路了！），瞬间看出 $\dot{I}_C = 0$！`
  },
  {
    id: 'sample-f6', paper: 'sample', paperLabel: '样卷 · 填空6', chapter: 'ch10',
    point: '理想变压器最大功率传输', fig: 'figs/sample-f6.png',
    stem: R`电路如图 1-2 所示，$u = 20\sqrt{2}\cos(\omega t)\text{ V}$，原边串 $100\ \Omega$，理想变压器变比 $2:1$，求负载 $R$ 为何值时可获得最大功率？此时副边电流 $i_2$ 为多少？`,
    answer: R`$$R = 25\ \Omega, \quad i_2(t) = 0.2\sqrt{2}\cos(\omega t)\text{ A}\ (\text{有效值 } 0.2\text{ A})$$`,
    formula: R`最大功率匹配：$n^2 R = R_S \implies R = \dfrac{R_S}{n^2}$`,
    steps: [
      R`**第 1 步（副边电阻折合到原边）**：变比 $n = \frac{N_1}{N_2} = 2$，将副边负载电阻 $R$ 折合到原边，等效电阻为：$$R' = n^2 R = 2^2 R = 4R$$`,
      R`**第 2 步（应用最大功率传输定理）**：原边等效回路为电压源 $u$ 串联内阻 $R_S = 100\ \Omega$ 与折合负载 $R'$（见上方等效图）。当 $R' = R_S$ 时负载获得最大功率：$$4R = 100\ \Omega \implies R = 25\ \Omega$$`,
      R`**第 3 步（求原边电流 $i_1$ 与副边电流 $i_2$）**：匹配时原边总电阻为 $100 + 100 = 200\ \Omega$，原边电流瞬时值：$$i_1(t) = \frac{u(t)}{200} = \frac{20\sqrt{2}\cos(\omega t)}{200} = 0.1\sqrt{2}\cos(\omega t)\text{ A}$$观察图中同名端（均在上方），$i_1$ 从原边 $*$ 流入、$i_2$ 从副边 $*$ 流出（一入一出取正号），由理想变压器电流比 $i_1 = \frac{1}{n}i_2$：$$i_2(t) = n \cdot i_1(t) = 2 \times 0.1\sqrt{2}\cos(\omega t) = 0.2\sqrt{2}\cos(\omega t)\text{ A}$$`
    ],
    tip: R`填空题若给的是瞬时值 $u = 20\sqrt{2}\cos\omega t$，写答案最好写成瞬时值 $0.2\sqrt{2}\cos\omega t\text{ A}$！`
  },
  {
    id: 'sample-c1', paper: 'sample', paperLabel: '样卷 · 计算1（12分）', chapter: 'ch10',
    point: '耦合电感开关前后分析（T型去耦）', fig: 'figs/sample-c1.png',
    stem: R`图 2-1 所示正弦交流电路中，已知 $\dot{U}_S = 80\angle 0^\circ\text{ V}$，$R = 40\ \Omega$，$\omega L_1 = 40\ \Omega$，$\omega L_2 = 20\ \Omega$，$\omega M = 10\ \Omega$，$\dfrac{1}{\omega C} = 10\ \Omega$，求开关 S 打开和闭合时的电流 $\dot{I}_1$ 和 $\dot{I}_2$。`,
    answer: R`$$\text{S 打开：}\dot{I}_1 = \dot{I}_2 = \sqrt{2}\angle -45^\circ\text{ A}; \quad \text{S 闭合：}\dot{I}_1 = 1.6\angle -36.9^\circ\text{ A},\ \dot{I}_2 = 0$$`,
    formula: R`S 打开：反串 $X = \omega L_1 + \omega L_2 - 2\omega M$；S 闭合：T 型去耦后右支路谐振短路`,
    steps: [
      R`**【情况 1：开关 S 打开】** 右侧电容支路断开，$L_1$ 与 $L_2$ 直接串联，$\dot{I}_1 = \dot{I}_2$。观察电流方向：$\dot{I}_1$ 从 $L_1$ 左侧 $*$ 端流入，经过中间节点向下从 $L_2$ 上方**非 $*$ 端**流入（一进一出，属**反向串联**）：$$Z = R + j(\omega L_1 + \omega L_2 - 2\omega M) = 40 + j(40 + 20 - 2\times 10) = 40 + j40 = 40\sqrt{2}\angle 45^\circ\ \Omega$$由相量欧姆定律：$$\dot{I}_1 = \dot{I}_2 = \frac{80\angle 0^\circ}{40\sqrt{2}\angle 45^\circ} = \sqrt{2}\angle -45^\circ\text{ A} \approx 1.41\angle -45^\circ\text{ A}$$`,
      R`**【情况 2：开关 S 闭合 — 方法一：T 型去耦（最直观）】** $L_1$ 与 $L_2$ 在中间节点相连，两个同名端 $*$ **均在外侧**（同侧接公共端），按口诀「横臂减，竖臂正」去耦（见上方等效图）：<ul><li>左臂（$L_1$ 侧）：$j(\omega L_1 - \omega M) = j(40 - 10) = j30\ \Omega$</li><li>中间竖臂（$L_2$ 侧）：$j(\omega L_2 - \omega M) = j(20 - 10) = j10\ \Omega$</li><li>右臂（电容侧）：$+j\omega M = +j10\ \Omega$ 再串联电容 $-j10\ \Omega$</li></ul>`,
      R`观察右臂总阻抗：$Z_{\text{右}} = +j10 - j10 = 0\ \Omega$（**发生串联谐振，直接相当于一根短路导线！**）。这根短路导线把中间竖臂 $L_2$ 支路完全短接，因此：$$\dot{I}_2 = 0\text{ A}$$`,
      R`此时整个电路总阻抗只剩左侧的 $R$ 和去耦左臂 $j30\ \Omega$：$$Z_{\text{in}} = 40 + j30 = 50\angle 36.9^\circ\ \Omega \implies \dot{I}_1 = \frac{80\angle 0^\circ}{50\angle 36.9^\circ} = 1.6\angle -36.9^\circ\text{ A}$$`,
      R`**【方法二：直接列 KVL 方程验算】** 设电容电流 $\dot{I}_C = \dot{I}_1 - \dot{I}_2$，由右回路 $\dot{U}_{L_2} = \dot{U}_C$：$$j20\dot{I}_2 - j10\dot{I}_1 = -j10(\dot{I}_1 - \dot{I}_2) \implies j10\dot{I}_2 = 0 \implies \dot{I}_2 = 0$$结果分毫不差！`
    ],
    tip: R`这类“开关打开/闭合求电流”的耦合电感大题在 5 套卷里出现了 3 次（样卷、试卷A、试卷B），一定要把 T 型去耦练到肌肉记忆！`
  },
  {
    id: 'paperA-2', paper: 'paperA', paperLabel: '试卷A · 第2题（6分）', chapter: 'ch10',
    point: '耦合电感开路电压与电流', fig: 'figs/paperA-2.png',
    stem: R`图示电路，已知 $\dot{U}_S = 12\angle 30^\circ\text{ V}$，原边感抗 $j6\ \Omega$，副边感抗 $j4\ \Omega$，互感抗 $j2\ \Omega$，求电流 $\dot{I}_1$ 与开路电压 $\dot{U}_{\text{oc}}$。`,
    answer: R`$$\dot{I}_1 = 2\angle -60^\circ\text{ A}, \quad \dot{U}_{\text{oc}} = 4\angle 30^\circ\text{ V}$$`,
    formula: R`$\dot{I}_1 = \dfrac{\dot{U}_S}{j\omega L_1}, \quad \dot{U}_{\text{oc}} = +j\omega M\dot{I}_1$`,
    steps: [
      R`**求原边电流 $\dot{I}_1$**：副边开路故 $\dot{I}_2 = 0$，原边仅受 $j6\ \Omega$ 制约（记住 $j = 1\angle 90^\circ$）：$$\dot{I}_1 = \frac{\dot{U}_S}{j6} = \frac{12\angle 30^\circ}{6\angle 90^\circ} = 2\angle (30^\circ - 90^\circ) = 2\angle -60^\circ\text{ A}$$`,
      R`**求副边开路电压 $\dot{U}_{\text{oc}}$**：$\dot{I}_1$ 从原边上方 $*$ 流入，在副边上方 $*$ 产生 $+$ 极性电压，与 $\dot{U}_{\text{oc}}$ 上 $+$ 下 $-$ 极性一致，取正号：$$\dot{U}_{\text{oc}} = +j2 \cdot \dot{I}_1 = (2\angle 90^\circ)(2\angle -60^\circ) = 4\angle 30^\circ\text{ V}$$`
    ],
    tip: R`副边自感 $j4\ \Omega$ 因为电流为 $0$，压根不产生压降，是干扰条件！`
  },
  {
    id: 'paperA-3', paper: 'paperA', paperLabel: '试卷A · 第3题（15分）', chapter: 'ch10',
    point: '耦合电感 + 开关并联电感 + 复功率', fig: 'figs/paperA-3.png',
    stem: R`图示电路中，已知 $R_1 = 6\ \Omega$，$\omega L_1 = 2\ \Omega$，$\omega L_2 = 2\ \Omega$，$\omega L_3 = 6\ \Omega$，$\omega M = 2\ \Omega$，$u_S = 60\sqrt{2}\cos(\omega t)\text{ V}$。求：(1) 开关 S 打开时的 $\dot{I}_1, \dot{I}_2$；(2) S 闭合时的 $\dot{I}_1, \dot{I}_2, \dot{I}_3$ 及电源发出的复功率 $\tilde{S}$。`,
    answer: R`$$\text{(1) }\dot{I}_1 = \dot{I}_2 = 6\angle -53.1^\circ\text{ A}; \quad \text{(2) }\dot{I}_1 = 5\sqrt{2}\angle -45^\circ\text{ A},\ \dot{I}_2 = \dot{I}_3 = 2.5\sqrt{2}\angle -45^\circ\text{ A},\ \tilde{S} = (300 + j300)\text{ VA}$$`,
    formula: R`顺串：$X = \omega L_1 + \omega L_2 + 2\omega M$；复功率：$\tilde{S} = \dot{U}_S \dot{I}_1^*$`,
    steps: [
      R`**准备**：电源有效值相量 $\dot{U}_S = 60\angle 0^\circ\text{ V}$。`,
      R`**(1) 开关 S 打开**：$L_3$ 断开，$L_1$ 与 $L_2$ 串联。$\dot{I}_1$ 从 $L_1$ 左侧 $*$ 进、再从 $L_2$ 上方 $*$ 进（**同入同出 $\implies$ 顺串**！）：$$Z = R_1 + j(\omega L_1 + \omega L_2 + 2\omega M) = 6 + j(2 + 2 + 2\times 2) = 6 + j8 = 10\angle 53.1^\circ\ \Omega$$$$\dot{I}_1 = \dot{I}_2 = \frac{60\angle 0^\circ}{10\angle 53.1^\circ} = 6\angle -53.1^\circ\text{ A}$$`,
      R`**(2) 开关 S 闭合**：$L_3 = j6\ \Omega$ 并联在 $L_2$ 两端，由 KCL 得 $\dot{I}_3 = \dot{I}_1 - \dot{I}_2$。因为 $\dot{I}_1, \dot{I}_2$ 均从 $*$ 端流入，互感项均取**正号**！由 $L_2$ 与 $L_3$ 并联电压相等 $\dot{U}_{L_2} = \dot{U}_{L_3}$：$$j\omega L_2\dot{I}_2 + j\omega M\dot{I}_1 = j\omega L_3\dot{I}_3 \implies j2\dot{I}_2 + j2\dot{I}_1 = j6(\dot{I}_1 - \dot{I}_2)$$两边消去 $j$ 并移项：$$2\dot{I}_2 + 2\dot{I}_1 = 6\dot{I}_1 - 6\dot{I}_2 \implies 8\dot{I}_2 = 4\dot{I}_1 \implies \dot{I}_2 = \frac{1}{2}\dot{I}_1, \quad \dot{I}_3 = \frac{1}{2}\dot{I}_1$$`,
      R`将 $\dot{I}_2 = \dot{I}_3 = 0.5\dot{I}_1$ 代回左侧大回路 KVL（电源电压 = 电阻压降 + $L_1$ 端电压 + $L_3$ 端电压）：$$\dot{U}_S = 6\dot{I}_1 + (j2\dot{I}_1 + j2\dot{I}_2) + j6\dot{I}_3 = 6\dot{I}_1 + j2\dot{I}_1 + j1\dot{I}_1 + j3\dot{I}_1 = (6 + j6)\dot{I}_1$$计算电流（$6 + j6 = 6\sqrt{2}\angle 45^\circ\ \Omega$）：$$\dot{I}_1 = \frac{60\angle 0^\circ}{6\sqrt{2}\angle 45^\circ} = 5\sqrt{2}\angle -45^\circ\text{ A} \approx 7.07\angle -45^\circ\text{ A}$$$$\dot{I}_2 = \dot{I}_3 = 2.5\sqrt{2}\angle -45^\circ\text{ A} \approx 3.54\angle -45^\circ\text{ A}$$`,
      R`**求电源发出的复功率**（切记电流取共轭 $\dot{I}_1^* = 5\sqrt{2}\angle +45^\circ\text{ A}$）：$$\tilde{S} = \dot{U}_S \dot{I}_1^* = (60\angle 0^\circ)(5\sqrt{2}\angle 45^\circ) = 300\sqrt{2}\angle 45^\circ = 300\sqrt{2}\left(\frac{\sqrt{2}}{2} + j\frac{\sqrt{2}}{2}\right) = (300 + j300)\text{ VA}$$`
    ],
    tip: R`检验复功率有功部分：$P = I_1^2 R_1 = (5\sqrt{2})^2 \times 6 = 50 \times 6 = 300\text{ W}$，与实部完全一致！`
  },
  {
    id: 'paperB-2', paper: 'paperB', paperLabel: '试卷B · 第2题（6分）', chapter: 'ch10',
    point: '理想变压器最大功率与原副边电压', fig: 'figs/paperB-2.png',
    stem: R`图示电路，$\dot{U}_S = 20\angle 30^\circ\text{ V}$，原边串 $100\ \Omega$，理想变压器变比 $n:1$，副边接 $4\ \Omega$ 负载。要使 $4\ \Omega$ 负载获得最大功率，求变比 $n$ 及此时的 $\dot{U}_1$、$\dot{U}_2$。`,
    answer: R`$$n = 5, \quad \dot{U}_1 = 10\angle 30^\circ\text{ V}, \quad \dot{U}_2 = 2\angle 30^\circ\text{ V}$$`,
    formula: R`$n^2 \cdot 4 = 100 \implies n = 5$；匹配时 $\dot{U}_1 = \dfrac{1}{2}\dot{U}_S$`,
    steps: [
      R`**求变比 $n$**：将副边 $4\ \Omega$ 负载折合到原边为 $R' = n^2 \times 4 = 4n^2$（见上方等效图）。由最大功率传输条件，折合电阻等于电源内阻：$$4n^2 = 100 \implies n^2 = 25 \implies n = 5$$`,
      R`**求原边电压 $\dot{U}_1$**：匹配时内阻 $100\ \Omega$ 与折合电阻 $R' = 100\ \Omega$ 串联平分电源电压：$$\dot{U}_1 = \frac{100}{100 + 100}\dot{U}_S = \frac{1}{2} \times 20\angle 30^\circ = 10\angle 30^\circ\text{ V}$$`,
      R`**求副边电压 $\dot{U}_2$**：原副边同名端均在上方，且 $\dot{U}_1, \dot{U}_2$ 均为上 $+$ 下 $-$（同名同极取正）：$$\dot{U}_2 = \frac{\dot{U}_1}{n} = \frac{10\angle 30^\circ}{5} = 2\angle 30^\circ\text{ V}$$`
    ],
    tip: R`与试卷 B 手写标准答案完全一致！`
  },
  {
    id: 'paperB-3', paper: 'paperB', paperLabel: '试卷B · 第3题（15分）', chapter: 'ch10',
    point: 'T型去耦 + 串联谐振短路', fig: 'figs/paperB-3.png',
    stem: R`图示电路中，已知 $R_1 = 4\ \Omega$，$\omega L_1 = 6\ \Omega$，$\omega L_2 = 1\ \Omega$，$\omega M = 2\ \Omega$，$\dfrac{1}{\omega C} = 2\ \Omega$，$u_S = 100\sqrt{2}\cos(\omega t)\text{ V}$。求：(1) S 打开时的 $\dot{I}_1, \dot{I}_2$；(2) S 闭合时的 $\dot{I}_1, \dot{I}_2, \dot{I}_3$ 及电源发出的复功率 $\tilde{S}$。`,
    answer: R`$$\text{(1) }\dot{I}_1 = \dot{I}_2 = 20\angle -36.9^\circ\text{ A}; \quad \text{(2) }\dot{I}_1 = \dot{I}_3 = 12.5\sqrt{2}\angle -45^\circ\text{ A},\ \dot{I}_2 = 0,\ \tilde{S} = (1250 + j1250)\text{ VA}$$`,
    formula: R`S 闭合做 T 型去耦后，右臂 $+j2\ \Omega$ 与电容 $-j2\ \Omega$ 串联谐振短路！`,
    steps: [
      R`电源有效值相量 $\dot{U}_S = 100\angle 0^\circ\text{ V}$。`,
      R`**(1) 开关 S 打开**：$L_1$ 左端为 $*$、$L_2$ 下端为 $*$，电流一入一出（**反串**）：$$Z = 4 + j(6 + 1 - 2\times 2) = 4 + j3 = 5\angle 36.9^\circ\ \Omega \implies \dot{I}_1 = \dot{I}_2 = \frac{100\angle 0^\circ}{5\angle 36.9^\circ} = 20\angle -36.9^\circ\text{ A}$$`,
      R`**(2) 开关 S 闭合（T 型去耦）**：两同名端 $*$ 都在外侧（同侧接公共端），按口诀「横臂减，竖臂正」画等效电路（见上方等效图）：<ul><li>左臂：$j(6 - 2) = j4\ \Omega$</li><li>中间竖臂（$L_2$ 支路）：$j(1 - 2) = -j1\ \Omega$</li><li>右臂：$+j2\ \Omega$ 串联电容 $-j2\ \Omega$</li></ul>`,
      R`右侧总阻抗 $+j2 - j2 = 0\ \Omega$（**串联谐振短路**），把中间竖臂完全短接，故 $\dot{I}_2 = 0$，电流全部经左臂和右臂形成单回路：$$Z_{\text{in}} = 4 + j4 = 4\sqrt{2}\angle 45^\circ\ \Omega \implies \dot{I}_1 = \dot{I}_3 = \frac{100\angle 0^\circ}{4\sqrt{2}\angle 45^\circ} = \frac{25}{\sqrt{2}}\angle -45^\circ = 12.5\sqrt{2}\angle -45^\circ\text{ A}$$`,
      R`**求电源发出的复功率**：$$\tilde{S} = \dot{U}_S \dot{I}_1^* = (100\angle 0^\circ)(12.5\sqrt{2}\angle +45^\circ) = 1250\sqrt{2}\angle 45^\circ = (1250 + j1250)\text{ VA}$$`
    ],
    tip: R`原手写答案把 $12.5\sqrt{2}$ 漏点小数点写成 $125\sqrt{2}$，但复功率算的是正确的 $(1250 + j1250)\text{ VA}$！`
  },

  // ==================== 第 11 章：频率响应与 RLC 谐振 (5 题) ====================
  {
    id: 'mockA-f1', paper: 'mockA', paperLabel: '模拟卷A · 填空1', chapter: 'ch11',
    point: 'RLC串联谐振基本关系',
    stem: R`RLC 串联谐振电路，接在 $U = 20\text{ V}$ 电压源上，电流 $I = 1\text{ A}$，电容电压 $U_C = 100\text{ V}$，求电阻 $R$ 和感抗 $\omega L$。`,
    answer: R`$$R = 20\ \Omega, \quad \omega L = 100\ \Omega$$`,
    formula: R`串联谐振：$Z = R = \dfrac{U}{I}, \quad \omega_0 L = \dfrac{1}{\omega_0 C} = \dfrac{U_C}{I}$`,
    steps: [
      R`RLC 串联发生谐振时，感抗与容抗正好相等并抵消（$\omega_0 L - \frac{1}{\omega_0 C} = 0$），总阻抗退化为纯电阻 $Z = R$，故：$$R = \frac{U}{I} = \frac{20}{1} = 20\ \Omega$$`,
      R`谐振时容抗等于感抗，由 $U_C = \frac{1}{\omega_0 C}\cdot I = \omega_0 L \cdot I$ 可直接求出感抗：$$\omega L = \frac{U_C}{I} = \frac{100}{1} = 100\ \Omega$$`
    ],
    tip: R`顺便可知该电路的品质因数 $Q = \frac{U_C}{U} = \frac{100}{20} = 5$。`
  },
  {
    id: 'sample-f1', paper: 'sample', paperLabel: '样卷 · 填空1', chapter: 'ch11',
    point: 'RLC串联谐振全套参数',
    stem: R`RLC 串联谐振电路，$R = 50\ \Omega$，$L = 10\text{ H}$，$C = 0.001\text{ F}$，接在有效值 $U = 100\text{ V}$ 的正弦交流电压源上，求谐振频率 $\omega_0$、谐振电流 $I$、电感电压 $U_L$ 及品质因数 $Q$。`,
    answer: R`$$\omega_0 = 10\text{ rad/s}, \quad I = 2\text{ A}, \quad U_L = 200\text{ V}, \quad Q = 2$$`,
    formula: R`$\omega_0 = \dfrac{1}{\sqrt{LC}},\quad I = \dfrac{U}{R},\quad Q = \dfrac{\omega_0 L}{R},\quad U_L = QU$`,
    steps: [
      R`由谐振条件 $\omega_0 L = \frac{1}{\omega_0 C}$ 求谐振角频率：$$\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{10 \times 0.001}} = \frac{1}{\sqrt{0.01}} = 10\text{ rad/s}$$`,
      R`谐振时总阻抗最小且等于 $R = 50\ \Omega$，谐振电流：$$I = \frac{U}{R} = \frac{100}{50} = 2\text{ A}$$`,
      R`品质因数 $Q$ 与电感电压 $U_L$：$$Q = \frac{\omega_0 L}{R} = \frac{10 \times 10}{50} = 2, \quad U_L = Q U = 2 \times 100 = 200\text{ V}$$`
    ],
    tip: R`验证：$U_L = \omega_0 L \cdot I = (10\times 10)\times 2 = 200\text{ V}$，两种算法一致！`
  },
  {
    id: 'sample-f5', paper: 'sample', paperLabel: '样卷 · 填空5', chapter: 'ch11',
    point: 'LC混联短路/开路频率', fig: 'figs/sample-f5.png',
    stem: R`正弦交流电路如图 1-1 所示（$L_1$ 与 $L_2 \parallel C$ 串联），问当角频率 $\omega$ 为多少时 $ab$ 支路短路？当 $\omega$ 为多少时 $ab$ 支路开路？`,
    answer: R`$$\text{短路：}\omega = \sqrt{\frac{L_1 + L_2}{L_1 L_2 C}}, \qquad \text{开路：}\omega = \frac{1}{\sqrt{L_2 C}}$$`,
    formula: R`$Z_{ab}(j\omega) = j\omega \dfrac{L_1 + L_2 - \omega^2 L_1 L_2 C}{1 - \omega^2 L_2 C}$`,
    steps: [
      R`**第 1 步（求下方 $L_2 \parallel C$ 的等效阻抗）**：$$Z_p = \frac{j\omega L_2 \cdot \dfrac{1}{j\omega C}}{j\omega L_2 + \dfrac{1}{j\omega C}} = \frac{\dfrac{L_2}{C}}{\dfrac{1 - \omega^2 L_2 C}{j\omega C}} = \frac{j\omega L_2}{1 - \omega^2 L_2 C}$$`,
      R`**第 2 步（加上上方串联的 $j\omega L_1$ 并通分）**：$$Z_{ab}(j\omega) = j\omega L_1 + \frac{j\omega L_2}{1 - \omega^2 L_2 C} = j\omega \frac{L_1(1 - \omega^2 L_2 C) + L_2}{1 - \omega^2 L_2 C} = j\omega \frac{L_1 + L_2 - \omega^2 L_1 L_2 C}{1 - \omega^2 L_2 C}$$`,
      R`**第 3 步（求开路频率，令 $Z_{ab} = \infty \iff$ 分母为 0）**：此时下方 $L_2$ 与 $C$ 发生并联谐振，相当于开路：$$1 - \omega^2 L_2 C = 0 \implies \omega = \frac{1}{\sqrt{L_2 C}}$$`,
      R`**第 4 步（求短路频率，令 $Z_{ab} = 0 \iff$ 分子为 0）**：此时 $L_1$ 与下方容性等效支路发生串联谐振：$$L_1 + L_2 - \omega^2 L_1 L_2 C = 0 \implies \omega = \sqrt{\frac{L_1 + L_2}{L_1 L_2 C}}$$`
    ],
    tip: R`超级高频题！记住结论：分母 $= 0$ 是开路（并联谐振），分子 $= 0$ 是短路（串联谐振）。`
  },
  {
    id: 'paperA-1', paper: 'paperA', paperLabel: '试卷A · 第1题（10分）', chapter: 'ch11',
    point: 'RLC串联谐振全套参数',
    stem: R`RLC 串联谐振电路，$R = 10\ \Omega$，$L = 10\text{ H}$，$C = 0.001\text{ F}$，接在 $U = 10\text{ V}$ 正弦交流电源上，求谐振频率 $\omega_0$、电流 $I$、品质因数 $Q$、电感电压 $U_L$ 及电容电压 $U_C$。`,
    answer: R`$$\omega_0 = 10\text{ rad/s}, \quad I = 1\text{ A}, \quad Q = 10, \quad U_L = U_C = 100\text{ V}$$`,
    formula: R`$\omega_0 = \dfrac{1}{\sqrt{LC}},\quad Q = \dfrac{\omega_0 L}{R},\quad U_L = U_C = QU$`,
    steps: [
      R`谐振角频率与电流：$$\omega_0 = \frac{1}{\sqrt{10 \times 0.001}} = 10\text{ rad/s}, \quad I = \frac{U}{R} = \frac{10}{10} = 1\text{ A}$$`,
      R`品质因数与过电压：$$Q = \frac{\omega_0 L}{R} = \frac{10 \times 10}{10} = 10, \quad U_L = U_C = Q U = 10 \times 10 = 100\text{ V}$$`
    ],
    tip: R`串联谐振又称**电压谐振**：10 V 电源在电感和电容上各自产生 100 V 高压！`
  },
  {
    id: 'paperB-1', paper: 'paperB', paperLabel: '试卷B · 第1题（10分）', chapter: 'ch11',
    point: 'RLC并联谐振全套参数',
    stem: R`RLC 并联谐振电路，$R = 100\ \Omega$，$L = 10\text{ H}$，$C = 0.001\text{ F}$，接在 $I = 2\text{ A}$ 正弦交流电流源上，求谐振频率 $\omega_0$、电阻上电压 $U$、品质因数 $Q$、电感电流 $I_L$ 及电容电流 $I_C$。`,
    answer: R`$$\omega_0 = 10\text{ rad/s}, \quad U = 200\text{ V}, \quad Q = 1, \quad I_L = I_C = 2\text{ A}$$`,
    formula: R`并联谐振：$\omega_0 = \dfrac{1}{\sqrt{LC}},\quad U = IR,\quad Q = \dfrac{R}{\omega_0 L},\quad I_L = I_C = QI$`,
    steps: [
      R`由并联谐振条件 $\omega_0 C = \frac{1}{\omega_0 L}$ 得谐振频率：$$\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{10 \times 0.001}} = 10\text{ rad/s}$$`,
      R`谐振时 $L, C$ 并联支路总导纳为 $0$（相当于开路），电流源的 $2\text{ A}$ 全部流过电阻 $R$，故端电压：$$U = I R = 2 \times 100 = 200\text{ V}$$`,
      R`**注意并联品质因数 $Q$ 公式与串联互为倒数**：$$Q = \frac{R}{\omega_0 L} = \frac{100}{10 \times 10} = 1$$`,
      R`电感电流与电容电流（大小相等、相位差 $180^\circ$）：$$I_L = I_C = Q I = 1 \times 2 = 2\text{ A}\quad \left(\text{验算：}I_L = \frac{U}{\omega_0 L} = \frac{200}{100} = 2\text{ A}\right)$$`
    ],
    tip: R`并联谐振又称**电流谐振**！千万别把并联 $Q = \frac{R}{\omega_0 L}$ 记成串联的 $\frac{\omega_0 L}{R}$！`
  },

  // ==================== 第 12 章：三相电路 (8 题) ====================
  {
    id: 'mockA-f4', paper: 'mockA', paperLabel: '模拟卷A · 填空4', chapter: 'ch12',
    point: 'Y→Δ 功率 3 倍关系',
    stem: R`对称三相负载 $\text{Y}$ 形联接时吸收功率为 $30\text{ kW}$，若改为 $\Delta$ 形联接接到同一电源上，则负载吸收功率为多少？`,
    answer: R`$$P_\Delta = 90\text{ kW}$$`,
    formula: R`同一电源、同一对称负载：$P_\Delta = 3 P_{\text{Y}}$`,
    steps: [
      R`设电源线电压为 $U_l$，每相负载电阻部分等价导纳为 $G$。<ul><li>$\text{Y}$ 接时：每相负载承受相电压 $U_{p\text{Y}} = \dfrac{U_l}{\sqrt{3}}$，总功率 $P_{\text{Y}} = 3 \left(\dfrac{U_l}{\sqrt{3}}\right)^2 G = U_l^2 G$。</li><li>$\Delta$ 接时：每相负载直接承受线电压 $U_{p\Delta} = U_l$，总功率 $P_\Delta = 3 U_l^2 G = 3 P_{\text{Y}}$。</li></ul>`,
      R`代入计算：$P_\Delta = 3 \times 30 = 90\text{ kW}$。`
    ],
    tip: R`死记口诀：Y 改 Δ 变大 3 倍，Δ 改 Y 缩小为 1/3！`
  },
  {
    id: 'sample-f2', paper: 'sample', paperLabel: '样卷 · 填空2', chapter: 'ch12',
    point: 'Δ→Y 功率 1/3 关系',
    stem: R`对称三相负载 $\Delta$ 形联接时吸收功率为 $30\text{ kW}$，若改为 $\text{Y}$ 形联接接到同一电源上，则吸收功率为多少？`,
    answer: R`$$P_{\text{Y}} = 10\text{ kW}$$`,
    formula: R`$P_{\text{Y}} = \dfrac{1}{3} P_\Delta$`,
    steps: [
      R`由 $P_\Delta = 3 P_{\text{Y}}$ 直接反推：$$P_{\text{Y}} = \frac{1}{3} P_\Delta = \frac{30}{3} = 10\text{ kW}$$`
    ],
    tip: R`审题一定看清是 Y→Δ 还是 Δ→Y！`
  },
  {
    id: 'test1-f3', paper: 'test1', paperLabel: '测试题 · 填空3', chapter: 'ch12',
    point: '对称Δ接电流关系',
    stem: R`对称三相电源线电压为 $380\text{ V}$，作用于 $\Delta$ 联接的对称三相负载，已知每相负载阻抗模为 $190\ \Omega$，求线电流有效值 $I_l$。`,
    answer: R`$$I_l = 2\sqrt{3}\text{ A} \approx 3.46\text{ A}$$`,
    formula: R`$\Delta$ 接：$U_p = U_l,\quad I_p = \dfrac{U_p}{|Z|},\quad I_l = \sqrt{3} I_p$`,
    steps: [
      R`$\Delta$ 联接时，每相负载直接跨接在两根火线之间，故负载相电压等于线电压：$U_p = U_l = 380\text{ V}$。`,
      R`求每相负载的相电流有效值：$$I_p = \frac{U_p}{|Z|} = \frac{380}{190} = 2\text{ A}$$`,
      R`对称 $\Delta$ 接的线电流有效值是相电流的 $\sqrt{3}$ 倍：$$I_l = \sqrt{3} I_p = 2\sqrt{3}\text{ A} \approx 3.46\text{ A}$$`
    ],
    tip: R`记住对称三相的对称美：Y 接电压差 $\sqrt{3}$ 倍（电流相等）；Δ 接电流差 $\sqrt{3}$ 倍（电压相等）！`
  },
  {
    id: 'mockA-c1', paper: 'mockA', paperLabel: '模拟卷A · 计算1（12分）', chapter: 'ch12',
    point: '对称三相 Δ→Y 一相计算法', fig: 'figs/mockA-c1.png',
    stem: R`图 2-1 所示对称三相电路中，$Z = (33 + j45)\ \Omega$，$Z_l = (1 + j1)\ \Omega$，电源线电压 $U_l = 380\text{ V}$，求负载相电流、线电流的有效值及电源发出的三相复功率。`,
    answer: R`$$I_l = 11\text{ A}, \quad I_{\text{相}} = 6.35\text{ A}, \quad \tilde{S} = (4356 + j5808)\text{ VA}$$`,
    formula: R`$Z_{\text{Y}} = \dfrac{Z_\Delta}{3},\quad Z' = Z_l + Z_{\text{Y}},\quad \tilde{S} = 3 I_l^2 Z'$`,
    steps: [
      R`**第 1 步（将 $\Delta$ 负载等效变换为 $\text{Y}$ 负载）**：因为存在端线阻抗 $Z_l$，无法直接把 380 V 加在 $\Delta$ 负载上。将对称 $\Delta$ 阻抗除以 3 化成等效 $\text{Y}$ 阻抗：$$Z_{\text{Y}} = \frac{Z}{3} = \frac{33 + j45}{3} = (11 + j15)\ \Omega$$`,
      R`**第 2 步（画 A 相单相等效电路，见上方等效图）**：A 相串联总阻抗：$$Z' = Z_l + Z_{\text{Y}} = (1 + j1) + (11 + j15) = (12 + j16)\ \Omega$$化成极坐标：$|Z'| = \sqrt{12^2 + 16^2} = 20\ \Omega$，$\varphi = \arctan\frac{16}{12} = 53.1^\circ$，即 $Z' = 20\angle 53.1^\circ\ \Omega$。`,
      R`**第 3 步（求线电流有效值）**：对称电源线电压 $U_l = 380\text{ V}$，对应相电压有效值 $U_p = \frac{380}{\sqrt{3}} \approx 220\text{ V}$，设 $\dot{U}_A = 220\angle 0^\circ\text{ V}$：$$\dot{I}_A = \frac{\dot{U}_A}{Z'} = \frac{220\angle 0^\circ}{20\angle 53.1^\circ} = 11\angle -53.1^\circ\text{ A} \implies I_l = 11\text{ A}$$`,
      R`**第 4 步（还原求原 $\Delta$ 负载的相电流）**：等效变换不改变外部线电流 $I_l = 11\text{ A}$，而原负载是 $\Delta$ 接，故其相电流为线电流除以 $\sqrt{3}$：$$I_{\text{相}} = \frac{I_l}{\sqrt{3}} = \frac{11}{\sqrt{3}} \approx 6.35\text{ A}$$`,
      R`**第 5 步（求电源发出的三相复功率）**：单相复功率为 $I_A^2 Z'$，三相总复功率直接乘 3：$$\tilde{S} = 3 I_A^2 Z' = 3 \times 11^2 \times (12 + j16) = 363 \times (12 + j16) = (4356 + j5808)\text{ VA}$$`
    ],
    tip: R`步骤固定死模板：① $\Delta\to\text{Y}$（除以3）→ ② 加 $Z_l$ 得 $Z'$ → ③ $220 / Z'$ 得线电流 → ④ 除以 $\sqrt{3}$ 得 $\Delta$ 相电流 → ⑤ $3 I_l^2 Z'$ 得三相复功率！`
  },
  {
    id: 'test1-c2', paper: 'test1', paperLabel: '测试题 · 计算2（12分）', chapter: 'ch12',
    point: '对称三相 Δ→Y 一相计算法',
    stem: R`已知对称三相电路电源端线电压 $U_l = 380\text{ V}$，三角形负载阻抗 $Z = (4.5 + j14)\ \Omega$，端线阻抗 $Z_1 = (1.5 + j2)\ \Omega$。求线电流和负载的相电流。`,
    answer: R`$$I_l \approx 30.09\text{ A}, \quad I_{\text{相}} \approx 17.37\text{ A}$$`,
    formula: R`$Z' = Z_1 + \dfrac{Z}{3},\quad I_l = \dfrac{220}{|Z'|},\quad I_{\text{相}} = \dfrac{I_l}{\sqrt{3}}$`,
    steps: [
      R`**第 1 步（$\Delta \to \text{Y}$ 等效）**：$$Z_{\text{Y}} = \frac{4.5 + j14}{3} = \left(1.5 + j4.67\right)\ \Omega$$`,
      R`**第 2 步（A 相单相总阻抗，见上方等效图）**：$$Z' = Z_1 + Z_{\text{Y}} = (1.5 + j2) + (1.5 + j4.67) = (3 + j6.67)\ \Omega$$求模：$|Z'| = \sqrt{3^2 + 6.67^2} = \sqrt{9 + 44.44} = \sqrt{53.44} \approx 7.31\ \Omega$。`,
      R`**第 3 步（求线电流与 $\Delta$ 负载相电流）**：$$I_l = \frac{220}{7.31} \approx 30.09\text{ A}, \quad I_{\text{相}} = \frac{I_l}{\sqrt{3}} = \frac{30.09}{1.732} \approx 17.37\text{ A}$$`
    ],
    tip: R`与模拟卷计算 1 完全同模板，只是数字不是整数勾股数，按计算器保留两位小数即可。`
  },
  {
    id: 'paperA-4', paper: 'paperA', paperLabel: '试卷A · 第4题（15分）', chapter: 'ch12',
    point: '对称三相线/相电压电流与功率', fig: 'figs/paperA-4.png',
    stem: R`图示对称三相电路，已知 $U_{AB} = 380\text{ V}$，$Z_l = (1 + j2)\ \Omega$，$\Delta$ 负载 $Z_L = (15 + j18)\ \Omega$。求负载端的线电流、相电流、线电压、相电压及电源发出的有功功率。`,
    answer: R`$$I_l = 22\text{ A}, \quad I_p = 12.70\text{ A}, \quad U_{l(\text{负载})} = U_{p(\text{负载})} = 297.6\text{ V}, \quad P = 8712\text{ W}$$`,
    formula: R`$Z' = Z_l + \dfrac{Z_L}{3} = 6 + j8 = 10\angle 53.1^\circ\ \Omega$`,
    steps: [
      R`**第 1 步（$\Delta \to \text{Y}$ 等效，见上方等效图）**：$$Z_{\text{Y}} = \frac{15 + j18}{3} = (5 + j6)\ \Omega \implies Z' = (1 + j2) + (5 + j6) = 6 + j8 = 10\angle 53.1^\circ\ \Omega$$`,
      R`**第 2 步（求线电流与负载相电流）**：电源相电压 $U_A = 220\text{ V}$：$$I_l = \frac{220}{|Z'|} = \frac{220}{10} = 22\text{ A}, \quad I_p = \frac{I_l}{\sqrt{3}} = \frac{22}{1.732} \approx 12.70\text{ A}$$`,
      R`**第 3 步（求负载端线电压与相电压）**：因为负载是 $\Delta$ 接，负载每相电压就等于负载端线电压！先求 $|Z_L| = \sqrt{15^2 + 18^2} = \sqrt{225 + 324} = \sqrt{549} \approx 23.43\ \Omega$：$$U_{p(\text{负载})} = U_{l(\text{负载})} = I_p |Z_L| = 12.70 \times 23.43 \approx 297.6\text{ V}$$（验算：等效 Y 负载的相电压 $U_{p\text{Y}} = I_l |Z_{\text{Y}}| = 22\times\sqrt{5^2+6^2} = 171.8\text{ V}$，再乘 $\sqrt{3}$ 得 $297.6\text{ V}$！）`,
      R`**第 4 步（求电源发出的总有功功率）**：总有功功率等于端线电阻与负载电阻消耗之和，直接用单相总电阻 $R' = 1 + 5 = 6\ \Omega$：$$P = 3 I_l^2 R' = 3 \times 22^2 \times 6 = 3 \times 484 \times 6 = 8712\text{ W}$$`
    ],
    tip: R`注意区分“电源发出的有功功率”（含端线损耗，用 $R' = 6\ \Omega$）和“负载吸收的有功功率”（只算负载，用 $5\ \Omega$）！`
  },
  {
    id: 'paperB-4', paper: 'paperB', paperLabel: '试卷B · 第4题（15分）', chapter: 'ch12',
    point: '对称三相全套相量与功率', fig: 'figs/paperB-4.png',
    stem: R`图示对称三相电路，已知 $U_{AB} = 380\text{ V}$，$Z_l = (1 + j2)\ \Omega$，$\Delta$ 负载 $Z_L = (9 + j3)\ \Omega$。求负载端的线电流、相电流、线电压、相电压及电源发出的有功功率。`,
    answer: R`$$\dot{I}_A = 44\angle -36.9^\circ\text{ A}, \quad I_p = 25.4\text{ A}, \quad U_{A'B'} = 241\text{ V}, \quad P = 23232\text{ W}$$`,
    formula: R`$Z' = (1+j2) + (3+j1) = 4 + j3 = 5\angle 36.9^\circ\ \Omega$`,
    steps: [
      R`**第 1 步（$\Delta \to \text{Y}$ 等效，见上方等效图）**：$$Z_{\text{Y}} = \frac{9 + j3}{3} = (3 + j1)\ \Omega \implies Z' = (1 + j2) + (3 + j1) = 4 + j3 = 5\angle 36.9^\circ\ \Omega$$`,
      R`**第 2 步（求线电流相量与 $\Delta$ 相电流相量）**：设 $\dot{U}_A = 220\angle 0^\circ\text{ V}$：$$\dot{I}_A = \frac{220\angle 0^\circ}{5\angle 36.9^\circ} = 44\angle -36.9^\circ\text{ A}$$对称 $\Delta$ 接时，相电流 $\dot{I}_{A'B'}$ 大小除以 $\sqrt{3}$、相位**超前线电流 $30^\circ$**：$$\dot{I}_{A'B'} = \frac{44}{\sqrt{3}}\angle (-36.9^\circ + 30^\circ) \approx 25.4\angle -6.9^\circ\text{ A}$$`,
      R`**第 3 步（求负载端线电压/相电压）**：$Z_L = 9 + j3 \approx 9.487\angle 18.4^\circ\ \Omega$：$$\dot{U}_{A'B'} = Z_L \dot{I}_{A'B'} = (9.487\angle 18.4^\circ)(25.4\angle -6.9^\circ) \approx 241\angle 11.5^\circ\text{ V}$$`,
      R`**第 4 步（求电源发出的总有功功率）**：$$P = 3 I_l^2 R' = 3 \times 44^2 \times 4 = 23232\text{ W}$$`
    ],
    tip: R`与试卷 B 手写答案（用 $3\times 44^2\times 1 + 3\times 25.4^2\times 9 \approx 23223\text{ W}$）因 $25.4$ 四舍五入差了 9 W，直接用 $3 I_l^2 R' = 23232\text{ W}$ 最精确！`
  },
  {
    id: 'sample-c2', paper: 'sample', paperLabel: '样卷 · 计算2（12分）', chapter: 'ch12',
    point: '对称电机 + 单相跨接电阻（叠加法）', fig: 'figs/sample-c2.png',
    stem: R`图 2-2 所示三相电路，已知对称电源 $\dot{U}_A = 220\angle 0^\circ\text{ V}$，三相电动机吸收功率 $P_1 = 1.4\text{ kW}$，功率因数 $\cos\varphi = 0.866$（感性），另在 A、C 两线间跨接电阻 $R = 190\ \Omega$。求线电流相量 $\dot{I}_A, \dot{I}_B, \dot{I}_C$ 及电源发出的复功率 $\tilde{S}$。`,
    answer: R`$$\dot{I}_A = 4.45\angle -30^\circ\text{ A},\quad \dot{I}_B = 2.45\angle -150^\circ\text{ A},\quad \dot{I}_C = 3.86\angle 116.7^\circ\text{ A},\quad \tilde{S} = (2160 + j808)\text{ VA}$$`,
    formula: R`$\dot{I}_A = \dot{I}_{A1} + \dot{I}_{AC},\quad \dot{I}_B = \dot{I}_{B1},\quad \dot{I}_C = \dot{I}_{C1} - \dot{I}_{AC}$`,
    steps: [
      R`**解题思路**：电源端没有端线阻抗，意味着电动机和单相电阻 $R$ 并联在同一个理想对称三相电源上，互不干扰！直接**分别算出各自电流，再用节点 KCL 相加**！`,
      R`**第 1 步（求对称电动机的三线电流）**：已知 $\cos\varphi = 0.866 = \frac{\sqrt{3}}{2}$ 且为感性，故电流滞后相电压 $\varphi = 30^\circ$。由 $P_1 = 3 U_p I_m \cos\varphi$：$$I_m = \frac{1400}{3 \times 220 \times 0.866} \approx 2.45\text{ A}$$按正相序写出三相电流：$$\dot{I}_{A1} = 2.45\angle -30^\circ\text{ A}, \quad \dot{I}_{B1} = 2.45\angle -150^\circ\text{ A}, \quad \dot{I}_{C1} = 2.45\angle 90^\circ\text{ A}$$`,
      R`**第 2 步（求跨接电阻 $R$ 的电流 $\dot{I}_{AC}$）**：先算线电压 $\dot{U}_{AC} = \dot{U}_A - \dot{U}_C = 220\angle 0^\circ - 220\angle 120^\circ = 380\angle -30^\circ\text{ V}$（注意 $\dot{U}_{AC}$ 滞后 $\dot{U}_A$ $30^\circ$！）：$$\dot{I}_{AC} = \frac{\dot{U}_{AC}}{R} = \frac{380\angle -30^\circ}{190} = 2.00\angle -30^\circ\text{ A}$$`,
      R`**第 3 步（对 A、B、C 三节点列 KCL）**：<ul><li>A 线（同相直接相加！）：$\dot{I}_A = \dot{I}_{A1} + \dot{I}_{AC} = 2.45\angle -30^\circ + 2.00\angle -30^\circ = 4.45\angle -30^\circ\text{ A}$</li><li>B 线（没接电阻）：$\dot{I}_B = \dot{I}_{B1} = 2.45\angle -150^\circ\text{ A}$</li><li>C 线（电阻电流从 A 流向 C，对 C 节点是减去 $\dot{I}_{AC}$）：$$\dot{I}_C = 2.45\angle 90^\circ - 2.00\angle -30^\circ = j2.45 - (1.732 - j1.00) = -1.732 + j3.45 = 3.86\angle 116.7^\circ\text{ A}$$</li></ul>`,
      R`**第 4 步（求电源发出的总复功率）**：复功率满足守恒，直接把电机与电阻的复功率相加：$$\tilde{S}_{\text{电机}} = 1400 + j1400\tan 30^\circ = (1400 + j808)\text{ VA}, \quad P_R = \frac{U_{AC}^2}{R} = \frac{380^2}{190} = 760\text{ W}$$$$\tilde{S} = (1400 + 760) + j808 = (2160 + j808)\text{ VA}$$`
    ],
    tip: R`画个相量草图确认 $\dot{U}_{AC}$ 角度：$\dot{U}_{AB}$ 超前 $\dot{U}_A$ $30^\circ$，$\dot{U}_{CA}$ 超前 $\dot{U}_C$ $30^\circ$（即 $150^\circ$），反过来 $\dot{U}_{AC} = -\dot{U}_{CA}$ 就是 $-30^\circ$！`
  },

  // ==================== 第 13 章：非正弦周期电流电路 (8 题) ====================
  {
    id: 'mockA-f2', paper: 'mockA', paperLabel: '模拟卷A · 填空2', chapter: 'ch13',
    point: '非正弦平均功率与有效值',
    stem: R`无源一端口网络端口电压 $u = (40 + 30\sqrt{2}\cos 20t)\text{ V}$，关联电流 $i = [2 + 3\cos(10t - 30^\circ) + 2\sqrt{2}\sin(20t + 30^\circ)]\text{ A}$，求平均功率 $P$ 及电压有效值 $U$。`,
    answer: R`$$P = 110\text{ W}, \quad U = 50\text{ V}$$`,
    formula: R`$U = \sqrt{U_0^2 + U_1^2 + \cdots},\quad P = U_0 I_0 + \sum U_k I_k \cos\varphi_k$`,
    steps: [
      R`**第 1 步（求电压有效值 $U$）**：电压含直流 $U_0 = 40\text{ V}$ 和 $\omega = 20$ 的交流分量（有效值 $U_2 = \frac{30\sqrt{2}}{\sqrt{2}} = 30\text{ V}$）：$$U = \sqrt{U_0^2 + U_2^2} = \sqrt{40^2 + 30^2} = 50\text{ V}$$`,
      R`**第 2 步（对齐同频分量的三角函数名与相位）**：<ul><li>直流分量：$U_0 = 40\text{ V},\ I_0 = 2\text{ A}$。</li><li>$\omega = 10$ 分量：电压里为 $0$，故此频率功率为 $0$！</li><li>$\omega = 20$ 分量：电压是 $30\sqrt{2}\cos(20t + 0^\circ)$，电流是 $2\sqrt{2}\sin(20t + 30^\circ)$。利用 $\sin\alpha = \cos(\alpha - 90^\circ)$ 把电流化成 $\cos$：$$2\sqrt{2}\sin(20t + 30^\circ) = 2\sqrt{2}\cos(20t + 30^\circ - 90^\circ) = 2\sqrt{2}\cos(20t - 60^\circ)$$所以有效值 $U_2 = 30\text{ V},\ I_2 = 2\text{ A}$，相位差 $\varphi_2 = 0^\circ - (-60^\circ) = 60^\circ$。</li></ul>`,
      R`**第 3 步（求总平均功率 $P$）**：$$P = U_0 I_0 + U_2 I_2 \cos\varphi_2 = 40\times 2 + 30\times 2\times \cos 60^\circ = 80 + 60\times 0.5 = 110\text{ W}$$`
    ],
    tip: R`这道题集齐了非正弦功率的三大坑：① 混淆幅值与有效值（忘了除 $\sqrt{2}$）；② 错把不同频项相乘；③ 没把 $\sin$ 统一成 $\cos$ 就直接减角度！`
  },
  {
    id: 'sample-f4', paper: 'sample', paperLabel: '样卷 · 填空4', chapter: 'ch13',
    point: '非正弦平均功率与电流有效值',
    stem: R`无源一端口端口电压 $u = (50 + 20\sqrt{2}\cos 10t + 8\sqrt{2}\cos 20t)\text{ V}$，关联电流 $i = [4 + 3\sqrt{2}\sin(20t + 30^\circ)]\text{ A}$，求平均功率 $P$ 与电流有效值 $I$。`,
    answer: R`$$P = 212\text{ W}, \quad I = 5\text{ A}$$`,
    formula: R`$\sin(20t+30^\circ) = \cos(20t-60^\circ) \implies \varphi = 60^\circ$`,
    steps: [
      R`**求电流有效值 $I$**：直流 $I_0 = 4\text{ A}$，$\omega = 20$ 交流有效值 $I_2 = 3\text{ A}$：$$I = \sqrt{4^2 + 3^2} = 5\text{ A}$$`,
      R`**统一函数名并求平均功率**：$3\sqrt{2}\sin(20t + 30^\circ) = 3\sqrt{2}\cos(20t - 60^\circ)$，相位差 $\varphi = 0^\circ - (-60^\circ) = 60^\circ$；电压中的 $10t$ 项在电流中无对应项，功率为 $0$：$$P = 50\times 4 + 8\times 3\times \cos 60^\circ = 200 + 12 = 212\text{ W}$$`
    ],
    tip: R`记得 $\cos 60^\circ = 0.5$！`
  },
  {
    id: 'test1-f4', paper: 'test1', paperLabel: '测试题 · 填空4', chapter: 'ch13',
    point: '不同频电源串联有效值', fig: 'figs/test1-f4.png',
    stem: R`图示电路中，已知 $U_0 = 60\text{ V}$，$u_1(t) = [100\sqrt{2}\cos(\omega t) + 20\sqrt{2}\cos(5\omega t)]\text{ V}$，$u_2(t) = 50\sqrt{2}\cos(3\omega t)\text{ V}$，求电压有效值 $U_{ab}$。`,
    answer: R`$$U_{ab} = \sqrt{16500} \approx 128.45\text{ V}$$`,
    formula: R`不同频叠加有效值：$U = \sqrt{U_0^2 + U_1^2 + U_3^2 + U_5^2}$`,
    steps: [
      R`由图列 KVL：$u_{ab}(t) = -u_1(t) + u_2(t) - U_0$。`,
      R`检查所有频率成分：直流($0$)、基波($\omega$)、3次谐波($3\omega$)、5次谐波($5\omega$) **全部互不相同**！`,
      R`因为不同频率正交，有效值平方等于各频率有效值平方之和（加号减号平方后全是正号）：$$U_{ab} = \sqrt{(-60)^2 + (-100)^2 + 50^2 + (-20)^2} = \sqrt{3600 + 10000 + 2500 + 400} = \sqrt{16500} \approx 128.45\text{ V}$$`
    ],
    tip: R`如果题目中有两个源包含**相同频率**（比如都有 $\omega$），那就必须先按极性做相量加减，再求平方和！本题全不同频，直接平方相加即可。`
  },
  {
    id: 'mockA-c3', paper: 'mockA', paperLabel: '模拟卷A · 计算3（12分）', chapter: 'ch13',
    point: '非正弦叠加 + LC串联谐振', fig: 'figs/mockA-c3.png',
    stem: R`图 2-3 所示稳态电路中，$i_s(t) = (2 + \sqrt{2}\sin 20t)\text{ A}$，$R_1 = 5\ \Omega$，$R_2 = 10\ \Omega$，$L_1 = 1\text{ H}$，$L_2 = 0.5\text{ H}$，$C = 0.0025\text{ F}$，求电压 $u(t)$ 及电源发出的平均功率 $P$。`,
    answer: R`$$u(t) = 30 + 20\sin(20t + 45^\circ)\text{ V}, \quad P = 70\text{ W}$$`,
    formula: R`按频率叠加：直流（$L$ 短 $C$ 开）+ $\omega=20$（$L_1 C$ 串联谐振短路 $R_1$！）`,
    steps: [
      R`**第 1 步（直流分量 $I_0 = 2\text{ A}$ 单独作用）**：直流稳态下，所有电感（$L_1, L_2$）相当于**短路**，电容 $C$ 相当于**开路**。于是右侧 $L_1 C$ 支路断开，电流 $2\text{ A}$ 依次流过 $R_2 = 10\ \Omega$ 和 $R_1 = 5\ \Omega$：$$U_0 = I_0 (R_1 + R_2) = 2 \times (5 + 10) = 30\text{ V}$$`,
      R`**第 2 步（交流分量 $i_1(t) = \sqrt{2}\sin 20t\text{ A}$ 单独作用）**：$\omega = 20\text{ rad/s}$，有效值相量 $\dot{I}_1 = 1\angle 0^\circ\text{ A}$。计算各电抗：$$\omega L_1 = 20\times 1 = 20\ \Omega, \quad \frac{1}{\omega C} = \frac{1}{20\times 0.0025} = 20\ \Omega, \quad \omega L_2 = 20\times 0.5 = 10\ \Omega$$**重大发现**：$L_1$ 与 $C$ 串联电抗 $j20 - j20 = 0\ \Omega$（发生**串联谐振**），相当于一根短路导线把并联的 $R_1 = 5\ \Omega$ 完全短路掉！`,
      R`因此交流等效阻抗只剩 $R_2$ 和 $L_2$ 串联：$$Z_1 = R_2 + j\omega L_2 = 10 + j10 = 10\sqrt{2}\angle 45^\circ\ \Omega$$求交流端电压相量及瞬时值：$$\dot{U}_1 = \dot{I}_1 Z_1 = (1\angle 0^\circ)(10\sqrt{2}\angle 45^\circ) = 10\sqrt{2}\angle 45^\circ\text{ V} \implies u_1(t) = 10\sqrt{2}\cdot\sqrt{2}\sin(20t + 45^\circ) = 20\sin(20t + 45^\circ)\text{ V}$$`,
      R`**第 3 步（叠加得总电压，并算平均功率）**：$$u(t) = U_0 + u_1(t) = 30 + 20\sin(20t + 45^\circ)\text{ V}$$$$P = U_0 I_0 + U_1 I_1 \cos\varphi_1 = 30\times 2 + 10\sqrt{2}\times 1\times \cos 45^\circ = 60 + 10 = 70\text{ W}$$（验算：直流耗在 $R_1+R_2=15\ \Omega$ 上 $2^2\times 15 = 60\text{ W}$；交流耗在 $R_2=10\ \Omega$ 上 $1^2\times 10 = 10\text{ W}$，合计 $70\text{ W}$！）`
    ],
    tip: R`非正弦大题一定要学会用“各电阻消耗功率之和”验算“电源发出功率”，两边对得上就稳拿 12 分！`
  },
  {
    id: 'sample-c3', paper: 'sample', paperLabel: '样卷 · 计算3（12分）', chapter: 'ch13',
    point: '非正弦叠加 + 基波谐振短路', fig: 'figs/sample-c3.png',
    stem: R`图 2-3 所示稳态电路中，$i_s(t) = (2 + 2\cos 10t + 2\sqrt{2}\cos 20t)\text{ A}$，$R = 15\ \Omega$，$L = 1\text{ H}$，$C = 0.01\text{ F}$，求电压 $u(t)$ 及电源发出的有功功率 $P$。`,
    answer: R`$$u(t) = 30 + 30\cos(20t + 45^\circ)\text{ V}, \quad P = 90\text{ W}$$`,
    formula: R`$\omega = 10$ 时 $LC$ 串联谐振短路 $\implies u_1(t) = 0$`,
    steps: [
      R`**① 直流分量 $I_0 = 2\text{ A}$**：电容开路，电流全流经 $R = 15\ \Omega$：$$u_0 = 2 \times 15 = 30\text{ V}$$`,
      R`**② 基波分量 $\omega = 10\text{ rad/s}$**：$\omega L = 10\times 1 = 10\ \Omega$，$\frac{1}{\omega C} = \frac{1}{10\times 0.01} = 10\ \Omega$。右侧 $LC$ 串联总阻抗 $j10 - j10 = 0$（**谐振短路**），把整个端口电压拉为 $0$：$$u_1(t) = 0$$`,
      R`**③ 二次谐波 $\omega = 20\text{ rad/s}$**：有效值相量 $\dot{I}_2 = 2\angle 0^\circ\text{ A}$。右侧 $LC$ 串联阻抗 $j20 - j5 = j15\ \Omega$，与 $R = 15\ \Omega$ 并联：$$Z_2 = \frac{15 \times j15}{15 + j15} = \frac{j225}{15(1 + j)} = \frac{j15(1 - j)}{2} = 7.5 + j7.5 = 7.5\sqrt{2}\angle 45^\circ\ \Omega$$$$\dot{U}_2 = \dot{I}_2 Z_2 = 15\sqrt{2}\angle 45^\circ\text{ V} \implies u_2(t) = 15\sqrt{2}\cdot\sqrt{2}\cos(20t + 45^\circ) = 30\cos(20t + 45^\circ)\text{ V}$$`,
      R`**④ 叠加与有功功率**（所有有功功率均消耗在唯一电阻 $R = 15\ \Omega$ 上）：$$u(t) = 30 + 30\cos(20t + 45^\circ)\text{ V}, \quad P = \frac{U_0^2 + U_1^2 + U_2^2}{R} = \frac{30^2 + 0 + (15\sqrt{2})^2}{15} = \frac{900 + 450}{15} = 90\text{ W}$$`
    ],
    tip: R`注意 $2\sqrt{2}\cos 20t$ 的有效值是 $2$，不是 $2\sqrt{2}$；最后由 $\dot{U}_2$ 还原瞬时值时别忘了乘回 $\sqrt{2}$！`
  },
  {
    id: 'test1-c3', paper: 'test1', paperLabel: '测试题 · 计算3（12分）', chapter: 'ch13',
    point: 'RLC串联非正弦响应',
    stem: R`一个 RLC 串联电路，$R = 11\ \Omega$，$L = 0.015\text{ H}$，$C = 70\ \mu\text{F}$，外加电压 $u(t) = [11 + 141.4\cos(1000t) - 35.4\sin(2000t)]\text{ V}$，求电流 $i(t)$ 及电路消耗的功率 $P$。`,
    answer: R`$$i(t) \approx 12.83\cos(1000t - 3.7^\circ) - 1.40\sin(2000t - 64.3^\circ)\text{ A}, \quad P \approx 915\text{ W}$$`,
    formula: R`串联电容阻断直流 $I_0 = 0$；$P = R(I_0^2 + I_1^2 + I_2^2)$`,
    steps: [
      R`**① 直流分量 $11\text{ V}$**：串联电路含电容 $C$，对直流相当于开路，故 $i_0 = 0$。`,
      R`**② $\omega_1 = 1000\text{ rad/s}$（幅值 $141.4\text{ V}$，有效值 $100\text{ V}$）**：$$\omega_1 L = 1000\times 0.015 = 15\ \Omega, \quad \frac{1}{\omega_1 C} = \frac{1}{1000\times 70\times 10^{-6}} \approx 14.29\ \Omega$$$$Z_1 = 11 + j(15 - 14.29) = 11 + j0.71 \approx 11.02\angle 3.7^\circ\ \Omega$$故电流幅值 $I_{1m} = \frac{141.4}{11.02} \approx 12.83\text{ A}$（有效值 $I_1 \approx 9.07\text{ A}$），瞬时值 $i_1(t) = 12.83\cos(1000t - 3.7^\circ)\text{ A}$。`,
      R`**③ $\omega_2 = 2000\text{ rad/s}$（幅值 $35.4\text{ V}$，有效值 $25\text{ V}$）**：$$\omega_2 L = 30\ \Omega, \quad \frac{1}{\omega_2 C} \approx 7.14\ \Omega \implies Z_2 = 11 + j22.86 \approx 25.37\angle 64.3^\circ\ \Omega$$故电流幅值 $I_{2m} = \frac{35.4}{25.37} \approx 1.40\text{ A}$（有效值 $I_2 \approx 0.99\text{ A}$），瞬时值 $i_2(t) = -1.40\sin(2000t - 64.3^\circ)\text{ A}$。`,
      R`**④ 电路消耗的有功功率**：$$P = R(I_0^2 + I_1^2 + I_2^2) = 11 \times (0 + 9.07^2 + 0.99^2) \approx 915\text{ W}$$`
    ],
    tip: R`RLC 串联电路求完各次谐波电流后，直接用 $P = R(I_0^2 + I_1^2 + I_2^2)$ 算总功率，完全不用管 $\sin/\cos$ 转换！`
  },
  {
    id: 'paperA-5', paper: 'paperA', paperLabel: '试卷A · 第5题（15分）', chapter: 'ch13',
    point: '非正弦直流短路 + 谐振短路', fig: 'figs/paperA-5.png',
    stem: R`图示电路中，$u_S = [60 + 48\cos(10t) + 24\cos(20t)]\text{ V}$，求电流 $i(t)$ 及电路消耗的有功功率 $P$。`,
    answer: R`$$i(t) = 10 + 8\cos(10t) + 2\sqrt{2}\cos(20t - 45^\circ)\text{ A}, \quad P = 816\text{ W}$$`,
    formula: R`直流 $0.5\text{ H}$ 短路；$\omega=10$ 时 $1\text{ H}$ 与 $0.01\text{ F}$ 串联谐振短路`,
    steps: [
      R`**① 直流分量 $U_0 = 60\text{ V}$**：并联的 $0.5\text{ H}$ 电感对直流短路，右侧整体等效为 $0\ \Omega$，总电阻只剩 $6\ \Omega$：$$I_0 = \frac{60}{6} = 10\text{ A}$$`,
      R`**② 基波 $\omega = 10\text{ rad/s}$（幅值 $48\text{ V}$）**：最右侧 $1\text{ H}$ 与 $0.01\text{ F}$ 串联电抗 $j10 - j10 = 0\ \Omega$（**串联谐振短路**），再次把右侧整体短接，总阻抗仍只剩 $6\ \Omega$：$$i_1(t) = \frac{48}{6}\cos(10t) = 8\cos(10t)\text{ A} \quad \left(\text{有效值 } I_1 = \frac{8}{\sqrt{2}} = 4\sqrt{2}\text{ A}\right)$$`,
      R`**③ 二次谐波 $\omega = 20\text{ rad/s}$（幅值 $24\text{ V}$）**：中间电感 $j20\times 0.5 = j10\ \Omega$；右支路 $j20 - j\frac{1}{20\times 0.01} = j20 - j5 = j15\ \Omega$；并联等效阻抗：$$Z_p = j10 \parallel j15 = \frac{(j10)(j15)}{j25} = j6\ \Omega \implies Z_2 = 6 + j6 = 6\sqrt{2}\angle 45^\circ\ \Omega$$$$I_{2m} = \frac{24}{6\sqrt{2}} = 2\sqrt{2}\text{ A} \implies i_2(t) = 2\sqrt{2}\cos(20t - 45^\circ)\text{ A}\quad (\text{有效值 } I_2 = 2\text{ A})$$`,
      R`**④ 叠加与总有功功率**（全电路仅有唯一电阻 $R = 6\ \Omega$）：$$i(t) = 10 + 8\cos(10t) + 2\sqrt{2}\cos(20t - 45^\circ)\text{ A}$$$$P = 6 \times \left(I_0^2 + I_1^2 + I_2^2\right) = 6 \times \left[10^2 + (4\sqrt{2})^2 + 2^2\right] = 6 \times (100 + 32 + 4) = 816\text{ W}$$`
    ],
    tip: R`特别注意题干给的 $48\cos(10t)$ 和 $24\cos(20t)$ 前面**没有 $\sqrt{2}$**，所以算有效值功率时必须把 $8$ 和 $2\sqrt{2}$ 除以 $\sqrt{2}$！`
  },
  {
    id: 'paperB-5', paper: 'paperB', paperLabel: '试卷B · 第5题（15分）', chapter: 'ch13',
    point: '非正弦直流短路 + 谐振短路', fig: 'figs/paperB-5.png',
    stem: R`图示电路中，$u_S = [30 + 24\cos(10t) + 12\cos(20t)]\text{ V}$，求电流 $i(t)$ 及电路消耗的有功功率 $P$。`,
    answer: R`$$i(t) = 5 + 4\cos(10t) + \sqrt{2}\cos(20t - 45^\circ)\text{ A}, \quad P = 204\text{ W}$$`,
    formula: R`电源为试卷 A 的 $\dfrac{1}{2} \implies$ 电流为 $\dfrac{1}{2}$，功率为 $\dfrac{1}{4}$`,
    steps: [
      R`**① 直流 $30\text{ V}$**：$0.5\text{ H}$ 短路 $\implies I_0 = 30 / 6 = 5\text{ A}$。`,
      R`**② $\omega = 10\text{ rad/s}$**：$1\text{ H}$ 与 $0.01\text{ F}$ 串联谐振短路 $\implies i_1(t) = \frac{24}{6}\cos(10t) = 4\cos(10t)\text{ A}$（有效值 $2\sqrt{2}\text{ A}$）。`,
      R`**③ $\omega = 20\text{ rad/s}$**：$Z_2 = 6 + (j10 \parallel j15) = 6 + j6 = 6\sqrt{2}\angle 45^\circ\ \Omega \implies i_2(t) = \frac{12}{6\sqrt{2}}\cos(20t - 45^\circ) = \sqrt{2}\cos(20t - 45^\circ)\text{ A}$（有效值 $1\text{ A}$）。`,
      R`**④ 有功功率**：$$P = 6 \times \left[5^2 + (2\sqrt{2})^2 + 1^2\right] = 6 \times (25 + 8 + 1) = 204\text{ W}$$`
    ],
    tip: R`与试卷 B 手写标准答案完全一致！`
  },

  // ==================== 第 14 章：复频域分析与网络函数 H(s) (9 题) ====================
  {
    id: 'mockA-f3', paper: 'mockA', paperLabel: '模拟卷A · 填空3', chapter: 'ch14',
    point: '由冲激响应求 H(s) 与极点',
    stem: R`已知某线性电路的单位冲激响应为 $h(t) = 4e^{-3t} + 2e^{-2t}\ (t \ge 0)$，求对应的网络函数 $H(s)$ 及极点。`,
    answer: R`$$H(s) = \frac{6s + 14}{s^2 + 5s + 6}, \quad \text{极点：}-2,\ -3$$`,
    formula: R`$H(s) = \mathcal{L}[h(t)], \quad \mathcal{L}[e^{-at}] = \dfrac{1}{s + a}$`,
    steps: [
      R`由网络函数基本性质：网络函数 $H(s)$ 就是单位冲激响应 $h(t)$ 的拉普拉斯变换。查表 $\mathcal{L}[e^{-at}] = \frac{1}{s+a}$：$$H(s) = \frac{4}{s + 3} + \frac{2}{s + 2}$$`,
      R`通分整理为标准有理分式：$$H(s) = \frac{4(s + 2) + 2(s + 3)}{(s + 3)(s + 2)} = \frac{4s + 8 + 2s + 6}{s^2 + 5s + 6} = \frac{6s + 14}{s^2 + 5s + 6}$$`,
      R`令分母 $(s + 2)(s + 3) = 0$，得极点 $p_1 = -2,\ p_2 = -3$（均位于左半平面，电路稳定）。`
    ],
    tip: R`注意极点符号：$s + 2 = 0$ 的根是 $-2$ 不是 $+2$！`
  },
  {
    id: 'sample-f3', paper: 'sample', paperLabel: '样卷 · 填空3', chapter: 'ch14',
    point: '由冲激响应求 H(s) 与极点',
    stem: R`已知某线性电路的单位冲激响应为 $h(t) = 4e^{-2t} - 2e^{-3t}\ (t \ge 0)$，求对应的网络函数 $H(s)$ 及极点。`,
    answer: R`$$H(s) = \frac{2s + 8}{s^2 + 5s + 6}, \quad \text{极点：}-2,\ -3$$`,
    formula: R`$H(s) = \dfrac{4}{s+2} - \dfrac{2}{s+3}$`,
    steps: [
      R`拉氏变换并通分（注意减号）：$$H(s) = \frac{4}{s + 2} - \frac{2}{s + 3} = \frac{4(s + 3) - 2(s + 2)}{(s + 2)(s + 3)} = \frac{4s + 12 - 2s - 4}{s^2 + 5s + 6} = \frac{2s + 8}{s^2 + 5s + 6}$$`,
      R`令分母为 $0$，得极点 $p_1 = -2,\ p_2 = -3$。`
    ],
    tip: R`分子展开 $4(s+3) - 2(s+2)$ 时千万别把 $-2\times 2 = -4$ 算成 $+4$！`
  },
  {
    id: 'test1-f5', paper: 'test1', paperLabel: '测试题 · 填空5', chapter: 'ch14',
    point: '由冲激响应求零点与极点',
    stem: R`已知某线性电路的单位冲激响应为 $h(t) = 2e^{-t} + 3e^{-2t}\ (t \ge 0)$，求相应的网络函数 $H(s)$ 及零、极点。`,
    answer: R`$$H(s) = \frac{5s + 7}{s^2 + 3s + 2}, \quad \text{零点：}-\frac{7}{5}, \quad \text{极点：}-1,\ -2$$`,
    formula: R`零点：分子 $N(s) = 0$；极点：分母 $D(s) = 0$`,
    steps: [
      R`拉氏变换并通分：$$H(s) = \frac{2}{s + 1} + \frac{3}{s + 2} = \frac{2(s + 2) + 3(s + 1)}{(s + 1)(s + 2)} = \frac{5s + 7}{s^2 + 3s + 2}$$`,
      R`令分子 $5s + 7 = 0 \implies$ 零点 $z = -\dfrac{7}{5}$；令分母 $(s+1)(s+2) = 0 \implies$ 极点 $p_1 = -1,\ p_2 = -2$。`
    ],
    tip: R`一定要先通分成**单个最简有理分式**，才能令分子等于 0 求零点！`
  },
  {
    id: 'mockA-c5', paper: 'mockA', paperLabel: '模拟卷A · 计算5（12分）', chapter: 'ch14',
    point: '运算法求冲激电压 δ(t)', fig: 'figs/mockA-c5.png',
    stem: R`图 2-5 所示电路中，$u_s = 2\text{ V}$，$L_1 = L_2 = 1\text{ H}$，$R_1 = R_2 = 1\ \Omega$。开关 S 原闭合且电路稳态，$t = 0$ 时 S 打开，试用运算法求 $t \ge 0$ 时的 $i_1(t)$、$u_{L_1}(t)$、$u_{L_2}(t)$。`,
    answer: R`$$i_1(t) = \varepsilon(t)\text{ A}, \quad u_{L_1}(t) = -\delta(t)\text{ V}, \quad u_{L_2}(t) = \delta(t)\text{ V}$$`,
    formula: R`$U_{L_1}(s) = sL_1 I_1(s) - L_1 i_1(0_-), \quad \mathcal{L}^{-1}[1] = \delta(t)$`,
    steps: [
      R`**第 1 步（求 $t = 0_-$ 初始值）**：开关 S 原闭合，把右侧 $R_2, L_2$ 支路完全短路，所以 $i_{L_2}(0_-) = 0\text{ A}$；同时直流稳态下 $L_1$ 相当于短路，左侧仅剩 $u_s = 2\text{ V}$ 与 $R_1 = 1\ \Omega$：$$i_1(0_-) = \frac{u_s}{R_1} = \frac{2}{1} = 2\text{ A}$$`,
      R`**第 2 步（画 $t \ge 0$ 的 $s$ 域运算电路，见上方等效图）**：<ul><li>直流电源 $u_s = 2\text{ V} \to \dfrac{2}{s}$</li><li>电感 $L_1 = 1\text{ H}$：换为 $sL_1 = s$ 串联附加电压源 $L_1 i_1(0_-) = 2$（极性顺着原电流方向，即左 $-$ 右 $+$，列 KVL 时与电源同向相加！）</li><li>电感 $L_2 = 1\text{ H}$：初始电流为 $0$，仅换为 $sL_2 = s$</li></ul>`,
      R`**第 3 步（求 $I_1(s)$ 并反变换）**：单回路总阻抗 $Z(s) = R_1 + R_2 + sL_1 + sL_2 = 2s + 2$：$$I_1(s) = \frac{\dfrac{2}{s} + 2}{2s + 2} = \frac{\dfrac{2(s + 1)}{s}}{2(s + 1)} = \frac{1}{s}$$分子分母恰好约掉 $2(s+1)$！反变换得：$$i_1(t) = \mathcal{L}^{-1}\!\left[\frac{1}{s}\right] = \varepsilon(t)\text{ A}\quad (t \ge 0)$$（物理洞察：$t=0$ 瞬间，两电感强行串联且初值不等，磁链守恒迫使电流从 $2\text{ A}$ 瞬间跃变到了 $1\text{ A}$！）`,
      R`**第 4 步（求两电感端电压）**：**切记电感电压要包含附加电源！**$$U_{L_1}(s) = sL_1 I_1(s) - L_1 i_1(0_-) = s\cdot\frac{1}{s} - 2 = 1 - 2 = -1 \implies u_{L_1}(t) = -\delta(t)\text{ V}$$$$U_{L_2}(s) = sL_2 I_1(s) - L_2 i_{L_2}(0_-) = s\cdot\frac{1}{s} - 0 = 1 \implies u_{L_2}(t) = \delta(t)\text{ V}$$`
    ],
    tip: R`超级经典压轴题！求 $U_{L_1}(s)$ 时最容易忘记减去初值源 $L_1 i_1(0_-)$，只要看着上面的 $s$ 域运算电路图把 $sL_1$ 和附加源一起框起来算端电压，就绝对不会漏！`
  },
  {
    id: 'test1-c6', paper: 'test1', paperLabel: '测试题 · 计算6（12分）', chapter: 'ch14',
    point: '由零输入与全响应反推 H(s)', fig: 'figs/test1-c6.png',
    stem: R`图示无源线性网络 $N$，零输入响应 $u_{zi}(t) = -e^{-10t}\text{ V}$；当输入 $u_S(t) = 12\varepsilon(t)\text{ V}$ 时，全响应为 $u(t) = (6 - 3e^{-10t})\varepsilon(t)\text{ V}$。求网络函数 $H(s) = \dfrac{U(s)}{U_S(s)}$ 及零极点。`,
    answer: R`$$H(s) = \frac{s + 15}{3(s + 10)}, \quad \text{零点：}z = -15, \quad \text{极点：}p = -10$$`,
    formula: R`$u_{zs}(t) = u_{\text{全}}(t) - u_{zi}(t), \quad H(s) = \dfrac{U_{zs}(s)}{U_S(s)}$`,
    steps: [
      R`**第 1 步（分离出零状态响应）**：网络函数 $H(s)$ **必须**在电路初始储能为零（零状态）时定义！由线性电路叠加性「全响应 = 零输入响应 + 零状态响应」：$$u_{zs}(t) = u(t) - u_{zi}(t) = (6 - 3e^{-10t}) - (-e^{-10t}) = (6 - 2e^{-10t})\varepsilon(t)\text{ V}$$`,
      R`**第 2 步（分别取拉普拉斯变换）**：$$U_{zs}(s) = \frac{6}{s} - \frac{2}{s + 10} = \frac{6(s + 10) - 2s}{s(s + 10)} = \frac{4s + 60}{s(s + 10)}, \qquad U_S(s) = \mathcal{L}[12\varepsilon(t)] = \frac{12}{s}$$`,
      R`**第 3 步（相除得 $H(s)$ 并求零极点）**：$$H(s) = \frac{U_{zs}(s)}{U_S(s)} = \frac{4s + 60}{s(s + 10)} \cdot \frac{s}{12} = \frac{4(s + 15)}{12(s + 10)} = \frac{s + 15}{3(s + 10)}$$令分子为 $0$ 得零点 $z = -15$；令分母为 $0$ 得极点 $p = -10$。`
    ],
    tip: R`这道题专考概念细节：直接用全响应除以 $U_S(s)$ 会零分，先减 $u_{zi}(t)$ 拿到零状态响应才是正解！`
  },
  {
    id: 'test1-c5', paper: 'test1', paperLabel: '测试题 · 计算5（12分）', chapter: 'ch14',
    point: '电路状态方程（矩阵形式）', fig: 'figs/test1-c5.png',
    stem: R`列出图示电路以状态变量 $\mathbf{x} = [i_{L_1},\ i_{L_2},\ u_C]^T$ 表示的状态方程矩阵形式。`,
    answer: R`$$\frac{\mathrm{d}}{\mathrm{d}t}\begin{bmatrix} i_{L_1} \\ i_{L_2} \\ u_C \end{bmatrix} = \begin{bmatrix} 0 & 0 & -\frac{1}{L_1} \\ 0 & -\frac{R}{L_2} & \frac{1}{L_2} \\ \frac{1}{C} & -\frac{1}{C} & 0 \end{bmatrix}\begin{bmatrix} i_{L_1} \\ i_{L_2} \\ u_C \end{bmatrix} + \begin{bmatrix} \frac{1}{L_1} & 0 \\ 0 & \frac{R}{L_2} \\ 0 & 0 \end{bmatrix}\begin{bmatrix} u_S \\ i_s \end{bmatrix}$$`,
    formula: R`电感列 KVL（$L\frac{\mathrm{d}i}{\mathrm{d}t} = u_L$）；电容列 KCL（$C\frac{\mathrm{d}u}{\mathrm{d}t} = i_C$）`,
    steps: [
      R`**选定状态变量**：独立电感电流 $i_{L_1}, i_{L_2}$ 和独立电容电压 $u_C$（共 3 个储能元件，无纯电感割集/纯电容回路，故为 3 阶）。`,
      R`**第 1 个方程（对 $L_1$ 所在左网孔列 KVL）**：$$L_1 \frac{\mathrm{d}i_{L_1}}{\mathrm{d}t} = u_S - u_C \implies \frac{\mathrm{d}i_{L_1}}{\mathrm{d}t} = -\frac{1}{L_1}u_C + \frac{1}{L_1}u_S$$`,
      R`**第 2 个方程（对 $L_2$ 所在右网孔列 KVL）**：先消去非状态变量 $u_R$：由最右端节点 KCL，向下流过电阻 $R$ 的电流 $i_R = i_{L_2} - i_s$（图中 $i_s$ 向上），故 $u_R = R(i_{L_2} - i_s)$。代入右网孔 KVL：$$L_2 \frac{\mathrm{d}i_{L_2}}{\mathrm{d}t} = u_C - u_R = u_C - R i_{L_2} + R i_s \implies \frac{\mathrm{d}i_{L_2}}{\mathrm{d}t} = -\frac{R}{L_2}i_{L_2} + \frac{1}{L_2}u_C + \frac{R}{L_2}i_s$$`,
      R`**第 3 个方程（对电容 $C$ 上端节点列 KCL）**：$$C \frac{\mathrm{d}u_C}{\mathrm{d}t} = i_{L_1} - i_{L_2} \implies \frac{\mathrm{d}u_C}{\mathrm{d}t} = \frac{1}{C}i_{L_1} - \frac{1}{C}i_{L_2}$$`,
      R`**写成矩阵形式 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u}$**：按 $[i_{L_1},\ i_{L_2},\ u_C]^T$ 和 $[u_S,\ i_s]^T$ 对应填系数即可！`
    ],
    tip: R`检查矩阵维度：3 个状态变量、2 个独立源，所以 $\mathbf{A}$ 必是 $3\times 3$，$\mathbf{B}$ 必是 $3\times 2$！`
  },
  {
    id: 'sample-c4', paper: 'sample', paperLabel: '样卷 · 计算4（12分）', chapter: 'ch14',
    point: '复频域分析法求二阶响应 i(t)', fig: 'figs/sample-c4.png',
    stem: R`图 2-4 所示电路原已达稳态，$t = 0$ 时断开开关 S，用复频域分析法求 $t > 0$ 时的电流 $i(t)$。`,
    answer: R`$$i(t) = \left(12.5e^{-2t} - 2.5e^{-10t}\right)\text{ A}\quad (t > 0)$$`,
    formula: R`左侧诺顿转戴维南：$20\text{ A} \parallel 12\ \Omega \Longleftrightarrow 240\text{ V}$ 串 $12\ \Omega$`,
    steps: [
      R`**第 1 步（先化简左侧电源）**：左侧 $20\text{ A}$ 电流源并联 $12\ \Omega$ 电阻，用电源等效变换化为 $U_S = 20 \times 12 = 240\text{ V}$ 电压源串联 $12\ \Omega$ 电阻（注意此时外部电感电流 $i(t)$ 不受影响！）。`,
      R`**第 2 步（求 $t = 0_-$ 初始值）**：$t = 0_-$ 时 S 闭合，直流稳态下 $L$ 短路、$C$ 开路，电路只剩 $240\text{ V}$ 与两个 $12\ \Omega$ 电阻串联：$$i_L(0_-) = \frac{240}{12 + 12} = 10\text{ A}, \quad u_C(0_-) = i_L(0_-) \times 12 = 120\text{ V}$$`,
      R`**第 3 步（画 $t > 0$ 的 $s$ 域运算电路，见上方等效图）**：S 断开，单回路串联 $12\ \Omega$、$sL = s$（附加源 $+L i_L(0_-) = +10$）与 $\frac{1}{sC} = \frac{1}{0.05s} = \frac{20}{s}$（附加源 $-\frac{u_C(0_-)}{s} = -\frac{120}{s}$）：$$I(s) = \frac{\dfrac{240}{s} + 10 - \dfrac{120}{s}}{12 + s + \dfrac{20}{s}} = \frac{10s + 120}{s^2 + 12s + 20} = \frac{10s + 120}{(s + 2)(s + 10)}$$`,
      R`**第 4 步（留数法/代根法部分分式展开）**：设 $I(s) = \dfrac{A}{s+2} + \dfrac{B}{s+10}$：$$A = \left.\frac{10s + 120}{s + 10}\right|_{s=-2} = \frac{-20 + 120}{8} = 12.5, \quad B = \left.\frac{10s + 120}{s + 2}\right|_{s=-10} = \frac{-100 + 120}{-8} = -2.5$$`,
      R`**第 5 步（拉氏反变换 + 终值/初值双重验算）**：$$i(t) = \left(12.5e^{-2t} - 2.5e^{-10t}\right)\text{ A}\quad (t > 0)$$验算：$i(0_+) = 12.5 - 2.5 = 10\text{ A} = i_L(0_-)$；$i(\infty) = 0$（电容充满断路），100% 完美！`
    ],
    tip: R`算完拉氏反变换后，花 3 秒钟代入 $t=0_+$ 看是否等于 $i_L(0_-)$，能立刻揪出 99% 的符号或算术错误！`
  },
  {
    id: 'paperA-6', paper: 'paperA', paperLabel: '试卷A · 第6题（15分）', chapter: 'ch14',
    point: '复频域分析法求 RLC 换路电流', fig: 'figs/paperA-6.png',
    stem: R`图示电路原已达稳态，$t = 0$ 时打开开关 $k$，用复频域分析法求 $t > 0$ 时的电流 $i(t)$。`,
    answer: R`$$i(t) = \left(37.5e^{-t} - 12.5e^{-3t}\right)\text{ A}\quad (t > 0)$$`,
    formula: R`$I(s) = \dfrac{\frac{200}{s} + 25 - \frac{100}{s}}{4 + s + \frac{3}{s}}$`,
    steps: [
      R`**第 1 步（求 $t = 0_-$ 初始值）**：$k$ 原闭合且直流稳态（$1\text{ H}$ 短路、$\frac{1}{3}\text{ F}$ 开路），两个 $4\ \Omega$ 串联：$$i(0_-) = \frac{200}{4 + 4} = 25\text{ A}, \quad u_C(0_-) = 25 \times 4 = 100\text{ V}$$`,
      R`**第 2 步（列 $t > 0$ 的 $s$ 域单回路方程，见上方等效图）**：$k$ 打开后右侧 $4\ \Omega$ 断开，剩余 $4\ \Omega$、$s$、$\frac{3}{s}$ 串联：$$I(s) = \frac{\dfrac{200}{s} + L i(0_-) - \dfrac{u_C(0_-)}{s}}{4 + s + \dfrac{3}{s}} = \frac{\dfrac{100}{s} + 25}{4 + s + \dfrac{3}{s}}$$分子分母同乘 $s$ 并因式分解：$$I(s) = \frac{25s + 100}{s^2 + 4s + 3} = \frac{25s + 100}{(s + 1)(s + 3)}$$`,
      R`**第 3 步（代根法部分分式展开）**：设 $I(s) = \dfrac{A}{s+1} + \dfrac{B}{s+3}$：$$A = \left.\frac{25s + 100}{s + 3}\right|_{s=-1} = \frac{75}{2} = 37.5, \quad B = \left.\frac{25s + 100}{s + 1}\right|_{s=-3} = \frac{25}{-2} = -12.5$$`,
      R`**第 4 步（拉氏反变换）**：$$i(t) = \left(37.5e^{-t} - 12.5e^{-3t}\right)\text{ A}\quad (t > 0)$$（验算：$t=0_+$ 时 $37.5 - 12.5 = 25\text{ A} = i(0_-)$！）`
    ],
    tip: R`记住 $s$ 域附加源口诀：**电感顺流加 $Li(0_-)$，电容逆流减 $\frac{u_C(0_-)}{s}$**！`
  },
  {
    id: 'paperB-6', paper: 'paperB', paperLabel: '试卷B · 第6题（15分）', chapter: 'ch14',
    point: '复频域分析法求 RLC 换路电流', fig: 'figs/paperB-6.png',
    stem: R`图示电路原已达稳态，$t = 0$ 时打开开关 $k$，用复频域分析法求 $t > 0$ 时的电流 $i(t)$。`,
    answer: R`$$i(t) = \left(18.75e^{-t} - 6.25e^{-3t}\right)\text{ A}\quad (t > 0)$$`,
    formula: R`$I(s) = \dfrac{12.5s + 50}{(s+1)(s+3)} = \dfrac{18.75}{s+1} - \dfrac{6.25}{s+3}$`,
    steps: [
      R`**第 1 步（求初始值）**：$t = 0_-$ 稳态：$i(0_-) = \frac{100}{4 + 4} = 12.5\text{ A}$，$u_C(0_-) = 12.5 \times 4 = 50\text{ V}$。`,
      R`**第 2 步（列 $s$ 域方程，见上方等效图）**：$$I(s) = \frac{\dfrac{100}{s} + 12.5 - \dfrac{50}{s}}{4 + s + \dfrac{3}{s}} = \frac{12.5s + 50}{s^2 + 4s + 3} = \frac{12.5s + 50}{(s + 1)(s + 3)}$$`,
      R`**第 3 步（部分分式展开并反变换）**：$$A = \frac{-12.5 + 50}{2} = 18.75, \quad B = \frac{-37.5 + 50}{-2} = -6.25$$$$i(t) = \left(18.75e^{-t} - 6.25e^{-3t}\right)\text{ A}\quad (t > 0)$$`
    ],
    tip: R`与试卷 B 手写标准答案完全一致！`
  },

  // ==================== 第 16/17 章：二端口网络与非线性电路 (13 题) ====================
  {
    id: 'mockA-f7', paper: 'mockA', paperLabel: '模拟卷A · 填空7', chapter: 'ch16',
    point: '电阻 + 理想变压器级联 T 参数', fig: 'figs/mockA-f7.png',
    stem: R`理想变压器电路如图 1-3 所示（$4\ \Omega$ 串联电阻级联 $2:1$ 理想变压器），求其传输参数矩阵 $\mathbf{T}$。`,
    answer: R`$$\mathbf{T} = \begin{bmatrix} 2 & 2\ \Omega \\ 0 & \dfrac{1}{2} \end{bmatrix}$$`,
    formula: R`$\mathbf{T} = \mathbf{T}_1 \mathbf{T}_2 = \begin{bmatrix} 1 & R \\ 0 & 1 \end{bmatrix}\begin{bmatrix} n & 0 \\ 0 & \frac{1}{n} \end{bmatrix}$`,
    steps: [
      R`将网络拆为左右两个级联单元：<ul><li>左单元（串联 $4\ \Omega$ 电阻）：$U_1 = U_2' + 4(-I_2')$，$I_1 = -I_2' \implies \mathbf{T}_1 = \begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}$。</li><li>右单元（$2:1$ 理想变压器）：$U_1' = 2U_2$，$I_1' = \frac{1}{2}(-I_2) \implies \mathbf{T}_2 = \begin{bmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{bmatrix}$。</li></ul>`,
      R`按从左到右顺序做矩阵乘法：$$\mathbf{T} = \mathbf{T}_1 \mathbf{T}_2 = \begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & \dfrac{1}{2} \end{bmatrix} = \begin{bmatrix} 1\times 2 + 4\times 0 & 1\times 0 + 4\times\dfrac{1}{2} \\[6pt] 0\times 2 + 1\times 0 & 0\times 0 + 1\times\dfrac{1}{2} \end{bmatrix} = \begin{bmatrix} 2 & 2\ \Omega \\ 0 & \dfrac{1}{2} \end{bmatrix}$$`
    ],
    tip: R`验证：原卷答案里把右上角单位误印为 $2\text{ S}$，按量纲 $T_{12} = U_1/(-I_2)$ 实为 $2\ \Omega$。`
  },
  {
    id: 'test1-f7', paper: 'test1', paperLabel: '测试题 · 填空7', chapter: 'ch16',
    point: '二端口级联矩阵乘法',
    stem: R`若两个传输参数矩阵都为 $\begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}$ 的二端口级联，求级联后复合二端口的传输参数矩阵 $\mathbf{T}$。`,
    answer: R`$$\mathbf{T} = \begin{bmatrix} 17 & 12 \\ 24 & 17 \end{bmatrix}$$`,
    formula: R`级联：$\mathbf{T} = \mathbf{T}_1 \cdot \mathbf{T}_2$`,
    steps: [
      R`二端口级联的总传输矩阵等于各子矩阵按顺序相乘（行乘列）：$$\mathbf{T} = \begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}\begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix} = \begin{bmatrix} 3\times 3 + 2\times 4 & 3\times 2 + 2\times 3 \\ 4\times 3 + 3\times 4 & 4\times 2 + 3\times 3 \end{bmatrix} = \begin{bmatrix} 17 & 12 \\ 24 & 17 \end{bmatrix}$$`
    ],
    tip: R`用行列式秒检：$\det(\mathbf{T}_1) = 9 - 8 = 1 \implies \det(\mathbf{T}) = 17\times 17 - 12\times 24 = 289 - 288 = 1$！`
  },
  {
    id: 'sample-f7', paper: 'sample', paperLabel: '样卷 · 填空7', chapter: 'ch16',
    point: '含耦合电感的二端口 Z 参数', fig: 'figs/sample-f7.png',
    stem: R`电路如图 1-3 所示，求二端口的阻抗参数矩阵 $\mathbf{Z}$。`,
    answer: R`$$\mathbf{Z} = \begin{bmatrix} 4 + j4 & j5 \\ j5 & 8 + j8 \end{bmatrix}\ \Omega$$`,
    formula: R`$Z_{11} = \left.\dfrac{\dot{U}_1}{\dot{I}_1}\right|_{\dot{I}_2=0}, \quad Z_{21} = \left.\dfrac{\dot{U}_2}{\dot{I}_1}\right|_{\dot{I}_2=0}$`,
    steps: [
      R`**令端口 2 开路（$\dot{I}_2 = 0$）**：<ul><li>端口 1 输入阻抗为 $4\ \Omega$ 与左线圈 $j4\ \Omega$ 串联 $\implies Z_{11} = 4 + j4\ \Omega$。</li><li>两线圈同名端均在上，$\dot{I}_1$ 从左线圈 $*$ 流入，在右线圈上端感应正极性电压 $\dot{U}_2 = +j5\dot{I}_1$（右侧 $8\ \Omega$ 无电流无压降）$\implies Z_{21} = j5\ \Omega$。</li></ul>`,
      R`**令端口 1 开路（$\dot{I}_1 = 0$）**：同理右端 $8\ \Omega$ 串 $j8\ \Omega \implies Z_{22} = 8 + j8\ \Omega$，互易网络 $Z_{12} = Z_{21} = j5\ \Omega$。`
    ],
    tip: R`无源耦合电感网络一定满足互易性（$Z_{12} = Z_{21}$）！`
  },
  {
    id: 'mockA-c4', paper: 'mockA', paperLabel: '模拟卷A · 计算4（12分）', chapter: 'ch16',
    point: '含受控源二端口 Z 与 Y 参数', fig: 'figs/mockA-c4.png',
    stem: R`求图 2-4 所示含受控源 $5I_1$ 的二端口网络的 $\mathbf{Z}$ 参数和 $\mathbf{Y}$ 参数矩阵。`,
    answer: R`$$\mathbf{Z} = \begin{bmatrix} 15 & 10 \\ 5 & 20 \end{bmatrix}\ \Omega, \qquad \mathbf{Y} = \begin{bmatrix} \dfrac{2}{25} & -\dfrac{1}{25} \\[8pt] -\dfrac{1}{50} & \dfrac{3}{50} \end{bmatrix}\text{ S}$$`,
    formula: R`列 $U_1, U_2$ 关于 $I_1, I_2$ 的 KVL 方程得 $\mathbf{Z}$；再求逆 $\mathbf{Y} = \mathbf{Z}^{-1}$`,
    steps: [
      R`**第 1 步（列端口 1 与端口 2 的 KVL 方程）**：中间 $10\ \Omega$ 竖臂向下流过的电流为 $I_1 + I_2$。<ul><li>端口 1 绕行：$U_1 = 5I_1 + 10(I_1 + I_2) = 15I_1 + 10I_2$</li><li>端口 2 绕行（从 $2$ 到 $2'$ 经过 $10\ \Omega$、受控源 $5I_1$（**右 $-$ 左 $+$，故取减号！**）和竖臂 $10\ \Omega$）：$$U_2 = 10I_2 - 5I_1 + 10(I_1 + I_2) = 5I_1 + 20I_2$$</li></ul>`,
      R`**第 2 步（写出 $\mathbf{Z}$ 参数矩阵）**：直接提取 $I_1, I_2$ 的系数：$$\mathbf{Z} = \begin{bmatrix} 15 & 10 \\ 5 & 20 \end{bmatrix}\ \Omega$$`,
      R`**第 3 步（求逆矩阵得 $\mathbf{Y}$ 参数）**：先算行列式 $\Delta_Z = 15\times 20 - 10\times 5 = 300 - 50 = 250$。套用 2×2 矩阵求逆口诀「主对角线互换，副对角线变号，再除以行列式」：$$\mathbf{Y} = \mathbf{Z}^{-1} = \frac{1}{250}\begin{bmatrix} 20 & -10 \\ -5 & 15 \end{bmatrix} = \begin{bmatrix} \dfrac{2}{25} & -\dfrac{1}{25} \\[8pt] -\dfrac{1}{50} & \dfrac{3}{50} \end{bmatrix}\text{ S}$$`
    ],
    tip: R`这道题 12 分全靠一步不出错地把受控源极性看准：从端口 2 往左走遇到“右 $-$ 左 $+$”，电位升高了，所以在 $U_2$ 里是 $-5I_1$！`
  },
  {
    id: 'test1-c4', paper: 'test1', paperLabel: '测试题 · 计算4（12分）', chapter: 'ch16',
    point: '含受控源二端口 Z 参数', fig: 'figs/test1-c4.png',
    stem: R`求图示含受控源 $\dfrac{\mu \dot{I}}{j\omega C}$ 的二端口电路的 $\mathbf{Z}$ 参数矩阵。`,
    answer: R`$$\mathbf{Z} = \begin{bmatrix} R + \dfrac{1+\mu}{j\omega C} & R + \dfrac{\mu}{j\omega C} \\[10pt] R & R + R_2 \end{bmatrix}$$`,
    formula: R`竖臂控制电流 $\dot{I} = \dot{I}_1 + \dot{I}_2$`,
    steps: [
      R`**第 1 步（消去控制变量 $\dot{I}$）**：由中间上节点 KCL，向下流过电阻 $R$ 的电流 $\dot{I} = \dot{I}_1 + \dot{I}_2$。`,
      R`**第 2 步（列端口 1 的 KVL）**：从 $1$ 经受控源（左 $+$ 右 $-$，取正号）、电容 $\frac{1}{j\omega C}$ 和竖臂 $R$ 到 $1'$：$$\dot{U}_1 = \frac{\mu\dot{I}}{j\omega C} + \frac{1}{j\omega C}\dot{I}_1 + R(\dot{I}_1 + \dot{I}_2) = \frac{\mu(\dot{I}_1 + \dot{I}_2)}{j\omega C} + \frac{\dot{I}_1}{j\omega C} + R\dot{I}_1 + R\dot{I}_2$$合并 $\dot{I}_1, \dot{I}_2$ 同类项：$$\dot{U}_1 = \left(R + \frac{1+\mu}{j\omega C}\right)\dot{I}_1 + \left(R + \frac{\mu}{j\omega C}\right)\dot{I}_2$$`,
      R`**第 3 步（列端口 2 的 KVL）**：$$\dot{U}_2 = R_2\dot{I}_2 + R(\dot{I}_1 + \dot{I}_2) = R\dot{I}_1 + (R + R_2)\dot{I}_2$$提取四个系数即得 $\mathbf{Z}$ 矩阵。`
    ],
    tip: R`这类含受控源求 $\mathbf{Z}$ 参数的题，核心就一步：先把受控源里的控制量全部用 $\dot{I}_1, \dot{I}_2$ 替换掉！`
  },
  {
    id: 'paperA-8', paper: 'paperA', paperLabel: '试卷A · 第8题（10分）', chapter: 'ch16',
    point: '含受控源复阻抗二端口 Z 参数', fig: 'figs/paperA-8.png',
    stem: R`求图示含受控源 $2\dot{I}_2$ 的二端口网络的 $\mathbf{Z}$ 参数矩阵。`,
    answer: R`$$\mathbf{Z} = \begin{bmatrix} 6 + j2 & 2 + j2 \\ 4 + j2 & 5 + j2 \end{bmatrix}\ \Omega$$`,
    formula: R`竖臂总阻抗 $Z_m = 4 + j2\ \Omega$；受控源左 $-$ 右 $+$ 故取 $-2\dot{I}_2$`,
    steps: [
      R`中间竖臂由 $j2\ \Omega$ 与 $4\ \Omega$ 串联组成，总阻抗 $Z_m = 4 + j2\ \Omega$，流下电流为 $\dot{I}_1 + \dot{I}_2$。`,
      R`对端口 1 列 KVL（经过 $2\ \Omega$、受控源左 $-$ 右 $+$ 取 $-2\dot{I}_2$、竖臂 $4+j2$）：$$\dot{U}_1 = 2\dot{I}_1 - 2\dot{I}_2 + (4 + j2)(\dot{I}_1 + \dot{I}_2) = (6 + j2)\dot{I}_1 + (2 + j2)\dot{I}_2$$`,
      R`对端口 2 列 KVL：$$\dot{U}_2 = 1\cdot\dot{I}_2 + (4 + j2)(\dot{I}_1 + \dot{I}_2) = (4 + j2)\dot{I}_1 + (5 + j2)\dot{I}_2$$写出系数矩阵即得 $\mathbf{Z}$。`
    ],
    tip: R`注意 $Z_{12} = 2+j2 \ne Z_{21} = 4+j2$，因为有受控源！`
  },
  {
    id: 'sample-c5', paper: 'sample', paperLabel: '样卷 · 计算5（12分）', chapter: 'ch16',
    point: '三级级联求 T 参数矩阵', fig: 'figs/sample-c5.png',
    stem: R`求图 2-5 所示二端口网络（$4:1$ 理想变压器 + 并联 $1\ \Omega$ + 串联 $2\ \Omega$）的传输参数 $\mathbf{T}$ 矩阵。`,
    answer: R`$$\mathbf{T} = \begin{bmatrix} 4 & 8\ \Omega \\[6pt] \dfrac{1}{4}\text{ S} & \dfrac{3}{4} \end{bmatrix}$$`,
    formula: R`$\mathbf{T} = \mathbf{T}_{\text{变压器}} \cdot \mathbf{T}_{\text{并联}} \cdot \mathbf{T}_{\text{串联}}$`,
    steps: [
      R`**第 1 步（拆成 3 个基本子网络）**：<ul><li>左侧 $4:1$ 理想变压器：$\mathbf{T}_1 = \begin{bmatrix} 4 & 0 \\ 0 & \frac{1}{4} \end{bmatrix}$</li><li>中间并联 $1\ \Omega$（电导 $G = 1\text{ S}$）：$\mathbf{T}_2 = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$</li><li>右侧串联 $2\ \Omega$：$\mathbf{T}_3 = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$</li></ul>`,
      R`**第 2 步（逐次矩阵相乘）**：先算 $\mathbf{T}_2 \mathbf{T}_3$：$$\mathbf{T}_2 \mathbf{T}_3 = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}$$再左乘 $\mathbf{T}_1$：$$\mathbf{T} = \begin{bmatrix} 4 & 0 \\ 0 & \frac{1}{4} \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix} = \begin{bmatrix} 4 & 8 \\[4pt] \dfrac{1}{4} & \dfrac{3}{4} \end{bmatrix}$$`
    ],
    tip: R`验算行列式：$\det(\mathbf{T}) = 4\times\frac{3}{4} - 8\times\frac{1}{4} = 3 - 2 = 1$（互易网络必为 1）！`
  },
  {
    id: 'paperB-7', paper: 'paperB', paperLabel: '试卷B · 第7题（15分）', chapter: 'ch16',
    point: '三段级联（含耦合电感）求 T 参数', fig: 'figs/paperB-7.png',
    stem: R`求图示二端口网络的 $\mathbf{T}$ 参数矩阵。已知 $\omega L_1 = 10\ \Omega$，$\dfrac{1}{\omega C} = 20\ \Omega$，$\omega L_2 = \omega L_3 = 8\ \Omega$，$\omega M_{23} = 4\ \Omega$（提示：利用二端口级联）。`,
    answer: R`$$\mathbf{T} = \begin{bmatrix} 3.25 & j27 \\ j0.025 & 0.1 \end{bmatrix}$$`,
    formula: R`$\mathbf{T} = \mathbf{T}_1^2 \mathbf{T}_3$`,
    steps: [
      R`**第 1 步（求单节 LC 倒 L 型网络的 $\mathbf{T}_1$）**：每节由串联 $j\omega L_1 = j10\ \Omega$ 与并联 $j\omega C = j\frac{1}{20} = j0.05\text{ S}$ 级联而成：$$\mathbf{T}_1 = \begin{bmatrix} 1 & j10 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ j0.05 & 1 \end{bmatrix} = \begin{bmatrix} 1 - 0.5 & j10 \\ j0.05 & 1 \end{bmatrix} = \begin{bmatrix} 0.5 & j10 \\ j0.05 & 1 \end{bmatrix}$$`,
      R`**第 2 步（两节相同级联 $\mathbf{T}_1^2$）**：$$\mathbf{T}_1^2 = \begin{bmatrix} 0.5 & j10 \\ j0.05 & 1 \end{bmatrix}\begin{bmatrix} 0.5 & j10 \\ j0.05 & 1 \end{bmatrix} = \begin{bmatrix} 0.25 - 0.5 & j5 + j10 \\ j0.025 + j0.05 & -0.5 + 1 \end{bmatrix} = \begin{bmatrix} -0.25 & j15 \\ j0.075 & 0.5 \end{bmatrix}$$`,
      R`**第 3 步（求右侧耦合电感的 $\mathbf{T}_3$）**：由耦合电感 $\dot{U}_1 = j8\dot{I}_1 + j4\dot{I}_2,\ \dot{U}_2 = j4\dot{I}_1 + j8\dot{I}_2$ 反解出 $\dot{U}_1, \dot{I}_1$ 关于 $\dot{U}_2, -\dot{I}_2$ 的关系：$$\mathbf{T}_3 = \begin{bmatrix} \dfrac{\omega L_2}{\omega M} & j\dfrac{(\omega L_2)(\omega L_3) - (\omega M)^2}{\omega M} \\[8pt] -\dfrac{j}{\omega M} & \dfrac{\omega L_3}{\omega M} \end{bmatrix} = \begin{bmatrix} \dfrac{8}{4} & j\dfrac{64 - 16}{4} \\[6pt] -\dfrac{j}{4} & \dfrac{8}{4} \end{bmatrix} = \begin{bmatrix} 2 & j12 \\ -j0.25 & 2 \end{bmatrix}$$`,
      R`**第 4 步（总矩阵相乘）**：$$\mathbf{T} = \mathbf{T}_1^2 \mathbf{T}_3 = \begin{bmatrix} -0.25 & j15 \\ j0.075 & 0.5 \end{bmatrix}\begin{bmatrix} 2 & j12 \\ -j0.25 & 2 \end{bmatrix} = \begin{bmatrix} -0.5 + 3.75 & -j3 + j30 \\ j0.15 - j0.125 & -0.9 + 1 \end{bmatrix} = \begin{bmatrix} 3.25 & j27 \\ j0.025 & 0.1 \end{bmatrix}$$`
    ],
    tip: R`验算行列式：$\det(\mathbf{T}) = 3.25\times 0.1 - (j27)(j0.025) = 0.325 + 0.675 = 1$！分毫不差！`
  },
  {
    id: 'test1-f6', paper: 'test1', paperLabel: '测试题 · 填空6', chapter: 'ch16',
    point: '非线性电阻静态与动态电阻',
    stem: R`设某非线性电阻的伏安特性为 $u = 4i^3 + i^2$，求其在 $i = 1\text{ A}$ 时的静态电阻 $R$ 和动态电阻 $R_d$。`,
    answer: R`$$R = 5\ \Omega, \quad R_d = 14\ \Omega$$`,
    formula: R`静态电阻 $R = \dfrac{u}{i}$；动态电阻 $R_d = \dfrac{\mathrm{d}u}{\mathrm{d}i}$`,
    steps: [
      R`先算工作点 $i = 1\text{ A}$ 对应的电压 $u = 4(1)^3 + 1^2 = 5\text{ V}$，则静态电阻：$$R = \frac{u}{i} = \frac{5}{1} = 5\ \Omega$$`,
      R`对 $u = 4i^3 + i^2$ 求导得 $\dfrac{\mathrm{d}u}{\mathrm{d}i} = 12i^2 + 2i$，代入 $i = 1\text{ A}$ 得动态电阻：$$R_d = \left.\frac{\mathrm{d}u}{\mathrm{d}i}\right|_{i=1} = 12(1)^2 + 2(1) = 14\ \Omega$$`
    ],
    tip: R`静态电阻 = 割线斜率 $u/i$；动态电阻 = 切线斜率 $\mathrm{d}u/\mathrm{d}i$。`
  },
  {
    id: 'mockA-c6', paper: 'mockA', paperLabel: '模拟卷A · 计算6（12分）', chapter: 'ch16',
    point: '非线性电路小信号分析法', fig: 'figs/mockA-c6.png',
    stem: R`图 2-6 所示电路中，$U_S = 12\text{ V}$，$u_s(t) = 0.4\sin(100t)\text{ V}$，$R_0 = 4\ \Omega$，非线性电阻伏安特性为 $u = i^2\ (i \ge 0)$，用小信号分析法求电流 $i$ 和电压 $u$。`,
    answer: R`$$i(t) = 2 + 0.05\sin(100t)\text{ A}, \quad u(t) = 4 + 0.2\sin(100t)\text{ V}$$`,
    formula: R`① 静态 Q 点 $\to$ ② 动态电阻 $R_d = \frac{\mathrm{d}u}{\mathrm{d}i}$ $\to$ ③ 小信号线性叠加`,
    steps: [
      R`**第 1 步（求静态工作点 $Q$）**：令小信号源 $u_s(t) = 0$（短路），画直流静态回路（见上方左图），列 KVL：$$R_0 I + U = U_S \implies 4I + I^2 = 12 \implies I^2 + 4I - 12 = 0 \implies (I + 6)(I - 2) = 0$$因为题设 $i \ge 0$，舍去 $I = -6\text{ A}$，得静态电流 $I_Q = 2\text{ A}$，静态电压 $U_Q = I_Q^2 = 4\text{ V}$。`,
      R`**第 2 步（求工作点 $Q$ 处的动态电阻 $R_d$）**：$$R_d = \left.\frac{\mathrm{d}u}{\mathrm{d}i}\right|_{I=2} = 2i\Big|_{i=2} = 4\ \Omega$$`,
      R`**第 3 步（画小信号线性等效电路，见上方右图）**：令直流电源 $U_S = 0$（短路），将非线性电阻替换为动态电阻 $R_d = 4\ \Omega$。由欧姆定律求小信号分量：$$i'(t) = \frac{u_s(t)}{R_0 + R_d} = \frac{0.4\sin(100t)}{4 + 4} = 0.05\sin(100t)\text{ A}$$$$u'(t) = R_d \cdot i'(t) = 4 \times 0.05\sin(100t) = 0.2\sin(100t)\text{ V}$$`,
      R`**第 4 步（静态分量与小信号分量叠加）**：$$i(t) = I_Q + i'(t) = 2 + 0.05\sin(100t)\text{ A}, \quad u(t) = U_Q + u'(t) = 4 + 0.2\sin(100t)\text{ V}$$`
    ],
    tip: R`小信号法四步走（静态 Q 点 $\to$ 求导得 $R_d$ $\to$ 直流短路算小信号 $\to$ 叠加），期末必拿满分的送分大题！`
  },
  {
    id: 'paperA-7', paper: 'paperA', paperLabel: '试卷A · 第7题（14分）', chapter: 'ch16',
    point: '非线性电路小信号分析法', fig: 'figs/paperA-7.png',
    stem: R`图示电路中，$U_S = 12\text{ V}$，$u_s(t) = 0.16\cos(\omega t)\text{ V}$，$R_0 = 4\ \Omega$，非线性电阻伏安特性为 $u = i^2\ (i > 0)$，用小信号分析法求电流 $i$ 和电压 $u$。`,
    answer: R`$$i = 2 + 0.02\cos(\omega t)\text{ A}, \quad u = 4 + 0.08\cos(\omega t)\text{ V}$$`,
    formula: R`静态 $I_Q = 2\text{ A},\ U_Q = 4\text{ V},\ R_d = 4\ \Omega$`,
    steps: [
      R`**① 静态工作点**：令 $u_s = 0$，$4I + I^2 = 12 \implies (I+6)(I-2)=0 \implies I_Q = 2\text{ A},\ U_Q = 4\text{ V}$。`,
      R`**② 动态电阻**：$R_d = \left.\frac{\mathrm{d}u}{\mathrm{d}i}\right|_{i=2} = 2i|_{i=2} = 4\ \Omega$。`,
      R`**③ 小信号线性等效（见上方右图）**：$$i' = \frac{0.16\cos(\omega t)}{4 + 4} = 0.02\cos(\omega t)\text{ A}, \quad u' = 4i' = 0.08\cos(\omega t)\text{ V}$$`,
      R`**④ 叠加**：$i = 2 + 0.02\cos(\omega t)\text{ A}$，$u = 4 + 0.08\cos(\omega t)\text{ V}$。`
    ],
    tip: R`注意看清图中 $u_s(t)$ 的正负极性与 $U_S$ 是否同向，同向取 $+$，反向取 $-$！`
  },
  {
    id: 'paperB-8', paper: 'paperB', paperLabel: '试卷B · 第8题（14分）', chapter: 'ch16',
    point: '非线性电路小信号分析法', fig: 'figs/paperB-8.png',
    stem: R`图示电路中，$U_S = 16\text{ V}$，$u_s(t) = \cos(\omega t)\text{ V}$，$R_0 = 4\ \Omega$，非线性电阻伏安特性为 $u = 2i^2\ (i > 0)$，用小信号分析法求电流 $i$ 和电压 $u$。`,
    answer: R`$$i = 2 + \frac{1}{12}\cos(\omega t)\text{ A}, \quad u = 8 + \frac{2}{3}\cos(\omega t)\text{ V}$$`,
    formula: R`$2I^2 + 4I - 16 = 0 \implies I_Q = 2\text{ A};\quad R_d = 4I_Q = 8\ \Omega$`,
    steps: [
      R`**① 静态工作点 $Q$**：令 $u_s = 0$，列 KVL：$4I + 2I^2 = 16 \implies I^2 + 2I - 8 = 0 \implies (I + 4)(I - 2) = 0$，因 $i > 0$ 取 $I_Q = 2\text{ A}$，静态电压 $U_Q = 2\times 2^2 = 8\text{ V}$。`,
      R`**② 动态电阻**：$$R_d = \left.\frac{\mathrm{d}u}{\mathrm{d}i}\right|_{i=2} = 4i\Big|_{i=2} = 8\ \Omega$$`,
      R`**③ 小信号线性等效（见上方右图）**：$$i' = \frac{\cos(\omega t)}{4 + 8} = \frac{1}{12}\cos(\omega t)\text{ A}, \quad u' = R_d i' = \frac{8}{12}\cos(\omega t) = \frac{2}{3}\cos(\omega t)\text{ V}$$`,
      R`**④ 叠加得全响应**：$$i = 2 + \frac{1}{12}\cos(\omega t)\text{ A}, \quad u = 8 + \frac{2}{3}\cos(\omega t)\text{ V}$$`
    ],
    tip: R`与试卷 B 手写标准答案完全一致！`
  },
  {
    id: 'sample-c6', paper: 'sample', paperLabel: '样卷 · 计算6（12分）', chapter: 'ch16',
    point: '含电流源的非线性小信号分析', fig: 'figs/sample-c6.png',
    stem: R`图 2-6 所示电路，$u_s(t) = 0.28\sin(\omega t + 30^\circ)\text{ V}$，$I_S = 2\text{ A}$，$R_1 = 3\ \Omega$，$R_2 = 2\ \Omega$，非线性电阻伏安特性为 $u = i^2 - 2\ (i > 0)$。用小信号分析法求电流 $i(t)$ 和电压 $u(t)$。`,
    answer: R`$$i(t) = 1 - 0.04\sin(\omega t + 30^\circ)\text{ A}, \quad u(t) = -1 - 0.08\sin(\omega t + 30^\circ)\text{ V}$$`,
    formula: R`右侧诺顿转戴维南：$I_S \parallel R_2 \Longleftrightarrow 4\text{ V}$ 串 $2\ \Omega$`,
    steps: [
      R`**第 1 步（静态等效化简，见上方左图）**：令 $u_s = 0$（短路），将右侧 $I_S = 2\text{ A}$ 并联 $R_2 = 2\ \Omega$ 转换为 $U_{\text{eq}} = I_S R_2 = 4\text{ V}$ 电压源串联 $R_2 = 2\ \Omega$。于是单回路中总线性电阻为 $R_1 + R_2 = 5\ \Omega$，由 KVL（$4\text{ V}$ 驱动电流向左，与 $i$ 同向）：$$5I + (I^2 - 2) = 4 \implies I^2 + 5I - 6 = 0 \implies (I + 6)(I - 1) = 0$$因 $i > 0$ 取 $I_Q = 1\text{ A}$，静态电压 $U_Q = 1^2 - 2 = -1\text{ V}$。`,
      R`**第 2 步（求动态电阻）**：$$R_d = \left.\frac{\mathrm{d}u}{\mathrm{d}i}\right|_{i=1} = 2i\Big|_{i=1} = 2\ \Omega$$`,
      R`**第 3 步（小信号线性等效，见上方右图）**：令直流电流源 $I_S = 0$（**开路**），非线性电阻换为 $R_d = 2\ \Omega$。单回路总电阻 $R_1 + R_2 + R_d = 3 + 2 + 2 = 7\ \Omega$。注意 $u_s$ 上 $+$ 下 $-$ 驱动小信号电流顺时针向右，与设定 $i$ 向左相反，故取**负号**：$$i' = -\frac{0.28\sin(\omega t + 30^\circ)}{7} = -0.04\sin(\omega t + 30^\circ)\text{ A}$$$$u' = R_d i' = 2 \times (-0.04\sin(\omega t + 30^\circ)) = -0.08\sin(\omega t + 30^\circ)\text{ V}$$`,
      R`**第 4 步（叠加得最终结果）**：$$i(t) = 1 - 0.04\sin(\omega t + 30^\circ)\text{ A}, \quad u(t) = -1 - 0.08\sin(\omega t + 30^\circ)\text{ V}$$`
    ],
    tip: R`记住小信号置零规则：**直流电压源短路，直流电流源开路**！`
  }
];
