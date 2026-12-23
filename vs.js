// ===== カズモン：夢幻の塔・たいせん（コード・ゴースト・1台で こうたい・先生の 大会） =====
const pickUnitQ = (normAfter = 99, floor = 0) => {
  let pool = UNITS.filter(u => us(u.id).easy > 0); if (pool.length < 3) pool = UNITS;
  const u = PK(pool), q = GEN[PK(floor > normAfter ? u.norm : u.easy)](); q._u = u; return q;
};

// ---------------- 夢幻の塔（10かいごとに 中ボス、25かいごとに とうの ばんにん）----------------
const twKind = f => f % 25 === 0 ? 'big' : f % 10 === 0 ? 'mid' : '';
let TW = null;
function towerTop() {
  window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr night">${head('<ruby>夢幻<rt>むげん</rt></ruby>の<ruby>塔<rt>とう</rt></ruby>')}
    <div class="dark" style="text-align:center"><div style="font-size:60px;font-weight:900;color:#FFD84D">${S.tower.best}<small style="font-size:22px">かい</small></div>さいこう きろく</div>
    <div class="dark"><b>ルール</b><div class="sub">チーム 3体で どこまで のぼれるか！ 正解で こうげき、まちがえると あいての こうげき。3体とも たおれたら おわり。<br>とうの ばんにんを はじめて たおすと、ここでしか 会えない カズモンが なかまに！<br><b>10かいごと</b>に 中ボス（2だんかいの 問題）。<b>25・50・75・100かい</b>には とうの ばんにん！ 入試レベルの 問題に 3問 正解すると たおせる。<br>5かいごとに かけら（ばんにんは 2こ）、10かいごとに きせかえを ゲット！<br>タイプ：カズ → カタチ → ハカリ → グラフ → カズ の じゅんに つよい（ダメージ 1.5ばい）。</div></div>
    <div class="row" style="justify-content:center;margin:10px 0">${S.party.map(k => `<div style="text-align:center">${mDraw(k, 90)}<div style="font-size:13px">${typeTag(MON[k].type)} Lv${S.mons[k].lv}</div></div>`).join('')}</div>
    ${nextBtn('towerGo()', '塔に いどむ！')}<button class="link" onclick="partyScreen()">チームを かえる</button></div>`;
}
function towerGo() {
  TW = { floor: 1, team: S.party.map(k => { const s = monStat(k); return Object.assign({ key: k, lv: S.mons[k].lv, st: S.mons[k].st, item: S.mons[k].item, itemLv: itemLv(S.mons[k].item), max: s.hp, n: 0 }, s); }), a: 0, got: [], exp: 0 };
  towerEnemy();
  BT = { msg: `1かい。<b>${monName(TW.en.key, TW.en.st)}</b> が あらわれた！` }; TW.used = [];
  BT.view = () => { const t = TW.team[TW.a], m = S.mons[t.key];
    return { type: TW.en.type, title: `夢幻の塔 ${TW.floor}かい`, qhead: `${TYPES[BT.q && BT.q._u ? BT.q._u.id[0] : 'A'].dom}　${BT.q && BT.q._u ? BT.q._u.name : ''}`,
      en: { key: TW.en.key, st: TW.en.st, name: ({ big: 'とうの ばんにん ', mid: '中ボス ' }[TW.en.kind] || '') + monName(TW.en.key, TW.en.st), lv: TW.en.lv, hp: TW.en.hp, max: TW.en.max, sub: stSub(TW.en), boss: !!TW.en.kind,
        note: TW.en.kind === 'big' ? `入試レベル！ あと ${Math.ceil(TW.en.hp / Math.ceil(TW.en.max / 3))}問 正解で かち` : '' },
      me: { key: t.key, st: m.st, wear: m.wear, name: dispName(t.key), lv: m.lv, hp: t.hp, max: t.max, sub: stSub(t) },
      team: TW.team.map(x => ({ key: x.key, st: S.mons[x.key].st, down: x.hp <= 0 })) }; };
  BT.next = () => { BT.reveal = false; BT.q = TW.en.kind === 'big' ? nyushiQ(TW.used) : TW.en.kind === 'mid' ? chalUnitQ() : pickUnitQ(10, TW.floor); BT.wait = false; inReset(BT.q); drawBattle(); };
  BT.answer = (ok, q) => {
    rec(q._u.id[0], ok); const t = TW.team[TW.a], m = S.mons[t.key];
    if (ok) {
      const mul = typeMul(MON[t.key].type, TW.en.type), big = TW.en.kind === 'big', d = big ? Math.ceil(TW.en.max / 3) : Math.max(1, Math.round(abHit0(t, TW.en).dmg * 2)), xp = big ? 15 : TW.en.kind ? 10 : 6;
      TW.en.hp = Math.max(0, TW.en.hp - d); giveExp(t.key, xp); TW.exp += xp;
      BT.fx = { en: '−' + d }; sfx('hit'); BT.msg = `${dispName(t.key)}の こうげき！ ${d}の ダメージ${!big && mul > 1 ? '　<b>こうかは ばつぐんだ！</b>' : ''}${big ? '　<b>みごと 正解！</b>' : ''}`;
      
      if (TW.en.hp <= 0) {
        const f = TW.floor, out = [];
        if (f % 5 === 0) { const g = TW.en.kind === 'big' ? 2 : 1; S.kakera[TW.en.type] += g; out.push(`${gem(TW.en.type)}${TYPES[TW.en.type].kakera} ${g > 1 ? g + 'こ ' : ''}ゲット！`); for (let i = 0; i < g; i++) TW.got.push(TW.en.type); }
        if (TW.en.kind === 'big') out.unshift('とうの ばんにんを たおした！');
        const nk = TOWER_MON[f]; if (nk && addMon(nk)) { S.mons[nk].got = today(); TW.newMon = (TW.newMon || []).concat(nk); out.push(`<b style="color:#FFD84D">${monName(nk, S.mons[nk].st)}が なかまに なった！</b>`); sfx('sp'); }
        if (f % 10 === 0 && f > S.tower.kiseAt) { S.tower.kiseAt = f; const k = nextKise(); if (k) out.push(`きせかえ「${k.name}」ゲット！`); }
        S.tower.best = Math.max(S.tower.best, f); TW.team.forEach(x => { if (x.hp > 0) x.hp = Math.min(x.max, x.hp + Math.round(x.max * .25)); });
        TW.floor++; save();
        BT.msg = `<b>${f}かい クリア！</b> ${out.join(' ')} みんなの HPが すこし 回復。`; BT.wait = true; BT.btn = nextBtn('towerNextFloor()', `${TW.floor}かいへ のぼる`); drawBattle('o'); return;
      }
      BT.wait = true; drawBattle('o'); setTimeout(() => BT && BT.next(), 900);
    } else {
      const mul = typeMul(TW.en.type, MON[t.key].type), d = abHit0(TW.en, t).dmg; t.hp = Math.max(0, t.hp - d);
      BT.reveal = true; BT.fx = { me: '−' + d }; sfx('dmg'); BT.msg = `こうげきは はずれた！ ${monName(TW.en.key, TW.en.st)}の はんげき！ ${d}の ダメージ`;
      
      if (t.hp <= 0) { const nx = TW.team.findIndex(x => x.hp > 0); BT.msg += `<br>${dispName(t.key)}は たおれた…`; if (nx < 0) { BT.wait = true; BT.btn = nextBtn('towerEnd()', 'けっかへ'); save(); drawBattle('x'); return; } TW.a = nx; BT.msg += ` ${dispName(TW.team[nx].key)}が でた！`; }
      BT.wait = true; BT.btn = nextBtn(); save(); drawBattle('x');
    }
  };
  BT.quit = () => towerEnd();
  BT.next();
}
function towerEnemy() {
  const f = TW.floor, key = PK(WILD), kind = twKind(f);
  const st = kind === 'big' || f >= 20 ? 2 : f >= 8 || kind ? 1 : 0, lv = f + 1, s = abStat({ key, st, lv });
  TW.en = Object.assign(s, { key, kind, st, type: MON[key].type, lv, n: 0, max: Math.round(s.hp * (kind === 'big' ? 2 : kind ? 1.8 : 1)) });
  if (kind) s.atk = Math.round(s.atk * (kind === 'big' ? 1.2 : 1.1));
  TW.en.hp = TW.en.max;
}
// 中ボス：あそんだ 単元の「ちょうせん」用 2だんかいの 問題
function chalUnitQ() { let pool = UNITS.filter(u => us(u.id).easy > 0 && u.chal); if (pool.length < 3) pool = UNITS.filter(u => u.chal); const u = PK(pool), q = GEN[PK(u.chal)](); q._u = u; return q; }
function towerNextFloor() { towerEnemy(); const k = TW.en.kind, nm = monName(TW.en.key, TW.en.st);
  BT.msg = k === 'big' ? `${TW.floor}かい。<b>とうの ばんにん ${nm}</b> が まちうけて いた！ 入試レベルの 問題だ。3問 正解で たおせる！`
    : k === 'mid' ? `${TW.floor}かい。<b>中ボス ${nm}</b> が あらわれた！ 2だんかいで 考える 問題だ。` : `${TW.floor}かい。<b>${nm}</b> が あらわれた！`; BT.next(); }
function towerEnd() {
  const f = TW.floor - 1; save(); BT = null;
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><h1 class="t" style="margin-top:20px"><ruby>夢幻<rt>むげん</rt></ruby>の<ruby>塔<rt>とう</rt></ruby></h1>
    <div style="font-size:70px;font-weight:900;color:#FFD84D">${f}<small style="font-size:24px">かい まで</small></div><p>さいこう きろく ${S.tower.best}かい</p>
    <div class="row" style="justify-content:center">${TW.team.map(x => mDraw(x.key, 90)).join('')}</div>
    ${(TW.newMon || []).map(k => `<div class="dark" style="text-align:center"><div style="display:flex;justify-content:center">${monSvg(k, S.mons[k].st, { size: 150, cls: 'bob' })}</div><b style="font-size:20px;color:#FFD84D">${monName(k, S.mons[k].st)}</b> が なかまに なった！<br>${typeTag(MON[k].type)} ${MON[k].group}の カズモン</div>`).join('')}<p>けいけんち +${TW.exp}（たたかった カズモンに）${TW.got.length ? '<br>かけら ' + TW.got.map(t => gem(t)).join(' ') : ''}</p>${nextBtn('home()', 'ホームへ')}<button class="link" onclick="towerTop()">もう一度</button></div>`;
  TW = null;
}

