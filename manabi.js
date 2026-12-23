// ===== カズモン 第43版：授業モード（算数の しあげ p.196〜219）・一時停止・クラス対ボス =====
//  ① 教科書の 問題を ぜんぶ → ② まちがえた 問題の 解説 → ③ 類似問題（型ごとに 2問 つづけて 正解）→ 合格
//  先生の 秘密の コードを 入れた 領域だけ できる。plus.js の あと、kind.js の 前に 読む。
Object.assign(BASE, { soro: [74, 96, 62, 82], orizu: [72, 70, 88, 84], meja: [98, 56, 112, 40], hirei: [82, 102, 62, 74], histo: [76, 78, 66, 98], hani: [60, 84, 58, 112], panda: [104, 70, 84, 52], gori: [96, 104, 84, 42] });
Object.assign(PERS, { soro: 'genki', orizu: 'cool', meja: 'nonbiri', hirei: 'cool', histo: 'genki', hani: 'tereya', panda: 'nonbiri', gori: 'genki' });
Object.assign(WAZA, { soro: 'たまはじき ストーム', orizu: 'おりがみ ブレード', meja: 'メジャー ロール', hirei: 'ばいばい ロアー', histo: 'どんぐり グラフ', hani: 'ろっかく レーザー', panda: 'ささのは スラッシュ', gori: '1トン プレス' });
Object.assign(ZTXT, { soro: ['', '', 'つばさの たまを はじいて、どんな 計算も 一しゅんで たしかめる。'], orizu: ['', '', '1まいの 正方形から 生まれた りゅう。おり目で 角の 大きさが わかる。'], meja: ['', '', 'からの まきじゃくで 何でも はかる。1cmも ごまかさない しっかりもの。'], hirei: ['', '', 'たてがみの 光が 1倍・2倍・3倍と のびる。いつも 0から まっすぐ 走る。'], histo: ['', '', 'しっぽの ぼうで ちらばりを 見せる。どんぐりの 数は ぜんぶ 記録している。'], hani: ['', '', '六角形の つばさは ひらめきの しるし。きまりを 見つけると えんぴつが 光る。'], panda: ['', '', 'めもりの ついた ささを 食べる。1日の りょうを きちんと 計算している。'], gori: ['', '', 'しあげを やりとげた 子だけが 会える。1トンの バーベルも 1000kgに 直して らくらく もち上げる。'] });
Object.assign(WHERE, { panda: '授業モードで、はじめて 小単元に 合格する', gori: '授業モードの 6つの 領域に ぜんぶ 合格する' }); MQ.AREA.forEach(a => WHERE[a.k] = `授業モードの「${a.n}」に ぜんぶ 合格する`);
[['soro', 'moji', 't_bulb', 'はやはじき', 'はじめから ひっさつゲージが 1つ たまっている'], ['orizu', 'kame', 't_shell', 'おりめの まもり', 'さいしょの はんげきを ふせぐ'], ['meja', 'koron', 't_heart', 'じっくり', 'HPが 0に なっても 1回だけ ふんばる'], ['hirei', 'kake', 't_horn', 'ばいばい パワー', 'ひっさつわざの ダメージが +1'], ['histo', 'graphy', 't_eye', 'データの め', 'ひっかけわざを まちがえても はんげきを うけない'], ['hani', 'hayate', 't_bolt', 'ひらめき', 'あいての HPが のこり 2いかの とき、1回だけ 2ダメージ'], ['panda', 'enban', 't_spin', 'マイペース', 'まちがえても コンボが 0に ならない（1へる だけ）'], ['gori', 'placchi', 't_fist', 'ばかぢから', 'さいしょの 正解は 2ダメージ']].forEach(([k, as, ic, name, d]) => TOKU[k] = { as, ic, name, d });

