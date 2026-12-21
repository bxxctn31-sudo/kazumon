// ===== カズモン 第30版：かくし要素 =====
//  ア まぼろしの間：計算道場で ★3を 5かい つづけると とびらが ひらく（条件は 画面に 書かない）。暗算 10の間 → まぼろしの すず
//  イ ずかんの ？？？：ぜんぶの 単元の ボスを たおして、にがてを ぜんぶ こくふく すると あらわれる「ハテナイト」
//  ウ ぞろ目の日：11日・22日だけ、答えが ぞろ目の 問題 → ぞろ目バッジ

// ---------- イ：ハテナイト の 絵 ----------
const HZ = (() => {
  const OL = '#2A1840';
  const fix = s => s.replace(/id="(\w+)"/g, 'id="hz_$1"').replace(/url\(#(\w+)\)/g, 'url(#hz_$1)');
  const eye = (cx, cy) => `<ellipse cx="${cx}" cy="${cy}" rx="15" ry="19" fill="#fff" stroke="${OL}" stroke-width="4"/><ellipse cx="${cx + 1}" cy="${cy + 3}" rx="10.5" ry="14" fill="url(#iris)"/><ellipse cx="${cx + 1}" cy="${cy + 5}" rx="5" ry="7" fill="#1B0F33"/><circle cx="${cx - 4}" cy="${cy - 4}" r="4.5" fill="#fff"/><circle cx="${cx + 5}" cy="${cy + 8}" r="2.2" fill="#fff"/>`;
  const star = (x, y, r, c) => `<path d="M${x} ${y - r} L${x + r * .28} ${y - r * .28} L${x + r} ${y} L${x + r * .28} ${y + r * .28} L${x} ${y + r} L${x - r * .28} ${y + r * .28} L${x - r} ${y} L${x - r * .28} ${y - r * .28} Z" fill="${c}"/>`;
  const art = () => fix(`<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg"><defs>
    <radialGradient id="body" cx="36%" cy="28%" r="78%"><stop offset="0" stop-color="#E7D6FF"/><stop offset=".5" stop-color="#9B6BFF"/><stop offset="1" stop-color="#4A22A8"/></radialGradient>
    <linearGradient id="hook" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A0"/><stop offset=".5" stop-color="#FFC93D"/><stop offset="1" stop-color="#E08A00"/></linearGradient>
    <radialGradient id="orb" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#FFFBE0"/><stop offset=".6" stop-color="#FFD84D"/><stop offset="1" stop-color="#E08A00"/></radialGradient>
    <radialGradient id="iris" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#FFE27A"/><stop offset=".55" stop-color="#B06BFF"/><stop offset="1" stop-color="#4A22A8"/></radialGradient>
    <radialGradient id="aura" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#C9A8FF" stop-opacity=".75"/><stop offset="1" stop-color="#C9A8FF" stop-opacity="0"/></radialGradient></defs>
    <circle cx="120" cy="128" r="112" fill="url(#aura)"/>
    <ellipse cx="120" cy="226" rx="54" ry="8" fill="#2A1840" opacity=".18"/>
    <!-- ？の かぎ（つの）-->
    <path d="M86 78 Q84 26 126 24 Q170 24 170 62 Q170 88 142 100" fill="none" stroke="${OL}" stroke-width="30" stroke-linecap="round"/>
    <path d="M86 78 Q84 26 126 24 Q170 24 170 62 Q170 88 142 100" fill="none" stroke="url(#hook)" stroke-width="20" stroke-linecap="round"/>
    <path d="M96 56 Q104 36 126 34" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <!-- 手（ほしがた）-->
    <path d="M58 146 L34 132 L46 156 L26 166 L56 166 Z" fill="#9B6BFF" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M182 146 L206 132 L194 156 L214 166 L184 166 Z" fill="#9B6BFF" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
    <!-- からだ -->
    <path d="M120 70 C170 70 188 108 186 146 C184 182 160 200 120 200 C80 200 56 182 54 146 C52 108 70 70 120 70 Z" fill="url(#body)" stroke="${OL}" stroke-width="5"/>
    <path d="M78 104 Q88 82 112 78" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    <!-- おなかの ？ -->
    <path d="M110 158 Q110 148 120 148 Q130 148 130 156 Q130 162 122 166 L122 172" fill="none" stroke="#F3E8FF" stroke-width="6" stroke-linecap="round" opacity=".9"/><circle cx="122" cy="182" r="3.5" fill="#F3E8FF"/>
    ${eye(98, 122)}${eye(142, 122)}
    <ellipse cx="80" cy="146" rx="9" ry="5" fill="#FF8FC8" opacity=".75"/><ellipse cx="160" cy="146" rx="9" ry="5" fill="#FF8FC8" opacity=".75"/>
    <path d="M112 144 Q120 152 128 144" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
    <!-- ？の 点（うかぶ たま）-->
    <circle cx="120" cy="216" r="13" fill="url(#orb)" stroke="${OL}" stroke-width="4"/><circle cx="115" cy="211" r="4" fill="#fff"/>
    ${star(36, 60, 11, '#FFE27A')}${star(208, 96, 8, '#FFFFFF')}${star(200, 196, 10, '#FFE27A')}${star(30, 200, 7, '#FFFFFF')}
  </svg>`);
  return { hatena: art };
})();
MON.hatena = { name: ['ハテナイト', 'ハテナイト', 'ハテナイト'], type: 'M', style: 'cool', group: '？？？', draw: [HZ.hatena, HZ.hatena, HZ.hatena] };
BASE.hatena = [90, 110, 90, 105];
Object.assign(WAZA, { hatena: 'ハテナ ミラージュ' });
Object.assign(ZTXT, { hatena: ['', '', 'だれも その しょうたいを しらない なぞの カズモン。？の かぎで あたまの なかの ぎもんを つりあげる。'] });
if (typeof WHERE !== 'undefined') WHERE.hatena = '？？？';
// あらわれる 条件（だれにも 言わない）
const hatenaReady = () => !S.mons.hatena && UNITS.every(u => us(u.id).norm > 0) && S.ngX && S.ngX.kok > 0 && Object.keys(S.ng || {}).length === 0;
function hatenaCheck() {
  if (!hatenaReady()) return false;
  addMon('hatena'); S.mons.hatena.lv = Math.max(1, ...S.party.map(k => S.mons[k].lv)); save(); window.scrollTo(0, 0); sfx('sp');
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><div style="height:24px"></div><div class="sub" style="color:#C9D4FF">…ずかんの ？？？が ひかりだした…</div>
    <div class="flash" style="display:inline-block">${monSvg('hatena', 2, { size: 250, cls: 'bob' })}</div>
    <p style="font-size:26px;font-weight:900;margin:6px 0;color:#FFD84D">なぞの カズモン<br>ハテナイトが あらわれた！</p>
    <div class="dark" style="text-align:left">すべての 単元を クリアして、にがてを ぜんぶ こくふく した 人の ところにだけ あらわれる。ずかんに とうろく された！</div>${nextBtn('home()', 'ホームへ ▶')}</div>`;
  return true;
}

// ---------- ア：まぼろしの間（暗算）----------
const MABO_N = 10;
function anzanQ(n) {
  const t = RND(0, Math.min(5, 1 + Math.floor(n / 2)));
  if (t === 0) { const x = RND(21, 79), y = RND(12, 99 - x + 20); return { q: `<div class="dq">${x} ＋ ${y} ＝</div>`, a: String(x + y) }; }
  if (t === 1) { const y = RND(11, 89); return { q: `<div class="dq">100 − ${y} ＝</div>`, a: String(100 - y) }; }
  if (t === 2) { const x = RND(12, 49), y = RND(2, 9); return { q: `<div class="dq">${x} × ${y} ＝</div>`, a: String(x * y) }; }
  if (t === 3) { const x = RND(2, 39) * 4; return { q: `<div class="dq">${x} × 25 ＝</div>`, a: String(x * 25) }; }
  if (t === 4) { const d = RND(3, 9), q = RND(12, 30); return { q: `<div class="dq">${d * q} ÷ ${d} ＝</div>`, a: String(q) }; }
  const x = RND(11, 19), y = RND(11, 19); return { q: `<div class="dq">${x} × ${y} ＝</div>`, a: String(x * y) };
}
function maboTop() {
  window.scrollTo(0, 0); BT = null; const d = dojoS(), n = (d.mabo || 0) + 1;
  if (n > MABO_N) { $('#app').innerHTML = `<div class="scr night">${head('まぼろしの間', 'dojoTop()')}<div class="card" style="text-align:center">${itemIco('suzu', 90)}<p><b>まぼろしの間を ぜんぶ ぬけた！</b></p><div class="sub">まぼろしの すずは きみの もの。</div></div></div>`; return; }
  $('#app').innerHTML = `<div class="scr night mabo">${head('まぼろしの間', 'dojoTop()')}
    <div class="card" style="text-align:center"><div style="font-size:15px;color:#7A3FB0;font-weight:900">— ${n}の間 / ${MABO_N} —</div><p style="margin:8px 0">ここは 暗算だけの へや。<br>紙も 計算機も つかわない。<br><b>ミスは 1回も できない。</b>1問 6びょう。</p>
      <div class="sub">さいごの 間を ぬけると、まぼろしの どうぐが ねむっている…</div></div>${nextBtn('maboGo()', `${n}の間に 入る`)}</div>`;
}
function maboGo() {
  const n = (dojoS().mabo || 0) + 1; DJ = { f: 0, mabo: n, i: 0, miss: 0, res: [], gotI: [], t0: Date.now(), lim: DOJO_N * 6000 };
  BT = { wait: false, answer: dojoAns }; dojoNext(); clearInterval(DJ.iv);
  DJ.iv = setInterval(() => { if (!DJ) return; const left = DJ.lim - (Date.now() - DJ.t0), el = $('#djt'); if (el) { el.textContent = Math.max(0, Math.ceil(left / 1000)); $('#djbar').style.width = Math.max(0, left / DJ.lim * 100) + '%'; } if (left <= 0) dojoEnd(false, 'time'); }, 200);
}
function maboEnd(clear, why) {
  clearInterval(DJ.iv); const d = dojoS(), n = DJ.mabo; BT = null; DJ = null; window.scrollTo(0, 0);
  if (why === 'quit') return maboTop();
  let body;
  if (clear) { d.mabo = Math.max(d.mabo || 0, n); let got = false; if (n >= MABO_N && !d.items.suzu) { d.items.suzu = 1; got = true; } giveExp(lead(), 10); save(); sfx(got ? 'sp' : 'win');
    body = `<div class="wword">CLEAR!</div><p class="wmsg">${n}の間を ぬけた！</p>${got ? `<div class="card djget">${itemIco('suzu', 70)}<div><b>まぼろしの どうぐ「${ITEMS.suzu.name}」を 手に 入れた！</b><div class="sub">${ITEMS.suzu.d}</div></div></div>` : ''}
      ${n < MABO_N ? nextBtn('maboGo()', `${n + 1}の間へ ▶`) : ''}<button class="link" onclick="dojoTop()">道場に もどる</button>`; }
  else { save(); sfx('lose'); body = `<div class="lword">${why === 'time' ? 'TIME UP' : 'ざんねん…'}</div><p class="wmsg">まぼろしの間は きびしい… もう一度！</p>${nextBtn('maboGo()', 'もう一度 入る')}<button class="link" onclick="dojoTop()">道場に もどる</button>`; }
  $('#app').innerHTML = `<div class="scr winbg" style="text-align:center">${body}</div>`;
}

// ---------- ウ：ぞろ目の日 ----------
const zoroDay = () => [11, 22].includes(new Date().getDate()) || !!window.__zoro;
const ZORO = [22, 33, 44, 55, 66, 77, 88, 99, 111, 222, 333, 444, 555, 666, 777, 888, 999];
function zoroQ() {
  const t = PK(ZORO), k = RND(0, 2);
  if (k === 0) { const x = RND(Math.floor(t / 4), Math.floor(t * 3 / 4)); return { q: `<div class="dq">${x} ＋ ${t - x} ＝</div>`, a: String(t) }; }
  if (k === 1) { const y = RND(11, 99); return { q: `<div class="dq">${t + y} − ${y} ＝</div>`, a: String(t) }; }
  const ds = [2, 3, 4, 5, 6, 7, 8, 9, 11, 37].filter(d => t % d === 0 && t / d > 1); const d = ds.length ? PK(ds) : 1;
  return d > 1 ? { q: `<div class="dq">${t / d} × ${d} ＝</div>`, a: String(t) } : { q: `<div class="dq">${t - 10} ＋ 10 ＝</div>`, a: String(t) };
}
function zoroGo() {
  if (!zoroDay()) return toast('ぞろ目の日（11日・22日）だけ いどめるよ');
  DJ = { f: 0, zoro: 1, i: 0, miss: 0, res: [], gotI: [], t0: Date.now(), lim: DOJO_N * 12000 };
  BT = { wait: false, answer: dojoAns }; dojoNext(); clearInterval(DJ.iv);
  DJ.iv = setInterval(() => { if (!DJ) return; const left = DJ.lim - (Date.now() - DJ.t0), el = $('#djt'); if (el) { el.textContent = Math.max(0, Math.ceil(left / 1000)); $('#djbar').style.width = Math.max(0, left / DJ.lim * 100) + '%'; } if (left <= 0) dojoEnd(false, 'time'); }, 200);
}
function zoroEnd(clear, why) {
  clearInterval(DJ.iv); const d = dojoS(); BT = null; DJ = null; window.scrollTo(0, 0);
  if (why === 'quit') return dojoTop();
  let body;
  if (clear) { const got = d.zoroDay !== today(); if (got) { d.zoro = (d.zoro || 0) + 1; d.zoroDay = today(); } giveExp(lead(), 11); save(); sfx('sp');
    body = `<div class="wword">CLEAR!</div><p class="wmsg">ぜんぶ ぞろ目！</p>${got ? `<div class="card djget"><span class="zbadge">${new Date().getDate()}</span><div><b>ぞろ目バッジを ゲット！（${d.zoro}こめ）</b><div class="sub">けいけんち +11。つぎの ぞろ目の日も まってるよ。</div></div></div>` : '<div class="sub" style="color:#C9D4FF">きょうの バッジは もう もらったよ。けいけんち +11</div>'}<button class="link" onclick="dojoTop()">道場に もどる</button>`; }
  else { save(); sfx('lose'); body = `<div class="lword">${why === 'time' ? 'TIME UP' : 'ざんねん…'}</div><p class="wmsg">きょうは ぞろ目の日。もう一度 いどもう！</p>${nextBtn('zoroGo()', 'もう一度')}<button class="link" onclick="dojoTop()">道場に もどる</button>`; }
  $('#app').innerHTML = `<div class="scr winbg" style="text-align:center">${body}</div>`;
}
