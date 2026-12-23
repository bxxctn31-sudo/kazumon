const APP_VER = '46';
// ===== カズモン：きほん（ほぞん・モンスターの 絵・レベル・ごほうび・こたえの 入力） =====
const KEY = 'kazumon_v1';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const U = id => UNITS.find(u => u.id === id) || (typeof JR !== 'undefined' ? JR.find(u => u.id === id) : undefined);
const domOf = id => id[0];

let S = null;
function blank() {
  return { v: 1, nick: '', no: 0, mons: {}, party: [], kakera: { A: 0, B: 0, C: 0, D: 0 }, units: {}, kise: [], acc: { A: [0, 0], B: [0, 0], C: [0, 0], D: [0, 0] },
    tower: { best: 0, kiseAt: 0 }, pet: '', made: today(), gym: {}, shiny: {}, hof: '', egg: null, gymMig: 1 };
}
function load() { try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; } if (S) { const old = !S.gymMig; S = Object.assign(blank(), S); if (old) { ['A', 'B', 'C', 'D'].forEach(d => { if (UNITS.filter(u => u.id[0] === d && us(u.id).norm > 0).length >= 2) S.gym[d] = 'old'; }); S.gymMig = 1; } let nw = false; Object.values(S.mons).forEach(m => { if (!m.iv) { m.iv = rndIv(3); nw = true; } }); if (nw) save(); } return S; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('ほぞん できませんでした'); } }
const us = id => (S.units[id] = S.units[id] || { seen: 0, easy: 0, norm: 0, normDay: '', chal: 0 });
const lead = () => S.party[0];
const dispName = k => (S.mons[k] && S.mons[k].nm) || (k === S.starter && S.nick && !S.mons[k].x ? S.nick : monName(k, S.mons[k].st));
function toast(t, ms = 2200) { const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms); }

// 分数「3/4」を たての 分数に（タグの 中は さわらない）
function fr(html) {
  return String(html).split(/(<[^>]+>)/).map(s => s.startsWith('<') ? s : s.replace(/(\d+)と(\d+)\/(\d+)/g, '$1<span class="f"><span class="n">$2</span><span class="d">$3</span></span>')
    .replace(/(\d+)\/(\d+)/g, '<span class="f"><span class="n">$1</span><span class="d">$2</span></span>')).join('');
}

// ---- モンスターの 絵 ----
const NOFLIP = ['okucho', 'shishago', 'baisuma', 'xphinx', 'bunbun', 'hyakuryu'];
function monSvg(key, st = 0, o = {}) {
  const m = MON[key]; if (!m) return '';
  if (NOFLIP.includes(key) && o.style) o = Object.assign({}, o, { style: o.style.replace(/transform:scaleX\(-1\);?/, '') });   // 文字の ある 子は うら返さない
  const w = o.wear || {}, size = o.size || 160, px = typeof size === 'number' ? size + 'px' : size;
  const c = w.c && (w.c === 'shiny' ? { css: iroCss(key) } : KISE.find(k => k.id === w.c)), a = w.a && KISE.find(k => k.id === w.a);
  return `<div class="mon${o.sh ? ' sh' : ''}${o.cls ? ' ' + o.cls : ''}" style="width:${px};height:${px};${o.style || ''}">${a && !o.sh ? `<i class="aura ${a.aura}"></i>` : ''}`
    + `${m.draw[st]().replace('<svg ', `<svg style="${c && !o.sh ? `filter:${c.css}` : ''}" `)}</div>`;
}
const SHINY = { id: 'shiny', kind: 'c', name: '色違い', css: '' };
// 色違い：種類ごとに きまった 色（＋ キラキラ）
const IRO_DEG = [150, 200, 95, 290, 45, 250, 320, 120, 180, 60, 230, 30, 270, 110, 340, 160, 80, 210, 300];
const iroCss = key => `hue-rotate(${IRO_DEG[Math.max(0, SPECIES.indexOf(key)) % IRO_DEG.length]}deg) saturate(1.35) drop-shadow(0 0 4px #FFD84D) drop-shadow(0 0 3px #FFD84D)`;
const iroRate = () => (S.shinyUp && S.shinyUp >= today() ? 4 : 1);   // 苦手を こくふく した つぎの 日まで 4倍
const monName = (key, st) => MON[key].name[st];
const myMon = key => S.mons[key];
const mDraw = (key, size, o = {}) => { const m = S.mons[key]; return monSvg(key, m ? m.st : 0, Object.assign({ wear: m && m.wear, size }, o)); };
const typeTag = t => `<span class="tag" style="background:${TYPES[t].col}">${TYPES[t].name}</span>`;
const gem = (t, n) => `<span class="kakera"><i class="gem" style="background:${TYPES[t].col}"></i>${n != null ? '×' + n : ''}</span>`;

