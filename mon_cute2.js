// かわいい系 その2：トケッタ（時計の くま）・グラフィ（グラフの こうもり）。1だんかいは chara.js の 絵
(() => {
  const { OL, G, svg, eye, big, blush, w3, sp, tiara, frill, limb } = MB;

  // ===== トケッタ（ハカリ・単位・比例と 反比例）=====
  const B = '#46A6EE', BD = '#2C86CF', Y = '#FFD54F', P = '#FF9EBB';
  const clock = (x, y, r, h = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="4"/>`
    + `<g stroke="${OL}" stroke-width="3" stroke-linecap="round"><path d="M${x} ${y - r + 4} v5 M${x} ${y + r - 9} v5 M${x - r + 4} ${y} h5 M${x + r - 9} ${y} h5"/><path d="M${x} ${y} L${x} ${y - r * .55} M${x} ${y} L${x + r * .42 * h} ${y + r * .22}" stroke-width="4"/></g>`;
  const bow = (x, y, s = 1) => G(`<path d="M${x} ${y} L${x - 16 * s} ${y - 10 * s} L${x - 14 * s} ${y + 10 * s} Z" fill="${P}"/><path d="M${x} ${y} L${x + 16 * s} ${y - 10 * s} L${x + 14 * s} ${y + 10 * s} Z" fill="${P}"/><circle cx="${x}" cy="${y}" r="${5 * s}" fill="#FFD1DF"/>`, 3.5);
  const ruler = (x, y, w, rot) => G(`<rect x="${x}" y="${y}" width="${w}" height="16" rx="3" fill="#FFE082" transform="rotate(${rot} ${x} ${y + 8})"/>`) + `<g stroke="${OL}" stroke-width="3" transform="rotate(${rot} ${x} ${y + 8})">${Array.from({ length: Math.floor(w / 10) }, (_, i) => `<path d="M${x + 8 + i * 10} ${y} v${i % 2 ? 5 : 8}"/>`).join('')}</g>`;
  // 2：トケリボン（立ち上がった くま。ふくの ポケットに 時計・ふりこの しっぽ・ものさしの ステッキ）
  const o2 = () => svg(`
    ${G(`<path d="M150 196 Q176 206 182 222" fill="none" stroke-width="4"/><circle cx="184" cy="224" r="9" fill="${Y}"/>`, 4)}
    ${G(`<ellipse cx="100" cy="224" rx="16" ry="9" fill="${BD}"/><ellipse cx="140" cy="224" rx="16" ry="9" fill="${BD}"/>
      <path d="M84 140 Q78 220 120 220 Q162 220 156 140 Z" fill="${B}"/>`)}
    ${G(`<path d="M86 146 Q120 160 154 146 L160 212 Q120 228 80 212 Z" fill="#FFD1DF"/>`, 4)}
    ${clock(120, 184, 20)}
    ${limb('M88 156 Q66 168 64 190', 14, B)}${limb('M152 152 Q174 142 182 118', 14, B)}
    ${ruler(176, 70, 60, 70)}
    ${G(`<circle cx="74" cy="44" r="18" fill="${Y}"/><circle cx="166" cy="44" r="18" fill="${Y}"/>`)}${bow(166, 26, .8)}
    ${G(`<ellipse cx="120" cy="92" rx="56" ry="50" fill="${B}"/>`)}
    ${G(`<path d="M88 148 L120 136 L152 148 L120 160 Z" fill="${P}"/>`, 3.5)}
    ${big(100, 88, 8, '#2B1B10')}${big(140, 88, 8, '#2B1B10')}${blush(80, 160, 108, 11)}${w3(120, 108)}
    ${sp(30, 120, 8)}${sp(214, 160, 7, '#FFC9D9')}`);
  const o3 = () => svg(`
    ${sp(20, 60, 9)}${sp(220, 54, 8, '#FFC9D9')}${sp(18, 190, 7, '#B8EBCF')}${sp(222, 196, 8)}
    ${G(`<path d="M60 110 Q20 170 30 228 L210 228 Q220 170 180 110 Z" fill="#7E57C2"/>`)}
    ${sp(52, 196, 6, '#FFE27A')}${sp(188, 186, 6, '#FFE27A')}${sp(70, 150, 5, '#fff')}
    ${G(`<circle cx="58" cy="66" r="24" fill="${Y}"/><circle cx="182" cy="66" r="24" fill="${Y}"/>`)}${bow(58, 42)}${bow(182, 42)}
    ${frill(120, 200, 66, '#D6ECFF', OL)}
    ${G(`<ellipse cx="120" cy="140" rx="78" ry="74" fill="${B}"/>`)}
    ${G(`<path d="M98 64 V40 L120 18 L142 40 V64 Z" fill="#FFE27A"/>`, 4)}${clock(120, 46, 11)}
    ${G(`<path d="M80 70 L86 54 L98 64 M142 64 L154 54 L160 70" fill="none" stroke-width="4"/>`, 4)}
    ${clock(120, 174, 28, -1)}
    ${G(`<path d="M120 202 V214" fill="none" stroke-width="3"/><circle cx="120" cy="218" r="6" fill="${Y}"/>`, 3)}
    ${big(94, 116, 10, '#2B1B10')}${big(146, 116, 10, '#2B1B10')}
    <path d="M80 104 l-6 -4 M84 100 l-4 -6 M160 104 l6 -4 M156 100 l4 -6" stroke="#2B1B10" stroke-width="2.5" stroke-linecap="round"/>
    ${blush(72, 168, 138, 14)}${w3(120, 138)}
    ${G(`<ellipse cx="48" cy="160" rx="14" ry="18" fill="${B}"/>`)}
    ${limb('M190 150 Q206 130 206 102', 6, '#FFE082')}${G(`<circle cx="206" cy="94" r="12" fill="#FFE27A"/>`, 4)}${G(`<ellipse cx="192" cy="154" rx="14" ry="18" fill="${B}"/>`)}`);
  MON.toke = { name: ['トケッタ', 'トケリボン', 'トケクイーン'], type: 'C', style: 'cute', group: '単位・比例と 反比例', draw: [() => CH.toketta(), o2, o3] };

  // ===== グラフィ（グラフ・グラフと 代表値）=====
  const V = '#9C6ADE', VD = '#7A48BF', VL = '#E3D2FA';
  const bars = (x, y, hs, w = 16, cs = ['#FF8A65', '#FFD54F', '#4DD0E1', '#8FDDB0']) => G(hs.map((h, i) => `<rect x="${x + i * (w + 6)}" y="${y - h}" width="${w}" height="${h}" rx="3" fill="${cs[i % cs.length]}"/>`).join(''), 4);
  // 2：グラフィール（立ち上がった とり。大きな つばさ・グラフの とさか・ぼうグラフの しっぽ）
  const g2 = () => svg(`
    ${bars(150, 222, [22, 34, 18], 12, ['#FF8A65', '#FFD54F', '#4DD0E1'])}
    ${G(`<path d="M86 132 Q30 112 8 140 Q30 142 34 156 Q16 162 14 182 Q50 170 84 168 Z" fill="${VL}"/><path d="M154 132 Q210 112 232 140 Q210 142 206 156 Q224 162 226 182 Q190 170 156 168 Z" fill="${VL}"/>`)}
    ${G(`<path d="M102 202 l-6 20 M110 204 l0 20 M138 202 l6 20 M130 204 l0 20" fill="none" stroke="#FFB74D" stroke-width="6"/>`, 4)}
    ${G(`<path d="M84 134 Q80 210 120 210 Q160 210 156 134 Z" fill="${V}"/>`)}
    <path d="M96 190 L108 176 L120 184 L134 164 L146 172" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="108" cy="176" r="4" fill="#FFD54F"/><circle cx="134" cy="164" r="4" fill="#FFD54F"/>
    ${bars(84, 44, [24, 40, 30, 16], 14)}
    ${G(`<ellipse cx="120" cy="92" rx="52" ry="48" fill="${V}"/>`)}
    <ellipse cx="120" cy="100" rx="36" ry="30" fill="${VL}"/>
    ${G(`<path d="M114 108 L126 108 L120 118 Z" fill="#FFB74D"/>`, 3)}
    ${big(102, 92, 8, '#2B1B10')}${big(138, 92, 8, '#2B1B10')}${blush(84, 156, 110, 10)}
    ${G(`<path d="M152 52 L138 42 L140 60 Z M152 52 L166 44 L164 62 Z" fill="#FF9EBB"/>`, 3.5)}
    ${sp(30, 70, 8)}${sp(212, 74, 7, '#FFC9D9')}`);
  const g3 = () => svg(`
    ${sp(24, 40, 10)}${sp(216, 34, 9, '#FFC9D9')}${sp(16, 200, 7, '#B8EBCF')}${sp(224, 198, 8)}
    ${G(`<path d="M60 120 Q2 120 4 52 Q30 70 46 84 Q44 52 60 40 Q66 76 70 100 Z" fill="#CDB6F5"/><path d="M180 120 Q238 120 236 52 Q210 70 194 84 Q196 52 180 40 Q174 76 170 100 Z" fill="#CDB6F5"/>`)}
    ${sp(30, 80, 6, '#fff')}${sp(210, 80, 6, '#fff')}
    ${G(`<path d="M62 120 Q28 180 40 228 L200 228 Q212 180 178 120 Z" fill="#3F2A7A"/>`)}
    <path d="M58 210 L82 186 L104 198 L130 170 L156 184 L184 160" fill="none" stroke="#FFE27A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${sp(82, 186, 6, '#fff')}${sp(130, 170, 6, '#fff')}${sp(184, 160, 6, '#fff')}
    ${G(`<ellipse cx="120" cy="134" rx="72" ry="76" fill="${V}"/>`)}
    ${bars(80, 72, [24, 40, 54, 32], 14, ['#FFE27A', '#FFC9D9', '#FFE27A', '#B8EBCF'])}
    ${G(`<path d="M76 74 L164 74" fill="none" stroke-width="5"/>`, 4)}<circle cx="120" cy="80" r="6" fill="#FF9EBB" stroke="${OL}" stroke-width="3"/>
    ${big(96, 120, 10, '#2B1B10')}${big(144, 120, 10, '#2B1B10')}
    <path d="M82 108 l-6 -4 M86 104 l-4 -6 M158 108 l6 -4 M154 104 l4 -6" stroke="#2B1B10" stroke-width="2.5" stroke-linecap="round"/>
    ${blush(74, 166, 144, 14)}${w3(120, 144)}
    ${G(`<path d="M196 160 L208 96" fill="none" stroke-width="5"/>`, 4)}${G(`<path d="M214 70 A20 20 0 1 0 214 106 A14 14 0 1 1 214 70 Z" fill="#FFE27A"/>`, 3.5)}
    ${G(`<ellipse cx="48" cy="164" rx="13" ry="11" fill="${V}"/><ellipse cx="194" cy="164" rx="13" ry="11" fill="${V}"/>`)}`);
  MON.graphy = { name: ['グラフィ', 'グラフィール', 'グラフィーナ'], type: 'D', style: 'cute', group: 'グラフ・代表値', draw: [() => CH.graphy(), g2, g3] };
})();
