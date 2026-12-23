// ===== カズモン 第42版：主人公・いれかえ・きょうの ミッション・さいのう（別の子）・いしょう ガチャ =====
//  board.js の あと、kind.js の 前に 読む（kind.js の「夜は ねる」が いちばん 外がわ）。
const pop = (html, cls = '') => { const d = document.createElement('div'); d.className = 'kzmodal ' + cls; d.innerHTML = `<div class="kzbox">${html}</div>`; document.body.appendChild(d); return d; };
const popEnd = () => document.querySelectorAll('.kzmodal.plus').forEach(d => d.remove());

// ---------- 主人公 ----------
const AV0 = [{ hair: 3, hc: 0, skin: 0, coat: 0 }, { hair: 1, hc: 1, skin: 0, coat: 1 }, { hair: 2, hc: 4, skin: 1, coat: 2 }, { hair: 0, hc: 3, skin: 2, coat: 3 }];
let AVE = null;   // えらんで いる とちゅう
function avScreen(k, v) {
  const first = !S.av; if (k == null) { AVE = Object.assign({ cos: '' }, S.av || AV0[0]); window.scrollTo(0, 0); } else AVE[k] = v;
  const y = window.scrollY, sw = (key, list) => list.map((c, i) => `<button class="avc${AVE[key] === i ? ' on' : ''}" style="background:${c}" aria-label="${i + 1}ばんの 色" onclick="avScreen('${key}',${i})"></button>`).join('');
  const own = Object.keys(TR.COS).filter(x => (S.cos || []).includes(x));
  $('#app').innerHTML = `<div class="scr paper">${first ? '<h1 class="t" style="text-align:center;margin:6px 0 10px;color:#22306A">きみの すがたを えらぼう</h1>' : head('主人公の きせかえ')}
    <div class="card" style="text-align:center;padding-top:22px">${trainerSvg(AVE, { size: 170 })}</div>
    <div class="card"><b>かみがた</b><div class="avh">${[0, 1, 2, 3].map(i => `<button class="${AVE.hair === i ? 'on' : ''}" onclick="avScreen('hair',${i})">${trainerSvg(Object.assign({}, AVE, { hair: i, cos: '' }), { size: 62 })}</button>`).join('')}</div>
      <div class="avr"><b>かみの 色</b>${sw('hc', TR.HC)}</div><div class="avr"><b>はだの 色</b>${sw('skin', TR.SKIN)}</div><div class="avr"><b>ふくの 色</b>${sw('coat', TR.COAT)}</div></div>
    ${first ? '' : `<div class="card"><b>いしょう ${own.length} / ${Object.keys(TR.COS).length}</b><div class="avk"><button class="${AVE.cos ? '' : 'on'}" onclick="avScreen('cos','')">${trainerSvg(Object.assign({}, AVE, { cos: '' }), { size: 80 })}<small>いつもの ふく</small></button>${own.map(x => `<button class="${AVE.cos === x ? 'on' : ''}" onclick="avScreen('cos','${x}')">${trainerSvg(Object.assign({}, AVE, { cos: x }), { size: 80 })}<small>${TR.COS[x].name}</small></button>`).join('')}</div><button class="btn wh" style="width:100%;margin-top:8px" onclick="gachaScreen()">いしょう ガチャへ ▶</button></div>`}
    <button class="btn y" style="width:100%;height:66px;font-size:24px" onclick="avSave()">これに きめた！</button></div>`;
  window.scrollTo(0, k == null ? 0 : y);
}
function avSave() { S.av = Object.assign({}, AVE); save(); sfx('sp'); home(); }
{ const _home = home; home = function () {
  if (S && S.party && S.party.length && !S.av) { BT = null; return avScreen(); }
  const r = _home.apply(this, arguments), st = $('.homescr .hstage'); if (!st) return r;   // ムゲンの できごとなど ほかの 画面に なった とき
  msDay(); st.insertAdjacentHTML('beforeend', `<button class="hav" aria-label="主人公の きせかえ" onclick="event.stopPropagation();avScreen()">${trainerSvg(S.av, { size: 104 })}</button>`); st.classList.add('hasav');
  const p = $('.hpair'); if (p) p.insertAdjacentHTML('beforebegin', msCard());
  return r; }; }
{ const _ks = kiseScreen; kiseScreen = function () { _ks.apply(this, arguments); const t = $('#app .top'); if (t && S.av) t.insertAdjacentHTML('afterend', `<button class="card avgo" onclick="avScreen()">${trainerSvg(S.av, { size: 58 })}<b>主人公の きせかえ ▶</b></button>`); }; }

