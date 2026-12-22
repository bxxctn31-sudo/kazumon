// ===== カズモン：授業モード「算数の しあげ」で もらえる 6体（オリジナル）。領域を ぜんぶ 合格すると なかまに なる（前半 3体）=====
const MNB = {};
const MBK = (() => {
  const L = '#2C2038', S = `stroke="${L}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, S3 = `stroke="${L}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const wrap = (g, d) => `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg"><defs>${d || ''}</defs><ellipse cx="120" cy="222" rx="62" ry="9" fill="#000" opacity=".14"/>${g}</svg>`;
  const lg = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const eye = (x, y, r = 11) => `<ellipse cx="${x}" cy="${y}" rx="${r * .82}" ry="${r}" fill="${L}"/><circle cx="${x + r * .28}" cy="${y - r * .38}" r="${r * .36}" fill="#fff"/><circle cx="${x - r * .25}" cy="${y + r * .42}" r="${r * .17}" fill="#fff"/>`;
  const star = (x, y, r, c = '#FFE27A') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; } return `<path d="${d}Z" fill="${c}" ${S3}/>`; };
  return { L, S, S3, wrap, lg, eye, star };
})();
{
  const { L, S, S3, wrap, lg, eye } = MBK;
  // ① 数と計算：ソロバード（つばさが そろばんの とり）
  const bead = (x, y, c) => `<path d="M${x - 9} ${y} l5-6 h8 l5 6 -5 6 h-8z" fill="${c}" ${S3}/>`;
  const wing = s => `<g transform="translate(${s < 0 ? 240 : 0} 0) scale(${s} 1)"><path d="M150 112 q14-40 62-52 q12 2 12 16 l-6 78 q-4 16-20 14 q-34-2-48-26z" fill="url(#so1)" ${S}/><path d="M160 104 l50-26 M164 134 l50-8 M172 154 l42 2" stroke="#7A4A20" stroke-width="4" stroke-linecap="round"/>${bead(178, 96, '#FFD54A')}${bead(198, 86, '#FF8A5B')}${bead(180, 131, '#FF8A5B')}${bead(202, 128, '#FFD54A')}${bead(194, 155, '#5BD0E8')}</g>`;
  MNB.soro = () => wrap(`<path d="M104 196 l-14 26 h30z M136 196 l14 26 h-30z" fill="#FFB020" ${S}/>${wing(1)}${wing(-1)}
    <path d="M120 40 q56 4 56 86 q0 78-56 78 q-56 0-56-78 q0-82 56-86z" fill="url(#so2)" ${S}/><path d="M120 120 q36 2 36 44 q0 34-36 34 q-36 0-36-34 q0-42 36-44z" fill="#FFF3D8" ${S3}/>
    <path d="M112 44 q-14-30 4-36 q0 14 10 20 q2-16 16-18 q-6 18-6 36z" fill="#FFD54A" ${S}/><circle cx="96" cy="88" r="20" fill="#fff" ${S3}/><circle cx="144" cy="88" r="20" fill="#fff" ${S3}/>${eye(99, 90, 12)}${eye(141, 90, 12)}
    <path d="M106 104 q14-10 28 0 l-14 20z" fill="#FFB020" ${S}/><path d="M104 148 v34 M120 144 v42 M136 148 v34" stroke="#C98A3C" stroke-width="3.5" stroke-linecap="round"/>${bead(104, 160, '#F0643C')}${bead(120, 174, '#F0643C')}${bead(136, 164, '#F0643C')}`, lg('so1', '#FFB38A', '#E8603C') + lg('so2', '#FF9A6B', '#E0502E'));
  // ② 図形：オリヅルン（おりがみの りゅう）
  MNB.orizu = () => wrap(`<path d="M96 150 L20 60 L70 72 L104 118z" fill="#7FE0A0" ${S}/><path d="M20 60 L70 72 L62 104z" fill="#4FC27A" ${S3}/><path d="M144 150 L220 60 L170 72 L136 118z" fill="#7FE0A0" ${S}/><path d="M220 60 L170 72 L178 104z" fill="#4FC27A" ${S3}/>
    <path d="M154 184 L214 196 L196 160 L228 150 L176 138z" fill="#36A862" ${S}/><path d="M196 160 L228 150 L214 196z" fill="#FFD54A" ${S3}/>
    <path d="M120 104 L170 156 L148 214 H92 L70 156z" fill="url(#or1)" ${S}/><path d="M120 150 L70 156 M120 150 L170 156" stroke="${L}" stroke-width="3" opacity=".55"/><path d="M120 126 L142 160 L132 204 H108 L98 160z" fill="#E9FFE9" ${S3}/>
    <path d="M92 214 l-10 10 h28 l4-10z M148 214 l10 10 h-28 l-4-10z" fill="#36A862" ${S}/><path d="M80 44 L58 8 L98 30z M160 44 L182 8 L142 30z" fill="#FFD54A" ${S}/><path d="M120 22 L172 62 L156 106 L120 124 L84 106 L68 62z" fill="url(#or2)" ${S}/><path d="M120 22 L84 62 L120 78 L156 62z" fill="#B8F5C6" ${S3}/><path d="M84 106 L120 88 L156 106 L120 124z" fill="#F2FFF0" ${S3}/>
    ${eye(92, 80, 11)}${eye(148, 80, 11)}<path d="M112 104 l8 7 8-7" fill="none" ${S3}/><path d="M112 164 h16 v16 h-16z" fill="#FFD54A" ${S3}/><path d="M112 180 l16-16" stroke="${L}" stroke-width="3"/>`, lg('or1', '#6FDC92', '#2FA05C') + lg('or2', '#8FEBA8', '#3DB86A'));
  // ③ 測定：メジャマイ（からが まきじゃくの かたつむり）
  MNB.meja = () => { let t = ''; for (let i = 0; i < 12; i++) t += `<path d="M${30 + i * 15} 194 v${i % 5 ? 8 : 14}" stroke="${L}" stroke-width="3"/>`;
    return wrap(`<path d="M18 190 H206 q16 0 16 12 q0 12-16 12 H18z" fill="#FFE27A" ${S}/>${t}<path d="M18 186 h-8 v32 h8z" fill="#C8CFDD" ${S}/><path d="M52 190 q-22-10-20-44 q2-34 30-38 q30 0 34 34 q8 34 46 32 h50 q18 2 18 16z" fill="url(#me1)" ${S}/>
    <circle cx="146" cy="110" r="70" fill="url(#me2)" ${S}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M146 46 v8" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 146 110)"/>`).join('')}<circle cx="146" cy="110" r="48" fill="#EAF6FF" ${S3}/><path d="M146 112 a6 6 0 0 1 12 0 a15 15 0 0 1-30 0 a23 23 0 0 1 46 0 a32 32 0 0 1-60 12" fill="none" stroke="#3D8FE0" stroke-width="7" stroke-linecap="round"/>
    <path d="M46 112 q-10-30-20-40 M74 110 q4-30 12-42" fill="none" ${S}/><circle cx="24" cy="68" r="11" fill="#FFD54A" ${S}/><circle cx="88" cy="64" r="11" fill="#FFD54A" ${S}/>${eye(48, 142, 11)}${eye(80, 142, 11)}<ellipse cx="40" cy="160" rx="7" ry="4" fill="#FF9AA8"/><ellipse cx="88" cy="160" rx="7" ry="4" fill="#FF9AA8"/><path d="M57 160 q7 9 14 0" fill="none" ${S3}/>`, lg('me1', '#BFE6FF', '#7CC2F2') + lg('me2', '#5AA9F0', '#2766C0')); };
}
