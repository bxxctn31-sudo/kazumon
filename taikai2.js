// ===== カズモン 第40版：先生の 大会を「見せる 大会」に =====
//  トーナメント表で つぎの しあいを 光らせる → 〇〇 VS 〇〇 → ひっさつわざ カットインつきの オートバトル
//  → かった 人の はっぴょう → 表に もどって かちあがり → ゆうしょうの おいわい。
//  ▶ じどうで すすめる なら さいごまで 手を ふれずに すすむ（大きな 画面に うつす ため）。

const tkPlain = p => `${p.no ? 'No.' + p.no + ' ' : ''}${p.nick}`;
const tkRoundName = (R, ri) => R.length === 1 ? 'けっしょう' : R.length === 2 ? 'じゅんけっしょう' : `${ri + 1}回戦`;

// トーナメント表（スマブラの 大会ふう：左右から 中央の けっしょうへ 線で つながる）。now = いまの しあい、fresh = いま かちあがった 人
function tkBracket(now, fresh) {
  const R0 = TK.rounds[0], N = R0.length * 2, K = Math.round(Math.log2(N));
  const slots = [R0.flatMap(m => [m.a, m.b])];
  for (let c = 1; c <= K; c++) { const R = TK.rounds[c - 1]; slots.push(Array.from({ length: N >> c }, (_, i) => (R && R[i] && R[i].w) || null)); }
  const W = Math.max(Math.min(innerWidth, 1400) - 24, 720), H = Math.max(innerHeight - 150, 400), cols = 2 * K + 1, cw = W / cols;
  const bw = Math.min(cw - 12, 170), hn0 = N / 2, bh = Math.max(22, Math.min(44, H / hn0 - 5)), big = bh >= 34;
  const pos = [];
  for (let c = 0; c <= K; c++) { pos.push([]); const n = N >> c;
    for (let i = 0; i < n; i++) {
      if (c === K) { pos[c].push({ x: K * cw + (cw - bw) / 2, y: H / 2, side: 'c' }); continue; }
      const left = i < n / 2, y = c === 0 ? ((left ? i : i - n / 2) + .5) * H / (n / 2) : (pos[c - 1][2 * i].y + pos[c - 1][2 * i + 1].y) / 2;
      pos[c].push({ x: left ? c * cw + 6 : (cols - 1 - c) * cw + 6, y, side: left ? 'l' : 'r' }); } }
  const nows = (Array.isArray(now) ? now : now ? [now] : []).map(x => TK.rounds[TK.ri].indexOf(x)), nowC = nows.length ? TK.ri : -1, mi = nows[0];
  let lines = '', boxes = '';
  for (let c = 0; c <= K; c++) slots[c].forEach((p, i) => {
    const P = pos[c][i];
    if (c < K) { const pi = i >> 1, Q = pos[c + 1][pi], up = slots[c + 1][pi], gold = p && up === p;
      if (p || c > 0) { const sx = P.side === 'l' ? P.x + bw : P.x, ex = Q.side === 'c' ? (P.side === 'l' ? Q.x : Q.x + bw) : (Q.side === 'l' ? Q.x : Q.x + bw), mx = (sx + ex) / 2;
        lines += `<path d="M${sx} ${P.y}H${mx}V${Q.y}H${ex}" class="${gold ? 'g' : ''}"/>`; } }
    const isNow = c === nowC && nows.includes(i >> 1), isNext = nowC >= 0 && c === nowC + 1 && nows.includes(i);
    if (!p && c === 0) return;
    const up = c < K ? slots[c + 1][i >> 1] : null, st = !p ? ' emp' : up ? (up === p ? ' w' : ' l') : '';
    const fr = p && (fresh === p || (TK.freshList && TK.freshList.includes(p))) && (c === K || slots[c + 1][i >> 1] !== p) ? ' fresh' : '';
    const L = p && p.team[0];
    boxes += `<div class="tbx${st}${isNow ? ' now' : ''}${isNext ? ' nx' : ''}${fr}${c === K ? ' champ' : ''}${big ? ' big' : ''}" style="left:${P.x}px;top:${P.y - bh / 2}px;width:${bw}px;height:${bh}px">${c === K ? '<b class="tro">🏆</b>' : ''}${p ? `${monSvg(L.key, L.st, { size: Math.round(bh - 6), wear: L.wear })}<span>${pName(p)}</span>` : c === K ? '<span>ゆうしょう</span>' : ''}</div>`;
  });
  const lab = c => c === K ? 'ゆうしょう' : tkRoundName({ length: N >> (c + 1) }, c);
  let labs = ''; for (let c = 0; c <= K; c++) { const xs = c === K ? [K * cw] : [c * cw, (cols - 1 - c) * cw]; xs.forEach(x => labs += `<div class="tlab" style="left:${x}px;width:${cw}px">${lab(c)}</div>`); }
  return `<div class="tbr" style="width:${W}px;height:${H + 28}px"><div class="tlabs">${labs}</div><div class="tin" style="height:${H}px"><svg width="${W}" height="${H}">${lines}</svg>${boxes}</div></div>`;
}
function tkStage(now, fresh, head, btn) {
  window.scrollTo(0, 0); BT = null;
  const left = TK.rounds.reduce((s, R) => s + R.filter(m => !m.w).length, 0) + (() => { let n = TK.rounds[TK.rounds.length - 1].length, t = 0; while (n > 1) { n /= 2; t += n; } return t; })();
  $('#app').innerHTML = `<div class="tkst">
    <div class="tkhd"><button class="btn wh" onclick="tkStop()">もどる</button><b>${head || 'カズモン 大会'}</b><span class="tkleft">${TK.champ ? '' : `のこり ${left} しあい`}</span></div>
    <div class="tkwrap">${tkBracket(now, fresh)}</div>
    <div class="tkbt">${btn || ''}</div></div>`;
}
function tkStop() { if (TK) { TK.auto = false; clearTimeout(TK.tm); } document.querySelectorAll('.tkvs,.tkwin,.tkconf,.tkq,.tkf,.tkgrid').forEach(x => x.remove()); if (AB) { clearTimeout(AB.tm); AB = null; } BT = null; taikaiScreen(); }

