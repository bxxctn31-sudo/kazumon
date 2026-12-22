// ===== カズモン：授業モードで もらえる 6体（後半 3体）=====
{
  const { L, S, S3, wrap, lg, eye, star } = MBK;
  // ④ 変化と関係：ヒレイオン（たてがみの 光が 1・2・3倍と のびる ライオン）
  MNB.hirei = () => { const N = 18, C = ['#FFE27A', '#FFC23C', '#FF9A2E']; let m = ''; for (let i = 0; i < N; i++) { const k = 62 + (i % 3) * 12; m += `<path d="M109 52 L120 ${96 - k - 8} L131 52z" fill="${C[i % 3]}" ${S3} transform="rotate(${i / N * 360} 120 96)"/>`; }
    return wrap(`<path d="M168 196 q44-8 40-46 q-2-14 8-20" fill="none" stroke="${L}" stroke-width="15" stroke-linecap="round"/><path d="M168 196 q44-8 40-46 q-2-14 8-20" fill="none" stroke="#F2A33C" stroke-width="6" stroke-linecap="round"/>${star(218, 124, 15, '#5AB8FF')}
    <path d="M82 150 q38-20 76 0 q22 24 16 66 h-108 q-6-42 16-66z" fill="url(#hi1)" ${S}/><path d="M72 218 q-4-22 13-24 q17 2 17 24z M138 218 q0-22 17-24 q17 2 13 24z" fill="#FFD98A" ${S}/>${m}<path d="M86 60 q-14-10-8-24 q18-2 24 14z M154 60 q14-10 8-24 q-18-2-24 14z" fill="#F2A33C" ${S}/><circle cx="120" cy="96" r="50" fill="url(#hi2)" ${S}/>
    ${eye(100, 92, 11)}${eye(140, 92, 11)}<path d="M112 107 h16 l-8 9z" fill="${L}"/><path d="M120 116 q-10 12-18 3 M120 116 q10 12 18 3" fill="none" ${S3}/><path d="M88 80 l16-4 M152 80 l-16-4" ${S3}/>
    <rect x="98" y="166" width="44" height="40" rx="6" fill="#EAF4FF" ${S3}/><path d="M105 173 v26 h30" fill="none" ${S3}/><path d="M106 198 L133 175" stroke="#2F7FE0" stroke-width="5" stroke-linecap="round"/>`, lg('hi1', '#FFC861', '#E88A28') + lg('hi2', '#FFE3A0', '#FFC261')); };
  // ⑤ データの活用：ヒストリス（しっぽが ヒストグラムの リス）
  MNB.histo = () => { const H = [56, 104, 152, 178, 128, 72], C = ['#C9A8F5', '#A982EE', '#8A57D6', '#7440C4', '#8A57D6', '#A982EE'];
    return wrap(`${H.map((h, i) => `<rect x="${118 + i * 18}" y="${212 - h}" width="18" height="${h}" rx="4" fill="${C[i]}" ${S3}/>`).join('')}<path d="M112 214 H232" ${S}/>
    <path d="M54 118 q36-16 70 2 q22 36 10 96 h-90 q-14-60 10-98z" fill="url(#hs1)" ${S}/><path d="M66 140 q24-10 46 0 q12 30 4 72 h-54 q-10-42 4-72z" fill="#FFF3E0" ${S3}/><path d="M42 220 q0-16 20-16 q20 0 20 16z M96 220 q0-16 20-16 q20 0 20 16z" fill="#B9743C" ${S}/>
    <path d="M46 46 L36 6 L72 28z M132 46 L142 6 L106 28z" fill="#B9743C" ${S}/><path d="M89 20 q56 2 56 56 q0 50-56 50 q-56 0-56-50 q0-54 56-56z" fill="url(#hs1)" ${S}/><path d="M89 78 q34 0 34 24 q-6 20-34 20 q-28 0-34-20 q0-24 34-24z" fill="#FFF3E0"/>
    ${eye(66, 72, 12)}${eye(112, 72, 12)}<ellipse cx="89" cy="87" rx="6" ry="4.5" fill="${L}"/><path d="M79 97 q10 9 20 0" fill="none" ${S3}/><path d="M85 101 h8 v8 h-8z" fill="#fff" ${S3}/>
    <path d="M89 160 q24 0 24 18 q0 20-24 24 q-24-4-24-24 q0-18 24-18z" fill="#E8B060" ${S}/><path d="M62 172 q27-20 54 0 q0 6-27 6 q-27 0-27-6z" fill="#7A4A24" ${S}/><circle cx="80" cy="190" r="3" fill="${L}"/><circle cx="89" cy="190" r="3" fill="${L}"/><circle cx="89" cy="197" r="3" fill="${L}"/><circle cx="98" cy="190" r="3" fill="${L}"/>
    <path d="M48 152 q-4 26 18 32 M130 152 q4 26-18 32" fill="none" stroke="${L}" stroke-width="18" stroke-linecap="round"/><path d="M48 152 q-4 26 18 32 M130 152 q4 26-18 32" fill="none" stroke="#D08A4A" stroke-width="9" stroke-linecap="round"/>`, lg('hs1', '#E8A860', '#C27A3C')); };
  // ⑥ 考える方法や表現：ハニロク（六角形の ひらめきを あつめる はち）
  const hx = (x, y, r, f) => `<path d="M${[0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 6 + i * Math.PI / 3; return `${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; }).join('L')}Z" fill="${f}" ${S3}/>`;
  MNB.hani = () => wrap(`${hx(48, 96, 24, '#D8F4FF')}${hx(27, 133, 19, '#BFEBFF')}${hx(66, 134, 18, '#EAFBFF')}${hx(192, 96, 24, '#D8F4FF')}${hx(213, 133, 19, '#BFEBFF')}${hx(174, 134, 18, '#EAFBFF')}
    <path d="M120 228 l-11-24 h22z" fill="${L}"/><path d="M82 142 q38-18 76 0 q14 50-38 70 q-52-20-38-70z" fill="url(#hn1)" ${S}/><path d="M80 158 q40 14 80 0 l-1 15 q-39 14-78 0z M89 188 q31 12 62 0 l-10 12 q-21 8-42 0z" fill="${L}"/>
    <path d="M96 44 q-4-26-24-30 M144 44 q4-26 24-30" fill="none" ${S}/>${star(68, 15, 12)}${star(172, 15, 12)}<path d="M120 24 L172 54 V110 L120 140 L68 110 V54z" fill="url(#hn2)" ${S}/>
    <circle cx="96" cy="84" r="19" fill="#fff" ${S3}/><circle cx="144" cy="84" r="19" fill="#fff" ${S3}/><path d="M115 82 h10" ${S3}/>${eye(98, 86, 11)}${eye(142, 86, 11)}<path d="M110 114 q10 10 20 0" fill="none" ${S3}/><ellipse cx="82" cy="109" rx="6" ry="4" fill="#FF9A7A"/><ellipse cx="158" cy="109" rx="6" ry="4" fill="#FF9A7A"/>
    <g transform="rotate(24 186 178)"><rect x="180" y="144" width="13" height="52" rx="3" fill="#FF7FA0" ${S3}/><path d="M180 196 l6.5 15 6.5-15z" fill="#FFE8C4" ${S3}/></g><path d="M88 150 q-20 4-26 20 M152 150 q18 4 26 18" fill="none" ${S}/>`, lg('hn1', '#FFD84D', '#F0A020') + lg('hn2', '#FFE888', '#FFC02E'));
}
