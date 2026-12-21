// ===== カズモン：苦手道場（まちがえた 問題の 型を あつめて、数を かえて もう一度）=====
//  記録するのは 問題の「型」（GEN の 名前・計算道場の 段）だけ。
//  くり返しの 間を あける：その日 → 1日後 → 3日後 → 7日後 に 正解で「こくふく」。
//  ときどき：見積もり（3問に 1回）・まちがいの 種類（同じ 型を 2回 つづけて まちがえた とき）。
//  まちがえた とき：筆算の 途中。正解の あと：たしかめ（ひき算・わり算）。ときどき：工夫して 計算。

// 問題に 型の 名前を つける（GEN の どの 関数で 作ったか）
for (const k in GEN) { const f = GEN[k]; GEN[k] = function () { const q = f.apply(this, arguments); if (q && typeof q === 'object' && !q._g) q._g = k; return q; }; }

const NG_GAP = [0, 1, 3, 7];   // st=1,2,3 の あとに あける 日数
const ERR_NM = ['くり上がり・くり下がり', '小数点の いち', '計算の じゅんじょ', '分数（通分・約分・逆数）'];
const ERR_TIP = ['くり上がり・くり下がりを わすれて いないかな？ 1つの 位ずつ たしかめよう。', '小数点の いちが ずれて いないかな？ 見積もりで 大きさを たしかめよう。',
  'かけ算・わり算を 先に 計算するよ。かっこが あれば かっこが いちばん 先。', '分母を そろえたかな？ わり算は 逆数を かけるよ。さいごに 約分も わすれずに。'];
const ngS = () => { S.ng = S.ng || {}; S.ngX = S.ngX || { kok: 0, medal: 0, err: [0, 0, 0, 0], day: '' }; return S.ng; };
const dayAdd = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const ngKey = q => q._b != null ? 'dj:' + q._b : q._g && GEN[q._g] ? q._g : null;
const ngLabel = q => q._b != null ? `計算道場・${dBand(q._b)}` : q._u ? q._u.name : '算数';
const ngDue = () => Object.entries(ngS()).filter(([, e]) => e.due <= today()).map(([k]) => k);

// 数に なおす（3/4・1と3/4・2.5）
function ngVal(s) { s = String(s).split('|')[0].trim(); let m;
  if ((m = s.match(/^(\d+)と(\d+)\/(\d+)$/))) return +m[1] + m[2] / m[3];
  if ((m = s.match(/^(-?\d+)\/(\d+)$/))) return m[1] / m[2];
  return /^-?[\d.]+$/.test(s) ? +s : NaN; }
const ngPlain = q => String(q.q).replace(/<span class="n">(\d+)<\/span><span class="d">(\d+)<\/span>/g, ' $1/$2 ').replace(/<[^>]+>/g, '').replace(/＝\s*$/, '').replace(/\s+/g, ' ').trim();
// 左から じゅんに 計算した 答え（計算の じゅんじょの まちがい さがし）
function ngLtoR(t) { if (/[()（）\/]/.test(t)) return NaN; const tk = t.split(' ').filter(Boolean); if (tk.length < 5) return NaN;
  let v = +tk[0]; for (let i = 1; i + 1 < tk.length; i += 2) { const y = +tk[i + 1], o = tk[i]; v = o === '＋' ? v + y : o === '−' ? v - y : o === '×' ? v * y : o === '÷' ? v / y : NaN; } return v; }
// まちがいの 種類（わからなければ -1）
function ngKind(q, ans) {
  if (q.t === 'choice' || Array.isArray(q.a)) return -1;
  const c = ngVal(q.a), a = ngVal(ans), t = ngPlain(q); if (isNaN(c) || isNaN(a) || a === c) return -1;
  if (String(q.a).includes('/') || /\d\/\d/.test(t)) return 3;
  if (c !== 0) for (const r of [10, 100, 1000, .1, .01, .001]) if (Math.abs(a / c - r) < 1e-9) return 1;
  if (Math.abs(ngLtoR(t) - a) < 1e-9) return 2;
  const d = Math.abs(a - c); for (const p of [10, 100, 1000]) if (Math.abs(d - p) < 1e-9) return 0;
  return -1;
}
// どこでも：まちがえたら 記録（苦手道場の 中は べつに あつかう）
function ngRec(q, ok, ans) {
  if (typeof VS !== 'undefined' && VS && VS.mode === 'local' && VS.turn === 'B') return;
  const k = ngKey(q); if (!k) return; const N = ngS(), e = N[k];
  if (ok) { if (e) e.wc = 0; return; }
  const x = e || (N[k] = { lb: ngLabel(q), st: 0, due: today(), wc: 0, n: 0 });
  x.st = 0; x.due = today(); x.wc++; x.n++;
  const kd = ngKind(q, ans); if (kd >= 0) S.ngX.err[kd]++;
  const ks = Object.keys(N); if (ks.length > 40) { ks.sort((a, b) => N[a].n - N[b].n); delete N[ks[0]]; }
}
// はじめて ひらいた とき：つまずいて いる 単元から たねを まく
function ngSeed() { const N = ngS(); if (Object.keys(N).length || S.ngX.seeded) return; S.ngX.seeded = 1;
  UNITS.filter(u => stumble(us(u.id))).forEach(u => (u.norm || []).slice(0, 2).forEach(g => { if (GEN[g]) N[g] = { lb: u.name, st: 0, due: today(), wc: 0, n: 1 }; })); }
