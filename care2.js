// ===== カズモン 第34版：おせわ ひろげる（うんち・おふろ・びょうき・ミニゲーム・おでかけ・つれあるき・メガネ/マント/せなか）=====
//  care.js の あと、kind.js の 前に 読む。

const MIN = 60e3, DAY = 24 * HR;
// ---------- うんち・びょうき（careTick を 包む）----------
{ const _ct = careTick; careTick = function (m) {
  const now = Date.now(); if (m.fd == null) return _ct(m);
  // おなかも ごきげんも 0に なった 時こく（へった ぶんから 逆算）
  const z = Math.max(m.fdT + m.fd * FD_H * HR, m.funT + m.fun * FUN_H * HR);
  _ct(m);
  if (m.fd === 0 && m.fun === 0) { if (!m.zeroT) m.zeroT = Math.min(now, z); } else m.zeroT = 0;
  if (!m.sick && m.zeroT && now - m.zeroT >= 2 * DAY && S.party.includes(Object.keys(S.mons).find(k => S.mons[k] === m))) m.sick = 1;
  if (m.pooAt && now >= m.pooAt) { m.poo = Math.min(3, (m.poo || 0) + 1); m.pooAt = 0; if (m.poo >= 2) m.fun = Math.max(0, m.fun - 1); }
  return m; }; }
{ const _cf = careFeed; careFeed = function (id) { const m = S.mons[CARE.k]; const had = homeS().food[id]; _cf(id); if (had && m && !m.pooAt && Math.random() < .6) { m.pooAt = Date.now() + RND(20, 90) * MIN; save(); } }; }
// くすり：どこかで 5問 正解すると もらえる
const sickList = () => S.party.filter(k => S.mons[k] && S.mons[k].sick);
{ const _rec = rec; rec = function (dom, ok) { _rec(dom, ok); if (ok && sickList().length) S.med = Math.min(5, (S.med || 0) + 1); }; }
function careClean() { const m = S.mons[CARE.k]; if (!m.poo) return; m.poo = 0; m.fun = Math.min(5, m.fun + 1); m.funT = Date.now(); careNk(m); save(); sfx('guard'); careRedraw(); careFx('✨ ぴかぴか！'); }
function careBath() {
  const m = careTick(S.mons[CARE.k]), now = Date.now();
  if (m.bathT && now - m.bathT < 6 * HR) { careFx('🫧'); return toast('さっき はいったばかり！（おふろは 6時間に 1回）'); }
  m.bathT = now; m.fun = Math.min(5, m.fun + 1); m.funT = now; careNk(m); save(); sfx('sp'); careRedraw(); careFx('🛁 あわあわ〜');
}
function careMed() {
  const m = S.mons[CARE.k]; if (!m.sick) return; if ((S.med || 0) < 5) return toast(`どこかで 問題に 正解すると くすりが できるよ（あと ${5 - (S.med || 0)}問）`);
  S.med = 0; m.sick = 0; m.zeroT = 0; m.fd = Math.max(m.fd, 2); m.fun = Math.max(m.fun, 2); m.fdT = m.funT = Date.now(); save(); sfx('win'); careRedraw(); careFx('💊 げんきに なった！');
}
{ const _cp = carePanel; carePanel = function () {
  let h = _cp(); const m = S.mons[CARE.k]; if (!m) return h;
  const dirty = !m.bathT || Date.now() - m.bathT > 2 * DAY;
  const poo = m.poo ? `<span class="kzpoo" onclick="careClean()">${'💩'.repeat(m.poo)}<small>タッチで そうじ</small></span>` : '';
  h = h.replace('<div class="kcmon" id="kcmon">', `<div class="kcmon${m.sick ? ' kzsick' : ''}${dirty ? ' kzdirty' : ''}" id="kcmon">${poo}${m.sick ? '<span class="kzther">🤒</span>' : ''}`);
  const sick = m.sick ? `<div class="kzsickbox">🤒 かぜを ひいちゃった… <b>くすり</b>で なおるよ。どこかで 問題に 5問 正解すると できる（いま ${S.med || 0} / 5）<button class="btn y" onclick="careMed()">💊 くすりを あげる</button></div>` : '';
  const btn2 = `<div class="kbtns"><button class="btn wh" onclick="careBath()">🛁 おふろ${dirty ? ' <small>どろんこ</small>' : ''}</button><button class="btn wh" onclick="mgScreen()">🎮 ミニゲーム</button><button class="btn wh" onclick="tripScreen()">🎒 おでかけ</button></div>`;
  return h.replace('<div class="kbtns">', sick + btn2 + '<div class="kbtns">');
}; }
// ホームの ひとこと
{ const _home = home; home = function () { const r = _home.apply(this, arguments); if (!S || !S.party.length) return r; const m = careTick(S.mons[lead()]), b = $('.hbub');
  if (b && m.sick) b.textContent = 'かぜ ひいちゃった… おうちで くすりを ちょうだい 🤒'; else if (b && m.poo >= 2) b.textContent = 'おうちが ちょっと くさいかも… 💩'; else if (b && m.fd === 0) b.textContent = 'おなか すいたよ〜 🍙';
  const t = tripS(); if (t && tripDone(t) && !t.seen) { t.seen = 1; save(); setTimeout(() => toast(`${esc(dispName(t.k))}が おでかけから かえってきたよ！ おうちで おみやげを うけとろう`, 3500), 600); }
  return r; }; }

