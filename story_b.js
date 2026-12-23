// ===== カズモン 第46版：ストーリーの バトル（自分の モンスター 対 相手の モンスター）=====
//  1ターン：わざを えらぶ → 問題 → 正解なら わざが あたる → 相手の こうげき。HP・こうげき・ぼうぎょ・タイプで ダメージが きまる。
//  見た目は 大会の たたかい（tkFight）を 1手ずつ うごかす（opt.live）。story.js の 前に 読む。
let SB = null;
const SB_W2 = { A: 'ナンバー クラッシュ', B: 'シェイプ ブレイク', C: 'スケール インパクト', D: 'グラフ スラッシュ', N: 'フルパワー アタック', M: 'インフィニティ バースト' };
const sbPow = x => x.hpS + x.atk + x.def + x.spd, sbN = v => Math.max(0, Math.ceil(v - 1e-6));
// レベルに あわせた 相手（弱い子でも 強い子でも、ちょうど よい あいてに なる）
const sbLv = (g, i, n) => { const l = S.mons[lead()].lv, base = [2, 4, 6, 8, 14, 20][g - 1] + Math.round(i / Math.max(1, n) * 10); return Math.max(2, Math.min(l + 1 + Math.floor(l / 10), Math.max(base, l - 4))); };
function sbMe(k) { const m = S.mons[k], s = monStat(k); return { key: k, st: m.st, lv: m.lv, wear: m.wear, nm: esc(dispName(k)), hpS: s.hp, atk: s.atk, def: s.def, spd: s.spd, max: s.hp, hp: s.hp }; }
function sbEn(e) { const s = abStat({ key: e.key, st: e.st, lv: e.lv }); return Object.assign({ nm: monName(e.key, e.st) }, e, { hpS: s.hp, atk: s.atk, def: s.def, spd: s.spd, max: s.hp, hp: s.hp }); }
// o: { title, g, en:[{key,st,lv,need,boss}], sk:[[単元id, 型]…], word:単元, gauge, win(), lose:文, retry, back }
function sbStart(o) {
  if (typeof isNight === 'function' && isNight()) return nightMsg(); window.scrollTo(0, 0);
  const T = S.party.filter(k => S.mons[k]).map(sbMe), E = o.en.map(sbEn);
  SB = { o, T, E, a: 0, b: 0, g: o.gauge || 0, n: 0, ok: 0, miss: {}, used: new Set([T[0].key]), q: shuf(o.sk), qi: 0, re: null, lf: {}, turn: 0, ch: 0 }; BT = { q: null, wait: true, mn: true, ngs: true, test: true };
  $('#app').innerHTML = `<div class="scr sbs" style="background:linear-gradient(${SKC[o.g - 1].join(',')})"><div class="sbh"><button class="btn wh" onclick="sbQuit()">にげる</button><button class="btn wh" onclick="pauseGo()" aria-label="一時停止">⏸</button><b>${o.title}</b><span id="sbn"></span></div>
    <div class="sba" id="sba"></div><div class="sbm" id="sbm"></div><div id="sbp"></div></div>`;
  const mk = () => { const host = $('#sba'); if (!host || !SB) return; tkFight({ a: { nick: '' }, b: { nick: '' }, }, '', 2, () => { }, { host, keep: true, live: { A: T[0], B: E[0], ready: c => { SB.c = c; c.el.classList.add('sbf'); c.el.querySelector('.tfbg').outerHTML = `<div class="sbbg">${sScene(o.g)}</div>`; const f = c.el.querySelector('.tffloor'); if (f) f.remove(); if (S.av) c.el.querySelector('.tfst').insertAdjacentHTML('beforebegin', `<div class="sbt">${trainerSvg(S.av, { view: 'b', size: 74 })}</div>`); sbMoya(); sbCount(); sbSay(`${E[0].boss ? 'ぬしの ' : ''}<b>${E[0].nm}</b>が あらわれた！`); setTimeout(sbCmd, 900); } } }); };
  const e = E[0]; vsShow({ g: o.g, me: T[0], en: e, label: o.title, boss: e.boss, n: E.length }, mk);
}
// VS：どちらも 大きく
function vsShow(v, cb) {
  const d = document.createElement('div'); d.className = 'tkvs sbvs'; const side = (x, cls, sub) => `<div class="tks ${cls}"><div class="tkl">${monSvg(x.key, x.st, { size: 210, wear: x.wear, style: cls === 'r' ? '' : 'transform:scaleX(-1)' })}</div><div class="tkn">${x.nm}</div><div class="tkt"><b>Lv ${x.lv}　${TYPES[MON[x.key].type].name}タイプ${sub}</b></div></div>`;
  d.innerHTML = `<div class="tkbg l"></div><div class="tkbg r"></div><div class="tkslash"></div><div class="tklab">${v.label}</div>${side(v.me, 'l', '')}<div class="tkvw">VS</div>${side(v.en, 'r', v.n > 1 ? `　ほか ${v.n - 1}体` : '')}`; document.body.appendChild(d); tkSnd('woosh'); setTimeout(() => tkSnd('vs'), 380);
  let done = false; const go = () => { if (done) return; done = true; d.remove(); cb(); }; d.onclick = go; setTimeout(go, 2300);
}
// 画面が 低い 端末（よこ向きの ノートPCなど）では、問題の ときは 問題が、こうげきの ときは たたかいが 見える ように 動かす
const sbSee = up => { const e = $(up ? '.sbh' : '#sbm'); if (e && document.documentElement.scrollHeight > innerHeight + 30) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
const sbSay = t => { const e = $('#sbm'); if (e) { e.innerHTML = `<div>${t}</div>`; } };
const sbCount = () => { const e = $('#sbn'); if (e && SB) e.innerHTML = `${SB.T.map(x => `<i class="${x.hp > 0 ? 'o' : ''}"></i>`).join('')} vs ${SB.E.map(x => `<i class="${x.hp > 0 ? 'e' : ''}"></i>`).join('')}`; };
// モヤに とりつかれて いる 相手には むらさきの もや
const sbMoya = () => { const m = SB.c.el.querySelector('#tfmb'); if (m && !m.querySelector('.sbmy')) m.insertAdjacentHTML('beforeend', '<div class="sbmy"><i></i><i></i><i></i></div>'); };
const sbEff = (a, d) => { const m = typeMul(MON[a.key].type, MON[d.key].type); return m > 1 ? 1.35 : typeMul(MON[d.key].type, MON[a.key].type) > 1 ? .85 : 1; };
const sbRat = (a, d) => Math.max(.7, Math.min(1.6, Math.pow((a.atk * 2 + sbPow(a) * .5) / (d.def * 2 + sbPow(d) * .5), .7)));

// ---------- わざを えらぶ ----------
function sbCmd() {
  if (!SB || !$('#sbp')) return; const me = SB.T[SB.a], en = SB.E[SB.b], t = MON[me.key].type, ef = sbEff(me, en), full = SB.g >= 3; window.scrollTo({ top: 0, behavior: 'smooth' }); BT.q = null; BT.wait = true;
  sbSay(`${SB.ch ? `<em>⚠ ${en.nm}は 力を ためて いる！ 正解して ふせごう！</em><br>` : ''}<b>${me.nm}</b>は どうする？${ef > 1 ? '　<em class="g">タイプ ゆうり！</em>' : ef < 1 ? '　<em>タイプ ふり…</em>' : ''}`);
  $('#sbp').innerHTML = `<div class="sbc"><button class="w1" style="--c:${TYPES[t].col}" onclick="sbPick(1)"><b>${SB.c.moves(me.key)}</b><small>いりょく ★　きほんの 問題</small></button><button class="w2" style="--c:${TYPES[t].dark}" onclick="sbPick(2)"><b>${SB_W2[t]}</b><small>いりょく ★★　むずかしい 問題</small></button>
    <button class="w3${full ? ' on' : ''}" onclick="${full ? 'sbPick(3)' : `toast('正解を 3回 かさねると つかえるよ')`}"><b>${full ? '🔥 ' : ''}${WAZA[me.key] || 'ひっさつ アタック'}</b><small>ひっさつわざ　${'●'.repeat(Math.min(3, SB.g))}${'○'.repeat(Math.max(0, 3 - SB.g))}</small></button><button class="w4" onclick="sbSwap()"><b>いれかえ</b><small>のこり ${SB.T.filter((x, i) => i !== SB.a && x.hp > 0).length}体</small></button></div>`;
}
function sbSwap(must) {
  const L = SB.T.map((x, i) => [x, i]).filter(([x, i]) => i !== SB.a && x.hp > 0); if (!L.length) return toast('たたかえる なかまが もう いないよ');
  sbSay(must ? '<b>つぎは だれが 出る？</b>' : '<b>だれと いれかえる？</b>'); const en = SB.E[SB.b];
  $('#sbp').innerHTML = `<div class="sbsw">${L.map(([x, i]) => { const e = sbEff(x, en); return `<button onclick="sbIn(${i},${must ? 1 : 0})">${monSvg(x.key, x.st, { size: 70, wear: x.wear })}<b>${x.nm}</b><small>Lv ${x.lv}　HP ${sbN(x.hp)}/${x.max}</small>${e > 1 ? '<em class="g">ゆうり</em>' : e < 1 ? '<em>ふり</em>' : ''}</button>`; }).join('')}</div>${must ? '' : '<button class="btn wh" style="width:100%" onclick="sbCmd()">やめる</button>'}`;
}
function sbIn(i, must) { const o = SB.T[SB.a]; SB.a = i; const x = SB.T[i]; SB.used.add(x.key); $('#sbp').innerHTML = ''; sbSay(`${must ? '' : `もどれ、${o.nm}！ `}いけっ！ <b>${x.nm}</b>！`); SB.c.swap('a', x); sbCount(); if (typeof msAdd === 'function' && !must) msAdd('swap'); setTimeout(sbCmd, 800); }

// ---------- 問題 ----------
function sbNextQ(w) {
  if (!SB.re && SB.o.word && SB.n % 5 === 4 && w !== 2) return Object.assign(stWord(stU(SB.o.word)), { _st: SB.o.word, _d: stU(SB.o.word).a });
  const [id, k] = SB.re || SB.q[SB.qi++ % SB.q.length], n = MQ.S[k].g.length, h = Math.ceil(n / 2); let j, c = 0; do j = w === 1 ? Math.floor(Math.random() * h) : h + Math.floor(Math.random() * (n - h)); while (n > 2 && j === SB.lf[k] && c++ < 8); if (j >= n) j = n - 1; SB.lf[k] = j;
  return Object.assign(stMk(k, j), { _st: id, _k: k, _d: stU(id).a });
}
function sbPick(w) {
  const q = sbNextQ(w), re = !!SB.re, me = SB.T[SB.a]; SB.w = w; SB.n++; BT = { q, wait: false, ngs: true, test: true, mn: true, answer: ok => sbAns(ok, q) }; inReset(q); sfx('go'); SB.c.aura('a', true);
  sbSay(`<b>${me.nm}</b>は <em class="g">${w === 3 ? WAZA[me.key] || 'ひっさつ アタック' : w === 2 ? SB_W2[MON[me.key].type] : SB.c.moves(me.key)}</em>の かまえ！ 正解すると あたる！`);
  $('#sbp').innerHTML = `<div class="qcard sbq">${re ? `<div class="sbre">🔁 リベンジ！　正解すると いりょく アップ</div>` : ''}${fr(q.q)}</div><div id="inp">${inHtml(q)}</div>`; sbSee();
}
function sbAns(ok, q) {
  if (!SB || BT.wait) return; BT.wait = true; const v = mnV(BT.lastAns), me = SB.T[SB.a], en = SB.E[SB.b], w = SB.w, re = !!SB.re; rec(q._d, ok); sbSee(1); window.scrollTo({ top: 0, behavior: 'smooth' }); SB.c.aura('a', false); SB.turn++;
  $('#sbp').innerHTML = `<div class="sbo ${ok ? 'o' : 'x'}">${ok ? '○ 正解！' : '✕ おしい！'}</div>`;
  const back = () => SB && $('#sbp');
  if (ok) {
    SB.ok++; SB.re = null; const crit = Math.random() < (w === 1 ? .1 : .15), ef = sbEff(me, en), dmg = en.max / en.need * [1, 1.5, 2.3][w - 1] * ef * sbRat(me, en) * (re ? 1.25 : 1) * (crit ? 1.4 : 1) * (.93 + Math.random() * .14); SB.g = w === 3 ? 0 : Math.min(3, SB.g + 1); if (w === 3 && typeof msAdd === 'function') msAdd('sp');
    en.hp = Math.max(0, en.hp - dmg); sbSay(`<b>${me.nm}</b>の <em class="g">${w === 3 ? WAZA[me.key] || 'ひっさつ アタック' : w === 2 ? SB_W2[MON[me.key].type] : SB.c.moves(me.key)}</em>！${ef > 1 ? ' こうかは ばつぐん！' : ''}${crit ? ' きゅうしょに あたった！' : ''}`);
    SB.c.hit({ anim: 'o', ha: [sbN(me.hp)], hb: [sbN(en.hp)], fx: {}, msg: crit ? 'きゅうしょ' : '', wz: w === 3 ? { name: WAZA[me.key] || 'ひっさつ アタック' } : null, mv: w === 2 ? SB_W2[MON[me.key].type] : '' }, () => { if (!back()) return; if (en.hp <= 0) return sbDown(); sbFoe(true, null, v); });
  } else {
    SB.re = q._k ? [q._st, q._k] : null; if (q._st) SB.miss[q._st] = (SB.miss[q._st] || 0) + 1; SB.g = Math.max(0, SB.g - 1); sfx('miss'); sbSay(`<b>${me.nm}</b>の わざは はずれた！`);
    SB.c.hit({ anim: 'o', ha: [sbN(me.hp)], hb: [sbN(en.hp)], fx: { en: 'MISS' }, msg: '', wz: null, mv: '' }, () => { if (back()) sbFoe(false, q, v); });
  }
}
// 相手の こうげき。正解した ターンは うけながして ダメージが 小さい
function sbFoe(ok, q, v) {
  const me = SB.T[SB.a], en = SB.E[SB.b], n = SB.T.length, sp = SB.ch > 0, d0 = ok ? [.026, .06, .095][n - 1] : [.17, .27, .37][n - 1], dmg = me.max * d0 * sbEff(en, me) / Math.pow(sbRat(me, en), .8) * (en.boss ? 1.12 : 1) * (sp ? ok ? 1.3 : 1.5 : 1) * (.9 + Math.random() * .2); me.hp = Math.max(0, me.hp - dmg); if (sbN(me.hp) < 1) me.hp = 0;
  SB.ch = 0; sbSay(`<b>${en.nm}</b>の ${sp ? `<em>${WAZA[en.key] || 'もやもや アタック'}</em>` : 'こうげき'}！${ok ? ' うけながした！' : ''}`);
  SB.c.hit({ anim: 'x', ha: [sbN(me.hp)], hb: [sbN(en.hp)], fx: {}, msg: '', wz: sp && !ok ? { name: WAZA[en.key] || 'もやもや アタック' } : null, mv: '' }, () => {
    if (!SB || !$('#sbp')) return; sbCount(); if (en.boss && SB.turn % 4 === 3) { SB.ch = 1; SB.c.aura('b', true); } else SB.c.aura('b', false);
    const next = me.hp <= 0 ? 'sbKo()' : 'sbCmd()'; if (!q) return me.hp <= 0 ? sbKo() : sbCmd();
    sbSay(`${me.hp <= 0 ? `<b>${me.nm}</b>は たおれた…　` : ''}正しい 答えは <em class="g">${mnAns(q)}</em>`);
    $('#sbp').innerHTML = `<div class="card sbx"><div class="sub">問題：${fr(q.q)}</div><div class="sub">きみの 答え：${q.t === 'choice' ? fr(v) : fr(esc(v))}</div>${spkBox(spkLines(q, me.key), me.key)}</div>${nextBtn(next, me.hp <= 0 ? 'つぎへ ▶' : SB.re ? 'リベンジする ▶' : 'つぎの ターン ▶')}`; sbSee();
  });
}
function sbKo() { sbCount(); if (SB.T.some(x => x.hp > 0)) return sbSwap(true); sbEnd(false); }
function sbDown() {
  const en = SB.E[SB.b]; sbCount(); const my = SB.c.el.querySelector('.sbmy'); if (my) my.classList.add('off'); sbSay(`<b>${en.nm}</b>を たおした！ モヤが 晴れて いく…`); SB.b++;
  if (SB.b >= SB.E.length) return setTimeout(() => { if (SB && $('#sbp')) sbEnd(true); }, 1300);
  setTimeout(() => { if (!SB || !$('#sbp')) return; const x = SB.E[SB.b]; SB.c.swap('b', x); if (my) my.remove(); sbMoya(); sbSay(`${x.boss ? 'ぬしの ' : 'つぎは '}<b>${x.nm}</b>が あらわれた！`); setTimeout(sbCmd, 1000); }, 1300);
}
function sbQuit() { if (!confirm('バトルから にげる？')) return; const b = SB.o.back; SB = null; BT = null; if (TK && TK.live) TK = null; (0, eval)(b); }
// ---------- けっか ----------
function sbEnd(win) {
  const X = SB, o = X.o, me = X.T[X.a], out = []; clearTimeout(TK && TK.tm); SB = null; BT = null; if (TK && TK.live) TK = null; window.scrollTo(0, 0);
  const exp = X.ok * 6 + (win ? o.exp || 30 : 0), ups = []; [...X.used].forEach(k => { const l0 = S.mons[k].lv; giveExp(k, exp); ups.push([k, l0]); }); let nw = null; if (win) { S.mons[me.key].nk = S.mons[me.key].nk || 0; addNk(S.mons[me.key]); if (X.E.some(e => e.boss)) S.mons[me.key].boss = 1; nw = o.win(out) || null; msWin({ kind: 'story', boss: X.E.some(e => e.boss) }); } save(); sfx(win ? 'win' : 'lose'); if (win) tkSnd('fan', .7);
  const ev = ups.map(([k]) => [k, evoCheck(k)]).find(([, e]) => e && e.ok), ms = Object.keys(X.miss).slice(0, 4);
  $('#app').innerHTML = `<div class="scr winbg" style="text-align:center"><div class="${win ? 'wword' : 'lword'}">${win ? 'WIN!' : 'LOSE…'}</div><div class="wpair">${win && S.av ? trainerSvg(S.av, { size: 120, pose: 'throw' }) : ''}${mDraw(me.key, 180, { cls: win ? 'bob' : '' })}</div>
    <p class="wmsg">${win ? `${o.msg || 'バトルに かった！'}<br><span class="wq">${me.nm}「${persOf(me.key).win}」</span>` : `${me.nm}「${sptOf(me.key).ng}」`}</p>
    ${ups.map(([k, l0]) => { const m = S.mons[k]; return `<div class="dark" style="text-align:left;padding:8px 14px;margin:7px 0"><div class="row" style="justify-content:space-between"><b>${esc(dispName(k))}</b><b style="color:#FFD84D">Lv ${l0}${m.lv > l0 ? ` → ${m.lv} ⬆` : ''}　+${exp}</b></div><div class="xp" style="margin-top:6px"><i style="width:${m.lv >= lvCap() ? 100 : m.exp / needExp(m.lv) * 100}%"></i></div></div>`; }).join('')}
    <div class="rw">${out.map(x => `<div>${x}</div>`).join('')}</div>${ev ? `<div class="evbox"><p class="evn">おや…？ ${esc(dispName(ev[0]))}の ようすが…！</p><button class="btn pk" style="width:100%" onclick="evolve('${ev[0]}')">✨ しんか させる！</button></div>` : ''}
    ${!win && ms.length ? `<p class="sub" style="color:#C9D4FF">とっくんを してから いどむと 勝ちやすいよ！</p>${ms.map(id => `<button class="btn wh" style="display:block;width:100%;margin-top:7px;font-size:17px" onclick="storyLearn('${id}')">💪 ${id[0]}年「${stU(id).n}」の とっくん ▶</button>`).join('')}<div style="height:10px"></div>` : ''}
    ${win ? nextBtn(nw ? `getScreen('${nw}',null)` : o.next || o.back, nw ? 'つぎへ ▶' : o.nextL || 'つぎへ ▶') : `<button class="btn y" style="width:100%;height:70px;font-size:26px;margin-bottom:10px" onclick="${o.retry}">もう いちど いどむ</button><button class="btn wh" style="width:100%" onclick="${o.back}">もどる</button>`}</div>`;
}