// ---------- 秘密の コード（領域ごとに 1つ・3けた。先生だけが 知っている）----------
const MN_C = [11285, 21545, 31065, 10171, 35675, 19924], mnCode = i => String((MN_C[i] - i * 11) / 37), MN_ALL = 271987;   // ぜんぶ ひらく コード（先生用）
const mnS = () => S.mn = S.mn || { open: [], s: {} }, mnOf = i => mnS().s[i] || (mnS().s[i] = { st: 'q', i: 0, ng: [], ok: 0 }), mnOpenQ = i => mnS().open.includes(i);
const mnPass = i => !!(mnS().s[i] && mnS().s[i].pass), mnDue = i => { const s = mnS().s[i]; return s && s.pass && !s.keep && s.st === 'done' && daysSince(s.pass) >= 3; };
const mnArea = a => MQ.SEC.map((s, i) => s.a === a ? i : -1).filter(i => i >= 0);
function mnTag(i) { if (!mnOpenQ(i)) return '<em>🔒</em>'; const s = mnS().s[i]; if (!s) return '<em class="n">はじめる ▶</em>'; if (mnDue(i)) return '<em class="d">たしかめ ▶</em>'; return s.st === 'done' ? `<em class="p">合格${s.keep ? ' ⭐' : ''}</em>` : `<em class="d">${{ q: `① ${s.i} / ${MQ.SEC[i].q.length}`, ex: '② 解説', sim: '③ 類似問題', chal: 'ちょうせん' }[s.st]} ▶</em>`; }
function manabiTop() {
  window.scrollTo(0, 0); BT = null; MN = null; const P6 = MQ.AREA;
  $('#app').innerHTML = `<div class="scr paper">${head('じゅぎょうモード')}
    <div class="card"><b>🔑 先生の 秘密の コード</b><div class="mnkey"><input class="tx" id="mnc" inputmode="numeric" maxlength="6" placeholder="コード" autocomplete="off"><button class="btn y" onclick="mnUnlock()">ひらく</button></div><div class="sub">コードを 入れると、その 領域が できるように なる。とちゅうで やめても つづきから できるよ。</div></div>
    ${P6.map((A, a) => { const l = mnArea(a), ok = l.every(mnPass); return `<div class="card mnar" style="border-left:9px solid ${A.c}"><div class="mnh"><b>${a + 1}　${A.n}</b><span class="mng${ok ? ' on' : ''}">${ok ? monSvg(A.k, 2, { size: 54 }) : monSvg(A.k, 2, { size: 54, sh: true })}</span></div>${l.map((i, j) => `<button class="mnu${mnOpenQ(i) ? '' : ' lk'}" onclick="${mnOpenQ(i) ? `mnGo(${i})` : `toast('先生の コードを 入れると ひらくよ')`}"><span>${j + 1}　${MQ.SEC[i].n}<small>教科書 p.${MQ.SEC[i].p}　${MQ.SEC[i].q.length}問</small></span>${mnTag(i)}</button>`).join('')}</div>`; }).join('')}
    <div class="card"><b>もらえる カズモン</b><div class="sub">はじめて 合格 … サンパンダ／領域を ぜんぶ 合格 … その 領域の カズモン／6つの 領域 ぜんぶ … ゴリトン</div></div></div>`;
  $('#mnc').onkeydown = e => { if (e.key === 'Enter') mnUnlock(); };
}
function mnUnlock() {
  const v = $('#mnc').value.trim().replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)); if (!v) return toast('コードを 入れてね');
  if (+v * 37 === MN_ALL) { mnS().open = MQ.SEC.map((_, i) => i); save(); sfx('win'); toast('ぜんぶの 小単元が ひらいた！'); return manabiTop(); }
  const a = MQ.AREA.findIndex((_, j) => mnCode(j) === v); if (a < 0) { sfx('miss'); return toast('コードが ちがうよ。先生に たしかめてね'); }
  mnArea(a).forEach(i => { if (!mnOpenQ(i)) mnS().open.push(i); }); save(); sfx('sp'); toast(`「${MQ.AREA[a].n}」が ひらいた！`); manabiTop(); const el = document.querySelectorAll('.mnar')[a]; if (el) el.scrollIntoView({ block: 'center' });
}