// ---------- ミニゲーム（数あて・リズム九九・ならべかえ）----------
const mgS = () => { if (!S.mg || S.mg.d !== today()) S.mg = { d: today(), c: 0 }; return S.mg; };
function mgPay(coin, done) {
  const g = mgS(), add = Math.max(0, Math.min(coin, 30 - g.c)); g.c += add; S.coin = coinS() + add;
  const k = CARE.k || lead(), m = careTick(S.mons[k]); let fun = false; if (!m.mgT || Date.now() - m.mgT > HR) { m.mgT = Date.now(); m.fun = Math.min(5, m.fun + 1); m.funT = Date.now(); fun = true; careNk(m); }
  save(); sfx('win');
  $('#app').innerHTML = `<div class="scr paper">${head('ミニゲーム', 'mgScreen()')}<div class="card" style="text-align:center">${mDraw(k, 140, { cls: 'bob' })}<b style="display:block;font-size:22px">${done}</b>
    <p>🪙 カズコイン +${add}${add < coin ? '（きょうの ミニゲームの コインは ここまで）' : ''}${fun ? '<br>🎵 ごきげん +1' : ''}</p>
    <button class="btn y" style="width:100%" onclick="mgScreen()">ほかの ゲーム</button><button class="btn wh" style="width:100%;margin-top:8px" onclick="ouchiScreen()">おうちへ</button></div></div>`;
}
let MG = null;
function mgScreen() {
  if (typeof isNight === 'function' && isNight()) return nightMsg(); window.scrollTo(0, 0); MG = null; const g = mgS();
  const card = (f, ic, t, s) => `<button class="kzmg" onclick="${f}"><span>${ic}</span><b>${t}</b><small>${s}</small></button>`;
  $('#app').innerHTML = `<div class="scr paper">${head('ミニゲーム', 'ouchiScreen()')}<div class="sub" style="margin-bottom:8px">あそぶと ごきげんが 上がるよ（1時間に 1回）。カズコインは 1日 30まいまで（きょう ${g.c} / 30）。</div>
    ${card('mgKazu()', '🔢', '数あて', '1〜100の 数を 7回 までで あてよう')}${card('mgKuku()', '🥁', 'リズム九九', 'リズムに のって 10問！')}${card('mgSort()', '📏', 'ならべかえ', '小さい じゅんに タッチ')}</div>`;
}
// 数あて
function mgKazu() { MG = { t: 'kazu', ans: RND(1, 100), n: 0, v: '', lo: 1, hi: 100, log: [] }; mgKazuDraw(); }
function mgKazuDraw(msg) {
  const k = CARE.k || lead();
  $('#app').innerHTML = `<div class="scr paper">${head('数あて', 'mgScreen()')}<div class="card" style="text-align:center"><div class="row" style="justify-content:center;gap:10px">${mDraw(k, 80)}<div class="kzsay">${msg || '1から 100の どれかを おもいうかべたよ。あててみて！'}</div></div>
    <div class="sub">いま わかっているのは <b>${MG.lo} 〜 ${MG.hi}</b>　のこり ${7 - MG.n}回</div><div class="kzkin">${MG.v || '&nbsp;'}</div>
    <div class="kp kzkp">${['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0', 'OK'].map(c => `<button class="${c === 'OK' ? 'go' : ''}" onclick="mgKazuKey('${c}')">${c}</button>`).join('')}</div>
    <div class="sub">${MG.log.map(x => `${x[0]}${x[1]}`).join('　')}</div></div></div>`;
}
function mgKazuKey(c) {
  if (c === '⌫') MG.v = MG.v.slice(0, -1); else if (c !== 'OK') { if (MG.v.length < 3) MG.v += c; } else {
    const x = +MG.v; if (!MG.v || x < 1 || x > 100) return toast('1〜100の 数を 入れてね'); MG.n++; MG.v = '';
    if (x === MG.ans) return mgPay(Math.max(3, 11 - MG.n), `${MG.n}回で あたり！`);
    if (x < MG.ans) MG.lo = Math.max(MG.lo, x + 1); else MG.hi = Math.min(MG.hi, x - 1); MG.log.push([x, x < MG.ans ? '↑' : '↓']);
    if (MG.n >= 7) return mgPay(2, `ざんねん！ こたえは ${MG.ans} だったよ`);
    sfx('miss'); return mgKazuDraw(x < MG.ans ? `${x}より もっと <b>大きい</b>よ！` : `${x}より もっと <b>小さい</b>よ！`);
  } mgKazuDraw(MG.msg);
}
// リズム九九
function mgKuku() { MG = { t: 'kuku', i: 0, ok: 0, iv: null }; mgKukuQ(); }
function mgKukuQ() {
  if (!MG || MG.t !== 'kuku') return; clearInterval(MG.iv);
  if (MG.i >= 10) return mgPay(MG.ok, `10問中 ${MG.ok}問 せいかい！`);
  const a = RND(2, 9), b = RND(2, 9), c = a * b, o = shuf([c, ...shuf([c + a, c - a, c + b, c - b, (a + 1) * (b + 1)].filter(x => x > 0 && x !== c)).filter((x, i, s) => s.indexOf(x) === i).slice(0, 2)]);
  MG.q = { a, b, c }; MG.t0 = Date.now(); const k = CARE.k || lead();
  $('#app').innerHTML = `<div class="scr paper">${head('リズム九九', 'mgStop()')}<div class="card kzkk" style="text-align:center"><div class="sub">${MG.i + 1} / 10　せいかい ${MG.ok}</div>
    <div class="kzbeat">${mDraw(k, 90, { cls: 'kzhop' })}</div><div class="kzkq">${a} × ${b}</div><div class="kztb"><i id="kztb"></i></div>
    <div class="opts">${o.map(x => `<button onclick="mgKukuA(${x})">${x}</button>`).join('')}</div></div></div>`;
  MG.iv = setInterval(() => { const p = 1 - (Date.now() - MG.t0) / 4000, el = $('#kztb'); if (el) el.style.width = Math.max(0, p * 100) + '%'; if (p <= 0) mgKukuA(null); }, 80);
}
function mgKukuA(x) { if (!MG || MG.t !== 'kuku') return; clearInterval(MG.iv); const ok = x === MG.q.c; if (ok) MG.ok++; sfx(ok ? 'hit' : 'miss'); toast(ok ? 'ナイス！' : `${MG.q.a} × ${MG.q.b} ＝ ${MG.q.c}`, 700); MG.i++; setTimeout(mgKukuQ, ok ? 350 : 900); }
function mgStop() { if (MG && MG.iv) clearInterval(MG.iv); MG = null; mgScreen(); }
// ならべかえ
function mgSort() {
  const pool = [[.5, '0.5'], [.25, '1/4'], [.75, '3/4'], [1.2, '1.2'], [2 / 3, '2/3'], [.3, '0.3'], [1.5, '1と1/2'], [.1, '0.1'], [.6, '3/5'], [1, '1'], [.9, '0.9'], [1 / 3, '1/3'], [.45, '0.45'], [1.25, '1.25'], [.8, '4/5']];
  let s; do { s = shuf(pool).slice(0, 5); } while (new Set(s.map(x => x[0])).size < 5);
  MG = { t: 'sort', s, done: [], miss: 0 }; mgSortDraw();
}
function mgSortDraw() {
  const order = [...MG.s].sort((a, b) => a[0] - b[0]);
  $('#app').innerHTML = `<div class="scr paper">${head('ならべかえ', 'mgScreen()')}<div class="card" style="text-align:center"><b>小さい じゅんに タッチしよう</b><div class="sub">まちがい ${MG.miss}回</div>
    <div class="kzsort">${MG.s.map((x, i) => `<button class="${MG.done.includes(i) ? 'on' : ''}" onclick="mgSortT(${i})">${fr(x[1])}</button>`).join('')}</div>
    <div class="kzsline">${MG.done.map(i => `<span>${fr(MG.s[i][1])}</span>`).join('<i>＜</i>')}</div><div class="sub">数直線で 考えたり、小数に なおしたり して くらべよう</div></div></div>`;
  MG.order = order;
}
function mgSortT(i) {
  if (MG.done.includes(i)) return; const want = MG.order[MG.done.length];
  if (MG.s[i] !== want) { MG.miss++; sfx('miss'); toast('もっと 小さい 数が あるよ'); return mgSortDraw(); }
  MG.done.push(i); sfx('hit'); if (MG.done.length === 5) return mgPay(MG.miss === 0 ? 8 : MG.miss < 3 ? 5 : 2, MG.miss ? `できた！（まちがい ${MG.miss}回）` : 'ノーミスで できた！'); mgSortDraw();
}

