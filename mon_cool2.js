// かっこいい系 その2：ハヤテン（風の けもの）・ワリフィン（さめ）
(() => {
  const { OL, G, svg, eye, blush, w3, grin, fang, brows, limb } = MB;

  // ===== ハヤテン（ハカリ・速さと 単位量）=====
  const B = '#42A5F5', BD = '#1565C0', W = '#FFFFFF', GY = '#FFD54F';
  const swirl = (x, y, s, c = W) => `<path d="M${x} ${y} q${s} ${-s} ${s * 1.6} 0 q${s * .5} ${s * .9} ${-s * .4} ${s * 1.1} q${-s * .9} 0 ${-s * .6} ${-s * .8}" fill="none" stroke="${c}" stroke-width="${s * .45}" stroke-linecap="round"/>`;
  const speed = (x, y) => `<path d="M${x} ${y} h-40 M${x + 6} ${y + 18} h-54 M${x} ${y + 36} h-34" stroke="#90CAF9" stroke-width="6" stroke-linecap="round"/>`;
  const h1 = () => svg(`<g transform="translate(0 18)">
    ${G(`<path d="M150 182 Q196 186 196 150 Q186 166 166 166 Z" fill="${B}"/>`)}${swirl(186, 150, 8)}
    ${G(`<ellipse cx="98" cy="200" rx="14" ry="8" fill="${BD}"/><ellipse cx="142" cy="200" rx="14" ry="8" fill="${BD}"/>
      <ellipse cx="120" cy="164" rx="44" ry="38" fill="${B}"/>`)}
    <ellipse cx="120" cy="174" rx="26" ry="22" fill="${W}"/>
    ${G(`<path d="M76 92 Q58 48 88 54 Q100 70 100 86 Z" fill="${B}"/><path d="M164 92 Q182 48 152 54 Q140 70 140 86 Z" fill="${B}"/>`)}
    ${swirl(78, 64, 9)}${swirl(150, 64, 9)}
    ${G(`<ellipse cx="120" cy="112" rx="56" ry="46" fill="${B}"/>`)}
    <ellipse cx="120" cy="126" rx="34" ry="22" fill="${W}"/>
    ${eye(100, 108, 8, 11)}${eye(140, 108, 8, 11)}${blush(82, 158, 126)}${w3(120, 128)}</g>`);
  const h2 = () => svg(`
    ${speed(54, 110)}
    ${G(`<path d="M78 118 Q30 110 10 132 Q36 128 50 140 Q36 148 22 168 Q60 152 84 140 Z" fill="${GY}"/>`)}
    ${G(`<path d="M152 182 Q206 200 222 150 Q204 170 182 166 Z" fill="${B}"/>`)}${swirl(210, 150, 9)}
    ${G(`<path d="M96 186 L80 222 L100 224 L112 192 Z M140 186 L160 214 L174 204 L152 182 Z" fill="${B}"/>`)}
    ${G(`<path d="M86 124 Q82 196 124 196 Q164 194 156 124 Z" fill="${B}"/>`)}
    <path d="M102 140 Q122 132 142 140 Q142 184 122 186 Q102 184 102 140 Z" fill="${W}"/>
    ${limb('M88 140 Q66 150 60 172', 14, B)}${limb('M154 140 Q176 128 186 106', 14, B)}
    ${G(`<path d="M86 126 Q122 146 158 126 L154 140 Q122 158 90 140 Z" fill="${GY}"/>`, 4)}
    ${G(`<path d="M88 66 L70 10 L114 48 Z M156 66 L174 10 L130 48 Z" fill="${B}"/>`)}
    <path d="M90 54 L80 24 L104 46 Z M154 54 L164 24 L140 46 Z" fill="${W}"/>
    ${G(`<ellipse cx="122" cy="86" rx="48" ry="42" fill="${B}"/>`)}
    ${G(`<rect x="86" y="44" width="72" height="20" rx="10" fill="${BD}"/><circle cx="106" cy="54" r="11" fill="${GY}"/><circle cx="138" cy="54" r="11" fill="${GY}"/>`, 4)}
    <path d="M100 100 Q122 92 144 100 Q140 118 122 120 Q104 118 100 100 Z" fill="${W}"/>
    ${eye(106, 86, 7, 9)}${eye(140, 86, 7, 9)}${brows(106, 140, 76)}${grin(123, 104, 9)}${fang(118, 105)}`);
  const h3 = () => svg(`
    ${speed(40, 150)}
    ${G(`<rect x="44" y="88" width="30" height="66" rx="14" fill="#90A4AE"/><rect x="166" y="88" width="30" height="66" rx="14" fill="#90A4AE"/>`)}
    ${G(`<path d="M48 154 Q59 196 70 154 Z M170 154 Q181 196 192 154 Z" fill="#FF7043"/>`, 4)}<path d="M54 156 Q59 176 64 156 Z M176 156 Q181 176 186 156 Z" fill="${GY}"/>
    ${G(`<path d="M164 196 Q220 206 230 150 Q210 176 186 174 Z" fill="${B}"/>`)}
    ${G(`<path d="M84 196 h30 v30 h-30 Z M126 196 h30 v30 h-30 Z" fill="${BD}"/>`)}
    <path d="M86 226 l5 -9 l5 9 M100 226 l5 -9 l5 9 M128 226 l5 -9 l5 9 M142 226 l5 -9 l5 9" fill="#fff" stroke="${OL}" stroke-width="2.5"/>
    ${G(`<path d="M70 130 Q62 208 120 208 Q178 208 170 130 Z" fill="${B}"/>`)}
    <path d="M96 146 Q120 136 144 146 L140 196 Q120 204 100 196 Z" fill="${W}"/>
    ${G(`<path d="M96 150 L144 150 L140 180 Q120 190 100 180 Z" fill="#B0BEC5"/>`, 4)}<path d="M108 160 h24 M110 170 h20" stroke="${BD}" stroke-width="4" stroke-linecap="round"/>
    ${limb('M72 146 Q48 170 54 194', 20, B)}${limb('M168 146 Q192 170 186 194', 20, B)}
    <path d="M44 198 l5 10 l5 -8 l4 10 M196 198 l-5 10 l-5 -8 l-4 10" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    ${G(`<path d="M66 122 Q40 98 60 80 Q72 100 92 104 Z M174 122 Q200 98 180 80 Q168 100 148 104 Z" fill="${W}"/>`)}
    ${G(`<path d="M86 60 L66 2 L114 42 Z M154 60 L174 2 L126 42 Z" fill="${B}"/>`)}
    <path d="M88 48 L76 16 L104 40 Z M152 48 L164 16 L136 40 Z" fill="${W}"/>
    ${G(`<path d="M74 86 Q74 40 120 40 Q166 40 166 86 Q166 122 120 126 Q74 122 74 86 Z" fill="${B}"/>`)}
    <path d="M96 100 Q120 90 144 100 Q142 122 120 124 Q98 122 96 100 Z" fill="${W}"/>
    ${G(`<path d="M76 70 L164 70 L158 92 L82 92 Z" fill="${BD}"/>`, 4)}<path d="M88 80 L112 84 M152 80 L128 84" stroke="${GY}" stroke-width="8" stroke-linecap="round"/>
    <path d="M110 110 h20" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>${fang(113, 110)}${fang(127, 110)}`);
  MON.hayate = { name: ['ハヤテン', 'ハヤテイル', 'ハヤテガロウ'], type: 'C', style: 'cool', group: '速さ・単位量あたり', draw: [h1, h2, h3] };

  // ===== ワリフィン（ハカリ・割合と 比）=====
  const N = '#1E88E5', ND = '#0D47A1', WB = '#E3F2FD';
  const pct = (x, y, s, c = W) => `<circle cx="${x - s * .55}" cy="${y - s * .55}" r="${s * .28}" fill="none" stroke="${c}" stroke-width="${s * .18}"/><circle cx="${x + s * .55}" cy="${y + s * .55}" r="${s * .28}" fill="none" stroke="${c}" stroke-width="${s * .18}"/><path d="M${x + s * .7} ${y - s * .8} L${x - s * .7} ${y + s * .8}" stroke="${c}" stroke-width="${s * .18}" stroke-linecap="round"/>`;
  const bub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(144,202,249,.5)" stroke="#64B5F6" stroke-width="3"/>`;
  const f1 = () => svg(`<g transform="translate(0 14)">
    ${bub(40, 70, 9)}${bub(58, 44, 6)}${bub(196, 60, 7)}
    ${G(`<path d="M176 140 L214 110 L210 170 Z" fill="${N}"/><path d="M110 76 Q124 44 150 56 Q140 70 140 86 Z" fill="${N}"/>`)}
    ${pct(132, 66, 12)}
    ${G(`<ellipse cx="120" cy="146" rx="66" ry="56" fill="${N}"/>`)}
    <path d="M62 160 Q120 210 178 160 Q170 196 120 200 Q70 196 62 160 Z" fill="${WB}"/>
    ${G(`<path d="M76 172 Q60 186 64 200 Q80 192 88 180 Z M164 172 Q180 186 176 200 Q160 192 152 180 Z" fill="${N}"/>`, 4)}
    ${eye(100, 138, 9, 12)}${eye(142, 138, 9, 12)}${blush(82, 160, 158)}
    <path d="M110 166 q5 6 10 0 q5 6 10 0" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/></g>`);
  const f2 = () => svg(`
    ${bub(30, 60, 8)}${bub(212, 46, 9)}
    ${G(`<path d="M150 190 Q196 196 210 160 L224 200 Q190 214 156 206 Z" fill="${N}"/>`)}
    ${G(`<ellipse cx="100" cy="224" rx="18" ry="9" fill="${ND}"/><ellipse cx="140" cy="224" rx="18" ry="9" fill="${ND}"/>
      <path d="M82 130 Q76 214 120 216 Q164 214 158 130 Z" fill="${N}"/>`)}
    <path d="M96 150 Q120 142 144 150 Q144 206 120 208 Q96 206 96 150 Z" fill="${WB}"/>
    ${G(`<path d="M84 142 Q50 150 44 182 Q70 168 88 168 Z M156 142 Q190 150 196 182 Q170 168 152 168 Z" fill="${N}"/>`)}
    ${G(`<path d="M104 46 Q118 0 150 14 Q136 30 140 54 Z" fill="${N}"/>`)}${pct(130, 30, 12)}
    ${G(`<path d="M68 96 Q68 44 120 44 Q172 44 172 96 Q172 136 120 138 Q68 136 68 96 Z" fill="${N}"/>`)}
    <path d="M80 112 Q120 146 160 112 Q156 132 120 136 Q84 132 80 112 Z" fill="${WB}"/>
    <path d="M74 98 l6 -4 M74 108 l6 -4 M166 98 l-6 -4 M166 108 l-6 -4" stroke="${ND}" stroke-width="3" stroke-linecap="round"/>
    ${eye(102, 90, 7.5, 10)}${eye(138, 90, 7.5, 10)}${brows(102, 138, 76)}
    <path d="M100 114 Q120 128 140 114 Z" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M104 115 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5" fill="none" stroke="${OL}" stroke-width="2"/>`);
  const f3 = () => svg(`
    ${G(`<path d="M196 40 V226" fill="none" stroke-width="7"/>`)}<path d="M196 40 V226" stroke="#FFC21A" stroke-width="4"/>
    ${G(`<path d="M196 40 L180 16 L184 44 L172 40 L196 70 L220 40 L208 44 L212 16 Z" fill="#FFC21A"/>`, 4)}
    ${G(`<path d="M158 200 Q210 210 232 170 L236 222 Q196 232 160 216 Z" fill="${N}"/>`)}
    ${G(`<ellipse cx="88" cy="226" rx="26" ry="12" fill="${ND}"/><ellipse cx="148" cy="226" rx="26" ry="12" fill="${ND}"/>
      <path d="M58 136 Q50 222 118 222 Q186 222 178 136 Z" fill="${N}"/>`)}
    <path d="M84 152 Q118 140 152 152 Q152 212 118 214 Q84 212 84 152 Z" fill="${WB}"/>
    ${limb('M62 150 Q40 176 46 200', 20, N)}${G(`<circle cx="46" cy="204" r="30" fill="#FFC21A"/>`)}${pct(46, 204, 22, OL)}
    ${limb('M174 150 Q196 140 196 120', 18, N)}${G(`<circle cx="196" cy="116" r="12" fill="${N}"/>`, 4)}
    ${G(`<path d="M88 60 Q100 -2 142 6 Q124 30 130 64 Z" fill="${ND}"/>`)}
    ${G(`<path d="M70 108 Q22 92 18 60 Q50 76 74 84 Z M166 108 Q214 92 218 60 Q186 76 162 84 Z" fill="${ND}"/>`)}
    ${G(`<path d="M62 100 Q62 44 118 44 Q174 44 174 100 Q174 142 118 144 Q62 142 62 100 Z" fill="${N}"/>`)}
    <path d="M74 116 Q118 154 162 116 Q158 138 118 142 Q78 138 74 116 Z" fill="${WB}"/>
    ${G(`<path d="M88 54 L94 30 L106 46 L118 24 L130 46 L142 30 L148 54 Z" fill="#FFC21A"/>`, 4)}
    <path d="M86 84 L110 92 M150 84 L126 92" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="100" cy="98" rx="6" ry="7" fill="#FFE14D" stroke="${OL}" stroke-width="3"/><ellipse cx="136" cy="98" rx="6" ry="7" fill="#FFE14D" stroke="${OL}" stroke-width="3"/>
    <path d="M94 120 Q118 136 142 120 Z" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M98 121 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6" fill="none" stroke="${OL}" stroke-width="2"/>`);
  MON.shark = { name: ['ワリフィン', 'パーシャーク', 'ギガロドン'], type: 'C', style: 'cool', group: '割合・比', draw: [f1, f2, f3] };
})();