// 〇〇 VS 〇〇（チーム 3体 ずつ 見せる）
function tkVs(m, label, cb, ms) {
  const side = (p, cls) => `<div class="tks ${cls}"><div class="tkn">${pName(p)}</div><div class="tkl">${monSvg(p.team[0].key, p.team[0].st, { size: 150, wear: p.team[0].wear, style: cls === 'r' ? 'transform:scaleX(-1)' : '' })}</div>
    <div class="tkt">${p.team.map(x => `<span>${monSvg(x.key, x.st, { size: 46, wear: x.wear })}<small>Lv${x.lv}</small></span>`).join('')}</div></div>`;
  const d = document.createElement('div'); d.className = 'tkvs';
  d.innerHTML = `<div class="tkbg l"></div><div class="tkbg r"></div><div class="tklab">${label}</div>${side(m.a, 'l')}<div class="tkvw">VS</div>${side(m.b, 'r')}`;
  document.body.appendChild(d); sfx('go');
  let done = false; const go = () => { if (done) return; done = true; d.remove(); cb(); };
  d.onclick = go; TK.tm = setTimeout(go, ms || 3200);
}
// かった 人の はっぴょう
function tkWin(p, label, cb, ms) {
  const d = document.createElement('div'); d.className = 'tkwin';
  d.innerHTML = `<div class="rays"></div><div class="tkwl">${label} しょうしゃ</div><div class="tkwm">${p.team.map((x, i) => monSvg(x.key, x.st, { size: i ? 90 : 160, wear: x.wear, cls: 'bob' })).join('')}</div><div class="tkwn">${pName(p)}</div>`;
  document.body.appendChild(d); sfx('win');
  let done = false; const go = () => { if (done) return; done = true; d.remove(); cb(); };
  d.onclick = go; TK.tm = setTimeout(go, ms || 2600);
}
// ゆうしょうの おいわい（かみふぶき）
function tkChamp() {
  const p = TK.champ; tkStage(null, null, 'カズモン 大会　けっか', `<button class="btn y" onclick="tkStop()">おわる</button>`);
  const d = document.createElement('div'); d.className = 'tkwin champ';
  d.innerHTML = `<div class="rays"></div><div class="tkwl">🏆 ゆうしょう 🏆</div><div class="tkwm">${p.team.map((x, i) => monSvg(x.key, x.st, { size: i ? 100 : 180, wear: x.wear, cls: 'bob' })).join('')}</div><div class="tkwn">${pName(p)}</div><div class="tkws">おめでとう！</div>`;
  document.body.appendChild(d); sfx('win');
  const c = document.createElement('div'); c.className = 'tkconf';
  c.innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#FFB800', '#F0643C', '#3DB45C', '#3D8FE0', '#B06BE0', '#fff'][i % 6]};animation-delay:${(Math.random() * 2.5).toFixed(2)}s;animation-duration:${(2.4 + Math.random() * 2).toFixed(2)}s"></i>`).join('');
  document.body.appendChild(c);
  d.onclick = () => { d.remove(); c.remove(); };
  setTimeout(() => { d.remove(); c.remove(); }, 9000);
}