// よびだし：うしろすがたの 主人公が カードを かかげて カズモンを よぶ（タッチで とばせる）
function trainerCall(key, st, wear, nm, cb, back) {
  if (!S.av) return cb(); const d = document.createElement('div'); d.className = 'trc';
  d.innerHTML = `<div class="trt">${trainerSvg(S.av, { view: 'b', pose: 'throw', size: 250 })}</div><div class="trm"><i></i>${monSvg(key, st, { size: 170, wear, style: 'transform:scaleX(-1)' })}</div><div class="mb">${back ? `もどれ、${esc(back)}！<br>` : ''}いけっ！ <b>${esc(nm)}</b>！</div>`;
  let done = false; const go = () => { if (done) return; done = true; d.remove(); cb(); }; d.onclick = go; document.body.appendChild(d); sfx('go'); setTimeout(() => { if (!done) sfx('sp'); }, 420); setTimeout(go, back ? 1300 : 1500);
}
{ const _vi = vsIntro; vsIntro = function (o, cb) { _vi(o, () => { if (!BT) return cb(); const m = S.mons[o.meK]; trainerCall(o.meK, o.meS, m && m.wear, o.meN, cb); }); }; }
// バトルの 画面にも 小さく 立って いる（オート・ダブルの ときは 出さない）
{ const _db = drawBattle; drawBattle = function () { const r = _db.apply(this, arguments);
  if (S && S.av && !(typeof AB !== 'undefined' && AB) && !$('.fld .me2')) { const f = $('.fld'); if (f) { f.classList.add('hastr'); f.insertAdjacentHTML('beforeend', `<div class="btr">${trainerSvg(S.av, { view: 'b', size: 58 })}</div>`); } }
  return r; }; }

// ---------- バトルの とちゅうで いれかえ ----------
function swapBtn() {
  if (!BT || !BT.swapList || !BT.swapTo || BT.swapN === 0 || BT.wait) return ''; if (!BT.swapList().length) return '';
  return `<button class="wbb swb" onclick="swapOpen()">🔄 いれかえ${BT.swapN != null ? `（あと${BT.swapN}）` : ''}</button>`;
}
function swapOpen() {
  if (!BT || BT.wait || !BT.swapList || $('.kzmodal')) return; const et = BT.view().type, L = BT.swapList();
  const d = pop(`<b style="font-size:20px">だれと いれかえる？</b><p class="sub" style="margin:2px 0 8px">${BT.swapN != null ? `あと ${BT.swapN}回。ライフは そのまま ひきつぐ。コンボは 0に なる。` : 'HPは それぞれ べつ。'}問題は おなじ まま。</p>
    ${L.map((m, i) => `<button class="swp" data-i="${i}">${monSvg(m.key, m.st, { size: 60, wear: m.wear })}<span><b>${esc(m.name)}</b> Lv${m.lv}<small>${typeTag(MON[m.key].type)} ${m.hp != null ? `HP ${m.hp} / ${m.max}` : m.tk}</small></span><em class="${typeMul(MON[m.key].type, et) > 1 ? 'g' : ''}">${typeMul(MON[m.key].type, et) > 1 ? 'こうかは<br>ばつぐん！' : typeMul(et, MON[m.key].type) > 1 ? 'あいてが<br>ゆうり' : ''}</em></button>`).join('')}
    <button class="btn wh" style="width:100%">やめる</button>`, 'plus');
  d.querySelector('.btn').onclick = () => d.remove();
  d.querySelectorAll('.swp').forEach(b => b.onclick = () => { const m = L[+b.dataset.i], q = BT && BT.q, old = BT.view().me.name; d.remove(); if (!BT || BT.wait || !BT.swapTo(m.id)) return; msAdd('swap'); save();
    trainerCall(m.key, m.st, m.wear, m.name, () => { if (BT && BT.q === q && !BT.finishing) drawBattle(); }, old); });
}
{ const _tg = towerGo; towerGo = function () { const r = _tg.apply(this, arguments); if (!BT || !TW) return r;
  BT.swapList = () => TW.team.map((t, i) => ({ id: i, key: t.key, st: t.st, lv: t.lv, wear: S.mons[t.key].wear, name: dispName(t.key), hp: t.hp, max: t.max })).filter(m => m.id !== TW.a && m.hp > 0);
  BT.swapTo = i => { if (!TW || !TW.team[i] || TW.team[i].hp <= 0) return false; TW.a = i; BT.msg = `いけっ！ <b>${esc(dispName(TW.team[i].key))}</b>！`; return true; }; redrawIn(); return r; }; }
{ const _vs = vsStart; vsStart = function () { const r = _vs.apply(this, arguments); if (!BT || !VS) return r; const T = () => VS.mode === 'local' && VS.turn === 'B' ? VS.B.T : VS.A.T;
  BT.swapList = () => { const c = alive(T()); return T().filter(m => m !== c && m.hp > 0).map(m => ({ id: T().indexOf(m), key: m.key, st: m.st, lv: m.lv, wear: m.wear, name: monName(m.key, m.st), hp: m.hp, max: m.max })); };
  BT.swapTo = i => { const t = T(), m = t[i]; if (!m || m.hp <= 0) return false; t.splice(i, 1); t.unshift(m); BT.msg = `いけっ！ <b>${monName(m.key, m.st)}</b>！`; return true; }; redrawIn(); return r; }; }