// ---------- 学習の ながれ ----------
let MN = null;   // { i: 小単元, q: いまの 問題 }
const mnBar = n => `<div class="mnst">${['① 教科書', '② 解説', '③ 類題 3問', '合格'].map((t, i) => `<i class="${i < n ? 'ok' : i === n ? 'on' : ''}">${t}</i>`).join('')}</div>`;
const mnTop = (i, r = '') => `<div class="mnhd"><button class="btn wh" onclick="manabiTop()">とちゅうで やめる</button><b>${MQ.SEC[i].n}</b><span>${r}</span></div>`;
const mnAsk = (q, fn) => { BT = { q, wait: false, ngs: true, test: true, mn: true, answer: fn }; inReset(q); }, mnAns = q => fr(Array.isArray(q.a) ? q.a.join('：') : q.a) + (q.u ? `<small> ${q.u}</small>` : '');
const mnV = v => Array.isArray(v) ? v.join('：') : v;
const mnHow = (q, hi) => spkHow(q, hi);   // 解説は 自分の モンスターが する
function mnGo(i) {
  const s = mnOf(i); MN = { i }; window.scrollTo(0, 0); if (mnDue(i)) return mnKeep(i);
  if (s.st === 'q') return mnQ(); if (s.st === 'ex') return mnEx(); if (s.st === 'sim') return mnSim(); if (s.st === 'chal') return mnChal(); mnDone(i);
}
// ① 教科書の 問題（○×は さいごに まとめて）
function mnQ() {
  const i = MN.i, s = mnOf(i), sec = MQ.SEC[i]; if (s.i >= sec.q.length) return mnRes(); const [no, k, f] = sec.q[s.i];
  if (!MN.q || MN.at !== s.i) { MN.q = f(); MN.at = s.i; } mnAsk(MN.q, mnQA);
  $('#app').innerHTML = `<div class="scr mn">${mnTop(i, `${s.i + 1} / ${sec.q.length}`)}${mnBar(0)}<div class="bar mnp"><i style="width:${s.i / sec.q.length * 100}%"></i></div>
    <div class="qcard mnq"><div class="unit">教科書 p.${sec.p}　${no}</div>${fr(MN.q.q)}</div><div id="inp">${inHtml(MN.q)}</div>
    <div class="row mnf">${s.i ? '<button class="btn wh" onclick="mnBack()">◀ まえの 問題</button>' : ''}<button class="btn wh" onclick="mnSkip()">まだ わからない</button></div><p class="sub" style="text-align:center">○×は、ぜんぶ 解いてから まとめて 出るよ</p></div>`;
}
function mnQA(ok, q, v) { const s = mnOf(MN.i), [no, k] = MQ.SEC[MN.i].q[s.i]; if (!v) v = mnV(BT.lastAns); rec(MQ.AREA[MQ.SEC[MN.i].a].d, ok); if (ok) s.ok++; else s.ng.push({ at: s.i, no, k, v, q: { q: q.q, a: q.a, u: q.u, t: q.t, o: q.o, strict: q.strict, h: q.h } }); s.i++; MN.q = null; save(); sfx('go'); mnQ(); window.scrollTo(0, 0); }
function mnSkip() { mnQA(false, MN.q, '（まだ わからない）'); }
function mnBack() { const s = mnOf(MN.i); if (!s.i) return; s.i--; const l = s.ng[s.ng.length - 1]; if (l && l.at === s.i) s.ng.pop(); else s.ok = Math.max(0, s.ok - 1); MN.q = null; save(); mnQ(); }
function mnRes() {
  const i = MN.i, s = mnOf(i), sec = MQ.SEC[i], n = sec.q.length, ks = [...new Set(s.ng.map(x => x.k))]; BT = null; window.scrollTo(0, 0); s.wk = [...new Set([...(s.wk || []), ...ks])]; if (s.first == null) s.first = s.ok; save(); sfx(s.ng.length ? 'go' : 'win');
  $('#app').innerHTML = `<div class="scr mn">${mnTop(i)}${mnBar(s.ng.length ? 1 : 3)}<div class="card" style="text-align:center"><b style="font-size:22px">${n}問中 <span style="font-size:40px;color:#2B5FD0">${s.ok}</span>問 正解！</b><p>${s.ng.length ? `まちがえた ${s.ng.length}問が、つぎに できるように なる ところ。` : 'ぜんぶ 正解！ すごい！'}</p></div>
    <div class="card mnlst">${sec.q.map(([no], j) => { const b = s.ng.some(x => x.at === j); return `<span class="${b ? 'x' : 'o'}">${no}<b>${b ? '✕' : '○'}</b></span>`; }).join('')}</div>${ks.length ? `<div class="card"><b>れんしゅうする ところ</b><p style="margin:4px 0">${ks.map(k => MQ.S[k].n).join('、')}</p></div>` : ''}${sec.memo ? `<div class="card"><b>✏️ ノートで</b><p style="margin:4px 0">${sec.memo}</p></div>` : ''}
    ${s.ng.length ? nextBtn('mnToEx()', '② 解説を 見る ▶') : nextBtn('mnToChal()', 'ちょうせん問題 3問 ▶')}</div>`;
}
function mnToEx() { const s = mnOf(MN.i); s.st = 'ex'; s.ex = 0; s.pk = []; save(); mnEx(); }
function mnToChal() { const s = mnOf(MN.i); s.st = 'chal'; s.c = 0; save(); mnChal(); }
// ② 解説：読む → 自分で もう一度 解けたら つぎへ
function mnEx(tryIt) {
  const i = MN.i, s = mnOf(i), x = s.ng[s.ex]; if (!x) return s.pk ? mnFin() : mnToSim(); window.scrollTo(0, 0); const q = x.q;
  if (!tryIt) { BT = null; $('#app').innerHTML = `<div class="scr mn">${mnTop(i, `${s.ex + 1} / ${s.ng.length}`)}${mnBar(1)}<div class="qcard mnq"><div class="unit">教科書 p.${MQ.SEC[i].p}　${x.no}　「${MQ.S[x.k].n}」</div>${fr(q.q)}</div>
    <div class="mncmp"><div class="x"><small>きみの 答え</small><b>${fr(esc(mnV(x.v)))}</b></div><div class="o"><small>正しい 答え</small><b>${mnAns(q)}</b></div></div>
    <div id="mnspk"></div></div>`; spkPlay('mnspk', spkLines(q), nextBtn('mnEx(true)', 'わかった！ 自分で 解いてみる')); return; }
  const q2 = Object.assign({}, q); if (q.t === 'choice') q2.o = shuf(q.o); mnAsk(q2, ok => { if (!ok) { sfx('miss'); toast('おしい！ もう一度 とき方を 見よう'); return mnEx(); } sfx('hit'); const pn = (s.pk || []).includes(x.k); toast(pn ? '○ できた！' : '○ できた！ つぎは 類題を 3問 つづけて 正解しよう', 2600); s.ex++; if (pn) { save(); return mnEx(); } s.st = 'sim'; s.sk = [{ k: x.k, n: 0, f: 0, l: -1 }]; save(); mnSim(); });
  $('#app').innerHTML = `<div class="scr mn">${mnTop(i, `${s.ex + 1} / ${s.ng.length}`)}${mnBar(1)}<div class="qcard mnq"><div class="unit">とき方を 思い出して、もう一度！</div>${fr(q.q)}</div><div id="inp">${inHtml(q2)}</div><div class="row mnf"><button class="btn wh" onclick="mnEx()">とき方を もう一度 見る</button></div></div>`;
}
function mnToSim(ks) { const s = mnOf(MN.i); s.st = 'sim'; s.sk = (ks || [...new Set(s.ng.map(x => x.k))]).map(k => ({ k, n: 0, f: 0, l: -1 })); save(); mnSim(); }
// ③ 類題：まちがえた 問題ごとに、にた 問題を 3問 つづけて 正解しないと 先へ 進めない（同じ 型は 1回 合格すれば よい）
const MNN = 3;
function mnSim() {
  const i = MN.i, s = mnOf(i), x = s.sk.find(z => z.n < MNN); if (!x) { s.pk = [...new Set([...(s.pk || []), ...s.sk.map(z => z.k)])]; if (s.ng[s.ex]) { s.st = 'ex'; save(); return mnEx(); } return mnFin(); } const g = MQ.S[x.k].g, dn = s.sk.filter(z => z.n >= MNN).length, left = s.ng.slice(s.ex).length;
  let j; do j = Math.floor(Math.random() * g.length); while (g.length > 1 && j === x.l); x.l = j; const q = g[j](); window.scrollTo(0, 0);
  mnAsk(q, ok => { rec(MQ.AREA[MQ.SEC[i].a].d, ok); BT.wait = true; const v = mnV(BT.lastAns); if (ok) x.n++; else { x.n = 0; x.f++; } save(); sfx(ok ? 'hit' : 'miss'); const fin = x.n >= MNN;
    $('#inp').innerHTML = `<div class="card mnr ${ok ? 'o' : 'x'}"><b>${ok ? (fin ? `○ 3問 れんぞく 正解！ 「${MQ.S[x.k].n}」 合格！` : `○ 正解！ あと ${MNN - x.n}問 つづけよう`) : `✕ 正しい 答えは ${mnAns(q)}`}</b>${ok ? '' : `<div class="sub">きみの 答え：${fr(esc(v))}　／　また 1問目から 3問 つづけよう</div>${mnHow(q)}${x.f >= 3 ? '<p class="mnask">🙋 先生や 友だちに「どう 考えるの？」と 聞いてみよう。聞くのも 大事な 学び方だよ。</p>' : ''}`}</div>${nextBtn('mnSim()', fin && dn + 1 >= s.sk.length ? (left ? 'つぎの まちがい直しへ ▶' : '合格！ ▶') : 'つぎの 問題 ▶')}`; if ($('#mnsk')) $('#mnsk').innerHTML = mnDots(x); });
  $('#app').innerHTML = `<div class="scr mn">${mnTop(i, left ? `あと ${left}問 直す` : s.sk.length > 1 ? `${dn + 1} / ${s.sk.length}` : '')}${mnBar(2)}<div class="mnsk"><b>${MQ.S[x.k].n}</b><span id="mnsk">${mnDots(x)}</span></div><div class="qcard mnq">${fr(q.q)}</div><div id="inp">${inHtml(q)}</div></div>`;
}
const mnDots = x => `3問 つづけて 正解で 合格　${[0, 1, 2].map(k => `<i class="${x.n > k ? 'on' : ''}"></i>`).join('')}`;
// ぜんぶ 正解した 子の ちょうせん問題（中学入試・応用。まちがえても 合格）
function mnChal() {
  const i = MN.i, s = mnOf(i); if (s.c >= 3) return mnFin(); const us2 = MQ.SEC[i].u.map(U).filter(u => u && u.chal && u.chal.length), u = PK(us2), q0 = GEN[PK(u.chal)](), q = Object.assign({}, q0, { h: [].concat(q0.h || '答えを たしかめよう。') }); window.scrollTo(0, 0);
  mnAsk(q, ok => { rec(MQ.AREA[MQ.SEC[i].a].d, ok); BT.wait = true; s.c++; save(); sfx(ok ? 'win' : 'miss'); $('#inp').innerHTML = `<div class="card mnr ${ok ? 'o' : 'x'}"><b>${ok ? '○ すごい！ 正解！' : `✕ 答えは ${mnAns(q)}`}</b>${mnHow(q)}</div>${nextBtn('mnChal()', s.c >= 3 ? 'おわり！ ▶' : 'つぎの 問題 ▶')}`; });
  $('#app').innerHTML = `<div class="scr mn">${mnTop(i, `${s.c + 1} / 3`)}${mnBar(3)}<div class="qcard mnq"><div class="unit">🔥 ちょうせん問題</div>${fr(q.q)}</div><div id="inp">${inHtml(q)}</div></div>`;
}
// 3日後の たしかめ：ヒントなしで 1問ずつ
function mnKeep(i) {
  const s = mnOf(i), all = [...new Set(MQ.SEC[i].q.map(x => x[1]))]; if (!MN.kp) MN.kp = { l: shuf([...new Set([...(s.wk || []), ...shuf(all)])].slice(0, 5)), j: 0, ng: [] }; const K = MN.kp; window.scrollTo(0, 0);
  if (K.j >= K.l.length) { if (K.ng.length) { s.pass = today(); toast('わすれかけて いた ところを、もう一度 れんしゅうしよう', 3500); return mnToSim(K.ng); } s.keep = today(); S.coin = coinS() + 20; save(); sfx('win'); BT = null; const d = pop(`<div style="font-size:70px">⭐</div><b style="font-size:24px">しっかり 身に ついた！</b><p>「${MQ.SEC[i].n}」に 金の ★。🪙 カズコイン +20</p><button class="btn y" style="width:100%">やったね！</button>`, 'plus'); d.querySelector('.btn').onclick = () => { d.remove(); manabiTop(); }; return manabiTop(); }
  const k = K.l[K.j], g = MQ.S[k].g, q = PK(g)(); mnAsk(q, ok => { rec(MQ.AREA[MQ.SEC[i].a].d, ok); BT.wait = true; if (!ok) K.ng.push(k); K.j++; sfx(ok ? 'hit' : 'miss'); $('#inp').innerHTML = `<div class="card mnr ${ok ? 'o' : 'x'}"><b>${ok ? '○ おぼえて いた！' : `✕ 答えは ${mnAns(q)}`}</b>${ok ? '' : mnHow(q)}</div>${nextBtn(`mnKeep(${i})`, 'つぎへ ▶')}`; });
  $('#app').innerHTML = `<div class="scr mn">${mnTop(i, `${K.j + 1} / ${K.l.length}`)}<div class="mnsk"><b>⏰ 数日後の たしかめ</b><span>ヒントなし</span></div><div class="qcard mnq">${fr(q.q)}</div><div id="inp">${inHtml(q)}</div></div>`;
}
// 合格：プレゼント
function mnFin() {
  const i = MN.i, s = mnOf(i), first = !s.done1, a = MQ.SEC[i].a, got = []; BT = null; s.st = 'done'; s.pass = today(); s.done1 = 1; s.sk = null;
  if (first) { S.coin = coinS() + 20; giveExp(lead(), 60); }
  const add = k => { if (addMon(k)) got.push(k); }; add('panda'); if (mnArea(a).every(mnPass)) add(MQ.AREA[a].k); if (MQ.SEC.every((_, j) => mnPass(j))) add('gori'); s.ng = []; save(); sfx('win'); mnDone(i, got, first);
}
function mnDone(i, got = [], first) {
  const s = mnOf(i), sec = MQ.SEC[i], a = sec.a, left = mnArea(a).filter(j => !mnPass(j)).length; window.scrollTo(0, 0); BT = null; if (got.length) got.forEach(k => markSeen(k, 2));
  $('#app').innerHTML = `<div class="scr winbg" style="text-align:center"><div class="wword" style="font-size:54px">${got.length ? 'CLEAR!' : '合格！'}</div><p style="font-weight:800;font-size:19px">「${sec.n}」に 合格${s.keep ? '（身に ついた ⭐）' : ''}</p>
    ${got.map(k => `<div class="mnget"><i class="evray"></i><div>${monSvg(k, 2, { size: 210, cls: 'bob' })}</div><b>${MON[k].name[2]}</b>が なかまに なった！<small>${ZTXT[k][2]}</small></div>`).join('')}${got.length ? '' : `<div style="display:flex;justify-content:center;align-items:flex-end">${S.av ? trainerSvg(S.av, { size: 120, pose: 'throw' }) : ''}${mDraw(lead(), 160)}</div>`}
    ${first ? '<p>🪙 カズコイン +20　✨ けいけんち +60</p>' : ''}<div class="dark" style="text-align:left"><b>${left ? `「${MQ.AREA[a].n}」は あと ${left}つで ぜんぶ 合格` : `「${MQ.AREA[a].n}」は ぜんぶ 合格！`}</b><div class="sub" style="color:#C9D4FF">3日後に「たしかめ」が 出るよ。できたら 金の ★</div></div>
    ${nextBtn('manabiTop()', '小単元の 一覧へ ▶')}<button class="btn wh" style="width:100%;margin-top:10px" onclick="mnMore(${i})">この 小単元の 類似問題を もっと 解く</button></div>`;
}
function mnMore(i) { MN = { i, kp: null }; const all = [...new Set(MQ.SEC[i].q.map(x => x[1]))]; mnOf(i); mnToSim(shuf(all).slice(0, 4)); }
// 先生に 出す（授業モードから そのまま Forms へ）
{ const _mt = manabiTop; manabiTop = function () { _mt.apply(this, arguments); if (S.party.length) $('#app .scr').insertAdjacentHTML('beforeend', `<div class="card" style="text-align:center"><b>📮 きょうの 学習を 先生に 出す</b><div class="sub">コードが 入った フォームが ひらく。「送信」を おすだけ。</div><button class="btn y" style="width:100%;margin-top:6px" onclick="kzOpenForm(makeCode())">フォームを ひらく</button></div>`); }; }
{ const _home = home; home = function () { const r = _home.apply(this, arguments), p = $('.homescr .msrow'); if (p) { const n = MQ.SEC.filter((_, i) => mnPass(i)).length, due = MQ.SEC.some((_, i) => mnDue(i)); p.insertAdjacentHTML('beforebegin', `<button class="mscd mncd" onclick="manabiTop()"><span style="font-size:32px;flex:none">📖</span><span><b>じゅぎょうモード</b><small>${due ? '⏰ 「たしかめ」が 出ているよ！' : `算数の しあげ　合格 ${n} / ${MQ.SEC.length}`}</small></span><b>▶</b></button>`); } return r; }; }