// ---------- おでかけ（パートナー いがいの 1体が 旅に 出る）----------
const tripS = () => S.trip || null;
const tripDone = t => Date.now() >= t.t0 + t.h * HR;
const tripBusy = k => { const t = tripS(); return t && t.k === k; };
const PLACES = ['A', 'B', 'C', 'D'];
function tripScreen() {
  window.scrollTo(0, 0); const t = tripS(), own = SPECIES.filter(k => S.mons[k] && !S.party.includes(k));
  let body = '';
  if (t && tripDone(t)) body = `<div class="card" style="text-align:center">${mDraw(t.k, 120, { cls: 'bob' })}<b style="display:block;font-size:20px">${esc(dispName(t.k))}が かえってきた！</b><button class="btn y" style="width:100%" onclick="tripGet()">🎁 おみやげを うけとる</button></div>`;
  else if (t) { const left = Math.max(0, t.t0 + t.h * HR - Date.now()), hh = Math.floor(left / HR), mm = Math.ceil(left % HR / MIN);
    body = `<div class="card kztrip">${land(t.pl)}<div class="kztripm">${mDraw(t.k, 90, { cls: 'bob' })}</div><b>${esc(dispName(t.k))}は ${SCENE[t.pl].land}へ おでかけ中</b><div class="sub">かえって くるまで あと ${hh ? hh + '時間 ' : ''}${mm}分</div></div>`; }
  else body = own.length ? `<div class="card"><b>だれが おでかけ する？</b><div class="sub">チームに いない カズモンが 旅に 出られるよ。かえってくると おみやげと 旅の 写真を くれる！</div>
      <div class="ksel">${own.map(k => `<button onclick="TRIPK='${k}';tripScreen()" class="${TRIPK === k ? 'on' : ''}">${mDraw(k, 52)}</button>`).join('')}</div>
      ${TRIPK && own.includes(TRIPK) ? `<div class="kbtns">${[3, 5, 8].map(h => `<button class="btn ${h === 3 ? 'y' : 'wh'}" onclick="tripGo('${TRIPK}',${h})">${h}時間</button>`).join('')}</div><div class="sub">ながい ほど おみやげが いいかも？</div>` : ''}</div>`
    : '<div class="card"><b>おでかけ</b><div class="sub">チームに いない カズモンが いると おでかけ できるよ。なかまを ふやそう！</div></div>';
  const ph = S.photos || [];
  $('#app').innerHTML = `<div class="scr paper">${head('おでかけ', 'ouchiScreen()')}${body}
    <div class="card"><b>📷 旅の 写真 ${ph.length}まい</b>${ph.length ? `<div class="kzalb">${ph.slice().reverse().map(p => `<div class="kzph">${land(p.pl)}<span>${monSvg(p.k, p.st, { size: 70 })}</span><small>${SCENE[p.pl].land}<br>${p.d.slice(5).replace('-', '/')}</small></div>`).join('')}</div>` : '<div class="sub">まだ ないよ</div>'}</div></div>`;
}
let TRIPK = null;
function tripGo(k, h) { if (S.party.includes(k)) return toast('チームの 子は おでかけ できないよ'); S.trip = { k, h, t0: Date.now(), pl: PK(PLACES) }; TRIPK = null; save(); sfx('go'); toast(`いってらっしゃい！ ${h}時間後に かえってくるよ`); tripScreen(); }
function tripGet() {
  const t = tripS(); if (!t || !tripDone(t)) return; const h = homeS(), out = [], coin = 5 * t.h + RND(0, 10);
  S.coin = coinS() + coin; out.push(`🪙 カズコイン +${coin}`);
  const r = Math.random() * (1 + t.h / 8), nf = Object.keys(FURN).filter(x => !h.furn[x]), nk = KISE.filter(x => x.price && !S.kise.includes(x.id));
  if (r > 1.25 && nk.length) { const x = PK(nk); S.kise.push(x.id); out.push(`🎀 ${x.name}`); }
  else if (r > .75 && nf.length) { const x = PK(nf); h.furn[x] = { on: true, x: FURN[x][3], y: FURN[x][4] }; out.push(`${FURN[x][0]} ${FURN[x][1]}`); }
  else { const x = PK(Object.keys(FOOD)); h.food[x] = (h.food[x] || 0) + 2; out.push(`${FOOD[x][0]} ${FOOD[x][1]} ×2`); }
  const m = S.mons[t.k]; addNk(m); S.photos = (S.photos || []).concat({ k: t.k, st: m.st, pl: t.pl, d: today() }).slice(-24); out.push(`📷 ${SCENE[t.pl].land}の 写真`);
  S.trip = null; save(); sfx('win');
  $('#app').innerHTML = `<div class="scr paper">${head('おみやげ', 'tripScreen()')}<div class="card" style="text-align:center"><div class="kzph big">${land(t.pl)}<span>${monSvg(t.k, m.st, { size: 120 })}</span></div>
    <b style="display:block;font-size:20px;margin-top:6px">${esc(dispName(t.k))}「ただいま！ これ、おみやげ！」</b><p>${out.join('<br>')}<br>💗 なかよし +1</p><button class="btn y" style="width:100%" onclick="tripScreen()">OK</button></div></div>`;
}
// おでかけ中の 子は チームに 入れない
['togP', 'setLead', 'partyPlace'].forEach(n => { if (typeof window[n] !== 'function') return; const f = window[n];
  window[n] = function (k) { if (tripBusy(k) && !tripDone(tripS())) return toast('いまは おでかけ中だよ'); return f.apply(this, arguments); }; });

