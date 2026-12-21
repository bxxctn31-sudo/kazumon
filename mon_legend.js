// ===== カズモン 第38版：伝説の 3体の 絵（カチドリオン・ギンガクジラ・チシキング）=====
//  mon_new.js の すぐ あとに 読む。
const LG = (() => {
const OL = '#2A1430';
const svg = (id, defs, b) => `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${b}</svg>`.replace(/id="(\w+)"/g, `id="lg${id}_$1"`).replace(/url\(#(\w+)\)/g, `url(#lg${id}_$1)`).replace(/href="#(\w+)"/g, `href="#lg${id}_$1"`);
const rg = (id, stops, cx = '40%', cy = '32%', r = '75%') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const lg = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const blur = (id, s) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
const P = (d, fill, w = 4, col = OL) => `<path d="${d}" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const L = (d, col, w, o = 1) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const star4 = (x, y, s, c = '#FFF8D8', o = 1) => `<path d="M${x} ${y - s} Q${x + s * .14} ${y - s * .14} ${x + s} ${y} Q${x + s * .14} ${y + s * .14} ${x} ${y + s} Q${x - s * .14} ${y + s * .14} ${x - s} ${y} Q${x - s * .14} ${y - s * .14} ${x} ${y - s}Z" fill="${c}" opacity="${o}"/>`;
const dot = (x, y, r, c = '#fff', o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
// はね 1まい（根もとが 0,0。上むきに L の 長さ。ang で 回す）
const feather = (x, y, len, wd, ang, fill, vein = '#FFF3B0', w = 3.2) => `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 0 C${wd * .7} ${-len * .25} ${wd * .55} ${-len * .78} 0 ${-len} C${-wd * .55} ${-len * .78} ${-wd * .7} ${-len * .25} 0 0Z" fill="${fill}" stroke="${OL}" stroke-width="${w}" stroke-linejoin="round"/><path d="M0 -4 L0 ${-len * .86}" stroke="${vein}" stroke-width="2" stroke-linecap="round" opacity=".85"/></g>`;
// かっこいい 目（つり目・アーモンド形）
const coolEye = (x, y, r, iris, flip = 1, glowC = '') => { const f = flip;
  return `<g transform="translate(${x} ${y}) scale(${f} 1)">
    ${glowC ? `<ellipse cx="0" cy="0" rx="${r * 1.5}" ry="${r}" fill="${glowC}" opacity=".55"/>` : ''}
    <path d="M${-r * 1.25} ${r * .25} C${-r * .8} ${-r * 1.05} ${r * .6} ${-r * 1.3} ${r * 1.35} ${-r * .6} C${r * 1.05} ${r * .7} ${-r * .3} ${r * 1.15} ${-r * 1.25} ${r * .25}Z" fill="#fff" stroke="${OL}" stroke-width="3"/>
    <circle cx="${r * .12}" cy="${-r * .05}" r="${r * .62}" fill="${iris}"/><circle cx="${r * .12}" cy="${-r * .05}" r="${r * .62}" fill="none" stroke="${OL}" stroke-width="1.5" opacity=".6"/>
    <ellipse cx="${r * .14}" cy="${-r * .02}" rx="${r * .2}" ry="${r * .42}" fill="#120818"/>
    <circle cx="${r * .36}" cy="${-r * .3}" r="${r * .2}" fill="#fff"/><circle cx="${-r * .14}" cy="${r * .22}" r="${r * .09}" fill="#fff"/>
    <path d="M${-r * 1.4} ${r * .1} C${-r * .7} ${-r * 1} ${r * .7} ${-r * 1.3} ${r * 1.6} ${-r * .75}" fill="none" stroke="${OL}" stroke-width="${r * .26}" stroke-linecap="round"/></g>`; };

// =========================================================
// ① カチドリオン：苦手を のりこえた 子の まえに あらわれる 不死鳥
// =========================================================
function kachi() {
  const defs = rg('aura', [[0, '#FFF6C0', .95], [.35, '#FFB13B', .7], [.7, '#FF4A1E', .35], [1, '#FF2A10', 0]], '50%', '50%', '50%')
    + lg('f1', [[0, '#FFE680'], [.45, '#FF7A22'], [1, '#C8180E']], 0, 1, 0, 0) + lg('f2', [[0, '#FFF2A8'], [.5, '#FFA632'], [1, '#E5451A']], 0, 1, 0, 0) + lg('f3', [[0, '#FFFBE0'], [1, '#FFC93E']], 0, 1, 0, 0)
    + rg('body', [[0, '#FFF0B0'], [.4, '#FF9A2E'], [.85, '#D8361A'], [1, '#9C1A10']]) + rg('head', [[0, '#FFF4C4'], [.45, '#FFA43A'], [1, '#C42C14']])
    + lg('gold', [[0, '#FFFBD6'], [.4, '#FFD84D'], [1, '#C98A10']], 0, 0, 1, 1) + rg('em', [[0, '#FFFFFF'], [.4, '#FFE27A'], [1, '#FF8A1E']], '50%', '45%', '60%')
    + lg('tail', [[0, '#FF5A1E'], [.6, '#FFB13B'], [1, '#FFF2A0']]) + blur('b8', 8) + blur('b3', 3);
  const wingL = [[-112, 100, 30, 'f1'], [-96, 104, 30, 'f1'], [-80, 104, 30, 'f1'], [-64, 98, 30, 'f1'], [-48, 88, 28, 'f1'], [-34, 74, 26, 'f1']]
    .map(([a, l, w, f]) => feather(96, 118, l, w, a, `url(#${f})`)).join('')
    + [[-104, 74, 24], [-86, 76, 24], [-68, 72, 24], [-52, 64, 22], [-38, 54, 20]].map(([a, l, w]) => feather(98, 120, l, w, a, 'url(#f2)')).join('')
    + [[-96, 46, 18], [-76, 48, 18], [-58, 42, 16], [-42, 36, 14]].map(([a, l, w]) => feather(100, 122, l, w, a, 'url(#f3)', '#FFB13B')).join('');
  const wingR = wingL.replace(/translate\(96 /g, 'translate(144 ').replace(/translate\(98 /g, 'translate(142 ').replace(/translate\(100 /g, 'translate(140 ').replace(/rotate\(-/g, 'rotate(');
  const tail = [[150, 56, 16], [166, 64, 17], [180, 68, 19], [194, 64, 17], [210, 56, 16]].map(([a, l, w]) => {
    const rad = (a - 90) * Math.PI / 180, ex = 120 + Math.cos(rad) * l, ey = 172 + Math.sin(rad) * l;
    return feather(120, 172, l, w, a, 'url(#tail)', '#FFF6C0', 3) + `<circle cx="${ex.toFixed(1)}" cy="${(ey - 10 * Math.sin(rad) * 0).toFixed(1)}" r="0" />`;
  }).join('') + [[166, 64], [180, 68], [194, 64]].map(([a, l]) => { const rad = (a - 90) * Math.PI / 180, x = 120 + Math.cos(rad) * l * .78, y = 172 + Math.sin(rad) * l * .78;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#FFF6C8" stroke="${OL}" stroke-width="2.5"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="none" stroke="#E5391E" stroke-width="2.6"/>`; }).join('');
  // ほのおの わ（背中の 後光）
  let ring = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r1 = 70, r2 = 92 + (i % 2) * 12, x1 = 120 + Math.cos(a) * r1, y1 = 112 + Math.sin(a) * r1, x2 = 120 + Math.cos(a + .14) * r2, y2 = 112 + Math.sin(a + .14) * r2;
    ring += `<path d="M${(120 + Math.cos(a - .16) * r1).toFixed(1)} ${(112 + Math.sin(a - .16) * r1).toFixed(1)} Q${x1.toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} Q${(120 + Math.cos(a + .1) * (r1 + 6)).toFixed(1)} ${(112 + Math.sin(a + .1) * (r1 + 6)).toFixed(1)} ${(120 + Math.cos(a + .2) * r1).toFixed(1)} ${(112 + Math.sin(a + .2) * r1).toFixed(1)}Z" fill="#FFB13B" opacity=".75"/>`; }
  return svg('k', defs, `
   <circle cx="120" cy="112" r="116" fill="url(#aura)"/>
   <g filter="url(#b3)">${ring}</g>
   <circle cx="120" cy="112" r="70" fill="none" stroke="#FFE680" stroke-width="3" opacity=".8" stroke-dasharray="1 9" stroke-linecap="round"/>
   ${tail}
   ${wingL}${wingR}
   ${P('M120 84 C150 84 162 112 160 140 C158 166 142 184 120 186 C98 184 82 166 80 140 C78 112 90 84 120 84Z', 'url(#body)')}
   ${L('M92 128 Q98 104 114 96', '#FFF3C4', 5, .6)}
   <path d="M96 150 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 M100 166 q6 6 10 0 q6 6 10 0 q6 6 10 0 q6 6 10 0" stroke="#FFD27A" stroke-width="2.4" fill="none" opacity=".75"/>
   ${P('M98 116 L120 108 L142 116 L146 146 Q120 166 94 146 Z', 'url(#gold)', 3.5)}
   <circle cx="120" cy="134" r="20" fill="#FF8A1E" opacity=".7" filter="url(#b3)"/>
   <circle cx="120" cy="134" r="15" fill="url(#em)" stroke="${OL}" stroke-width="3"/>
   <circle cx="120" cy="134" r="9" fill="none" stroke="#E5391E" stroke-width="4.2"/>
   ${L('M104 122 L136 122', '#FFFBD6', 2, .8)}
   ${feather(120, 62, 46, 16, -34, 'url(#f1)')}${feather(120, 62, 52, 16, -14, 'url(#f1)')}${feather(120, 62, 56, 18, 4, 'url(#f2)')}${feather(120, 62, 48, 16, 22, 'url(#f1)')}${feather(120, 62, 40, 14, 40, 'url(#f1)')}
   ${P('M120 50 C144 50 152 70 150 86 C148 102 136 110 120 110 C104 110 92 102 90 86 C88 70 96 50 120 50Z', 'url(#head)')}
   ${P('M92 90 Q80 84 72 92 Q86 96 94 98 Z', 'url(#f1)', 3)}${P('M148 90 Q160 84 168 92 Q154 96 146 98 Z', 'url(#f1)', 3)}
   ${coolEye(105, 80, 9.5, '#FF6A1A', -1, '#FFE680')}${coolEye(135, 80, 9.5, '#FF6A1A', 1, '#FFE680')}
   ${P('M112 94 L120 92 L128 94 L120 110 Z', 'url(#gold)', 3)}${L('M114 97 L126 97', '#C98A10', 1.8)}
   ${star4(28, 46, 9)}${star4(214, 40, 11)}${star4(26, 178, 7)}${star4(216, 186, 8)}${star4(120, 14, 6, '#fff')}
   ${dot(60, 30, 2.4)}${dot(184, 24, 2)}${dot(42, 120, 1.8)}${dot(200, 128, 2)}`);
}

// =========================================================
// ② ギンガクジラ：夢幻の塔の さらに 上、星の 海を およぐ クジラ
// =========================================================
function ginga() {
  const defs = rg('halo', [[0, '#C8D8FF', .55], [.6, '#6E7BFF', .25], [1, '#3A2E9E', 0]], '50%', '50%', '50%')
    + lg('sky', [[0, '#0E1450'], [.5, '#27309A'], [1, '#4E3FB8']], 0, 0, 1, 1) + rg('neb1', [[0, '#FF8FE0', .9], [1, '#FF8FE0', 0]], '50%', '50%', '50%') + rg('neb2', [[0, '#6FF0FF', .85], [1, '#6FF0FF', 0]], '50%', '50%', '50%')
    + lg('belly', [[0, '#EAF6FF'], [1, '#9CC8FF']]) + lg('fin', [[0, '#8FB6FF'], [.5, '#4B5BE0'], [1, '#22237A']], 0, 0, 1, 1) + lg('cry', [[0, '#FFFFFF'], [.4, '#B8F4FF'], [1, '#4FA8FF']], 0, 0, 1, 1)
    + lg('ring', [[0, '#FFE9A8', 0], [.3, '#FFE9A8', .9], [.7, '#FFB8F0', .9], [1, '#FFB8F0', 0]], 0, 0, 1, 0) + blur('b6', 6) + blur('b2', 2)
    + `<clipPath id="bc"><path d="M22 132 C20 96 58 72 108 72 C150 72 178 86 196 104 L206 112 C196 130 168 150 128 156 C82 162 24 162 22 132Z"/></clipPath>`;
  const body = 'M22 132 C20 96 58 72 108 72 C150 72 178 86 196 104 L206 112 C196 130 168 150 128 156 C82 162 24 162 22 132Z';
  let stars = ''; const st = [[48, 96, 1.6], [70, 86, 2.2], [92, 100, 1.4], [118, 84, 2], [134, 98, 1.3], [152, 90, 1.8], [170, 102, 1.4], [84, 118, 1.2], [110, 112, 1.8], [142, 116, 1.2], [60, 112, 1.3], [186, 110, 1.5], [100, 92, 1], [126, 104, 1], [160, 112, 1.1]];
  st.forEach(([x, y, r]) => stars += dot(x, y, r));
  return svg('g', defs, `
   <circle cx="120" cy="118" r="116" fill="url(#halo)"/>
   <ellipse cx="120" cy="118" rx="112" ry="30" fill="none" stroke="url(#ring)" stroke-width="7" transform="rotate(-14 120 118)" opacity=".9"/>
   <ellipse cx="120" cy="118" rx="112" ry="30" fill="none" stroke="#fff" stroke-width="1.2" transform="rotate(-14 120 118)" opacity=".7" stroke-dasharray="2 7"/>
   <path d="M206 112 C222 110 232 120 236 132" fill="none" stroke="#B8D4FF" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>
   ${P('M196 106 Q206 76 232 58 Q228 88 214 104 Q236 108 240 128 Q216 126 200 120 Z', 'url(#fin)')}
   ${L('M204 102 Q212 82 226 68 M206 116 Q222 116 234 124', '#B8D4FF', 2.2, .9)}
   ${P(body, 'url(#sky)')}
   <g clip-path="url(#bc)">
     <ellipse cx="80" cy="100" rx="42" ry="22" fill="url(#neb1)" opacity=".8"/><ellipse cx="150" cy="96" rx="44" ry="20" fill="url(#neb2)" opacity=".6"/><ellipse cx="120" cy="120" rx="30" ry="14" fill="url(#neb1)" opacity=".5"/>
     <path d="M40 112 C80 96 130 88 196 104" stroke="#fff" stroke-width="10" opacity=".12" fill="none" filter="url(#b2)"/>
     ${stars}
     ${star4(70, 92, 5)}${star4(152, 92, 6)}${star4(118, 108, 4, '#fff')}
     <path d="M70 92 L96 86 L118 84 L140 88 L152 92" stroke="#FFF2C0" stroke-width="1.4" fill="none" opacity=".85"/>
     ${dot(96, 86, 2.4, '#FFF2C0')}${dot(118, 84, 2.4, '#FFF2C0')}${dot(140, 88, 2.4, '#FFF2C0')}
     <path d="M20 136 C60 150 120 154 200 116 L210 170 L20 170Z" fill="url(#belly)"/>
     ${[48, 62, 76, 90, 104, 118, 132, 146, 160, 174].map((x, i) => { const y = 141 - (x - 40) * .16 + (x > 150 ? -(x - 150) * .25 : 0); return `<path d="M${x} ${y.toFixed(1)} l0 ${i % 5 === 0 ? 12 : 7}" stroke="#3E6BE0" stroke-width="2.4" stroke-linecap="round"/>`; }).join('')}
     ${L('M24 140 C62 152 122 156 200 118', '#6FD8FF', 2.5, .9)}
   </g>
   ${P(body, 'none')}
   ${L('M40 104 Q62 80 100 76', '#fff', 5, .45)}
   <path d="M30 142 Q52 150 76 150" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
   ${P('M92 146 Q84 176 104 194 Q116 172 124 150 Z', 'url(#fin)', 4)}${L('M98 156 Q96 172 104 184', '#B8D4FF', 2)}
   <g filter="url(#b6)"><path d="M56 70 L64 30 L74 68 Z" fill="#8FF0FF"/></g>
   ${P('M54 76 L60 40 L66 52 L72 22 L78 56 L84 46 L84 80 Q70 74 54 76Z', 'url(#cry)', 3.5)}
   ${L('M72 26 L72 62', '#fff', 1.8, .9)}${star4(72, 18, 6, '#fff')}
   ${coolEye(56, 112, 9, '#5BE0FF', -1, '#9FE8FF')}
   ${L('M30 128 Q36 132 44 130', OL, 3)}
   <path d="M206 112 m0 0" />
   ${star4(22, 40, 9)}${star4(196, 30, 7)}${star4(222, 200, 8)}${star4(30, 204, 6)}${star4(150, 206, 5, '#fff')}
   ${dot(110, 26, 2)}${dot(160, 50, 1.6)}${dot(40, 70, 1.6)}${dot(186, 176, 2)}${dot(70, 220, 1.6)}`);
}

// =========================================================
// ③ チシキング：ずかんを ぜんぶ うめた 子に だけ 会える、本の つばさの フクロウの 王
// =========================================================
function chishi() {
  const defs = rg('aura', [[0, '#F1E6FF', .9], [.55, '#B48CFF', .45], [1, '#6A3FD0', 0]], '50%', '45%', '50%')
    + rg('body', [[0, '#F6E9FF'], [.45, '#A673EC'], [.9, '#4E2296'], [1, '#331566']]) + rg('face', [[0, '#FFFFFF'], [.6, '#FFF4DA'], [1, '#E7C88A']], '50%', '40%', '70%')
    + lg('cape', [[0, '#3A1A7A'], [1, '#160A3A']]) + lg('gold', [[0, '#FFFBD6'], [.45, '#FFD84D'], [1, '#B8800C']], 0, 0, 1, 1) + lg('page', [[0, '#FFFFFF'], [1, '#E6E9FF']], 0, 0, 1, 0)
    + lg('cover', [[0, '#7B4BE0'], [1, '#3A1A8A']], 0, 0, 1, 1) + rg('gem', [[0, '#FFFFFF'], [.4, '#8FF0FF'], [1, '#2E7BE0']], '40%', '35%', '70%') + rg('gem2', [[0, '#FFFFFF'], [.4, '#FF9AD8'], [1, '#C02A8A']], '40%', '35%', '70%')
    + blur('b5', 5) + blur('b2', 2);
  // 本の つばさ（ページが 扇に ひらく）
  const pages = (sx, dir) => { let s = `<g transform="translate(${sx} 116) scale(${dir * .86} .9)">`;
    s += P('M0 0 C-30 -40 -78 -52 -104 -30 C-96 -6 -92 20 -100 46 C-70 30 -30 34 0 40 Z', 'url(#cover)', 4);
    [[-8, '#FFFFFF'], [-4, '#F4F6FF'], [0, '#ECEFFF']].forEach(([o, c], i) => { s += `<path d="M0 ${4 + i * 4} C-28 ${-30 + i * 6} -70 ${-40 + i * 8} ${-94 + i * 4} ${-22 + i * 6} C-88 ${0 + i * 4} -86 ${18 + i * 2} ${-92 + i * 4} ${38 - i * 2} C-64 ${24 + i * 2} -28 ${28 + i * 2} 0 ${34 + i}Z" fill="${c}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`; });
    for (let j = 0; j < 5; j++) s += `<path d="M-14 ${12 + j * 5} C-36 ${-2 + j * 5} -60 ${-6 + j * 6} -82 ${0 + j * 7}" fill="none" stroke="#A9B2E0" stroke-width="1.4"/>`;
    s += `<text x="-56" y="28" font-size="11" font-weight="900" fill="#7B4BE0" transform="rotate(-8 -56 28)">${dir > 0 ? 'π r²' : 'a÷b'}</text>`;
    s += L('M-100 46 C-70 30 -30 34 0 40', '#FFD84D', 2.5);
    return s + '</g>'; };
  // まわりを まわる 記号
  const sym = [['+', 30, 70, '#FF7AA8'], ['×', 210, 66, '#6FD8FF'], ['÷', 24, 160, '#FFD84D'], ['√', 214, 156, '#8CF08C'], ['%', 52, 34, '#FFB04D'], ['=', 190, 30, '#C9A8FF']]
    .map(([t, x, y, c]) => `<circle cx="${x}" cy="${y - 5}" r="11" fill="${c}" opacity=".35" filter="url(#b2)"/><text x="${x}" y="${y}" font-size="18" font-weight="900" text-anchor="middle" fill="#fff" stroke="${c}" stroke-width="1.2" paint-order="stroke">${t}</text>`).join('');
  // 足もとの 魔法じん
  let mc = `<ellipse cx="120" cy="214" rx="86" ry="18" fill="none" stroke="#C9A8FF" stroke-width="3"/><ellipse cx="120" cy="214" rx="72" ry="14" fill="none" stroke="#FFD84D" stroke-width="2" stroke-dasharray="6 4"/>`;
  const pts = Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 - Math.PI / 2; return [120 + Math.cos(a) * 70, 214 + Math.sin(a) * 13.5]; });
  mc += `<path d="M${pts[0]} L${pts[2]} L${pts[4]}Z M${pts[1]} L${pts[3]} L${pts[5]}Z" fill="none" stroke="#C9A8FF" stroke-width="1.6" opacity=".9"/>`;
  return svg('c', defs, `
   <circle cx="120" cy="110" r="114" fill="url(#aura)"/>
   <g opacity=".95">${mc}</g><ellipse cx="120" cy="214" rx="80" ry="16" fill="#B48CFF" opacity=".35" filter="url(#b5)"/>
   ${sym}
   ${P('M84 92 C60 120 58 178 66 210 L174 210 C182 178 180 120 156 92 Z', 'url(#cape)')}
   ${L('M66 210 C60 178 62 124 84 94', '#FFD84D', 3)}${L('M174 210 C180 178 178 124 156 94', '#FFD84D', 3)}
   ${pages(90, 1)}${pages(150, -1)}
   ${P('M120 68 C160 68 172 104 170 142 C168 182 148 206 120 206 C92 206 72 182 70 142 C68 104 80 68 120 68Z', 'url(#body)')}
   ${P('M120 130 C142 130 152 148 150 170 C148 190 136 202 120 202 C104 202 92 190 90 170 C88 148 98 130 120 130Z', 'url(#face)', 3)}
   ${[0, 1, 2, 3].map(r => Array.from({ length: 4 - (r === 3 ? 1 : 0) }, (_, i) => { const x = 104 + i * 11 + (r % 2) * 5 - (r === 3 ? -5 : 0), y = 146 + r * 13; return `<path d="M${x - 5} ${y} q5 6 10 0" stroke="#D9B46A" stroke-width="2.4" fill="none" stroke-linecap="round"/>`; }).join('')).join('')}
   ${L('M82 120 Q84 92 104 80', '#fff', 5, .45)}
   ${P('M84 78 L70 44 L98 66 Z', 'url(#body)', 4)}${P('M156 78 L170 44 L142 66 Z', 'url(#body)', 4)}
   ${P('M120 76 C134 70 154 76 156 96 C158 114 142 126 120 124 C98 126 82 114 84 96 C86 76 106 70 120 76Z', 'url(#face)', 3)}
   ${coolEye(104, 99, 9.5, '#9A5BFF', -1)}${coolEye(136, 99, 9.5, '#9A5BFF', 1)}
   <circle cx="104" cy="99" r="17" fill="none" stroke="url(#gold)" stroke-width="4.5"/><circle cx="136" cy="99" r="17" fill="none" stroke="url(#gold)" stroke-width="4.5"/>
   <circle cx="104" cy="99" r="17" fill="none" stroke="${OL}" stroke-width="1.2" opacity=".6"/><circle cx="136" cy="99" r="17" fill="none" stroke="${OL}" stroke-width="1.2" opacity=".6"/>
   ${L('M121 98 L119 98', '#C98A10', 4)}${L('M152 104 Q160 118 158 134', '#FFD84D', 1.6)}
   ${P('M113 112 L120 124 L127 112 Q120 108 113 112Z', 'url(#gold)', 3)}
   ${P('M86 72 L82 32 L100 50 L110 22 L120 44 L130 22 L140 50 L158 32 L154 72 Q120 62 86 72Z', 'url(#gold)', 3.5)}
   ${L('M88 64 Q120 56 152 64', '#B8800C', 2)}
   <circle cx="120" cy="54" r="7" fill="url(#gem)" stroke="${OL}" stroke-width="2.2"/><circle cx="100" cy="58" r="4.2" fill="url(#gem2)" stroke="${OL}" stroke-width="1.8"/><circle cx="140" cy="58" r="4.2" fill="url(#gem2)" stroke="${OL}" stroke-width="1.8"/>
   ${dot(82, 32, 3.2, '#FFF6C8')}${dot(110, 22, 3.2, '#FFF6C8')}${dot(130, 22, 3.2, '#FFF6C8')}${dot(158, 32, 3.2, '#FFF6C8')}
   ${P('M176 130 L192 204', 'none', 7)}${L('M176 130 L192 204', '#FFD84D', 3.5)}
   <circle cx="174" cy="122" r="14" fill="#8FF0FF" opacity=".5" filter="url(#b5)"/>
   ${P('M164 120 L174 104 L184 120 L174 136Z', 'url(#gem)', 3)}<text x="174" y="125" font-size="11" font-weight="900" text-anchor="middle" fill="#2E3A90">π</text>
   ${P('M102 206 L98 216 M110 206 L110 218 M130 206 L130 218 M138 206 L142 216', 'none', 5, '#B8800C')}
   ${star4(120, 10, 6, '#fff')}${star4(16, 110, 6)}${star4(226, 110, 7)}${dot(70, 14, 1.8)}${dot(174, 12, 2)}`);
}
return { kachi, ginga, chishi };
})();
MON.kachi = { name: ['カチドリオン', 'カチドリオン', 'カチドリオン'], type: 'M', style: 'cool', group: '伝説', draw: [LG.kachi, LG.kachi, LG.kachi] };
MON.ginga = { name: ['ギンガクジラ', 'ギンガクジラ', 'ギンガクジラ'], type: 'M', style: 'cool', group: '伝説', draw: [LG.ginga, LG.ginga, LG.ginga] };
MON.chishi = { name: ['チシキング', 'チシキング', 'チシキング'], type: 'M', style: 'cool', group: '伝説', draw: [LG.chishi, LG.chishi, LG.chishi] };