{ const _cr = comboRec; comboRec = function (ok) { if (BT && BT.mn) return; return _cr(ok); }; }   // 授業モードでは ○×が わかる コンボを 出さない

// ---------- 一時停止（時間も 止まる。問題は かくす）----------
let PZ = null;
function pauseGo() {
  if (PZ || !BT && !DJ) return; let last = Date.now(); const sh = () => { const n = Date.now(), dt = n - last; last = n; if (BT && BT.t0) BT.t0 += dt; if (BT && BT.qt0) BT.qt0 += dt; if (typeof DJ !== 'undefined' && DJ && DJ.t0) DJ.t0 += dt; };
  const d = document.createElement('div'); d.className = 'pzov'; d.innerHTML = `<div><div style="font-size:64px">⏸</div><b>一時停止中</b><p>時間も 止まっているよ。問題は かくれているよ。</p><button class="btn y">つづける ▶</button></div>`; document.body.appendChild(d);
  PZ = { iv: setInterval(sh, 40) }; d.querySelector('.btn').onclick = () => { sh(); clearInterval(PZ.iv); PZ = null; d.remove(); };
}
const pzBtn = () => { const r = $('.bt>.row'); if (r && !$('.pzb')) r.firstElementChild.insertAdjacentHTML('afterend', '<button class="btn wh pzb" aria-label="一時停止" onclick="pauseGo()">⏸</button>'); };
{ const _db = drawBattle; drawBattle = function () { const r = _db.apply(this, arguments); if (!(typeof AB !== 'undefined' && AB)) pzBtn(); return r; }; }
{ const _dd = dojoDraw; dojoDraw = function () { const r = _dd.apply(this, arguments); pzBtn(); return r; }; }

