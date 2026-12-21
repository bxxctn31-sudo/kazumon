// ===== カズモン：オートバトル（ステータスで たたかう）・先生の 合言葉 =====
//  つよさ ＝ しゅるいごとの もとの つよさ（BASE）× レベル × 進化。問題は 出ない。
//  BASE は [HP, こうげき, ぼうぎょ, すばやさ]。合計は だいたい 300（塔の 子は すこし 高い）。
const BASE = {
  tenten: [75, 70, 70, 85], kake: [70, 88, 62, 80], placchi: [75, 85, 70, 70], moji: [70, 75, 75, 80],
  koron: [80, 65, 85, 70], kame: [92, 62, 96, 50], tile: [80, 70, 85, 65], enban: [86, 80, 80, 54],
  toke: [70, 75, 70, 85], hayate: [64, 80, 60, 96], shark: [80, 92, 64, 64], graphy: [76, 76, 74, 74],
  zero: [72, 72, 68, 90], ikori: [70, 84, 66, 82], kakko: [82, 66, 92, 62],
  tsuru: [96, 78, 102, 56], pai: [84, 98, 80, 74], naga: [90, 90, 80, 82], mugen: [100, 100, 96, 96],
};
const abStat = m => { const b = BASE[m.key] || [75, 75, 75, 75], k = 1 + .15 * m.st, L = m.lv, f = x => Math.floor(2 * x * k * L / 100);
  return { hp: f(b[0]) + L + 10, atk: f(b[1]) + 5, def: f(b[2]) + 5, spd: f(b[3]) + 5 }; };
const abTeam = list => list.map(m => { const s = abStat(m); return Object.assign({}, m, s, { max: s.hp, n: 0 }); });
const abAlive = T => T.findIndex(m => m.hp > 0);
function abHit(a, d) {
  a.n++; const waza = a.n % 3 === 0, pow = waza ? 75 : 45, crit = Math.random() < 1 / 16, mul = typeMul(MON[a.key].type, MON[d.key].type);
  const base = Math.floor(Math.floor(2 * a.lv / 5 + 2) * pow * a.atk / d.def / 50) + 2;
  return { dmg: Math.max(1, Math.floor(base * mul * (crit ? 1.5 : 1) * (.85 + Math.random() * .15))), crit, eff: mul > 1, waza };
}
// たたかいを ぜんぶ 計算して、見せる ための 場面（ev）を つくる
function abSim(pa, pb) {
  const A = abTeam(pa.team), B = abTeam(pb.team), ev = [], nmA = m => `${pName(pa)}の ${monName(m.key, m.st)}`, nmB = m => `${pName(pb)}の ${monName(m.key, m.st)}`;
  const snap = (msg, fx, anim) => ev.push({ msg, fx, anim, a: abAlive(A), b: abAlive(B), ha: A.map(m => m.hp), hb: B.map(m => m.hp) });
  snap(`${nmA(A[0])} と ${nmB(B[0])} が でてきた！`, null, '');
  let t = 0;
  while (abAlive(A) >= 0 && abAlive(B) >= 0 && t < 300) {
    t++; const a = A[abAlive(A)], b = B[abAlive(B)];
    const aFirst = a.spd > b.spd || (a.spd === b.spd && Math.random() < .5);
    for (const side of aFirst ? ['A', 'B'] : ['B', 'A']) {
      const at = side === 'A' ? a : b, df = side === 'A' ? b : a; if (at.hp <= 0 || df.hp <= 0) continue;
      const r = abHit(at, df); df.hp = Math.max(0, df.hp - r.dmg);
      const nm = side === 'A' ? nmA : nmB, wz = r.waza ? `<b>${WAZA[at.key] || 'ひっさつわざ'}</b>` : 'こうげき';
      snap(`${nm(at)}の ${wz}！ ${r.dmg}の ダメージ${r.crit ? '　<b>きゅうしょに あたった！</b>' : ''}${r.eff ? '　<b class="batsu">こうかは ばつぐんだ！</b>' : ''}`,
        side === 'A' ? { en: '−' + r.dmg, big: r.waza || r.crit } : { me: '−' + r.dmg, big: r.waza || r.crit }, side === 'A' ? 'o' : 'x');
      if (df.hp <= 0) {
        const T = side === 'A' ? B : A, nx = abAlive(T), nm2 = side === 'A' ? nmB : nmA;
        snap(`${nm2(df)}は たおれた！${nx >= 0 ? `<br>${nm2(T[nx])}が でてきた！` : ''}`, null, '');
      }
    }
  }
  const left = T => T.reduce((s, m) => s + m.hp, 0), la = left(A), lb = left(B);
  const win = abAlive(B) < 0 ? 'A' : abAlive(A) < 0 ? 'B' : la >= lb ? 'A' : 'B';
  return { A, B, ev, win, turns: t, log: `${t}ターン　のこりHP ${la} 対 ${lb}` };
}
// 場面を じゅんに 見せる。done(win) で おわり
let AB = null;
function abPlay(pa, pb, title, done, res) {
  const r = res || abSim(pa, pb); AB = { r, i: 0, fast: false, done, pa, pb, title, tm: 0 };
  BT = { wait: true };
  BT.view = () => { const e = r.ev[AB.i], ai = e.a >= 0 ? e.a : r.A.length - 1, bi = e.b >= 0 ? e.b : r.B.length - 1, a = r.A[ai], b = r.B[bi];
    const st = m => `${typeTag(MON[m.key].type)} <small style="white-space:nowrap">⚔️${m.atk} 🛡️${m.def} 💨${m.spd}</small>`;
    return { type: MON[b.key].type, title: `${title}　${pName(pa)} VS ${pName(pb)}`,
      en: { key: b.key, st: b.st, wear: b.wear, name: monName(b.key, b.st), lv: b.lv, hp: e.hb[bi], max: b.max, sub: st(b) },
      me: { key: a.key, st: a.st, wear: a.wear, name: monName(a.key, a.st), lv: a.lv, hp: e.ha[ai], max: a.max, sub: st(a) },
      team: r.A.map((x, i) => ({ key: x.key, st: x.st, down: e.ha[i] <= 0 })) }; };
  BT.quit = () => abStop(true);
  abShow();
}
function abShow() {
  if (!AB || !BT) return; const e = AB.r.ev[AB.i], last = AB.i >= AB.r.ev.length - 1;
  BT.msg = e.msg; BT.fx = e.fx; BT.btn = last ? nextBtn('abStop()', 'けっかへ') : `<div class="row" style="justify-content:center;gap:8px"><button class="btn wh" onclick="AB.fast=!AB.fast;abShow()">${AB.fast ? 'ふつうの はやさ' : 'はやく ▶▶'}</button><button class="btn y" onclick="abSkip()">けっかまで とばす</button></div>`;
  drawBattle(e.anim); if (e.anim) sfx(e.anim === 'o' ? 'hit' : 'dmg');
  clearTimeout(AB.tm); if (!last) AB.tm = setTimeout(() => { if (!AB) return; AB.i++; abShow(); }, AB.fast ? 380 : 1150);
}
function abSkip() { if (!AB) return; clearTimeout(AB.tm); AB.i = AB.r.ev.length - 1; abShow(); }
function abStop(quit) { if (!AB) return; clearTimeout(AB.tm); const a = AB; AB = null; BT = null; a.done(quit ? null : a.r.win, a.r); }

