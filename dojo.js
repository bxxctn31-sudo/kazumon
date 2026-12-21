// ===== カズモン：計算道場（四則計算を はやく 正確に）と どうぐ（もちもの）=====
//  1かい ＝ 5問。ミスは 1回まで・時間内に 5問 おわれば クリア。20かいごとに どうぐ。
//  計算機は つかわない（あたまか 紙で とける 大きさの 数だけ）。
const DOJO_N = 5;
const DBAND = [[5, 'たし算'], [10, 'ひき算'], [15, 'かけ算九九'], [20, 'わり算'], [25, 'かけ算（× 1けた）'], [30, 'わり算（÷ 1けた）'], [35, '2けた × 2けた'],
  [40, '計算の じゅんじょ'], [45, '小数の たし算・ひき算'], [50, '小数 × ÷ 整数'], [55, '小数 × ÷ 小数'], [60, 'かっこの ある 計算'], [65, '分数の たし算・ひき算'],
  [70, '分数 × ÷ 整数'], [75, '分数 × ÷ 分数'], [80, '分数と 小数'], [90, '四則 まじり'], [100, 'そうまとめ'], [1e9, 'むげん しゅぎょう']];
const dBand = f => DBAND.find(x => f <= x[0])[1];
const dSec = f => f <= 20 ? 7 : f <= 40 ? 10 : f <= 60 ? 14 : f <= 80 ? 18 : 20;   // 1問 あたりの 秒
const dq = (q, a) => ({ q: `<div class="dq">${q} ＝</div>`, a: String(a) });
const dFrac = (n, d) => saF(n, d);
function dojoQ(f) { const b = f > 100 ? RND(41, 100) : f > 90 ? RND(41, 90) : f, q = dojoQ0(b); q._b = b; return q; }
function dojoQ0(b) {
  if (b <= 5) { const [x, y] = b <= 2 ? [RND(10, 59), RND(3, 9)] : [RND(15, 99), RND(11, 99)]; return dq(`${x} ＋ ${y}`, x + y); }
  if (b <= 10) { if (b <= 8) { const x = RND(30, 99), y = RND(11, x - 5); return dq(`${x} − ${y}`, x - y); } const x = RND(101, 999), y = RND(11, 99); return dq(`${x} − ${y}`, x - y); }
  if (b <= 15) { const x = RND(2, 9), y = RND(2, 9); return dq(`${x} × ${y}`, x * y); }
  if (b <= 20) { const c = RND(2, 9), q = RND(2, 9); return dq(`${c * q} ÷ ${c}`, q); }
  if (b <= 25) { const x = b <= 23 ? RND(12, 99) : RND(102, 499), y = RND(2, 9); return dq(`${x} × ${y}`, x * y); }
  if (b <= 30) { const c = RND(2, 9), q = RND(11, b <= 28 ? 49 : 199); return dq(`${c * q} ÷ ${c}`, q); }
  if (b <= 35) { const x = RND(11, 39), y = RND(11, 19); return dq(`${x} × ${y}`, x * y); }
  if (b <= 40) { const t = RND(0, 3), x = RND(2, 30), y = RND(2, 9), z = RND(2, 9);
    if (t === 0) return dq(`${x} ＋ ${y} × ${z}`, x + y * z);
    if (t === 1) { const big = y * z + RND(1, 40); return dq(`${big} − ${y} × ${z}`, big - y * z); }
    if (t === 2) return dq(`(${x} ＋ ${y}) × ${z}`, (x + y) * z);
    const q = RND(2, 9); return dq(`${x} ＋ ${q * z} ÷ ${z}`, x + q); }
  if (b <= 45) { let x, y; if (b <= 43) { x = RND(11, 99) / 10; y = RND(11, 99) / 10; } else { x = RND(101, 999) / 100; y = RND(11, 99) / 10; }
    if (Math.random() < .5 || x <= y) return dq(`${saN(x)} ＋ ${saN(y)}`, saN(saD(x + y, 2))); return dq(`${saN(x)} − ${saN(y)}`, saN(saD(x - y, 2))); }
  if (b <= 50) { const k = RND(2, 9);
    if (Math.random() < .5) { const x = RND(11, 99) / 10; return dq(`${saN(x)} × ${k}`, saN(saD(x * k, 1))); }
    const q = RND(11, 99) / 10; return dq(`${saN(saD(q * k, 1))} ÷ ${k}`, saN(q)); }
  if (b <= 55) {
    if (Math.random() < .5) { const x = RND(11, 49) / 10, y = RND(2, 9) / 10; return dq(`${saN(x)} × ${saN(y)}`, saN(saD(x * y, 2))); }
    const c = RND(2, 9) / 10, q = RND(2, 30); return dq(`${saN(saD(c * q, 1))} ÷ ${saN(c)}`, q); }
  if (b <= 60) { const t = RND(0, 2);
    if (t === 0) { const x = RND(20, 60), y = RND(2, x - 5), z = RND(2, 9), w = RND(1, 30); return dq(`(${x} − ${y}) × ${z} ＋ ${w}`, (x - y) * z + w); }
    if (t === 1) { const y = RND(2, 9), z = RND(2, 9), q = RND(2, 12); return dq(`${q * (y + z)} ÷ (${y} ＋ ${z})`, q); }
    const x = RND(2, 9), y = RND(2, 9), z = RND(2, 9); return dq(`${x} × (${y} ＋ ${z}) − ${y}`, x * (y + z) - y); }
  if (b <= 65) {
    if (b <= 62) { const d = RND(3, 12), n1 = RND(1, d - 1), n2 = RND(1, d - 1); if (Math.random() < .5 || n1 <= n2) return dq(`${dFrac(n1, d)} ＋ ${dFrac(n2, d)}`, saFr(n1 + n2, d)); return dq(`${dFrac(n1, d)} − ${dFrac(n2, d)}`, saFr(n1 - n2, d)); }
    let d1, d2; do { d1 = RND(2, 9); d2 = RND(2, 9); } while (d1 === d2); const n1 = saCop(d1), n2 = saCop(d2), v = n1 * d2 - n2 * d1;
    if (Math.random() < .5 || v <= 0) return dq(`${dFrac(n1, d1)} ＋ ${dFrac(n2, d2)}`, saFr(n1 * d2 + n2 * d1, d1 * d2)); return dq(`${dFrac(n1, d1)} − ${dFrac(n2, d2)}`, saFr(v, d1 * d2)); }
  if (b <= 70) { const d = RND(2, 12), n = saCop(d), k = RND(2, 9);
    if (Math.random() < .5) return dq(`${dFrac(n, d)} × ${k}`, saFr(n * k, d)); return dq(`${dFrac(n, d)} ÷ ${k}`, saFr(n, d * k)); }
  if (b <= 75) { const d1 = RND(2, 9), n1 = saCop(d1), d2 = RND(2, 9), n2 = saCop(d2);
    if (Math.random() < .5) return dq(`${dFrac(n1, d1)} × ${dFrac(n2, d2)}`, saFr(n1 * n2, d1 * d2)); return dq(`${dFrac(n1, d1)} ÷ ${dFrac(n2, d2)}`, saFr(n1 * d2, d1 * n2)); }
  if (b <= 80) { const d = PK([2, 4, 5, 10]), n = saCop(d), x = PK([0.5, 0.2, 0.4, 0.25, 0.75, 1.5]), t = RND(0, 2);
    const xn = Math.round(x * 100), xd = 100;
    if (t === 0) return dq(`${dFrac(n, d)} ＋ ${saN(x)}`, saFr(n * xd + xn * d, d * xd));
    if (t === 1) return dq(`${saN(x)} × ${dFrac(n, d)}`, saFr(xn * n, xd * d));
    const w = RND(1, 3), d2 = RND(3, 8), n2 = saCop(d2); return dq(`${w}${dFrac(n2, d2)} ＋ ${dFrac(n, d)}`, saFr((w * d2 + n2) * d + n * d2, d2 * d)); }
  // 81〜90：四則 まじり（整数）
  const t = RND(0, 2);
  if (t === 0) { const c = RND(2, 9), q = RND(2, 9), bb = RND(2, 20), a = RND(2, 9); return dq(`${a} × (${bb + c * q} − ${bb}) ÷ ${c}`, a * q); }
  if (t === 1) { const x = RND(12, 40), y = RND(2, 9), z = RND(2, 9), w = RND(2, 9); return dq(`${x} × ${y} − ${z * w} ÷ ${w}`, x * y - z); }
  const x = RND(11, 25), y = RND(11, 25), z = RND(2, 9); return dq(`(${x} ＋ ${y}) × ${z} − ${x}`, (x + y) * z - x);
}

