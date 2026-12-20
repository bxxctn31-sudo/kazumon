// ===== カズモン：バトル（問題を とくと こうげき）。単元・タワー・たいせん で つかう =====
let BT = null;
const KIND = { easy: 'やさしい', norm: 'ボス', chal: 'ちょうせん' };
const WAZA = { tenten: 'くらいどり タックル', kake: 'かけざん ホーン', placchi: 'つうぶん パンチ', moji: 'エックス スパーク', koron: 'かくど ローリング', kame: 'そうじ シールド',
  tile: 'タイル スタンプ', enban: 'えんしゅう ビーム', toke: 'とけい ベル', hayate: 'はやさ ダッシュ', shark: 'パーセント バイト', graphy: 'グラフ ウェーブ' };
// ライフ：あいて / じぶん（＋ おまけ）。ボスの おまけは +2 まで、ちょうせんは おまけなし
const WTYPE = { guard: ['🛡️', 'バリア', 'あいての つぎの こうげきを 1回 ふせぐ'], double: ['💥', '2ダメージ', 'あいてに 2 ダメージ（はやく たおせる）'] };
const wazaOf = k => (S.mons[k] && S.mons[k].waza) || 'guard';
const LIFE = { easy: [6, 9], norm: [8, 10], chal: [10, 10] };
const BONUS_CAP = { easy: 99, norm: 2, chal: 0 };