// ---------- さいのう（ひとりひとり ちがう 力）と、おなじ しゅるいの 別の子 ----------
const BOX_MAX = 5;
const boxOf = k => (S.box = S.box || {})[k] || (S.box[k] = []);
const ivStar = iv => { const t = iv.reduce((a, x) => a + x, 0); return t >= 48 ? 4 : t >= 36 ? 3 : t >= 24 ? 2 : 1; };
const starTx = iv => `<b class="ivs">${'★'.repeat(ivStar(iv))}<i>${'★'.repeat(4 - ivStar(iv))}</i></b>`;
const ivBars = iv => `<div class="ivb">${iv.map((v, i) => `<span>${STAT_IC[i]} ${STAT_NM[i]}</span><div class="bar"><i style="width:${v / 15 * 100}%;background:${STAT_COL[i]}"></i></div><b>${v}</b>`).join('')}</div>`;
let CATCH = null;
// 同じ しゅるいを また たおした：レベル1の 別の子に 会える
function catchNew(k, iro) {
  CATCH = { k, m: { st: isSolo(k) ? 2 : 0, lv: 1, exp: 0, atk: 0, nk: 0, wear: iro ? { c: 'shiny' } : {}, got: today(), iv: rndIv(0), x: 1 } };
  return `<div class="ctc" id="ctc">${catchBody()}</div>`;
}
function catchBody() { const { k, m } = CATCH, full = boxOf(k).length >= BOX_MAX, now = S.mons[k];
  return `<div class="ctr">${monSvg(k, m.st, { size: 96, wear: m.wear })}<div><b>レベル1の ${monName(k, m.st)}に 会えた！</b><br>さいのう ${starTx(m.iv)}<br><small>いまの 子は ${starTx(now.iv)} Lv${now.lv}</small></div></div>${ivBars(m.iv)}
    ${full ? `<p class="sub">${monName(k, 0)}の なかまは もう ${BOX_MAX + 1}体。「なかま」で だれかと おわかれすると つれて いける。</p><button class="btn wh" onclick="catchEnd(false)">にがす</button>` : `<div class="row" style="gap:8px"><button class="btn y" style="flex:1" onclick="catchEnd(true)">なかまに する</button><button class="btn wh" onclick="catchEnd(false)">にがす</button></div>`}`; }