// ---------------- どうぐ ----------------
const IOL = '#2A2340';
const ITEMS = {
  hane: { name: 'はやての はね', d: 'すばやさ ＋20%', st: 3, svg: `<path d="M14 52 Q20 20 50 10 Q44 30 30 40 Q40 38 46 30 Q40 46 22 50 Z" fill="#9FE3FF" stroke="${IOL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 52 L40 22" stroke="${IOL}" stroke-width="3" stroke-linecap="round"/><path d="M26 30 l8 2 M22 38 l8 2" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>` },
  genki: { name: 'げんきの かけら', d: 'HP ＋20%', st: 0, svg: `<path d="M32 54 L10 30 Q6 18 18 14 Q28 12 32 22 Q36 12 46 14 Q58 18 54 30 Z" fill="#FF7AA0" stroke="${IOL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 22 Q20 18 26 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 22 L26 34 L34 34 L28 46" stroke="#FFF3B0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` },
  hachi: { name: 'ちからの ハチマキ', d: 'こうげき ＋20%', st: 1, svg: `<path d="M6 30 Q32 20 58 30 L58 40 Q32 30 6 40 Z" fill="#F0643C" stroke="${IOL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 36 L60 54 L52 52 L48 60 L42 40" fill="#F0643C" stroke="${IOL}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="32" cy="31" r="6" fill="#fff" stroke="${IOL}" stroke-width="2.5"/><circle cx="32" cy="31" r="2.5" fill="#F0643C"/>` },
  koura: { name: 'まもりの こうら', d: 'ぼうぎょ ＋20%', st: 2, svg: `<path d="M8 44 Q8 12 32 10 Q56 12 56 44 Z" fill="#4FB86A" stroke="${IOL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 16 L44 26 L40 40 L24 40 L20 26 Z" fill="#2F8E4B" stroke="${IOL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M4 44 H60 Q58 52 32 52 Q6 52 4 44 Z" fill="#FFE0A0" stroke="${IOL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M16 24 Q20 16 28 14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>` },
  clover: { name: 'ラッキー クローバー', d: 'きゅうしょに あたりやすい（16回に1回 → 6回に1回）', st: -1, svg: `<circle cx="22" cy="22" r="11" fill="#5CCB74" stroke="${IOL}" stroke-width="3"/><circle cx="42" cy="22" r="11" fill="#5CCB74" stroke="${IOL}" stroke-width="3"/><circle cx="22" cy="40" r="11" fill="#5CCB74" stroke="${IOL}" stroke-width="3"/><circle cx="42" cy="40" r="11" fill="#5CCB74" stroke="${IOL}" stroke-width="3"/><path d="M32 32 Q34 48 44 58" stroke="${IOL}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="32" cy="31" r="5" fill="#FFE27A" stroke="${IOL}" stroke-width="2.5"/>` },
  niji: { name: 'にじいろの おまもり', d: '4つの 力 ぜんぶ ＋8%', st: 9, svg: `<path d="M14 18 H50 L54 54 Q32 60 10 54 Z" fill="#fff" stroke="${IOL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 30 Q32 22 52 30" stroke="#FF6B6B" stroke-width="4" fill="none"/><path d="M13 36 Q32 28 52 36" stroke="#FFC93D" stroke-width="4" fill="none"/><path d="M12 42 Q32 34 53 42" stroke="#5CCB74" stroke-width="4" fill="none"/><path d="M11 48 Q32 40 54 48" stroke="#4FA6F0" stroke-width="4" fill="none"/><path d="M24 18 Q32 4 40 18" fill="none" stroke="${IOL}" stroke-width="3.5"/>` },
};
ITEMS.suzu = { name: 'まぼろしの すず', d: '4つの 力 ぜんぶ ＋10%', st: 9, svg: `<path d="M32 6 v6" stroke="${IOL}" stroke-width="4" stroke-linecap="round"/><path d="M14 40 Q14 14 32 12 Q50 14 50 40 L54 46 H10 Z" fill="#C9A8FF" stroke="${IOL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 34 Q22 22 30 18" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 46 H54" stroke="${IOL}" stroke-width="3.5"/><circle cx="32" cy="52" r="6" fill="#FFD84D" stroke="${IOL}" stroke-width="3"/><path d="M4 22 l4 2 M60 22 l-4 2 M6 34 h4 M58 34 h-4" stroke="#FFD84D" stroke-width="3" stroke-linecap="round"/>` };
const ITEM_KEYS = Object.keys(ITEMS);
const ITEM_FLOOR = { 20: 'hane', 40: 'genki', 60: 'hachi', 80: 'koura', 100: 'clover', 120: 'niji' };
const itemIco = (k, s = 40) => ITEMS[k] ? `<svg viewBox="0 0 64 64" width="${s}" height="${s}" style="vertical-align:middle">${ITEMS[k].svg}</svg>` : '';
// 力に どうぐを かける（abStat の あとで よぶ）
function itemApply(s, it) {
  if (!it || !ITEMS[it]) return s; const i = ITEMS[it].st, k = ['hp', 'atk', 'def', 'spd'];
  if (i >= 0 && i <= 3) s[k[i]] = Math.round(s[k[i]] * 1.2);
  if (i === 9) k.forEach(x => s[x] = Math.round(s[x] * 1.08));
  return s;
}
const dojoS = () => { S.dojo = S.dojo || { best: 0, items: {} }; return S.dojo; };
const itemHave = k => dojoS().items[k] || 0;
const itemUsed = (k, except) => Object.keys(S.mons).filter(x => x !== except && S.mons[x].item === k).length;
function itemFor(f) { if (ITEM_FLOOR[f]) return ITEM_FLOOR[f]; if (f % 20 || f < 140) return null; return ['hane', 'genki', 'hachi', 'koura'].sort((a, b) => itemHave(a) - itemHave(b))[0]; }