// しあいを 1つ 見せる（表 → VS → バトル → はっぴょう → 表）
taikaiWatch = function (auto) {
  if (auto != null) TK.auto = auto;
  const R = TK.rounds[TK.ri]; if (!R) return; const m = R.find(x => !x.w); if (!m) return;
  const ix = R.indexOf(m) + 1, label = `${tkRoundName(R, TK.ri)}${R.length > 1 ? ` だい${ix}しあい` : ''}`;
  const start = () => tkVs(m, label, () => abPlay(m.a, m.b, `大会 ${label}`, (win, r) => {
    if (!win) { TK.auto = false; return taikaiScreen(); }
    m.w = win === 'A' ? m.a : m.b; m.log = r.log; TK.freshM = null;
    tkWin(m.w, label, () => {
      taikaiAdv();
      const nR = TK.rounds[TK.ri], nm = TK.champ ? null : nR.find(x => !x.w);
      // かった 人が 入った つぎの わくを 光らせる
      TK.freshM = TK.rounds.flat().find(x => x !== m && (x.a === m.w || x.b === m.w)) || null;
      if (TK.champ) { tkStage(null, m.w, 'カズモン 大会'); TK.tm = setTimeout(tkChamp, 2200); return; }
      tkStage(nm, m.w, 'カズモン 大会', TK.auto ? `<button class="btn wh" onclick="TK.auto=false;clearTimeout(TK.tm);tkStage(TK.rounds[TK.ri].find(x=>!x.w),null,'カズモン 大会',tkBtns())">じどうを とめる</button>` : tkBtns());
      if (TK.auto) TK.tm = setTimeout(() => { if (TK && TK.auto && $('.tkst')) taikaiWatch(); }, 2600);
    });
  }));
  tkStage(m, null, 'カズモン 大会', TK.auto ? `<button class="btn wh" onclick="TK.auto=false;clearTimeout(TK.tm);tkStage(TK.rounds[TK.ri].find(x=>!x.w),null,'カズモン 大会',tkBtns())">じどうを とめる</button>` : '');
  TK.tm = setTimeout(start, TK.auto ? 2400 : 1200);
};
const tkBtns = () => `<button class="btn y" onclick="taikaiWatch(true)">▶ じどうで すすめる</button> <button class="btn wh" onclick="taikaiWatch(false)">つぎの しあいを 見る</button>`;