// ---------- 先生用：コード一覧・つまずき 一覧・クラス対ボス ----------
function mnCodes() { window.scrollTo(0, 0); $('#app').innerHTML = `<div class="scr paper">${head('授業モードの コード（先生用）', 'vsTop()')}<div class="card"><b>子どもに 見せないで ください</b><div class="stbl"><table><tr><th>領域</th><th>ひらく 小単元</th><th>問題</th><th>コード</th></tr>${MQ.AREA.map((A, a) => { const l = mnArea(a).map(i => MQ.SEC[i]); return `<tr><td style="text-align:left">${a + 1}　${A.n}</td><td style="text-align:left">${l.map(s => `${s.n}（p.${s.p}）`).join('<br>')}</td><td>${l.reduce((x, s) => x + s.q.length, 0)}</td><td><b style="font-size:24px">${mnCode(a)}</b></td></tr>`; }).join('')}<tr><td colspan="3" style="text-align:left">ぜんぶ ひらく（先生の ためし用）</td><td><b style="font-size:20px">${MN_ALL / 37}</b></td></tr></table></div></div><button class="btn wh noprint" onclick="window.print()">印刷</button></div>`; }
{ const _vt = vsTop; vsTop = function () { _vt.apply(this, arguments); const s = $('#app .scr'); if (s) s.insertAdjacentHTML('beforeend', `<div class="dark"><b>📖 授業モード（先生用）</b><div class="sub">領域を ひらく コードと、みんなで たたかう「クラス対ボス」。</div><button class="btn nv" style="margin-top:6px" onclick="teacherGate(mnCodes)">コード一覧</button> <button class="btn nv" style="margin-top:6px" onclick="teacherGate(bossTop)">クラス対ボス</button></div>`); }; }
{ const _sm = senseiMake; senseiMake = function () { _sm.apply(this, arguments); const out = $('#sout'); if (!out) return; const ps = kzPick($('#scodes').value).list.map(x => x.p).filter(p => p.mn); if (!ps.length) return; const N = ps.length, nos = l => l.map(p => p.no || p.nick).join('・');
  const cnt = MQ.KEYS.map((k, i) => [k, ps.filter(p => p.mn.wk[i])]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length);
  const act = MQ.SEC.map((s, i) => [s, i]).filter(([, i]) => ps.some(p => p.mn.st[i]));
  out.insertAdjacentHTML('beforeend', `<div class="card"><b>📖 授業モードの すすみ</b>（${N}人）${act.length ? `<div class="stbl"><table><tr><th>小単元</th><th>合格</th><th>身についた⭐</th><th>とちゅう（番号）</th><th>まだ（番号）</th></tr>${act.map(([s, i]) => `<tr><td style="text-align:left">${s.n}</td><td>${ps.filter(p => p.mn.st[i] >= 2).length}</td><td>${ps.filter(p => p.mn.st[i] === 3).length}</td><td style="text-align:left">${nos(ps.filter(p => p.mn.st[i] === 1))}</td><td style="text-align:left">${nos(ps.filter(p => !p.mn.st[i]))}</td></tr>`).join('')}</table></div>` : '<p class="sub">まだ だれも はじめて いません。</p>'}</div>
    ${cnt.length ? `<div class="card"><b>まちがいが 多い ところ</b><span class="sub">　教科書の 問題で 1回でも まちがえた 人数。上から 全体で 取り上げる めやす</span>${cnt.slice(0, 15).map(([k, l]) => `<div class="mnwk"><div><b>${MQ.S[k].n}</b><small>${MQ.SEC.find(s => s.q.some(q => q[1] === k)).n}　番号：${nos(l)}</small></div><div class="bar"><i style="width:${l.length / N * 100}%"></i></div><b>${l.length}人</b></div>`).join('')}<button class="btn y noprint" style="width:100%" onclick="bossTop(['${cnt.slice(0, 6).map(x => x[0]).join("','")}'])">この 問題で クラス対ボス ▶</button></div>` : ''}`); }; }
