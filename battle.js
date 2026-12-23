// ===== カズモン：バトル（問題を とくと こうげき）。単元・タワー・たいせん で つかう =====
let BT = null;
const KIND = { easy: 'やせい', norm: 'ボス', chal: 'ちょうせんしゃ' };
const WAZA = { tenten: 'くらいどり タックル', kake: 'かけざん ホーン', placchi: 'つうぶん パンチ', moji: 'エックス スパーク', koron: 'かくど ローリング', kame: 'そうじ シールド',
  tile: 'タイル スタンプ', enban: 'えんしゅう ビーム', toke: 'とけい ベル', hayate: 'はやさ ダッシュ', shark: 'パーセント バイト', graphy: 'グラフ ウェーブ' };
// ライフ：あいて / じぶん（＋ おまけ）。ボスの おまけは +2 まで、ちょうせんは おまけなし
const WTYPE = { guard: ['🛡️', 'バリア', 'あいての つぎの こうげきを 1回 ふせぐ'], double: ['💥', '2ダメージ', 'あいてに 2 ダメージ（はやく たおせる）'], nemuri: ['💤', 'ねむり', 'あいてを ねむらせて こうげきを 2回 とめる'], yakedo: ['🔥', 'やけど', 'あいてが まいターン やけどで 1 ダメージ'] };
const wazaOf = k => (S.mons[k] && S.mons[k].waza) || 'guard';
const LIFE = { easy: [6, 9], norm: [8, 10], chal: [7, 10] };
const BONUS_CAP = { easy: 99, norm: 2, chal: 0 };

// ---------- 効果音（ファイルなし。ブラウザで 音を 作る）----------
let AC = null;
function sfx(t) {
  if (S && S.snd === false) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const N = { tap: [[620, 'sine', 0, .05]], hit: [[660, 'square', 0, .07], [990, 'square', .06, .09]], dmg: [[180, 'sawtooth', 0, .16], [110, 'sawtooth', .1, .18]], miss: [[300, 'triangle', 0, .12], [220, 'triangle', .1, .16]],
      sp: [[523, 'square', 0, .08], [659, 'square', .08, .08], [784, 'square', .16, .08], [1046, 'square', .24, .22]], win: [[523, 'square', 0, .12], [659, 'square', .12, .12], [784, 'square', .24, .12], [1046, 'square', .36, .4]],
      lose: [[392, 'triangle', 0, .2], [330, 'triangle', .2, .2], [262, 'triangle', .4, .45]], go: [[440, 'square', 0, .08], [880, 'square', .1, .14]], guard: [[880, 'sine', 0, .1], [1320, 'sine', .08, .2]] }[t] || [];
    for (const [f, w, at, d] of N) { const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + at;
      o.type = w; o.frequency.setValueAtTime(f, t0); g.gain.setValueAtTime(.12, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d); o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d + .02); }
  } catch (e) { }
}

// ---------- 画面（BT.view() が 敵・みかたの 様子を かえす）----------
const pipsHtml = (hp, max) => max <= 16 ? `<div class="pips">${Array.from({ length: max }, (_, i) => `<i class="${i < hp ? (hp / max <= .3 ? 'low' : '') : 'off'}"></i>`).join('')}</div>`
  : `<div class="hp${hp / max <= .3 ? ' low' : ''}" style="margin-top:5px"><i style="width:${Math.max(0, hp / max * 100)}%"></i></div>`;
