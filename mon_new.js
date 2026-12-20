// ===== カズモン：たまご限定・夢幻の塔の カズモン 7種（立体の 絵・オリジナル）=====
//  絵の 元は 見本ページ（scratchpad kz/newmon）。svg の id は nm_ を つけて ほかの 絵と ぶつからないように している。
const NM = (() => {
const OL = '#3A2418';
const svg = (id, defs, b) => `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${b}</svg>`.replace(/id="(\w+)"/g, 'id="nm_$1"').replace(/url\(#(\w+)\)/g, 'url(#nm_$1)');
// 立体の 体：ふち＋グラデ
const rg = (id, c1, c2, c3, cx = '38%', cy = '30%') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="75%"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient>`;
const lg = (id, c1, c2, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
const glow = id => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>`;
const S = (d, fill, w = 4.5) => `<path d="${d}" fill="${fill}" stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const E = (cx, cy, rx, ry, fill, w = 4.5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${OL}" stroke-width="${w}"/>`;
// きらきらの 目（虹彩の 色・ハイライト2つ）
const eye = (x, y, r, iris, lash = 0) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="#1E1028"/>
  <ellipse cx="${x}" cy="${y + r * .35}" rx="${r * .72}" ry="${r * .72}" fill="${iris}" opacity=".95"/>
  <ellipse cx="${x}" cy="${y + r * .5}" rx="${r * .45}" ry="${r * .3}" fill="#fff" opacity=".35"/>
  <circle cx="${x + r * .32}" cy="${y - r * .45}" r="${r * .42}" fill="#fff"/><circle cx="${x - r * .38}" cy="${y + r * .15}" r="${r * .17}" fill="#fff"/>
  ${lash ? `<path d="M${x + r * .7} ${y - r * .9} l${r * .55} ${-r * .35}" stroke="#1E1028" stroke-width="3.5" stroke-linecap="round"/>` : ''}`;
const cheek = (x1, x2, y, r = 9) => `<ellipse cx="${x1}" cy="${y}" rx="${r}" ry="${r * .55}" fill="#FF7FA6" opacity=".55"/><ellipse cx="${x2}" cy="${y}" rx="${r}" ry="${r * .55}" fill="#FF7FA6" opacity=".55"/>
  <path d="M${x1 - 4} ${y - 1} l3 -3 M${x1 + 2} ${y - 1} l3 -3 M${x2 - 4} ${y - 1} l3 -3 M${x2 + 2} ${y - 1} l3 -3" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>`;
const shine = (d, o = .55) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${o}"/>`;
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * .16}" fill="#000" opacity=".16"/>`;
const sp = (x, y, s, c = '#FFF6C8', o = 1) => `<path d="M${x} ${y - s} Q${x + s * .15} ${y - s * .15} ${x + s} ${y} Q${x + s * .15} ${y + s * .15} ${x} ${y + s} Q${x - s * .15} ${y + s * .15} ${x - s} ${y} Q${x - s * .15} ${y - s * .15} ${x} ${y - s}Z" fill="${c}" opacity="${o}"/>`;

// 1 ゼロッピ：ふわふわの ひよこ。頭の 上に 光の わっか（0）
function zero() {
  return svg('z', rg('zb', '#FFFBE8', '#FFE79A', '#F2BE4E') + rg('zw', '#FFF3C4', '#FFD46A', '#E9A93A') + lg('zf', '#FFB861', '#F0802E') + glow('zg'),
  `${shadow(120, 220, 64)}
   <ellipse cx="120" cy="36" rx="40" ry="12" fill="none" stroke="#FFE680" stroke-width="12" filter="url(#zg)" opacity=".9"/>
   <ellipse cx="120" cy="36" rx="40" ry="12" fill="none" stroke="#FFF8D0" stroke-width="5"/>
   ${S('M98 210 l-10 10 M98 210 l0 12 M98 210 l10 10 M142 210 l-10 10 M142 210 l0 12 M142 210 l10 10', 'none', 6).replace(OL, '#E0782A')}
   ${S('M58 124 Q22 132 18 98 Q36 104 44 96 Q34 88 40 74 Q60 92 70 104 Z', 'url(#zw)')}
   ${S('M182 124 Q218 132 222 98 Q204 104 196 96 Q206 88 200 74 Q180 92 170 104 Z', 'url(#zw)')}
   ${S('M120 52 C178 52 192 110 188 148 C184 192 156 214 120 214 C84 214 56 192 52 148 C48 110 62 52 120 52 Z', 'url(#zb)')}
   <path d="M64 150 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0" fill="none" stroke="#F3C460" stroke-width="3" stroke-linecap="round" opacity=".8"/>
   ${S('M112 58 Q106 38 96 42 Q108 46 110 60 M120 56 Q122 34 134 34 Q126 42 126 58', 'none', 4)}
   ${shine('M78 92 Q86 70 108 64')}
   ${eye(98, 112, 11, '#7A4A1A')}${eye(142, 112, 11, '#7A4A1A')}${cheek(80, 160, 138)}
   ${S('M110 130 Q120 124 130 130 Q124 142 120 144 Q116 142 110 130 Z', 'url(#zf)', 3.5)}
   ${sp(200, 46, 11)}${sp(36, 52, 8)}${sp(210, 178, 6, '#FFE680')}`);
}
// 2 イコリン：月の ねこ。しっぽの 先に 三日月、ひたいに 星
function ikori() {
  return svg('i', rg('ib', '#FFFFFF', '#E4DDF7', '#A99BD8') + lg('it', '#C9BDF0', '#7D6CC4') + rg('im', '#FFFBE0', '#FFE27A', '#F2B33D') + glow('ig'),
  `${shadow(118, 222, 60)}
   <path d="M150 198 C206 200 230 178 222 150 C218 138 206 138 208 150 C212 168 196 180 150 180" fill="url(#it)" stroke="${OL}" stroke-width="4.5" stroke-linejoin="round"/>
   <circle cx="214" cy="128" r="20" fill="#FFE680" filter="url(#ig)" opacity=".8"/>
   ${S('M214 110 A18 18 0 1 0 230 136 A14 14 0 1 1 214 110 Z', 'url(#im)', 3.5)}
   ${S('M74 186 C66 150 82 126 118 126 C154 126 170 150 162 186 C158 206 140 214 118 214 C96 214 78 206 74 186 Z', 'url(#ib)')}
   ${E(92, 212, 16, 9, '#EFEAFB', 4)}${E(144, 212, 16, 9, '#EFEAFB', 4)}
   <path d="M86 208 v6 M92 208 v6 M98 208 v6 M138 208 v6 M144 208 v6 M150 208 v6" stroke="#B5A8DE" stroke-width="2"/>
   ${S('M58 80 L46 16 Q72 26 100 50 Z', 'url(#ib)')}${S('M182 80 L194 16 Q168 26 140 50 Z', 'url(#ib)')}
   <path d="M60 66 L54 30 Q70 38 86 52 Z" fill="#FFB8CF"/><path d="M180 66 L186 30 Q170 38 154 52 Z" fill="#FFB8CF"/>
   ${S('M120 38 C176 38 194 72 192 104 C190 138 160 156 120 156 C80 156 50 138 48 104 C46 72 64 38 120 38 Z', 'url(#ib)')}
   <path d="M104 44 Q112 56 108 66 M120 42 Q120 56 120 66 M136 44 Q128 56 132 66" stroke="#B5A8DE" stroke-width="3" fill="none" stroke-linecap="round"/>
   ${sp(120, 80, 9, '#FFD84D')}
   ${shine('M66 84 Q74 60 98 50')}
   ${eye(94, 104, 12, '#4FB0E8', 1)}${eye(146, 104, 12, '#4FB0E8', 1).replace('l' + (12 * .55), 'l' + (12 * .55))}
   ${cheek(74, 166, 130)}
   <path d="M114 124 Q120 128 126 124 M120 126 v4 M112 132 q4 5 8 0 q4 5 8 0" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
   <path d="M34 116 h30 M36 128 h28 M176 116 h30 M176 128 h28" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
   ${S('M86 152 Q120 166 154 152 L152 162 Q120 176 88 162 Z', '#5B48B0', 3.5)}
   <circle cx="120" cy="172" r="10" fill="url(#im)" stroke="${OL}" stroke-width="3"/>
   ${sp(30, 40, 8)}${sp(214, 210, 6)}`);
}
// 3 カッコン：クリスタルの 貝がらを せおう ヤドカリ。はさみは まるい（ ）
function kakko() {
  return svg('k', rg('kb', '#FFE1CF', '#FF9C76', '#D9603E') + lg('kc1', '#E6FBFF', '#8FD3F0') + lg('kc2', '#B4E8FF', '#5AA9E0') + lg('kc3', '#F0DEFF', '#A88BE8') + glow('kg'),
  `${shadow(120, 222, 70)}
   <ellipse cx="128" cy="70" rx="56" ry="46" fill="#BFEFFF" filter="url(#kg)" opacity=".7"/>
   ${S('M86 108 L100 30 L128 14 L158 34 L170 108 Z', 'url(#kc1)')}
   ${S('M100 30 L128 14 L130 108 L86 108 Z', 'url(#kc2)', 3.5)}
   ${S('M128 14 L158 34 L170 108 L130 108 Z', 'url(#kc3)', 3.5)}
   ${S('M70 110 L80 60 L100 52 L104 110 Z', 'url(#kc3)', 3.5)}${S('M158 110 L166 64 L184 72 L184 112 Z', 'url(#kc2)', 3.5)}
   ${shine('M106 36 L104 92', .8)}${sp(146, 52, 7)}
   ${S('M74 180 l-26 18 M84 190 l-18 26 M166 180 l26 18 M156 190 l18 26', 'none', 12)}
   <path d="M74 180 l-26 18 M84 190 l-18 26 M166 180 l26 18 M156 190 l18 26" stroke="#E87650" stroke-width="5" stroke-linecap="round"/>
   ${S('M50 128 C20 140 18 184 46 200 C34 180 36 154 58 146 Z', 'url(#kb)')}
   ${S('M190 128 C220 140 222 184 194 200 C206 180 204 154 182 146 Z', 'url(#kb)')}
   ${S('M120 106 C170 106 188 136 186 160 C184 190 156 204 120 204 C84 204 56 190 54 160 C52 136 70 106 120 106 Z', 'url(#kb)')}
   <circle cx="88" cy="176" r="5" fill="#FFD3BE"/><circle cx="154" cy="182" r="4" fill="#FFD3BE"/><circle cx="142" cy="192" r="3" fill="#FFD3BE"/>
   ${shine('M72 140 Q80 120 104 114')}
   ${S('M96 128 L90 96 M144 128 L150 96', 'none', 6)}
   ${E(88, 92, 15, 15, '#FFFFFF', 4)}${E(152, 92, 15, 15, '#FFFFFF', 4)}
   ${eye(90, 92, 8, '#3A2A6A')}${eye(150, 92, 8, '#3A2A6A')}
   ${cheek(88, 152, 156)}<path d="M108 150 q6 8 12 0 q6 8 12 0" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`);
}
// 4 ツルカメン：やしろを せおう かめ と、頭に のる つるの 子（カズ）
function tsurukame() {
  return svg('t', rg('ts', '#FFB38F', '#F0643C', '#A8361A') + rg('tk', '#FFF6DC', '#FFD99A', '#E0A85A') + lg('tr', '#FF5A5A', '#C42828') + lg('tg', '#FFE680', '#E8A92E'),
  `${shadow(120, 222, 86)}
   ${E(64, 206, 18, 13, 'url(#tk)')}${E(176, 206, 18, 13, 'url(#tk)')}
   ${S('M34 182 C34 112 76 92 120 92 C164 92 206 112 206 182 Z', 'url(#ts)')}
   ${S('M120 104 L152 124 L146 162 L94 162 L88 124 Z', '#C9472A', 3.5)}
   ${S('M88 124 L52 140 M152 124 L188 140 M94 162 L70 180 M146 162 L170 180 M120 104 L120 92', 'none', 3.5)}
   <path d="M98 128 L120 114 L142 128 L138 156 L102 156 Z" fill="url(#tg)" opacity=".85"/>
   <text x="120" y="148" font-size="22" font-weight="900" fill="#B83A18" text-anchor="middle" font-family="serif">寿</text>
   ${shine('M54 150 Q60 118 90 104')}
   ${S('M28 182 Q120 204 212 182 Q210 200 120 206 Q30 200 28 182 Z', 'url(#tk)')}
   <path d="M60 192 h120" stroke="#E0A85A" stroke-width="3" stroke-dasharray="6 6"/>
   ${S('M150 150 C190 150 212 166 222 182 C206 178 196 182 190 176', 'url(#tk)')}
   ${S('M70 112 C44 100 30 76 34 56 Q56 74 74 76 Q62 60 70 42 Q88 70 98 96 Z', '#FFFFFF')}
   ${S('M170 112 C196 100 210 76 206 56 Q184 74 166 76 Q178 60 170 42 Q152 70 142 96 Z', '#FFFFFF')}
   <path d="M38 62 Q48 70 58 72 M42 54 l10 8 M204 62 Q194 70 182 72 M200 54 l-10 8" stroke="#1E1028" stroke-width="4" stroke-linecap="round"/>
   ${S('M120 98 C96 98 90 74 98 60 C104 48 136 48 142 60 C150 74 144 98 120 98 Z', '#FFFFFF')}
   ${S('M120 52 C112 52 108 40 120 34 C132 40 128 52 120 52 Z', 'url(#tr)', 3.5)}
   ${S('M112 82 L120 104 L128 82 Z', 'url(#tg)', 3.5)}
   ${eye(108, 72, 7, '#3A2418')}${eye(132, 72, 7, '#3A2418')}${cheek(100, 140, 86, 6)}
   ${sp(30, 28, 8)}${sp(210, 34, 10)}`);
}
// 5 パイロン：ひすい色の 子りゅう。玉を だいて、しっぽは うずまき
function pairon() {
  return svg('p', rg('pb', '#C9F5CF', '#5CCB74', '#26874A') + rg('pp', '#FFFFFF', '#E6FFF0', '#A8E4BC') + rg('po', '#FFFFFF', '#9FF0FF', '#3EA9D6', '45%', '35%') + lg('ph', '#FFF3A8', '#E8B12E') + glow('pg'),
  `${shadow(110, 222, 70)}
   <path d="M150 196 C214 200 222 140 190 128 C166 120 156 150 178 156 C192 160 196 144 186 142" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/>
   <path d="M150 196 C214 200 222 140 190 128 C166 120 156 150 178 156 C192 160 196 144 186 142" fill="none" stroke="#4CBB66" stroke-width="12" stroke-linecap="round"/>
   <path d="M164 192 l6 -10 l6 8 M196 172 l10 -6 l2 10" fill="#FFE680" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
   ${S('M58 150 C20 140 14 104 26 86 Q38 108 52 110 Q40 90 50 72 Q68 104 76 130 Z', '#3FA85E')}
   <path d="M30 98 Q44 112 58 116 M46 84 Q58 104 66 118" stroke="#A8E4BC" stroke-width="2.5" fill="none"/>
   ${E(80, 212, 18, 11, '#2F9E4B')}${E(136, 212, 18, 11, '#2F9E4B')}
   ${S('M108 118 C152 118 166 150 162 178 C158 204 136 214 108 214 C80 214 58 204 54 178 C50 150 64 118 108 118 Z', 'url(#pb)')}
   ${S('M108 140 C130 140 138 160 136 180 C134 200 122 206 108 206 C94 206 82 200 80 180 C78 160 86 140 108 140 Z', 'url(#pp)', 3.5)}
   <path d="M88 158 h40 M84 174 h48 M86 190 h44" stroke="#A8E4BC" stroke-width="2.5"/>
   <circle cx="108" cy="168" r="26" fill="#9FF0FF" filter="url(#pg)" opacity=".8"/>
   ${E(108, 168, 20, 20, 'url(#po)', 4)}${sp(102, 160, 7, '#fff')}
   ${S('M76 160 Q84 176 92 178', 'none', 14)}<path d="M76 160 Q84 176 92 178" stroke="#5CCB74" stroke-width="7" stroke-linecap="round" fill="none"/>
   ${S('M140 160 Q132 176 124 178', 'none', 14)}<path d="M140 160 Q132 176 124 178" stroke="#5CCB74" stroke-width="7" stroke-linecap="round" fill="none"/>
   ${S('M74 50 Q58 22 66 8 Q74 26 90 36 Z', 'url(#ph)')}${S('M142 50 Q158 22 150 8 Q142 26 126 36 Z', 'url(#ph)')}
   ${S('M108 30 C162 30 176 64 174 92 C172 122 144 136 108 136 C72 136 44 122 42 92 C40 64 54 30 108 30 Z', 'url(#pb)')}
   <path d="M96 34 l12 14 l12 -14 M86 40 l8 10" fill="none" stroke="#2F9E4B" stroke-width="3" stroke-linecap="round"/>
   ${S('M108 98 C134 98 144 108 142 118 C140 130 124 134 108 134 C92 134 76 130 74 118 C72 108 82 98 108 98 Z', 'url(#pp)', 3.5)}
   <ellipse cx="98" cy="114" rx="3" ry="4" fill="${OL}"/><ellipse cx="118" cy="114" rx="3" ry="4" fill="${OL}"/>
   ${shine('M58 78 Q64 50 88 40')}
   ${eye(84, 78, 11, '#D99A1E', 1)}${eye(134, 78, 11, '#D99A1E')}${cheek(62, 154, 100, 8)}
   ${sp(206, 44, 9)}${sp(30, 30, 7)}`);
}
// 6 ナガレイ：水の せいれい りゅう。体の 中を あわが のぼり、ひれは すきとおる
function nagarei() {
  return svg('n', rg('nb', '#D6F1FF', '#59B4F5', '#1F64B8') + lg('nf', '#E8FBFF', '#7FD0F5') + lg('nw', '#B8E6FF', '#3C8EDC') + rg('nr', '#FFFFFF', '#FFE6F4', '#FF9ECF'),
  `<path d="M0 196 Q30 176 60 192 Q90 210 120 192 Q150 174 180 192 Q210 210 240 190 L240 240 L0 240 Z" fill="url(#nw)"/>
   <path d="M0 196 Q30 176 60 192 Q90 210 120 192 Q150 174 180 192 Q210 210 240 190" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
   <path d="M20 214 q10 -6 20 0 M180 220 q10 -6 20 0 M100 222 q10 -6 20 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
   ${S('M150 172 C190 170 214 150 220 112 C206 122 196 120 192 112 C208 102 212 84 206 68 C188 96 166 116 140 136 Z', 'url(#nf)')}
   <path d="M160 160 Q190 140 204 104 M150 150 Q178 124 196 92" stroke="#fff" stroke-width="2.5" fill="none" opacity=".9"/>
   ${S('M114 120 C160 120 174 150 170 176 C168 196 150 204 114 204 C78 204 60 196 58 176 C54 150 68 120 114 120 Z', 'url(#nb)')}
   ${S('M114 146 C134 146 142 162 140 178 C138 194 128 198 114 198 C100 198 90 194 88 178 C86 162 94 146 114 146 Z', '#DDF3FF', 3.5)}
   <circle cx="104" cy="170" r="4" fill="#fff" opacity=".9"/><circle cx="122" cy="184" r="3" fill="#fff" opacity=".9"/><circle cx="114" cy="158" r="2.5" fill="#fff" opacity=".9"/>
   ${S('M58 76 C30 60 26 30 36 14 Q46 36 62 40 Q56 22 66 8 Q80 40 82 62 Z', 'url(#nf)')}
   ${S('M170 76 C198 60 202 30 192 14 Q182 36 166 40 Q172 22 162 8 Q148 40 146 62 Z', 'url(#nf)')}
   ${S('M114 34 C168 34 182 66 180 96 C178 128 150 142 114 142 C78 142 50 128 48 96 C46 66 60 34 114 34 Z', 'url(#nb)')}
   <path d="M100 40 Q114 52 128 40" fill="none" stroke="#1F64B8" stroke-width="3" stroke-linecap="round"/>
   ${E(114, 54, 8, 8, 'url(#nr)', 3)}
   ${shine('M60 90 Q64 60 92 46')}
   ${eye(90, 92, 12, '#2ED3C6', 1)}${eye(138, 92, 12, '#2ED3C6')}${cheek(70, 158, 116)}
   <path d="M106 116 q8 8 16 0" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>
   ${S('M64 164 Q46 176 52 192', 'none', 16)}<path d="M64 164 Q46 176 52 192" stroke="#59B4F5" stroke-width="8" stroke-linecap="round" fill="none"/>
   <circle cx="206" cy="40" r="7" fill="#E8FBFF" stroke="#3C8EDC" stroke-width="3"/><circle cx="222" cy="20" r="4" fill="#E8FBFF" stroke="#3C8EDC" stroke-width="2.5"/><circle cx="24" cy="120" r="5" fill="#E8FBFF" stroke="#3C8EDC" stroke-width="2.5"/>`);
}
// 7 ムゲンオー：宇宙の 王。∞ の 光の 輪、マントに 星空
function mugen() {
  return svg('m', rg('mb', '#B9A6FF', '#6A4BC8', '#2E1D6E') + lg('mc', '#2A1B5E', '#0E0A2A') + lg('mg', '#FFF6B8', '#F0B52E') + rg('mo', '#FFFFFF', '#FFE6FF', '#E08CFF') + glow('mgl'),
  `<path d="M120 112 C92 66 26 66 26 112 C26 158 92 158 120 112 C148 66 214 66 214 112 C214 158 148 158 120 112 Z" fill="none" stroke="#FFD84D" stroke-width="26" filter="url(#mgl)" opacity=".75"/>
   <path d="M120 112 C92 66 26 66 26 112 C26 158 92 158 120 112 C148 66 214 66 214 112 C214 158 148 158 120 112 Z" fill="none" stroke="${OL}" stroke-width="22"/>
   <path d="M120 112 C92 66 26 66 26 112 C26 158 92 158 120 112 C148 66 214 66 214 112 C214 158 148 158 120 112 Z" fill="none" stroke="url(#mg)" stroke-width="13"/>
   <path d="M120 112 C92 66 26 66 26 112 C26 158 92 158 120 112 C148 66 214 66 214 112 C214 158 148 158 120 112 Z" fill="none" stroke="#fff" stroke-width="3" opacity=".8" stroke-dasharray="2 10" stroke-linecap="round"/>
   ${S('M66 146 C52 190 54 226 64 232 L176 232 C186 226 188 190 174 146 Z', 'url(#mc)')}
   ${sp(80, 196, 5)}${sp(158, 212, 4)}${sp(146, 182, 3)}${sp(92, 222, 3)}<circle cx="120" cy="204" r="2" fill="#fff"/><circle cx="72" cy="214" r="1.8" fill="#fff"/><circle cx="168" cy="194" r="1.8" fill="#fff"/>
   ${S('M88 146 C84 184 92 216 120 218 C148 216 156 184 152 146 Z', 'url(#mb)')}
   ${E(120, 180, 17, 17, 'url(#mo)', 4)}
   <path d="M108 180 c0 -9 12 -9 12 0 c0 9 12 9 12 0 c0 -9 -12 -9 -12 0 c0 9 -12 9 -12 0" fill="none" stroke="#7A4BD0" stroke-width="3.5"/>
   ${S('M72 140 Q120 160 168 140 L164 154 Q120 172 76 154 Z', 'url(#mg)', 4)}
   ${S('M86 164 Q66 180 70 202', 'none', 18)}<path d="M86 164 Q66 180 70 202" stroke="#6A4BC8" stroke-width="9" stroke-linecap="round" fill="none"/>
   ${S('M154 164 Q174 180 170 202', 'none', 18)}<path d="M154 164 Q174 180 170 202" stroke="#6A4BC8" stroke-width="9" stroke-linecap="round" fill="none"/>
   ${S('M120 64 C160 64 174 90 172 112 C170 136 150 150 120 150 C90 150 70 136 68 112 C66 90 80 64 120 64 Z', 'url(#mb)')}
   ${shine('M80 104 Q84 82 104 72')}
   ${S('M84 74 L78 34 L100 54 L120 22 L140 54 L162 34 L156 74 Q120 64 84 74 Z', 'url(#mg)', 4)}
   <circle cx="120" cy="50" r="7" fill="url(#mo)" stroke="${OL}" stroke-width="2.5"/><circle cx="96" cy="62" r="4" fill="#6FE0FF" stroke="${OL}" stroke-width="2"/><circle cx="144" cy="62" r="4" fill="#6FE0FF" stroke="${OL}" stroke-width="2"/>
   ${eye(102, 106, 10, '#FFC83D', 1)}${eye(138, 106, 10, '#FFC83D')}${cheek(86, 154, 128, 8)}
   <path d="M110 130 Q120 138 130 130" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>
   ${sp(24, 30, 10)}${sp(214, 26, 12)}${sp(222, 200, 7)}${sp(18, 196, 6)}<circle cx="200" cy="160" r="2" fill="#fff"/><circle cx="40" cy="160" r="2" fill="#fff"/>`);
}

// 2だんめ・3だんめ（v2 の 部品 svg/rg/lg/glow/S/E/eye/cheek/shine/shadow/sp を つかう）
const fin = (d, c1 = '#E8FBFF', w = 4.5) => S(d, c1, w);
const thick = (d, w, col) => `<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w + 10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ===== ゼロッピ系 =====
function zero2() {
  return svg('z2', rg('z2b', '#FFF8DA', '#FFD45E', '#E29A2A') + rg('z2w', '#FFF0B8', '#FFC24A', '#D9862A') + lg('z2f', '#FFB861', '#F0802E') + glow('z2g'),
  `${shadow(120, 224, 62)}
   <ellipse cx="120" cy="20" rx="44" ry="11" fill="none" stroke="#FFE680" stroke-width="12" filter="url(#z2g)"/><ellipse cx="120" cy="20" rx="44" ry="11" fill="none" stroke="#FFF8D0" stroke-width="5"/>
   ${S('M150 176 Q204 204 226 172 Q198 178 188 166 Q216 160 228 134 Q198 146 168 150 Z', 'url(#z2w)')}
   ${S('M98 210 l-10 10 M98 210 l0 12 M98 210 l10 10 M142 210 l-10 10 M142 210 l0 12 M142 210 l10 10', 'none', 6).replace(OL, '#E0782A')}
   ${S('M66 132 Q14 122 8 72 Q34 90 50 86 Q30 68 36 46 Q64 80 84 112 Z', 'url(#z2w)')}
   ${S('M174 132 Q226 122 232 72 Q206 90 190 86 Q210 68 204 46 Q176 80 156 112 Z', 'url(#z2w)')}
   <path d="M20 84 Q40 100 60 106 M40 58 Q56 86 74 108 M220 84 Q200 100 180 106 M200 58 Q184 86 166 108" stroke="#FFF3C4" stroke-width="3" fill="none" stroke-linecap="round"/>
   ${thick('M110 58 Q96 30 82 30 M120 56 Q120 22 132 12 M130 58 Q146 32 160 34', 6, '#FFB84A')}
   ${S('M120 50 C172 50 184 100 182 140 C180 188 156 214 120 214 C84 214 60 188 58 140 C56 100 68 50 120 50 Z', 'url(#z2b)')}
   ${E(120, 166, 32, 38, '#FFF6D6', 3.5)}
   <path d="M98 150 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 M100 168 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0" stroke="#F3C460" stroke-width="2.5" fill="none" stroke-linecap="round"/>
   ${shine('M74 96 Q82 70 106 60')}
   ${eye(98, 104, 11, '#8A4A10', 1)}${eye(142, 104, 11, '#8A4A10')}${cheek(78, 162, 128)}
   ${S('M110 120 Q120 114 130 120 Q124 134 120 136 Q116 134 110 120 Z', 'url(#z2f)', 3.5)}
   ${sp(206, 38, 10)}${sp(30, 30, 8)}${sp(216, 196, 6, '#FFE680')}`);
}
function zero3() {
  return svg('z3', rg('z3b', '#FFFBEA', '#FFD45E', '#E8892A') + lg('z3w', '#FFF3B8', '#FF9A3C', 1, 1) + lg('z3t', '#FFE27A', '#FF5A3C') + rg('z3s', '#FFFFFF', '#FFF2A8', '#FFC83D') + glow('z3g'),
  `<circle cx="120" cy="104" r="84" fill="none" stroke="#FFE680" stroke-width="16" filter="url(#z3g)" opacity=".85"/>
   <circle cx="120" cy="104" r="84" fill="none" stroke="#FFF8D0" stroke-width="4"/>
   ${sp(120, 20, 9, '#fff')}${sp(204, 104, 7, '#fff')}${sp(36, 104, 7, '#fff')}
   ${S('M112 168 Q80 210 40 214 Q66 196 72 182 Q44 192 22 184 Q58 170 96 156 Z', 'url(#z3t)')}
   ${S('M128 168 Q160 210 200 214 Q174 196 168 182 Q196 192 218 184 Q182 170 144 156 Z', 'url(#z3t)')}
   ${S('M120 170 Q114 214 120 236 Q126 214 120 170 Z', 'url(#z3t)', 3.5)}
   ${S('M90 120 Q40 120 6 60 Q30 70 40 64 Q14 44 12 18 Q48 50 62 52 Q52 32 58 10 Q86 56 104 96 Z', 'url(#z3w)')}
   ${S('M150 120 Q200 120 234 60 Q210 70 200 64 Q226 44 228 18 Q192 50 178 52 Q188 32 182 10 Q154 56 136 96 Z', 'url(#z3w)')}
   <path d="M22 60 Q58 90 92 108 M40 34 Q66 70 96 100 M218 60 Q182 90 148 108 M200 34 Q174 70 144 100" stroke="#FFF3C4" stroke-width="3" fill="none" stroke-linecap="round"/>
   ${thick('M110 54 Q92 20 74 22 M120 50 Q118 10 132 0 M130 54 Q150 22 168 26', 6, '#FF8A3C')}
   ${S('M120 46 C162 46 172 84 170 118 C168 156 148 178 120 178 C92 178 72 156 70 118 C68 84 78 46 120 46 Z', 'url(#z3b)')}
   ${E(120, 146, 22, 24, 'url(#z3s)', 3.5)}${sp(120, 146, 12, '#FFFFFF')}
   ${shine('M84 92 Q90 66 110 56')}
   ${eye(102, 96, 10, '#C2410C', 1)}${eye(138, 96, 10, '#C2410C')}${cheek(86, 154, 118, 7)}
   ${S('M112 110 Q120 104 128 110 Q123 122 120 124 Q117 122 112 110 Z', '#FF9F43', 3.5)}`);
}
// ===== イコリン系 =====
function ikori2() {
  return svg('i2', rg('i2b', '#FFFFFF', '#DCD3F5', '#9A8AD2') + lg('i2c', '#3B2E86', '#1C1450') + rg('i2m', '#FFFBE0', '#FFE27A', '#F2B33D') + glow('i2g'),
  `${shadow(120, 224, 56)}
   ${thick('M146 196 C198 198 222 170 214 132 C210 116 198 118 202 130', 11, '#B9ADE4')}
   <circle cx="204" cy="112" r="18" fill="#FFE680" filter="url(#i2g)" opacity=".8"/>
   ${S('M204 94 A18 18 0 1 0 220 120 A14 14 0 1 1 204 94 Z', 'url(#i2m)', 3.5)}
   ${S('M76 150 Q40 200 54 222 L186 222 Q200 200 164 150 Z', 'url(#i2c)')}
   ${sp(70, 206, 4)}${sp(170, 196, 4)}${sp(150, 214, 3)}<circle cx="90" cy="186" r="1.8" fill="#fff"/><circle cx="160" cy="178" r="1.8" fill="#fff"/>
   ${S('M90 220 C84 170 96 140 120 140 C144 140 156 170 150 220 Z', 'url(#i2b)')}
   ${E(100, 222, 14, 8, '#EFEAFB', 4)}${E(140, 222, 14, 8, '#EFEAFB', 4)}
   ${S('M60 78 L50 10 Q78 22 104 48 Z', 'url(#i2b)')}${S('M180 78 L190 10 Q162 22 136 48 Z', 'url(#i2b)')}
   <path d="M62 64 L56 26 Q72 34 88 50 Z" fill="#FFB8CF"/><path d="M178 64 L184 26 Q168 34 152 50 Z" fill="#FFB8CF"/>
   ${S('M120 34 C174 34 190 66 188 98 C186 130 158 148 120 148 C82 148 54 130 52 98 C50 66 66 34 120 34 Z', 'url(#i2b)')}
   ${S('M114 46 A12 12 0 1 0 128 64 A9 9 0 1 1 114 46 Z', 'url(#i2m)', 3)}
   ${shine('M68 82 Q74 58 96 48')}
   ${eye(94, 98, 12, '#3E9BE0', 1)}${eye(146, 98, 12, '#3E9BE0')}${cheek(74, 166, 124)}
   <path d="M114 118 Q120 122 126 118 M120 120 v4 M112 126 q4 5 8 0 q4 5 8 0" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
   <path d="M34 110 h30 M36 122 h28 M176 110 h30 M176 122 h28" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
   ${S('M78 146 Q120 164 162 146 L158 160 Q120 176 82 160 Z', '#FFD84D', 3.5)}${sp(120, 162, 7, '#fff')}
   ${sp(28, 36, 8)}${sp(220, 40, 6)}`);
}
function ikori3() {
  return svg('i3', rg('i3b', '#FFFFFF', '#DCD3F5', '#9A8AD2') + lg('i3a', '#F4F6FF', '#AEB6D6') + lg('i3c', '#3B2E86', '#140E3C') + rg('i3m', '#FFFBE0', '#FFE27A', '#E8A22E') + lg('i3s', '#FFFFFF', '#8FD3FF') + glow('i3g'),
  `${shadow(120, 228, 64)}
   ${S('M70 132 Q20 196 34 232 L206 232 Q220 196 170 132 Z', 'url(#i3c)')}
   ${sp(50, 210, 5)}${sp(190, 200, 4)}${sp(176, 224, 3)}<circle cx="64" cy="186" r="2" fill="#fff"/><circle cx="182" cy="176" r="2" fill="#fff"/>
   <path d="M222 26 L204 150" stroke="#8FD3FF" stroke-width="18" filter="url(#i3g)" opacity=".8"/>
   ${S('M218 18 L228 22 L210 150 L200 148 Z', 'url(#i3s)', 3.5)}${sp(222, 40, 7, '#fff')}
   ${S('M188 146 L222 154', 'none', 10)}<path d="M188 146 L222 154" stroke="#FFD84D" stroke-width="5" stroke-linecap="round"/>
   ${S('M88 228 C80 178 92 140 120 140 C148 140 160 178 152 228 Z', 'url(#i3a)')}
   ${S('M96 160 Q120 150 144 160 L140 200 Q120 210 100 200 Z', 'url(#i3a)', 3.5)}${S('M112 170 A9 9 0 1 0 124 186 A7 7 0 1 1 112 170 Z', 'url(#i3m)', 3)}
   ${thick('M150 156 Q186 160 200 152', 12, '#C9C1EC')}
   ${S('M66 150 C30 152 24 196 54 210 C84 214 96 186 90 158 Z', 'url(#i3a)')}
   ${S('M60 166 A18 18 0 1 0 76 194 A14 14 0 1 1 60 166 Z', 'url(#i3m)', 3.5)}
   ${S('M60 76 L50 6 Q78 18 104 46 Z', 'url(#i3b)')}${S('M180 76 L190 6 Q162 18 136 46 Z', 'url(#i3b)')}
   <path d="M62 62 L56 24 Q72 32 88 48 Z" fill="#FFB8CF"/><path d="M178 62 L184 24 Q168 32 152 48 Z" fill="#FFB8CF"/>
   ${S('M120 30 C174 30 190 62 188 94 C186 126 158 144 120 144 C82 144 54 126 52 94 C50 62 66 30 120 30 Z', 'url(#i3b)')}
   ${S('M56 76 Q60 34 120 30 Q180 34 184 76 Q160 58 120 58 Q80 58 56 76 Z', 'url(#i3a)', 4)}
   ${S('M112 36 A11 11 0 1 0 126 52 A8 8 0 1 1 112 36 Z', 'url(#i3m)', 3)}
   ${shine('M70 86 Q74 70 90 64')}
   ${eye(94, 94, 12, '#3E9BE0', 1)}${eye(146, 94, 12, '#3E9BE0')}${cheek(74, 166, 120)}
   <path d="M112 116 Q120 112 128 116 M110 122 q5 5 10 0 q5 5 10 0" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
   <path d="M34 106 h28 M36 118 h26 M178 106 h28 M178 118 h26" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
   ${sp(24, 30, 8)}${sp(222, 64, 6)}`);
}
// ===== カッコン系 =====
const crys = (pts, g1, g2, g3) => S(pts, g1) ;
function kakko2() {
  return svg('k2', rg('k2b', '#FFE1CF', '#FF8E66', '#C9502E') + lg('k2c1', '#E6FBFF', '#8FD3F0') + lg('k2c2', '#B4E8FF', '#4F98DA') + lg('k2c3', '#F0DEFF', '#9A7AE0') + glow('k2g'),
  `${shadow(120, 224, 82)}
   <ellipse cx="124" cy="64" rx="76" ry="56" fill="#BFEFFF" filter="url(#k2g)" opacity=".7"/>
   ${S('M64 110 L70 46 L92 34 L100 110 Z', 'url(#k2c3)', 4)}${S('M156 110 L166 30 L188 44 L190 112 Z', 'url(#k2c2)', 4)}
   ${S('M90 110 L106 18 L130 4 L156 22 L166 110 Z', 'url(#k2c1)')}
   ${S('M106 18 L130 4 L132 110 L90 110 Z', 'url(#k2c2)', 3.5)}${S('M130 4 L156 22 L166 110 L132 110 Z', 'url(#k2c3)', 3.5)}
   ${S('M40 112 L44 76 L60 70 L66 112 Z', 'url(#k2c1)', 3.5)}${S('M188 112 L194 66 L210 78 L206 114 Z', 'url(#k2c3)', 3.5)}
   ${shine('M110 26 L108 94', .8)}${sp(150, 40, 8)}${sp(70, 60, 5)}
   ${S('M70 182 l-30 16 M80 192 l-20 28 M170 182 l30 16 M160 192 l20 28', 'none', 13)}
   <path d="M70 182 l-30 16 M80 192 l-20 28 M170 182 l30 16 M160 192 l20 28" stroke="#E87650" stroke-width="6" stroke-linecap="round"/>
   ${S('M54 120 C4 126 -2 190 40 214 C22 186 26 152 62 148 Z', 'url(#k2b)')}${S('M30 136 C16 150 16 176 28 192', 'none', 3)}
   ${S('M186 120 C236 126 242 190 200 214 C218 186 214 152 178 148 Z', 'url(#k2b)')}${S('M210 136 C224 150 224 176 212 192', 'none', 3)}
   ${S('M120 104 C176 104 196 136 194 162 C192 194 160 208 120 208 C80 208 48 194 46 162 C44 136 64 104 120 104 Z', 'url(#k2b)')}
   <path d="M70 150 q10 -8 20 0 M150 150 q10 -8 20 0" stroke="#FFD3BE" stroke-width="3" fill="none" stroke-linecap="round"/>
   <circle cx="84" cy="182" r="5" fill="#FFD3BE"/><circle cx="160" cy="186" r="4" fill="#FFD3BE"/>
   ${shine('M66 140 Q74 118 100 112')}
   ${S('M94 126 L86 92 M146 126 L154 92', 'none', 6)}
   ${E(84, 88, 16, 16, '#FFFFFF', 4)}${E(156, 88, 16, 16, '#FFFFFF', 4)}
   ${eye(86, 88, 8.5, '#3A2A6A', 1)}${eye(154, 88, 8.5, '#3A2A6A')}
   ${cheek(86, 154, 158)}<path d="M106 152 q7 9 14 0 q7 9 14 0" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`);
}
function kakko3() {
  return svg('k3', rg('k3b', '#D9CCFF', '#7A5AE0', '#3A2390') + lg('k3c1', '#FFFFFF', '#9FE6FF') + lg('k3c2', '#C8F2FF', '#3F8FE0') + lg('k3c3', '#FBEFFF', '#B58BFF') + lg('k3g', '#FFF3A8', '#E8A92E') + glow('k3gl'),
  `${shadow(120, 228, 96)}
   <ellipse cx="120" cy="56" rx="90" ry="50" fill="#C7F2FF" filter="url(#k3gl)" opacity=".75"/>
   ${S('M54 104 L58 40 L80 26 L90 104 Z', 'url(#k3c3)', 4)}${S('M150 104 L162 22 L186 36 L188 106 Z', 'url(#k3c2)', 4)}
   ${S('M84 104 L102 8 L128 -4 L154 14 L162 104 Z', 'url(#k3c1)')}
   ${S('M102 8 L128 -4 L128 104 L84 104 Z', 'url(#k3c2)', 3.5)}${S('M128 -4 L154 14 L162 104 L128 104 Z', 'url(#k3c3)', 3.5)}
   ${S('M30 108 L34 62 L52 56 L58 108 Z', 'url(#k3c1)', 3.5)}${S('M186 108 L196 52 L214 64 L210 110 Z', 'url(#k3c3)', 3.5)}
   ${shine('M106 16 L104 90', .85)}${sp(146, 30, 9, '#fff')}${sp(196, 82, 5, '#fff')}${sp(44, 80, 5, '#fff')}
   ${S('M66 190 l-34 14 M78 200 l-22 28 M174 190 l34 14 M162 200 l22 28', 'none', 14)}
   <path d="M66 190 l-34 14 M78 200 l-22 28 M174 190 l34 14 M162 200 l22 28" stroke="#6A4BC8" stroke-width="7" stroke-linecap="round"/>
   ${S('M50 122 C0 116 -14 186 26 220 L44 204 C18 182 24 150 46 140 L40 160 L66 150 Z', 'url(#k3c2)')}
   ${S('M190 122 C240 116 254 186 214 220 L196 204 C222 182 216 150 194 140 L200 160 L174 150 Z', 'url(#k3c2)')}
   ${shine('M14 168 Q12 140 32 126', .7)}${shine('M226 168 Q228 140 208 126', .7)}
   ${S('M120 106 C180 106 202 140 200 166 C198 200 164 214 120 214 C76 214 42 200 40 166 C38 140 60 106 120 106 Z', 'url(#k3b)')}
   ${S('M70 168 Q120 188 170 168 L166 182 Q120 200 74 182 Z', 'url(#k3g)', 3.5)}
   <circle cx="120" cy="184" r="6" fill="#8FE8FF" stroke="${OL}" stroke-width="2.5"/>
   ${shine('M62 144 Q70 122 98 114')}
   ${S('M90 130 L84 98 M150 130 L156 98', 'none', 6)}
   ${E(82, 90, 17, 17, '#FFFFFF', 4)}${E(158, 90, 17, 17, '#FFFFFF', 4)}
   ${eye(84, 90, 9, '#2A1A5A', 1)}${eye(156, 90, 9, '#2A1A5A')}
   ${S('M104 126 L100 112 L110 120 L120 108 L130 120 L140 112 L136 126 Z', 'url(#k3g)', 3)}
   ${cheek(84, 156, 152, 8)}<path d="M108 150 q6 8 12 0 q6 8 12 0" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`);
}
// ===== ツルカメン系 =====
const roof = (cx, y, w, h, fill, id) => S(`M${cx - w} ${y + h} Q${cx - w * .7} ${y + h * .45} ${cx} ${y} Q${cx + w * .7} ${y + h * .45} ${cx + w} ${y + h} Q${cx} ${y + h * .7} ${cx - w} ${y + h} Z`, fill, 4);
function tsuru2() {
  return svg('t2', rg('t2s', '#FFB38F', '#E8552E', '#9A2E14') + rg('t2k', '#FFF6DC', '#FFD99A', '#D99A4A') + lg('t2r', '#FF5A5A', '#B81E1E') + lg('t2g', '#FFE680', '#E0A02A'),
  `${shadow(120, 226, 96)}
   ${E(56, 210, 20, 14, 'url(#t2k)')}${E(184, 210, 20, 14, 'url(#t2k)')}
   ${S('M150 160 C196 158 222 176 232 196 C214 190 202 194 194 188', 'url(#t2k)')}
   ${S('M24 190 C24 120 70 100 120 100 C170 100 216 120 216 190 Z', 'url(#t2s)')}
   ${S('M120 112 L158 134 L150 176 L90 176 L82 134 Z', '#C2401E', 3.5)}
   ${S('M82 134 L40 152 M158 134 L200 152 M90 176 L62 192 M150 176 L178 192', 'none', 3.5)}
   ${shine('M44 158 Q50 124 84 110')}
   ${S('M18 190 Q120 214 222 190 Q220 210 120 216 Q20 210 18 190 Z', 'url(#t2k)')}
   <path d="M50 202 h140" stroke="#D99A4A" stroke-width="3" stroke-dasharray="6 6"/>
   ${S('M92 132 h56 v26 h-56 Z', '#FFF6DC', 3.5)}<path d="M100 132 v26 M140 132 v26" stroke="#B81E1E" stroke-width="5"/>
   ${roof(120, 112, 44, 22, 'url(#t2r)')}<path d="M80 134 h80" stroke="#E0A02A" stroke-width="4"/>
   ${S('M106 114 C78 108 60 86 62 62 Q80 80 96 82 Q86 62 96 44 Q110 74 116 104 Z', '#FFFFFF')}
   ${S('M134 114 C162 108 180 86 178 62 Q160 80 144 82 Q154 62 144 44 Q130 74 124 104 Z', '#FFFFFF')}
   <path d="M64 70 Q74 78 86 80 M70 60 l10 8 M176 70 Q166 78 154 80 M170 60 l-10 8" stroke="#1E1028" stroke-width="4" stroke-linecap="round"/>
   ${thick('M120 108 Q114 80 120 60', 10, '#FFFFFF')}
   ${S('M120 64 C100 64 96 44 102 34 C108 24 132 24 138 34 C144 44 140 64 120 64 Z', '#FFFFFF')}
   ${S('M120 30 C114 30 110 20 120 14 C130 20 126 30 120 30 Z', 'url(#t2r)', 3)}
   ${S('M113 50 L120 70 L127 50 Z', 'url(#t2g)', 3)}
   ${eye(110, 42, 5.5, '#3A2418')}${eye(130, 42, 5.5, '#3A2418')}
   ${sp(28, 36, 8)}${sp(212, 40, 10)}`);
}
function tsuru3() {
  return svg('t3', rg('t3s', '#FFB38F', '#D9482A', '#7A2010') + rg('t3k', '#FFF6DC', '#FFD99A', '#C98A3A') + lg('t3r', '#FF5A5A', '#A81818') + lg('t3g', '#FFF0A0', '#D99A20') + glow('t3gl'),
  `<g fill="#fff" stroke="${OL}" stroke-width="4"><circle cx="0" cy="222" r="16"/><circle cx="20" cy="214" r="20"/><circle cx="42" cy="222" r="15"/></g><rect x="-2" y="218" width="46" height="18" fill="#fff"/><g fill="#fff" stroke="${OL}" stroke-width="4"><circle cx="196" cy="222" r="16"/><circle cx="216" cy="214" r="20"/><circle cx="238" cy="222" r="15"/></g><rect x="194" y="218" width="46" height="18" fill="#fff"/><g fill="#fff" stroke="${OL}" stroke-width="4"><circle cx="-6" cy="120" r="16"/><circle cx="14" cy="112" r="20"/><circle cx="36" cy="120" r="15"/></g><rect x="-8" y="116" width="46" height="18" fill="#fff"/><g fill="#fff" stroke="${OL}" stroke-width="4"><circle cx="204" cy="128" r="16"/><circle cx="224" cy="120" r="20"/><circle cx="246" cy="128" r="15"/></g><rect x="202" y="124" width="46" height="18" fill="#fff"/>
   ${E(48, 214, 22, 14, 'url(#t3k)')}${E(192, 214, 22, 14, 'url(#t3k)')}
   ${S('M14 200 C14 130 64 112 120 112 C176 112 226 130 226 200 Z', 'url(#t3s)')}
   ${S('M120 124 L164 146 L156 186 L84 186 L76 146 Z', '#B8361A', 3.5)}
   ${S('M76 146 L30 164 M164 146 L210 164 M84 186 L54 200 M156 186 L186 200', 'none', 3.5)}
   ${shine('M34 168 Q40 136 74 122')}
   ${S('M8 200 Q120 226 232 200 Q230 220 120 226 Q10 220 8 200 Z', 'url(#t3k)')}
   <path d="M40 212 h160" stroke="#C98A3A" stroke-width="3" stroke-dasharray="6 6"/>
   ${S('M88 142 h64 v34 h-64 Z', '#FFF6DC', 3.5)}<path d="M96 142 v34 M144 142 v34" stroke="#A81818" stroke-width="6"/>
   ${roof(120, 120, 52, 24, 'url(#t3r)')}<path d="M72 144 h96" stroke="url(#t3g)" stroke-width="5"/>
   ${S('M100 102 h40 v20 h-40 Z', '#FFF6DC', 3.5)}${roof(120, 86, 36, 20, 'url(#t3r)')}
   <circle cx="120" cy="76" r="22" fill="#FFE680" filter="url(#t3gl)" opacity=".8"/>
   ${S('M104 86 C60 82 20 56 6 20 Q34 36 52 36 Q30 20 26 2 Q58 28 74 32 Q66 16 70 2 Q94 40 110 70 Z', '#FFFFFF')}
   ${S('M136 86 C180 82 220 56 234 20 Q206 36 188 36 Q210 20 214 2 Q182 28 166 32 Q174 16 170 2 Q146 40 130 70 Z', '#FFFFFF')}
   <path d="M10 24 Q30 40 50 44 M28 6 Q46 26 62 34 M230 24 Q210 40 190 44 M212 6 Q194 26 178 34" stroke="#1E1028" stroke-width="5" stroke-linecap="round" fill="none"/>
   ${thick('M120 92 Q112 66 120 46', 10, '#FFFFFF')}
   ${S('M120 52 C102 52 98 34 104 26 C110 16 130 16 136 26 C142 34 138 52 120 52 Z', '#FFFFFF')}
   ${S('M120 22 C114 22 110 12 120 6 C130 12 126 22 120 22 Z', 'url(#t3r)', 3)}
   ${S('M113 40 L120 58 L127 40 Z', 'url(#t3g)', 3)}
   ${eye(111, 34, 5, '#3A2418', 1)}${eye(129, 34, 5, '#3A2418')}
   ${sp(120, 168, 8, '#FFF0A0')}`);
}
// ===== パイロン系 =====
function pai2() {
  return svg('p2', rg('p2b', '#C9F5CF', '#4CBB66', '#1F7A3E') + rg('p2p', '#FFFFFF', '#E6FFF0', '#A8E4BC') + rg('p2o', '#FFFFFF', '#9FF0FF', '#3EA9D6', '45%', '35%') + lg('p2h', '#FFF3A8', '#E0A82A') + lg('p2w', '#7FE0A0', '#2F9E4B') + glow('p2g'),
  `${shadow(116, 226, 66)}
   ${thick('M150 196 C214 204 230 150 204 130 C184 116 166 140 182 152', 12, '#45B35F')}
   <path d="M198 196 l10 -12 l4 12 M220 156 l12 -4 l-2 12" fill="#FFE680" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
   ${S('M70 120 C30 96 18 54 30 28 Q44 58 60 64 Q50 40 62 18 Q82 62 90 104 Z', 'url(#p2w)')}
   ${S('M162 120 C202 96 214 54 202 28 Q188 58 172 64 Q182 40 170 18 Q150 62 142 104 Z', 'url(#p2w)')}
   <path d="M36 44 Q54 72 74 90 M58 30 Q70 62 84 92 M196 44 Q178 72 158 90 M174 30 Q162 62 148 92" stroke="#C9F5CF" stroke-width="2.5" fill="none"/>
   ${E(92, 218, 18, 10, '#2F9E4B')}${E(140, 218, 18, 10, '#2F9E4B')}
   ${S('M116 110 C158 110 170 150 166 184 C162 210 142 222 116 222 C90 222 70 210 66 184 C62 150 74 110 116 110 Z', 'url(#p2b)')}
   ${S('M116 136 C136 136 144 158 142 182 C140 206 128 214 116 214 C104 214 92 206 90 182 C88 158 96 136 116 136 Z', 'url(#p2p)', 3.5)}
   <path d="M96 160 h40 M94 178 h44 M96 196 h40" stroke="#A8E4BC" stroke-width="2.5"/>
   ${thick('M76 146 Q66 166 80 176', 10, '#4CBB66')}${thick('M156 146 Q166 166 152 176', 10, '#4CBB66')}
   ${S('M78 46 Q60 12 70 -4 Q78 20 96 30 Z', 'url(#p2h)')}${S('M154 46 Q172 12 162 -4 Q154 20 136 30 Z', 'url(#p2h)')}
   ${S('M116 24 C168 24 182 58 180 88 C178 118 150 132 116 132 C82 132 54 118 52 88 C50 58 64 24 116 24 Z', 'url(#p2b)')}
   ${S('M60 50 Q40 46 30 60 Q46 60 56 70 Z', '#7FE0A0', 3.5)}${S('M172 50 Q192 46 202 60 Q186 60 176 70 Z', '#7FE0A0', 3.5)}
   <circle cx="116" cy="40" r="12" fill="#9FF0FF" filter="url(#p2g)"/>${E(116, 40, 8, 8, 'url(#p2o)', 3)}
   ${S('M116 96 C142 96 152 104 150 116 C148 128 132 132 116 132 C100 132 84 128 82 116 C80 104 90 96 116 96 Z', 'url(#p2p)', 3.5)}
   <ellipse cx="106" cy="112" rx="3" ry="4" fill="${OL}"/><ellipse cx="126" cy="112" rx="3" ry="4" fill="${OL}"/>
   ${shine('M66 76 Q72 50 94 40')}
   ${eye(92, 76, 11, '#D99A1E', 1)}${eye(140, 76, 11, '#D99A1E')}${cheek(70, 162, 98, 8)}`);
}
function pai3() {
  const body = 'M200 220 C236 190 230 150 196 146 C160 142 150 180 116 184 C76 188 50 160 62 128 C72 100 104 104 112 82';
  return svg('p3', rg('p3b', '#D6F8DA', '#3FB05C', '#145C2E') + rg('p3o', '#FFFFFF', '#9FF0FF', '#2F9AD0', '45%', '35%') + lg('p3h', '#FFF3A8', '#D99A20') + lg('p3m', '#FFF6C8', '#F2C14A') + glow('p3g'),
  `<path d="M20 230 Q60 210 100 226 Q140 240 180 222 Q210 210 240 224 L240 240 L20 240 Z" fill="#FFFFFF" opacity=".75"/>
   <path d="${body}" fill="none" stroke="${OL}" stroke-width="44" stroke-linecap="round"/>
   <path d="${body}" fill="none" stroke="url(#p3b)" stroke-width="34" stroke-linecap="round"/>
   <path d="${body}" fill="none" stroke="#3FB05C" stroke-width="34" stroke-linecap="round"/>
   <path d="${body}" fill="none" stroke="#E6FFF0" stroke-width="12" stroke-linecap="round" stroke-dasharray="6 8" transform="translate(0 8)"/>
   <path d="${body}" fill="none" stroke="#7FE0A0" stroke-width="5" stroke-linecap="round" transform="translate(-6 -10)"/>
   ${S('M196 128 l8 -18 l10 16 M168 146 l2 -18 l14 12 M120 168 l-2 -18 l14 8 M74 116 l-14 -10 l16 -6', 'url(#p3m)', 3.5)}
   ${S('M206 222 Q232 236 236 214 Q222 220 214 212 Z', 'url(#p3m)', 3.5)}
   <circle cx="160" cy="200" r="28" fill="#9FF0FF" filter="url(#p3g)" opacity=".85"/>${E(160, 200, 20, 20, 'url(#p3o)', 4)}${sp(154, 192, 7, '#fff')}
   ${thick('M140 186 Q138 204 146 210', 10, '#3FB05C')}${S('M140 210 l4 6 M148 212 l2 7', 'none', 3)}
   ${S('M70 38 Q50 6 58 -6 Q70 16 86 26 Z', 'url(#p3h)')}${S('M150 38 Q170 6 162 -6 Q150 16 134 26 Z', 'url(#p3h)')}
   ${S('M44 62 Q16 50 4 70 Q24 70 34 84 Q14 88 10 108 Q34 98 50 100 Z', 'url(#p3m)')}${S('M176 62 Q204 50 216 70 Q196 70 186 84 Q206 88 210 108 Q186 98 170 100 Z', 'url(#p3m)')}
   ${S('M110 20 C160 20 176 46 176 72 C176 100 150 112 110 112 C70 112 44 100 44 72 C44 46 60 20 110 20 Z', 'url(#p3b)')}
   ${S('M110 78 C150 78 166 88 164 100 C162 114 138 120 110 120 C82 120 58 114 56 100 C54 88 70 78 110 78 Z', '#E6FFF0', 3.5)}
   <path d="M64 102 Q30 110 14 138 M156 102 Q190 110 206 138" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M64 102 Q30 110 14 138 M156 102 Q190 110 206 138" stroke="#FFE680" stroke-width="3" fill="none" stroke-linecap="round"/>
   <ellipse cx="98" cy="96" rx="3.5" ry="4.5" fill="${OL}"/><ellipse cx="122" cy="96" rx="3.5" ry="4.5" fill="${OL}"/>
   <path d="M96 108 Q110 114 124 108" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
   ${shine('M58 60 Q64 38 84 30')}
   ${eye(84, 60, 10, '#E8A21E', 1)}${eye(136, 60, 10, '#E8A21E')}
   <path d="M66 44 l22 6 M154 44 l-22 6" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
   ${sp(220, 30, 9)}${sp(30, 160, 6)}`);
}
// ===== ナガレイ系 =====
function naga2() {
  return svg('n2', rg('n2b', '#D6F1FF', '#4FA6F0', '#17509E') + lg('n2f', '#F0FCFF', '#7FD0F5') + lg('n2w', '#B8E6FF', '#2F7FD0') + rg('n2r', '#FFFFFF', '#FFE6F4', '#FF8EC4'),
  `<path d="M0 200 Q30 180 60 196 Q90 214 120 196 Q150 178 180 196 Q210 214 240 194 L240 240 L0 240 Z" fill="url(#n2w)"/>
   <path d="M0 200 Q30 180 60 196 Q90 214 120 196 Q150 178 180 196 Q210 214 240 194" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
   ${thick('M150 190 C200 196 226 172 222 140', 18, '#4FA6F0')}
   ${S('M222 140 Q206 118 218 98 Q226 116 240 120 Q226 130 222 140 Z', 'url(#n2f)')}${S('M222 140 Q240 150 238 172 Q226 158 214 156 Z', 'url(#n2f)')}
   ${S('M60 150 Q22 140 14 104 Q34 116 48 114 Q34 98 38 78 Q58 104 74 124 Z', 'url(#n2f)')}
   ${S('M168 150 Q206 140 214 104 Q194 116 180 114 Q194 98 190 78 Q170 104 154 124 Z', 'url(#n2f)')}
   <path d="M22 106 Q44 122 64 130 M42 86 Q56 110 70 126 M206 106 Q184 122 164 130 M186 86 Q172 110 158 126" stroke="#fff" stroke-width="2.5" fill="none"/>
   ${S('M114 112 C160 112 176 146 172 176 C170 196 150 206 114 206 C78 206 58 196 56 176 C52 146 68 112 114 112 Z', 'url(#n2b)')}
   ${S('M114 140 C136 140 144 158 142 176 C140 194 128 200 114 200 C100 200 88 194 86 176 C84 158 92 140 114 140 Z', '#DDF3FF', 3.5)}
   <circle cx="104" cy="166" r="4" fill="#fff"/><circle cx="124" cy="182" r="3" fill="#fff"/><circle cx="114" cy="152" r="2.5" fill="#fff"/>
   ${S('M62 66 C30 44 30 12 42 -2 Q50 22 66 28 Q62 8 74 -4 Q86 30 86 56 Z', 'url(#n2f)')}
   ${S('M166 66 C198 44 198 12 186 -2 Q178 22 162 28 Q166 8 154 -4 Q142 30 142 56 Z', 'url(#n2f)')}
   ${S('M96 32 Q104 6 114 0 Q124 6 132 32 Z', 'url(#n2f)', 4)}
   ${S('M114 26 C168 26 184 58 182 90 C180 122 150 138 114 138 C78 138 48 122 46 90 C44 58 60 26 114 26 Z', 'url(#n2b)')}
   ${E(114, 46, 8, 8, 'url(#n2r)', 3)}
   ${shine('M58 84 Q62 54 90 40')}
   ${eye(90, 86, 12, '#22C7B8', 1)}${eye(138, 86, 12, '#22C7B8')}${cheek(70, 158, 112)}
   <path d="M104 110 q10 9 20 0" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/><path d="M98 104 l-4 6 M130 104 l4 6" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
   <circle cx="206" cy="40" r="7" fill="#E8FBFF" stroke="#2F7FD0" stroke-width="3"/><circle cx="24" cy="160" r="5" fill="#E8FBFF" stroke="#2F7FD0" stroke-width="2.5"/>`);
}
function naga3() {
  const neck = 'M150 236 C150 190 110 180 112 140 C114 112 136 104 132 80';
  return svg('n3', rg('n3b', '#D6F1FF', '#3F96E8', '#0F3F86') + lg('n3f', '#F0FCFF', '#6FC4F2') + lg('n3w', '#9FD8FF', '#1E62B8') + rg('n3r', '#FFFFFF', '#E6FFFB', '#3FE0D0') + glow('n3g') + lg('n3l', '#3F96E8', '#1F64B8'),
  `<path d="M0 170 Q20 120 34 170 Q48 110 64 170" fill="#E8FBFF" opacity=".55"/><path d="M176 170 Q192 116 206 170 Q220 124 240 170" fill="#E8FBFF" opacity=".55"/>
   <path d="M0 186 Q30 166 60 182 Q90 200 120 182 Q150 164 180 182 Q210 200 240 180 L240 240 L0 240 Z" fill="url(#n3w)"/>
   <path d="${neck}" fill="none" stroke="${OL}" stroke-width="58" stroke-linecap="round"/>
   <path d="${neck}" fill="none" stroke="url(#n3l)" stroke-width="48" stroke-linecap="round"/>
   <path d="${neck}" fill="none" stroke="#DDF3FF" stroke-width="20" stroke-linecap="round" transform="translate(-10 4)"/>
   <path d="M114 200 h30 M112 178 h26 M108 156 h24" stroke="#9FD2FF" stroke-width="3"/>
   ${S('M170 186 Q182 150 214 140 Q206 160 220 168 Q196 170 186 192 Z', 'url(#n3f)')}${S('M80 186 Q70 152 38 142 Q46 162 32 170 Q56 172 66 194 Z', 'url(#n3f)')}
   <path d="M0 190 Q30 170 60 186 Q90 204 120 186 Q150 168 180 186 Q210 204 240 184" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
   <path d="M30 212 q10 -6 20 0 M170 220 q10 -6 20 0 M96 224 q10 -6 20 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
   ${S('M70 50 C34 30 26 -4 40 -18 Q48 8 66 14 Q60 -6 74 -18 Q90 18 92 42 Z', 'url(#n3f)')}${S('M196 50 C232 30 240 -4 226 -18 Q218 8 200 14 Q206 -6 192 -18 Q176 18 174 42 Z', 'url(#n3f)')}
   ${S('M100 24 Q104 -4 116 -12 Q120 8 132 14 Q142 -2 156 -6 Q154 16 164 28 Z', 'url(#n3f)')}
   ${S('M133 18 C186 18 200 50 198 80 C196 110 168 124 133 124 C98 124 68 110 66 80 C64 50 80 18 133 18 Z', 'url(#n3b)')}
   ${S('M133 86 C168 86 182 96 180 108 C178 120 156 128 133 128 C110 128 88 120 86 108 C84 96 98 86 133 86 Z', '#DDF3FF', 3.5)}
   <path d="M90 104 Q56 100 40 120 M176 104 Q210 100 226 120" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M90 104 Q56 100 40 120 M176 104 Q210 100 226 120" stroke="#DDF3FF" stroke-width="3" fill="none" stroke-linecap="round"/>
   <circle cx="133" cy="38" r="14" fill="#3FE0D0" filter="url(#n3g)"/>${E(133, 38, 9, 9, 'url(#n3r)', 3)}
   ${shine('M78 72 Q82 44 108 32')}
   ${eye(110, 70, 11, '#22C7B8', 1)}${eye(156, 70, 11, '#22C7B8')}
   <path d="M90 52 l24 8 M176 52 l-24 8" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
   <ellipse cx="124" cy="102" rx="3" ry="4" fill="${OL}"/><ellipse cx="142" cy="102" rx="3" ry="4" fill="${OL}"/>
   <path d="M118 114 Q133 120 148 114" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
   <circle cx="30" cy="40" r="6" fill="#E8FBFF" stroke="#2F7FD0" stroke-width="3"/><circle cx="216" cy="150" r="4" fill="#E8FBFF" stroke="#2F7FD0" stroke-width="2.5"/>`);
}

return { zero, zero2, zero3, ikori, ikori2, ikori3, kakko, kakko2, kakko3, tsurukame, tsuru2, tsuru3, pairon, pai2, pai3, nagarei, naga2, naga3, mugen };
})();
MON.zero = { name: ['ゼロッピ', 'ゼロリン', 'ゼロノヴァ'], type: 'N', style: 'cute', group: 'たまご 限定', draw: [NM.zero, NM.zero2, NM.zero3] };
MON.ikori = { name: ['イコリン', 'イコルーク', 'イコールナイト'], type: 'N', style: 'cool', group: 'たまご 限定', draw: [NM.ikori, NM.ikori2, NM.ikori3] };
MON.kakko = { name: ['カッコン', 'カッコガニ', 'カッコキング'], type: 'N', style: 'cute', group: 'たまご 限定', draw: [NM.kakko, NM.kakko2, NM.kakko3] };
MON.tsuru = { name: ['ツルカメン', 'ツルカメガ', 'ツルカメオー'], type: 'A', style: 'cool', group: '夢幻の塔 25かい', draw: [NM.tsurukame, NM.tsuru2, NM.tsuru3] };
MON.pai = { name: ['パイロン', 'パイドラ', 'パイドラゴン'], type: 'B', style: 'cool', group: '夢幻の塔 50かい', draw: [NM.pairon, NM.pai2, NM.pai3] };
MON.naga = { name: ['ナガレイ', 'ナガレオン', 'リュウスイガ'], type: 'C', style: 'cool', group: '夢幻の塔 75かい', draw: [NM.nagarei, NM.naga2, NM.naga3] };
MON.mugen = { name: ['ムゲンオー', 'ムゲンオー', 'ムゲンオー'], type: 'M', style: 'cool', group: '夢幻の塔 100かい', draw: [NM.mugen, NM.mugen, NM.mugen] };