// ---------------- 道場の 画面 ----------------
let DJ = null;
function dojoTop() {
  window.scrollTo(0, 0); BT = null; clearInterval(DJ && DJ.iv); DJ = null;
  const d = dojoS(), f = d.best + 1, qn = d.q || 0, nxt = d.next || 50;
  const own = ITEM_KEYS.filter(k => itemHave(k));
  $('#app').innerHTML = `<div class="scr paper">${head('計算道場')}
    <div class="card dj1"><div class="djf"><small>いま</small><b>${f}</b><small>かい</small></div><div><b class="djb">${dBand(f)}</b><div class="sub">1かい ${DOJO_N}問・ミスは 1回まで・せいげん時間 ${DOJO_N * dSec(f)}びょう</div></div></div>
    <div class="card djn">${giftIco(52)}<div style="flex:1"><b>あと ${nxt - qn}問 正解で どうぐが 1こ！</b><div class="sub">なにが 出るかは おたのしみ。苦手道場の 正解も 数えるよ。</div><div class="bar" style="margin-top:6px"><i style="width:${Math.max(4, (50 - (nxt - qn)) / 50 * 100)}%;background:#FFB800"></i></div></div></div>
    ${f % 20 === 0 ? `<div class="card shc">${monSvg(shihanKey(f), 2, { size: 64 })}<div><b>${f}かいは 師範との たいけつ！</b><div class="sub">師範 ${monName(shihanKey(f), 2)}が まっている。</div></div></div>` : ''}
    ${zoroDay() ? `<button class="card zoroc" onclick="zoroGo()"><span class="zbadge">${new Date().getDate()}</span><span style="flex:1;text-align:left"><b>きょうは ぞろ目の日！</b><small>答えが ぜんぶ ぞろ目に なる 5問。クリアで ぞろ目バッジ</small></span></button>` : ''}
    ${d.maboOpen ? `<button class="card doorc" onclick="maboTop()"><span style="font-size:40px">🚪</span><span style="flex:1;text-align:left"><b>ひみつの とびら</b><small>まぼろしの間　${Math.min(MABO_N, d.mabo || 0)} / ${MABO_N}</small></span></button>` : ''}
    <div class="card"><b>道場の きまり</b><div class="sub">計算機は つかわない！ あたまか 紙で 計算しよう。<br>はやく 正確に とくと ★が ふえる。クリアすると リーダーに けいけんち。<br>50問 正解するごとに カズモンに もたせる「どうぐ」が もらえる。20かいごとに 師範が いるよ。</div></div>
    ${own.length ? `<div class="card"><b>もっている どうぐ</b>${own.map(k => `<div class="djit">${itemIco(k, 36)}<span style="flex:1"><b>${ITEMS[k].name} ×${itemHave(k)}</b><small>${ITEMS[k].d}</small></span>${forgeBtn(k)}</div>`).join('')}<div class="sub">同じ どうぐが 2こ あると「きょうか」で ＋2、＋3 に できる。</div><div class="sub">「なかま」で カズモンを えらんで もたせよう（1体に 1こ）。</div></div>` : ''}
    ${nextBtn('dojoGo()', `${f}かいに いどむ！`)}<button class="btn wh" style="width:100%;margin-top:10px" onclick="nigateTop()">苦手道場へ（きょう ${ngDue().length}こ）</button></div>`;
}
function dojoGo() {
  const f = dojoS().best + 1; DJ = { f, i: 0, miss: 0, res: [], gotI: [], t0: Date.now(), lim: DOJO_N * dSec(f) * 1000 };
  BT = { wait: false, answer: dojoAns }; dojoNext(); clearInterval(DJ.iv);
  DJ.iv = setInterval(() => { if (!DJ) return; const left = DJ.lim - (Date.now() - DJ.t0), el = $('#djt'); if (el) { el.textContent = Math.max(0, Math.ceil(left / 1000)); $('#djbar').style.width = Math.max(0, left / DJ.lim * 100) + '%'; } if (left <= 0) dojoEnd(false, 'time'); }, 200);
}
function dojoNext() { BT.q = DJ.mabo ? anzanQ(DJ.mabo) : DJ.zoro ? zoroQ() : dojoQ(DJ.f); BT.wait = false; inReset(BT.q); dojoDraw(); }
function dojoDraw(flash) {
  const left = Math.max(0, DJ.lim - (Date.now() - DJ.t0));
  $('#app').innerHTML = `<div class="bt dojo${IN && IN.mode === 'n' ? ' nomode' : ''}"><div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn wh" onclick="dojoEnd(false,'quit')" style="padding:4px 14px;font-size:15px">やめる</button>
      <span class="btitle">${DJ.mabo ? `まぼろしの間　${DJ.mabo}の間` : DJ.zoro ? 'ぞろ目の日 チャレンジ' : `計算道場 ${DJ.f}かい　${dBand(DJ.f)}`}</span><span class="timer" id="djt">${Math.ceil(left / 1000)}</span></div>
    <div class="djtb"><i id="djbar" style="width:${left / DJ.lim * 100}%"></i></div>
    <div class="dots">${Array.from({ length: DOJO_N }, (_, i) => `<i class="${DJ.res[i] === true ? 'o' : DJ.res[i] === false ? 'x' : ''}"></i>`).join('')}</div>
    ${shihanPanel()}<div class="qcard djq">${fr(BT.q.q)}${flash ? `<div class="reveal">こたえ <b>${fr(ansText(BT.q))}</b></div>` : ''}</div>
    <div id="inp">${BT.wait ? '' : inHtml(BT.q)}</div></div>`;
}
function dojoAns(ok, q) {
  if (!DJ) return; rec('A', ok); DJ.res.push(ok); sfx(ok ? 'hit' : 'miss');
  if (!ok) { DJ.miss++; BT.wait = true; dojoDraw(true); if (DJ.miss >= (DJ.mabo ? 1 : 2)) return setTimeout(() => dojoEnd(false, 'miss'), 1300); return setTimeout(() => { if (!DJ) return; DJ.i++; DJ.res.length >= DOJO_N ? dojoEnd(true) : dojoNext(); }, 1300); }
  const gi = dojoGain(); if (gi) DJ.gotI.push(gi);
  DJ.i++; if (DJ.res.length >= DOJO_N) return dojoEnd(true); dojoNext();
}
function dojoEnd(clear, why) {
  if (!DJ) return; if (DJ.mabo) return maboEnd(clear, why); if (DJ.zoro) return zoroEnd(clear, why);
  clearInterval(DJ.iv); const d = dojoS(), f = DJ.f, sec = (Date.now() - DJ.t0) / 1000, lim = DJ.lim / 1000; BT = null;
  if (why === 'quit') { DJ = null; return dojoTop(); }
  let body = '';
  if (clear) {
    const star = 1 + (DJ.miss === 0 ? 1 : 0) + (sec <= lim * .5 ? 1 : 0);
    d.best = Math.max(d.best, f); d.star = d.star || {}; d.star[f] = Math.max(d.star[f] || 0, star);
    d.s3 = star === 3 ? (d.s3 || 0) + 1 : 0; const opened = d.s3 >= 5 && !d.maboOpen; if (opened) d.maboOpen = 1;
    const ld = lead(), xp = 8 + Math.floor(f / 5) * 2, up = giveExp(ld, xp); const got = DJ.gotI.length > 0, boss = f % 20 === 0;
    save(); sfx(got ? 'sp' : 'win');
    body = `<div class="wword">CLEAR!</div><div style="font-size:34px">${'⭐'.repeat(star)}${'☆'.repeat(3 - star)}</div>
      <p class="wmsg">${boss ? `師範 ${monName(shihanKey(f), 2)}に かった！<br>` : ''}${f}かい クリア！　${sec.toFixed(1)}びょう${DJ.miss ? `（ミス ${DJ.miss}）` : '（ノーミス！）'}</p>
      <div class="sub" style="color:#C9D4FF">★2：ノーミス　★3：ノーミス ＋ 時間の 半分いない</div>
      <div class="dark" style="text-align:left;margin:8px 0">${esc(dispName(ld))}に けいけんち +${xp}${up ? `　<b style="color:#FFD84D">レベル ${S.mons[ld].lv}に アップ！</b>` : ''}</div>
      ${DJ.gotI.map(it => `<div class="card djget">${itemIco(it, 70)}<div><b>50問 正解！ どうぐ「${ITEMS[it].name}」を ゲット！</b><div class="sub">${ITEMS[it].d}。「なかま」で もたせよう。</div></div></div>`).join('')}
      ${opened ? '<div class="myst">…どこかで ふしぎな とびらが ひらく 音が した…</div>' : ''}${nextBtn('dojoGo()', `${f + 1}かいへ すすむ ▶`)}<button class="link" onclick="dojoTop()">きょうは ここまで</button>`;
  } else {
    d.s3 = 0; save(); sfx('lose');
    body = `<div class="lword">${why === 'time' ? 'TIME UP' : 'ざんねん…'}</div><p class="wmsg">${why === 'time' ? 'じかん ぎれ… もう すこし はやく とこう！' : 'ミスが 2回に なった… 1問ずつ ていねいに！'}</p>
      <div class="sub" style="color:#C9D4FF">「${dBand(f)}」の かい。むずかしい ときは 紙に 書いて 計算しよう。</div>${DJ.gotI.map(it => `<div class="card djget">${itemIco(it, 60)}<div><b>50問 正解！ どうぐ「${ITEMS[it].name}」を ゲット！</b></div></div>`).join('')}
      ${nextBtn('dojoGo()', 'もう一度 いどむ')}<button class="link" onclick="dojoTop()">道場に もどる</button>`;
  }
  DJ = null; window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr winbg" style="text-align:center">${body}</div>`;
}