// ---------------- たいせんコード ----------------
const B32 = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const kanaB = c => { const u = c.charCodeAt(0); return u >= 0x3041 && u <= 0x3096 ? u - 0x3040 : u >= 0x30A1 && u <= 0x30FA ? u - 0x30A0 + 100 : c === 'ー' ? 200 : 0; };
const bKana = b => b >= 1 && b <= 86 ? String.fromCharCode(0x3040 + b) : b >= 101 && b <= 190 ? String.fromCharCode(0x30A0 + b - 100) : b === 200 ? 'ー' : '';
const kIdx = (id, kind) => { const l = KISE.filter(k => k.kind === kind); return id ? l.findIndex(k => k.id === id) + 1 : 0; };
// 授業モード：小単元 13こ（まだ0・とちゅう1・合格2・身についた3）＋ まちがえた 型（MQ.KEYS の じゅん、64こまで）
function mnBytes() { const M = S.mn || { s: {} }, st = MQ.SEC.map((_, i) => { const s = M.s[i]; return !s ? 0 : s.keep ? 3 : s.pass ? 2 : 1; }), wk = new Set(Object.values(M.s).flatMap(s => [...(s.wk || []), ...(s.ng || []).map(x => x.k)]));
  const bits = st.map(x => x.toString(2).padStart(2, '0')).join('').padEnd(32, '0') + MQ.KEYS.map(k => wk.has(k) ? '1' : '0').join('').padEnd(64, '0'); return bits.match(/.{8}/g).map(x => parseInt(x, 2)); }
