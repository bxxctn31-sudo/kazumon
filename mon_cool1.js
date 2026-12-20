// かっこいい系 その1：カケムシ（かぶと虫）・カメッタ（かめ）・エンバン（ロボット）
(() => {
  const { OL, G, svg, eye, blush, w3, grin, fang, brows, limb, plus, star } = MB;

  // ===== カケムシ（カズ・小数と整数の 計算）=====
  const R = '#E53935', RD = '#9E1C1C', Y = '#FFD54F', SK = '#FFB74D';
  const xmark = (x, y, s, c = Y) => `<path d="M${x - s} ${y - s} L${x + s} ${y + s} M${x + s} ${y - s} L${x - s} ${y + s}" stroke="${c}" stroke-width="${s * .8}" stroke-linecap="round"/>`;
  const k1 = () => svg(`<g transform="translate(0 16)">
    ${G(`<ellipse cx="120" cy="150" rx="66" ry="56" fill="${R}"/>`)}<path d="M120 96 V206" stroke="${OL}" stroke-width="4"/>
    ${xmark(78, 128, 7)}${xmark(162, 128, 7)}${xmark(84, 178, 6)}${xmark(156, 178, 6)}
    ${G(`<path d="M96 200 l-8 16 M144 200 l8 16 M120 206 v14" fill="none" stroke-width="7"/>`)}
    ${G(`<path d="M100 96 Q84 70 68 74 M140 96 Q156 70 172 74" fill="none" stroke-width="5"/><circle cx="68" cy="74" r="6" fill="${Y}"/><circle cx="172" cy="74" r="6" fill="${Y}"/>`, 4)}
    ${G(`<path d="M104 92 L136 62 M136 92 L104 62" fill="none" stroke-width="14"/>`)}<path d="M104 92 L136 62 M136 92 L104 62" stroke="${RD}" stroke-width="5" stroke-linecap="round"/>
    ${G(`<ellipse cx="120" cy="128" rx="48" ry="42" fill="${SK}"/>`)}
    ${eye(102, 124, 8, 11)}${eye(138, 124, 8, 11)}${blush(88, 152, 142)}${w3(120, 142)}</g>`);
  const k2 = () => svg(`
    ${G(`<path d="M74 110 Q40 170 60 222 L120 200 L180 222 Q200 170 166 110 Z" fill="${R}"/>`)}<path d="M120 112 V200" stroke="${OL}" stroke-width="4"/>
    ${xmark(84, 160, 7)}${xmark(156, 160, 7)}${xmark(92, 196, 6)}${xmark(148, 196, 6)}
    ${G(`<ellipse cx="100" cy="222" rx="16" ry="9" fill="${RD}"/><ellipse cx="140" cy="222" rx="16" ry="9" fill="${RD}"/>
      <path d="M90 140 Q86 214 120 214 Q154 214 150 140 Z" fill="#4E342E"/>`)}
    <path d="M102 160 h36 M104 178 h32 M106 196 h28" stroke="#6D4C41" stroke-width="4" stroke-linecap="round"/>
    ${limb('M90 146 Q64 150 60 126', 16, '#4E342E')}${limb('M150 146 Q176 160 176 184', 16, '#4E342E')}
    ${G(`<circle cx="58" cy="120" r="11" fill="#4E342E"/><circle cx="176" cy="190" r="11" fill="#4E342E"/>`, 4)}
    ${G(`<path d="M96 64 Q70 40 92 12 Q94 34 110 50 Z" fill="${RD}"/><path d="M144 64 Q170 40 148 12 Q146 34 130 50 Z" fill="${RD}"/>`)}
    <path d="M86 22 l8 6 M152 22 l-8 6" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>
    ${G(`<ellipse cx="120" cy="96" rx="46" ry="40" fill="${SK}"/>`)}
    ${G(`<path d="M74 86 Q120 46 166 86 Q150 66 120 64 Q90 66 74 86 Z" fill="${R}"/>`, 4)}
    ${eye(102, 98, 7.5, 10)}${eye(138, 98, 7.5, 10)}${brows(102, 138, 82)}${blush(86, 154, 116, 9)}
    ${grin(120, 114, 10)}${fang(114, 115)}`);
  const k3 = () => svg(`
    ${G(`<path d="M80 108 Q8 120 10 196 Q48 168 84 178 Z" fill="${R}"/><path d="M160 108 Q232 120 230 196 Q192 168 156 178 Z" fill="${R}"/>`)}
    <path d="M70 124 Q34 140 24 178 M170 124 Q206 140 216 178" stroke="${Y}" stroke-width="4" fill="none"/>
    ${G(`<ellipse cx="88" cy="226" rx="26" ry="12" fill="#3E2723"/><ellipse cx="152" cy="226" rx="26" ry="12" fill="#3E2723"/>
      <path d="M64 140 Q56 222 120 222 Q184 222 176 140 Z" fill="#4E342E"/>`)}
    ${G(`<path d="M84 140 L156 140 L150 200 Q120 214 90 200 Z" fill="${Y}"/>`, 4)}${xmark(120, 170, 11, R)}
    ${limb('M68 152 Q44 176 50 200', 20, '#4E342E')}${limb('M172 152 Q196 176 190 200', 20, '#4E342E')}
    <path d="M40 204 l6 10 l6 -8 l4 10 M200 204 l-6 10 l-6 -8 l-4 10" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    ${G(`<ellipse cx="66" cy="142" rx="24" ry="16" fill="${R}"/><ellipse cx="174" cy="142" rx="24" ry="16" fill="${R}"/>`, 4)}
    ${G(`<path d="M106 70 Q96 30 120 4 Q144 30 134 70 Z" fill="${RD}"/>`)}
    ${G(`<path d="M108 14 L132 34 M132 14 L108 34" fill="none" stroke-width="12"/>`, 4)}<path d="M108 14 L132 34 M132 14 L108 34" stroke="${Y}" stroke-width="5" stroke-linecap="round"/>
    ${G(`<ellipse cx="120" cy="100" rx="48" ry="40" fill="${SK}"/>`)}
    ${G(`<path d="M72 92 Q120 40 168 92 Q152 70 120 68 Q88 70 72 92 Z" fill="${R}"/>`, 4)}
    ${eye(102, 102, 7, 9)}${eye(138, 102, 7, 9)}${brows(102, 138, 86, 1.3)}
    <path d="M106 122 L134 122" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>${fang(110, 122)}${fang(130, 122)}`);
  MON.kake = { name: ['カケムシ', 'カケクワガ', 'カケカブト'], type: 'A', style: 'cool', group: '小数・整数の 計算', draw: [k1, k2, k3] };

  // ===== カメッタ（カタチ・合同と 拡大図・縮図）=====
  const GR = '#43A047', GD = '#1B5E20', SK2 = '#D4EDA8', GL = '#A5D6A7';
  const tri = (x, y, s, c) => `<path d="M${x} ${y - s} L${x + s * 1.1} ${y + s * .8} L${x - s * 1.1} ${y + s * .8} Z" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`;
  const m1 = () => svg(`<g transform="translate(0 20)">
    ${G(`<path d="M150 182 l26 6 l-22 10 Z" fill="${SK2}"/>`, 4)}
    ${G(`<path d="M66 170 Q66 104 130 104 Q186 104 186 170 Z" fill="${GR}"/>`)}
    ${tri(128, 142, 22, GL)}${tri(128, 146, 10, GL)}
    ${G(`<ellipse cx="96" cy="190" rx="14" ry="9" fill="${SK2}"/><ellipse cx="160" cy="190" rx="14" ry="9" fill="${SK2}"/><rect x="62" y="164" width="128" height="18" rx="9" fill="${GD}"/>`)}
    ${G(`<ellipse cx="80" cy="134" rx="46" ry="42" fill="${SK2}"/>`)}
    ${eye(66, 130, 7.5, 10)}${eye(98, 130, 7.5, 10)}${blush(54, 110, 148, 8)}${w3(82, 148)}</g>`);
  const m2 = () => svg(`
    ${G(`<path d="M150 204 l30 8 l-26 12 Z" fill="${SK2}"/>`, 4)}
    ${G(`<path d="M62 110 Q120 70 178 110 L172 200 Q120 224 68 200 Z" fill="${GR}"/>`)}
    ${tri(120, 150, 34, GL)}${tri(120, 156, 20, GL)}${tri(120, 160, 8, GL)}
    ${G(`<rect x="94" y="196" width="20" height="28" rx="9" fill="${SK2}"/><rect x="126" y="196" width="20" height="28" rx="9" fill="${SK2}"/>`)}
    ${limb('M72 130 Q46 140 48 166', 16, SK2)}${limb('M168 130 Q190 120 196 100', 16, SK2)}
    ${G(`<circle cx="50" cy="172" r="26" fill="#FFD54F"/>`)}${tri(50, 172, 14, '#E0A800')}
    ${G(`<ellipse cx="120" cy="80" rx="46" ry="40" fill="${SK2}"/>`)}
    ${G(`<path d="M76 70 Q120 24 164 70 Q140 56 120 56 Q100 56 76 70 Z" fill="${GD}"/>`, 4)}
    ${eye(102, 84, 7.5, 10)}${eye(138, 84, 7.5, 10)}${brows(102, 138, 68)}${blush(86, 154, 102, 9)}${grin(120, 100, 10)}`);
  const m3 = () => {
    const hx = (x, y, r) => `<path d="M${x - r} ${y} L${x - r / 2} ${y - r * .87} L${x + r / 2} ${y - r * .87} L${x + r} ${y} L${x + r / 2} ${y + r * .87} L${x - r / 2} ${y + r * .87} Z" fill="${GL}" stroke="${GD}" stroke-width="4" stroke-linejoin="round"/>`;
    return svg(`
    ${G(`<path d="M28 186 Q20 86 120 70 Q220 86 212 186 Z" fill="${GR}"/>`)}
    ${hx(120, 120, 26)}${hx(74, 146, 20)}${hx(166, 146, 20)}${hx(96, 170, 14)}${hx(144, 170, 14)}
    ${G(`<path d="M56 96 L48 60 L74 84 Z M184 96 L192 60 L166 84 Z M120 70 L112 36 L128 36 Z" fill="#B2FF59"/>`, 4)}
    ${G(`<rect x="22" y="180" width="196" height="22" rx="11" fill="${GD}"/>`)}
    ${G(`<path d="M44 200 h40 v30 h-40 Z M156 200 h40 v30 h-40 Z" fill="${SK2}"/>`)}
    <path d="M48 230 l4 -8 l4 8 M64 230 l4 -8 l4 8 M160 230 l4 -8 l4 8 M176 230 l4 -8 l4 8" fill="#fff" stroke="${OL}" stroke-width="2.5"/>
    ${G(`<ellipse cx="120" cy="196" rx="34" ry="28" fill="${SK2}"/>`)}
    ${G(`<path d="M90 186 Q120 160 150 186 Q136 176 120 176 Q104 176 90 186 Z" fill="${GD}"/>`, 4)}
    ${eye(108, 196, 6, 8)}${eye(132, 196, 6, 8)}${brows(108, 132, 186, 1.2)}<path d="M110 212 h20" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>${fang(114, 212)}${fang(126, 212)}`);
  };
  MON.kame = { name: ['カメッタ', 'カメガード', 'ガメトロン'], type: 'B', style: 'cool', group: '合同・拡大図と 縮図', draw: [m1, m2, m3] };

  // ===== エンバン（カタチ・円と 体積）=====
  const T = '#26C6DA', TD = '#00838F', SV = '#ECEFF1', SVD = '#B0BEC5', GLW = '#7CFFF2';
  const screen = (x, y, w, h, fierce) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="#123A4A" stroke="${OL}" stroke-width="4"/>`
    + (fierce ? `<path d="M${x - w / 4 - 10} ${y - 2} L${x - w / 4 + 10} ${y + 4} M${x + w / 4 + 10} ${y - 2} L${x + w / 4 - 10} ${y + 4}" stroke="${GLW}" stroke-width="7" stroke-linecap="round"/>`
      : `<ellipse cx="${x - w / 4}" cy="${y}" rx="7" ry="10" fill="${GLW}"/><ellipse cx="${x + w / 4}" cy="${y}" rx="7" ry="10" fill="${GLW}"/>`);
  const e1 = () => svg(`<g transform="translate(0 14)">
    ${G(`<path d="M120 52 V30" fill="none"/><circle cx="120" cy="26" r="9" fill="#FF7043"/>`)}
    ${G(`<ellipse cx="96" cy="206" rx="16" ry="8" fill="${SVD}"/><ellipse cx="144" cy="206" rx="16" ry="8" fill="${SVD}"/>
      <path d="M66 70 V180 Q120 210 174 180 V70 Z" fill="${T}"/><ellipse cx="120" cy="70" rx="54" ry="18" fill="${SV}"/>`)}
    ${screen(120, 122, 80, 46)}
    <path d="M104 140 q16 10 32 0" fill="none" stroke="${GLW}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="120" cy="172" r="10" fill="${SV}" stroke="${OL}" stroke-width="4"/>
    ${G(`<ellipse cx="56" cy="140" rx="10" ry="16" fill="${SV}"/><ellipse cx="184" cy="140" rx="10" ry="16" fill="${SV}"/>`, 4)}</g>`);
  const e2 = () => svg(`
    ${G(`<rect x="94" y="188" width="20" height="34" rx="6" fill="${SVD}"/><rect x="126" y="188" width="20" height="34" rx="6" fill="${SVD}"/>
      <ellipse cx="102" cy="224" rx="18" ry="8" fill="${TD}"/><ellipse cx="138" cy="224" rx="18" ry="8" fill="${TD}"/>
      <path d="M78 116 V184 Q120 204 162 184 V116 Z" fill="${T}"/><ellipse cx="120" cy="116" rx="42" ry="13" fill="${SV}"/>`)}
    ${G(`<circle cx="120" cy="156" r="18" fill="${GLW}"/>`, 4)}<circle cx="120" cy="156" r="8" fill="#fff"/>
    ${limb('M76 132 Q52 150 54 180', 14, SVD)}${limb('M164 132 Q188 150 186 180', 14, SVD)}
    ${G(`<circle cx="70" cy="128" r="16" fill="${SV}"/><circle cx="170" cy="128" r="16" fill="${SV}"/><circle cx="54" cy="186" r="12" fill="${T}"/><circle cx="186" cy="186" r="12" fill="${T}"/>`, 4)}
    ${G(`<path d="M86 50 L80 22 L98 42 Z M154 50 L160 22 L142 42 Z" fill="#FF7043"/>`, 4)}
    ${G(`<path d="M76 56 V96 Q120 112 164 96 V56 Z" fill="${T}"/><ellipse cx="120" cy="56" rx="44" ry="14" fill="${SV}"/>`)}
    ${screen(120, 80, 72, 34)}`);
  const e3 = () => svg(`
    ${G(`<path d="M74 110 L10 70 L22 120 L4 140 L64 150 Z" fill="${SV}"/><path d="M166 110 L230 70 L218 120 L236 140 L176 150 Z" fill="${SV}"/>`)}
    <path d="M60 118 L22 92 M58 134 L18 128 M180 118 L218 92 M182 134 L222 128" stroke="${T}" stroke-width="5" stroke-linecap="round"/>
    ${G(`<rect x="82" y="190" width="30" height="36" rx="8" fill="${SVD}"/><rect x="128" y="190" width="30" height="36" rx="8" fill="${SVD}"/>
      <path d="M74 226 h46 l-6 -14 h-34 Z M120 226 h46 l-6 -14 h-34 Z" fill="${TD}"/>
      <path d="M64 120 L176 120 L166 196 Q120 212 74 196 Z" fill="${T}"/>`)}
    ${G(`<circle cx="120" cy="156" r="28" fill="${SV}"/><circle cx="120" cy="156" r="18" fill="${GLW}"/>`, 4)}<circle cx="120" cy="156" r="7" fill="#fff"/>
    ${limb('M62 136 Q40 160 44 188', 18, SVD)}
    ${G(`<circle cx="48" cy="198" r="30" fill="${TD}"/><circle cx="48" cy="198" r="18" fill="${T}"/><circle cx="48" cy="198" r="7" fill="${SV}"/>`, 4)}
    ${limb('M178 136 Q200 160 196 188', 18, SVD)}${G(`<circle cx="196" cy="194" r="13" fill="${T}"/>`, 4)}
    ${G(`<circle cx="58" cy="128" r="22" fill="${SV}"/><circle cx="182" cy="128" r="22" fill="${SV}"/>`, 4)}
    ${G(`<path d="M120 52 L84 14 L98 54 Z M120 52 L156 14 L142 54 Z" fill="#FFC21A"/>`, 4)}
    ${G(`<path d="M80 58 L160 58 L156 104 Q120 118 84 104 Z" fill="${T}"/>`)}
    ${screen(120, 82, 68, 30, true)}
    ${G(plus(120, 48, 7, '#FF7043'), 3)}`);
  MON.enban = { name: ['エンバン', 'エンロボ', 'ギガエンオー'], type: 'B', style: 'cool', group: '円の 面積・体積', draw: [e1, e2, e3] };
})();