let BS = null;
function bossTop(ks) {
  window.scrollTo(0, 0); BT = null; BS = { ks: Array.isArray(ks) ? ks : null, sec: 0, g: 6, n: 8 }; bossSet();
}
function bossSet(k, v) { if (k) { BS[k] = v; if (k === 'sec') BS.ks = null; } const y = scrollY, seg = (key, l, f = x => x) => `<div class="mnseg">${l.map(x => `<button class="${BS[key] === x ? 'on' : ''}" onclick="bossSet('${key}',${x})">${f(x)}</button>`).join('')}</div>`;
  $('#app').innerHTML = `<div class="scr paper">${head('クラス対ボス（先生用）', 'vsTop()')}<div class="card"><b>あそび方</b><p style="margin:4px 0">大型画面に 問題を 出す。はんで 考えて ノートに 答えを 書く → 答え合わせ → 正解した はんを おして「こうげき！」。ぜんぶの はんが 正解すると 大ダメージ。</p></div>
    <div class="card"><b>問題</b>${BS.ks ? `<p>まちがいが 多い ところ：${BS.ks.map(x => MQ.S[x].n).join('、')}</p>` : ''}<select class="tx" onchange="bossSet('sec',+this.value)">${BS.ks ? '<option>（まちがいが 多い ところから）</option>' : ''}${MQ.SEC.map((s, i) => `<option value="${i}"${!BS.ks && BS.sec === i ? ' selected' : ''}>${s.n}（p.${s.p}）</option>`).join('')}</select></div>
    <div class="card"><b>はんの 数</b>${seg('g', [2, 3, 4, 5, 6, 7, 8, 9])}<b>問題の 数</b>${seg('n', [5, 8, 10, 12])}</div>${nextBtn('bossGo()', 'たたかう！')}</div>`; window.scrollTo(0, k ? y : 0); }