// ---------- つれあるき（いろいろな 画面の すみに パートナー）----------
function walkAdd() { if (!S || !S.party || !S.party.length) return; const sc = $('#app .scr'); if (!sc || $('.kzwalk')) return;
  const d = document.createElement('div'); d.className = 'kzwalk'; d.innerHTML = mDraw(lead(), 64);
  d.onclick = () => { const p = persOf(lead()); toast(`${esc(dispName(lead()))}「${pick(p.home)}」`); d.classList.remove('kzjmp'); void d.offsetWidth; d.classList.add('kzjmp'); };
  sc.appendChild(d); }
['mapScreen', 'unitScreen', 'zukanScreen', 'bagScreen', 'jrScreen', 'shopScreen', 'tripScreen', 'mgScreen'].forEach(n => { if (typeof window[n] !== 'function') return; const f = window[n];
  window[n] = function () { const r = f.apply(this, arguments); walkAdd(); return r; }; });

// ---------- メガネ・マント・せなか（きせかえ）----------
const ACC = {
  g1: ['g', 'まるメガネ', 70, (x, y, w) => `<g fill="rgba(200,230,255,.35)" stroke="#33405C" stroke-width="4"><circle cx="${x - w * .2}" cy="${y}" r="${w * .14}"/><circle cx="${x + w * .2}" cy="${y}" r="${w * .14}"/></g><path d="M${x - w * .06} ${y} h${w * .12}" stroke="#33405C" stroke-width="4"/>`],
  g2: ['g', 'サングラス', 90, (x, y, w) => `<g fill="#222" stroke="#111" stroke-width="3"><rect x="${x - w * .36}" y="${y - w * .1}" width="${w * .3}" height="${w * .2}" rx="${w * .06}"/><rect x="${x + w * .06}" y="${y - w * .1}" width="${w * .3}" height="${w * .2}" rx="${w * .06}"/></g><path d="M${x - w * .06} ${y - w * .04} h${w * .12}" stroke="#111" stroke-width="4"/><path d="M${x - w * .3} ${y - w * .05} l${w * .08} 0" stroke="#fff" stroke-width="3" opacity=".7"/>`],
  g3: ['g', 'ほしメガネ', 110, (x, y, w) => { const st = (cx, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; } return `<path d="${d}Z"/>`; };
    return `<g fill="rgba(255,216,77,.55)" stroke="#E08A00" stroke-width="3.5" stroke-linejoin="round">${st(x - w * .2, w * .17)}${st(x + w * .2, w * .17)}</g><path d="M${x - w * .05} ${y} h${w * .1}" stroke="#E08A00" stroke-width="4"/>`; }],
  m1: ['m', 'あかい マント', 100, (x, y, w) => `<path d="M${x - w * .32} ${y} Q${x} ${y + 10} ${x + w * .32} ${y} L${x + w * .62} 212 Q${x} 226 ${x - w * .62} 212 Z" fill="#E8484F" stroke="#4A3020" stroke-width="4" stroke-linejoin="round"/>`],
  m2: ['m', 'ヒーローマント', 140, (x, y, w) => `<path d="M${x - w * .32} ${y} Q${x} ${y + 10} ${x + w * .32} ${y} L${x + w * .7} 214 L${x + w * .35} 204 L${x} 218 L${x - w * .35} 204 L${x - w * .7} 214 Z" fill="#3A6FE0" stroke="#4A3020" stroke-width="4" stroke-linejoin="round"/><path d="M${x - w * .3} ${y + 6} L${x + w * .3} ${y + 6}" stroke="#FFD84D" stroke-width="6"/>`],
  b1: ['b', 'てんしの はね', 120, (x, y, w) => { const wg = s => `<path d="M${x + s * w * .25} ${y} q${s * w * .55} ${-w * .45} ${s * w * .75} ${-w * .1} q${-s * w * .05} ${w * .2} ${-s * w * .2} ${w * .25} q${s * w * .05} ${w * .15} ${-s * w * .2} ${w * .2} q${-s * w * .2} ${w * .05} ${-s * w * .35} ${-w * .1}Z" fill="#fff" stroke="#8AA0C8" stroke-width="4" stroke-linejoin="round"/>`; return wg(1) + wg(-1); }],
  b2: ['b', 'ドラゴンの はね', 150, (x, y, w) => { const wg = s => `<path d="M${x + s * w * .22} ${y + w * .1} L${x + s * w * .5} ${y - w * .55} L${x + s * w * .95} ${y - w * .25} Q${x + s * w * .8} ${y} ${x + s * w * .85} ${y + w * .2} Q${x + s * w * .6} ${y + w * .05} ${x + s * w * .55} ${y + w * .3} Q${x + s * w * .4} ${y + w * .15} ${x + s * w * .25} ${y + w * .3} Z" fill="#7B5CE0" stroke="#3A2470" stroke-width="4" stroke-linejoin="round"/>`; return wg(1) + wg(-1); }],
  b3: ['b', 'ちょうの はね', 130, (x, y, w) => { const wg = s => `<ellipse cx="${x + s * w * .5}" cy="${y - w * .15}" rx="${w * .3}" ry="${w * .24}" fill="#FF9CC8" stroke="#C2457E" stroke-width="4"/><ellipse cx="${x + s * w * .42}" cy="${y + w * .2}" rx="${w * .2}" ry="${w * .16}" fill="#FFD27A" stroke="#C2457E" stroke-width="4"/><circle cx="${x + s * w * .52}" cy="${y - w * .18}" r="${w * .07}" fill="#fff"/>`; return wg(1) + wg(-1); }],
};
Object.entries(ACC).forEach(([id, a]) => KISE.push({ id, kind: a[0], name: a[1], price: a[2] }));
// 位置：HEADY = [まん中x, 頭の 上y, 頭の はば]
const GADJ = { kame0: [-9, -38, .6], kame2: [0, 56, .62], tile0: [0, -29, .8], tile2: [0, 51, 1], graphy0: [0, 49, 1], graphy2: [0, 40, 1], graphy1: [0, 20, 1], tsuru0: [0, -60, .5], tsuru1: [0, -35, .5], tsuru2: [0, -57, .45], naga1: [0, 43, 1], naga2: [0, 33, 1], mugen2: [0, 13, 1], hatena2: [0, 43, 1] };
function accOver(key, st, id) {
  const h = HEADY[key + st], a = ACC[id]; if (!h || !a) return '';
  let w = Math.max(60, Math.min(130, h[2])), x = h[0];
  let y = a[0] === 'g' ? h[1] + w * .55 : a[0] === 'm' ? h[1] + w * .95 : Math.min(170, h[1] + w * 1.05);
  const j = a[0] === 'g' && GADJ[key + st]; if (j) { x += j[0]; y += j[1]; w *= j[2]; }   // 目の 位置が ちがう 子（画面で 見て あわせた）
  return `<svg class="kacc ${a[0] === 'g' ? 'front' : 'back'}" viewBox="0 0 240 240">${a[3](x, y, w)}</svg>`;
}
{ const _ms = monSvg; monSvg = function (key, st = 0, o = {}) { let html = _ms(key, st, o); const w = o.wear || {};
  if (o.sh || !(w.g || w.m || w.b)) return html;
  const back = (w.m ? accOver(key, st, w.m) : '') + (w.b ? accOver(key, st, w.b) : ''), front = w.g ? accOver(key, st, w.g) : '';
  const i0 = html.indexOf('>') + 1; html = html.slice(0, i0) + back + html.slice(i0);
  const i1 = html.lastIndexOf('</div>'); return html.slice(0, i1) + front + html.slice(i1); }; }