function drawBattle(anim) {
  const v = BT.view(), q = BT.q, t = TYPES[v.type || 'A'], fx = BT.fx || {};
  const plate = (s, cls) => `<div class="pl ${cls}"><b>${esc(s.name)}</b><span class="lv">${s.rank ? `<span class="rk" title="つよさ">${'★'.repeat(s.rank)}</span>` : s.lv != null ? 'Lv ' + s.lv : ''}</span>${s.sub ? `<div class="psub">${s.sub}</div>` : ''}
    ${s.max <= 16 ? `<div class="hpn">HP <b>${Math.max(0, s.hp)}</b> / ${s.max}${s.note ? `<span>${s.note}</span>` : ''}</div>` : ''}
    ${pipsHtml(Math.max(0, s.hp), s.max)}${s.gauge != null ? `<div class="gw"><span>${s.wicon || ''}</span><div class="gauge${s.gauge >= 2 ? ' full' : ''}"><i style="width:${s.gauge / 3 * 100}%"></i></div></div>` : ''}${s.guard ? '<span class="guard">🛡️</span>' : ''}${cls === 'm' && v.team ? `<div class="team">${v.team.map(m => `<div style="${m.down ? 'opacity:.3' : ''}">${monSvg(m.key, m.st, { size: 26 })}</div>`).join('')}</div>` : ''}</div>`;
  const enA = anim === 'o' ? 'hit' : anim === 'x' ? 'atkE' : '', meA = anim === 'o' || anim === 'o2' || anim === 'miss' ? 'atk' : anim === 'x' ? 'hit' : '', en2A = anim === 'o2' ? 'hit' : anim === 'x' ? 'atkE' : '';
  $('#app').innerHTML = `<div class="bt" style="background:${t.bg}">
    <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn wh" onclick="quitBattle()" style="padding:4px 14px;font-size:15px">にげる</button>
      <span class="btitle">${v.title}</span>${BT.limit ? `<span class="timer" id="tm">${fmtT(BT.limit - (Date.now() - BT.t0))}</span>` : '<span style="width:60px"></span>'}</div>
    <div class="fld"><div class="gE"></div><div class="gM"></div>
      ${plate(v.en, 'e')}<div class="en ${enA}">${monSvg(v.en.key, v.en.st, { wear: v.en.wear, size: '100%', style: 'width:100%;height:100%', cls: v.en.boss ? 'bob' : '' })}</div>
      ${v.en2 ? `<div class="en2 ${en2A}">${monSvg(v.en2.key, v.en2.st, { size: '100%', style: 'width:100%;height:100%' })}</div><div class="pl e2"><b>${esc(v.en2.name)}</b>${v.en2.sub ? `<div class="psub">${v.en2.sub}</div>` : ''}${pipsHtml(Math.max(0, v.en2.hp), v.en2.max)}</div>${fx.en2 ? `<div class="pop pe2">${fx.en2}</div>` : ''}` : ''}
      ${v.me2 ? `<div class="me2 ${meA}">${monSvg(v.me2.key, v.me2.st, { wear: v.me2.wear, size: '100%', style: 'width:100%;height:100%;transform:scaleX(-1)' })}</div>` : ''}
      <div class="me ${meA}">${monSvg(v.me.key, v.me.st, { wear: v.me.wear, size: '100%', style: 'width:100%;height:100%;transform:scaleX(-1)' })}</div>${plate(v.me, 'm')}
      ${fx.en ? `<div class="pop pe${fx.big ? ' big' : ''}">${fx.en}</div>` : ''}${fx.me ? `<div class="pop pm${fx.big ? ' big' : ''}">${fx.me}</div>` : ''}${fx.stamp ? `<div class="stamp">${fx.stamp}</div>` : ''}${fx.combo ? `<div class="combo">${fx.combo}</div>` : ''}
      <div class="mb" id="msg">${BT.msg || ''}</div></div>
    ${v.dots ? `<div class="dots">${v.dots.map(d => `<i class="${d}"></i>`).join('')}</div>` : ''}
    ${q ? `<div class="qcard${q.hard ? ' hard' : ''}">${v.qhead ? `<div class="unit">${v.qhead}</div>` : ''}${fr(q.q)}
      ${BT.reveal === 'ok' ? `<div class="reveal ok">○ せいかい！ <b>${fr(ansText(q))}</b>${q.trick ? `<div class="rh">${fr(q.h)}</div>` : ''}</div>` : BT.reveal ? `<div class="reveal">こたえ <b>${fr(ansText(q))}</b>${q.h ? `<div class="rh">💡 ${fr(q.h)}</div>` : ''}</div>` : BT.hintBtn ? hintHtml(q, v.me.key) : ''}${!BT.reveal && typeof toolBtn === 'function' ? toolBtn(q) : ''}</div>` : ''}
    <div id="inp">${q && !BT.wait ? inHtml(q) : BT.btn || ''}</div></div>`;
  BT.fx = null;
}
const fmtT = ms => { ms = Math.max(0, ms); const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function shakeB() { const e = $('.bt'); if (e) { e.classList.remove('shk'); void e.offsetWidth; e.classList.add('shk'); } }
function bigWord(t, col) { const d = document.createElement('div'); d.className = 'res'; d.innerHTML = `<span class="bw" style="color:${col}">${t}</span>`; document.body.appendChild(d); setTimeout(() => d.remove(), 900); }
function boom(ch, col) { const d = document.createElement('div'); d.className = 'res'; d.innerHTML = `<span style="color:${col};-webkit-text-stroke:8px #fff;paint-order:stroke fill">${ch}</span>`; document.body.appendChild(d); setTimeout(() => d.remove(), 750); }
function quitBattle() { if (!confirm('バトルから にげる？（ここまでの けいけんちは もらえるよ）')) return; stopTimer(); if (BT.quit) BT.quit(); else home(); }
function stopTimer() { if (BT && BT.iv) { clearInterval(BT.iv); BT.iv = null; } }

// ひっさつわざの 演出
function cutIn(key, st, name, waza, foe) {
  const d = document.createElement('div'); d.className = 'cutin' + (foe ? ' foe' : '');
  d.innerHTML = `<div class="rays"></div><div class="cm">${monSvg(key, st, { size: 230 })}</div><div class="band">${waza}！</div><div class="cn">${esc(name)}の ひっさつわざ！</div>`;
  document.body.appendChild(d); sfx('sp'); setTimeout(() => d.remove(), 1300);
}
// バトルの はじまり（VS）。タッチで とばせる
function vsIntro(o, cb) {
  const d = document.createElement('div'); d.className = 'vsin';
  d.innerHTML = `<div class="va" style="background:linear-gradient(135deg,${TYPES[o.enT].col},#1E2A4A)"></div><div class="vb" style="background:linear-gradient(135deg,${TYPES[o.meT].col},#1E2A4A)"></div>
    <div class="ve">${monSvg(o.enK, o.enS, { size: 170, wear: o.enW })}<div class="nm">${o.enN}</div></div><div class="vw">VS</div>
    <div class="vm">${monSvg(o.meK, o.meS, { size: 170, style: 'transform:scaleX(-1)' })}<div class="nm">${esc(o.meN)}</div></div>
    <div class="vaff ${o.aff || 'even'}">${typeBadge(o.meT, 38)}<span class="varr">${o.aff === 'adv' ? '▶▶' : o.aff === 'dis' ? '◀◀' : '－'}</span>${typeBadge(o.enT, 38)}<b>${o.aff === 'adv' ? 'こうかは ばつぐん！ ライフ+2' : o.aff === 'dis' ? 'あいてが ゆうり… まちがえると 2ダメージ！' : 'ごかくの しょうぶ'}</b></div>
    ${o.toku ? `<div class="vtk">${tokuChip(o.toku)}</div>` : ''}
    <div class="vc">${o.chips.map(c => `<div>${c}</div>`).join('')}</div><div class="vt">タッチで はじめる</div>`;
  let done = false; const go = () => { if (done) return; done = true; d.remove(); cb(); };
  d.onclick = go; document.body.appendChild(d); sfx('go'); setTimeout(go, 2600);
}

// こたえる
function answer(i) {
  if (!BT || !BT.q || BT.wait) return;
  const q = BT.q, ans = q.t === 'choice' ? q.o[i] : inValue(), r = judgeQ(q, ans);
  if (r === 'n') { toast('こたえを 入れてから「こたえる」を おそう'); return; }
  if (r === 't') { toast('△ 約分 できるよ！ もう一度'); return; }
  if (!BT.ngs && typeof ngRec === 'function') ngRec(q, r === 'o', ans);
  if (typeof comboRec === 'function') comboRec(r === 'o');
  BT.lastAns = ans; BT.answer(r === 'o', q);
}
// つぎへ ボタン
const nextBtn = (f = 'BT.next()', label = 'つぎへ ▶') => `<button class="btn y" style="width:100%;height:70px;font-size:26px" onclick="${f}">${label}</button>`;

// ---------- バトルの しんぞう（単元・くさむら・ジム・さいごの しれん）----------
// 1問ごとに：正解なら こちらが 先に こうげき → あいてが かならず こうげき（たおしたら なし）
const daysSince = d => d ? Math.max(0, Math.floor((Date.now() - Date.parse(d)) / 864e5)) : 7;
const lifeBonus = (me, enT, cap) => { const st = S.mons[me].st, adv = !!enT && typeMul(MON[me].type, enT) > 1; return { adv, raw: 2 * st + (adv ? 2 : 0), bonus: Math.min(2 * st + (adv ? 2 : 0), cap) }; };
// ひっかけわざ：単元の「まちがいやすい ところ」を あいてが いってくる
function trickQ(u, enS) {
  const t = u && TRAP[u.id]; if (!t) return null;
  return { q: `<b>${enS}の ひっかけわざ！</b><br>${t[0]}<div class="tqn">わなの 答えが まじって いる！ 正しいのは どれ？</div>`, t: 'choice', o: shuf([t[1], ...t[2]]), a: t[1],
    h: `✖ ${u.machi[0]}<br>○ ${u.machi[1]}`, u: '', trick: true, _u: u };
}
function battleCore(c) {
  const kind = c.kind; let me = lead(); const m0 = S.mons[me], last = () => BT.ei === c.enemies.length - 1;
  let E = c.enemies[0], key = E.key, est = E.st, enS = monName(key, est);
  const myN = () => dispName(me);
  const rest = () => c.enemies.slice(BT.ei + 1).map((x, i) => i === 0 && BT.B ? BT.B.hp : x.hp);
  const total = () => BT.enHp + rest().reduce((a, x) => a + x, 0);
  const spNeed = 3, meHp0 = c.meHp; let TK, T, TKN, spPlus, gN;
  const setT = () => { TK = TOKU[me] || null; T = TK ? (TK.as || me) : ''; TKN = TK ? TK.name : ''; spPlus = T === 'kake' ? 1 : 0; gN = T === 'tile' ? 2 : 1; }; setT();
  const adv = () => typeMul(MON[me].type, E.type) > 1, dis = () => typeMul(E.type, MON[me].type) > 1;
  const free = k => k !== me && S.mons[k] && !(S.trip && S.trip.k === k), DB = !!c.double, pickP2 = () => DB ? S.party.find(free) || null : null; let P2 = pickP2(); const mkB = e => ({ hp: e.hp, max: e.hp, sl: 0, bn: 0 });
  const EB = () => c.enemies[BT.ei + 1], nmB = () => monName(EB().key, EB().st), stTxt = o => [o.sl ? `💤 ねむり あと${o.sl}` : '', o.bn ? '🔥 やけど' : ''].filter(Boolean).join(' ');
  markSeen(E.key, E.st);
  BT = { kind, uid: c.uid, c, ei: 0, n: 0, ok: 0, exp: 0, enHp: E.hp, enMax: E.hp, meMax: meHp0, meHp: meHp0, combo: T === 'moji' ? 1 : 0, guard: T === 'kame' ? 1 : 0, hardUsed: false, qi: 0, hintBtn: !!c.hint, msg: c.intro, fastN: 0, endured: false, sA: { sl: 0, bn: 0 }, B: DB && c.enemies[1] ? mkB(c.enemies[1]) : null, conf: 0 };
  if (BT.B) markSeen(c.enemies[1].key, c.enemies[1].st);
  BT.view = () => {
    const m = S.mons[me], left = c.enemies.length - BT.ei;
    return { type: E.type, title: c.title, qhead: `${BT.n + (BT.wait ? 0 : 1)}もんめ${c.mixed && BT.q && BT.q._u ? '　' + BT.q._u.name : ''}${c.hint ? '' : '　ヒントなし'}${BT.q && BT.q.hard ? '　🔥 ほんきの 1問' : ''}${BT.q && BT.q.trick ? '　⚠️ ひっかけ' : ''}`,
      en: { key, st: est, wear: E.shiny ? { c: 'shiny' } : undefined, name: E.name, lv: E.lv, rank: E.rank, hp: BT.enHp, max: BT.enMax, boss: !!c.boss, sub: stTxt(BT.sA), note: BT.enHp > 0 ? (left > 1 ? `のこり ${left}体・あと ${total()}回 正解` : `あと ${BT.enHp}回 正解で かち`) : '' },
      en2: BT.B && EB() ? { key: EB().key, st: EB().st, name: nmB(), hp: BT.B.hp, max: BT.B.max, sub: stTxt(BT.B) } : null, me2: P2 ? { key: P2, st: S.mons[P2].st, wear: S.mons[P2].wear } : null,
      me: { key: me, st: m.st, wear: m.wear, name: myN(), lv: m.lv, hp: BT.meHp, max: BT.meMax, gauge: c.spOnce && BT.spUsed ? null : Math.min(spNeed, BT.combo) * 3 / spNeed, guard: !!BT.guard, wicon: WTYPE[wazaOf(me)][0], note: missNote(), sub: BT.conf ? '😵 こんらん' : '' } };
  };
  // とちゅうで いれかえ：ライフは ひきつぐ。1バトル 2回まで
  BT.swapN = 2; BT.pe = { [me]: 0 }; BT.pb = 0;
  BT.swapList = () => S.party.filter(free).map(k => ({ id: k, key: k, st: S.mons[k].st, lv: S.mons[k].lv, wear: S.mons[k].wear, name: dispName(k), tk: (TOKU[k] || {}).name || '' }));
  BT.swapTo = k => {
    if (!BT || BT.wait || BT.finishing || BT.swapN <= 0 || !free(k) || !S.party.includes(k)) return false;
    BT.pe[me] += BT.exp - BT.pb; BT.pb = BT.exp; me = k; setT(); P2 = pickP2(); BT.swapN--; BT.combo = 0; const first = BT.pe[k] == null; if (first) BT.pe[k] = 0;
    if (first && T === 'moji') BT.combo = 1; if (first && T === 'kame') BT.guard = Math.max(1, BT.guard);
    let plus = ''; if (adv() && !BT.swUp && BT.meHp < BT.meMax) { BT.swUp = 1; BT.meHp++; plus = ' <b>タイプ ゆうり！ ライフ +1</b>'; }
    BT.msg = `いけっ！ <b>${myN()}</b>！${plus}`; return true;
  };
  BT.toolOK = !!c.tool;
  BT.next = () => {
    if (BT.whyQ && typeof whyAsk === 'function') { const w = BT.whyQ; BT.whyQ = null; return whyAsk(w, () => BT && BT.next()); }
    BT.toolUsed = false; BT.reveal = false; BT.hintOpen = false; BT.hintN = 0; BT.wait = false; BT.btn = '';
    if (c.hard && last() && BT.enHp === 1 && !BT.hardUsed) { const hq = c.hard(); if (hq) { BT.hardUsed = true; BT.q = Object.assign(hq, { hard: true }); BT.msg = `${enS}が ほんきを だした！ さいごの 1問！`; inReset(BT.q); return drawBattle(); } }
    const tk = c.trickEach ? 'e' + BT.ei : BT.n;
    if (c.trick && trickHere(BT.enHp, BT.enMax, BT.n, tk, BT.tricked || [])) { const tq = c.trick(enS); if (tq) { (BT.tricked = BT.tricked || []).push(tk); BT.q = tq; BT.msg = `${enS}が ひっかけわざを つかってきた！ 見やぶれ！`; inReset(BT.q); return drawBattle(); } }
    BT.q = c.gen(); if (BT.n > 0) BT.msg = `${myN()}は どうする？`;
    inReset(BT.q); drawBattle(); BT.qt0 = Date.now();
  };
  // ひっかけわざを 出すか（ジムは 1体ごとに 2問め。単元の ボスは きまった 問題で、のこりが 多い とき）
  const trickHere = (hp, max, n, tk, done) => !done.includes(tk) && (c.trickEach ? hp === max - 1 : hp > 2 && (c.trickAt || []).includes(n));
  // まちがえて いい 回数（あいては 毎回 こうげき → じぶんの HP − あいての のこり。バリアで +1）
  const missNote = () => { if (c.oneMiss) return 'ミスは 0回'; const k = BT.meHp - total() + (BT.guard || 0) + (c.enemies.length - BT.ei - 1); return k > 0 ? `ミス OK あと ${k}回` : 'もう ミス できない！'; };
  // ここから ぜんぶ 正解しても かてるか（ひっさつわざも ふくめて いちばん うまく いった ばあい）
  const canWin = () => {
    const hs = [BT.enHp, ...rest()], mx = [BT.enMax, ...c.enemies.slice(BT.ei + 1).map((x, i) => i === 0 && BT.B ? BT.B.max : x.hp)], done = [...(BT.tricked || [])]; let h = BT.meHp, cb = BT.combo, g = BT.guard || 0, used = BT.spUsed, first = BT.ok === 0, fin = T === 'hayate' && !BT.finUsed, end = T === 'koron' && !BT.endured;
    let sl = BT.sA.sl, bn = BT.sA.bn, slB = BT.B ? BT.B.sl : 0, bnB = BT.B ? BT.B.bn : 0; const w = wazaOf(me), pd = P2 ? 1 : 0;
    const shift = () => { hs.shift(); mx.shift(); sl = slB; bn = bnB; slB = 0; bnB = 0; };
    for (let i = 0; i < 200; i++) {
      cb++; const sp = cb >= spNeed && !(c.spOnce && used); if (sp && c.spOnce) used = true;
      const qn = BT.n + i, ei = BT.ei + c.enemies.length - BT.ei - hs.length, tk = c.trickEach ? 'e' + ei : qn, tr = c.trick && trickHere(hs[0], mx[0], qn, tk, done) ? 1 : 0; if (tr) done.push(tk);
      let ex = tr + pd; if (T === 'placchi' && first) ex++; first = false; if (fin && hs[0] <= 2) { ex++; fin = false; }
      hs[0] -= ex; if (sp) { cb = 0; hs[0] -= spPlus; if (w === 'double') hs[0] -= 2; else { hs[0] -= 1; if (w === 'nemuri') sl = 2; else if (w === 'yakedo') bn = 1; else g = gN; } } else hs[0] -= 1;
      if (hs[0] <= 0) { shift(); if (!hs.length) return true; continue; }
      if (bn) { hs[0]--; if (hs[0] <= 0) { shift(); if (!hs.length) return true; continue; } }
      if (DB && bnB && hs.length > 1) { hs[1]--; if (hs[1] <= 0) { hs.splice(1, 1); mx.splice(1, 1); slB = 0; bnB = 0; } }
      if (sl) { sl--; continue; }
      if (g) g--; else h--;
      if (h <= 0 && end) { h = 1; end = false; }
      if (h <= 0) return false;
    }
    return true;
  };
  // もう かてない とき：あいての ひっさつわざで HPを いっきに 0 に
  const finisher = (first, lastMsg) => {
    if (!BT || BT.finishing) return; BT.finishing = true; BT.wait = true; BT.btn = ''; stopTimer();
    BT.msg = first; drawBattle();
    setTimeout(() => { if (!BT) return; cutIn(key, est, enS, WAZA[key] || 'ひっさつわざ', true);
      setTimeout(() => { if (!BT) return; const all = BT.meHp; BT.guard = 0; BT.fx = { me: `−${all}` }; BT.msg = `${enS}の <b>${WAZA[key] || 'ひっさつわざ'}</b>！ ${myN()}に ${all} ダメージ！`; sfx('dmg'); drawBattle('x');
        const drain = setInterval(() => { if (!BT) return clearInterval(drain); BT.meHp = Math.max(0, BT.meHp - 1); BT.fx = {}; drawBattle(); if (BT.meHp <= 0) { clearInterval(drain);
          setTimeout(() => { if (!BT) return; BT.msg = `${myN()}は たおれた… ${lastMsg}`; BT.btn = nextBtn('BT.finish()', 'けっかへ ▶'); sfx('lose'); drawBattle(); }, 700); } }, 90);
      }, 1300); }, 900);
  };
  // 2体めが たおれた（ダブルバトル）：つぎの あいてが うしろから 出る
  const killB = () => { c.enemies.splice(BT.ei + 1, 1); BT.B = DB && EB() ? mkB(EB()) : null; if (BT.B) markSeen(EB().key, EB().st); };
  const enemyTurn = (after, miss) => {
    const msg = [], fx = {}; let dmg = 0, big = false, gd = false;
    if (BT.sA.bn && BT.enHp > 0) { BT.enHp = Math.max(0, BT.enHp - 1); msg.push(`${enS}は やけどで 1 ダメージ！`); fx.en = '🔥−1'; }
    let bDead = false; if (BT.B && BT.B.bn && BT.B.hp > 0) { BT.B.hp = Math.max(0, BT.B.hp - 1); msg.push(`${nmB()}は やけどで 1 ダメージ！`); if (BT.B.hp <= 0) bDead = true; }
    const atk = (nm, st, ty) => { if (st.sl) { st.sl--; msg.push(`${nm}は ねむっている…💤`); return; }
      if (BT.guard) { BT.guard--; gd = true; msg.push(`${nm}の はんげき！ …バリアで ふせいだ！${BT.guard ? '（バリア あと 1回）' : ''}`); return; }
      const dd = miss && typeMul(ty, MON[me].type) > 1 ? 2 : 1; BT.meHp = Math.max(0, BT.meHp - dd); dmg += dd; if (dd > 1) big = true;
      msg.push(`${nm}の はんげき！ ${myN()}に ${dd} ダメージ！${dd > 1 ? ' <b>こうかは ばつぐんだ…！</b>' : ''}`); };
    if (BT.enHp > 0) atk(enS, BT.sA, E.type);
    if (BT.B && !bDead && BT.meHp > 0) atk(nmB(), BT.B, EB().type);
    if (BT.meHp <= 0 && T === 'koron' && !BT.endured) { BT.endured = true; BT.meHp = 1; msg.push(`…でも <b>${TKN}</b>で ふんばった！`); }
    BT.cfd = BT.cfd || [];
    if (c.konran && BT.enHp > 0 && BT.meHp > 0 && !BT.conf && !BT.cfd.includes(BT.ei) && Math.random() < .4) { BT.cfd.push(BT.ei); BT.conf = 2; BT.confP = null; msg.push(`${enS}の <b>こんらん こうげき</b>！ 数の ボタンが いれかわった！😵`); }
    BT.msg = msg.join(' '); if (dmg) fx.me = '−' + dmg; fx.big = big; if (gd && !dmg) fx.stamp = 'ガード！'; BT.fx = fx;
    sfx(dmg ? 'dmg' : 'guard'); drawBattle(dmg ? 'x' : ''); if (big) shakeB();
    if (bDead) setTimeout(() => { if (!BT) return; BT.msg = `${nmB()}は たおれた！`; killB(); drawBattle(); }, 900);
    if (BT.enHp <= 0) return setTimeout(() => { if (!BT) return; BT.msg = `${enS}は たおれた！`; drawBattle(); setTimeout(() => BT && (last() ? BT.finish() : nextEnemy()), 1100); }, 1100);
    if (BT.meHp <= 0) return setTimeout(() => BT && BT.finish(), 1000);
    if (!canWin()) return setTimeout(() => finisher(`${enS}「もう にがさないぞ！」`, 'のこりを ぜんぶ 正解しても かてない ところまで きていた。'), 1300);
    if (bDead) return setTimeout(after, 1000);
    after();
  };
  // つぎの あいてを くりだす（ジム・さいごの しれん）
  const nextEnemy = () => {
    BT.ei++; E = c.enemies[BT.ei]; key = E.key; est = E.st; markSeen(key, est); enS = monName(key, est); BT.exp += c.expEnemy || 0;
    if (BT.B) { BT.enHp = BT.B.hp; BT.enMax = BT.B.max; BT.sA = { sl: BT.B.sl, bn: BT.B.bn }; } else { BT.enHp = BT.enMax = E.hp; BT.sA = { sl: 0, bn: 0 }; }
    BT.B = DB && EB() ? mkB(EB()) : null; if (BT.B) markSeen(EB().key, EB().st);
    BT.msg = `${c.leader ? c.leader + 'は ' : ''}<b>${enS}</b>を くりだした！（のこり ${c.enemies.length - BT.ei}体）`; sfx('go'); drawBattle();
    setTimeout(() => BT && BT.next(), 1500);
  };
  BT.answer = (ok, q) => {
    const dom = q._u ? q._u.id[0] : q._d || c.dom; rec(dom, ok); if (c.onAns) c.onAns(q, ok); if (q._u) { const s_ = us(q._u.id); s_.last = today(); s_.a = s_.a || [0, 0]; s_.a[1]++; if (ok) s_.a[0]++; }
    BT.n++; BT.wait = true; if (BT.conf) { BT.conf--; BT.confP = null; }
    if (ok) {
      BT.ok++; BT.combo++; BT.exp += c.expQ; if (c.boss && typeof whyMark === 'function') whyMark(q);
      const sp = BT.combo >= spNeed && !(c.spOnce && BT.spUsed), m = S.mons[me]; if (sp && c.spOnce) BT.spUsed = true;
      const dbl = sp && wazaOf(me) === 'double', isFirst = BT.ok === 1 && T === 'placchi', isFast = T === 'hayate' && !BT.finUsed && BT.enHp <= 2;
      if (isFast) BT.finUsed = true;
      const tk = [isFirst || isFast || (sp && spPlus) ? TKN : ''].filter(Boolean), dmg = 1 + (dbl ? 1 : 0) + (q.trick ? 1 : 0) + (isFirst ? 1 : 0) + (isFast ? 1 : 0) + (sp ? spPlus : 0);
      const hitNow = (tg) => {
        const toB = tg === 1 && BT.B, st = toB ? BT.B : BT.sA, nm = toB ? nmB() : enS, ty = toB ? EB().type : E.type, av = typeMul(MON[me].type, ty) > 1, w = wazaOf(me), d2 = dmg + (P2 ? 1 : 0);
        if (sp) BT.combo = 0; if (sp && w === 'guard') BT.guard = gN; if (sp && w === 'nemuri') st.sl = 2; if (sp && w === 'yakedo') st.bn = 1;
        if (toB) BT.B.hp = Math.max(0, BT.B.hp - d2); else BT.enHp = Math.max(0, BT.enHp - d2);
        BT.msg = `${q.trick ? '<b>見やぶった！</b> ' : ''}${sp ? `${myN()}の <b>${WAZA[me] || 'ひっさつわざ'}</b>！` : `${myN()}の こうげき！`}${P2 ? `${esc(dispName(P2))}も つづく！` : ''} ${nm}に ${d2} ダメージ！${sp && w === 'guard' ? ' さらに バリアを はった！' : sp && w === 'nemuri' ? ` ${nm}は ねむって しまった！💤` : sp && w === 'yakedo' ? ` ${nm}は やけどを おった！🔥` : ''}${tk.length ? `（とくせい「${tk.join('・')}」！）` : ''}${av ? ' <b class="batsu">こうかは ばつぐんだ！</b>' : ''}`;
        BT.fx = { en: toB ? '' : '−' + d2, en2: toB ? '−' + d2 : '', big: av, combo: !sp && BT.combo >= 2 ? `${BT.combo} COMBO!` : '' }; sfx('hit'); drawBattle(toB ? 'o2' : 'o'); if (av) shakeB();
        if (toB && BT.B.hp <= 0) return setTimeout(() => { if (!BT) return; BT.msg = `${nm}は たおれた！`; killB(); drawBattle(); setTimeout(() => BT && enemyTurn(() => setTimeout(() => BT && BT.next(), 1300)), 1100); }, 1100);
        if (BT.enHp <= 0) return setTimeout(() => { if (!BT) return; BT.msg = `${enS}は たおれた！`; drawBattle(); setTimeout(() => BT && (last() ? BT.finish() : nextEnemy()), 1100); }, 1100);
        setTimeout(() => BT && enemyTurn(() => setTimeout(() => BT && BT.next(), 1300)), 1300);
      };
      const go = tg => { if (sp) { cutIn(me, m.st, myN(), WAZA[me] || 'ひっさつわざ'); setTimeout(() => BT && hitNow(tg), 1250); } else hitNow(tg); };
      BT.tgt = tg => { if (!BT || !BT.tgt) return; BT.tgt = null; BT.btn = ''; drawBattle(); go(tg); };
      // ① せいかい！ → ② こちらの こうげき（ひっさつわざ）→ ③ あいての はんげき
      BT.msg = (q.trick ? '<b>せいかい！ ひっかけを 見やぶった！</b>' : '<b>せいかい！</b>') + ` ${esc(myN())}「${pick(persOf(me).ok)}」`; BT.reveal = 'ok'; bigWord(q.trick ? '見やぶった！' : 'せいかい！', '#3DBE4E'); sfx('go'); drawBattle();
      setTimeout(() => { if (!BT) return; if (BT.B && EB()) { BT.msg += '<br>どっちを こうげきする？'; BT.btn = `<div class="tgts"><button class="btn y" onclick="BT.tgt(0)">🎯 ${enS}<small>のこり HP ${BT.enHp}</small></button><button class="btn y" onclick="BT.tgt(1)">🎯 ${nmB()}<small>のこり HP ${BT.B.hp}</small></button></div>`; return drawBattle(); } BT.tgt(0); }, 900);
    } else {
      BT.combo = T === 'enban' ? Math.max(0, BT.combo - 1) : 0; BT.reveal = true; BT.msg = (q.trick ? `<b>ひっかかった…</b> ${myN()}の こうげきは はずれた！` : `<b>ざんねん…</b> ${myN()}の こうげきは はずれた！`) + ` 「${pick(persOf(me).miss)}」`; BT.fx = { en: 'MISS' }; bigWord(q.trick ? 'ひっかかった…' : 'ざんねん…', '#F0643C'); sfx('miss'); drawBattle('miss');
      if (c.oneMiss) { stopTimer(); BT.chalMiss = true; return setTimeout(() => finisher(`${enS}は チャンスを のがさない！`, c.kind === 'legend' ? '伝説は 1回でも まちがえると まけ！' : 'ちょうせんは 1回でも まちがえると まけ！'), 900); }
      if (q.trick && T === 'graphy') return setTimeout(() => { if (!BT) return; BT.msg = `${esc(myN())}の <b>${TKN}</b>！ あいての はんげきを 見きった！`; BT.fx = { stamp: 'よみとり！' }; sfx('guard'); BT.btn = nextBtn(); drawBattle(); }, 1300);
      setTimeout(() => BT && enemyTurn(() => { BT.btn = nextBtn(); drawBattle(); }, true), 1300);
    }
  };
  if (c.limit) { BT.limit = c.limit + (T === 'toke' ? 60000 : 0); BT.t0 = Date.now(); BT.iv = setInterval(() => { if (!BT) return; const el = $('#tm'); const left = BT.limit - (Date.now() - BT.t0); if (el) el.textContent = fmtT(left); if (left <= 0) { stopTimer(); BT.wait = true; BT.timeout = true; BT.finish(); } }, 500); }
  BT.finish = () => {
    if (!BT || BT.done) return; BT.done = true;
    stopTimer(); const m = S.mons[me], out = [];
    const win = BT.enHp <= 0 && last() && !BT.timeout && !BT.chalMiss;
    let exp = BT.exp + (win ? c.winExp : 0), newMon = null, evoNote = '';
    if (win && c.onWin) newMon = c.onWin(out) || null;
    if (win && T === 'shark') exp = Math.round(exp * 1.3);
    if (win && T === 'tenten' && out.some(x => x.includes('かけら'))) { S.kakera[E.type]++; out.push(`${gem(E.type)}<br>${TKN}<br>+1`); }
    // いれかえた ときは、たたかった 子で けいけんちを わける
    const lv0 = m.lv, gems = []; BT.pe[me] += BT.exp - BT.pb; const mem = Object.keys(BT.pe).filter(k => k !== me && S.mons[k]), win1 = win ? Math.floor(c.winExp / (mem.length + 1)) : 0;
    mem.forEach(k => { const sh = Math.min(exp, BT.pe[k] + win1); if (!sh) return; exp -= sh; giveExp(k, sh); gems.push(...capGot); out.push(`✨<br>${esc(dispName(k))}<br>+${sh}`); });
    const up = giveExp(me, exp); capGot = gems.concat(capGot); if (win) addNk(m); if (win && c.boss) m.boss = 1;   // どこかの ボスに かった（しんかの じょうけん）
    if (exp) out.push(`✨<br>${mem.length ? esc(dispName(me)) : 'けいけんち'}<br>+${exp}`);
    if (win) msWin(c); const cat = win && !newMon && c.catchKey && S.mons[c.catchKey] ? catchNew(c.catchKey, c.catchIro) : '';
    capGot.forEach(t => out.push(`${gem(t)}<br>あまった けいけんちが<br>かけらに！`));
    const ev = evoCheck(me); if (ev && ev.ok) evoNote = `<div class="evbox"><p class="evn">おや…？ ${esc(dispName(me))}の ようすが…！</p><button class="btn pk" style="width:100%" onclick="evolve('${me}')">✨ しんか させる！</button></div>`;
    save(); const tout = BT.timeout; BT = null; sfx(win ? 'win' : 'lose'); if (up) setTimeout(() => sfx('sp'), 700);
    const star = win ? (c.stars || 0) : 0;
    $('#app').innerHTML = `<div class="scr winbg" style="text-align:center">
      <div class="${win ? 'wword' : 'lword'}">${win ? 'WIN!' : tout ? 'TIME UP' : 'LOSE…'}</div>${star ? `<div style="font-size:30px">${'⭐'.repeat(star)}</div>` : ''}
      <div style="display:inline-block;position:relative">${up ? '<i class="lvray"></i>' : ''}<div class="wpair">${win && S.av ? trainerSvg(S.av, { size: 120, pose: 'throw' }) : ''}${mDraw(me, 180, { cls: win ? 'bob' : '' })}</div>${up ? `<div class="lvup">LEVEL UP!</div>` : ''}</div>
      <p class="wmsg">${win ? (newMon ? `やったー！ ${monName(newMon, 0)}を つかまえた！` : `${c.winMsg}<br><span class="wq">${esc(myN())}「${persOf(me).win}」</span>`) : tout ? 'じかん ぎれ… もう いちど いどもう！' : `${esc(myN())}は たおれてしまった… もう いちど いどもう！`}</p>
      <div class="dark" style="text-align:left;padding:10px 14px;margin:8px 0"><div class="row" style="justify-content:space-between"><b>${esc(dispName(me))}</b><b style="color:#FFD84D">Lv ${lv0}${up ? ` → ${m.lv} ⬆` : ''}</b></div>${up ? (() => { const s0 = monStat(me, lv0), s1 = monStat(me); return `<div class="lvst">❤️ ${s0.hp}→<b>${s1.hp}</b>　⚔️ ${s0.atk}→<b>${s1.atk}</b>　🛡️ ${s0.def}→<b>${s1.def}</b>　💨 ${s0.spd}→<b>${s1.spd}</b></div>`; })() : ''}
        <div class="xp" style="margin-top:6px"><i style="width:${m.lv >= lvCap() ? 100 : m.exp / needExp(m.lv) * 100}%"></i></div>${m.lv >= lvCap() ? `<div class="sub">レベルの 上限（${lvCap()}）。ジムで バッジを ふやそう</div>` : ''}</div>
      <div class="rw">${out.map(x => `<div>${x}</div>`).join('')}</div>${cat}${evoNote}
      ${!win ? `<p class="sub" style="color:#C9D4FF">${c.loseTip}</p>` : ''}
      ${newMon ? nextBtn(`getScreen('${newMon}','${c.uid}')`, 'つぎへ ▶') : `${!win ? `<button class="btn y" style="width:100%;height:70px;font-size:26px;margin-bottom:10px" onclick="${c.retry}">もう いちど いどむ</button>` : ''}${win ? nextBtn(c.back, c.backLabel) : `<button class="btn wh" style="width:100%" onclick="${c.back}">もどる</button>`}`}</div>`;
  };
  BT.quit = () => { stopTimer(); BT.pe[me] += BT.exp - BT.pb; Object.keys(BT.pe).forEach(k => giveExp(k, BT.pe[k])); save(); BT = null; eval(c.back); };
  const chips = [`🎯 あいて<br><b>${c.enemies.length > 1 ? c.enemies.length + '体' : E.hp}</b>${c.enemies.length > 1 ? `<small>HP ${E.hp}ずつ</small>` : ''}`, `❤️ じぶん<br><b>${BT.meMax}</b>${c.bonus ? `<small>おまけ+${c.bonus}</small>` : ''}`, c.chip3, `${WTYPE[wazaOf(me)][0]} わざ<br>${WTYPE[wazaOf(me)][1]}`];
  vsIntro({ enK: key, enS: est, enW: E.shiny ? { c: 'shiny' } : undefined, enN: c.vsName || E.name, enT: E.type, meK: me, meS: m0.st, meN: myN(), meT: MON[me].type, chips, toku: T, aff: c.enemies.some(x => typeMul(MON[me].type, x.type) > 1) ? 'adv' : c.enemies.some(x => typeMul(x.type, MON[me].type) > 1) ? 'dis' : '' }, () => { if (BT && BT.c === c) { if (BT.limit) BT.t0 = Date.now(); BT.next(); } });
  if (c.toast) setTimeout(() => toast(c.toast), 300);
}

// ---- 単元の バトル（やさしい・ボス・ちょうせん）----
function unitBattle(uid, kind) {
  const u = U(uid), key = UNIT_MON[uid], me = lead(), est = kind === 'easy' ? 0 : kind === 'norm' ? 1 : 2;
  const gens = kind === 'easy' ? u.easy : u.norm, lb = lifeBonus(me, u.id[0], BONUS_CAP[kind]);
  const [enMax, meBase] = LIFE[kind], enName = kind === 'easy' ? `やせいの ${monName(key, 0)}` : kind === 'norm' ? `ボスの ${monName(key, 1)}` : `ちょうせんしゃ ${monName(key, 2)}`;
  let qi = 0;
  battleCore({ kind, uid, dom: u.id[0], title: `${u.name}　${KIND[kind]}`, boss: kind !== 'easy', hint: kind === 'easy', spOnce: kind === 'norm', oneMiss: kind === 'chal', limit: kind === 'chal' ? 5 * 60 * 1000 : 0,
    enemies: [{ key, st: est, type: u.id[0], hp: enMax, name: kind === 'easy' ? enName : monName(key, est), lv: [5, 15, 30][est], rank: { easy: 1, norm: 2, chal: 3 }[kind] }], vsName: enName,
    meHp: meBase + lb.bonus, bonus: lb.bonus, expQ: kind === 'easy' ? 4 : kind === 'norm' ? 6 : 8, winExp: { easy: 20, norm: 40, chal: 60 }[kind], stars: kind === 'easy' ? 1 : kind === 'norm' ? 2 : 3,
    gen: kind === 'chal' ? (() => { const hardL = shuf([...u.chal, ...u.chal]); return () => { const n = qi++; return Object.assign(GEN[n < 2 ? PK(u.norm) : hardL[(n - 2) % hardL.length]](), { _u: u }); }; })()
      : () => { const n = qi++; return Object.assign(GEN[typeof zkPick === 'function' ? zkPick(u, gens[n % gens.length], n) : gens[n % gens.length]](), { _u: u }); },
    tool: kind !== 'chal',
    hard: kind !== 'easy' && GEN[u.hard] ? () => Object.assign(GEN[u.hard](), { _u: u }) : null,
    trick: kind === 'norm' ? en => trickQ(u, en) : null, trickAt: [2, 5],
    intro: kind === 'easy' ? `${enName}が とびだしてきた！` : kind === 'norm' ? `${enName}が たちはだかった！` : `${enName}が しょうぶを いどんできた！`,
    catchKey: kind === 'easy' ? key : '',
    chip3: kind === 'easy' ? '💡 ヒント<br>あり' : kind === 'norm' ? '⚠️ ひっかけ<br>に ちゅうい' : '⏱ 5分<br>ミス0',
    winMsg: `${enName}を たおした！`, retry: `unitBattle('${uid}','${kind}')`, back: `unitScreen('${uid}')`, backLabel: 'ステージ えらびへ ▶',
    loseTip: kind === 'easy' ? 'まちがえた 問題の こたえと 💡を 見なおそう。' : kind === 'norm' ? 'やせいバトルで しゅぎょう してから また いどもう！' : '1回でも まちがえたら まけ。おちついて！',
    toast: lb.adv ? `タイプ ゆうり！ ライフ +2${kind === 'norm' && lb.raw > 2 ? '（ボスは おまけ +2 まで）' : kind === 'chal' ? '（ちょうせんは おまけなし）' : ''}` : '',
    onWin: out => {
      const s = us(uid); let newMon = null; s.last = today();
      if (kind === 'easy') { s.easy++; if (addMon(key)) newMon = key; }
      if (kind === 'norm') {
        const first = !s.norm; s.norm++;
        if (s.normDay !== today()) { const n = first ? 2 : 1; S.kakera[u.id[0]] += n; s.normDay = today(); out.push(`${gem(u.id[0])}<br>${TYPES[u.id[0]].kakera}<br>×${n}`); }
        if (first && gymOpen(u.id[0]) && !S.gym[u.id[0]] && UNITS.filter(x => x.id[0] === u.id[0] && us(x.id).norm > 0).length === 2) out.push(`🏛️<br>${TYPES[u.id[0]].dom}の<br>ジムが ひらいた！`);
      }
      if (kind === 'chal' && !s.chal) { const m = S.mons[lead()]; m.atk = (m.atk || 0) + 5; out.push('💪<br>こうげき<br>+5'); const k = nextKise(); if (k) out.push(`👕<br>${k.name}`); }
      if (kind === 'chal') s.chal++;
      return newMon;
    } });
}

// ---- くさむら（おわった 単元から ランダムに 出る 復習バトル）----
const kusaPool = () => UNITS.filter(u => us(u.id).easy > 0);
function kusaPick(pool) {   // ひさしぶりの 単元ほど 出やすい
  const w = u => 1 + Math.min(7, daysSince(us(u.id).last)); let r = Math.random() * pool.reduce((a, u) => a + w(u), 0);
  for (const u of pool) { r -= w(u); if (r <= 0) return u; } return pool[0];
}
function kusaBattle() {
  const pool = kusaPool(); if (!pool.length) return toast('まず どこかの 単元で「やせい」に かとう！');
  const u0 = kusaPick(pool), key = UNIT_MON[u0.id], st = Math.random() < .3 ? 1 : 0, shiny = Math.random() < iroRate() / 40, me = lead(), lb = lifeBonus(me, MON[key].type, 2);
  const nm = `${shiny ? '✨色違いの ' : 'やせいの '}${monName(key, st)}`;
  battleCore({ kind: 'kusa', uid: null, dom: u0.id[0], title: '🌿 くさむら', mixed: true, hint: true, tool: true,
    enemies: [{ key, st, type: MON[key].type, hp: 5, name: nm, lv: 3 + st * 8, rank: 1, shiny }], meHp: 8 + lb.bonus, bonus: lb.bonus, expQ: 5, winExp: 15,
    gen: () => { const u = kusaPick(pool); return Object.assign(GEN[PK(u.norm)](), { _u: u }); },
    intro: shiny ? `あっ！ めずらしい 色違いの ${monName(key, st)}が とびだしてきた！` : `${nm}が とびだしてきた！`, chip3: '🌿 いろんな<br>単元から', catchKey: key, catchIro: shiny,
    winMsg: `${nm}を たおした！`, retry: 'kusaBattle()', back: 'mapScreen()', backLabel: 'マップへ ▶', loseTip: 'こたえと 💡を 見なおして、もう いちど くさむらへ！',
    onWin: out => { if (shiny && !S.shiny[key]) { S.shiny[key] = 1; if (S.mons[key]) S.mons[key].wear = Object.assign({}, S.mons[key].wear, { c: 'shiny' }); out.push(`✨<br>色違いの<br>${monName(key, 0)}`); } } });
}

// ---- ジム（領域ごと。ボスを 2体 たおすと ひらく）と さいごの しれん ----
const GYM = { A: 'カウント', B: 'コンパス', C: 'メジャー', D: 'チャート' };
const gymOpen = d => UNITS.filter(u => u.id[0] === d && us(u.id).norm > 0).length >= 2;
function mixGen(units) { return () => { const u = PK(units); return Object.assign(GEN[PK(u.norm)](), { _u: u }); }; }
function gymBattle(d) {
  if (!gymOpen(d)) return toast(`${TYPES[d].dom}の 単元で ボスを 2体 たおすと ひらくよ`);
  const units = UNITS.filter(u => u.id[0] === d), play = units.filter(u => us(u.id).easy > 0), sp = [...new Set(units.map(u => UNIT_MON[u.id]))];
  const sts = sp.length === 1 ? [0, 1, 2] : [1, 1, 2], me = lead(), lb = lifeBonus(me, d, 2), ld = `ジムリーダー ${GYM[d]}`;
  const enemies = sts.map((st, i) => { const key = sp[i % sp.length]; return { key, st, type: d, hp: 4, name: monName(key, st), lv: 18 + i * 6, rank: 3 }; });
  battleCore({ kind: 'gym', uid: null, dom: d, title: `🏛️ ${TYPES[d].dom}の ジム`, boss: true, mixed: true, leader: ld, enemies, vsName: ld,
    meHp: 12 + lb.bonus, bonus: lb.bonus, expQ: 7, expEnemy: 10, winExp: 80, stars: 0,
    gen: mixGen(play.length ? play : units), hard: () => { const u = PK(units); return GEN[u.hard] ? Object.assign(GEN[u.hard](), { _u: u }) : null; },
    trick: en => trickQ(PK(units.filter(u => u.machi)), en), trickEach: true,
    intro: `${ld}が しょうぶを しかけてきた！`, chip3: '🏛️ 3体<br>つづけて', winMsg: `${ld}に かった！`,
    retry: `gymBattle('${d}')`, back: `mapScreen('${d}')`, backLabel: 'マップへ ▶', loseTip: 'くさむらや ボスで しゅぎょう して、また いどもう！',
    toast: lb.adv ? 'タイプ ゆうり！ ライフ +2' : '',
    onWin: out => { const first = !S.gym[d]; S.gymDay = S.gymDay || {}; if (S.gymDay[d] !== today()) { S.gymDay[d] = today(); S.kakera[d] += 2; out.push(`${gem(d)}<br>${TYPES[d].kakera}<br>×2`); }
      if (first) { S.gym[d] = today(); out.push(`🏅<br>${TYPES[d].name}<br>バッジ！`); out.push(`⬆️<br>レベル上限<br>${lvCap()}`); } } });
}
function finalBattle() {
  if (badges().length < 4) return toast(`バッジを 4つ あつめると いどめるよ（いま ${badges().length}こ）`);
  const play = UNITS.filter(u => us(u.id).easy > 0), me = lead(), lb = lifeBonus(me, null, 2);
  const enemies = ['A', 'B', 'C', 'D'].map((d, i) => { const key = PK([...new Set(UNITS.filter(u => u.id[0] === d).map(u => UNIT_MON[u.id]))]); return { key, st: 2, type: d, hp: 4, name: monName(key, 2), lv: 40 + i * 5, rank: 4 }; });
  battleCore({ kind: 'final', uid: null, dom: 'A', title: '👑 さいごの しれん', boss: true, mixed: true, leader: 'チャンピオン', enemies, vsName: 'チャンピオン',
    meHp: 16 + lb.bonus, bonus: lb.bonus, expQ: 8, expEnemy: 15, winExp: 150, stars: 3,
    gen: mixGen(play.length ? play : UNITS), hard: () => { const u = PK(UNITS); return GEN[u.hard] ? Object.assign(GEN[u.hard](), { _u: u }) : null; },
    trick: en => trickQ(PK(UNITS.filter(u => u.machi)), en), trickEach: true,
    intro: 'さいごの しれん！ チャンピオンが 4体の カズモンで まちかまえている！', chip3: '👑 4体<br>ぜんぶの 領域', winMsg: 'チャンピオンに かった！ でんどういり！',
    retry: 'finalBattle()', back: 'mapScreen()', backLabel: 'マップへ ▶', loseTip: '6年間の まとめ。にがてな 領域の ジムや くさむらで しゅぎょう しよう！',
    onWin: out => { if (!S.hof) { S.hof = today(); out.push('👑<br>でんどう<br>いり！'); const k = nextKise(); if (k) out.push(`👕<br>${k.name}`); } } });
}

function getScreen(key, uid) {
  sfx('win');
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><div style="height:30px"></div>
    <p style="font-size:24px;font-weight:900">やったー！</p><div class="ttl" style="font-size:44px"><span style="color:#FFD84D">${monName(key, 0)}</span></div><p style="font-size:26px;font-weight:900">を つかまえた！</p>
    <div class="flash" style="display:inline-block">${monSvg(key, 0, { size: 260, cls: 'bob' })}</div>
    <div class="dark" style="text-align:left">${typeTag(MON[key].type)} <b>${MON[key].group}</b> の カズモン<br><span class="sub">ずかんに とうろく された！ ${S.party.includes(key) ? 'チームに 入ったよ！' : '「なかま」で チームに 入れられるよ。'}</span></div>
    ${nextBtn(`unitScreen('${uid}')`, 'ステージ えらびへ ▶')}</div>`;
}
Object.assign(WAZA, { zero: 'ハロー フラッシュ', ikori: 'みかづき スラッシュ', kakko: 'クリスタル クラブ', tsuru: 'せんねん ガード', pai: 'ひすい ブレス', naga: 'たきのぼり', mugen: 'インフィニティ ノヴァ' });