// ---- ともだちと オートで しょうぶ ----
function vsAuto() {
  const p = readCode($('#fc').value);
  if (!p) return toast('コードが よめません。もう一度 たしかめてね');
  const mine = { no: S.no, nick: S.nick, team: S.party.map(k => ({ key: k, st: S.mons[k].st, lv: S.mons[k].lv, wear: S.mons[k].wear })) };
  sfx('go');
  abPlay(mine, p, 'オートたいせん', (win, r) => {
    if (!win) return vsTop();
    if (win === 'A') S.party.forEach(k => giveExp(k, 20)); save();
    const W = win === 'A' ? mine : p;
    $('#app').innerHTML = `<div class="scr night" style="text-align:center"><h1 class="t" style="margin-top:20px"><span style="color:#FFD84D">${pName(W)}</span> の かち！</h1>
      <div class="row" style="justify-content:center;margin:16px 0">${W.team.map(m => monSvg(m.key, m.st, { size: 110, wear: m.wear, cls: 'bob' })).join('')}</div>
      <p>${r.log}</p>${win === 'A' ? '<p>チームに けいけんち +20！</p>' : '<p>レベルを 上げたり 進化させたり して また いどもう！</p>'}${nextBtn('vsTop()', 'たいせんへ もどる')}</div>`;
  });
}

// ---- 先生の 合言葉（大会・クラスの まとめ）----
//  合言葉 そのものは ファイルに 書かない（ハッシュだけ）。かえる ときは この 値を 作りなおす。
const T_HASH = 'e4cb9ea620eed957f4024652a8554271dacd180e2919fe4cd321dd3a0655bcc3';
async function tHash(w) { const d = new TextEncoder().encode('kazumon:' + w.normalize('NFKC').trim()); const h = await crypto.subtle.digest('SHA-256', d); return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join(''); }
const tOk = () => { try { return sessionStorage.getItem('kz_t') === '1'; } catch (e) { return false; } };
function teacherGate(go) {
  if (tOk()) return go();
  window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr paper">${head('先生用', 'vsTop()')}
    <div class="card" style="text-align:center"><b style="font-size:20px">先生の 合言葉を 入れてください</b>
      <p class="sub">大会と クラスの まとめは 先生だけが ひらけます。</p>
      <input class="tx" id="tpw" type="password" autocomplete="off" style="text-align:center;font-size:20px;margin:8px 0">
      <button class="btn y" id="tgo">ひらく</button><p class="sub" id="tmsg" style="color:#D33"></p></div></div>`;
  const tryIt = async () => { let h = ''; try { h = await tHash($('#tpw').value); } catch (e) { $('#tmsg').textContent = 'この ブラウザでは 合言葉を たしかめられません'; return; }
    if (h === T_HASH) { try { sessionStorage.setItem('kz_t', '1'); } catch (e) { } go(); } else { $('#tmsg').textContent = '合言葉が ちがいます'; $('#tpw').value = ''; } };
  $('#tgo').onclick = tryIt; $('#tpw').onkeydown = e => { if (e.key === 'Enter') tryIt(); };
}