function catchEnd(ok) { if (!CATCH) return; const { k, m } = CATCH; CATCH = null; if (ok) { boxOf(k).push(m); save(); sfx('sp'); } const c = $('#ctc'); if (c) c.innerHTML = ok ? `<b>なかまに なった！</b><p class="sub" style="margin:4px 0 0">「なかま」の ${monName(k, stTop(k))}の 画面で いれかえると、チームで そだてられるよ。</p>` : '<b>げんきでね！</b>'; }
function boxUse(k, i) {
  if (S.trip && S.trip.k === k) return toast('いまは おでかけ中だよ'); const b = boxOf(k), n = b[i], o = S.mons[k]; if (!n) return;
  S.top = S.top || {}; S.top[k] = Math.max(S.top[k] || 0, o.st, n.st); if (!o.x && k === S.starter && !o.nm && S.nick) o.nm = S.nick; delete o.item;
  if (n.fd != null) n.fdT = n.funT = Date.now(); n.zeroT = 0; b[i] = o; S.mons[k] = n; save(); sfx('go'); monDetail(k); toast(`Lv${n.lv}の 子に いれかえた！`);
}
function boxBye(k, i) { const n = boxOf(k)[i]; if (!n) return; if (!confirm(`Lv${n.lv}の ${n.nm || monName(k, n.st)}と おわかれする？（もどせません）`)) return; S.top = S.top || {}; S.top[k] = Math.max(S.top[k] || 0, n.st); boxOf(k).splice(i, 1); save(); monDetail(k); }
{ const _md = monDetail; monDetail = function (k) { _md.apply(this, arguments); const m = S.mons[k], c = $('.pcard.big'); if (!m || !c) return; const b = boxOf(k);
  c.insertAdjacentHTML('afterend', `<div class="ptitle">さいのう ${starTx(m.iv)}</div>${ivBars(m.iv)}<div class="sub" style="margin:2px 0 8px">生まれつきの 力。おなじ カズモンでも ひとりひとり ちがう。塔・たいせん・大会の つよさに きく。</div>
    ${b.length ? `<div class="ptitle">ほかの ${monName(k, 0)}　<small>${b.length} / ${BOX_MAX}</small></div>${b.map((x, i) => `<div class="bxr">${monSvg(k, x.st, { size: 60, wear: x.wear })}<span><b>${esc(x.nm || monName(k, x.st))}</b> Lv${x.lv}<br>さいのう ${starTx(x.iv)}</span><button class="btn y" onclick="boxUse('${k}',${i})">いれかえる</button><button class="btn wh" onclick="boxBye('${k}',${i})">おわかれ</button></div>`).join('')}` : ''}`); }; }
{ const _ps = partyScreen; partyScreen = function () { _ps.apply(this, arguments); document.querySelectorAll('.pgrid .pcard').forEach(el => { const k = keyOf(el); if (k && (S.box || {})[k] && S.box[k].length) el.insertAdjacentHTML('beforeend', `<span class="bxn">${S.box[k].length + 1}体</span>`); }); }; }