// オートバトルの 見せ方：ひっさつわざは カットイン、たおれたら「ダウン！」、大会の じどうでは さいごも 自分で すすむ
{
  const _show = abShow;
  abShow = function () {
    if (!AB || !BT) return; const e = AB.r.ev[AB.i], last = AB.i >= AB.r.ev.length - 1;
    if (e.wz && !e.cut && (!AB.fast || AB.cut)) { e.cut = 1; clearTimeout(AB.tm); cutIn(e.wz.key, e.wz.st, e.wz.nm, e.wz.name, e.wz.side === 'B'); AB.tm = setTimeout(() => { if (AB) abShow(); }, 1300); return; }
    _show();
    if (e.ko && (!AB.fast || AB.cut)) { bigWord('ダウン！', '#E04848'); shakeB(); }
    if (last && TK && TK.auto && AB) { const a = AB; clearTimeout(a.tm); a.tm = setTimeout(() => { if (AB === a) abStop(); }, 2000); }
  };
}
// あいての チームも 見せる（たおれた 子は うすく）
{
  const _play = abPlay;
  abPlay = function (pa, pb, title, done, res) {
    _play(pa, pb, title, done, res);
    if (TK && TK.auto && String(title).startsWith('大会') && tkMany()) { AB.fast = true; AB.cut = true; }
    const _v = BT.view;
    BT.view = () => { const v = _v(), e = AB.r.ev[AB.i];
      v.en.sub = (v.en.sub || '') + `<div class="tkmini">${AB.r.B.map((x, i) => `<span class="${e.hb[i] <= 0 ? 'dn' : ''}">${monSvg(x.key, x.st, { size: 26, wear: x.wear })}</span>`).join('')}</div>`;
      return v; };
    drawBattle('');
  };
}

