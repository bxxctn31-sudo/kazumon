// ===== カズモン：主人公（算数たんけん隊）の 絵。立ち絵・うしろすがた・よびだしポーズ =====
//  trainerSvg({ hair, hc, skin, coat, hat }, { view:'f'|'b', pose:'std'|'throw', size })
const TR = (() => {
  const L = '#2A2340', uid = () => 't' + Math.random().toString(36).slice(2, 8);
  const SKIN = ['#FFE0C2', '#F6C79B', '#D99A6C', '#A86B45'], HC = ['#3A2A2A', '#7A4A28', '#D9A03C', '#3D4A7A', '#B8483C'], COAT = ['#E8503A', '#2F7FE0', '#2FA564', '#8A57D6', '#F0A020'];
  const mix = (c, d) => { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * d))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  const S = `stroke="${L}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  // かみの うしろがわ（顔の うしろに かく）
  const backHair = (h, c) => [
    `<path d="M48 78 q-6 34 10 46 h84 q16-12 10-46 z" fill="${c}" ${S}/>`,
    `<path d="M44 74 q-14 62 2 88 q14 6 22-6 h64 q8 12 22 6 q16-26 2-88 z" fill="${c}" ${S}/>`,
    `<path d="M50 80 q-34-6-36 26 q0 26 18 34 q10-20 20-28 z" fill="${c}" ${S}/><path d="M150 80 q34-6 36 26 q0 26-18 34 q-10-20-20-28 z" fill="${c}" ${S}/><path d="M50 76 q-4 34 12 46 h76 q16-12 12-46 z" fill="${c}" ${S}/>`,
    `<path d="M46 74 l-14 14 14 4 -10 16 16 0 -4 16 18-4 h68 l18 4 -4-16 16 0 -10-16 14-4 -14-14 z" fill="${c}" ${S}/>`][h];
  // 前がみ
  const bangs = (h, c) => [
    `<path d="M46 84 q-2-44 54-46 q56 2 54 46 q-8-2-12-14 q-6 12-20 12 q2-6 0-12 q-12 14-34 14 q4-6 3-12 q-14 14-26 12 q-8 2-19 0z" fill="${c}" ${S}/>`,
    `<path d="M46 92 q-6-52 54-54 q60 2 54 54 q-8-6-10-20 q-40 8-62-8 q-4 20-24 18 q-4 8-12 10z" fill="${c}" ${S}/>`,
    `<path d="M46 86 q-4-46 54-48 q58 2 54 48 q-10-2-14-16 q-14 10-40 10 q-26 0-40-10 q-4 14-14 16z" fill="${c}" ${S}/>`,
    `<path d="M46 88 q-6-48 54-50 q60 2 54 50 l-12-16 -6 16 -14-18 -8 18 -14-18 -12 18 -10-18 -12 16 -8-14z" fill="${c}" ${S}/>`][h];
  // ぼうし：角の マークが ついた たんけん帽（オリジナル）
  const hat = (c, back) => `<path d="M42 66 q2-48 58-50 q56 2 58 50 q-58-20-116 0z" fill="${c}" ${S}/><path d="M60 40 q12-14 32-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>`
    + `<path d="M44 58 q56-20 112 0 l2 10 q-58-20-116 0z" fill="${mix(c, .72)}" ${S}/>`
    + (back ? `<path d="M84 60 h32" stroke="#FFD84D" stroke-width="6" stroke-linecap="round"/>` : `<path d="M34 70 q66-32 132 0 q-10 10-24 6 q-42-14-84 0 q-14 4-24-6z" fill="${mix(c, .86)}" ${S}/><circle cx="100" cy="37" r="13" fill="#FFF6DA" ${S}/><path d="M95 43 v-12 l11 12z" fill="#FFB800" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>`);
  const face = sk => `<path d="M52 76 q0-34 48-34 q48 0 48 34 q2 48-48 50 q-50-2-48-50z" fill="${sk}" ${S}/><ellipse cx="50" cy="92" rx="8" ry="10" fill="${sk}" ${S}/><ellipse cx="150" cy="92" rx="8" ry="10" fill="${sk}" ${S}/>
    <ellipse cx="80" cy="94" rx="8" ry="11" fill="${L}"/><ellipse cx="120" cy="94" rx="8" ry="11" fill="${L}"/><circle cx="83" cy="89" r="3.6" fill="#fff"/><circle cx="123" cy="89" r="3.6" fill="#fff"/><circle cx="78" cy="99" r="1.8" fill="#fff"/><circle cx="118" cy="99" r="1.8" fill="#fff"/>
    <ellipse cx="66" cy="108" rx="7" ry="4" fill="#FF8A7A" opacity=".55"/><ellipse cx="134" cy="108" rx="7" ry="4" fill="#FF8A7A" opacity=".55"/><path d="M90 109 q10 12 20 0 q-10 4-20 0z" fill="#C8402E" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`;
  const legs = `<path d="M74 192 l-4 40 h26 l4-34 4 34 h26 l-4-40z" fill="#3B4A78" ${S}/><path d="M66 230 h30 v14 h-36 q-2-12 6-14z" fill="#fff" ${S}/><path d="M134 230 h-30 v14 h36 q2-12-6-14z" fill="#fff" ${S}/><path d="M62 243 h34 M104 243 h34" stroke="#E8503A" stroke-width="5" stroke-linecap="round"/>`;
  const arm = (x1, y1, x2, y2, c, sk) => { const cx = x1 + (x2 - x1) * .78, cy = y1 + (y2 - y1) * .78;
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${L}" stroke-width="25" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${sk}" stroke-width="17" stroke-linecap="round"/><path d="M${x1} ${y1} L${cx} ${cy}" stroke="${L}" stroke-width="28"/><path d="M${x1} ${y1} L${cx} ${cy}" stroke="${c}" stroke-width="20" stroke-linecap="round"/>`; };
  // よびだしカード（光る 数の カード）
  const card = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle r="30" fill="#FFF3A0" opacity=".55"/><rect x="-14" y="-19" width="28" height="38" rx="5" fill="#fff" stroke="#FFB800" stroke-width="4"/><path d="M-6 0 h12 M0 -6 v12" stroke="#E8503A" stroke-width="5" stroke-linecap="round"/></g>`;
  const COS = {};   // いしょうは costume.js
  function svg(o = {}, p = {}) {
    const cs = COS[o.cos] || null, c = cs ? cs.c : COAT[o.coat || 0], sk = SKIN[o.skin || 0], hc = HC[o.hc || 0], h = o.hair || 0, sz = p.size || 160, back = p.view === 'b', thr = p.pose === 'throw', id = uid();
    const body = `<path d="M68 128 q32-12 64 0 q12 30 10 70 q-42 12-84 0 q-2-40 10-70z" fill="${c}" ${S}/><path d="M59 178 q41 12 82 0 l1 20 q-42 12-84 0z" fill="${mix(c, .8)}"/><path d="M68 128 q32-12 64 0 q12 30 10 70 q-42 12-84 0 q-2-40 10-70z" fill="none" ${S}/>`;
    const front = `<path d="M88 126 h24 l-3 78 h-18z" fill="#FFF8E8" stroke="${L}" stroke-width="3"/><path d="M72 134 L136 184" stroke="${L}" stroke-width="12"/><path d="M72 134 L136 184" stroke="#9A6A3C" stroke-width="6"/><path d="M120 176 h34 v28 q-17 8-34 0z" fill="#B98048" ${S}/><path d="M120 184 q17 10 34 0" fill="none" stroke="${L}" stroke-width="3"/><path d="M72 124 q28 18 56 0 l4 12 q-32 18-64 0z" fill="#FFD84D" ${S}/><path d="M82 138 l-8 24 14-2 4-18z" fill="#FFC21A" ${S}/>`;
    const rear = `<rect x="68" y="136" width="64" height="58" rx="14" fill="#B98048" ${S}/><path d="M70 152 q30 14 60 0" fill="none" stroke="${L}" stroke-width="3.5"/><rect x="92" y="152" width="16" height="14" rx="4" fill="#FFD84D" ${S}/><path d="M126 190 L150 116 l10 4 -24 74z" fill="#FFE9A0" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M134 176 l5 2 M138 164 l5 2 M142 152 l5 2 M146 140 l5 2" stroke="${L}" stroke-width="2"/><path d="M72 124 q28 14 56 0 l4 12 q-32 14-64 0z" fill="#FFD84D" ${S}/>`;
    const aL = arm(66, 142, 46, 184, c, sk), aR = thr ? arm(134, 142, 172, 104, c, sk) + card(182, 84, 18) : arm(134, 142, 154, 184, c, sk);
    const headB = `<path d="M48 78 q0-38 52-38 q52 0 52 38 q4 44-20 50 q-32 8-64 0 q-24-6-20-50z" fill="${hc}" ${S}/>` + (h === 1 ? `<path d="M46 80 q-10 60 4 86 q50 16 100 0 q14-26 4-86z" fill="${hc}" ${S}/><path d="M74 110 q-4 30 0 52 M100 114 v52 M126 110 q4 30 0 52" stroke="${mix(hc, .7)}" stroke-width="3" fill="none"/>` : h === 2 ? `<path d="M50 84 q-34-6-36 24 q0 26 18 32 q10-20 20-26z" fill="${hc}" ${S}/><path d="M150 84 q34-6 36 24 q0 26-18 32 q-10-20-20-26z" fill="${hc}" ${S}/>` : h === 3 ? `<path d="M52 112 l-10 14 18-2 2 14 16-10 14 12 14-12 14 12 10-14 18 0 -8-14z" fill="${hc}" ${S}/>` : '');
    const ht = b => cs ? cs.hat(b) : hat(COAT[o.hat != null ? o.hat : (o.coat || 0)], b);
    const inner = back ? legs + aL + body + (cs ? cs.under || '' : rear) + aR + `<g>${headB}${ht(true)}</g>`
      : (cs && cs.under || '') + legs + `<g>${backHair(h, hc)}</g>` + aL + body + (cs ? cs.over : front) + aR + `<g>${face(sk)}${bangs(h, hc)}${cs && cs.mask || ''}${ht(false)}</g>`;
    return `<svg viewBox="0 0 220 256" width="${sz}" height="${sz * 256 / 220}" class="trsvg" style="overflow:visible;${p.style || ''}" role="img" aria-label="主人公"><ellipse cx="100" cy="246" rx="56" ry="9" fill="#000" opacity=".16"/>${inner}</svg>`;
  }
  return { svg, COS, SKIN, HC, COAT, N: 4 };
})();
const trainerSvg = TR.svg;
