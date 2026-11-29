// 新增 4 套期末真题（第二套~第五套，共 50 道全新真题，全 LaTeX 零跳步解析）
(function () {
  const R = String.raw;
  const EXTRA = [
    // ==================== 期末真题 · 第二套 (13 题) ====================
    {
      id: 'r2-f1', paper: 'real2', paperLabel: '期末真题·第二套 · 填空1', chapter: 'ch10',
      point: '空心变压器反映阻抗', fig: 'figs/r2-f1.png',
      stem: R`图示电路中，电源角频率 $\omega = 1\text{ rad/s}$，原边 $L_1 = 3\text{ H}$，副边 $L_2 = 2\text{ H}$ 接 $1\ \Omega$ 负载，互感 $M = 1\text{ H}$，求输入阻抗 $Z_{ab}$。`,
      answer: R`$$Z_{ab} = (0.2 + j2.6)\ \Omega$$`,
      formula: R`$Z_{\text{in}} = Z_{11} + \dfrac{(\omega M)^2}{Z_{22}}$（与同名端无关！）`,
      steps: [
        R`求初级与次级自阻抗（$\omega = 1\text{ rad/s}$）：$$Z_{11} = j\omega L_1 = j3\ \Omega, \quad Z_{22} = 1 + j\omega L_2 = (1 + j2)\ \Omega$$`,
        R`求次级对初级的反映阻抗（有理化注意虚部变号）：$$Z_f = \frac{(\omega M)^2}{Z_{22}} = \frac{1^2}{1 + j2} = \frac{1 - j2}{1^2 + 2^2} = (0.2 - j0.4)\ \Omega$$`,
        R`总输入阻抗：$$Z_{ab} = Z_{11} + Z_f = j3 + (0.2 - j0.4) = (0.2 + j2.6)\ \Omega$$`
      ],
      tip: R`反映阻抗 $Z_f$ 呈容性（$-j0.4\ \Omega$），抵消了一部分初级感抗，且与同名端位置无关！`
    },
    {
      id: 'r2-f2', paper: 'real2', paperLabel: '期末真题·第二套 · 填空2', chapter: 'ch12',
      point: '对称Δ接电流关系',
      stem: R`对称三相电源线电压为 $380\text{ V}$，作用于 $\Delta$ 形联接的对称三相负载，已知每相负载阻抗模为 $50\ \Omega$，求线电流有效值。`,
      answer: R`$$I_l = 7.6\sqrt{3} \approx 13.16\text{ A}$$`,
      formula: R`$\Delta$ 接：$I_p = \dfrac{U_l}{|Z|},\quad I_l = \sqrt{3} I_p$`,
      steps: [
        R`每相电压 $U_p = U_l = 380\text{ V}$，相电流 $I_p = \dfrac{380}{50} = 7.6\text{ A}$。`,
        R`对称 $\Delta$ 接的线电流：$$I_l = \sqrt{3} I_p = 7.6\sqrt{3} \approx 13.16\text{ A}$$`
      ],
      tip: R`别漏乘 $\sqrt{3}$！`
    },
    {
      id: 'r2-f3', paper: 'real2', paperLabel: '期末真题·第二套 · 填空3', chapter: 'ch13',
      point: '纯电容非正弦电流有效值',
      stem: R`非正弦周期电压源 $u_S = (20\sqrt{2}\cos 10t + 5\sqrt{2}\cos 20t)\text{ V}$ 作用于 $C = 0.2\text{ F}$ 的电容，求电流有效值 $I$。`,
      answer: R`$$I = 20\sqrt{5} \approx 44.72\text{ A}$$`,
      formula: R`电容各次谐波电流 $I_k = \omega_k C U_k$；总有效值 $I = \sqrt{I_1^2 + I_2^2}$`,
      steps: [
        R`基波（$\omega_1 = 10$，$U_1 = 20\text{ V}$）：$I_1 = \omega_1 C U_1 = 10 \times 0.2 \times 20 = 40\text{ A}$。`,
        R`二次谐波（$\omega_2 = 20$，$U_2 = 5\text{ V}$）：$I_2 = \omega_2 C U_2 = 20 \times 0.2 \times 5 = 20\text{ A}$。`,
        R`合成电流有效值：$$I = \sqrt{I_1^2 + I_2^2} = \sqrt{40^2 + 20^2} = \sqrt{2000} = 20\sqrt{5} \approx 44.72\text{ A}$$`
      ],
      tip: R`电容电流随频率成正比放大（$I_k = \omega_k C U_k$），高频分量虽然电压小但电流贡献很大！`
    },
    {
      id: 'r2-f4', paper: 'real2', paperLabel: '期末真题·第二套 · 填空4', chapter: 'ch14',
      point: '由冲激响应求网络函数 H(s)',
      stem: R`已知某线性电路的单位冲激响应为 $h(t) = 5e^{-t} + 3e^{-2t}\ (t \ge 0)$，求相应的网络函数 $H(s)$。`,
      answer: R`$$H(s) = \frac{8s + 13}{s^2 + 3s + 2}$$`,
      formula: R`$H(s) = \mathcal{L}[h(t)] = \dfrac{5}{s+1} + \dfrac{3}{s+2}$`,
      steps: [
        R`拉氏变换并通分：$$H(s) = \frac{5(s + 2) + 3(s + 1)}{(s + 1)(s + 2)} = \frac{8s + 13}{s^2 + 3s + 2}$$`
      ],
      tip: R`送分题，通分后检查常数项 $5\times 2 + 3\times 1 = 13$。`
    },
    {
      id: 'r2-f5', paper: 'real2', paperLabel: '期末真题·第二套 · 填空5', chapter: 'ch16',
      point: '并联电感二端口 T 参数', fig: 'figs/r2-f5.png',
      stem: R`图示并联电感 $L$ 构成的二端口网络，求其传输参数矩阵 $\mathbf{T}$。`,
      answer: R`$$\mathbf{T} = \begin{bmatrix} 1 & 0 \\[6pt] \dfrac{1}{j\omega L} & 1 \end{bmatrix}\quad \left(\text{或 }s\text{ 域 }\begin{bmatrix} 1 & 0 \\[4pt] \frac{1}{sL} & 1 \end{bmatrix}\right)$$`,
      formula: R`并联单元件二端口：$\mathbf{T} = \begin{bmatrix} 1 & 0 \\ Y & 1 \end{bmatrix}$`,
      steps: [
        R`两端电压相等 $U_1 = U_2$；由 KCL：$I_1 = Y_L U_2 + (-I_2) = \dfrac{1}{j\omega L}U_2 + (-I_2)$，直接写出 $\mathbf{T}$ 矩阵。`
      ],
      tip: R`并联放左下角（填导纳 $Y$），串联放右上角（填阻抗 $Z$）！`
    },
    {
      id: 'r2-f6', paper: 'real2', paperLabel: '期末真题·第二套 · 填空6', chapter: 'ch11',
      point: 'RLC串联谐振电流与 Q 值',
      stem: R`RLC 串联谐振电路，接在 $U = 10\text{ V}$ 电源上，$R = 10\ \Omega$，$L = 1\text{ H}$，$C = 1\ \mu\text{F}$，求谐振电流 $I$ 和品质因数 $Q$。`,
      answer: R`$$I = 1\text{ A}, \quad Q = 100$$`,
      formula: R`$I = \dfrac{U}{R},\quad Q = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$`,
      steps: [
        R`谐振电流：$I = \dfrac{10}{10} = 1\text{ A}$。`,
        R`品质因数（直接用 $\frac{1}{R}\sqrt{\frac{L}{C}}$，连 $\omega_0$ 都不用算！）：$$Q = \frac{1}{10}\sqrt{\frac{1}{10^{-6}}} = \frac{1000}{10} = 100$$`
      ],
      tip: R`记住 $1\ \mu\text{F} = 10^{-6}\text{ F}$，开根号后是 $10^{-3}$！`
    },
    {
      id: 'r2-f7', paper: 'real2', paperLabel: '期末真题·第二套 · 填空7', chapter: 'ch14',
      point: '网络图论：单树支割集', fig: 'figs/r2-f7.png',
      stem: R`图示电路拓扑图中，以支路 $(2, 4, 5)$ 为树支，写出其对应的 3 个单树支割集（基本割集）。`,
      answer: R`$$Q_1 = \{2, 1, 3, 6\}, \quad Q_2 = \{4, 1, 3, 6, 7\}, \quad Q_3 = \{5, 1, 7\}$$`,
      formula: R`每个基本割集只包含 **1 条树支** 和若干条连支`,
      steps: [
        R`树支为 $\{2, 4, 5\}$，连支为 $\{1, 3, 6, 7\}$。`,
        R`切树支 $2$（分离节点 ①）：割断连支 $1, 3, 6 \implies Q_1 = \{2, 1, 3, 6\}$。`,
        R`切树支 $4$（分离节点 ①、②）：割断连支 $1, 3, 6, 7 \implies Q_2 = \{4, 1, 3, 6, 7\}$。`,
        R`切树支 $5$（分离节点 ③）：割断连支 $1, 7 \implies Q_3 = \{5, 1, 7\}$。`
      ],
      tip: R`画闭合虚线圈把图分成两部分，保证虚线圈**只穿过一条树支**，穿过的所有支路就是该基本割集！`
    },
    {
      id: 'r2-c1', paper: 'real2', paperLabel: '期末真题·第二套 · 计算1（12分）', chapter: 'ch10',
      point: 'T型去耦 + 串联谐振短路', fig: 'figs/r2-c1.png',
      stem: R`图示电路中，已知 $R = 30\ \Omega$，$\omega L_1 = 60\ \Omega$，$\omega L_2 = 50\ \Omega$，$\omega M = 20\ \Omega$，$\dfrac{1}{\omega C} = 20\ \Omega$，$U = 220\text{ V}$，求各支路电流 $\dot{I}_1, \dot{I}_2, \dot{I}_3$。`,
      answer: R`$$\dot{I}_1 = \dot{I}_3 = 4.4\angle -53.1^\circ\text{ A}, \quad \dot{I}_2 = 0\text{ A}$$`,
      formula: R`T 型去耦：中间竖臂 $+j\omega M = +j20\ \Omega$ 与电容 $-j20\ \Omega$ 串联谐振短路！`,
      steps: [
        R`**第 1 步（T 型去耦）**：$L_1$ 左端 $*$、$L_2$ 右端 $*$，均在外侧（**同侧接公共端**），套口诀「横臂减，竖臂正」：<ul><li>左横臂：$R + j(60 - 20) = (30 + j40)\ \Omega$</li><li>右横臂：$j(50 - 20) = j30\ \Omega$</li><li>中间公共竖臂：$+j20\ \Omega$ 再串联电容 $-j20\ \Omega$</li></ul>`,
        R`**第 2 步（谐振秒杀）**：中间竖臂总阻抗 $+j20 - j20 = 0\ \Omega$（**串联谐振短路**），把右侧 $j30\ \Omega$ 支路完全短接！故：$$\dot{I}_2 = 0\text{ A}$$`,
        R`**第 3 步（求 $\dot{I}_1$ 与 $\dot{I}_3$）**：电流全部流过左横臂与中间竖臂（$30 + j40 = 50\angle 53.1^\circ\ \Omega$）：$$\dot{I}_1 = \dot{I}_3 = \frac{220\angle 0^\circ}{50\angle 53.1^\circ} = 4.4\angle -53.1^\circ\text{ A}$$`
      ],
      tip: R`同样可以用右回路 KVL 验算：$j50\dot{I}_2 - j20\dot{I}_1 = -j20(\dot{I}_1 - \dot{I}_2) \implies j30\dot{I}_2 = 0 \implies \dot{I}_2 = 0$！`
    },
    {
      id: 'r2-c2', paper: 'real2', paperLabel: '期末真题·第二套 · 计算2（12分）', chapter: 'ch12',
      point: '对称Y负载 + 单相跨接阻抗', fig: 'figs/r2-c2.png',
      stem: R`图示三相电路中，A、B 线间跨接 $Z_1 = (60 + j80)\ \Omega$，右侧对称 Y 负载 $Z = (40 + j40)\ \Omega$，电源线电压 $U_l = 380\text{ V}$。求：(1) 线电流 $\dot{I}_A$；(2) 电源发出的三相总有功功率 $P$。`,
      answer: R`$$\dot{I}_A = 7.55\angle -34.2^\circ\text{ A}\ (\text{其中 Y 负载 }\dot{I}_{AY} = 3.89\angle -45^\circ\text{ A}), \quad P = 2681.4\text{ W}$$`,
      formula: R`$\dot{I}_A = \dot{I}_{AY} + \dot{I}_{AB},\quad P = P_{\text{Y}} + P_{Z_1}$`,
      steps: [
        R`**第 1 步（求右侧对称 Y 负载的 A 相电流）**：设 $\dot{U}_A = 220\angle 0^\circ\text{ V}$，则：$$\dot{I}_{AY} = \frac{220\angle 0^\circ}{40 + j40} = \frac{220\angle 0^\circ}{40\sqrt{2}\angle 45^\circ} \approx 3.89\angle -45^\circ\text{ A} = (2.75 - j2.75)\text{ A}$$`,
        R`**第 2 步（求跨接在 A、B 间 $Z_1$ 的电流）**：$\dot{U}_{AB} = 380\angle 30^\circ\text{ V}$，$Z_1 = 60 + j80 = 100\angle 53.1^\circ\ \Omega$：$$\dot{I}_{AB} = \frac{380\angle 30^\circ}{100\angle 53.1^\circ} = 3.80\angle -23.1^\circ\text{ A} = (3.49 - j1.49)\text{ A}$$`,
        R`**第 3 步（叠加求电源 A 线总电流）**：$$\dot{I}_A = \dot{I}_{AY} + \dot{I}_{AB} = (6.24 - j4.24)\text{ A} \approx 7.55\angle -34.2^\circ\text{ A}$$`,
        R`**第 4 步（求总有功功率）**：$$P = 3 I_{AY}^2 \cdot 40 + I_{AB}^2 \cdot 60 = 3\times 3.89^2\times 40 + 3.80^2\times 60 = 1815 + 866.4 = 2681.4\text{ W}$$`
      ],
      tip: R`电源无端线阻抗时，两部分负载并联在同一理想电源上，分开算电流再叠加、功率直接相加！`
    },
    {
      id: 'r2-c3', paper: 'real2', paperLabel: '期末真题·第二套 · 计算3（12分）', chapter: 'ch13',
      point: 'RC并联非正弦响应', fig: 'figs/r2-c3.png',
      stem: R`图示电路中，$u = [20 + 12\sqrt{2}\cos(\omega t + 30^\circ)]\text{ V}$，$R = X_C = \dfrac{1}{\omega C} = 5\ \Omega$，求电流 $i(t)$ 及电路消耗的有功功率 $P$。`,
      answer: R`$$i(t) = 4 + 4.8\cos(\omega t + 75^\circ)\text{ A}, \quad P = 108.8\text{ W}$$`,
      formula: R`直流电容开路；交流 $i_1 = i_R + i_C$；有功功率全耗在电阻 $R$ 上`,
      steps: [
        R`**① 直流分量 $U_0 = 20\text{ V}$**：电容开路，电流全走 $R = 5\ \Omega \implies I_0 = 20 / 5 = 4\text{ A}$。`,
        R`**② 交流分量 $\dot{U}_1 = 12\angle 30^\circ\text{ V}$**：$R = 5\ \Omega$ 与 $-j5\ \Omega$ 并联，导纳 $Y = \frac{1}{5} + j\frac{1}{5} = \frac{\sqrt{2}}{5}\angle 45^\circ\text{ S}$：$$\dot{I}_1 = \dot{U}_1 Y = (12\angle 30^\circ)\left(\frac{\sqrt{2}}{5}\angle 45^\circ\right) = 2.4\sqrt{2}\angle 75^\circ\text{ A} \implies i_1(t) = 4.8\cos(\omega t + 75^\circ)\text{ A}$$`,
        R`**③ 叠加与有功功率**（电容不耗有功功率）：$$i(t) = 4 + 4.8\cos(\omega t + 75^\circ)\text{ A}, \quad P = \frac{U_0^2 + U_1^2}{R} = \frac{20^2 + 12^2}{5} = \frac{544}{5} = 108.8\text{ W}$$`
      ],
      tip: R`并联电路用导纳 $Y = G + jB$ 直接乘电压 $\dot{U}_1$ 比先求并联阻抗再做除法快得多！`
    },
    {
      id: 'r2-c4', paper: 'real2', paperLabel: '期末真题·第二套 · 计算4（12分）', chapter: 'ch14',
      point: '复频域分析法求二阶响应 i(t)', fig: 'figs/r2-c4.png',
      stem: R`图示电路原已达稳态，$t = 0$ 时打开开关 K（参数：$200\text{ V},\ 2\ \Omega,\ 0.5\text{ H},\ \frac{2}{3}\text{ F},\ 2\ \Omega$），用复频域分析法求 $t > 0$ 时的电流 $i(t)$。`,
      answer: R`$$i(t) = \left(75e^{-t} - 25e^{-3t}\right)\text{ A}\quad (t > 0)$$`,
      formula: R`$I(s) = \dfrac{\frac{200}{s} + 0.5\times 50 - \frac{100}{s}}{2 + 0.5s + \frac{1.5}{s}} = \dfrac{50s + 200}{(s+1)(s+3)}$`,
      steps: [
        R`**① 求初始值**：$t = 0_-$ 稳态，$i(0_-) = \frac{200}{2+2} = 50\text{ A}$，$u_C(0_-) = 50 \times 2 = 100\text{ V}$。`,
        R`**② 列 $s$ 域单回路方程**（$sL = 0.5s$，$\frac{1}{sC} = \frac{1.5}{s}$，$L i(0_-) = 25$）：$$I(s) = \frac{\dfrac{200}{s} + 25 - \dfrac{100}{s}}{2 + 0.5s + \dfrac{1.5}{s}} = \frac{25s + 100}{0.5s^2 + 2s + 1.5} = \frac{50s + 200}{s^2 + 4s + 3} = \frac{50s + 200}{(s + 1)(s + 3)}$$`,
        R`**③ 部分分式反变换**：$$I(s) = \frac{75}{s + 1} - \frac{25}{s + 3} \implies i(t) = \left(75e^{-t} - 25e^{-3t}\right)\text{ A}\quad (t > 0)$$（验算 $t=0_+$：$75 - 25 = 50\text{ A} = i(0_-)$！）`
      ],
      tip: R`与试卷 A 第 6 题是同一个电路把阻抗全部减半，所以电流刚好翻倍！`
    },
    {
      id: 'r2-c5', paper: 'real2', paperLabel: '期末真题·第二套 · 计算5（12分）', chapter: 'ch16',
      point: '含受控电流源二端口 Y 参数', fig: 'figs/r2-c5.png',
      stem: R`求图示含受控电流源 $3I_2$（手改墨迹，箭头向下）的 $\Pi$ 型二端口网络的 $\mathbf{Y}$ 参数矩阵（左竖臂 $2\ \Omega$，上横臂 $4\ \Omega$，中竖臂 $1\ \Omega$）。`,
      answer: R`$$\mathbf{Y} = \begin{bmatrix} 0.75 & -0.25 \\ 0.125 & -0.625 \end{bmatrix}\text{ S}$$`,
      formula: R`对端口 1、2 节点直接列 KCL，再把 $I_2$ 移项合并！`,
      steps: [
        R`**端口 1 节点 KCL**：$$I_1 = \frac{U_1}{2} + \frac{U_1 - U_2}{4} = 0.75 U_1 - 0.25 U_2$$`,
        R`**端口 2 节点 KCL**（注意受控源 $3I_2$ 向下流出节点 2）：$$I_2 = \frac{U_2 - U_1}{4} + \frac{U_2}{1} + 3I_2$$将 $3I_2$ 移到左边合并得 $-2I_2 = -0.25 U_1 + 1.25 U_2$，两边同除以 $-2$：$$I_2 = 0.125 U_1 - 0.625 U_2$$`,
        R`提取系数即得 $\mathbf{Y}$ 参数矩阵：$$\mathbf{Y} = \begin{bmatrix} 0.75 & -0.25 \\ 0.125 & -0.625 \end{bmatrix}\text{ S}$$`
      ],
      tip: R`仔细看原卷图，受控源被黑笔手改成了 $3I_2$！若按原印刷体 $3I_1$ 计算，则第二行为 $I_2 = 2U_1 + 0.5U_2$，即 $\mathbf{Y} = \begin{bmatrix} 0.75 & -0.25 \\ 2 & 0.5 \end{bmatrix}\text{ S}$。`
    },
    {
      id: 'r2-c6', paper: 'real2', paperLabel: '期末真题·第二套 · 计算6（12分）', chapter: 'ch16',
      point: '非线性电路小信号分析法', fig: 'figs/r2-c6.png',
      stem: R`图示电路中，$U_S = 12\text{ V}$，$u_s(t) = 0.16\cos(\omega t)\text{ V}$，$R_0 = 4\ \Omega$，非线性电阻 $u = i^2\ (i > 0)$，用小信号分析法求 $i$ 和 $u$。`,
      answer: R`$$i = 2 + 0.02\cos(\omega t)\text{ A}, \quad u = 4 + 0.08\cos(\omega t)\text{ V}$$`,
      formula: R`静态 $I_Q = 2\text{ A},\ U_Q = 4\text{ V},\ R_d = 4\ \Omega$`,
      steps: [
        R`静态工作点：$4I + I^2 = 12 \implies I_Q = 2\text{ A},\ U_Q = 4\text{ V}$；动态电阻 $R_d = 2I_Q = 4\ \Omega$。`,
        R`小信号分量（$u_s$ 与 $U_S$ 同向）：$$i' = \frac{0.16\cos(\omega t)}{4 + 4} = 0.02\cos(\omega t)\text{ A}, \quad u' = 4i' = 0.08\cos(\omega t)\text{ V}$$`,
        R`叠加：$i = 2 + 0.02\cos(\omega t)\text{ A}$，$u = 4 + 0.08\cos(\omega t)\text{ V}$。`
      ],
      tip: R`与试卷 A 第 7 题完全一致，期末超高频原题！`
    },

    // ==================== 期末真题 · 第三套 (13 题) ====================
    {
      id: 'r3-f1', paper: 'real3', paperLabel: '期末真题·第三套 · 填空1', chapter: 'ch10',
      point: '理想变压器阻抗变换', fig: 'figs/r3-f1.png',
      stem: R`电路如图 1 所示（$4\ \Omega$ 串 $2:1$ 理想变压器，副边接 $(2+j2)\ \Omega$），求 $ab$ 端输入阻抗 $Z_{\text{in}}$。`,
      answer: R`$$Z_{\text{in}} = (12 + j8)\ \Omega$$`,
      formula: R`$Z_{\text{in}} = R_1 + n^2 Z_L$`,
      steps: [
        R`将副边复阻抗折合到原边（$n = 2$）：$$Z_{\text{in}} = 4 + 2^2(2 + j2) = 4 + 8 + j8 = (12 + j8)\ \Omega$$`
      ],
      tip: R`理想变压器不改变阻抗性质，实部虚部同时乘以 $n^2$！`
    },
    {
      id: 'r3-f2', paper: 'real3', paperLabel: '期末真题·第三套 · 填空2', chapter: 'ch10',
      point: '耦合电感反向串联', fig: 'figs/r3-f2.png',
      stem: R`电路如图 2 所示（$3\text{ H}$ 与 $8\text{ H}$ 同名端相连，互感 $M = 2\text{ H}$），求 $ab$ 端等效电感 $L_{\text{eq}}$。`,
      answer: R`$$L_{\text{eq}} = 7\text{ H}$$`,
      formula: R`反串：$L_{\text{eq}} = L_1 + L_2 - 2M$`,
      steps: [
        R`两同名端 $*$ 相邻相连（反向串联）：$$L_{\text{eq}} = 3 + 8 - 2\times 2 = 7\text{ H}$$`
      ],
      tip: R`送分题，一眼出答案！`
    },
    {
      id: 'r3-f3', paper: 'real3', paperLabel: '期末真题·第三套 · 填空3', chapter: 'ch11',
      point: '由 U/I = R 识别串联谐振', fig: 'figs/r3-f3.png',
      stem: R`电路如图 3 所示（$10\ \Omega$、$j10\ \Omega$、$-jX_C$ 串联），已知 $U = 20\text{ V}$，$I = 2\text{ A}$，求容抗 $X_C$。`,
      answer: R`$$X_C = 10\ \Omega$$`,
      formula: R`$|Z| = \dfrac{U}{I} = 10\ \Omega = R \implies X_L - X_C = 0$`,
      steps: [
        R`由欧姆定律求总阻抗模：$|Z| = \dfrac{U}{I} = \dfrac{20}{2} = 10\ \Omega$。`,
        R`因为 $|Z| = \sqrt{10^2 + (10 - X_C)^2} = 10$，必有 $10 - X_C = 0 \implies X_C = 10\ \Omega$（电路正处于串联谐振！）。`
      ],
      tip: R`和书上例 11-2 一模一样的套路：看到 $U/I$ 刚好等于 $R$，立刻断定发生了串联谐振！`
    },
    {
      id: 'r3-f4', paper: 'real3', paperLabel: '期末真题·第三套 · 填空4', chapter: 'ch12',
      point: '线电压反推相电压相量',
      stem: R`三相对称电源星型连接，已知线电压 $u_{AB} = 380\sqrt{2}\cos(314t + 30^\circ)\text{ V}$，求 B 相电压相量 $\dot{U}_B$。`,
      answer: R`$$\dot{U}_B = 220\angle -120^\circ\text{ V}$$`,
      formula: R`正相序 $\dot{U}_{AB} = \sqrt{3}\dot{U}_A\angle 30^\circ \implies \dot{U}_A = 220\angle 0^\circ\text{ V}$`,
      steps: [
        R`线电压有效值相量 $\dot{U}_{AB} = 380\angle 30^\circ\text{ V}$。`,
        R`正相序中 $\dot{U}_{AB}$ 超前 $\dot{U}_A$ $30^\circ$，故 $\dot{U}_A = \frac{380}{\sqrt{3}}\angle(30^\circ - 30^\circ) \approx 220\angle 0^\circ\text{ V}$。`,
        R`B 相滞后 A 相 $120^\circ$：$$\dot{U}_B = 220\angle -120^\circ\text{ V}$$`
      ],
      tip: R`看清题目问的是 $\dot{U}_B$ 还是 $\dot{U}_A$！`
    },
    {
      id: 'r3-f5', paper: 'real3', paperLabel: '期末真题·第三套 · 填空5', chapter: 'ch13',
      point: '非正弦平均功率', fig: 'figs/r3-f5.png',
      stem: R`电路如图 4 所示，已知无源一端口 $i = 2 + \cos(100t + 60^\circ)\text{ A}$，$u = 10 + 2\cos(100t) + \sqrt{2}\sin(200t + 45^\circ)\text{ V}$，求一端口吸收的平均功率 $P$。`,
      answer: R`$$P = 20.5\text{ W}$$`,
      formula: R`$P = U_0 I_0 + U_1 I_1 \cos\varphi_1$（注意幅值除 $\sqrt{2}$！）`,
      steps: [
        R`直流分量：$U_0 = 10\text{ V},\ I_0 = 2\text{ A} \implies P_0 = 20\text{ W}$。`,
        R`$100t$ 分量：电压幅值 $2$（有效值 $U_1 = \frac{2}{\sqrt{2}} = \sqrt{2}\text{ V}$），电流幅值 $1$（有效值 $I_1 = \frac{1}{\sqrt{2}}\text{ A}$），相位差 $\varphi_1 = 0^\circ - 60^\circ = -60^\circ$：$$P_1 = \sqrt{2}\times\frac{1}{\sqrt{2}}\times\cos(-60^\circ) = 0.5\text{ W}$$`,
        R`$200t$ 分量无同频电流，功率为 0，总平均功率 $P = 20 + 0.5 = 20.5\text{ W}$。`
      ],
      tip: R`千万别忘了 $2\cos(100t)$ 和 $1\cos(100t+60^\circ)$ 给的是**幅值**，算功率是 $\frac{1}{2} U_{1m} I_{1m} \cos\varphi_1 = \frac{1}{2}\times 2\times 1\times 0.5 = 0.5\text{ W}$！`
    },
    {
      id: 'r3-f6', paper: 'real3', paperLabel: '期末真题·第三套 · 填空6', chapter: 'ch14',
      point: '由 H(s) 求冲激响应（含 δ(t)）',
      stem: R`已知线性电路的网络函数 $H(s) = \dfrac{5}{s + 3} - 2$，求其对应的单位冲激响应 $h(t)$。`,
      answer: R`$$h(t) = 5e^{-3t}\varepsilon(t) - 2\delta(t)$$`,
      formula: R`$\mathcal{L}^{-1}[1] = \delta(t), \quad \mathcal{L}^{-1}\!\left[\dfrac{1}{s+a}\right] = e^{-at}\varepsilon(t)$`,
      steps: [
        R`逐项做拉氏反变换，常数项 $-2$ 对应 $-2\delta(t)$：$$h(t) = 5e^{-3t}\varepsilon(t) - 2\delta(t)$$`
      ],
      tip: R`绝对不能漏写冲激函数 $\delta(t)$！`
    },
    {
      id: 'r3-f7', paper: 'real3', paperLabel: '期末真题·第三套 · 填空7', chapter: 'ch16',
      point: '二端口级联传输参数公式',
      stem: R`设两个无源二端口 $P_1$ 和 $P_2$ 的传输参数矩阵为 $\mathbf{T}_1$、$\mathbf{T}_2$，级联后复合二端口的传输参数矩阵为？`,
      answer: R`$$\mathbf{T} = \mathbf{T}_1 \mathbf{T}_2$$`,
      formula: R`级联用 $\mathbf{T}$ 参数相乘；串联用 $\mathbf{Z}$ 相加；并联用 $\mathbf{Y}$ 相加`,
      steps: [
        R`级联时 $P_1$ 的输出端口直接连 $P_2$ 的输入端口，故总传输矩阵 $\mathbf{T} = \mathbf{T}_1 \mathbf{T}_2$。`
      ],
      tip: R`白给 4 分！`
    },
    {
      id: 'r3-f8', paper: 'real3', paperLabel: '期末真题·第三套 · 填空8', chapter: 'ch16',
      point: '非线性电阻动态电阻',
      stem: R`已知非线性电阻伏安关系 $u = i^2 + 2i$，求静态工作点 $I_Q = 2\text{ A}$ 处的动态电阻 $R_d$。`,
      answer: R`$$R_d = 6\ \Omega$$`,
      formula: R`$R_d = \left.\dfrac{\mathrm{d}u}{\mathrm{d}i}\right|_{I_Q}$`,
      steps: [
        R`求导并代入 $I_Q = 2\text{ A}$：$$R_d = \left.(2i + 2)\right|_{i=2} = 6\ \Omega$$`
      ],
      tip: R`送分题！`
    },
    {
      id: 'r3-c1', paper: 'real3', paperLabel: '期末真题·第三套 · 计算1（14分）', chapter: 'ch10',
      point: '耦合电感顺串 + 短路反映阻抗', fig: 'figs/r3-c1.png',
      stem: R`图 5 所示电路，已知 $u_s(t) = 100\sqrt{2}\cos(10t)\text{ V}$，$R_1 = R_2 = 1\ \Omega$，$L_1 = 0.3\text{ H}$，$L_2 = 0.2\text{ H}$，$M = 0.2\text{ H}$。求：(1) 开关 S 打开时的电流 $i_1(t)$；(2) S 闭合时的电流 $i_1(t)$ 及电源复功率 $\tilde{S}$。`,
      answer: R`$$\text{(1) }i_1(t) = 10.85\sqrt{2}\cos(10t - 77.5^\circ)\text{ A}; \quad \text{(2) }i_1(t) = 43.85\sqrt{2}\cos(10t - 37.9^\circ)\text{ A},\ \tilde{S} = (3462 + j2692)\text{ VA}$$`,
      formula: R`S 闭合后 $L_2, R_2$ 构成独立闭合回路，用反映阻抗 $Z_{\text{in}} = Z_{11} + \dfrac{(\omega M)^2}{Z_{22}}$！`,
      steps: [
        R`**准备**：$\omega = 10\text{ rad/s}$，$\dot{U}_s = 100\angle 0^\circ\text{ V}$，$\omega L_1 = 3\ \Omega$，$\omega L_2 = \omega M = 2\ \Omega$。`,
        R`**(1) 开关 S 打开**：$L_1$ 与 $L_2$ 顺串（两 $*$ 均入）：$$Z = (1 + 1) + j(3 + 2 + 2\times 2) = 2 + j9 \approx 9.22\angle 77.5^\circ\ \Omega$$$$\dot{I}_1 = \frac{100\angle 0^\circ}{9.22\angle 77.5^\circ} \approx 10.85\angle -77.5^\circ\text{ A} \implies i_1(t) = 10.85\sqrt{2}\cos(10t - 77.5^\circ)\text{ A}$$`,
        R`**(2) 开关 S 闭合**：S 把 $L_2, R_2$ 支路直接短接到地，形成左右两个独立回路（**空心变压器模型**！）：<ul><li>初级自阻抗 $Z_{11} = R_1 + j\omega L_1 = (1 + j3)\ \Omega$</li><li>次级自阻抗 $Z_{22} = R_2 + j\omega L_2 = (1 + j2)\ \Omega$</li></ul>直接用**反映阻抗公式**：$$Z_{\text{in}} = Z_{11} + \frac{(\omega M)^2}{Z_{22}} = (1 + j3) + \frac{2^2}{1 + j2} = (1 + j3) + \frac{4(1 - j2)}{5} = (1.8 + j1.4)\ \Omega \approx 2.28\angle 37.9^\circ\ \Omega$$`,
        R`求电流与复功率：$$\dot{I}_1 = \frac{100\angle 0^\circ}{2.28\angle 37.9^\circ} \approx 43.85\angle -37.9^\circ\text{ A} \implies i_1(t) = 43.85\sqrt{2}\cos(10t - 37.9^\circ)\text{ A}$$$$\tilde{S} = \dot{U}_s \dot{I}_1^* = 100 \times 43.85\angle 37.9^\circ \approx (3462 + j2692)\text{ VA}$$`
      ],
      tip: R`⚠️ 大坑预警：S 闭合把 $L_2, R_2$ 短接后，**千万别以为 $L_2$ 就没电流了**！因为有互感 $M$，它会产生感应电流并通过反映阻抗影响原边！`
    },
    {
      id: 'r3-c2', paper: 'real3', paperLabel: '期末真题·第三套 · 计算2（14分）', chapter: 'ch12',
      point: '对称三相 Δ→Y 计算', fig: 'figs/r3-c2.png',
      stem: R`图 6 所示三相对称电路，已知 $U_{AB} = 380\text{ V}$，$\Delta$ 负载每相 $R = 240\ \Omega$，端线阻抗 $Z = j60\ \Omega$。求 $\Delta$ 形负载的相电流及吸收的有功功率。`,
      answer: R`$$I_p \approx 1.27\text{ A}, \quad P = 1161.6\text{ W}$$`,
      formula: R`$R_{\text{Y}} = \dfrac{240}{3} = 80\ \Omega,\quad Z' = 80 + j60 = 100\angle 36.9^\circ\ \Omega$`,
      steps: [
        R`$\Delta \to \text{Y}$ 等效：$R_{\text{Y}} = 240 / 3 = 80\ \Omega \implies$ 单相总阻抗 $Z' = 80 + j60 = 100\angle 36.9^\circ\ \Omega$。`,
        R`线电流 $I_l = \dfrac{220}{100} = 2.2\text{ A}$，$\Delta$ 负载相电流：$$I_p = \frac{I_l}{\sqrt{3}} = \frac{2.2}{\sqrt{3}} \approx 1.27\text{ A}$$`,
        R`负载吸收的有功功率（端线为纯感抗不耗功）：$$P = 3 I_l^2 R_{\text{Y}} = 3 \times 2.2^2 \times 80 = 1161.6\text{ W}$$`
      ],
      tip: R`60-80-100 经典勾股数，口算就能出线电流 $2.2\text{ A}$！`
    },
    {
      id: 'r3-c3', paper: 'real3', paperLabel: '期末真题·第三套 · 计算3（12分）', chapter: 'ch13',
      point: '非正弦叠加 + 谐振短路', fig: 'figs/r3-c3.png',
      stem: R`图 7 所示电路，$u_S(t) = [15 + 75\sqrt{2}\cos(10t + 60^\circ) + 10\sqrt{2}\cos(20t - 45^\circ)]\text{ V}$，串联 $7.5\ \Omega$，右侧并联 $(1\text{ H}\text{ 串 }0.01\text{ F})$ 与 $0.75\text{ H}$。求电流 $i(t)$ 及电路消耗的有功功率 $P$。`,
      answer: R`$$i(t) = 2 + 10\sqrt{2}\cos(10t + 60^\circ) + \frac{4}{3}\cos(20t - 90^\circ)\text{ A}, \quad P = 786.7\text{ W}$$`,
      formula: R`直流 $0.75\text{ H}$ 短路；$\omega=10$ 谐振短路；$\omega=20$ 得 $j15 \parallel j15 = j7.5\ \Omega$`,
      steps: [
        R`**① 直流 $15\text{ V}$**：$0.75\text{ H}$ 短路 $\implies I_0 = 15 / 7.5 = 2\text{ A}$。`,
        R`**② $\omega = 10\text{ rad/s}$（$\dot{U}_1 = 75\angle 60^\circ\text{ V}$）**：$1\text{ H}$ 与 $0.01\text{ F}$ 串联谐振短路 $\implies \dot{I}_1 = 75\angle 60^\circ / 7.5 = 10\angle 60^\circ\text{ A}$，即 $10\sqrt{2}\cos(10t + 60^\circ)\text{ A}$。`,
        R`**③ $\omega = 20\text{ rad/s}$（$\dot{U}_2 = 10\angle -45^\circ\text{ V}$）**：$0.75\text{ H} \to j15\ \Omega$，中支路 $j20 - j5 = j15\ \Omega$，并联得 $j7.5\ \Omega \implies Z_2 = 7.5 + j7.5 = 7.5\sqrt{2}\angle 45^\circ\ \Omega$：$$\dot{I}_2 = \frac{10\angle -45^\circ}{7.5\sqrt{2}\angle 45^\circ} = \frac{4}{3\sqrt{2}}\angle -90^\circ\text{ A} \implies i_2(t) = \frac{4}{3}\cos(20t - 90^\circ)\text{ A}$$`,
        R`**④ 有功功率**：$$P = 7.5 \times \left[2^2 + 10^2 + \left(\frac{4}{3\sqrt{2}}\right)^2\right] = 7.5 \times \left(104 + \frac{8}{9}\right) \approx 786.7\text{ W}$$`
      ],
      tip: R`注意 $j15 \parallel j15 = j7.5\ \Omega$，与串联的 $7.5\ \Omega$ 刚好构成等腰直角三角形（$45^\circ$）！`
    },
    {
      id: 'r3-c4', paper: 'real3', paperLabel: '期末真题·第三套 · 计算4（14分）', chapter: 'ch14',
      point: '运算法求电感跃变电流 i1(t)', fig: 'figs/r3-c4.png',
      stem: R`图 8 所示电路原已稳态，$t = 0$ 时开关 S 打开，已知 $U_s = 10\text{ V}$，$L_1 = 4\text{ H}$，$L_2 = 1\text{ H}$，$R_1 = R_2 = 1\ \Omega$。用运算法求开关打开后的电流 $i_1(t)$。`,
      answer: R`$$i_1(t) = \left(5 + 3e^{-0.4t}\right)\text{ A}\quad (t \ge 0)$$`,
      formula: R`$I_1(s) = \dfrac{\frac{10}{s} + L_1 i_1(0_-)}{R_1 + R_2 + s(L_1 + L_2)} = \dfrac{40s + 10}{s(5s + 2)}$`,
      steps: [
        R`**① 求初始值**：$t = 0_-$ 时 S 闭合短路 $L_2, R_2$，稳态下 $L_1$ 短路 $\implies i_1(0_-) = \frac{10}{1} = 10\text{ A}$，$i_{L_2}(0_-) = 0$。`,
        R`**② 列 $s$ 域方程**（计入 $L_1$ 附加源 $L_1 i_1(0_-) = 4\times 10 = 40$）：$$I_1(s) = \frac{\dfrac{10}{s} + 40}{2 + 5s} = \frac{40s + 10}{s(5s + 2)} = \frac{8s + 2}{s(s + 0.4)}$$`,
        R`**③ 部分分式展开并反变换**：$$I_1(s) = \frac{5}{s} + \frac{3}{s + 0.4} \implies i_1(t) = \left(5 + 3e^{-0.4t}\right)\text{ A}\quad (t \ge 0)$$`,
        R`**④ 物理验算**：$t = 0_+$ 时 $i_1(0_+) = 5 + 3 = 8\text{ A}$，由磁链守恒 $L_1 i_1(0_-) = (L_1 + L_2)i_1(0_+) \implies 4\times 10 = 5\times 8 = 40$，完全吻合！`
      ],
      tip: R`两个电感强行串联时，换路瞬间电流必然跃变（从 $10\text{ A}$ 跳到 $8\text{ A}$），用磁链守恒验算 $i(0_+)$ 超级稳！`
    },
    {
      id: 'r3-c5', paper: 'real3', paperLabel: '期末真题·第三套 · 计算5（14分）', chapter: 'ch16',
      point: '含 VCVS 受控源二端口 Z 参数', fig: 'figs/r3-c5.png',
      stem: R`求图 9 所示含受控电压源 $U_1$（左 $+$ 右 $-$）的二端口网络的 $\mathbf{Z}$ 参数矩阵（左横臂 $2\ \Omega$，中竖臂 $1\ \Omega$，右横臂 $3\ \Omega$ 串受控源 $U_1$）。`,
      answer: R`$$\mathbf{Z} = \begin{bmatrix} 3 & 1 \\ -2 & 3 \end{bmatrix}\ \Omega$$`,
      formula: R`先列 $U_1$ 方程，再代入 $U_2$ 中的受控源 $U_1$ 消元！`,
      steps: [
        R`对端口 1 列 KVL（竖臂 $1\ \Omega$ 电流为 $I_1 + I_2$）：$$U_1 = 2I_1 + 1\cdot(I_1 + I_2) = 3I_1 + I_2$$`,
        R`对端口 2 列 KVL（从 $2$ 往左经过受控源右 $-$ 左 $+$ 取 $-U_1$、$3\ \Omega$ 和竖臂 $1\ \Omega$）：$$U_2 = -U_1 + 3I_2 + 1\cdot(I_1 + I_2) = -(3I_1 + I_2) + I_1 + 4I_2 = -2I_1 + 3I_2$$`,
        R`直接写出 $\mathbf{Z}$ 参数矩阵：$$\mathbf{Z} = \begin{bmatrix} 3 & 1 \\ -2 & 3 \end{bmatrix}\ \Omega$$`
      ],
      tip: R`关键在于看清受控源控制量就是端口电压 $U_1$，把第一步算出的 $U_1 = 3I_1 + I_2$ 代进去就秒解！`
    },

    // ==================== 期末真题 · 第四套 (11 题) ====================
    {
      id: 'r4-f1', paper: 'real4', paperLabel: '期末真题·第四套 · 填空1', chapter: 'ch11',
      point: '通频带 BW 与品质因数 Q',
      stem: R`已知 RLC 串联谐振电路的谐振频率 $f_0 = 700\text{ kHz}$，电容 $C = 2000\text{ pF}$，通频带宽 $BW = 10\text{ kHz}$，求电阻 $R$ 和品质因数 $Q$。`,
      answer: R`$$R \approx 1.62\ \Omega, \quad Q = 70$$`,
      formula: R`$Q = \dfrac{f_0}{BW}, \quad Q = \dfrac{1}{\omega_0 C R} \implies R = \dfrac{1}{2\pi f_0 C Q}$`,
      steps: [
        R`由通频带公式求品质因数：$$Q = \frac{f_0}{BW} = \frac{700\text{ kHz}}{10\text{ kHz}} = 70$$`,
        R`由 $Q = \frac{1}{\omega_0 C R}$ 反解电阻 $R$（注意 $2000\text{ pF} = 2\times 10^{-9}\text{ F}$）：$$R = \frac{1}{2\pi \times 700\times 10^3 \times 2\times 10^{-9} \times 70} \approx 1.62\ \Omega$$`
      ],
      tip: R`记住通频带公式 $BW = f_0 / Q$（弧度制为 $\Delta\omega = \omega_0 / Q = R/L$），选择题填空题高频考！`
    },
    {
      id: 'r4-f2', paper: 'real4', paperLabel: '期末真题·第四套 · 填空2', chapter: 'ch10',
      point: '电流源驱动耦合电感开路电压', fig: 'figs/r4-f2.png',
      stem: R`图 1-1 所示耦合电路中，$R_1 = 1\ \Omega$，$L_1 = 1\text{ H}$，$L_2 = 2\text{ H}$，$M = 0.5\text{ H}$，$i_S = 10\sqrt{2}\sin t\text{ A}$，求副边绕组稳态开路电压 $u_{\text{oc}}(t)$。`,
      answer: R`$$u_{\text{oc}}(t) = 5\sin(t - 135^\circ)\text{ V}\quad (\text{相量 } 2.5\sqrt{2}\angle -135^\circ\text{ V})$$`,
      formula: R`先分流求 $\dot{I}_1$，再由同名端一上一下得 $\dot{U}_{\text{oc}} = -j\omega M\dot{I}_1$`,
      steps: [
        R`$\omega = 1\text{ rad/s}$，$\dot{I}_S = 10\angle 0^\circ\text{ A}$。副边开路故原边就是 $R_1 = 1\ \Omega$ 与 $j\omega L_1 = j1\ \Omega$ 并联分流：$$\dot{I}_1 = \frac{1}{1 + j1}\cdot 10\angle 0^\circ = 5\sqrt{2}\angle -45^\circ\text{ A}$$`,
        R`$\dot{I}_1$ 从 $L_1$ 上方 $*$ 流入，在线圈 2 下方 $*$ 感应出 $+$ 极性，与 $u_{\text{oc}}$ 上 $+$ 下 $-$ **相反**，故取**负号**：$$\dot{U}_{\text{oc}} = -j0.5 \cdot (5\sqrt{2}\angle -45^\circ) = (0.5\angle -90^\circ)(5\sqrt{2}\angle -45^\circ) = 2.5\sqrt{2}\angle -135^\circ\text{ V}$$`,
        R`还原时域：$u_{\text{oc}}(t) = 5\sin(t - 135^\circ)\text{ V}$。`
      ],
      tip: R`$-j = 1\angle -90^\circ$，千万看清副边 $*$ 在下端！`
    },
    {
      id: 'r4-f3', paper: 'real4', paperLabel: '期末真题·第四套 · 填空3', chapter: 'ch13',
      point: '利用串并联谐振滤除指定谐波', fig: 'figs/r4-f3.png',
      stem: R`图 1-2 所示电路 $u_S(t)$ 含 $3\omega_1$ 及 $7\omega_1$ 谐波（其中 $\omega_1 = 1\text{ rad/s}$ 或保留 $\omega_1$），左侧为 $1\text{ F} \parallel L$，右侧为 $1\text{ H}$ 串 $C$。要求输出电压 $u$ 不含这两个谐波分量，求 $L$ 和 $C$。`,
      answer: R`$$L = \frac{1}{9\omega_1^2},\quad C = \frac{1}{49\omega_1^2}\quad \left(\text{或互换：}L = \frac{1}{49\omega_1^2},\ C = \frac{1}{9\omega_1^2}\right)$$`,
      formula: R`串联阻波（并联谐振开路）：$\omega_a = \dfrac{1}{\sqrt{L\cdot 1}}$；并联吸收（串联谐振短路）：$\omega_b = \dfrac{1}{\sqrt{1\cdot C}}$`,
      steps: [
        R`左侧 $1\text{ F} \parallel L$ 在并联谐振频率 $\omega_a = \frac{1}{\sqrt{L}}$ 处**开路**，拦住该频率信号传不到输出端；右侧 $1\text{ H}$ 串 $C$ 在串联谐振频率 $\omega_b = \frac{1}{\sqrt{C}}$ 处**短路**，把该频率输出直接拉到 $0$！`,
        R`令 $\omega_a = 3\omega_1,\ \omega_b = 7\omega_1$（或互换）即解得 $L = \dfrac{1}{9\omega_1^2},\ C = \dfrac{1}{49\omega_1^2}$。`
      ],
      tip: R`高频经典设计题：滤除某谐波就两种手法——**干路放并联谐振（开路拦住），输出并串联谐振（短路旁路）**！`
    },
    {
      id: 'r4-f4', paper: 'real4', paperLabel: '期末真题·第四套 · 填空4', chapter: 'ch12',
      point: '一表法测对称三相无功功率', fig: 'figs/r4-f4.png',
      stem: R`图 1-3 所示功率表电流线圈接 A 线、电压线圈跨接 B、C 线，已知功率表读数为 $5\text{ kW}$，求对称三相负载吸收的无功功率 $Q$。`,
      answer: R`$$Q = 5\sqrt{3}\text{ kvar} \approx 8.66\text{ kvar}$$`,
      formula: R`一表测无功：$Q = \sqrt{3}\, P_W$`,
      steps: [
        R`功率表读数 $P_W = U_{BC} I_A \cos(\angle\dot{U}_{BC} - \angle\dot{I}_A) = U_l I_l \cos(-90^\circ + \varphi) = U_l I_l \sin\varphi$。`,
        R`对称三相总无功功率 $Q = \sqrt{3} U_l I_l \sin\varphi = \sqrt{3} P_W = 5\sqrt{3}\text{ kvar} \approx 8.66\text{ kvar}$。`
      ],
      tip: R`记住结论：电流接 A 线、电压接 B-C 线，读数乘以 $\sqrt{3}$ 就是三相总无功功率 $Q$！`
    },
    {
      id: 'r4-f5', paper: 'real4', paperLabel: '期末真题·第四套 · 填空5', chapter: 'ch14',
      point: '由 H(s) 求零极点与冲激响应',
      stem: R`已知电路的网络函数 $H(s) = \dfrac{4s + 5}{s^2 + 5s + 6}$，求其零极点及单位冲激响应 $h(t)$。`,
      answer: R`$$\text{零点：}-\frac{5}{4},\quad \text{极点：}-2,\ -3;\qquad h(t) = \left(-3e^{-2t} + 7e^{-3t}\right)\varepsilon(t)$$`,
      formula: R`$H(s) = \dfrac{4s+5}{(s+2)(s+3)} = \dfrac{A}{s+2} + \dfrac{B}{s+3}$`,
      steps: [
        R`分子 $4s + 5 = 0 \implies$ 零点 $z = -\frac{5}{4}$；分母 $(s+2)(s+3) = 0 \implies$ 极点 $p_1 = -2,\ p_2 = -3$。`,
        R`代根法展开：$A = \frac{-8+5}{1} = -3$，$B = \frac{-12+5}{-1} = 7$，故：$$h(t) = \left(-3e^{-2t} + 7e^{-3t}\right)\varepsilon(t)$$`
      ],
      tip: R`验算通分：$-3(s+3) + 7(s+2) = 4s + 5$，100% 正确！`
    },
    {
      id: 'r4-f6', paper: 'real4', paperLabel: '期末真题·第四套 · 填空6', chapter: 'ch16',
      point: '非线性电路小信号分析', fig: 'figs/r4-f6.png',
      stem: R`图 1-4 所示非线性电路，$u = 2i + i^3$，$U_S = 16\text{ V}$，$R_s = 2\ \Omega$，$u_s(t) = 0.16\cos(\omega t)\text{ V}$，用小信号法求电流 $i$ 和电压 $u$。`,
      answer: R`$$i = 2 + 0.01\cos(\omega t)\text{ A}, \quad u = 12 + 0.14\cos(\omega t)\text{ V}$$`,
      formula: R`静态：$2I + (2I + I^3) = 16 \implies I_Q = 2\text{ A}$；$R_d = 2 + 3I_Q^2 = 14\ \Omega$`,
      steps: [
        R`静态 Q 点：$I^3 + 4I - 16 = 0$，试根得 $I_Q = 2\text{ A}$（$8 + 8 = 16$），$U_Q = 2(2) + 2^3 = 12\text{ V}$。`,
        R`动态电阻：$R_d = (2 + 3i^2)|_{i=2} = 14\ \Omega$。`,
        R`小信号分量：$i' = \frac{0.16\cos\omega t}{2 + 14} = 0.01\cos\omega t\text{ A}$，$u' = 14 i' = 0.14\cos\omega t\text{ V}$。`
      ],
      tip: R`遇到三次方程 $I^3 + 4I = 16$ 别慌，考试静态工作点几乎都是小整数（试 $1, 2, 3$ 立刻出解）！`
    },
    {
      id: 'r4-c1', paper: 'real4', paperLabel: '期末真题·第四套 · 计算1（14分）', chapter: 'ch10',
      point: '耦合电感并联电容与复功率', fig: 'figs/r4-c1.png',
      stem: R`图 2-1 电路中，$R = 200\ \Omega$，$L_1 = 6\text{ H}$，$L_2 = 7\text{ H}$，$M = 2\text{ H}$，$C = 10^{-4}\text{ F}$，$\dot{U} = 100\angle 0^\circ\text{ V}$，$\omega = 100\text{ rad/s}$，求 $\dot{I}, \dot{I}_1, \dot{I}_2$ 及电源发出的复功率 $\tilde{S}$。`,
      answer: R`$$\dot{I} \approx 0.191\angle -67.5^\circ\text{ A},\quad \dot{I}_1 \approx 0.032\angle -67.5^\circ\text{ A},\quad \dot{I}_2 \approx 0.159\angle -67.5^\circ\text{ A},\quad \tilde{S} \approx (7.3 + j17.6)\text{ VA}$$`,
      formula: R`先化电抗：$\omega L_1 = 600,\ \omega L_2 = 700,\ \omega M = 200,\ \dfrac{1}{\omega C} = 100\ \Omega$`,
      steps: [
        R`算电抗：$\omega L_1 = 600\ \Omega,\ \omega L_2 = 700\ \Omega,\ \omega M = 200\ \Omega,\ \frac{1}{\omega C} = 100\ \Omega$。`,
        R`由右并联回路 $\dot{U}_{L_2} = \dot{U}_C$（两 $*$ 均在外侧，一入一出取负号）：$$j700\dot{I}_1 - j200\dot{I} = -j100(\dot{I} - \dot{I}_1) \implies 600\dot{I}_1 = 100\dot{I} \implies \dot{I}_1 = \frac{1}{6}\dot{I},\quad \dot{I}_2 = \frac{5}{6}\dot{I}$$`,
        R`代回外回路 KVL：$$\dot{U} = (200 + j600)\dot{I} - j200\dot{I}_1 - j100\dot{I}_2 = \left(200 + j\frac{2900}{6}\right)\dot{I} = (200 + j483.33)\dot{I} \approx 523.1\angle 67.5^\circ \cdot \dot{I}$$`,
        R`解得 $\dot{I} \approx 0.191\angle -67.5^\circ\text{ A}$，$\dot{I}_1 = \frac{1}{6}\dot{I} \approx 0.032\angle -67.5^\circ\text{ A}$，$\dot{I}_2 = \frac{5}{6}\dot{I} \approx 0.159\angle -67.5^\circ\text{ A}$；复功率 $\tilde{S} = \dot{U}\dot{I}^* \approx (7.3 + j17.6)\text{ VA}$。`
      ],
      tip: R`当 T 型去耦没有刚好抵消成 0 时，直接用 $\dot{U}_{L_2} = \dot{U}_C$ 消元求比例 $\dot{I}_1 : \dot{I}_2 = 1:5$ 反而更快！`
    },
    {
      id: 'r4-c2', paper: 'real4', paperLabel: '期末真题·第四套 · 计算2（14分）', chapter: 'ch12',
      point: '对称三相 + 断相故障复功率', fig: 'figs/r4-c2.png',
      stem: R`图 2-2 对称三相电路，$Z_1 = (3 + j4)\ \Omega$，对称 $\Delta$ 负载每相 $Z_L = (9 + j12)\ \Omega$，线电压 $U_l = 380\text{ V}$。(1) 求线电流与 $\Delta$ 负载相电流；(2) 若 A 线（或 A 相支路）开路，求电源发出的复功率。`,
      answer: R`$$\text{(1) }I_l = 22\text{ A},\ I_p = 12.70\text{ A};\qquad \text{(2) 若 A 线开路：}\tilde{S} = (4332 + j5776)\text{ VA}$$`,
      formula: R`(1) $Z' = (3+j4)+(3+j4) = 6+j8 = 10\ \Omega$；(2) A 线开路变为 B、C 线单相串并联电路！`,
      steps: [
        R`**(1) 正常对称运行时**：$Z_{\text{Y}} = \frac{9+j12}{3} = 3 + j4\ \Omega \implies Z' = 6 + j8 = 10\angle 53.1^\circ\ \Omega$：$$I_l = \frac{220}{10} = 22\text{ A}, \quad I_p = \frac{22}{\sqrt{3}} \approx 12.70\text{ A}$$`,
        R`**(2) 若 A 线开路**：B、C 两端接 $U_{BC} = 380\text{ V}$，负载等效为 $Z_L \parallel (2Z_L) = \frac{2}{3}Z_L = (6 + j8)\ \Omega$，再串联 B、C 两根端线 $2Z_1 = (6 + j8)\ \Omega$，总阻抗 $Z_{\text{总}} = (12 + j16)\ \Omega$（模 $20\ \Omega$）：$$I_B = \frac{380}{20} = 19\text{ A}, \quad \tilde{S} = I_B^2 Z_{\text{总}} = 19^2 \times (12 + j16) = (4332 + j5776)\text{ VA}$$`
      ],
      tip: R`记住：A 线开路后，原 $\Delta$ 负载变成 $Z_L$ 与 $2Z_L$ 并联（等于 $\frac{2}{3}Z_L$），再加**两根**端线 $2Z_1$，千万别漏乘 2！`
    },
    {
      id: 'r4-c3', paper: 'real4', paperLabel: '期末真题·第四套 · 计算3（14分）', chapter: 'ch13',
      point: '非正弦叠加 + 基波谐振短路', fig: 'figs/r4-c3.png',
      stem: R`图 2-3 稳态电路，$i_s(t) = (2 + 2\cos 10t + 2\sqrt{2}\cos 20t)\text{ A}$，$R = 15\ \Omega$，$L = 1\text{ H}$，$C = 0.01\text{ F}$，求电压 $u(t)$ 及电源发出的有功功率 $P$。`,
      answer: R`$$u(t) = 30 + 30\cos(20t + 45^\circ)\text{ V}, \quad P = 90\text{ W}$$`,
      formula: R`与第一套（样卷）计算 3 完全相同！`,
      steps: [
        R`直流 $u_0 = 2\times 15 = 30\text{ V}$；基波 $\omega=10$ 谐振短路 $u_1 = 0$；二次谐波 $\omega=20$ 得 $Z_2 = 15 \parallel j15 = 7.5\sqrt{2}\angle 45^\circ\ \Omega \implies u_2 = 30\cos(20t + 45^\circ)\text{ V}$。`,
        R`总功率 $P = (30^2 + (15\sqrt{2})^2)/15 = 90\text{ W}$。`
      ],
      tip: R`第一套和第四套考了完全一样的原题，必考题型！`
    },
    {
      id: 'r4-c4', paper: 'real4', paperLabel: '期末真题·第四套 · 计算4（14分）', chapter: 'ch14',
      point: '运算法求重极点零状态响应', fig: 'figs/r4-c4.png',
      stem: R`图 2-4 零状态电路，$u_s = 0.1e^{-5t}\text{ V}$，$R_1 = 1\ \Omega$，$R_2 = 2\ \Omega$，$L = 0.1\text{ H}$，$C = 0.5\text{ F}$。求 $t = 0$ 开关闭合后 $u_C(t)$ 及 $i_2(t)$。`,
      answer: R`$$u_C(t) = \left(2t e^{-5t} - 2e^{-5t} + 2e^{-6t}\right)\varepsilon(t)\text{ V}, \quad i_2(t) = \frac{u_C(t)}{2} = \left(t e^{-5t} - e^{-5t} + e^{-6t}\right)\varepsilon(t)\text{ A}$$`,
      formula: R`$U_C(s) = \dfrac{2}{(s + 5)^2 (s + 6)} = \dfrac{2}{(s+5)^2} - \dfrac{2}{s+5} + \dfrac{2}{s+6}$`,
      steps: [
        R`**第 1 步（零状态 $s$ 域分压）**：$U_s(s) = \frac{0.1}{s+5}$，右侧 $R_2 \parallel C$ 阻抗 $Z_p = \frac{2 \cdot (2/s)}{2 + 2/s} = \frac{2}{s+1}$：$$U_C(s) = U_s(s) \cdot \frac{\dfrac{2}{s+1}}{1 + 0.1s + \dfrac{2}{s+1}} = \frac{0.1}{s+5} \cdot \frac{2}{0.1s^2 + 1.1s + 3} = \frac{2}{(s+5)(s^2 + 11s + 30)} = \frac{2}{(s+5)^2(s+6)}$$`,
        R`**第 2 步（含二重极点的部分分式展开）**：设 $U_C(s) = \dfrac{K_1}{(s+5)^2} + \dfrac{K_2}{s+5} + \dfrac{K_3}{s+6}$：<ul><li>$K_1 = \left.\frac{2}{s+6}\right|_{s=-5} = 2$；$K_3 = \left.\frac{2}{(s+5)^2}\right|_{s=-6} = 2$</li><li>$K_2 = \left.\frac{\mathrm{d}}{\mathrm{d}s}\left(\frac{2}{s+6}\right)\right|_{s=-5} = -\left.\frac{2}{(s+6)^2}\right|_{s=-5} = -2$</li></ul>`,
        R`**第 3 步（反变换求 $u_C(t)$ 与 $i_2(t) = u_C(t)/R_2$）**：$$u_C(t) = \left(2t e^{-5t} - 2e^{-5t} + 2e^{-6t}\right)\varepsilon(t)\text{ V}, \quad i_2(t) = \left(t e^{-5t} - e^{-5t} + e^{-6t}\right)\varepsilon(t)\text{ A}$$`
      ],
      tip: R`二重极点 $\frac{1}{(s+a)^2} \longleftrightarrow t e^{-at}\varepsilon(t)$，验算 $t=0_+$ 得 $u_C(0_+) = 0 - 2 + 2 = 0$，零状态完美吻合！`
    },
    {
      id: 'r4-c5', paper: 'real4', paperLabel: '期末真题·第四套 · 计算5（14分）', chapter: 'ch16',
      point: '含 VCVS 受控源二端口 H 与 T 参数', fig: 'figs/r4-c5.png',
      stem: R`求图 2-5 所示含受控电压源 $2u_2$（上 $+$ 下 $-$）的二端口网络的 $\mathbf{T}$ 参数和 $\mathbf{H}$ 参数矩阵（左并 $2\ \Omega$，中串 $2\ \Omega$，中并受控电压源 $2u_2$，右串 $2\ \Omega$）。`,
      answer: R`$$\mathbf{H} = \begin{bmatrix} 1\ \Omega & 1 \\ 0 & -0.5\text{ S} \end{bmatrix}, \qquad \mathbf{T}\text{ 参数矩阵不存在（因 }H_{21} = 0\text{）}$$`,
      formula: R`中间节点电压被受控电压源锁死为 $u_a = 2u_2$，直接分别对左右两侧列方程！`,
      steps: [
        R`**第 1 步（识别受控源类型）**：图中菱形内部为竖直连线且标有 $+$、$-$，是**压控电压源（VCVS）**，将中间节点电压强制固定为 $u_a = 2u_2$。`,
        R`**第 2 步（对左侧端口 1 列 KCL）**：$$i_1 = \frac{u_1}{2} + \frac{u_1 - u_a}{2} = \frac{u_1}{2} + \frac{u_1 - 2u_2}{2} = u_1 - u_2 \implies u_1 = 1\cdot i_1 + 1\cdot u_2$$`,
        R`**第 3 步（对右侧端口 2 列欧姆定律）**：$$i_2 = \frac{u_2 - u_a}{2} = \frac{u_2 - 2u_2}{2} = 0\cdot i_1 - 0.5\, u_2$$`,
        R`**第 4 步（写出 $\mathbf{H}$ 参数并判定 $\mathbf{T}$ 参数）**：由以上两式直接读出混合参数矩阵：$$\mathbf{H} = \begin{bmatrix} 1\ \Omega & 1 \\ 0 & -0.5\text{ S} \end{bmatrix}$$因为 $i_2 = -0.5 u_2$ 与左侧变量无关（$H_{21} = 0$，受控电压源把端口 2 与端口 1 隔离），无法用 $(u_2, -i_2)$ 唯一表示 $(u_1, i_1)$，故**$\mathbf{T}$ 参数矩阵不存在**！`
      ],
      tip: R`⚠️ 严谨提醒：严格按图 2-5 的受控**电压源**符号，$\mathbf{T}$ 参数不存在；若命题老师本意是将中间画成向下受控**电流源** $2u_2$，则倒推得 $u_1 = 5u_2 + 4(-i_2),\ i_1 = 4.5u_2 + 3(-i_2)$，即 $\mathbf{T} = \begin{bmatrix} 5 & 4 \\ 4.5 & 3 \end{bmatrix}$。`
    },

    // ==================== 期末真题 · 第五套 (13 题) ====================
    {
      id: 'r5-f1', paper: 'real5', paperLabel: '期末真题·第五套 · 填空1', chapter: 'ch11',
      point: 'RLC并联谐振电流关系',
      stem: R`RLC 并联谐振电路品质因数 $Q = 100$，若电阻电流 $I_R = 1\text{ A}$，求电源电流 $I_S$ 和电容电流 $I_C$。`,
      answer: R`$$I_S = 1\text{ A}, \quad I_C = 100\text{ A}$$`,
      formula: R`并联谐振：$I_S = I_R$，$I_L = I_C = Q I_S$`,
      steps: [
        R`并联谐振时 $L, C$ 支路电流相互抵消，电源电流全部流过电阻：$I_S = I_R = 1\text{ A}$。`,
        R`电容电流：$I_C = Q I_S = 100 \times 1 = 100\text{ A}$。`
      ],
      tip: R`并联谐振又称电流谐振！`
    },
    {
      id: 'r5-f2', paper: 'real5', paperLabel: '期末真题·第五套 · 填空2', chapter: 'ch11',
      point: '并联电容提高功率因数',
      stem: R`正弦交流电路当感性负载并联电容器后，使整个电路的功率因数得到提高，则并联电容后来自电源的电流____，电源发出的有功功率____。`,
      answer: R`$$\text{电流：减小；\quad 有功功率：不变}$$`,
      formula: R`有功功率 $P = U I \cos\varphi$ 不变，$\cos\varphi \uparrow \implies I \downarrow$`,
      steps: [
        R`并联电容不消耗有功功率，且负载电压不变，故电源发出的有功功率 $P$ **不变**；因为 $\cos\varphi$ 提高，总电流 $I = \frac{P}{U\cos\varphi}$ **减小**。`
      ],
      tip: R`常考概念填空！`
    },
    {
      id: 'r5-f3', paper: 'real5', paperLabel: '期末真题·第五套 · 填空3', chapter: 'ch14',
      point: '由单位阶跃响应求冲激响应',
      stem: R`某一阶电路的单位阶跃响应 $s(t) = (1 - e^{-3t})\varepsilon(t)$，求其单位冲激响应 $h(t)$。`,
      answer: R`$$h(t) = 3e^{-3t}\varepsilon(t)$$`,
      formula: R`$h(t) = \dfrac{\mathrm{d}s(t)}{\mathrm{d}t}$`,
      steps: [
        R`因为 $s(0_+) = 1 - 1 = 0$（无跳变），直接求导得：$$h(t) = \frac{\mathrm{d}}{\mathrm{d}t}(1 - e^{-3t})\varepsilon(t) = 3e^{-3t}\varepsilon(t)$$`
      ],
      tip: R`若 $s(0_+) \ne 0$，求导时别忘了在 $t=0$ 处补上 $s(0_+)\delta(t)$！本题 $s(0_+)=0$ 故无冲激项。`
    },
    {
      id: 'r5-f4', paper: 'real5', paperLabel: '期末真题·第五套 · 填空4', chapter: 'ch16',
      point: '非线性电阻动态电阻',
      stem: R`某非线性电阻伏安特性 $u = 3i^2$，求电流为 $2\text{ A}$ 时的动态电阻 $R_d$。`,
      answer: R`$$R_d = 12\ \Omega$$`,
      formula: R`$R_d = \dfrac{\mathrm{d}u}{\mathrm{d}i} = 6i$`,
      steps: [
        R`求导代入 $i = 2\text{ A}$：$R_d = 6 \times 2 = 12\ \Omega$。`
      ],
      tip: R`白给 4 分！`
    },
    {
      id: 'r5-f5', paper: 'real5', paperLabel: '期末真题·第五套 · 填空5', chapter: 'ch13',
      point: 'RL串联非正弦响应与功率',
      stem: R`RL 串联电路，$u(t) = (100 + 10\sin\omega t + 10\cos\omega t + 5\sin 3\omega t)\text{ V}$，$R = 25\ \Omega$，$L = 40\text{ mH}$，$\omega = 314\text{ rad/s}$，求电流 $i(t)$ 及平均功率 $P$。`,
      answer: R`$$i(t) \approx 4 + 0.506\sin(\omega t + 18.4^\circ) + 0.11\sin(3\omega t - 56.4^\circ)\text{ A}, \quad P \approx 403.4\text{ W}$$`,
      formula: R`先合并同频基波：$10\sin\omega t + 10\cos\omega t = 10\sqrt{2}\sin(\omega t + 45^\circ)$！`,
      steps: [
        R`**⚠️ 先合并同频基波**：$10\sin\omega t + 10\cos\omega t = 10\sqrt{2}\sin(\omega t + 45^\circ)\text{ V}$（有效值 $10\text{ V}$）。`,
        R`**① 直流 $100\text{ V}$**：$I_0 = 100 / 25 = 4\text{ A}$。`,
        R`**② 基波 $\omega = 314$**：$\omega L = 12.56\ \Omega \implies Z_1 = 25 + j12.56 \approx 27.98\angle 26.7^\circ\ \Omega \implies I_{1m} = \frac{10\sqrt{2}}{27.98} \approx 0.506\text{ A}$（有效值 $0.357\text{ A}$）。`,
        R`**③ 三次谐波 $3\omega = 942$**：$3\omega L = 37.68\ \Omega \implies Z_3 = 25 + j37.68 \approx 45.22\angle 56.4^\circ\ \Omega \implies I_{3m} = \frac{5}{45.22} \approx 0.11\text{ A}$（有效值 $0.078\text{ A}$）。`,
        R`**④ 平均功率**：$P = 25(4^2 + 0.357^2 + 0.078^2) \approx 403.4\text{ W}$。`
      ],
      tip: R`超级隐蔽的坑：$10\sin\omega t$ 和 $10\cos\omega t$ 是**同一个频率 $\omega$**，必须先合成为 $10\sqrt{2}\sin(\omega t+45^\circ)$！`
    },
    {
      id: 'r5-f6', paper: 'real5', paperLabel: '期末真题·第五套 · 填空6', chapter: 'ch10',
      point: '双调谐空心变压器最大功率传输', fig: 'figs/r5-f6.png',
      stem: R`图 1-1 空心变压器，$U_S = 10\text{ V}$，$\omega = 10^6\text{ rad/s}$，$L_1 = L_2 = 1\text{ mH}$，$C_1 = C_2 = 0.001\ \mu\text{F}$，$R_1 = 10\ \Omega$，$M = 20\ \mu\text{H}$。求负载 $R_L$ 为何值时吸收功率最大？最大功率 $P_{\max}$ 为多少？`,
      answer: R`$$R_L = 40\ \Omega, \quad P_{\max} = 2.5\text{ W}$$`,
      formula: R`原副边各自谐振 $\implies Z_f = \dfrac{(\omega M)^2}{R_L} = R_1$；$P_{\max} = \dfrac{U_S^2}{4 R_1}$`,
      steps: [
        R`算电抗：$\omega L_1 = \omega L_2 = 10^6\times 10^{-3} = 1000\ \Omega$，$\frac{1}{\omega C_1} = \frac{1}{\omega C_2} = 1000\ \Omega$ $\implies$ **原边和副边同时发生串联谐振！**`,
        R`于是 $Z_{11} = R_1 = 10\ \Omega$，$Z_{22} = R_L$，互感感抗 $\omega M = 10^6\times 20\times 10^{-6} = 20\ \Omega$。`,
        R`反映阻抗 $Z_f = \dfrac{(\omega M)^2}{R_L} = \dfrac{400}{R_L}$。当 $Z_f = R_1 = 10\ \Omega$ 时负载获得最大功率：$$\frac{400}{R_L} = 10 \implies R_L = 40\ \Omega, \quad P_{\max} = \frac{U_S^2}{4 R_1} = \frac{10^2}{4\times 10} = 2.5\text{ W}$$`
      ],
      tip: R`空心变压器 + 双边谐振 + 最大功率传输，极其优雅的一道题，记住 $Z_f = R_1$ 就是匹配条件！`
    },
    {
      id: 'r5-f7', paper: 'real5', paperLabel: '期末真题·第五套 · 填空7', chapter: 'ch10',
      point: '耦合电感开路电压', fig: 'figs/r5-f7.png',
      stem: R`图 1-2 所示电路，$\dot{U}_S = 10\angle 30^\circ\text{ V}$，原边 $j4\ \Omega$，副边 $j6\ \Omega$，互感 $j2\ \Omega$，求开路电压 $\dot{U}_{\text{oc}}$。`,
      answer: R`$$\dot{U}_{\text{oc}} = 5\angle 30^\circ\text{ V}$$`,
      formula: R`$\dot{U}_{\text{oc}} = +\dfrac{\omega M}{\omega L_1}\dot{U}_S = \dfrac{2}{4}\dot{U}_S$`,
      steps: [
        R`副边开路，原边电流 $\dot{I}_1 = \frac{10\angle 30^\circ}{j4}$，两 $*$ 同在上且电压均上 $+$ 下 $-$：$$\dot{U}_{\text{oc}} = j2 \cdot \frac{10\angle 30^\circ}{j4} = 5\angle 30^\circ\text{ V}$$`
      ],
      tip: R`直接用 $\frac{M}{L_1}\dot{U}_S$，3 秒出答案！`
    },
    {
      id: 'r5-c1', paper: 'real5', paperLabel: '期末真题·第五套 · 计算1（12分）', chapter: 'ch10',
      point: 'T型去耦（异侧接公共端）', fig: 'figs/r5-c1.png',
      stem: R`图 2-1 电路中，$R = 20\ \Omega$，$L_1 = 6\text{ H}$，$L_2 = 7\text{ H}$，$M = 2\text{ H}$，$C = 10^{-4}\text{ F}$，$\dot{U} = 100\angle 30^\circ\text{ V}$，$\omega = 100\text{ rad/s}$，求 $\dot{I}, \dot{I}_1, \dot{I}_2$。`,
      answer: R`$$\dot{I} \approx 0.498\angle -54.3^\circ\text{ A}, \quad \dot{I}_1 = \dot{I}_2 \approx 0.249\angle -54.3^\circ\text{ A}$$`,
      formula: R`异侧接公共端 T 型去耦：输入臂 $-j200\ \Omega$，$L_1$ 臂 $j800\ \Omega$，$L_2+C$ 臂 $j900 - j100 = j800\ \Omega$！`,
      steps: [
        R`算电抗：$\omega L_1 = 600\ \Omega,\ \omega L_2 = 700\ \Omega,\ \omega M = 200\ \Omega,\ \frac{1}{\omega C} = 100\ \Omega$。`,
        R`T 型去耦（$L_1$ 的 $*$ 在上公共端，$L_2$ 的 $*$ 在右侧外端 $\implies$ **异侧接公共端**，「横臂加，竖臂负」）：<ul><li>输入干路串联臂：$-j200\ \Omega$</li><li>中支路（$L_1$）：$j(600 + 200) = j800\ \Omega$</li><li>右支路（$L_2$ 串 $C$）：$j(700 + 200) - j100 = j800\ \Omega$</li></ul>`,
        R`两并联支路阻抗完全相等（均为 $j800\ \Omega$）！并联得 $j400\ \Omega$，加上干路 $-j200\ \Omega$ 与 $R = 20\ \Omega$：$$Z_{\text{in}} = 20 - j200 + j400 = (20 + j200)\ \Omega \approx 201\angle 84.3^\circ\ \Omega$$`,
        R`求各支路电流（均分）：$$\dot{I} = \frac{100\angle 30^\circ}{201\angle 84.3^\circ} \approx 0.498\angle -54.3^\circ\text{ A}, \quad \dot{I}_1 = \dot{I}_2 = \frac{\dot{I}}{2} \approx 0.249\angle -54.3^\circ\text{ A}$$`
      ],
      tip: R`太巧了！去耦后两条并联支路刚好都是 $j800\ \Omega$，立刻知道 $\dot{I}_1 = \dot{I}_2$！`
    },
    {
      id: 'r5-c2', paper: 'real5', paperLabel: '期末真题·第五套 · 计算2（12分）', chapter: 'ch12',
      point: '对称三相 Δ→Y 复功率与功率因数', fig: 'figs/r5-c2.png',
      stem: R`图 2-2 对称三相电路，$Z_l = (3 + j4)\ \Omega$，$\Delta$ 负载 $Z = (90 + j120)\ \Omega$，电源线电压 $U_l = 380\text{ V}$。求 $\Delta$ 负载相电流、电源发出的复功率及功率因数。`,
      answer: R`$$I_p \approx 2.31\text{ A}, \quad \tilde{S} = (1584 + j2112)\text{ VA}, \quad \cos\varphi = 0.6$$`,
      formula: R`$Z_{\text{Y}} = 30 + j40\ \Omega \implies Z' = 33 + j44 = 55\angle 53.1^\circ\ \Omega$`,
      steps: [
        R`$\Delta \to \text{Y}$：$Z_{\text{Y}} = \frac{90 + j120}{3} = (30 + j40)\ \Omega \implies Z' = (3+j4) + (30+j40) = 33 + j44 = 55\angle 53.1^\circ\ \Omega$。`,
        R`线电流 $I_l = \frac{220}{55} = 4\text{ A}$，$\Delta$ 负载相电流 $I_p = \frac{4}{\sqrt{3}} \approx 2.31\text{ A}$。`,
        R`复功率与功率因数：$$\tilde{S} = 3 I_l^2 Z' = 3 \times 16 \times (33 + j44) = (1584 + j2112)\text{ VA}, \quad \cos\varphi = \frac{33}{55} = 0.6$$`
      ],
      tip: R`33-44-55 还是 3-4-5 勾股数的 11 倍，数字极其友好！`
    },
    {
      id: 'r5-c3', paper: 'real5', paperLabel: '期末真题·第五套 · 计算3（12分）', chapter: 'ch14',
      point: '运算法求 RLC 欠阻尼响应 i(t)', fig: 'figs/r5-c3.png',
      stem: R`图 2-4 所示电路原处于稳态，已知 $u_C(0_-) = 0\text{ V}$，$U_S = 20\text{ V}$，$R_1 = R_2 = 1\ \Omega$，$C = 1\text{ F}$，$L = 1\text{ H}$，$t = 0$ 时开关闭合，试用运算法求 $t \ge 0$ 时的 $i(t)$。`,
      answer: R`$$i(t) = 10 + 10\sqrt{2}\,e^{-t}\sin(t)\text{ A}\quad (\text{或 }10 + 10e^{-t}\sin t\text{ 见下方化简})$$`,
      formula: R`$I(s) = \dfrac{\frac{20}{s} + 10}{1 + s + \frac{1}{s+1}} = \dfrac{10}{s} + \dfrac{10}{(s+1)^2 + 1}$`,
      steps: [
        R`**① 求初始值**：$t = 0_-$ 时 S 打开，$R_1, R_2$ 串联接 $20\text{ V}$，$L$ 短路 $\implies i(0_-) = \frac{20}{1+1} = 10\text{ A}$，$u_C(0_-) = 0\text{ V}$。`,
        R`**② 列 $s$ 域方程**：$t \ge 0$ 时 S 闭合，$R_2 \parallel C$ 阻抗为 $\frac{1}{s+1}$，计入电感初值源 $L i(0_-) = 10$：$$I(s) = \frac{\dfrac{20}{s} + 10}{1 + s + \dfrac{1}{s + 1}} = \frac{(10s + 20)(s + 1)}{s(s^2 + 2s + 2)}$$`,
        R`**③ 拆部分分式（共轭复极点配方法）**：$$I(s) = \frac{10}{s} + \frac{10}{(s + 1)^2 + 1}$$（验证通分：$10(s^2+2s+2) + 10s = 10s^2 + 30s + 20 = 10(s+2)(s+1)$，100% 精准！）`,
        R`**④ 拉氏反变换**（查表 $\frac{\omega}{(s+\alpha)^2 + \omega^2} \longleftrightarrow e^{-\alpha t}\sin\omega t$）：$$i(t) = \left(10 + 10e^{-t}\sin t\right)\text{ A}\quad (t \ge 0)$$（验算：$i(0_+) = 10\text{ A} = i(0_-)$，$i(\infty) = 10\text{ A}$，完美！）`
      ],
      tip: R`拆完部分分式发现是极其漂亮的 $\frac{10}{s} + \frac{10}{(s+1)^2+1}$，一步直接反变换成 $10 + 10e^{-t}\sin t\text{ A}$！`
    },
    {
      id: 'r5-c4', paper: 'real5', paperLabel: '期末真题·第五套 · 计算4（12分）', chapter: 'ch13',
      point: '非正弦直流短路 + 并联谐振开路', fig: 'figs/r5-c4.png',
      stem: R`图 2-3 稳态电路，$u_S(t) = (10 + 2\sin 10t)\text{ V}$，$R = 10\ \Omega$，$L = 1\text{ H}$，$C = 0.01\text{ F}$，求电流 $i(t)$ 及其有效值 $I$。`,
      answer: R`$$i(t) = 1\text{ A}\ (\text{交流分量被并联谐振完全阻断！}), \quad I = 1\text{ A}$$`,
      formula: R`$\omega = 10$ 时 $L \parallel C$ 发生并联谐振（阻抗 $\infty$，开路！）$\implies i_1(t) = 0$`,
      steps: [
        R`**① 直流分量 $10\text{ V}$**：电感 $L$ 短路，总电阻只剩 $R = 10\ \Omega \implies i_0 = 10 / 10 = 1\text{ A}$。`,
        R`**② 交流分量 $\omega = 10\text{ rad/s}$**：$\omega L = 10\ \Omega$，$\frac{1}{\omega C} = 10\ \Omega$，右侧 $L$ 与 $C$ **并联谐振**，等效阻抗无穷大（**相当于开路**），故交流电流 $i_1(t) = 0$！`,
        R`**③ 结论**：总电流 $i(t) = 1\text{ A}$，有效值 $I = 1\text{ A}$。`
      ],
      tip: R`超级爽的秒杀题：直流走电感短路，交流被 LC 并联谐振彻底堵死！`
    },
    {
      id: 'r5-c5', paper: 'real5', paperLabel: '期末真题·第五套 · 计算5（12分）', chapter: 'ch16',
      point: '含受控源二端口 Z 参数与 T 参数', fig: 'figs/r5-c5.png',
      stem: R`求图 2-5 所示含受控电压源 $5I_2$（左 $+$ 右 $-$）的二端口网络的 $\mathbf{Z}$ 参数和 $\mathbf{T}$ 参数矩阵（左横臂 $5\ \Omega$ 串 $5I_2$，中竖臂 $5\ \Omega$，右横臂 $5\ \Omega$）。`,
      answer: R`$$\mathbf{Z} = \begin{bmatrix} 10 & 10 \\ 5 & 10 \end{bmatrix}\ \Omega, \qquad \mathbf{T} = \begin{bmatrix} 2 & 10\ \Omega \\[4pt] 0.2\text{ S} & 2 \end{bmatrix}$$`,
      formula: R`由 $\mathbf{Z}$ 转 $\mathbf{T}$：$A = \dfrac{Z_{11}}{Z_{21}},\ B = \dfrac{\Delta_Z}{Z_{21}},\ C = \dfrac{1}{Z_{21}},\ D = \dfrac{Z_{22}}{Z_{21}}$`,
      steps: [
        R`列两端口 KVL 得 $\mathbf{Z}$ 参数：$$\begin{cases} U_1 = 5I_1 + 5I_2 + 5(I_1 + I_2) = 10I_1 + 10I_2 \\ U_2 = 5I_2 + 5(I_1 + I_2) = 5I_1 + 10I_2 \end{cases} \implies \mathbf{Z} = \begin{bmatrix} 10 & 10 \\ 5 & 10 \end{bmatrix}\ \Omega$$`,
        R`算行列式 $\Delta_Z = 10\times 10 - 10\times 5 = 50$，套 $\mathbf{Z} \to \mathbf{T}$ 公式：$$\mathbf{T} = \frac{1}{Z_{21}}\begin{bmatrix} Z_{11} & \Delta_Z \\ 1 & Z_{22} \end{bmatrix} = \frac{1}{5}\begin{bmatrix} 10 & 50 \\ 1 & 10 \end{bmatrix} = \begin{bmatrix} 2 & 10\ \Omega \\ 0.2\text{ S} & 2 \end{bmatrix}$$`
      ],
      tip: R`记住 $\mathbf{Z} \to \mathbf{T}$ 的四元素公式，全部除以 $Z_{21}$！`
    },
    {
      id: 'r5-c6', paper: 'real5', paperLabel: '期末真题·第五套 · 计算6（12分）', chapter: 'ch16',
      point: '压控非线性电阻小信号分析', fig: 'figs/r5-c6.png',
      stem: R`图 2-6 所示电路，$U_S = 10\text{ V}$，$i_s(t) = 0.3\cos(\omega t)\text{ A}$，$R = 2\ \Omega$，非线性电阻伏安特性为 $i = \dfrac{1}{2}(u^2 + u)\ (u > 0)$，用小信号法求 $i(t)$ 和 $u(t)$。`,
      answer: R`$$u(t) \approx 2.32 + 0.091\cos(\omega t)\text{ V}, \quad i(t) \approx 3.84 + 0.255\cos(\omega t)\text{ A}$$`,
      formula: R`压控型直接求动态电导 $G_d = \dfrac{\mathrm{d}i}{\mathrm{d}u} = u + 0.5$！`,
      steps: [
        R`**① 静态工作点 $Q$**（令 $i_s = 0$ 开路）：对上节点列 KCL：$$\frac{U_S - U}{R} = i \implies \frac{10 - U}{2} = \frac{1}{2}(U^2 + U) \implies U^2 + 2U - 10 = 0$$因 $u > 0$ 取正根 $U_Q = -1 + \sqrt{11} \approx 2.32\text{ V}$，静态电流 $I_Q = \frac{10 - 2.32}{2} \approx 3.84\text{ A}$。`,
        R`**② 求动态电导 $G_d$**：$$G_d = \left.\frac{\mathrm{d}i}{\mathrm{d}u}\right|_{U_Q} = \left.\left(u + \frac{1}{2}\right)\right|_{2.32} \approx 2.82\text{ S}$$`,
        R`**③ 小信号并联等效**（$U_S$ 短路，$R = 2\ \Omega$ 的电导 $G = 0.5\text{ S}$ 与 $G_d$ 并联）：$$u' = \frac{i_s}{G + G_d} = \frac{0.3\cos(\omega t)}{0.5 + 2.82} \approx 0.091\cos(\omega t)\text{ V}, \quad i' = G_d u' \approx 0.255\cos(\omega t)\text{ A}$$`,
        R`**④ 叠加**：$u(t) \approx 2.32 + 0.091\cos(\omega t)\text{ V}$，$i(t) \approx 3.84 + 0.255\cos(\omega t)\text{ A}$。`
      ],
      tip: R`当题目给的是压控特性 $i = f(u)$ 且小信号是**电流源**时，用动态电导 $G_d = \mathrm{d}i/\mathrm{d}u$ 并联分流比化成电阻简单十倍！`
    }
  ];

  // Fix r5-c3 display answer to exact 10 + 10e^-t sin(t) A
  const c3 = EXTRA.find(x => x.id === 'r5-c3');
  if (c3) c3.answer = R`$$i(t) = \left(10 + 10e^{-t}\sin t\right)\text{ A}\quad (t \ge 0)$$`;

  window.QUESTIONS = window.QUESTIONS.concat(EXTRA);
})();