const ngGen = k => k.startsWith('dj:') ? dojoQ(+k.slice(3)) : Object.assign(GEN[k](), { _u: UNITS.find(u => (u.norm || []).includes(k) || (u.easy || []).includes(k) || (u.chal || []).includes(k) || (u.zk || []).includes(k)) });

// 工夫して 計算
function kufuQ() { const t = RND(0, 3), x = RND(3, 29);
  if (t === 0) return { q: `<div class="dq">25 × ${x} × 4 ＝</div>`, a: String(100 * x), kufu: '25 × 4 ＝ 100 を 先に 計算すると かんたん！' };
  if (t === 1) return { q: `<div class="dq">${x} × 99 ＝</div>`, a: String(99 * x), kufu: `${x} × 100 − ${x} と 考えると かんたん！` };
  if (t === 2) { const y = RND(11, 89); return { q: `<div class="dq">${y} ＋ ${x} ＋ ${100 - y} ＝</div>`, a: String(100 + x), kufu: `${y} ＋ ${100 - y} ＝ 100 を 先に！ 足す じゅんばんは かえて よい。` }; }
  const y = RND(2, 9); return { q: `<div class="dq">${x} × ${y} ＋ ${x} × ${10 - y} ＝</div>`, a: String(10 * x), kufu: `${x} × (${y} ＋ ${10 - y}) ＝ ${x} × 10 に まとめられる！` }; }
// 見積もり（3つから えらぶ）
function estQ(q) { const c = ngVal(q.a); if (q.t === 'choice' || isNaN(c) || c < 20 || String(q.a).includes('/')) return null;
  const p = Math.pow(10, Math.floor(Math.log10(c)) - 1), ap = Math.round(c / p) * p, o = shuf([ap, ap * 10, ap / 10]).map(v => `やく ${saN(saD(v, 3))}`);
  return { t: 'choice', q: `<div class="sub" style="margin-bottom:6px">まず 見積もり！ だいたい いくつ？</div>${q.q.replace('＝', '')}`, o, a: `やく ${saN(saD(ap, 3))}`, est: 1 }; }
// 筆算（たし算・ひき算・かけ算）：ちがう 位に 色
function hissan(q, ans) { const m = ngPlain(q).match(/^(\d+) ([＋−×]) (\d+)$/); if (!m || !/^\d+$/.test(String(ans))) return '';
  const c = String(q.a), a = String(ans), w = Math.max(m[1].length, m[3].length + 1, c.length, a.length) + 1, pad = s => s.padStart(w, ' ');
  const row = (s, cls) => `<div class="hs ${cls || ''}">${[...pad(s)].map(ch => `<i>${ch === ' ' ? '&nbsp;' : ch}</i>`).join('')}</div>`;
  const mine = [...pad(a)].map((ch, i) => `<i class="${ch !== pad(c)[i] ? 'bad' : ''}">${ch === ' ' ? '&nbsp;' : ch}</i>`).join('');
  return `<div class="hsbox"><div class="sub">ひっ算で たしかめよう（あかい 位が ちがう）</div>${row(m[1])}${row(m[2] + pad(m[3]).slice(1))}<div class="hsl"></div>${row(c, 'ok')}<div class="hs me">${mine}</div><div class="sub" style="text-align:right">上：正しい 答え　下：きみの 答え</div></div>`; }
// たしかめ（ひき算 → たし算、わり算 → かけ算）
function checkQ(q) { const m = ngPlain(q).match(/^(\d+) ([−÷]) (\d+)$/); if (!m) return null;
  return m[2] === '−' ? { q: `<div class="sub">たしかめ！ 答えに ひく数を たすと…</div><div class="dq">${q.a} ＋ ${m[3]} ＝</div>`, a: m[1], chk: 1 }
    : { q: `<div class="sub">たしかめ！ 答えに わる数を かけると…</div><div class="dq">${q.a} × ${m[3]} ＝</div>`, a: m[1], chk: 1 }; }