// さいのう（個体値）：HP・こうげき・ぼうぎょ・すばやさ 0〜15。つよさは −10%〜＋10%
const rndIv = (min = 0) => Array.from({ length: 4 }, () => min + Math.floor(Math.random() * (16 - min)));
const ivMul = (iv, i) => iv ? 1 + (iv[i] - 7.5) / 75 : 1;
const stTop = k => S.mons[k] ? Math.max(S.mons[k].st, (S.top || {})[k] || 0) : -1;   // その しゅるいで いちばん しんかした すがた

// ---- バッジ・レベル ----
const badges = () => ['A', 'B', 'C', 'D'].filter(d => S.gym && S.gym[d]);   // ジムに かつと もらえる
const lvCap = () => LV_CAP[badges().length];
let capGot = [];   // さいごの giveExp で、あまった けいけんちから できた かけら
const stumble = s => !!(s.a && s.a[1] >= 5 && s.a[0] / s.a[1] < .6);   // 単元で つまずいて いそう
function giveExp(key, n) {   // けいけんち。上がった レベルを かえす
  const m = S.mons[key]; if (!m) return 0;
  const nk = m.nk || 0; n = Math.round(n * (nk >= 10 ? 1.2 : nk >= 5 ? 1.1 : 1));
  const cap = lvCap(), lv0 = m.lv; m.exp += n;
  while (m.lv < cap && m.exp >= needExp(m.lv)) { m.exp -= needExp(m.lv); m.lv++; }
  capGot = [];
  if (m.lv >= cap) { const keep = needExp(m.lv) - 1;
    if (m.exp > keep) { m.over = (m.over || 0) + m.exp - keep; m.exp = keep;
      while (m.over >= CAP_GEM) { m.over -= CAP_GEM; const t = ['A', 'B', 'C', 'D'].sort((a, b) => S.kakera[a] - S.kakera[b])[0]; S.kakera[t]++; capGot.push(t); } } }
  return m.lv - lv0;
}
function addMon(key) {
  if (S.mons[key]) return false;
  S.mons[key] = { st: isSolo(key) ? 2 : 0, lv: 1, exp: 0, atk: 0, nk: 0, wear: {}, got: today(), iv: rndIv(LEGEND.includes(key) ? 8 : 3) };
  if (S.party.length < 3) S.party.push(key);
  return true;
}
// しんかの じょうけん
function evoCheck(key) {
  const m = S.mons[key]; if (!m || m.st >= 2 || isSolo(key)) return null;
  const own = MON[key].type, have = ['A', 'B', 'C', 'D'].filter(t => S.kakera[t] > 0);
  if (m.st === 0) {
    const norm = !!m.boss || (HOME[key] || []).some(id => us(id).norm > 0), other = have.filter(t => t !== own);
    return { to: 1, items: [[`どこかの 単元で、${esc(dispName(key))}を リーダーに して ボスに かつ`, norm], [`レベル ${EVO.lv2} いじょう（いま ${m.lv}）`, m.lv >= EVO.lv2], [STRONG[own] ? `${TYPES[own].name}いがいの 色の かけら 1こ` : 'どの 色でも かけら 1こ', other.length > 0]],
      ok: norm && m.lv >= EVO.lv2 && other.length > 0, use: other.sort((a, b) => S.kakera[b] - S.kakera[a]).slice(0, 1) };
  }
  return { to: 2, items: [[`レベル ${EVO.lv3} いじょう（いま ${m.lv}、上限 ${lvCap()}）`, m.lv >= EVO.lv3], [`ちがう 色の かけら 3しゅるい（いま ${have.length}しゅるい）`, have.length >= 3]],
    ok: m.lv >= EVO.lv3 && have.length >= 3, use: have.sort((a, b) => S.kakera[b] - S.kakera[a]).slice(0, 3) };
}
function addNk(m) { m.nk = Math.min(10, (m.nk || 0) + 1); if (m.nk >= 10 && !m.nkMax) { m.nkMax = 1; const k = nextKise(); if (k) setTimeout(() => toast(`なかよし MAX！ きせかえ「${k.name}」を ゲット！`, 3500), 300); } }
function nextKise() { const k = KISE.find(k => k.kind !== 'c' && !S.kise.includes(k.id)); if (k) S.kise.push(k.id); return k; }
function rec(dom, ok) { const a = S.acc[dom] || S.acc.A; a[1]++; if (ok) { a[0]++; if (S.egg && !S.egg.done && S.egg.n < EGG_N) S.egg.n++; } }
const accRate = d => { const a = S.acc[d]; return a[1] ? a[0] / a[1] : 0.5; };