function mnRead(b) { const t = b.map(x => x.toString(2).padStart(8, '0')).join(''); return { st: MQ.SEC.map((_, i) => parseInt(t.substr(i * 2, 2), 2)), wk: MQ.KEYS.map((_, i) => t[32 + i] === '1') }; }
function makeCode() {
  const nk = [...(S.nick || '')].slice(0, 6).map(kanaB).filter(Boolean), b = [8, S.no & 63, nk.length, ...nk];
  for (let i = 0; i < 3; i++) { const k = S.party[i]; if (!k) { b.push(255, 0, 0); continue; } const m = S.mons[k], w = m.wear || {};
    b.push(SPECIES.indexOf(k) << 2 | m.st, m.lv, kIdx(w.c, 'c') << 4 | kIdx(w.a, 'a')); }
  ['A', 'B', 'C', 'D'].forEach(d => b.push(Math.round(accRate(d) * 100)));
  ['A', 'B', 'C', 'D'].forEach(d => b.push(Math.min(255, Math.round(S.acc[d][1] / 4))));
  let ub = ''; UNITS.forEach(u => { const s = us(u.id); ub += (s.chal ? 3 : s.norm ? 2 : s.easy ? 1 : 0).toString(2).padStart(2, '0'); }); while (ub.length % 8) ub += '0'; ub.match(/.{8}/g).forEach(x => b.push(parseInt(x, 2)));
  const flag = f => { let x = ''; UNITS.forEach(u => x += f(us(u.id)) ? '1' : '0'); while (x.length % 8) x += '0'; x.match(/.{8}/g).forEach(y => b.push(parseInt(y, 2))); };
  flag(stumble); flag(s => (s.hn || 0) >= 3 && s.a && s.hn / s.a[1] >= .3);
  for (let i = 0; i < 3; i++) { const k = S.party[i]; b.push(k && S.mons[k].item ? ITEM_KEYS.indexOf(S.mons[k].item) + 1 + (itemLv(S.mons[k].item) - 1) * 16 : 0); }
  b.push(((S.ngX || {}).err || [0, 0, 0, 0]).reduce((a, x, i) => a | (x >= 2 ? 1 << i : 0), 0));
  for (let i = 0; i < 3; i++) { const k = S.party[i], v = k && S.mons[k].iv || [7, 7, 7, 7]; b.push(v[0] << 4 | v[1], v[2] << 4 | v[3]); }   // さいのう
  const av = S.av ? 1 << 15 | S.av.hair << 13 | S.av.hc << 10 | S.av.skin << 8 | S.av.coat << 5 | (Object.keys(TR.COS).indexOf(S.av.cos) + 1) : 0; b.push(av >> 8, av & 255);   // 主人公の すがた
  b.push(...mnBytes(), ...stBytes());   // 授業モードと ストーリーの すすみ
  b.push(b.reduce((a, x) => (a + x) & 255, 0));
  let bits = b.map(x => x.toString(2).padStart(8, '0')).join(''); while (bits.length % 5) bits += '0';
  const s = bits.match(/.{5}/g).map(x => B32[parseInt(x, 2)]).join('');
  return 'KZ-' + s.match(/.{1,4}/g).join('-');
}
function readCode(str) {
  const s = String(str).toUpperCase().replace(/^\s*KZ-?/, '').replace(/[^2-9A-Z]/g, '').replace(/[IO]/g, '');
  if (s.length < 10) return null;
  const bits = [...s].map(c => { const i = B32.indexOf(c); return i < 0 ? null : i.toString(2).padStart(5, '0'); });
  if (bits.includes(null)) return null;
  const all = bits.join(''), b = (all.match(/.{8}/g) || []).map(x => parseInt(x, 2));
  if (b[0] < 1 || b[0] > 8) return null; const v2 = b[0] >= 2, v3 = b[0] >= 3, v4 = b[0] >= 4, v5 = b[0] >= 5, X8 = b[0] >= 8 ? 26 : 0, X7 = (b[0] >= 7 ? 12 : 0) + X8, X6 = (b[0] >= 6 ? 8 : 0) + X7, UB = Math.ceil(UNITS.length * 2 / 8), UF = Math.ceil(UNITS.length / 8);
  const n = b[2]; if (n > 6) return null; const end = 3 + n + 9 + 4 + (v2 ? 4 + UB : 0) + (v3 ? 2 * UF : 0) + (v4 ? 3 : 0) + (v5 ? 1 : 0) + X6; if (b.length < end + 1) return null;
  if (b.slice(0, end).reduce((a, x) => (a + x) & 255, 0) !== b[end]) return null;
  const nick = b.slice(3, 3 + n).map(bKana).join(''), team = [];
  for (let i = 0; i < 3; i++) { const o = 3 + n + i * 3, x = b[o]; if (x === 255) continue; const key = SPECIES[x >> 2]; if (!key) return null;
    const c = KISE.filter(k => k.kind === 'c')[(b[o + 2] >> 4) - 1], a = KISE.filter(k => k.kind === 'a')[(b[o + 2] & 15) - 1];
    team.push({ key, st: Math.min(2, x & 3), lv: Math.max(1, Math.min(99, b[o + 1])), wear: { c: c ? c.id : '', a: a ? a.id : '' } }); }
  if (!team.length) return null;
  const o = 3 + n + 9, acc = {}; ['A', 'B', 'C', 'D'].forEach((d, i) => acc[d] = Math.min(100, b[o + i]) / 100);
  let cnt = null, units = null, stum = null, hintU = null;
  if (v2) { cnt = {}; ['A', 'B', 'C', 'D'].forEach((d, i) => cnt[d] = b[o + 4 + i] * 4); const bits = b.slice(o + 8, o + 8 + UB).map(x => x.toString(2).padStart(8, '0')).join(''); units = {}; UNITS.forEach((u, i) => units[u.id] = parseInt(bits.substr(i * 2, 2), 2)); }
  if (v3) { const rd = k => { const x = b.slice(o + 8 + UB + k * UF, o + 8 + UB + (k + 1) * UF).map(y => y.toString(2).padStart(8, '0')).join(''), r = {}; UNITS.forEach((u, i) => r[u.id] = x[i] === '1'); return r; }; stum = rd(0); hintU = rd(1); }
  const err = v5 ? b[end - 1 - X6] : null; let av = null;
  if (X6) { let j = 0; for (let i = 0; i < 3; i++) { if (b[3 + n + i * 3] === 255) continue; const p = end - X7 - 8 + i * 2; if (team[j]) team[j].iv = [b[p] >> 4, b[p] & 15, b[p + 1] >> 4, b[p + 1] & 15]; j++; }
    const a = b[end - X7 - 2] << 8 | b[end - X7 - 1]; if (a >> 15) av = { hair: a >> 13 & 3, hc: Math.min(TR.HC.length - 1, a >> 10 & 7), skin: a >> 8 & 3, coat: Math.min(TR.COAT.length - 1, a >> 5 & 7), cos: Object.keys(TR.COS)[(a & 31) - 1] || '' }; }
  if (v4) { const io = end - X6 - 3 - (v5 ? 1 : 0); let j = 0; for (let i = 0; i < 3; i++) { if (b[3 + n + i * 3] === 255) continue; const it = ITEM_KEYS[(b[io + i] & 15) - 1]; if (it && team[j]) { team[j].item = it; team[j].itemLv = Math.min(3, (b[io + i] >> 4) + 1); } j++; } }
  return { no: b[1], nick: nick || 'ななし', team, acc, cnt, units, stum, hintU, err, av, mn: X7 ? mnRead(b.slice(end - X7, end - X8)) : null, st: X8 ? stRead(b.slice(end - 26, end)) : null };
}
const pName = p => `${p.no ? `No.${p.no} ` : ''}${esc(p.nick)}`;