// ---------------- もちもの（なかまの 画面から）----------------
function itemCard(k) {
  const m = S.mons[k], it = m.item, own = ITEM_KEYS.filter(x => itemHave(x));
  return `<div class="ptitle">もちもの　<small>1体に 1こ</small></div><div class="card djeq">${it ? `${itemIco(it, 44)}<span style="flex:1"><b>${ITEMS[it].name}</b><small>${ITEMS[it].d}</small></span><button class="btn wh" onclick="itemPick('${k}')">かえる</button>`
    : own.length ? `<span style="flex:1" class="sub">なにも もっていない</span><button class="btn y" onclick="itemPick('${k}')">もたせる</button>` : `<span class="sub">問題に 50問 正解するごとに どうぐが もらえるよ</span>`}</div>`;
}
function itemPick(k) {
  const own = ITEM_KEYS.filter(x => itemHave(x)), cur = S.mons[k].item;
  $('#app').innerHTML = `<div class="scr paper">${head('どうぐを もたせる', `monDetail('${k}')`)}<div class="card" style="text-align:center">${mDraw(k, 110)}<b style="display:block">${esc(dispName(k))}</b></div>
    ${own.map(x => { const free = itemHave(x) - itemUsed(x, k); return `<button class="card djit" style="width:100%;text-align:left;${free <= 0 ? 'opacity:.45' : ''}" ${free > 0 ? `onclick="itemSet('${k}','${x}')"` : ''}>${itemIco(x, 40)}<span><b>${ITEMS[x].name}${cur === x ? '（いま もっている）' : ''}</b><small>${ITEMS[x].d}　のこり ${Math.max(0, free)} / ${itemHave(x)}</small></span></button>`; }).join('')}
    ${cur ? `<button class="btn wh" style="width:100%" onclick="itemSet('${k}','')">はずす</button>` : ''}</div>`;
}
function itemSet(k, x) { if (x && itemHave(x) - itemUsed(x, k) <= 0) return; S.mons[k].item = x || undefined; save(); toast(x ? `${ITEMS[x].name}を もたせた！` : 'どうぐを はずした'); monDetail(k); }