// ---- こたえの 入力（キーパッド） ----
let IN = null;
function inReset(q) {
  const a = String(Array.isArray(q.a) ? '' : q.a).split('|')[0];
  IN = { t: q.t || '', mode: q.t === 'ratio' ? 'r' : a.includes('と') ? 'm' : a.includes('/') ? 'f' : 'n', v: { a: '', w: '', n: '', d: '', r0: '', r1: '' }, f: 'a' };
  IN.f = IN.mode === 'f' ? 'n' : IN.mode === 'm' ? 'w' : IN.mode === 'r' ? 'r0' : 'a';
}
function inHtml(q) {
  if (q.t === 'choice') return `<div class="opts${q.o.some(o => String(o).replace(/<[^>]+>/g, '').length > 8) ? ' col' : ''}">${q.o.map((o, i) => `<button onclick="answer(${i})">${fr(o)}</button>`).join('')}</div>`;
  const v = IN.v, bx = k => `<div class="box${IN.f === k ? ' on' : ''}" onclick="inFocus('${k}')">${esc(v[k]) || '&nbsp;'}</div>`;
  const frac = `<div class="fbox">${bx('n')}<div class="bar"></div>${bx('d')}</div>`;
  const body = IN.mode === 'r' ? `${bx('r0')}<b style="font-size:34px">：</b>${bx('r1')}` : IN.mode === 'f' ? frac : IN.mode === 'm' ? `${bx('w')}${frac}` : bx('a');
  return `${IN.mode !== 'r' ? `<div class="modes"><button class="${IN.mode === 'n' ? 'on' : ''}" onclick="inMode('n')">ふつうの 数</button><button class="${IN.mode === 'f' ? 'on' : ''}" onclick="inMode('f')">分数</button><button class="${IN.mode === 'm' ? 'on' : ''}" onclick="inMode('m')">帯分数</button></div>` : ''}
    <div class="ans">${body}${q.u ? `<b style="font-size:24px">${esc(q.u)}</b>` : ''}</div>
    <div class="kp">${['7', '8', '9', '⌫', '4', '5', '6', '.', '1', '2', '3', 'next', '0', q.neg ? '−' : '00', 'clr', 'go'].map(k => k === 'go' ? `<button class="go" onclick="answer()">こたえる</button>`
      : k === 'next' ? `<button class="m" onclick="inNext()">${IN.mode === 'f' || IN.mode === 'm' ? '分子⇔分母' : IN.mode === 'r' ? '左⇔右' : '　'}</button>` : k === 'clr' ? `<button class="m" onclick="inClr()">けす</button>`
        : `<button onclick="inKey('${k}')">${k}</button>`).join('')}</div>`;
}
function inFocus(k) { IN.f = k; redrawIn(); }
function inMode(m) { IN.mode = m; IN.f = m === 'f' ? 'n' : m === 'm' ? 'w' : 'a'; redrawIn(); }
function inNext() { const order = IN.mode === 'f' ? ['n', 'd'] : IN.mode === 'm' ? ['w', 'n', 'd'] : IN.mode === 'r' ? ['r0', 'r1'] : ['a']; IN.f = order[(order.indexOf(IN.f) + 1) % order.length]; redrawIn(); }
// 矢印キー：分数は 上下で 分子・分母、帯分数は 左右で 整数・分数、比は 左右
function inArrow(k) {
  const f = IN.f; let t = f;
  if (IN.mode === 'r') t = k === 'l' ? 'r0' : k === 'r' ? 'r1' : f;
  else if (k === 'l') t = IN.mode === 'm' ? 'w' : f;
  else if (f === 'w') t = k === 'd' ? 'd' : 'n';
  else t = k === 'u' ? 'n' : k === 'd' ? 'd' : f;
  if (t !== f) inFocus(t);
}
function inClr() { for (const k in IN.v) IN.v[k] = ''; inMode(IN.mode); }
function inKey(k) { const v = IN.v; if (k === '−') { v[IN.f] = v[IN.f].startsWith('-') ? v[IN.f].slice(1) : '-' + v[IN.f]; return redrawIn(); } if (k === '⌫') v[IN.f] = v[IN.f].slice(0, -1); else if (v[IN.f].length < 9) { if (k === '.' && v[IN.f].includes('.')) return; v[IN.f] += k; } redrawIn(); }
function inValue() {
  const v = IN.v;
  if (IN.mode === 'r') return [v.r0, v.r1];
  if (IN.mode === 'f') return v.n && v.d ? `${v.n}/${v.d}` : '';
  if (IN.mode === 'm') return v.w && v.n && v.d ? `${v.w}と${v.n}/${v.d}` : '';
  return v.a;
}
function redrawIn() { const el = $('#inp'); if (el && BT && BT.q) el.innerHTML = inHtml(BT.q); }
document.addEventListener('keydown', e => {
  if (!IN || !BT || !BT.q || BT.wait || BT.q.t === 'choice' || !$('#inp')) return;
  const ar = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[e.key];
  if (ar) { if (IN.mode !== 'n') { e.preventDefault(); inArrow(ar); } return; }
  if (/^[0-9.]$/.test(e.key)) inKey(e.key); else if (e.key === 'Backspace') inKey('⌫'); else if (e.key === '-' && BT.q.neg) inKey('−'); else if (e.key === 'Enter') answer(); else if (e.key === 'Tab' || e.key === '/') { e.preventDefault(); inNext(); }
});
function judgeQ(q, ans) {
  if (q.t === 'choice') return ans === q.a ? 'o' : 'x';
  if (q.t === 'ratio') { if (ans.some(x => !x)) return 'n'; if (q.strict) return ans[0] === q.a[0] && ans[1] === q.a[1] ? 'o' : 'x'; return ans.every((x, j) => qjudge(x, q.a[j]) === 'o') ? 'o' : 'x'; }
  if (!ans) return 'n';
  return qjudge(ans, q.a);
}
const ansText = q => Array.isArray(q.a) ? q.a.join(' ： ') : fr(String(q.a).split('|')[0].replace(/^R:([\d.]+):([\d.]+)$/, '$1〜$2')) + (q.u ? ' ' + esc(q.u) : '');

// その すがたを もう 見たか（つかまえた・しんかさせた・バトルで 出あった）
function seenForm(key, st) { const m = S.mons[key]; return (m && m.st >= st) || ((S.seenSt || {})[key] || -1) >= st; }
function markSeen(key, st) { S.seenSt = S.seenSt || {}; if ((S.seenSt[key] ?? -1) < st) S.seenSt[key] = st; }