function vsTop() {
  window.scrollTo(0, 0); const code = makeCode();
  $('#app').innerHTML = `<div class="scr night">${head('たいせん')}
    <div class="dark"><b>じぶんの たいせんコード</b><div class="sub">チーム・レベル・きせかえ・せいかいりつが つまった ひみつの コード。本当の 名前は 入らない。</div>
      <div class="code" id="mycode" style="margin:8px 0">${code}</div><button class="btn y" onclick="copyCode()">コピーする</button>
      <div class="row" style="margin-top:8px">${S.party.map(k => mDraw(k, 70)).join('')}</div></div>
    <div class="dark"><b>ともだちの コードで しょうぶ！</b><input class="tx" id="fc" placeholder="KZ-…" style="margin:6px 0">
      <div class="vsm"><button class="${VSM === 'q' ? 'on' : ''}" onclick="VSM='q';vsKeep()">📝 もんだいで</button><button class="${VSM === 'auto' ? 'on' : ''}" onclick="VSM='auto';vsKeep()">⚔️ オートで</button></div>
      ${VSM === 'q' ? `<div class="grid2"><button class="btn pk" style="height:72px" onclick="vsStart('ghost')">ゴーストたいせん<small>ともだちの つよさと たたかう</small></button>
      <button class="btn gr" style="height:72px" onclick="vsStart('local')">1台で こうたい<small>ふたりで じゅんばんに とく</small></button></div>`
      : `<div class="sub" style="margin:4px 0 8px">問題は 出ない。HP・こうげき・ぼうぎょ・すばやさで じどうで たたかう。レベルと 進化が だいじ！</div><button class="btn pk" style="width:100%;height:60px" onclick="vsAuto()">オートで しょうぶ！</button>`}</div>
    <div class="dark"><b>先生の 大会</b><div class="sub">みんなの コードを あつめて トーナメント！（先生の 合言葉が いります）</div><button class="btn nv" style="margin-top:6px" onclick="teacherGate(taikaiScreen)">大会を ひらく（先生用）</button> <button class="btn nv" style="margin-top:6px" onclick="teacherGate(senseiScreen)">クラスの まとめ（先生用）</button></div></div>`;
}
let VSM = 'q';
function vsKeep() { const c = $('#fc') ? $('#fc').value : ''; vsTop(); if (c) $('#fc').value = c; }
function copyCode() { const t = $('#mycode').textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('コピーしたよ。先生や ともだちに おくろう')).catch(() => { prompt('コピーしてね', t); }); }

