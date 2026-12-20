// かわいい系 その1：テンテン（ハムスター）・モジモジ（くもの ねこ）・タイルン（四角い 子犬）
(() => {
  const { SOFT, G, svg, dot, big, blush, w3, sp, star, blob, tiara, frill, limb } = MB;
  const S = (inner, w = 4) => G(inner, w, SOFT);

  // ===== テンテン（カズ・数の しくみ）=====
  const C = '#FFF4CC', O = '#FFB74D', P = '#FF9EBB';
  const bead = (x, y, r, c) => S(`<ellipse cx="${x}" cy="${y}" rx="${r * 1.25}" ry="${r}" fill="${c}"/>`, 3);
  const t1 = () => svg(`<g transform="translate(0 20)">
    ${S(`<circle cx="86" cy="118" r="16" fill="${C}"/><circle cx="154" cy="118" r="16" fill="${C}"/>`)}<circle cx="86" cy="118" r="8" fill="#FFC9D9"/><circle cx="154" cy="118" r="8" fill="#FFC9D9"/>
    ${S(`<ellipse cx="102" cy="200" rx="11" ry="6" fill="${C}"/><ellipse cx="138" cy="200" rx="11" ry="6" fill="${C}"/>`)}
    ${blob(120, 160, 50, 42, C, 4, SOFT)}
    <ellipse cx="120" cy="174" rx="26" ry="18" fill="#FFFDF5"/>
    <circle cx="120" cy="130" r="5" fill="${O}"/>
    ${dot(102, 154)}${dot(138, 154)}${blush(88, 152, 168)}${w3(120, 166, SOFT, .8)}
    ${bead(120, 186, 8, '#9FD3FA')}${S(`<ellipse cx="106" cy="186" rx="7" ry="6" fill="${C}"/><ellipse cx="134" cy="186" rx="7" ry="6" fill="${C}"/>`, 3)}</g>`);
  const t2 = () => svg(`<g transform="translate(0 6)">
    ${S(`<path d="M182 186 q16 -4 14 -18" fill="none"/>`)}
    ${S(`<circle cx="76" cy="96" r="20" fill="${C}"/><circle cx="164" cy="96" r="20" fill="${C}"/>`)}<circle cx="76" cy="96" r="10" fill="#FFC9D9"/><circle cx="164" cy="96" r="10" fill="#FFC9D9"/>
    ${S(`<path d="M164 76 L150 66 L152 84 Z M164 76 L178 68 L176 86 Z" fill="${P}"/><circle cx="164" cy="76" r="5" fill="#FFD1DF"/>`, 3)}
    ${S(`<ellipse cx="98" cy="216" rx="14" ry="7" fill="${C}"/><ellipse cx="142" cy="216" rx="14" ry="7" fill="${C}"/>`)}
    ${blob(120, 152, 66, 62, C, 4, SOFT)}
    <ellipse cx="120" cy="176" rx="36" ry="30" fill="#FFFDF5"/>
    <circle cx="120" cy="108" r="6" fill="${O}"/>
    ${big(98, 140, 8)}${big(142, 140, 8)}${blush(78, 162, 162, 14)}${w3(120, 160, SOFT, .9)}
    <path d="M78 180 Q120 204 162 180" fill="none" stroke="${SOFT}" stroke-width="3"/>
    ${bead(94, 188, 7, '#FF9EBB')}${bead(120, 194, 8, '#FFE27A')}${bead(146, 188, 7, '#8FDDB0')}
    ${S(`<ellipse cx="62" cy="168" rx="11" ry="9" fill="${C}"/><ellipse cx="178" cy="168" rx="11" ry="9" fill="${C}"/>`)}
    ${sp(36, 60, 8)}${sp(208, 132, 7, '#FFC9D9')}</g>`);
  const t3 = () => svg(`
    ${sp(24, 44, 10)}${sp(214, 36, 8, '#FFC9D9')}${sp(20, 176, 7, '#B8EBCF')}
    ${S(`<circle cx="70" cy="78" r="24" fill="${C}"/><circle cx="170" cy="78" r="24" fill="${C}"/>`)}<circle cx="70" cy="78" r="12" fill="#FFC9D9"/><circle cx="170" cy="78" r="12" fill="#FFC9D9"/>
    ${frill(120, 196, 66, '#FFE3A3')}
    <circle cx="86" cy="214" r="3" fill="#fff"/><circle cx="120" cy="222" r="3" fill="#fff"/><circle cx="154" cy="214" r="3" fill="#fff"/>
    ${blob(120, 144, 76, 66, C, 4, SOFT)}
    <ellipse cx="120" cy="172" rx="42" ry="30" fill="#FFFDF5"/>
    ${tiara(120, 80)}
    ${big(96, 132, 10)}${big(144, 132, 10)}
    <path d="M82 120 l-6 -4 M86 116 l-4 -6 M158 120 l6 -4 M154 116 l4 -6" stroke="#3A2350" stroke-width="2.5" stroke-linecap="round"/>
    ${blush(76, 164, 154, 14)}${w3(120, 154, SOFT, .9)}
    ${bead(96, 182, 7, '#FF9EBB')}${bead(120, 188, 8, '#FFE27A')}${bead(144, 182, 7, '#8FDDB0')}
    ${S(`<path d="M186 160 L206 104" fill="none"/>`)}${S(`<ellipse cx="186" cy="162" rx="12" ry="10" fill="${C}"/><ellipse cx="54" cy="164" rx="12" ry="10" fill="${C}"/>`)}
    ${S(`<circle cx="208" cy="92" r="18" fill="#FFE27A"/>`)}<text x="208" y="99" text-anchor="middle" font-size="18" font-weight="900" fill="${SOFT}" font-family="Hiragino Maru Gothic ProN">10</text>`);
  MON.tenten = { name: ['テンテン', 'テンダマ', 'テンプリン'], type: 'A', style: 'cute', group: '数の しくみ・分数と 小数', draw: [t1, t2, t3] };

  // ===== モジモジ（カズ・計算の きまり・文字の 式・約数と 倍数）=====
  const L = '#F4EEFF', LV = '#B9A3F0';
  const cloud = (cx, cy, rx, ry, fill) => { let d = '', n = 9; for (let i = 0; i <= n; i++) { const a = Math.PI + i / n * Math.PI * 2; const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; d += i ? ` Q${(cx + Math.cos(a - Math.PI / n) * rx * 1.18).toFixed(1)} ${(cy + Math.sin(a - Math.PI / n) * ry * 1.18).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}` : `M${x.toFixed(1)} ${y.toFixed(1)}`; } return S(`<path d="${d}Z" fill="${fill}"/>`); };
  const letter = (x, y, t, s, c = LV) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="900" font-style="italic" fill="${c}" font-family="Georgia,serif">${t}</text>`;
  const ears = (x1, x2, y, s = 1) => S(`<path d="M${x1 - 14 * s} ${y + 10} L${x1 - 4 * s} ${y - 22 * s} L${x1 + 14 * s} ${y + 2} Z" fill="${L}"/><path d="M${x2 + 14 * s} ${y + 10} L${x2 + 4 * s} ${y - 22 * s} L${x2 - 14 * s} ${y + 2} Z" fill="${L}"/>`) + `<path d="M${x1 - 6 * s} ${y + 4} L${x1 - 2 * s} ${y - 12 * s} L${x1 + 6 * s} ${y + 2} Z M${x2 + 6 * s} ${y + 4} L${x2 + 2 * s} ${y - 12 * s} L${x2 - 6 * s} ${y + 2} Z" fill="#FFC9D9"/>`;
  const j1 = () => svg(`<g transform="translate(0 22)">
    ${ears(92, 148, 116)}${cloud(120, 160, 56, 42, L)}
    ${letter(120, 194, 'x', 24)}
    ${dot(104, 152)}${dot(136, 152)}${blush(90, 150, 166)}${w3(120, 164, SOFT, .8)}</g>`);
  // 2：モジベレー（立ち上がった ねこ。くもは えりまきと しっぽに）
  const j2 = () => svg(`
    ${letter(36, 66, 'a', 28, '#FF9EBB')}${letter(208, 58, 'b', 28, '#8FDDB0')}
    ${cloud(186, 170, 26, 20, L)}${S(`<path d="M150 196 Q176 196 180 184" fill="none" stroke-width="10"/>`)}<path d="M150 196 Q176 196 180 184" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/>
    ${S(`<ellipse cx="102" cy="222" rx="14" ry="8" fill="${L}"/><ellipse cx="138" cy="222" rx="14" ry="8" fill="${L}"/>
      <path d="M90 150 Q84 220 120 220 Q156 220 150 150 Z" fill="${L}"/>`)}
    ${letter(120, 204, 'x', 26)}
    ${limb('M92 168 Q72 178 70 196', 12, L, SOFT)}${limb('M148 164 Q170 156 178 132', 12, L, SOFT)}
    ${S(`<path d="M178 132 L204 84" fill="none" stroke-width="10"/>`)}<path d="M178 132 L204 84" stroke="#FFE27A" stroke-width="5" stroke-linecap="round"/>${S(`<path d="M204 84 L208 72 L212 88 Z" fill="#FFC9D9"/>`, 3)}
    ${cloud(120, 150, 52, 20, '#FFFFFF')}
    ${ears(88, 152, 58, 1.2)}
    ${S(`<ellipse cx="120" cy="100" rx="50" ry="44" fill="${L}"/>`)}
    ${S(`<path d="M74 72 Q120 28 166 72 Q120 58 74 72 Z" fill="#FF9EBB"/><circle cx="120" cy="40" r="6" fill="#FF9EBB"/>`)}
    ${big(102, 102, 7.5)}${big(138, 102, 7.5)}${blush(86, 154, 120, 11)}${w3(120, 120, SOFT, .85)}`);
  const j3 = () => svg(`
    <path d="M14 200 A106 106 0 0 1 226 200" fill="none" stroke="#FFB3C7" stroke-width="10"/><path d="M26 200 A94 94 0 0 1 214 200" fill="none" stroke="#FFE27A" stroke-width="10"/><path d="M38 200 A82 82 0 0 1 202 200" fill="none" stroke="#A8E6C3" stroke-width="10"/>
    ${letter(26, 120, 'a', 26, '#FF9EBB')}${letter(214, 112, 'b', 26, '#6FC79A')}${letter(120, 30, 'x', 28, LV)}
    ${ears(80, 160, 70, 1.35)}${cloud(120, 146, 82, 70, L)}
    ${S(`<path d="M150 64 l6 12 l13 1 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -1 z" fill="#FFE27A"/>`, 3)}
    ${big(96, 136, 10)}${big(144, 136, 10)}
    <path d="M82 124 l-6 -4 M86 120 l-4 -6 M158 124 l6 -4 M154 120 l4 -6" stroke="#3A2350" stroke-width="2.5" stroke-linecap="round"/>
    ${blush(76, 164, 158, 14)}${w3(120, 160, SOFT, .9)}
    ${letter(120, 200, "x", 22)}
    ${sp(206, 176, 9)}${sp(34, 64, 8, '#FFC9D9')}`);
  MON.moji = { name: ['モジモジ', 'モジベレー', 'モジレインボー'], type: 'A', style: 'cute', group: 'きまり・文字の 式・約数と 倍数', draw: [j1, j2, j3] };

  // ===== タイルン（カタチ・面積）=====
  const M = '#E8FAF1', MD = '#8FDDB0', PK = '#FFB3C7';
  const sq = (x, y, w, h, r, fill) => S(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`);
  const check = (x, y, s, n, a = '#FFD1DF', b = '#fff') => { let o = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) o += `<rect x="${x + i * s}" y="${y + j * s}" width="${s}" height="${s}" fill="${(i + j) % 2 ? a : b}"/>`; return o; };
  const ear = (x, y, flip, s = 1) => S(`<path d="M${x} ${y} Q${x + flip * 30 * s} ${y - 6} ${x + flip * 30 * s} ${y + 34 * s} Q${x + flip * 14 * s} ${y + 40 * s} ${x + flip * 4} ${y + 20 * s} Z" fill="${PK}"/>`);
  const i1 = () => svg(`<g transform="translate(0 22)">
    ${S(`<path d="M168 168 q16 -4 18 -18" fill="none"/>`)}
    ${S(`<ellipse cx="98" cy="200" rx="11" ry="6" fill="${M}"/><ellipse cx="142" cy="200" rx="11" ry="6" fill="${M}"/>`)}
    ${sq(70, 112, 100, 86, 30, M)}
    ${check(132, 164, 9, 3, MD, M)}
    ${ear(76, 120, -1, .9)}${ear(164, 120, 1, .9)}
    ${dot(104, 150)}${dot(136, 150)}${blush(90, 150, 164)}<ellipse cx="120" cy="160" rx="6" ry="4" fill="${SOFT}"/>${w3(120, 168, SOFT, .7)}</g>`);
  // 2：タイルワン（立ち上がった 子犬。四角い 頭と 体・バンダナ・ハートの しっぽ）
  const i2 = () => svg(`
    ${S(`<path d="M168 186 c12 -14 26 -2 14 10 c-6 6 -14 10 -14 10 c0 0 -8 -4 -14 -10 c-12 -12 2 -24 14 -10 Z" fill="#FF9EBB"/>`, 3)}
    ${S(`<rect x="94" y="196" width="18" height="26" rx="8" fill="${M}"/><rect x="128" y="196" width="18" height="26" rx="8" fill="${M}"/>`)}
    ${sq(80, 132, 80, 72, 22, M)}
    ${check(102, 162, 12, 3, MD, M)}
    ${limb('M84 150 Q64 164 64 184', 12, M, SOFT)}${limb('M156 150 Q176 140 184 118', 12, M, SOFT)}
    ${sq(168, 92, 32, 32, 7, '#FFE9A3')}<path d="M184 92 V124 M168 108 H200" stroke="#F2C94C" stroke-width="3"/>
    ${S(`<path d="M82 132 L158 132 L120 166 Z" fill="#FF9EBB"/>`)}${check(110, 134, 7, 3, '#FFD1DF', '#FF9EBB')}
    ${sq(66, 44, 108, 94, 30, M)}
    ${ear(72, 52, -1, 1.1)}${ear(168, 52, 1, 1.1)}
    ${big(100, 88, 7.5)}${big(140, 88, 7.5)}${blush(82, 158, 104, 11)}<ellipse cx="120" cy="100" rx="6" ry="4" fill="${SOFT}"/>${w3(120, 108, SOFT, .8)}
    ${sp(30, 60, 8)}${sp(214, 168, 7, '#FFC9D9')}`);
  const i3 = () => svg(`
    ${sp(22, 48, 10)}${sp(218, 40, 8, '#FFC9D9')}${sp(214, 190, 8, '#B8EBCF')}
    ${S(`<path d="M34 120 L18 214 L222 214 L206 120 Z" fill="#FFD1DF"/>`)}${check(30, 180, 12, 3, '#FF9EBB', '#FFD1DF')}${check(174, 180, 12, 3, '#FF9EBB', '#FFD1DF')}
    ${frill(120, 196, 70, '#FFE9F1')}
    ${sq(44, 72, 152, 136, 46, M)}
    ${ear(50, 82, -1, 1.35)}${ear(190, 82, 1, 1.35)}
    ${S(`<path d="M92 76 L92 52 L104 64 L114 46 L126 46 L136 64 L148 52 L148 76 Z" fill="#FFE27A"/>`, 3.5)}<rect x="114" y="56" width="12" height="12" fill="#9FD3FA" stroke="${SOFT}" stroke-width="2"/>
    ${big(96, 120, 10)}${big(144, 120, 10)}
    <path d="M82 108 l-6 -4 M86 104 l-4 -6 M158 108 l6 -4 M154 104 l4 -6" stroke="#3A2350" stroke-width="2.5" stroke-linecap="round"/>
    ${blush(74, 166, 140, 14)}<ellipse cx="120" cy="134" rx="7" ry="5" fill="${SOFT}"/>${w3(120, 144, SOFT, .9)}
    ${check(102, 160, 12, 3, MD, M)}
    ${S(`<ellipse cx="50" cy="166" rx="12" ry="10" fill="${M}"/><ellipse cx="190" cy="166" rx="12" ry="10" fill="${M}"/>`)}`);
  MON.tile = { name: ['タイルン', 'タイルワン', 'タイルプリンセス'], type: 'B', style: 'cute', group: '三角形・四角形の 面積', draw: [i1, i2, i3] };
})();