// ---------- きょうの ミッション（3つ ぜんぶで デイリーボーナス）----------
const MS = {
  q: ['問題に 10問 正解する', 10], q15: ['問題に 15問 正解する', 15],
  win: ['バトルで 1回 かつ', 1], kusa: ['くさむらで 1回 かつ', 1, () => kusaPool().length], boss: ['ボスか ジムに 1回 かつ', 1, () => kusaPool().length],
  sp: ['ひっさつわざを 2回 出す', 2], combo: ['5問 つづけて 正解する', 5], dojo: ['計算道場で 1かい クリアする', 1], tower: ['夢幻の塔を 3かい のぼる', 3],
  nig: ['苦手道場で 1問 正解する', 1, () => ngDue().length], swap: ['バトル中に いれかえを 1回 する', 1, () => S.party.length > 1], care: ['カズモンの おせわを 1回 する', 1], board: ['ホワイトボードに かいて 考える', 1],
};
function msDay() {
  if (S.ms && S.ms.d === today()) return; const o = S.ms, can = a => a.filter(x => !MS[x][2] || MS[x][2]());
  if (o && !o.got && msDone(o)) { msPay(); setTimeout(() => toast('きのうの デイリーボーナスを うけとったよ！', 3500), 600); }   // うけとり わすれは 自動で
  S.ms = { d: today(), l: [PK(['q', 'q15']), PK(can(['win', 'kusa', 'boss', 'sp', 'combo'])), PK(can(['dojo', 'tower', 'nig', 'swap', 'care', 'board', 'story', 'talk']))].map(id => [id, 0]), got: 0 }; save();
}
const msDone = o => o.l.every(([id, n]) => n >= MS[id][1]), msN = () => S.ms.l.filter(([id, n]) => n >= MS[id][1]).length;
function msAdd(id, n = 1, set) {
  if (!S || !S.party || !S.party.length) return; msDay(); if (S.ms.got) return;
  S.ms.l.forEach(x => { if (x[0] !== id && !(id === 'q' && x[0] === 'q15')) return; const g = MS[x[0]][1], b = x[1]; x[1] = Math.min(g, set ? Math.max(b, n) : b + n);
    if (b < g && x[1] >= g) setTimeout(() => toast(msDone(S.ms) ? '🎁 ミッション 3つ クリア！ ホームで ボーナスを うけとろう' : `✅ ミッション クリア！「${MS[x[0]][0]}」`, 3000), 500); });
}
function msWin(c) { msAdd('win'); if (c.kind === 'kusa') msAdd('kusa'); if (c.boss && c.kind !== 'chal') msAdd('boss'); }
{ const _rec = rec; rec = function (dom, ok) { _rec(dom, ok); if (ok) msAdd('q'); }; }
{ const _cr = comboRec; comboRec = function (ok) { _cr(ok); if (ok) msAdd('combo', COMBO, true); }; }
{ const _ci = cutIn; cutIn = function (k, s, n, w, foe) { _ci.apply(this, arguments); if (!foe) msAdd('sp'); }; }
{ const _de = dojoEnd; dojoEnd = function (clear) { const f = DJ && !DJ.mabo && !DJ.zoro && clear; const r = _de.apply(this, arguments); if (f) { msAdd('dojo'); save(); } return r; }; }
{ const _na = ngAns; ngAns = function (ok) { const f = ok && NG && NG.phase === 'q'; const r = _na.apply(this, arguments); if (f) { msAdd('nig'); save(); } return r; }; }
{ const _tn = towerNextFloor; towerNextFloor = function () { msAdd('tower'); return _tn.apply(this, arguments); }; }
['careFeed', 'careDo', 'careBath', 'pet'].forEach(n => { const f = window[n]; if (typeof f !== 'function') return; window[n] = function () { if (S && !(n === 'pet' && S.pet === today())) { msAdd('care'); save(); } return f.apply(this, arguments); }; });
{ const _wu = wbUp; wbUp = function () { const f = WB.cur; _wu.apply(this, arguments); if (f && !WB.cur && WB.ops.length >= 3) msAdd('board'); }; }

const CHEST = (open, w = 150) => `<svg viewBox="0 0 160 130" width="${w}"><g stroke="#2A2340" stroke-width="5" stroke-linejoin="round"><path d="M20 ${open ? 34 : 58} q0-40 60-40 t60 40z" fill="#E8A030"${open ? ' transform="rotate(-10 20 40)"' : ''}/>${open ? '<path d="M28 60 L50 10 L80 30 L110 6 L132 60z" fill="#FFF3A0" stroke="none"/>' : ''}<rect x="20" y="58" width="120" height="58" rx="8" fill="#C97A22"/></g><path d="M44 ${open ? 60 : 24} V116 M116 ${open ? 60 : 24} V116" stroke="#FFD84D" stroke-width="10"/><rect x="66" y="${open ? 58 : 48}" width="28" height="30" rx="6" fill="#FFD84D" stroke="#2A2340" stroke-width="5"/></svg>`;
function msCard() { const n = msN(), g = S.ms.got, r = n === 3 && !g;
  return `<div class="msrow"><button class="mscd${r ? ' go' : ''}" onclick="msScreen()">${CHEST(g, 50)}<span><b>${g ? 'きょうの ミッション クリア！' : r ? 'ボーナスを うけとろう！' : 'きょうの ミッション'}</b><small>${g ? 'また あした あたらしい ミッションが とどくよ' : S.ms.l.map(([id, x]) => `<i class="${x >= MS[id][1] ? 'on' : ''}"></i>`).join('') + ` ${n} / 3`}</small></span></button>
    <button class="mscd gc" onclick="gachaScreen()">${GACHA(38)}<small>ガチャ${S.tix ? `<em>${S.tix}</em>` : ''}</small></button></div>`; }
