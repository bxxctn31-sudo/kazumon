// 進化の 見本（オリジナル）。EV.name() → SVG（viewBox 0 0 240 240）
const EV = (() => {
  const OL = '#4A3020', SOFT = '#6E5A57';
  const G = (inner, w = 5, c = OL) => `<g stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const plus = (x, y, r, fill) => `<path d="M${x - r * .35} ${y - r} h${r * .7} v${r * .65} h${r * .65} v${r * .7} h${-r * .65} v${r * .65} h${-r * .7} v${-r * .65} h${-r * .65} v${-r * .7} h${r * .65} z" fill="${fill}"/>`;
  const eye = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2B1B10"/><circle cx="${x + rx * .3}" cy="${y - ry * .35}" r="${rx * .4}" fill="#fff"/>`;
  const svg = b => `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  // 腕など：ふちどりの 太い 線
  const limb = (d, w, fill) => `<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w + 10}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;

  // ===== かっこいい系（カズ・分数の計算）=====
  // 1：プラッチ（小さくて かわいい 子ども）
  function cool1() {
    const c = '#FF7A45', d = '#E85A28';
    return svg(`<g transform="translate(20 30)">
      ${G(`<path d="M140 166 Q178 160 176 128" fill="none" stroke-width="9"/>`)}<path d="M140 166 Q178 160 176 128" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      ${G(plus(176, 122, 14, '#FFD54F'))}
      ${G(`<ellipse cx="78" cy="186" rx="15" ry="9" fill="${d}"/><ellipse cx="122" cy="186" rx="15" ry="9" fill="${d}"/>
        <ellipse cx="100" cy="150" rx="46" ry="38" fill="${c}"/><ellipse cx="56" cy="148" rx="11" ry="15" fill="${c}"/><ellipse cx="144" cy="148" rx="11" ry="15" fill="${c}"/>`)}
      <ellipse cx="100" cy="160" rx="27" ry="22" fill="#FFF1E0"/>${plus(100, 160, 9, '#FFB385')}
      ${G(plus(58, 42, 18, c) + plus(142, 42, 18, c) + `<ellipse cx="100" cy="98" rx="62" ry="52" fill="${c}"/>`)}
      ${plus(58, 42, 8, '#FFD54F')}${plus(142, 42, 8, '#FFD54F')}
      ${eye(78, 98, 8, 11)}${eye(122, 98, 8, 11)}
      <ellipse cx="60" cy="118" rx="10" ry="6" fill="#FF8FA3" opacity=".75"/><ellipse cx="140" cy="118" rx="10" ry="6" fill="#FF8FA3" opacity=".75"/>
      <path d="M92 116 q4 6 8 0 q4 6 8 0" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/></g>`);
  }
  // 2：プラッガー（顔は 1だんかいの まま。耳が のびて マフラー・こぶしに プラスの バンド）
  function cool2() {
    const c = '#FF6A35', d = '#D9481C', y = '#FFD54F', cr = '#FFF1E0';
    return svg(`
      ${G(`<path d="M62 132 Q20 140 8 176 Q34 162 52 168 Q40 150 70 146 Z" fill="#fff"/>`)}
      ${G(`<path d="M160 196 Q214 196 216 142" fill="none" stroke-width="20"/>`)}<path d="M160 196 Q214 196 216 142" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
      ${G(plus(216, 128, 20, y))}${plus(216, 128, 9, '#FFF3B0')}
      ${G(`<ellipse cx="96" cy="222" rx="20" ry="11" fill="${d}"/><ellipse cx="144" cy="222" rx="20" ry="11" fill="${d}"/>
        <path d="M76 160 Q72 220 120 220 Q168 220 164 160 Z" fill="${c}"/>`)}
      <path d="M96 176 Q120 168 144 176 Q144 212 120 212 Q96 212 96 176 Z" fill="${cr}"/>${plus(120, 192, 10, '#FFB385')}
      ${limb('M164 168 Q186 156 188 132', 18, c)}${G(`<circle cx="188" cy="124" r="15" fill="${c}"/><rect x="176" y="134" width="24" height="9" rx="4" fill="${y}"/>`, 4)}
      ${limb('M78 172 Q62 188 66 204', 18, c)}${G(`<circle cx="67" cy="208" r="13" fill="${c}"/>`, 5)}
      ${G(`<path d="M70 150 Q120 176 170 150 L166 166 Q120 186 74 166 Z" fill="#fff"/>`)}
      ${G(`<path d="M74 70 L52 4 L108 46 Z" fill="${c}"/><path d="M166 70 L188 4 L132 46 Z" fill="${c}"/>`)}
      <path d="M76 58 L62 18 L98 46 Z M164 58 L178 18 L142 46 Z" fill="${y}"/>
      ${G(plus(52, 8, 12, y) + plus(188, 8, 12, y), 4)}
      ${G(`<ellipse cx="120" cy="100" rx="66" ry="56" fill="${c}"/>`)}
      ${G(plus(120, 58, 9, y), 3)}
      ${eye(97, 100, 9, 12)}${eye(143, 100, 9, 12)}
      <path d="M82 80 L106 86 M158 80 L134 86" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="78" cy="122" rx="11" ry="6" fill="#FF8FA3" opacity=".75"/><ellipse cx="162" cy="122" rx="11" ry="6" fill="#FF8FA3" opacity=".75"/>
      <path d="M108 120 Q120 132 132 120" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M114 121 l3 6 l3 -5" fill="#fff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`);
  }
  // 3：プラグレオン（大きな ライオンの きし。プラスの かんむり・金の よろい・マント）
  function cool3() {
    const c = '#F4511E', d = '#B7330E', y = '#FFC21A', g2 = '#FFE082', cape = '#C62828';
    const mane = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2 - Math.PI / 2, a1 = a - .2, a2 = a + .2, r1 = 52, r2 = 82;
      return `M${120 + Math.cos(a1) * r1} ${92 + Math.sin(a1) * r1 * .9} L${120 + Math.cos(a) * r2} ${92 + Math.sin(a) * r2 * .9} L${120 + Math.cos(a2) * r1} ${92 + Math.sin(a2) * r1 * .9}`; }).join(' ');
    return svg(`
      ${G(`<path d="M70 120 Q30 180 34 232 L206 232 Q210 180 170 120 Z" fill="${cape}"/>`)}
      <path d="M60 170 Q52 200 54 226 M180 170 Q188 200 186 226" stroke="#9E1F1F" stroke-width="4" fill="none"/>
      ${G(`<path d="M168 212 Q222 214 226 160" fill="none" stroke-width="20"/>`)}<path d="M168 212 Q222 214 226 160" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
      ${G(`<path d="M226 134 Q240 150 232 166 Q226 176 218 166 Q210 150 226 134 Z" fill="${y}"/>`, 4)}
      ${G(`<ellipse cx="88" cy="224" rx="26" ry="13" fill="${d}"/><ellipse cx="152" cy="224" rx="26" ry="13" fill="${d}"/>
        <path d="M62 150 Q56 226 120 226 Q184 226 178 150 Z" fill="${c}"/>`)}
      ${G(`<path d="M86 146 L154 146 L150 196 Q120 214 90 196 Z" fill="${y}"/>`, 5)}
      <path d="M94 154 L146 154 L143 192 Q120 206 97 192 Z" fill="${g2}"/>${G(plus(120, 174, 15, '#E53935'), 3)}
      ${limb('M66 164 Q46 186 52 206', 22, c)}${limb('M174 164 Q194 186 188 206', 22, c)}
      ${G(`<rect x="38" y="196" width="28" height="18" rx="6" fill="${y}"/><rect x="174" y="196" width="28" height="18" rx="6" fill="${y}"/>`, 4)}
      ${G(`<ellipse cx="66" cy="150" rx="22" ry="16" fill="${y}"/><ellipse cx="174" cy="150" rx="22" ry="16" fill="${y}"/>`, 4)}
      ${G(`<path d="${mane}" fill="#FFA726"/>`, 4)}
      ${G(`<ellipse cx="120" cy="96" rx="56" ry="48" fill="${c}"/>`)}
      ${G(`<path d="M84 58 L80 24 L98 40 L106 14 L120 34 L134 14 L142 40 L160 24 L156 58 Z" fill="${y}"/>`, 4)}
      ${plus(120, 46, 8, '#E53935')}
      ${eye(100, 98, 8, 11)}${eye(140, 98, 8, 11)}
      <path d="M84 80 L110 88 M156 80 L130 88" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="84" cy="118" rx="10" ry="6" fill="#FF8FA3" opacity=".6"/><ellipse cx="156" cy="118" rx="10" ry="6" fill="#FF8FA3" opacity=".6"/>
      ${G(`<ellipse cx="120" cy="118" rx="18" ry="11" fill="#FFF1E0"/>`, 4)}
      <path d="M113 112 L127 112 L120 119 Z" fill="${OL}"/><path d="M110 124 Q120 132 130 124" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`);
  }

  // ===== かわいい系（カタチ・図形の性質）=====
  const blush = (x1, x2, y, r = 9) => `<ellipse cx="${x1}" cy="${y}" rx="${r}" ry="${r * .6}" fill="#FFA6BE" opacity=".8"/><ellipse cx="${x2}" cy="${y}" rx="${r}" ry="${r * .6}" fill="#FFA6BE" opacity=".8"/>`;
  const dot = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2B1B10"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .38}" fill="#fff"/>`;
  // 1：コロン（小さな おもち。三角の 耳）
  function cute1() {
    const b = '#F3FFF8';
    return svg(`<g transform="translate(0 18)">
      ${G(`<path d="M84 128 L90 98 L110 118 Z" fill="${b}"/><path d="M156 128 L150 98 L130 118 Z" fill="${b}"/>`, 4, SOFT)}
      <path d="M90 120 L92 106 L102 116 Z M150 120 L148 106 L138 116 Z" fill="#FFC9D9"/>
      ${G(`<ellipse cx="100" cy="196" rx="12" ry="7" fill="${b}"/><ellipse cx="140" cy="196" rx="12" ry="7" fill="${b}"/>
        <path d="M66 162 Q66 110 120 110 Q174 110 174 162 Q174 196 120 196 Q66 196 66 162 Z" fill="${b}"/>`, 4, SOFT)}
      <path d="M114 124 L120 114 L126 124 Z" fill="#8FDDB0"/>
      ${dot(102, 156)}${dot(138, 156)}${blush(90, 150, 170)}
      <path d="M115 166 q5 5 10 0" fill="none" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>
      ${G(`<path d="M70 172 q-8 4 -6 12 M170 172 q8 4 6 12" fill="none"/>`, 4, SOFT)}</g>`);
  }
  // 2：コロリボン（おもちが 少し 大きく。耳に リボン・星の しっぽ・まわりに 小さな 図形）
  function cute2() {
    const b = '#EFFFF6', p = '#FF9EBB';
    const om = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2B1B10"/><circle cx="${x + 2}" cy="${y - 2.4}" r="2.4" fill="#fff"/><circle cx="${x - 2}" cy="${y + 2}" r="1.2" fill="#fff"/>`;
    return svg(`
      <path d="M36 70 l8 -14 l8 14 Z" fill="#B8EBCF"/><circle cx="206" cy="66" r="8" fill="#FFD1DF"/><rect x="196" y="186" width="13" height="13" rx="3" fill="#FFE9A3" transform="rotate(15 202 192)"/><path d="M26 176 l6 -10 l6 10Z" fill="#FFD1DF"/>
      ${G(`<path d="M176 184 l7 -11 l2 13 l13 2 l-11 7 l4 13 l-11 -7 l-11 7 l4 -13 l-11 -7 l13 -2 z" fill="#FFE27A"/>`, 4, SOFT)}
      ${G(`<path d="M74 118 L78 64 L116 100 Z" fill="${b}"/><path d="M166 118 L162 64 L124 100 Z" fill="${b}"/>`, 4, SOFT)}
      <path d="M82 104 L84 78 L104 98 Z M158 104 L156 78 L136 98 Z" fill="#FFC9D9"/>
      ${G(`<path d="M160 72 L144 60 L146 80 Z" fill="${p}"/><path d="M160 72 L176 62 L174 82 Z" fill="${p}"/><circle cx="160" cy="72" r="6" fill="#FFD1DF"/>`, 3.5, SOFT)}
      ${G(`<ellipse cx="98" cy="214" rx="14" ry="8" fill="${b}"/><ellipse cx="142" cy="214" rx="14" ry="8" fill="${b}"/>
        <path d="M54 160 Q54 96 120 96 Q186 96 186 160 Q186 214 120 214 Q54 214 54 160 Z" fill="${b}"/>`, 4, SOFT)}
      <path d="M112 112 L120 100 L128 112 Z" fill="#8FDDB0"/>
      ${om(98, 150, 7.5)}${om(142, 150, 7.5)}${blush(82, 158, 168, 12)}
      <path d="M112 166 q4 5 8 0 q4 5 8 0" fill="none" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>
      ${G(`<ellipse cx="62" cy="182" rx="11" ry="9" fill="${b}"/><ellipse cx="178" cy="176" rx="11" ry="9" fill="${b}"/>`, 4, SOFT)}
      ${G(`<path d="M166 162 L180 148 L194 162 L180 176 Z" fill="${p}"/>`, 3.5, SOFT)}`);
  }
  // 3：コロフェアリ（大きな おもちの ようせい。ハートの 羽・図形の ティアラ・フリルの スカート・星の ステッキ）
  function cute3() {
    const b = '#FBF6FF', p = '#FF9EBB', w = 'rgba(214,196,255,.75)';
    const om = (x, y, r = 9) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#3A2350"/><circle cx="${x + 3}" cy="${y - 4}" r="3.4" fill="#fff"/><circle cx="${x - 3}" cy="${y + 4}" r="1.8" fill="#fff"/>`;
    const sp = (x, y, s, c = '#FFE27A') => `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z" fill="${c}"/>`;
    return svg(`
      ${G(`<path d="M74 120 C30 60 0 100 24 128 C6 150 40 176 76 150 Z" fill="${w}"/><path d="M166 120 C210 60 240 100 216 128 C234 150 200 176 164 150 Z" fill="${w}"/>`, 4, '#A58BE0')}
      <path d="M60 124 C40 104 26 112 34 126 M180 124 C200 104 214 112 206 126" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${sp(22, 40, 10)}${sp(216, 34, 8, '#FFC9D9')}${sp(18, 196, 7, '#B8EBCF')}${sp(224, 188, 9)}
      ${G(`<path d="M80 96 Q56 50 74 20 Q100 52 106 90 Z" fill="${b}"/><path d="M160 96 Q184 50 166 20 Q140 52 134 90 Z" fill="${b}"/>`, 4, SOFT)}
      <path d="M84 86 Q70 56 78 36 Q94 58 98 84 Z M156 86 Q170 56 162 36 Q146 58 142 84 Z" fill="#FFC9D9"/>
      ${G(`<path d="M70 40 L60 28 L58 46 Z M70 40 L82 30 L82 48 Z" fill="${p}"/><path d="M170 40 L180 28 L182 46 Z M170 40 L158 30 L158 48 Z" fill="${p}"/>`, 3, SOFT)}
      ${G(`<path d="M56 196 Q66 184 76 196 Q86 184 96 196 Q106 184 120 196 Q134 184 144 196 Q154 184 164 196 Q174 184 184 196 L190 222 Q120 238 50 222 Z" fill="#FFD6E6"/>`, 4, SOFT)}
      <circle cx="80" cy="214" r="3" fill="#fff"/><circle cx="120" cy="222" r="3" fill="#fff"/><circle cx="160" cy="214" r="3" fill="#fff"/>
      ${G(`<path d="M48 148 Q48 86 120 86 Q192 86 192 148 Q192 204 120 204 Q48 204 48 148 Z" fill="${b}"/>`, 4, SOFT)}
      ${G(`<path d="M92 92 L96 70 L108 82 L120 62 L132 82 L144 70 L148 92 Z" fill="#FFE27A"/>`, 3.5, SOFT)}
      <circle cx="120" cy="78" r="5" fill="${p}"/><path d="M98 86 l4 -7 l4 7z" fill="#8FDDB0"/><rect x="136" y="80" width="7" height="7" fill="#9FD3FA"/>
      ${om(96, 140)}${om(144, 140)}
      <path d="M84 128 l-6 -4 M88 124 l-4 -6 M156 128 l6 -4 M152 124 l4 -6" stroke="#3A2350" stroke-width="2.5" stroke-linecap="round"/>
      ${blush(78, 162, 160, 13)}
      <path d="M112 160 q4 5 8 0 q4 5 8 0" fill="none" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>
      ${G(`<ellipse cx="58" cy="172" rx="12" ry="10" fill="${b}"/>`, 4, SOFT)}
      ${G(`<path d="M182 170 L206 110" fill="none"/>`, 4, SOFT)}${G(`<ellipse cx="182" cy="170" rx="12" ry="10" fill="${b}"/>`, 4, SOFT)}
      ${G(`<path d="M208 84 l6 12 l13 1 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -1 z" fill="#FFE27A"/>`, 3.5, SOFT)}`);
  }
  return { cool1, cool2, cool3, cute1, cute2, cute3 };
})();