function bossGo() { const ks = shuf(BS.ks || [...new Set(MQ.SEC[BS.sec].q.map(x => x[1]))]); BS.max = BS.hp = Math.round(BS.g * BS.n * .7); BS.i = 0; BS.key = PK(['mugen', 'pai', 'naga', 'kachi', 'ginga', 'gori']); BS.qs = Array.from({ length: BS.n }, (_, i) => { const g = MQ.S[ks[i % ks.length]].g; return Object.assign(PK(g)(), { nm: MQ.S[ks[i % ks.length]].n }); }); bossDraw(); }
function bossDraw(show) {
  const q = BS.qs[BS.i]; BS.on = BS.on && show ? BS.on : new Set(); BT = null;
  $('#app').innerHTML = `<div class="bos"><div class="bosl"><div class="bosn"><b>${MON[BS.key].name[2]}</b><span>HP ${BS.hp} / ${BS.max}</span></div><div class="bosh"><i style="width:${BS.hp / BS.max * 100}%"></i></div><div class="bosm" id="bosm">${monSvg(BS.key, 2, { size: '100%', cls: 'bob', style: 'width:100%;height:100%' })}</div></div>
    <div class="bosr"><div class="bosq"><small>だい${BS.i + 1}問 / ${BS.n}　${q.nm}</small><div>${fr(q.q)}</div>${q.t === 'choice' ? `<div class="boso">${q.o.map((o, i) => `<span>${'①②③④⑤⑥'[i]} ${fr(o)}</span>`).join('')}</div>` : ''}${show ? `<div class="bosa">答え　<b>${mnAns(q)}</b></div>${mnHow(q)}` : ''}</div>
      ${show ? `<p style="margin:6px 0;font-weight:800">正解した はんを おしてね</p><div class="bosg">${Array.from({ length: BS.g }, (_, i) => `<button data-g="${i}" onclick="bossG(${i})">${i + 1}はん</button>`).join('')}</div>${nextBtn('bossHit()', '⚔️ こうげき！')}` : nextBtn('bossDraw(true)', '答え合わせ')}<button class="link" onclick="if(confirm('おわる？'))bossTop()">おわる</button></div></div>`;
}
function bossG(i) { BS.on.has(i) ? BS.on.delete(i) : BS.on.add(i); document.querySelector(`.bosg [data-g="${i}"]`).classList.toggle('on', BS.on.has(i)); }
function bossHit() {
  const n = BS.on.size, all = n === BS.g, dm = all ? Math.round(n * 1.5) : n, m = $('#bosm'); if (!m || BS.busy) return; BS.busy = 1; const snd = k => { try { if (S.snd !== false) tkSnd(k); } catch (e) { } };
  BS.hp = Math.max(0, BS.hp - dm); const hit = i => { if (i >= n) return setTimeout(end, 700); snd('hit'); m.classList.remove('shk'); void m.offsetWidth; m.classList.add('shk'); m.insertAdjacentHTML('beforeend', `<span class="bosf" style="left:${20 + Math.random() * 60}%;top:${15 + Math.random() * 55}%">💥</span>`); setTimeout(() => hit(i + 1), 170); };
  const end = () => { m.insertAdjacentHTML('beforeend', `<span class="bosd">${dm ? '−' + dm : 'MISS'}</span>`); const h = $('.bosh i'); if (h) h.style.width = BS.hp / BS.max * 100 + '%'; const t = $('.bosn span'); if (t) t.textContent = `HP ${BS.hp} / ${BS.max}`; snd(all ? 'boom' : dm ? 'slam' : 'dodge'); if (all) bigWord('全員 正解！', '#FFB000'); setTimeout(() => { BS.busy = 0; BS.i++; BS.on = null; if (BS.hp <= 0 || BS.i >= BS.n) return bossEnd(); bossDraw(); }, 1500); };
  if (all && n) snd('charge'); hit(0);
}
function bossEnd() { const w = BS.hp <= 0; if (S.snd !== false) sfx(w ? 'win' : 'lose'); $('#app').innerHTML = `<div class="scr winbg" style="text-align:center"><div class="${w ? 'wword' : 'lword'}">${w ? 'クラスの 勝ち！' : 'おしい！'}</div><div style="margin:20px auto;width:260px${w ? ';transform:rotate(180deg);filter:grayscale(.6)' : ''}">${monSvg(BS.key, 2, { size: 260 })}</div><p style="font-size:22px;font-weight:800">${w ? `${MON[BS.key].name[2]}を たおした！` : `のこり HP ${BS.hp}。つぎは たおせる！`}</p>${nextBtn('bossTop()', 'もう一度')}<button class="btn wh" style="width:100%;margin-top:10px" onclick="vsTop()">おわる</button></div>`; }