function msScreen() {
  window.scrollTo(0, 0); msDay(); const n = msN(), g = S.ms.got;
  $('#app').innerHTML = `<div class="scr paper">${head('きょうの ミッション')}<p style="text-align:center;font-weight:800;margin:0 0 10px">3つ ぜんぶ クリアすると デイリーボーナス！</p>
    ${S.ms.l.map(([id, x]) => { const [t, m] = MS[id]; return `<div class="card msl${x >= m ? ' ok' : ''}"><span class="ck">${x >= m ? '✓' : ''}</span><span style="flex:1"><b>${t}</b><div class="bar"><i style="width:${x / m * 100}%;background:#FFB800"></i></div></span><b>${x} / ${m}</b></div>`; }).join('')}
    <div style="text-align:center;margin:14px 0">${CHEST(g)}</div>
    ${g ? '<p style="text-align:center;font-weight:800">きょうの ボーナスは うけとったよ。また あした！</p>' : n === 3 ? nextBtn('msGet()', '🎁 ボーナスを うけとる！') : `<p style="text-align:center;font-weight:800">あと ${3 - n}つで たからばこが ひらく</p>`}
    <div class="card"><b>たからばこの 中み</b><p style="margin:4px 0 0">🪙 カズコイン 30まい<br>${gem('A')} かけら 1こ（いちばん 少ない 色）<br>🎫 ガチャけん 1まい</p></div></div>`;
}
function msPay() { const t = ['A', 'B', 'C', 'D'].sort((a, b) => S.kakera[a] - S.kakera[b])[0]; S.coin = coinS() + 30; S.kakera[t]++; S.tix = (S.tix || 0) + 1; S.msN = (S.msN || 0) + 1; return t; }
function msGet() { if (!S.ms || S.ms.got || !msDone(S.ms)) return; const t = msPay(); S.ms.got = 1; save(); sfx('win');
  const d = pop(`<div class="opn">${CHEST(true, 180)}</div><b style="font-size:24px">デイリーボーナス！</b><p style="font-size:18px;font-weight:800;line-height:1.9;margin:6px 0">🪙 カズコイン +30<br>${gem(t)} ${TYPES[t].kakera} +1<br>🎫 ガチャけん +1</p><p class="sub">これまで ${S.msN}日 クリア</p><button class="btn y" style="width:100%">やったね！</button>`, 'plus'); d.querySelector('.btn').onclick = () => { d.remove(); msScreen(); }; }