// たいせんの ダメージ（レベルの さは 小さめ）
const vsTeam = list => abTeam(list);
const stSub = m => `${typeTag(MON[m.key].type)} <small style="white-space:nowrap">⚔️${m.atk} 🛡️${m.def} 💨${m.spd}</small>`;
const alive = T => T.find(m => m.hp > 0);

let VS = null;
function vsStart(mode) {
  const p = readCode($('#fc').value);
  if (!p) return toast('コードが よめません。もう一度 たしかめてね');
  const mine = { no: S.no, nick: S.nick, av: S.av, team: S.party.map(k => ({ key: k, iv: S.mons[k].iv, st: S.mons[k].st, lv: S.mons[k].lv, wear: S.mons[k].wear, item: S.mons[k].item, itemLv: itemLv(S.mons[k].item) })), acc: {} };
  VS = { mode, A: { p: mine, T: vsTeam(mine.team) }, B: { p, T: vsTeam(p.team) }, turn: 'A', round: 0, okA: 0 };
  BT = { msg: mode === 'ghost' ? `${pName(p)} の ゴーストが しょうぶを しかけてきた！` : `${pName(mine)} と ${pName(p)} の たいせん！ こうたいで とこう！` };
  BT.view = () => { const a = alive(VS.A.T) || VS.A.T[0], b = alive(VS.B.T) || VS.B.T[0];
    return { type: MON[b.key].type, title: VS.mode === 'local' ? `<span style="background:${VS.turn === 'A' ? '#FFB800' : '#FF5FA2'};color:#fff;border-radius:10px;padding:2px 10px">${VS.turn === 'A' ? pName(VS.A.p) : pName(VS.B.p)} の ばん</span>` : `ゴーストたいせん　${pName(VS.A.p)} VS ${pName(VS.B.p)}`,
      qhead: BT.q && BT.q._u ? `${TYPES[BT.q._u.id[0]].dom}　${BT.q._u.name}` : '',
      en: { key: b.key, st: b.st, wear: b.wear, name: monName(b.key, b.st), lv: b.lv, hp: b.hp, max: b.max, sub: stSub(b) },
      me: { key: a.key, st: a.st, wear: a.wear, name: monName(a.key, a.st), lv: a.lv, hp: a.hp, max: a.max, sub: stSub(a) },
      team: VS.A.T.map(x => ({ key: x.key, st: x.st, down: x.hp <= 0 })) }; };
  BT.next = () => { if (vsOver()) return; BT.reveal = false; BT.q = pickUnitQ(0, 99); BT.wait = false; inReset(BT.q); drawBattle(); };
  BT.answer = (ok, q) => {
    const me = VS.turn === 'A' ? VS.A : VS.B, op = VS.turn === 'A' ? VS.B : VS.A, a = alive(me.T), d = alive(op.T);
    if (VS.turn === 'A') { rec(q._u.id[0], ok); if (ok) { VS.okA++; const lk = S.mons[a.key]; if (lk) giveExp(a.key, 3); } }
    BT.reveal = !ok; BT.fx = {}; sfx(ok ? 'hit' : 'miss');
    const mine = () => { if (a.hp <= 0 || d.hp <= 0) return ''; if (!ok) { BT.fx.en = 'MISS'; return `${monName(a.key, a.st)}の こうげきは はずれた！`; }
      const r = abHit0(a, d); d.hp = Math.max(0, d.hp - r.dmg); BT.fx.en = '−' + r.dmg;
      return `${monName(a.key, a.st)}の ${r.waza ? `<b>${WAZA[a.key] || 'ひっさつわざ'}</b>` : 'こうげき'}！ ${r.dmg}の ダメージ${r.eff ? ' <b class="batsu">こうかは ばつぐんだ！</b>' : ''}${d.hp <= 0 ? ` ${monName(d.key, d.st)}は たおれた！` : ''}`; };
    let msg = '';
    if (VS.mode === 'ghost') {   // ゴーストも こうげき。すばやい ほうが 先
      const g = d, dom = q._u.id[0], hit = Math.random() < (VS.B.p.acc[dom] != null ? VS.B.p.acc[dom] : .5);
      const ghost = () => { if (g.hp <= 0 || a.hp <= 0) return ''; if (!hit) return 'ゴーストの こうげきは はずれた！';
        const r = abHit0(g, a); a.hp = Math.max(0, a.hp - r.dmg); BT.fx.me = '−' + r.dmg; return `ゴーストの ${monName(g.key, g.st)}の こうげき！ ${r.dmg}の ダメージ${a.hp <= 0 ? ` ${monName(a.key, a.st)}は たおれた…` : ''}`; };
      const gFirst = g.spd > a.spd || (g.spd === a.spd && Math.random() < .5);
      msg = (gFirst ? [`💨 ${monName(g.key, g.st)}の ほうが すばやい！`, ghost(), mine()] : [mine(), ghost()]).filter(Boolean).join('<br>');
    } else msg = mine();
    if (VS.mode === 'local') VS.turn = VS.turn === 'A' ? 'B' : 'A';
    VS.round++; BT.msg = msg; BT.wait = true; save();
    BT.btn = vsOver(true) ? nextBtn('vsEnd()', 'けっかへ') : nextBtn('BT.next()', VS.mode === 'local' ? `つぎは ${VS.turn === 'A' ? pName(VS.A.p) : pName(VS.B.p)} の ばん →` : 'つぎへ →');
    drawBattle(BT.fx.me ? 'x' : ok ? 'o' : 'miss');
  };
  BT.quit = () => { BT = null; VS = null; vsTop(); };
  BT.next();
}
function vsOver(peek) { const over = !alive(VS.A.T) || !alive(VS.B.T) || VS.round >= 40; if (over && !peek) vsEnd(); return over; }
function vsEnd() {
  const hp = T => T.reduce((a, m) => a + m.hp, 0), a = hp(VS.A.T), b = hp(VS.B.T), win = a > b ? 'A' : b > a ? 'B' : '';
  if (win === 'A') { S.party.forEach(k => giveExp(k, 20)); }
  save(); BT = null; const W = win && VS[win];
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><h1 class="t" style="margin-top:20px">${win ? `<span style="color:#FFD84D">${pName(W.p)}</span> の かち！` : 'ひきわけ！'}</h1>
    <div class="row" style="justify-content:center;margin:16px 0">${(W ? W.p.team : VS.A.p.team).map(m => monSvg(m.key, m.st, { size: 110, wear: m.wear, cls: 'bob' })).join('')}</div>
    <p>のこり HP　${pName(VS.A.p)} ${a}　／　${pName(VS.B.p)} ${b}</p>${win === 'A' ? '<p>チームに けいけんち +20！</p>' : ''}${nextBtn('vsTop()', 'たいせんへ もどる')}</div>`;
  VS = null;
}

// ---------------- 先生の 大会 ----------------
let TK = null;
function taikaiScreen() {
  window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr paper">${head('先生の 大会', 'vsTop()')}
    <div class="card"><b>みんなの コードを はりつける</b>（1行に 1人）<textarea class="tx" id="codes" placeholder="KZ-…&#10;KZ-…">${TK ? TK.raw : ''}</textarea>
      <p class="sub">オートバトルで たたかう。つよさは カズモンの しゅるい・レベル・進化で きまる（HP・こうげき・ぼうぎょ・すばやさ）。すばやい ほうが 先に こうげき、3回に 1回 ひっさつわざ、タイプの 相性も ある。</p>
      <button class="btn y" onclick="taikaiMake()">トーナメントを つくる</button></div><div id="tk"></div></div>`;
  if (TK) drawTaikai();
}
function taikaiMake() {
  const raw = $('#codes').value, seen = new Set(), ps = [];
  let bad = 0; raw.split(/\n+/).map(x => x.trim()).filter(Boolean).forEach(l => { const p = readCode(l); if (!p) { bad++; return; } const id = p.no + ':' + p.nick; if (seen.has(id)) return; seen.add(id); ps.push(p); });
  if (ps.length < 2) return toast('2人いじょうの コードが ひつようです');
  for (let i = ps.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ps[i], ps[j]] = [ps[j], ps[i]]; }
  let n = 1; while (n < ps.length) n *= 2;
  const slots = Array.from({ length: n }, (_, i) => ps[i] || null), r0 = [];
  // 不戦勝が かたよらない ように ならべる
  const order = []; for (let i = 0; i < n / 2; i++) order.push([slots[i], slots[n - 1 - i]]);
  order.forEach(([a, b]) => r0.push({ a, b, w: null, log: '' }));
  TK = { raw, rounds: [r0], ri: 0, mi: 0, bad, champ: null };
  r0.forEach(m => { if (!m.a || !m.b) { m.w = m.a || m.b; m.log = 'ふせんしょう'; } });
  drawTaikai(); if (bad) toast(`よめない コードが ${bad}こ ありました`);
}
function simMatch(pa, pb) { const r = abSim(pa, pb); return { w: r.win === 'A' ? pa : pb, log: r.log, r }; }
// 回戦が おわったら つぎの 回戦を つくる
function taikaiAdv() {
  const R = TK.rounds[TK.ri]; if (!R || !R.every(x => x.w)) return;
  if (R.length === 1) { TK.champ = R[0].w; TK.auto = false; return; }
  const nx = []; for (let i = 0; i < R.length; i += 2) nx.push({ a: R[i].w, b: R[i + 1].w, w: null, log: '' }); TK.rounds.push(nx); TK.ri++;
  nx.forEach(m => { if (!m.a || !m.b) { m.w = m.a || m.b; m.log = 'ふせんしょう'; } }); taikaiAdv();
}
function taikaiStep(all) {   // けっかだけ すすめる
  do { const R = TK.rounds[TK.ri]; if (!R) return; const m = R.find(x => !x.w); if (m) { const res = simMatch(m.a, m.b); m.w = res.w; m.log = res.log; } taikaiAdv(); if (!all) break; } while (!TK.champ);
  drawTaikai();
}
function taikaiWatch(auto) {   // オートバトルを 見る（auto なら おわるまで じどうで つぎへ）
  if (auto != null) TK.auto = auto; const R = TK.rounds[TK.ri]; if (!R) return; const m = R.find(x => !x.w); if (!m) return;
  const name = R.length === 1 ? 'けっしょう' : R.length === 2 ? 'じゅんけっしょう' : `${TK.ri + 1}回戦`;
  abPlay(m.a, m.b, `大会 ${name}`, (win, r) => {
    if (!win) { TK.auto = false; return taikaiScreen(); }
    m.w = win === 'A' ? m.a : m.b; m.log = r.log; taikaiAdv(); taikaiScreen();
    toast(`${pName(m.w)} の かち！`, 1600);
    if (TK.auto && !TK.champ) TK.tm = setTimeout(() => { if (TK && TK.auto && $('#tk')) taikaiWatch(); }, 2200);
  });
}
function drawTaikai() {
  const nm = p => p ? `<span style="display:inline-flex;align-items:center;gap:4px">${monSvg(p.team[0].key, p.team[0].st, { size: 28, wear: p.team[0].wear })}${pName(p)}</span>` : '—';
  $('#tk').innerHTML = `${TK.champ ? `<div class="card" style="text-align:center;background:#FFF6D6"><div style="font-size:22px;font-weight:900">ゆうしょう</div><div style="font-size:34px;font-weight:900;color:#E08A00">${pName(TK.champ)}</div><div class="row" style="justify-content:center">${TK.champ.team.map(m => monSvg(m.key, m.st, { size: 100, wear: m.wear, cls: 'bob' })).join('')}</div></div>` : ''}
    <div class="row" style="margin-bottom:8px">${TK.champ ? '' : TK.auto ? `<button class="btn wh" onclick="TK.auto=false;clearTimeout(TK.tm);drawTaikai()">じどうを とめる</button>` : `<button class="btn y" onclick="taikaiWatch(true)">▶ じどうで すすめる</button><button class="btn wh" onclick="taikaiWatch(false)">つぎの しあいを 見る</button><button class="btn wh" onclick="taikaiStep(true)">けっかだけ 出す</button>`}<button class="btn wh" onclick="if(TK)clearTimeout(TK.tm);TK=null;taikaiScreen()">つくりなおす</button></div>
    <div class="bracket">${TK.rounds.map((R, i) => `<div class="rd"><b>${R.length === 1 ? 'けっしょう' : R.length === 2 ? 'じゅんけっしょう' : `${i + 1}回戦`}</b>${R.map(m => `<div class="m"><div class="${m.w ? (m.w === m.a ? 'w' : 'l') : ''}">${nm(m.a)}</div><div class="${m.w ? (m.w === m.b ? 'w' : 'l') : ''}">${nm(m.b)}</div>${m.log ? `<div style="font-size:11px;color:#55607E">${m.log}</div>` : ''}</div>`).join('')}</div>`).join('')}</div>`;
}