// ---------- 効果音（ファイルなし。ブラウザで 音を 作る）----------
let AC = null;
function sfx(t) {
  if (S && S.snd === false) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const N = { hit: [[660, 'square', 0, .07], [990, 'square', .06, .09]], dmg: [[180, 'sawtooth', 0, .16], [110, 'sawtooth', .1, .18]], miss: [[300, 'triangle', 0, .12], [220, 'triangle', .1, .16]],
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
  const plate = (s, cls) => `<div class="pl ${cls}"><b>${esc(s.name)}</b><span class="lv">${s.lv != null ? 'Lv ' + s.lv : ''}</span>${s.sub ? `<div class="psub">${s.sub}</div>` : ''}
    ${s.max <= 16 ? `<div class="hpn">HP <b>${Math.max(0, s.hp)}</b> / ${s.max}${s.note ? `<span>${s.note}</span>` : ''}</div>` : ''}
    ${pipsHtml(Math.max(0, s.hp), s.max)}${s.gauge != null ? `<div class="gw"><span>${s.wicon || ''}</span><div class="gauge${s.gauge >= 2 ? ' full' : ''}"><i style="width:${s.gauge / 3 * 100}%"></i></div></div>` : ''}${s.guard ? '<span class="guard">🛡️</span>' : ''}${cls === 'm' && v.team ? `<div class="team">${v.team.map(m => `<div style="${m.down ? 'opacity:.3' : ''}">${monSvg(m.key, m.st, { size: 26 })}</div>`).join('')}</div>` : ''}</div>`;
  const enA = anim === 'o' ? 'hit' : anim === 'x' ? 'atkE' : '', meA = anim === 'o' || anim === 'miss' ? 'atk' : anim === 'x' ? 'hit' : '';
  $('#app').innerHTML = `<div class="bt" style="background:${t.bg}">
    <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn wh" onclick="quitBattle()" style="padding:4px 14px;font-size:15px">にげる</button>
      <span class="btitle">${v.title}</span>${BT.limit ? `<span class="timer" id="tm">${fmtT(BT.limit - (Date.now() - BT.t0))}</span>` : '<span style="width:60px"></span>'}</div>
    <div class="fld"><div class="gE"></div><div class="gM"></div>
      ${plate(v.en, 'e')}<div class="en ${enA}">${monSvg(v.en.key, v.en.st, { wear: v.en.wear, size: '100%', style: 'width:100%;height:100%', cls: v.en.boss ? 'bob' : '' })}</div>
      <div class="me ${meA}">${monSvg(v.me.key, v.me.st, { wear: v.me.wear, size: '100%', style: 'width:100%;height:100%;transform:scaleX(-1)' })}</div>${plate(v.me, 'm')}
      ${fx.en ? `<div class="pop pe">${fx.en}</div>` : ''}${fx.me ? `<div class="pop pm">${fx.me}</div>` : ''}${fx.stamp ? `<div class="stamp">${fx.stamp}</div>` : ''}${fx.combo ? `<div class="combo">${fx.combo}</div>` : ''}
      <div class="mb" id="msg">${BT.msg || ''}</div></div>
    ${v.dots ? `<div class="dots">${v.dots.map(d => `<i class="${d}"></i>`).join('')}</div>` : ''}
    ${q ? `<div class="qcard${q.hard ? ' hard' : ''}">${v.qhead ? `<div class="unit">${v.qhead}</div>` : ''}${fr(q.q)}
      ${BT.reveal === 'ok' ? `<div class="reveal ok">○ せいかい！ <b>${fr(ansText(q))}</b></div>` : BT.reveal ? `<div class="reveal">こたえ <b>${fr(ansText(q))}</b>${q.h ? `<div class="rh">💡 ${fr(q.h)}</div>` : ''}</div>` : BT.hintBtn && q.h ? (BT.hintOpen ? `<div class="rh">💡 ${fr(q.h)}</div>` : `<button class="hintb" onclick="BT.hintOpen=true;drawBattle()">💡 ヒント</button>`) : ''}</div>` : ''}
    <div id="inp">${q && !BT.wait ? inHtml(q) : BT.btn || ''}</div></div>`;
  BT.fx = null;
}
const fmtT = ms => { ms = Math.max(0, ms); const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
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
    <div class="ve">${monSvg(o.enK, o.enS, { size: 170 })}<div class="nm">${o.enN}</div></div><div class="vw">VS</div>
    <div class="vm">${monSvg(o.meK, o.meS, { size: 170, style: 'transform:scaleX(-1)' })}<div class="nm">${esc(o.meN)}</div></div>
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
  BT.answer(r === 'o', q);
}
// つぎへ ボタン
const nextBtn = (f = 'BT.next()', label = 'つぎへ ▶') => `<button class="btn y" style="width:100%;height:70px;font-size:26px" onclick="${f}">${label}</button>`;

// ---------- 単元の バトル（やさしい・ボス・ちょうせん）----------
// 1問ごとに：正解なら こちらが 先に こうげき → あいてが かならず こうげき（たおしたら なし）
function unitBattle(uid, kind) {
  const u = U(uid), key = UNIT_MON[uid], me = lead(), m0 = S.mons[me], est = kind === 'easy' ? 0 : kind === 'norm' ? 1 : 2;
  const gens = kind === 'easy' ? u.easy : u.norm, adv = typeMul(MON[me].type, MON[key].type) > 1;
  const raw = 2 * m0.st + (adv ? 2 : 0), bonus = Math.min(raw, BONUS_CAP[kind]);
  const [enMax, meBase] = LIFE[kind], enName = kind === 'easy' ? `やせいの ${monName(key, 0)}` : kind === 'norm' ? `ボスの ${monName(key, 1)}` : `ちょうせんしゃ ${monName(key, 2)}`;
  const myN = () => dispName(me), enS = monName(key, est);
  BT = { kind, uid, n: 0, ok: 0, exp: 0, enHp: enMax, enMax, meMax: meBase + bonus, meHp: meBase + bonus, combo: 0, guard: false, hardUsed: false, qi: 0, hintBtn: kind === 'easy',
    msg: kind === 'easy' ? `${enName}が とびだしてきた！` : kind === 'norm' ? `${enName}が たちはだかった！` : `${enName}が しょうぶを いどんできた！` };
  BT.gen = () => GEN[gens[BT.qi++ % gens.length]]();
  BT.view = () => {
    const m = S.mons[me];
    return { type: u.id[0], title: `${u.name}　${KIND[kind]}`, qhead: `${BT.n + (BT.wait ? 0 : 1)}もんめ${kind === 'easy' ? '' : '　ヒントなし'}${BT.q && BT.q.hard ? '　🔥 ほんきの 1問' : ''}`,
      en: { key, st: est, name: kind === 'easy' ? enName : monName(key, est), lv: [5, 15, 30][est], hp: BT.enHp, max: BT.enMax, boss: kind !== 'easy', note: BT.enHp > 0 ? `あと ${BT.enHp}回 正解で かち` : '' },
      me: { key: me, st: m.st, wear: m.wear, name: myN(), lv: m.lv, hp: BT.meHp, max: BT.meMax, gauge: kind === 'norm' && BT.spUsed ? null : Math.min(3, BT.combo), guard: BT.guard, wicon: WTYPE[wazaOf(me)][0], note: missNote() } };
  };
  BT.next = () => {
    BT.reveal = false; BT.hintOpen = false; BT.wait = false; BT.btn = '';
    if (kind !== 'easy' && BT.enHp === 1 && !BT.hardUsed && GEN[u.hard]) { BT.hardUsed = true; BT.q = Object.assign(GEN[u.hard](), { hard: true }); BT.msg = `${enName}が ほんきを だした！ さいごの 1問！`; }
    else { BT.q = BT.gen(); if (BT.n > 0) BT.msg = `${myN()}は どうする？`; }
    inReset(BT.q); drawBattle();
  };
  // まちがえて いい 回数（あいては 毎回 こうげき → じぶんの HP − あいての HP。バリアで +1）
  const missNote = () => { if (kind === 'chal') return 'ミスは 0回'; const k = BT.meHp - BT.enHp + (BT.guard ? 1 : 0); return k > 0 ? `ミス OK あと ${k}回` : 'もう ミス できない！'; };
  // あいての こうげき
  // ここから ぜんぶ 正解しても かてるか（ひっさつわざも ふくめて いちばん うまく いった ばあい）
  const canWin = () => {
    let e = BT.enHp, h = BT.meHp, c = BT.combo, g = BT.guard, used = BT.spUsed;
    for (let i = 0; i < 99; i++) {
      c++; const sp = c >= 3 && !(kind === 'norm' && used); if (sp && kind === 'norm') used = true;
      if (sp) { c = 0; if (wazaOf(me) === 'double') e -= 2; else { e -= 1; g = true; } } else e -= 1;
      if (e <= 0) return true;
      if (g) g = false; else h--;
      if (h <= 0) return false;
    }
    return true;
  };
  // もう かてない とき：あいての ひっさつわざで HPを いっきに 0 に
  const finisher = (first, last) => {
    if (!BT || BT.finishing) return; BT.finishing = true; BT.wait = true; BT.btn = ''; stopTimer();
    BT.msg = first; drawBattle();
    setTimeout(() => { if (!BT) return; cutIn(key, est, enS, WAZA[key] || 'ひっさつわざ', true);
      setTimeout(() => { if (!BT) return; const all = BT.meHp; BT.guard = false; BT.fx = { me: `−${all}` }; BT.msg = `${enS}の <b>${WAZA[key] || 'ひっさつわざ'}</b>！ ${myN()}に ${all} ダメージ！`; sfx('dmg'); drawBattle('x');
        const drain = setInterval(() => { if (!BT) return clearInterval(drain); BT.meHp = Math.max(0, BT.meHp - 1); BT.fx = {}; drawBattle(); if (BT.meHp <= 0) { clearInterval(drain);
          setTimeout(() => { if (!BT) return; BT.msg = `${myN()}は たおれた… ${last}`; BT.btn = nextBtn('BT.finish()', 'けっかへ ▶'); sfx('lose'); drawBattle(); }, 700); } }, 90);
      }, 1300); }, 900);
  };
  const enemyTurn = after => {
    if (BT.guard) { BT.guard = false; BT.msg = `${enS}の はんげき！ …バリアで ふせいだ！`; BT.fx = { stamp: 'ガード！' }; sfx('guard'); drawBattle(); }
    else { BT.meHp--; BT.msg = `${enS}の はんげき！ ${myN()}に 1 ダメージ！`; BT.fx = { me: '−1' }; sfx('dmg'); drawBattle('x'); }
    if (BT.meHp <= 0) return setTimeout(() => BT && BT.finish(), 1000);
    if (!canWin()) return setTimeout(() => finisher(`${enS}「もう にがさないぞ！」`, 'のこりを ぜんぶ 正解しても かてない ところまで きていた。'), 1300);
    after();
  };
  BT.answer = (ok, q) => {
    rec(u.id[0], ok); BT.n++; BT.wait = true;
    if (ok) {
      BT.ok++; BT.enHp--; BT.combo++; BT.exp += kind === 'easy' ? 4 : kind === 'norm' ? 6 : 8;
      const sp = BT.combo >= 3 && !(kind === 'norm' && BT.spUsed), m = S.mons[me]; if (sp && kind === 'norm') BT.spUsed = true;
      const hitNow = () => {
        if (sp && wazaOf(me) === 'double') { BT.combo = 0; BT.enHp = Math.max(0, BT.enHp - 1); BT.msg = `${myN()}の <b>${WAZA[me] || 'ひっさつわざ'}</b>！ ${enS}に 2 ダメージ！`; }
        else if (sp) { BT.combo = 0; BT.guard = true; BT.msg = `${myN()}の <b>${WAZA[me] || 'ひっさつわざ'}</b>！ ${enS}に 1 ダメージ！ さらに バリアを はった！`; }
        else BT.msg = `${myN()}の こうげき！ ${enS}に 1 ダメージ！`;
        BT.fx = { en: sp && wazaOf(me) === 'double' ? '−2' : '−1', combo: !sp && BT.combo >= 2 ? `${BT.combo} COMBO!` : '' }; sfx('hit'); drawBattle('o');
        if (BT.enHp <= 0) return setTimeout(() => { if (!BT) return; BT.msg = `${enS}は たおれた！`; drawBattle(); setTimeout(() => BT && BT.finish(), 1100); }, 1100);
        setTimeout(() => BT && enemyTurn(() => setTimeout(() => BT && BT.next(), 1300)), 1300);
      };
      // ① せいかい！ → ② こちらの こうげき（ひっさつわざ）→ ③ あいての はんげき
      BT.enHp++; BT.msg = '<b>せいかい！</b>'; BT.reveal = 'ok'; bigWord('せいかい！', '#3DBE4E'); sfx('go'); drawBattle();
      setTimeout(() => { if (!BT) return; BT.enHp--; if (sp) { cutIn(me, m.st, myN(), WAZA[me] || 'ひっさつわざ'); setTimeout(() => BT && hitNow(), 1250); } else hitNow(); }, 900);
    } else {
      BT.combo = 0; BT.reveal = true; BT.msg = `<b>ざんねん…</b> ${myN()}の こうげきは はずれた！`; BT.fx = { en: 'MISS' }; bigWord('ざんねん…', '#F0643C'); sfx('miss'); drawBattle('miss');
      if (kind === 'chal') { stopTimer(); BT.chalMiss = true; return setTimeout(() => finisher(`${enS}は チャンスを のがさない！`, 'ちょうせんは 1回でも まちがえると まけ！'), 900); }
      setTimeout(() => BT && enemyTurn(() => { BT.btn = nextBtn(); drawBattle(); }), 1300);
    }
  };
  if (kind === 'chal') { BT.limit = 7 * 60 * 1000; BT.t0 = Date.now(); BT.iv = setInterval(() => { if (!BT) return; const el = $('#tm'); const left = BT.limit - (Date.now() - BT.t0); if (el) el.textContent = fmtT(left); if (left <= 0) { stopTimer(); BT.wait = true; BT.timeout = true; BT.finish(); } }, 500); }
  BT.finish = () => {
    if (!BT || BT.done) return; BT.done = true;
    stopTimer(); const s = us(uid), m = S.mons[me], out = [];
    const win = BT.enHp <= 0 && !BT.timeout && !BT.chalMiss;
    let exp = BT.exp + (win ? { easy: 20, norm: 40, chal: 60 }[kind] : 0), newMon = null, evoNote = '';
    if (win) {
      if (kind === 'easy') { s.easy++; if (addMon(key)) newMon = key; }
      if (kind === 'norm') {
        const first = !s.norm; s.norm++;
        if (s.normDay !== today()) { const n = first ? 2 : 1; S.kakera[u.id[0]] += n; s.normDay = today(); out.push(`${gem(u.id[0])}<br>${TYPES[u.id[0]].kakera}<br>×${n}`); }
        const b = badges(); if (b.length && first) out.push(`🏅<br>${b.map(d => TYPES[d].name).join('・')}<br>バッジ`);
      }
      if (kind === 'chal' && !s.chal) { m.atk = (m.atk || 0) + 5; out.push('💪<br>こうげき<br>+5'); const k = nextKise(); if (k) out.push(`👕<br>${k.name}`); }
      if (kind === 'chal') s.chal++;
    }
    const lv0 = m.lv, up = giveExp(me, exp); if (win) addNk(m);
    if (exp) out.push(`✨<br>けいけんち<br>+${exp}`);
    const ev = evoCheck(me); if (ev && ev.ok) evoNote = `<div class="evbox"><p class="evn">おや…？ ${esc(dispName(me))}の ようすが…！</p><button class="btn pk" style="width:100%" onclick="evolve('${me}')">✨ しんか させる！</button></div>`;
    save(); const tout = BT.timeout; BT = null; sfx(win ? 'win' : 'lose'); if (up) setTimeout(() => sfx('sp'), 700);
    const star = win ? (kind === 'easy' ? 1 : kind === 'norm' ? 2 : 3) : 0;
    $('#app').innerHTML = `<div class="scr winbg" style="text-align:center">
      <div class="${win ? 'wword' : 'lword'}">${win ? 'WIN!' : tout ? 'TIME UP' : 'LOSE…'}</div>${win ? `<div style="font-size:30px">${'⭐'.repeat(star)}</div>` : ''}
      <div style="display:inline-block;position:relative">${up ? '<i class="lvray"></i>' : ''}${mDraw(me, 180, { cls: win ? 'bob' : '' })}${up ? `<div class="lvup">LEVEL UP!</div>` : ''}</div>
      <p class="wmsg">${win ? (newMon ? `やったー！ ${monName(key, 0)}を つかまえた！` : `${enName}を たおした！`) : tout ? 'じかん ぎれ… もう いちど いどもう！' : `${esc(myN())}は たおれてしまった… もう いちど いどもう！`}</p>
      <div class="dark" style="text-align:left;padding:10px 14px;margin:8px 0"><div class="row" style="justify-content:space-between"><b>${esc(dispName(me))}</b><b style="color:#FFD84D">Lv ${lv0}${up ? ` → ${m.lv} ⬆` : ''}</b></div>${up ? `<div class="lvst">こうげき ${statAtk(m) - up * 2} → <b>${statAtk(m)}</b>　HP ${statHp(m) - up * 4} → <b>${statHp(m)}</b></div>` : ''}
        <div class="xp" style="margin-top:6px"><i style="width:${m.lv >= lvCap() ? 100 : m.exp / needExp(m.lv) * 100}%"></i></div>${m.lv >= lvCap() ? `<div class="sub">レベルの 上限（${lvCap()}）。ボスを たおして バッジを ふやそう</div>` : ''}</div>
      <div class="rw">${out.map(x => `<div>${x}</div>`).join('')}</div>${evoNote}
      ${!win ? `<p class="sub" style="color:#C9D4FF">${kind === 'easy' ? 'まちがえた 問題の こたえと 💡を 見なおそう。' : kind === 'norm' ? 'やさしいで しゅぎょう してから また いどもう！' : '1回でも まちがえたら まけ。おちついて！'}</p>` : ''}
      ${newMon ? nextBtn(`getScreen('${newMon}','${uid}')`, 'つぎへ ▶') : `${!win ? `<button class="btn y" style="width:100%;height:70px;font-size:26px;margin-bottom:10px" onclick="unitBattle('${uid}','${kind}')">もう いちど いどむ</button>` : ''}${win ? nextBtn(`unitScreen('${uid}')`, 'すごろくへ ▶') : `<button class="btn wh" style="width:100%" onclick="unitScreen('${uid}')">すごろくへ もどる</button>`}`}</div>`;
  };
  BT.quit = () => { stopTimer(); giveExp(me, BT.exp); save(); BT = null; unitScreen(uid); };
  const chips = [`🎯 あいて<br><b>${enMax}</b>`, `❤️ じぶん<br><b>${BT.meMax}</b>${bonus ? `<small>おまけ+${bonus}</small>` : ''}`, kind === 'easy' ? '💡 ヒント<br>あり' : kind === 'norm' ? '💡 ヒント<br>なし' : '⏱ 7分<br>ミス0', `${WTYPE[wazaOf(me)][0]} わざ<br>${WTYPE[wazaOf(me)][1]}`];
  vsIntro({ enK: key, enS: est, enN: enName, enT: u.id[0], meK: me, meS: m0.st, meN: myN(), meT: MON[me].type, chips }, () => { if (BT && BT.uid === uid) { if (BT.limit) BT.t0 = Date.now(); BT.next(); } });
  if (adv) setTimeout(() => toast(`タイプ ゆうり！ ライフ +2${kind === 'norm' && raw > 2 ? '（ボスは おまけ +2 まで）' : kind === 'chal' ? '（ちょうせんは おまけなし）' : ''}`), 300);
}

function getScreen(key, uid) {
  sfx('win');
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><div style="height:30px"></div>
    <p style="font-size:24px;font-weight:900">やったー！</p><div class="ttl" style="font-size:44px"><span style="color:#FFD84D">${monName(key, 0)}</span></div><p style="font-size:26px;font-weight:900">を つかまえた！</p>
    <div class="flash" style="display:inline-block">${monSvg(key, 0, { size: 260, cls: 'bob' })}</div>
    <div class="dark" style="text-align:left">${typeTag(MON[key].type)} <b>${MON[key].group}</b> の カズモン<br><span class="sub">ずかんに とうろく された！ ${S.party.includes(key) ? 'チームに 入ったよ！' : '「なかま」で チームに 入れられるよ。'}</span></div>
    ${nextBtn(`unitScreen('${uid}')`, 'すごろくへ ▶')}</div>`;
}