// ---------- いしょう ガチャ（正解で もらえる コインだけ・おなじ物は 出ない・1日 3回）----------
const GC_COST = 20, GC_DAY = 3;
const GACHA = w => `<svg viewBox="0 0 200 250" width="${w}"><g stroke="#2A2340" stroke-width="6"><rect x="40" y="120" width="120" height="112" rx="14" fill="#E8503A"/><rect x="30" y="226" width="140" height="16" rx="8" fill="#A93426"/><path d="M36 122 q-6-104 64-106 q70 2 64 106z" fill="#DDF3FF"/></g><g stroke="#2A2340" stroke-width="4">${[[62, 104, '#FFC928'], [92, 108, '#3D8FE0'], [122, 104, '#3DB45C'], [144, 88, '#8A57D6'], [76, 78, '#FF7FB0'], [106, 80, '#F0A020'], [130, 62, '#E8503A'], [90, 54, '#5BC8E8']].map(([x, y, c]) => `<rect x="${x - 13}" y="${y - 15}" width="26" height="30" rx="9" fill="${c}" transform="rotate(${x * 7 % 50 - 25} ${x} ${y})"/>`).join('')}</g><circle cx="100" cy="162" r="24" fill="#fff" stroke="#2A2340" stroke-width="5"/><path class="gch" d="M84 162 h32" stroke="#2A2340" stroke-width="11" stroke-linecap="round"/><rect x="76" y="198" width="48" height="24" rx="6" fill="#2A2340"/></svg>`;
const gcAll = () => [...Object.keys(TR.COS).map(id => ({ t: 'c', id, name: TR.COS[id].name })), ...KISE.filter(x => x.price).map(x => ({ t: 'k', id: x.id, name: x.name, kind: x.kind }))];
const gcRest = () => gcAll().filter(x => !(x.t === 'c' ? S.cos || [] : S.kise).includes(x.id));
const gcLeft = () => { if (!S.gc || S.gc.d !== today()) S.gc = { d: today(), n: 0 }; return GC_DAY - S.gc.n; };
const gcPic = (x, sz) => x.t === 'c' ? trainerSvg(Object.assign({}, S.av || AV0[0], { cos: x.id }), { size: sz * .8 }) : monSvg(lead(), S.mons[lead()].st, { size: sz, wear: { [x.kind]: x.id } });
function gachaScreen() {
  window.scrollTo(0, 0); const rest = gcRest(), all = gcAll(), left = gcLeft(), tk = S.tix || 0, c = coinS();
  $('#app').innerHTML = `<div class="scr paper" style="text-align:center">${head('いしょう ガチャ')}<p style="font-weight:800;margin:0 0 6px">🪙 ${c}まい　🎫 ガチャけん ${tk}まい</p><div id="gcm">${GACHA(180)}</div>
    <div class="card"><b>あつめた いしょう ${all.length - rest.length} / ${all.length}</b><div class="sub">おなじ物は 出ない。ひくたびに かならず 1つ ふえる！</div></div>
    ${!rest.length ? '<p style="font-weight:800">🎉 ぜんぶ あつめた！ すごい！</p>' : left <= 0 ? '<p style="font-weight:800">きょうは おしまい。また あした ひこう！</p>' : `${tk ? `<button class="btn y" style="width:100%;height:62px;font-size:21px;margin-bottom:10px" onclick="gachaGo(1)">🎫 ガチャけんで ひく</button>` : ''}
      <button class="btn ${tk ? 'wh' : 'y'}" style="width:100%;height:58px;font-size:19px${c < GC_COST ? ';opacity:.5' : ''}" onclick="gachaGo(0)">🪙 ${GC_COST}まいで ひく</button><p class="sub" style="margin-top:8px">きょうは あと ${left}回 ひけるよ。コインは 問題に 正解すると もらえる。</p>`}
    <div class="card"><b>いしょう ずかん</b><div class="gcz">${all.map(x => { const has = !rest.some(y => y.t === x.t && y.id === x.id); return `<div class="${has ? '' : 'no'}">${has ? gcPic(x, 74) : '<i>？</i>'}<small>${has ? x.name : '？？？'}</small></div>`; }).join('')}</div></div>
    <button class="btn wh" style="width:100%" onclick="avScreen()">主人公の きせかえへ ▶</button></div>`;
}
let GCB = false;
function gachaGo(tk) {
  if (GCB || gcLeft() <= 0) return; const rest = gcRest(); if (!rest.length) return;
  if (tk) { if (!S.tix) return; S.tix--; } else { if (coinS() < GC_COST) return toast(`カズコインが ${GC_COST - S.coin}まい たりないよ。問題に 正解して あつめよう！`); S.coin -= GC_COST; }
  // 主人公の いしょうと カズモンの かざりを はんぶんずつ
  const a = rest.filter(x => x.t === 'c'), b = rest.filter(x => x.t === 'k'), x = PK(!b.length || (a.length && Math.random() < .5) ? a : b);
  if (x.t === 'c') S.cos = (S.cos || []).concat(x.id); else S.kise.push(x.id); S.gc.n++; save(); GCB = true;   // さきに ほぞん（とちゅうで とじても なくならない）
  const g = $('#gcm'); if (g) g.classList.add('go'); sfx('go');
  setTimeout(() => { GCB = false; sfx('win'); const d = pop(`<div class="opn gcr"><i class="evray"></i><div>${gcPic(x, 190)}</div></div><b style="font-size:24px">「${x.name}」を ゲット！</b><p class="sub">${x.t === 'c' ? '主人公の いしょう' : 'カズモンの かざり'}</p><button class="btn y" style="width:100%;margin-bottom:8px">${x.t === 'c' ? 'さっそく きる！' : `${esc(leadName())}に つける！`}</button><button class="btn wh" style="width:100%">あとで</button>`, 'plus');
    const [p, q] = d.querySelectorAll('.btn'); p.onclick = () => { d.remove(); if (x.t === 'c') S.av = Object.assign({}, S.av || AV0[0], { cos: x.id }); else { const m = S.mons[lead()]; m.wear = Object.assign({}, m.wear, { [x.kind]: x.id }); } save(); x.t === 'c' ? avScreen() : kiseScreen(lead()); }; q.onclick = () => { d.remove(); if ($('#gcm')) gachaScreen(); }; }, 1300);
}