// ---------------- 先生用：クラスの まとめ（コードは この 端末の 中だけで よむ） ----------------
const TKEY = 'kazumon_sensei';
function senseiScreen() {
  window.scrollTo(0, 0); BT = null; let raw = ''; try { raw = localStorage.getItem(TKEY) || ''; } catch (e) { }
  $('#app').innerHTML = `<div class="scr paper">${head('クラスの まとめ（先生用）', 'vsTop()')}
    <div class="card noprint"><b>子どもの たいせんコードを はりつける</b>（1行に 1人）<textarea class="tx" id="scodes" style="height:120px" placeholder="KZ-…&#10;KZ-…">${esc(raw)}</textarea>
      <p class="sub">コードに 入っているのは 出席番号・ニックネーム・領域ごとの 正答率・解いた 問題数（およそ）・単元の すすみ・単元ごとの つまずきと ヒントの 使い方 だけです。この 画面の 中だけで よみ、どこにも 送りません。</p>
      <button class="btn y" onclick="senseiMake()">まとめる</button> <button class="btn wh" onclick="window.print()">印刷</button> <button class="btn wh" onclick="if(confirm('はりつけた コードを けす？')){localStorage.removeItem('${TKEY}');senseiScreen()}">コードを けす</button></div>
    <div id="sout"></div></div>`;
  if (raw) senseiMake();
}
function senseiMake() {
  const raw = $('#scodes').value; try { localStorage.setItem(TKEY, raw); } catch (e) { }
  const map = new Map(); let bad = 0;
  raw.split(/\n+/).map(x => x.trim()).filter(Boolean).forEach(l => { const p = readCode(l); if (!p) { bad++; return; } map.set(p.no + ':' + p.nick, p); });
  const ps = [...map.values()].sort((a, b) => a.no - b.no);
  if (!ps.length) { $('#sout').innerHTML = `<div class="card">よめる コードが ありません${bad ? `（よめない 行 ${bad}）` : ''}。</div>`; return; }
  const D = ['A', 'B', 'C', 'D'], pc = x => Math.round(x * 100);
  const cell = (p, d) => { const has = !p.cnt || p.cnt[d] > 0, v = pc(p.acc[d]); if (!has) return '<td class="na">—</td>';
    return `<td class="${v < 60 ? 'lo' : v >= 80 ? 'hi' : ''}">${v}%${p.cnt ? `<small>${p.cnt[d]}問</small>` : ''}</td>`; };
  const avg = d => { const l = ps.filter(p => !p.cnt || p.cnt[d] > 0); return l.length ? pc(l.reduce((a, p) => a + p.acc[d], 0) / l.length) : null; };
  const v5 = ps.filter(p => p.err != null), v2 = ps.filter(p => p.units), v3 = ps.filter(p => p.stum), lvMax = p => Math.max(...p.team.map(m => m.lv));
  const weak = p => { const l = D.filter(d => (!p.cnt || p.cnt[d] > 0) && p.acc[d] < .6).map(d => TYPES[d].dom); return l.join('・'); };
  $('#sout').innerHTML = `<div class="card"><b>領域ごとの 正答率</b>（${ps.length}人${bad ? `・よめない 行 ${bad}` : ''}）　<span class="sub">60%未満は 赤、80%以上は 緑</span>
    <div class="stbl"><table><tr><th>No.</th><th>ニックネーム</th>${D.map(d => `<th style="color:${TYPES[d].col}">${TYPES[d].dom}</th>`).join('')}<th>Lv</th><th>ボスまで<br>たおした 単元</th><th>気になる 領域</th><th>つまずき 単元</th></tr>
      ${ps.map(p => `<tr><td>${p.no || ''}</td><td>${esc(p.nick)}</td>${D.map(d => cell(p, d)).join('')}<td>${lvMax(p)}</td><td>${p.units ? Object.values(p.units).filter(x => x >= 2).length + ' / ' + UNITS.length : '—'}</td><td class="wk">${weak(p)}</td><td class="wk">${p.stum ? UNITS.filter(u => p.stum[u.id]).map(u => u.name).join('・') : '—'}</td></tr>`).join('')}
      <tr class="avg"><td></td><td>クラス平均</td>${D.map(d => { const a = avg(d); return `<td>${a == null ? '—' : a + '%'}</td>`; }).join('')}<td></td><td></td><td></td><td></td></tr></table></div>
    <p class="sub">正答率は ゲームの 中で 解いた 問題 ぜんぶ（やせい・ボス・ちょうせんしゃ・くさむら・ジム・夢幻の塔・たいせん）の 合計です。問題数が 少ない 子は ぶれやすいので、参考に して ください。</p></div>
    ${v5.length ? `<div class="card"><b>まちがいの 種類</b>（新しい コードの ${v5.length}人）<span class="sub">　同じ 種類の まちがいが 2回 いじょう ある 子</span>
    <div class="stbl"><table><tr><th>種類</th><th>人数</th><th>出席番号</th></tr>${ERR_NM.map((nm, i) => { const l = v5.filter(p => p.err & (1 << i)); return `<tr><td style="text-align:left">${nm}</td><td class="${l.length / v5.length >= .3 ? 'lo' : ''}">${l.length}</td><td style="text-align:left">${l.map(p => p.no).join('・')}</td></tr>`; }).join('')}</table></div>
    <p class="sub">苦手道場・単元バトル・計算道場で まちがえた 答えから 自動で 見分けた めやすです（見分けられない まちがいは 数えていません）。</p></div>` : ''}
    ${v2.length ? `<div class="card"><b>単元ごとの すすみ</b>（新しい コードの ${v2.length}人）<span class="sub">　やせい／ボス／ちょうせんしゃ を たおした 人数</span>
    <div class="stbl"><table><tr><th>単元</th><th>学年</th><th>やせい</th><th>ボス</th><th>ちょうせんしゃ</th><th>つまずき</th><th>ヒント<br>多め</th></tr>
      ${UNITS.map(u => { const c = k => v2.filter(p => p.units[u.id] >= k).length, b = c(2), r = b / v2.length;
        return `<tr><td style="text-align:left"><span style="color:${TYPES[u.id[0]].col}">●</span> ${u.name}</td><td>${u.grade}</td><td>${c(1)}</td><td class="${r < .3 ? 'lo' : r >= .7 ? 'hi' : ''}">${b}</td><td>${c(3)}</td><td class="${v3.filter(p => p.stum[u.id]).length ? 'lo' : ''}">${v3.length ? v3.filter(p => p.stum[u.id]).length : '—'}</td><td>${v3.length ? v3.filter(p => p.hintU[u.id]).length : '—'}</td></tr>`; }).join('')}</table></div>
    <p class="sub">ボスを たおした 人が 3わり未満の 単元は 赤。まだ 手を つけていない だけの 場合も あります。<br>つまずき＝その 単元で 5問 いじょう といて 正答率が 6わり未満の 人数。ヒント多め＝ヒントを 3回 いじょう、問題の 3わり いじょうで 見た 人数（第19版 いこうの コード）。</p></div>` : '<div class="card sub">単元ごとの すすみは、第6版 いこうの コードで 見られます。</div>'}`;
}