// ===== 10人いじょうの 大会：じゅんけっしょう より 前は「かんたんバトル」（ぶつかって わざを うって すぐ 勝ち負け） =====
const tkCount = () => TK.rounds[0].reduce((s, m) => s + (m.a ? 1 : 0) + (m.b ? 1 : 0), 0);
const tkMany = () => tkCount() >= 10, tkQuickOn = R => tkMany() && R.length > 1;
function tkQuick(m, label, cb, f) {
  f = f || 1; const T = ms => Math.round(ms * f);
  const r = abSim(m.a, m.b), beats = []; let wz = [];
  r.ev.forEach(e => { if (e.wz) wz.push(e.wz); if (e.ko) { beats.push({ ko: e.ko, wz, e }); wz = []; } });
  const sum = a => a.reduce((s, x) => s + Math.max(0, x), 0), maxA = sum(r.A.map(x => x.max)), maxB = sum(r.B.map(x => x.max));
  const d = document.createElement('div'); d.className = 'tkq';
  const side = (p, T, cls) => `<div class="tqs ${cls}"><div class="tqn">${pName(p)}</div><div class="tqhp"><i id="tqh${cls}" style="width:100%"></i></div>
    <div class="tqt" id="tqt${cls}">${T.map(x => `<span>${monSvg(x.key, x.st, { size: 30, wear: x.wear })}</span>`).join('')}</div></div>`;
  d.innerHTML = `<div class="tqlab">${label}　かんたんバトル</div>${side(m.a, r.A, 'a')}${side(m.b, r.B, 'b')}
    <div class="tqf"><div class="tqm a" id="tqma"></div><div class="tqm b" id="tqmb"></div><div class="tqfx" id="tqfx"></div></div>`;
  document.body.appendChild(d);
  let ia = 0, ib = 0, k = 0;
  const put = () => { $('#tqma').innerHTML = monSvg(r.A[ia].key, r.A[ia].st, { size: 150, wear: r.A[ia].wear, style: 'transform:scaleX(-1)' }); $('#tqmb').innerHTML = monSvg(r.B[ib].key, r.B[ib].st, { size: 150, wear: r.B[ib].wear }); };
  const fx = (h, c) => { const f = $('#tqfx'); f.className = 'tqfx ' + (c || ''); f.innerHTML = h; void f.offsetWidth; f.classList.add('on'); };
  const anim = (id, c) => { const el = $(id); el.classList.remove('dash', 'fly', 'beam', 'come'); void el.offsetWidth; el.classList.add(c); };
  put(); anim('#tqma', 'come'); anim('#tqmb', 'come');
  const step = () => {
    if (!d.isConnected) return;
    if (k >= beats.length) { const w = r.win === 'A' ? m.a : m.b; fx(`${pName(w)}の かち！`, 'win'); sfx('win'); TK.tm = setTimeout(() => { d.remove(); cb(r); }, Math.max(900, T(1500))); return; }
    const b = beats[k++], atk = b.ko === 'A' ? 'a' : 'b', w = b.wz[b.wz.length - 1];
    // ① ぶつかる
    anim('#tqma', 'dash'); anim('#tqmb', 'dash'); fx('ドン！', 'bang'); sfx('hit');
    TK.tm = setTimeout(() => {
      // ② その あいだに 出た ひっさつわざ
      if (w) { anim('#tqm' + atk, 'beam'); fx(`<span>${w.name}！</span>`, 'waza ' + atk); sfx('sp'); }
      TK.tm = setTimeout(() => {
        // ③ たおれる
        const loser = atk === 'a' ? 'b' : 'a'; anim('#tqm' + loser, 'fly'); fx('ダウン！', 'down'); sfx('dmg');
        $('#tqha').style.width = sum(b.e.ha) / maxA * 100 + '%'; $('#tqhb').style.width = sum(b.e.hb) / maxB * 100 + '%';
        const dn = (id, arr) => [...$(id).children].forEach((s, i) => s.classList.toggle('dn', arr[i] <= 0));
        dn('#tqta', b.e.ha); dn('#tqtb', b.e.hb);
        TK.tm = setTimeout(() => {
          if (loser === 'a' && b.e.a >= 0) ia = b.e.a; if (loser === 'b' && b.e.b >= 0) ib = b.e.b;
          if (k < beats.length) { put(); anim('#tqm' + loser, 'come'); }
          TK.tm = setTimeout(step, T(350));
        }, T(650));
      }, w ? T(900) : T(300));
    }, T(450));
  };
  d.onclick = () => { if (k < beats.length) { clearTimeout(TK.tm); k = beats.length; step(); } };
  TK.tm = setTimeout(step, T(700));
}
{
  const _watch = taikaiWatch;
  taikaiWatch = function (auto) {
    if (auto != null) TK.auto = auto;
    const R = TK.rounds[TK.ri]; if (!R) return; const m = R.find(x => !x.w); if (!m) return;
    if (!tkQuickOn(R)) return _watch();
    const ix = R.indexOf(m) + 1, label = `${tkRoundName(R, TK.ri)} だい${ix}しあい`;
    const stop = `<button class="btn wh" onclick="TK.auto=false;clearTimeout(TK.tm);tkStage(TK.rounds[TK.ri].find(x=>!x.w),null,'カズモン 大会',tkBtns())">じどうを とめる</button>`;
    const semi = R.length === 2, f = R.length > 4 ? .42 : semi ? .9 : .65;
    tkStage(m, null, 'カズモン 大会', TK.auto ? stop : '');
    const after = r => {
      m.w = r.win === 'A' ? m.a : m.b; m.log = r.log;
      const fin = () => { taikaiAdv(); const nR = TK.rounds[TK.ri];
        tkStage(nR.find(x => !x.w), m.w, 'カズモン 大会', TK.auto ? stop : tkBtns());
        if (TK.auto) TK.tm = setTimeout(() => { if (TK && TK.auto && $('.tkst')) taikaiWatch(); }, semi ? 1800 : 1000); };
      semi ? tkWin(m.w, label, fin, 2000) : fin();
    };
    const go = () => tkQuick(m, label, after, f);
    TK.tm = setTimeout(() => semi ? tkVs(m, label, go, 2200) : go(), TK.auto ? (semi ? 1800 : 900) : 500);
  };
}
