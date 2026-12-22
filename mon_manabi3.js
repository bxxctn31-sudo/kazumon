// ===== カズモン：授業モードの パンダと ゴリラ・6体と あわせて 登録（data.js の 前に 読む）=====
{
  const { L, S, S3, wrap, lg, eye, star } = MBK, W = '#FDFDFB', B = '#3A3550';
  // サンパンダ：めもりの ついた ささを もつ パンダ（はじめて 合格すると なかまに なる）
  MNB.panda = () => wrap(`<circle cx="66" cy="42" r="23" fill="${B}" ${S}/><circle cx="174" cy="42" r="23" fill="${B}" ${S}/><circle cx="66" cy="44" r="10" fill="#6A6386"/><circle cx="174" cy="44" r="10" fill="#6A6386"/>
    <path d="M72 128 q48-22 96 0 q28 40 18 90 h-132 q-10-50 18-90z" fill="url(#pn1)" ${S}/><path d="M66 132 q54 24 108 0 l12 26 q-66 26-132 0z" fill="${B}" ${S}/>
    <path d="M50 222 q-8-32 22-34 q28 2 24 34z M144 222 q-4-32 24-34 q30 2 22 34z" fill="${B}" ${S}/><ellipse cx="72" cy="208" rx="11" ry="9" fill="#F7A8B8"/><ellipse cx="168" cy="208" rx="11" ry="9" fill="#F7A8B8"/>
    <path d="M120 24 q68 2 68 60 q0 54-68 56 q-68-2-68-56 q0-58 68-60z" fill="url(#pn1)" ${S}/>
    <path d="M100 66 q-22-10-32 12 q-6 22 12 28 q20 0 26-18 q2-14-6-22z M140 66 q22-10 32 12 q6 22-12 28 q-20 0-26-18 q-2-14 6-22z" fill="${B}"/><circle cx="90" cy="86" r="13" fill="#fff"/><circle cx="150" cy="86" r="13" fill="#fff"/>${eye(91, 87, 10)}${eye(149, 87, 10)}
    <path d="M111 101 h18 l-9 10z" fill="${L}"/><path d="M120 110 q-9 13-19 4 M120 110 q9 13 19 4" fill="none" ${S3}/><ellipse cx="68" cy="112" rx="8" ry="5" fill="#FFB0BE"/><ellipse cx="172" cy="112" rx="8" ry="5" fill="#FFB0BE"/>
    <g transform="rotate(20 186 150)"><rect x="177" y="72" width="17" height="136" rx="7" fill="#7CCB5A" ${S}/>${[92, 112, 132, 152, 172, 192].map((y, i) => `<path d="M177 ${y} h${i % 2 ? 8 : 12}" stroke="${L}" stroke-width="3"/>`).join('')}<path d="M192 80 q26-18 34-2 q-14 16-34 8z M180 96 q-26-14-32 2 q14 14 32 6z" fill="#A6E27E" ${S3}/></g><circle cx="172" cy="164" r="15" fill="${B}" ${S}/>
    <path d="M56 142 q-16 26 26 38" fill="none" stroke="${L}" stroke-width="28" stroke-linecap="round"/><path d="M56 142 q-16 26 26 38" fill="none" stroke="${B}" stroke-width="18" stroke-linecap="round"/>
    <path d="M100 172 h40 v36 h-40z" fill="#FFD54A" ${S3}/><path d="M108 182 h9 M112.500 177.500 v9 M124 182 h9 M108 196 l8 8 M116 196 l-8 8 M124 200 h9" stroke="${L}" stroke-width="3" stroke-linecap="round"/><circle cx="128.500" cy="195.500" r="1.800" fill="${L}"/><circle cx="128.500" cy="204.500" r="1.800" fill="${L}"/>`, lg('pn1', '#FFFFFF', '#E6E8F0'));
  // ゴリトン：1トンの バーベルを もち上げる ゴリラ（6つの 領域を ぜんぶ 合格すると なかまに なる）
  MNB.gori = () => { const plate = (x, y, r) => `<rect x="${x - 9}" y="${y - r}" width="18" height="${r * 2}" rx="7" fill="url(#gr3)" ${S}/>`;
    return wrap(`<path d="M22 34 H218" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M22 34 H218" stroke="#D5DCE8" stroke-width="5" stroke-linecap="round"/>${plate(28, 34, 28)}${plate(48, 34, 21)}${plate(192, 34, 21)}${plate(212, 34, 28)}
    <path d="M78 134 q-44-20-14-92 M162 134 q44-20 14-92" fill="none" stroke="${L}" stroke-width="42" stroke-linecap="round"/><path d="M78 134 q-44-20-14-92 M162 134 q44-20 14-92" fill="none" stroke="#5B5570" stroke-width="31" stroke-linecap="round"/>
    <path d="M52 30 q14-12 26 0 v16 q-13 8-26 0z M162 30 q14-12 26 0 v16 q-13 8-26 0z" fill="#8D86A6" ${S}/>
    <path d="M66 128 q54-22 108 0 q18 46 2 90 h-112 q-16-44 2-90z" fill="url(#gr1)" ${S}/><path d="M84 138 q36-14 72 0 q8 26-36 28 q-44-2-36-28z" fill="#A79FBE" ${S3}/><path d="M120 134 v30" ${S3}/><path d="M92 176 q28 10 56 0 M96 190 q24 8 48 0" fill="none" ${S3}/>
    <path d="M52 222 q-4-30 26-30 q28 2 26 30z M136 222 q-2-28 26-30 q30 0 26 30z" fill="#4A4560" ${S}/><path d="M62 220 v-8 M74 220 v-9 M86 220 v-8 M154 220 v-8 M166 220 v-9 M178 220 v-8" ${S3}/>
    <path d="M120 44 q50 2 50 46 q0 44-50 46 q-50-2-50-46 q0-44 50-46z" fill="url(#gr1)" ${S}/><circle cx="70" cy="92" r="11" fill="#A79FBE" ${S3}/><circle cx="170" cy="92" r="11" fill="#A79FBE" ${S3}/>
    <path d="M120 66 q14-10 28 0 q14 12 4 28 q8 34-32 36 q-40-2-32-36 q-10-16 4-28 q14-10 28 0z" fill="#CFC6E2" ${S3}/><path d="M88 74 q14-9 30 2 M152 74 q-14-9-30 2" fill="none" stroke="${L}" stroke-width="7" stroke-linecap="round"/>${eye(103, 87, 8)}${eye(137, 87, 8)}
    <ellipse cx="113" cy="102" rx="4" ry="3" fill="${L}"/><ellipse cx="127" cy="102" rx="4" ry="3" fill="${L}"/><path d="M100 113 q20 15 40 0 q-4 12-20 12 q-16 0-20-12z" fill="#fff" ${S3}/>
    <path d="M78 58 q42-26 84 0 l-3 11 q-39-22-78 0z" fill="#E8503A" ${S}/>${star(120, 48, 12)}
    <path d="M72 200 q48 16 96 0 v14 q-48 14-96 0z" fill="#C97A22" ${S}/><circle cx="120" cy="209" r="17" fill="#FFD54A" ${S}/><path d="M112 203 l4-3 v17 M127 199 v14 q0 4 5 3 M122 205 h10" fill="none" stroke="${L}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`, lg('gr1', '#7A7396', '#4F4968') + lg('gr3', '#5B8DEF', '#2B4FA8')); };
  const reg = (k, n, type, style) => MON[k] = { name: [n, n, n], type, style, group: '授業モード', draw: [MNB[k], MNB[k], MNB[k]] };
  reg('soro', 'ソロバード', 'A', 'cool'); reg('orizu', 'オリヅルン', 'B', 'cool'); reg('meja', 'メジャマイ', 'C', 'cute'); reg('hirei', 'ヒレイオン', 'C', 'cool'); reg('histo', 'ヒストリス', 'D', 'cute'); reg('hani', 'ハニロク', 'N', 'cute'); reg('panda', 'サンパンダ', 'N', 'cute'); reg('gori', 'ゴリトン', 'M', 'cool');
}
const MANABI = ['soro', 'orizu', 'meja', 'hirei', 'histo', 'hani', 'panda', 'gori'];