// ---------------- 画面 ----------------
let NG = null;
function nigateTop() {
  window.scrollTo(0, 0); BT = null; NG = null; ngSeed(); save();
  const N = ngS(), X = S.ngX, due = ngDue(), all = Object.keys(N);
  const lst = all.sort((a, b) => N[a].due.localeCompare(N[b].due)).slice(0, 12).map(k => { const e = N[k];
    return `<div class="ngrow"><span>${esc(e.lb)}</span><span class="ngst">${[1, 2, 3].map(i => `<i class="${e.st >= i ? 'on' : ''}"></i>`).join('')}</span><small>${e.due <= today() ? '<b>きょう</b>' : e.due.slice(5).replace('-', '/')}</small></div>`; }).join('');
  $('#app').innerHTML = `<div class="scr paper">${head('苦手<ruby>道場<rt>どうじょう</rt></ruby>')}
    <div class="card dj1"><div class="djf" style="background:#7A3FB0"><small>きょう</small><b>${due.length}</b><small>こ</small></div><div><b class="djb">${due.length ? 'きょうの ふくしゅう' : all.length ? 'きょうの ぶんは おわり！' : 'にがては まだ ないよ'}</b>
      <div class="sub">まちがえた 問題と にた 問題が 出るよ。時間は 気に しない。ゆっくり ていねいに。</div></div></div>
    <div class="card ngmed"><div><b>こくふく</b><span>${X.kok}</span></div><div><b>こくふくメダル</b><span>${X.medal}</span></div></div>
    ${X.medal >= 10 ? `<button class="btn y" style="width:100%;margin-bottom:10px" onclick="ngEgg()">🏅 メダル 10まいで 色違いの タマゴに こうかん</button>` : `<div class="sub" style="text-align:center;margin:-4px 0 10px">メダル 10まいで 色違いが かならず うまれる タマゴと こうかん できるよ（あと ${10 - X.medal}まい）</div>`}
    ${all.length ? `<div class="card"><b>にがての リスト</b><div class="sub">●●● が そろって もう一度 正解すると「こくふく！」（その日 → 1日後 → 3日後 → 7日後）</div>${lst}</div>` : ''}
    <div class="card"><b>ごほうび</b><div class="sub">5問中 4問 正解で クリア → けいけんち と こくふくメダル（1日 1まい）。<br>にがてを 1つ こくふくすると、つぎの 日まで 色違いの カズモンに 会いやすく なるよ。</div></div>
    ${all.length ? nextBtn('nigateGo()', due.length ? 'ふくしゅう する！' : 'もっと れんしゅう する') : nextBtn('dojoTop()', '計算道場へ')}</div>`;
}
function nigateGo() {
  const N = ngS(), due = ngDue().sort((a, b) => N[a].due.localeCompare(N[b].due)), rest = shuf(Object.keys(N).filter(k => !due.includes(k)));
  let list = [...due.slice(0, 5), ...rest].slice(0, 5); if (!list.length) return nigateTop();
  while (list.length < 5) list.push(list[list.length % Math.max(1, list.length)]);
  const kf = Math.random() < .4 ? RND(1, 4) : -1;
  NG = { list: list.map((k, i) => i === kf ? '@kufu' : k), i: 0, ok: 0, res: [], kok: [], est: 0 };
  BT = { ngs: 1, wait: false }; ngNext();
}
function ngNext() {
  if (NG.i >= NG.list.length) return ngEnd();
  const k = NG.list[NG.i], q = k === '@kufu' ? kufuQ() : ngGen(k); NG.cur = q; NG.key = k;
  const e = NG.i % 3 === 1 ? estQ(q) : null;
  NG.phase = e ? 'est' : 'q'; BT.q = e || q; BT.wait = false; BT.answer = ngAns; inReset(BT.q); ngDraw();
}
function ngDraw(extra) {
  $('#app').innerHTML = `<div class="bt dojo ngd${BT.q && IN && IN.mode === 'n' ? ' nomode' : ''}"><div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn wh" onclick="nigateTop()" style="padding:4px 14px;font-size:15px">やめる</button>
      <span class="btitle">苦手道場　${NG.key === '@kufu' ? '工夫して 計算' : esc((ngS()[NG.key] || {}).lb || '')}</span></div>
    <div class="dots">${NG.list.map((_, i) => `<i class="${NG.res[i] === true ? 'o' : NG.res[i] === false ? 'x' : i === NG.i ? 'now' : ''}"></i>`).join('')}</div>
    <div class="qcard djq">${fr(BT.q.q)}</div>${extra ? `<div class="card ngmsg">${extra}</div>` : ''}
    <div id="inp">${BT.wait ? '' : inHtml(BT.q)}</div></div>`;
}
const ngBtn = (lb = 'つぎへ ▶') => nextBtn('ngGoOn()', lb);
function ngGoOn() { NG.i++; ngNext(); }
function ngAns(ok, q) {
  const N = ngS(), k = NG.key, e = N[k];
  if (NG.phase === 'est') {   // 見積もり → 本番へ
    sfx(ok ? 'hit' : 'miss'); if (ok) NG.est++;
    NG.phase = 'q'; BT.q = NG.cur; inReset(BT.q); BT.wait = false;
    return ngDraw(ok ? '👍 見積もり ばっちり！ では 正しく 計算しよう。' : `見積もりは「${q.a}」くらい。では 計算しよう。`); }
  if (NG.phase === 'chk') { sfx(ok ? 'hit' : 'miss'); if (ok) giveExp(lead(), 2); BT.wait = true; ngDraw(`${ok ? '✅ たしかめ OK！ けいけんち +2' : `たしかめの 答えは ${q.a}。元の 数に もどるね。`}${ngBtn()}`); return; }
  // 本番
  const ans = inValue(); NG.res[NG.i] = ok; sfx(ok ? 'hit' : 'miss'); rec(q._u ? q._u.id[0] : 'A', ok); BT.wait = true;
  if (ok) {
    NG.ok++; const gi = dojoGain(); if (gi) itemPop(gi);
    let msg = '⭕ せいかい！';
    if (q.kufu) msg += `<div class="sub">くふう：${q.kufu}</div>`;
    if (e) { e.wc = 0; if (e.due <= today()) { e.st++;
      if (e.st >= 4) { NG.kok.push(e.lb); delete N[k]; S.ngX.kok++; S.shinyUp = dayAdd(1); msg += `<div class="ngkok">🎉「${esc(e.lb)}」を こくふく！</div>`; }
      else { e.due = dayAdd(NG_GAP[e.st]); msg += `<div class="sub">つぎの ふくしゅうは ${NG_GAP[e.st]}日後（${e.st}/3）</div>`; } } }
    save();
    const c = checkQ(q); if (c) { NG.phase = 'chk'; BT.q = c; inReset(c); BT.wait = false; return ngDraw(msg); }
    return ngDraw(msg + ngBtn());
  }
  let msg = `❌ 答えは <b>${fr(ansText(q))}</b>`;
  if (e) { e.st = 0; e.due = today(); e.wc++; e.n++; }
  const kd = ngKind(q, ans); if (kd >= 0) S.ngX.err[kd]++;
  if (e && e.wc >= 2 && kd >= 0) msg += `<div class="ngkind"><b>${ERR_NM[kd]}の まちがい かも</b><br>${ERR_TIP[kd]}</div>`;
  if (q.kufu) msg += `<div class="sub">くふう：${q.kufu}</div>`;
  msg += hissan(q, ans); save();
  ngDraw(msg + ngBtn());
}
function ngEnd() {
  const X = S.ngX, win = NG.ok >= 4, medal = win && X.day !== today(); BT = null;
  let xp = 0; if (win) { xp = 10 + NG.est * 2; giveExp(lead(), xp); if (medal) { X.medal++; X.day = today(); } }
  save(); sfx(win ? 'win' : 'lose'); window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr winbg" style="text-align:center"><div class="${win ? 'wword' : 'lword'}">${win ? 'CLEAR!' : 'もう すこし！'}</div>
    <p class="wmsg">${NG.ok} / ${NG.list.length} 問 正解${NG.est ? `　見積もり ${NG.est}回 ばっちり` : ''}</p>
    ${win ? `<div class="dark" style="text-align:left;margin:8px 0">${esc(dispName(lead()))}に けいけんち +${xp}${medal ? '<br>🏅 こくふくメダルを 1まい ゲット！' : ''}</div>` : '<div class="sub" style="color:#C9D4FF">まちがえた 問題は また 出るよ。ひっ算や たしかめを つかって ていねいに。</div>'}
    ${NG.kok.length ? `<div class="card djget" style="display:block"><b>🎉 こくふく：${NG.kok.map(esc).join('・')}</b><div class="sub">あしたまで 色違いの カズモンに 会いやすく なった！</div></div>` : ''}
    ${nextBtn('nigateTop()', '苦手道場に もどる')}<button class="link" onclick="home()">ホームへ</button></div>`;
  NG = null;
}
function ngEgg() { const X = S.ngX; if (X.medal < 10) return;
  if (!SPECIES.some(k => S.mons[k] && !S.shiny[k])) return toast('もう ぜんぶの 色違いを もっているよ！');
  X.medal -= 10; if (S.egg && !S.egg.done) S.egg.iro = 1; else S.egg = { day: today(), n: EGG_N, iro: 1 };
  save(); toast('色違いの タマゴを もらった！ ホームで かえそう'); home(); }