// きせかえ画面に カードを 足す
{ const _ks = kiseScreen; kiseScreen = function (k) { _ks.apply(this, arguments); const m = S.mons[kiseK], w = m.wear || {};
  const it = (id, kind, on) => `<button class="card" style="border:${on ? '4px solid #FFB800' : '4px solid transparent'};padding:8px;text-align:center;margin:0" onclick="wear('${id}','${kind}')">${id ? monSvg(kiseK, m.st, { size: 70, wear: { [kind]: id } }) + `<div style="font-size:12px;font-weight:800">${ACC[id][1]}</div>` : '<div style="font-size:30px;line-height:70px">✖</div><div style="font-size:12px;font-weight:800">なし</div>'}</button>`;
  const own = Object.keys(ACC).filter(id => S.kise.includes(id));
  const c = document.createElement('div'); c.className = 'card';
  c.innerHTML = `<b>メガネ・マント・せなか</b><div class="grid3" style="margin-top:8px">${['g', 'm', 'b'].map(kd => it('', kd, !w[kd])).join('')}${own.map(id => it(id, ACC[id][0], w[ACC[id][0]] === id)).join('')}</div><div class="sub" style="margin-top:6px">「おみせ」の かざりで 買えるよ。おでかけの おみやげにも なる。</div>`;
  const cards = document.querySelectorAll('#app .card'); const last = [...cards].pop(); if (last) last.after(c); }; }
// おみせの「ぼうし」に ならべる
{ const _sh = shopScreen; shopScreen = function (tab) { _sh.apply(this, arguments); if (SHOP !== 'hat') return; const box = $('.kshops'); if (!box) return;
  box.insertAdjacentHTML('beforeend', Object.entries(ACC).map(([id, a]) => { const have = S.kise.includes(id);
    return `<button class="kshop${have ? ' have' : ''}" ${have ? '' : `onclick="shopBuy('hat','${id}',${a[2]})"`}><span class="kbig"><svg viewBox="0 0 240 240" width="58" height="58">${a[3](120, a[0] === 'g' ? 110 : 80, 110)}</svg></span><b>${a[1]}</b><small>${have ? 'もっている' : `🪙 ${a[2]}`}</small></button>`; }).join(''));
  const t = document.querySelectorAll('.ktabs button')[3]; if (t) t.textContent = '🎀 かざり'; }; }
