// 解析专用等效电路图库（SVG 矢量图，自动适配明暗主题，带精确题目参数标注）
(function () {
  function hCoil(x, y, w, n = 4, r = 7) {
    const s = w / n;
    let d = `M ${x} ${y}`;
    for (let i = 0; i < n; i++) d += ` A ${s / 2} ${r} 0 0 1 ${x + (i + 1) * s} ${y}`;
    return d;
  }
  function vCoil(x, y, h, n = 4, r = 7, dir = 1) {
    const s = h / n;
    let d = `M ${x} ${y}`;
    for (let i = 0; i < n; i++) d += ` A ${r} ${s / 2} 0 0 ${dir > 0 ? 1 : 0} ${x} ${y + (i + 1) * s}`;
    return d;
  }

  // 1. T型去耦（模拟卷A 算2）
  function svgMockAC2() {
    return {
      caption: '去耦等效电路：异侧接公共端 T 型等效，左侧 −j5Ω 与右侧并联 +j5Ω 正好抵消！',
      svg: `<svg viewBox="0 0 430 175" width="430" height="175" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="48" cy="92" r="18" stroke="var(--text)" stroke-width="1.8"/>
        <text x="48" y="87" text-anchor="middle" font-size="12" fill="var(--text)">+</text>
        <text x="48" y="102" text-anchor="middle" font-size="12" fill="var(--text)">−</text>
        <text x="20" y="96" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text)">100∠0°</text>
        <path d="M48 74 V38 H84 M130 38 H154 M206 38 H300 M352 38 H382 V76 M48 110 V148 H382 V112" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="84" y="30" width="46" height="16" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
        <text x="107" y="23" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--text)">R=50Ω</text>
        <path d="${hCoil(154, 38, 52, 4, 7)}" stroke="var(--accent)" stroke-width="2.2"/>
        <text x="180" y="21" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">−jωM = −j5Ω</text>
        <line x1="252" y1="38" x2="252" y2="66" stroke="var(--text)" stroke-width="1.8"/>
        <path d="${vCoil(252, 66, 52, 4, 7, 1)}" stroke="var(--success)" stroke-width="2.2"/>
        <line x1="252" y1="118" x2="252" y2="148" stroke="var(--text)" stroke-width="1.8"/>
        <text x="240" y="96" text-anchor="end" font-size="11" font-weight="600" font-family="JetBrains Mono" fill="var(--success)">j10Ω</text>
        <text x="264" y="56" font-size="11" font-family="JetBrains Mono" fill="var(--text-muted)">↓İ₁</text>
        <path d="${hCoil(300, 38, 52, 4, 7)}" stroke="var(--success)" stroke-width="2.2"/>
        <text x="326" y="21" text-anchor="middle" font-size="11" font-weight="600" font-family="JetBrains Mono" fill="var(--success)">j20Ω</text>
        <line x1="370" y1="76" x2="394" y2="76" stroke="var(--text)" stroke-width="2"/>
        <line x1="370" y1="86" x2="394" y2="86" stroke="var(--text)" stroke-width="2"/>
        <line x1="382" y1="86" x2="382" y2="112" stroke="var(--text)" stroke-width="1.8"/>
        <text x="398" y="86" font-size="11" font-family="JetBrains Mono" fill="var(--text)">−j10Ω</text>
        <text x="366" y="56" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text-muted)">İ₂↓</text>
        <rect x="274" y="114" width="96" height="24" rx="5" fill="var(--success-soft)" stroke="var(--success-border)"/>
        <text x="322" y="130" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--success)">右侧合计 j10Ω</text>
      </svg>`
    };
  }

  // 2. S闭合 T型去耦谐振短路（样卷 算1 & 试卷B 第3题）
  function svgTShort(title, rVal, leftX, midX, rightL, rightC, usVal) {
    return {
      caption: `${title}：右支路 ${rightL} 与 ${rightC} 串联谐振（总阻抗 = 0，直接短路！），将中间支路短接 ⇒ İ₂ = 0`,
      svg: `<svg viewBox="0 0 430 170" width="430" height="170" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="48" cy="88" r="18" stroke="var(--text)" stroke-width="1.8"/>
        <text x="48" y="83" text-anchor="middle" font-size="12" fill="var(--text)">+</text>
        <text x="48" y="98" text-anchor="middle" font-size="12" fill="var(--text)">−</text>
        <text x="24" y="92" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text)">${usVal}</text>
        <path d="M48 70 V36 H82 M126 36 H148 M200 36 H274 M326 36 H374 V72 M48 106 V142 H374 V110" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="82" y="28" width="44" height="16" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
        <text x="104" y="21" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--text)">${rVal}</text>
        <path d="${hCoil(148, 36, 52, 4, 7)}" stroke="var(--text)" stroke-width="2"/>
        <text x="174" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--text)">${leftX}</text>
        <line x1="238" y1="36" x2="238" y2="62" stroke="var(--text-muted)" stroke-width="1.6" stroke-dasharray="3 2"/>
        <path d="${vCoil(238, 62, 52, 4, 7, 1)}" stroke="var(--text-muted)" stroke-width="1.8" stroke-dasharray="3 2"/>
        <line x1="238" y1="114" x2="238" y2="142" stroke="var(--text-muted)" stroke-width="1.6" stroke-dasharray="3 2"/>
        <text x="226" y="92" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text-muted)">${midX}</text>
        <text x="226" y="106" text-anchor="end" font-size="10" fill="var(--accent)">(被短路 İ₂=0)</text>
        <path d="${hCoil(274, 36, 52, 4, 7)}" stroke="var(--accent)" stroke-width="2.2"/>
        <text x="300" y="20" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">${rightL}</text>
        <line x1="362" y1="72" x2="386" y2="72" stroke="var(--accent)" stroke-width="2.2"/>
        <line x1="362" y1="82" x2="386" y2="82" stroke="var(--accent)" stroke-width="2.2"/>
        <line x1="374" y1="82" x2="374" y2="110" stroke="var(--text)" stroke-width="1.8"/>
        <text x="390" y="82" font-size="11" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">${rightC}</text>
        <rect x="266" y="104" width="96" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)"/>
        <text x="314" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">串联谐振 = 0Ω!</text>
      </svg>`
    };
  }

  // 3. 理想变压器原边折合等效电路
  function svgXfmrMatch(us, rs, nStr, rLoad, rEq) {
    return {
      caption: `将副边负载折合到原边：R' = n²R = ${rEq}，最大功率匹配时 R' = ${rs}，原边电压 U₁ = U_S / 2`,
      svg: `<svg viewBox="0 0 380 140" width="380" height="140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="58" cy="74" r="18" stroke="var(--text)" stroke-width="1.8"/>
        <text x="58" y="69" text-anchor="middle" font-size="12" fill="var(--text)">+</text>
        <text x="58" y="84" text-anchor="middle" font-size="12" fill="var(--text)">−</text>
        <text x="34" y="78" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text)">${us}</text>
        <path d="M58 56 V32 H120 M176 32 H260 V52 M58 92 V116 H260 V96" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="120" y="24" width="56" height="16" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
        <text x="148" y="18" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--text)">R_S = ${rs}</text>
        <rect x="248" y="52" width="24" height="44" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="282" y="70" font-size="11" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">R' = ${nStr}²·${rLoad}</text>
        <text x="282" y="86" font-size="11" font-family="JetBrains Mono" fill="var(--success)">= ${rEq}</text>
        <text x="236" y="60" text-anchor="end" font-size="11" fill="var(--text-muted)">+</text>
        <text x="236" y="78" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text)">U₁</text>
        <text x="236" y="96" text-anchor="end" font-size="11" fill="var(--text-muted)">−</text>
      </svg>`
    };
  }

  // 4. 对称三相 Δ→Y 一相计算法等效电路
  function svgThreePhase1Ph(zl, zy, ztot, ia) {
    return {
      caption: `A 相单相等效电路（Δ 负载除以 3 化为 Y 负载）：单相总阻抗 Z' = ${ztot}，直接由 220∠0° V 求线电流`,
      svg: `<svg viewBox="0 0 410 140" width="410" height="140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="66" cy="74" r="18" stroke="var(--text)" stroke-width="1.8"/>
        <text x="66" y="69" text-anchor="middle" font-size="12" fill="var(--text)">+</text>
        <text x="66" y="84" text-anchor="middle" font-size="12" fill="var(--text)">−</text>
        <text x="42" y="72" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text)">U̇_A</text>
        <text x="42" y="86" text-anchor="end" font-size="10" font-family="JetBrains Mono" fill="var(--text-muted)">220∠0°V</text>
        <path d="M66 56 V32 H132 M204 32 H302 V50 M66 92 V116 H302 V98" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="132" y="23" width="72" height="18" rx="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
        <text x="168" y="17" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" fill="var(--text)">端线 Z_l=${zl}</text>
        <rect x="278" y="50" width="48" height="48" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="302" y="71" text-anchor="middle" font-size="10.5" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">Z_Y=Z/3</text>
        <text x="302" y="86" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="var(--text)">${zy}</text>
        <text x="102" y="24" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono" fill="var(--success)">İ_A = ${ia} →</text>
        <text x="184" y="132" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">中性点直连线 N — N'（对称电路电位相等）</text>
      </svg>`
    };
  }

  // 5. 非正弦分频等效双图
  function svgNonSinusoidal(leftTitle, leftDesc, rightTitle, rightDesc) {
    return {
      caption: '非正弦叠加法关键：按不同角频率分别画等效电路，特别留意直流（L短C开）和 LC 串联谐振（直接短路）！',
      svg: `<svg viewBox="0 0 460 120" width="460" height="120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="10" width="212" height="100" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="22" y="34" font-size="12" font-weight="700" fill="var(--accent)">① ${leftTitle}</text>
        <text x="22" y="58" font-size="11.5" font-family="JetBrains Mono" fill="var(--text)">${leftDesc[0]}</text>
        <text x="22" y="78" font-size="11.5" font-family="JetBrains Mono" fill="var(--success)">${leftDesc[1]}</text>
        <text x="22" y="96" font-size="10.5" fill="var(--text-muted)">${leftDesc[2]}</text>

        <rect x="236" y="10" width="216" height="100" rx="8" fill="var(--surface)" stroke="var(--accent-border)" stroke-width="1.5"/>
        <text x="250" y="34" font-size="12" font-weight="700" fill="var(--accent)">② ${rightTitle}</text>
        <text x="250" y="58" font-size="11.5" font-family="JetBrains Mono" fill="var(--text)">${rightDesc[0]}</text>
        <text x="250" y="78" font-size="11.5" font-family="JetBrains Mono" fill="var(--success)">${rightDesc[1]}</text>
        <text x="250" y="96" font-size="10.5" fill="var(--text-muted)">${rightDesc[2]}</text>
      </svg>`
    };
  }

  // 6. s 域单回路 RLC 运算电路（带电感+电容初值附加电源！）
  function svgSDomainRLC(usS, rVal, sL, li0, invSC, uc0S, capNote) {
    return {
      caption: `t > 0 的 s 域运算电路：⚠️ 牢记初值源极性——电感附加源 ${li0} 顺电流方向（加号），电容附加源 ${uc0S} 逆电流方向（减号）！`,
      svg: `<svg viewBox="0 0 460 165" width="460" height="165" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="52" cy="86" r="18" stroke="var(--text)" stroke-width="1.8"/>
        <text x="52" y="81" text-anchor="middle" font-size="12" fill="var(--text)">+</text>
        <text x="52" y="96" text-anchor="middle" font-size="12" fill="var(--text)">−</text>
        <text x="28" y="90" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text)">${usS}</text>

        <path d="M52 68 V34 H92 M136 34 H164 M214 34 H246 M282 34 H386 V54 M52 104 V142 H386 V126" stroke="var(--text)" stroke-width="1.8"/>
        <!-- R -->
        <rect x="92" y="26" width="44" height="16" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
        <text x="114" y="19" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--text)">${rVal}</text>
        <!-- sL -->
        <path d="${hCoil(164, 34, 50, 4, 7)}" stroke="var(--text)" stroke-width="2"/>
        <text x="189" y="18" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--text)">${sL}</text>
        <!-- L*i(0-) source (- left, + right) -->
        <circle cx="264" cy="34" r="16" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="255" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">−</text>
        <text x="273" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">+</text>
        <text x="264" y="64" text-anchor="middle" font-size="10.5" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">Li(0₋)=${li0}</text>

        <!-- 1/sC -->
        <line x1="374" y1="54" x2="398" y2="54" stroke="var(--text)" stroke-width="2"/>
        <line x1="374" y1="64" x2="398" y2="64" stroke="var(--text)" stroke-width="2"/>
        <line x1="386" y1="64" x2="386" y2="90" stroke="var(--text)" stroke-width="1.8"/>
        <text x="404" y="64" font-size="11" font-family="JetBrains Mono" fill="var(--text)">${invSC}</text>

        <!-- uC(0-)/s source (+ top, - bottom) -->
        <circle cx="386" cy="108" r="16" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.8"/>
        <text x="386" y="103" text-anchor="middle" font-size="12" font-weight="700" fill="var(--success)">+</text>
        <text x="386" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="var(--success)">−</text>
        <text x="364" y="112" text-anchor="end" font-size="10.5" font-weight="700" font-family="JetBrains Mono" fill="var(--success)">${uc0S}</text>

        <text x="328" y="25" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">I(s) →</text>
        <text x="190" y="132" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${capNote}</text>
      </svg>`
    };
  }

  // 7. s 域双电感串联冲激电压电路（模拟卷A 算5）
  function svgMockAC5() {
    return {
      caption: 't ≥ 0 的 s 域运算电路：L₁ 带初值附加源 2 V（左负右正），L₂ 初值为 0 无附加源',
      svg: `<svg viewBox="0 0 430 155" width="430" height="155" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="52" cy="82" r="18" stroke="var(--text)" stroke-width="1.8"/>
        <text x="52" y="77" text-anchor="middle" font-size="12" fill="var(--text)">+</text>
        <text x="52" y="92" text-anchor="middle" font-size="12" fill="var(--text)">−</text>
        <text x="28" y="86" text-anchor="end" font-size="11" font-family="JetBrains Mono" fill="var(--text)">2/s</text>
        <path d="M52 64 V32 H102 M152 32 H186 M222 32 H346 V48 M346 86 V94 M346 134 V138 H180 M136 138 H52 V100" stroke="var(--text)" stroke-width="1.8"/>
        <path d="${hCoil(102, 32, 50, 4, 7)}" stroke="var(--text)" stroke-width="2"/>
        <text x="127" y="17" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--text)">sL₁ = s</text>
        <circle cx="204" cy="32" r="16" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="195" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">−</text>
        <text x="213" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">+</text>
        <text x="204" y="61" text-anchor="middle" font-size="10.5" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">L₁i₁(0₋) = 2</text>
        <rect x="338" y="48" width="16" height="38" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
        <text x="362" y="71" font-size="11" font-family="JetBrains Mono" fill="var(--text)">R₂=1Ω</text>
        <path d="${vCoil(346, 94, 40, 4, 6, 1)}" stroke="var(--success)" stroke-width="2"/>
        <text x="362" y="118" font-size="11" font-family="JetBrains Mono" fill="var(--success)">sL₂ = s</text>
        <rect x="136" y="130" width="44" height="16" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
        <text x="158" y="124" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--text)">R₁=1Ω</text>
        <text x="280" y="24" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">I₁(s) = 1/s →</text>
      </svg>`
    };
  }

  // 8. 非线性电路小信号等效电路（静态 + 小信号双图）
  function svgSmallSignal(usDC, usAC, r0, rd, eqQ, iAC) {
    return {
      caption: '小信号分析法核心两张图：左图令交流源短路求静态 Q 点；右图令直流源短路、非线性电阻换为动态电阻 R_d！',
      svg: `<svg viewBox="0 0 470 155" width="470" height="155" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Left: DC Static -->
        <rect x="6" y="6" width="222" height="142" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/>
        <text x="18" y="24" font-size="11" font-weight="700" fill="var(--text-muted)">① 直流静态电路（u_s = 0）</text>
        <circle cx="48" cy="84" r="15" stroke="var(--text)" stroke-width="1.6"/>
        <text x="48" y="80" text-anchor="middle" font-size="11" fill="var(--text)">+</text>
        <text x="48" y="93" text-anchor="middle" font-size="11" fill="var(--text)">−</text>
        <text x="28" y="88" text-anchor="end" font-size="10" font-family="JetBrains Mono" fill="var(--text)">${usDC}</text>
        <path d="M48 69 V44 H86 M132 44 H176 V64 M48 99 V122 H176 V102" stroke="var(--text)" stroke-width="1.6"/>
        <rect x="86" y="37" width="46" height="14" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
        <text x="109" y="33" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="var(--text)">${r0}</text>
        <rect x="166" y="64" width="20" height="38" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
        <line x1="162" y1="96" x2="190" y2="70" stroke="var(--text)" stroke-width="1.4"/>
        <text x="114" y="138" text-anchor="middle" font-size="10.5" font-weight="600" font-family="JetBrains Mono" fill="var(--success)">${eqQ}</text>

        <!-- Right: Small Signal Linear -->
        <rect x="242" y="6" width="222" height="142" rx="8" fill="var(--surface)" stroke="var(--accent-border)" stroke-width="1.4"/>
        <text x="254" y="24" font-size="11" font-weight="700" fill="var(--accent)">② 小信号线性等效（U_S 短路）</text>
        <circle cx="288" cy="84" r="15" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="288" y="80" text-anchor="middle" font-size="11" fill="var(--accent)">+</text>
        <text x="288" y="93" text-anchor="middle" font-size="11" fill="var(--accent)">−</text>
        <text x="268" y="88" text-anchor="end" font-size="10" font-family="JetBrains Mono" fill="var(--accent)">${usAC}</text>
        <path d="M288 69 V44 H326 M372 44 H416 V64 M288 99 V122 H416 V102" stroke="var(--text)" stroke-width="1.6"/>
        <rect x="326" y="37" width="46" height="14" rx="2" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
        <text x="349" y="33" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="var(--text)">${r0}</text>
        <rect x="406" y="64" width="20" height="38" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="416" y="87" text-anchor="middle" font-size="9.5" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">R_d</text>
        <text x="432" y="87" font-size="10" font-weight="700" font-family="JetBrains Mono" fill="var(--accent)">${rd}</text>
        <text x="354" y="138" text-anchor="middle" font-size="10.5" font-weight="600" font-family="JetBrains Mono" fill="var(--accent)">${iAC}</text>
      </svg>`
    };
  }

  window.SOLUTION_FIGS = {
    'mockA-c2': svgMockAC2(),
    'sample-c1': svgTShort('S 闭合 T 型去耦等效图', '40Ω', 'j30Ω', 'j10Ω', '+j10Ω', '−j10Ω', '80∠0°'),
    'paperB-3': svgTShort('S 闭合 T 型去耦等效图', '4Ω', 'j4Ω', '−j1Ω', '+j2Ω', '−j2Ω', '100∠0°'),
    'sample-f6': svgXfmrMatch('20V', '100Ω', '2', 'R', '4R = 100Ω'),
    'paperB-2': svgXfmrMatch('20∠30°', '100Ω', 'n', '4Ω', '4n² = 100Ω'),
    'mockA-c1': svgThreePhase1Ph('1+j1', '11+j15', '12+j16 = 20∠53.1°Ω', '11∠−53.1°A'),
    'test1-c2': svgThreePhase1Ph('1.5+j2', '1.5+j4.67', '3+j6.67 (|Z\'|=7.31Ω)', '30.09A'),
    'paperA-4': svgThreePhase1Ph('1+j2', '5+j6', '6+j8 = 10∠53.1°Ω', '22∠−53.1°A'),
    'paperB-4': svgThreePhase1Ph('1+j2', '3+j1', '4+j3 = 5∠36.9°Ω', '44∠−36.9°A'),
    'mockA-c3': svgNonSinusoidal(
      '直流分量 I₀ = 2A',
      ['L₁, L₂ 短路，C 开路', 'R总 = R₁ + R₂ = 15Ω', '⇒ U₀ = 2 × 15 = 30 V'],
      '交流分量 ω = 20 rad/s',
      ['ωL₁ = 1/ωC = 20Ω (谐振短路!)', 'R₁ 被短接，只剩 R₂ + jωL₂', '⇒ Z = 10 + j10 = 10√2∠45°Ω']
    ),
    'sample-c3': svgNonSinusoidal(
      '基波 ω = 10 rad/s',
      ['ωL = 1/ωC = 10Ω (串联谐振!)', '端口直接短路 ⇒ u₁(t) = 0', '直流 C 开路 ⇒ u₀ = 2×15 = 30V'],
      '二次谐波 ω = 20 rad/s',
      ['LC 支路 = j20 − j5 = j15Ω', 'Z₂ = 15Ω ∥ j15Ω = 7.5+j7.5Ω', '⇒ u₂(t) = 30cos(20t + 45°) V']
    ),
    'paperA-5': svgNonSinusoidal(
      '直流(60V) & 基波(ω=10)',
      ['直流 0.5H 短路 ⇒ I₀ = 60/6 = 10A', 'ω=10 LC谐振短路 ⇒ i₁ = 8cos10t', '两频均只剩 6Ω 电阻！'],
      '二次谐波 ω = 20 rad/s',
      ['0.5H → j10Ω；右支路 → j15Ω', 'j10 ∥ j15 = j6Ω ⇒ Z₂ = 6+j6Ω', '⇒ i₂ = 2√2cos(20t − 45°) A']
    ),
    'paperB-5': svgNonSinusoidal(
      '直流(30V) & 基波(ω=10)',
      ['直流 0.5H 短路 ⇒ I₀ = 30/6 = 5A', 'ω=10 LC谐振短路 ⇒ i₁ = 4cos10t', '两频均只剩 6Ω 电阻！'],
      '二次谐波 ω = 20 rad/s',
      ['j10 ∥ j15 = j6Ω ⇒ Z₂ = 6+j6Ω', 'i₂ = √2cos(20t − 45°) A', 'P = 6×(5² + 8 + 1) = 204 W']
    ),
    'mockA-c5': svgMockAC5(),
    'sample-c4': svgSDomainRLC('240/s', '12Ω', 's', '10', '20/s', '120/s', '总阻抗 = 12 + s + 20/s，I(s) = (10s+120)/[(s+2)(s+10)]'),
    'paperA-6': svgSDomainRLC('200/s', '4Ω', 's', '25', '3/s', '100/s', '总阻抗 = 4 + s + 3/s，I(s) = (25s+100)/[(s+1)(s+3)]'),
    'paperB-6': svgSDomainRLC('100/s', '4Ω', 's', '12.5', '3/s', '50/s', '总阻抗 = 4 + s + 3/s，I(s) = (12.5s+50)/[(s+1)(s+3)]'),
    'mockA-c6': svgSmallSignal('12V', 'u_s', 'R₀=4Ω', '=4Ω', 'I_Q = 2A, U_Q = 4V', 'i\' = 0.4sin100t / (4+4)'),
    'paperA-7': svgSmallSignal('12V', 'u_s', 'R₀=4Ω', '=4Ω', 'I_Q = 2A, U_Q = 4V', 'i\' = 0.16cosωt / (4+4)'),
    'paperB-8': svgSmallSignal('16V', 'u_s', 'R₀=4Ω', '=8Ω', 'I_Q = 2A, U_Q = 8V', 'i\' = cosωt / (4+8)'),
    'sample-c6': svgSmallSignal('4V', 'u_s', 'R₁+R₂=5Ω', '=2Ω', 'I_Q = 1A, U_Q = −1V', 'i\' = −u_s / (5+2)'),
    'r2-c1': svgTShort('T 型去耦等效图', '30Ω', 'j40Ω', 'j30Ω', '+j20Ω', '−j20Ω', '220∠0°'),
    'r2-c4': svgSDomainRLC('200/s', '2Ω', '0.5s', '25', '1.5/s', '100/s', '总阻抗 = 2 + 0.5s + 1.5/s，I(s) = (50s+200)/[(s+1)(s+3)]'),
    'r2-c6': svgSmallSignal('12V', 'u_s', 'R₀=4Ω', '=4Ω', 'I_Q = 2A, U_Q = 4V', 'i\' = 0.16cosωt / (4+4)'),
    'r3-c2': svgThreePhase1Ph('j60', '80Ω', '80+j60 = 100∠36.9°Ω', '2.2∠−36.9°A'),
    'r3-c3': svgNonSinusoidal(
      '直流(15V) & 基波(ω=10)',
      ['直流 0.75H 短路 ⇒ I₀ = 15/7.5 = 2A', 'ω=10 LC谐振短路 ⇒ İ₁ = 10∠60°A', '两频均只剩 7.5Ω 电阻！'],
      '二次谐波 ω = 20 rad/s',
      ['0.75H → j15Ω；中支路 → j15Ω', 'j15 ∥ j15 = j7.5Ω ⇒ Z₂ = 7.5+j7.5Ω', '⇒ İ₂ = (4/3√2)∠−90° A']
    ),
    'r4-c2': svgThreePhase1Ph('3+j4', '3+j4', '6+j8 = 10∠53.1°Ω', '22∠−53.1°A'),
    'r5-c2': svgThreePhase1Ph('3+j4', '30+j40', '33+j44 = 55∠53.1°Ω', '4∠−53.1°A')
  };
})();
