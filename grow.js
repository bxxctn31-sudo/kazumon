// ===== カズモン 第35版：なかよしの すがた・もようの すがた（分岐）・たまごの もよう・おくりものコード・BGM =====
//  care2.js の あと、kind.js の 前に 読む。

// ---------- もようの すがた（さいごの すがたに、よく といた 領域の オーラと もよう）----------
const BR_NM = { A: 'ほのおの もよう', B: 'このはの もよう', C: 'なみの もよう', D: 'ほしの もよう' };
const topDom = () => ['A', 'B', 'C', 'D'].sort((a, b) => S.acc[b][0] - S.acc[a][0])[0];
const brParts = {
  A: (x, y, s) => `<path d="M${x} ${y + 9 * s} q${-7 * s} ${-6 * s} ${-2 * s} ${-15 * s} q${1 * s} ${6 * s} ${5 * s} ${5 * s} q${-1 * s} ${-6 * s} ${4 * s} ${-12 * s} q${6 * s} ${12 * s} ${1 * s} ${22 * s} z" fill="#FF7A2E" stroke="#C2410C" stroke-width="2"/><path d="M${x} ${y + 7 * s} q${-3 * s} ${-3 * s} 0 ${-8 * s} q${3 * s} ${4 * s} 0 ${8 * s}z" fill="#FFD84D"/>`,
  B: (x, y, s) => `<path d="M${x - 9 * s} ${y + 6 * s} Q${x - 8 * s} ${y - 9 * s} ${x + 9 * s} ${y - 8 * s} Q${x + 8 * s} ${y + 8 * s} ${x - 9 * s} ${y + 6 * s}Z" fill="#5CCB6E" stroke="#1F7A38" stroke-width="2"/><path d="M${x - 8 * s} ${y + 5 * s} L${x + 7 * s} ${y - 6 * s}" stroke="#1F7A38" stroke-width="1.6"/>`,
  C: (x, y, s) => `<circle cx="${x}" cy="${y}" r="${7 * s}" fill="rgba(150,210,255,.45)" stroke="#3D8FE0" stroke-width="2"/><circle cx="${x - 2.5 * s}" cy="${y - 2.5 * s}" r="${2 * s}" fill="#fff"/>`,
  D: (x, y, s) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 3.6 : 9) * s; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; } return `<path d="${d}Z" fill="#FFE27A" stroke="#B98A00" stroke-width="2" stroke-linejoin="round"/>`; },
};
const BR_COL = { A: '#FF7A2E', B: '#3DB45C', C: '#3D8FE0', D: '#9161D6' };
function brBack(d) { return `<svg class="kacc back kbr" viewBox="0 0 240 240"><defs><radialGradient id="kbrg${d}"><stop offset=".55" stop-color="${BR_COL[d]}" stop-opacity="0"/><stop offset=".8" stop-color="${BR_COL[d]}" stop-opacity=".35"/><stop offset="1" stop-color="${BR_COL[d]}" stop-opacity="0"/></radialGradient></defs><circle cx="120" cy="128" r="112" fill="url(#kbrg${d})"/></svg>`; }
function brFront(d) { const pos = [[34, 70, 1.2], [206, 84, 1], [24, 160, .9], [214, 170, 1.15], [62, 214, .8], [182, 220, .85]];
  return `<svg class="kacc front kbr" viewBox="0 0 240 240">${pos.map(([x, y, s], i) => `<g class="kbrp" style="animation-delay:${-i * .5}s">${brParts[d](x, y, s)}</g>`).join('')}</svg>`; }

// ---------- なかよしの すがた（なかよし MAX ＋ さいごの すがた。もとの 12しゅ）----------
const NF_MOT = { tenten: '•', kake: '×', placchi: '+', moji: 'x', koron: '○', kame: '△', tile: '▦', enban: 'π', toke: '⏲', hayate: '≫', shark: '%', graphy: '▮' };
const NF_COL = { A: ['#FFB0C8', '#FF6F9C'], B: ['#B8F0C8', '#4CC27A'], C: ['#BFE3FF', '#4AA3F0'], D: ['#E2CCFF', '#A574F0'] };
function nfWing(key, side) {
  const [c1, c2] = NF_COL[MON[key].type] || NF_COL.A, s = side, x = 120 + s * 30;
  return `<path d="M${x} 118 C${x + s * 30} 60 ${x + s * 98} 50 ${x + s * 92} 100 C${x + s * 112} 118 ${x + s * 96} 168 ${x + s * 62} 158 C${x + s * 48} 182 ${x + s * 12} 170 ${x} 140 Z" fill="url(#nfw${key})" stroke="${c2}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M${x + s * 14} 120 C${x + s * 40} 92 ${x + s * 70} 86 ${x + s * 78} 104" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
    <text x="${x + s * 62}" y="${138}" font-size="26" font-weight="900" text-anchor="middle" fill="#fff" stroke="${c2}" stroke-width="1.5">${NF_MOT[key] || '♥'}</text>`;
}
function nfBack(key) { const [c1, c2] = NF_COL[MON[key].type] || NF_COL.A;
  return `<svg class="kacc back knf" viewBox="0 0 240 240"><defs><linearGradient id="nfw${key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs><g transform="translate(120 128) scale(.8) translate(-120 -128)">${nfWing(key, -1)}${nfWing(key, 1)}</g></svg>`; }
function nfFront(key) {
  const h = (typeof HEADY !== 'undefined' && HEADY[key + 2]) || [120, 40, 100], [c1, c2] = NF_COL[MON[key].type] || NF_COL.A, y = Math.max(14, h[1] - 6), w = Math.max(54, Math.min(110, h[2] * .8));
  const heart = (x, yy, r, f) => `<path d="M${x} ${yy + r * .9} C${x - r * 1.6} ${yy - r * .2} ${x - r * .7} ${yy - r * 1.3} ${x} ${yy - r * .35} C${x + r * .7} ${yy - r * 1.3} ${x + r * 1.6} ${yy - r * .2} ${x} ${yy + r * .9}Z" fill="${f}" stroke="#fff" stroke-width="2"/>`;
  return `<svg class="kacc front knf" viewBox="0 0 240 240"><ellipse cx="${h[0]}" cy="${y}" rx="${w / 2}" ry="${w / 7}" fill="none" stroke="#FFE27A" stroke-width="5" opacity=".95"/><ellipse cx="${h[0]}" cy="${y}" rx="${w / 2}" ry="${w / 7}" fill="none" stroke="#fff" stroke-width="1.5"/>
    ${heart(h[0], y - 2, 9, c2)}${heart(30, 46, 7, c1)}${heart(212, 60, 6, c1)}${heart(200, 206, 8, c2)}</svg>`;
}
const nfOk = (key, st) => st === 2 && WILD.includes(key);
{ const _ms = monSvg; monSvg = function (key, st = 0, o = {}) { let html = _ms(key, st, o); const w = o.wear || {};
  if (o.sh || st !== 2 || isSolo(key) || !(w.nf || w.br)) return html;
  let back = '', front = '';
  if (w.br && BR_NM[w.br]) { back += brBack(w.br); front += brFront(w.br); }
  if (w.nf && nfOk(key, st)) { back += nfBack(key); front += nfFront(key); }
  const i0 = html.indexOf('>') + 1; html = html.slice(0, i0) + back + html.slice(i0);
  const i1 = html.lastIndexOf('</div>'); return html.slice(0, i1) + front + html.slice(i1); }; }
// 名前
const formName = k => { const m = S.mons[k], w = (m && m.wear) || {}; return m && m.st === 2 ? [w.nf && nfOk(k, 2) ? 'なかよしの すがた' : '', w.br ? BR_NM[w.br] : ''].filter(Boolean).join('・') : ''; };
// 進化で さいごの すがたに なったら もようを きめる／古い データも
function brFix() { if (!S || !S.mons) return; let ch = false; for (const k in S.mons) { const m = S.mons[k]; if (m.st === 2 && !isSolo(k) && !(m.wear || {}).brSet) { m.wear = Object.assign({}, m.wear, { br: topDom(), brSet: 1 }); ch = true; } } if (ch) save(); }
{ const _ev = evolve; evolve = function (k) { const r = _ev.apply(this, arguments); const m = S.mons[k]; if (m && m.st === 2) { brFix(); const n = formName(k); if (n) setTimeout(() => toast(`${BR_NM[m.wear.br]}に なった！ よく といた 領域の 力が やどったよ`, 3500), 5200); } return r; }; }
// なかよし しんか（なかよし 10 ＋ さいごの すがた）
function nfCheck() { if (!S || !S.party) return null; return S.party.find(k => { const m = S.mons[k]; return m && nfOk(k, m.st) && (m.nk || 0) >= 10 && !m.nfOk; }) || null; }
function nfEvolve(k) {
  const m = S.mons[k]; m.nfOk = 1; m.wear = Object.assign({}, m.wear, { nf: 1 }); save(); window.scrollTo(0, 0); BT = null;
  $('#app').innerHTML = `<div class="scr night evscr" style="text-align:center"><p style="font-size:22px;font-weight:900;margin-top:30px">${esc(dispName(k))}が あなたを じっと 見ている…</p>
    <div class="evstage"><i class="evray"></i><div id="ev">${monSvg(k, 2, { size: 260, wear: Object.assign({}, m.wear, { nf: 0 }) })}</div></div><div id="evt"></div></div>`;
  sfx('go');
  setTimeout(() => { const f = document.createElement('div'); f.className = 'wflash'; document.body.appendChild(f); setTimeout(() => f.remove(), 900);
    if (!$('#ev')) return; $('#ev').innerHTML = monSvg(k, 2, { size: 280, wear: m.wear, cls: 'bob' }); $('.evscr').classList.add('done'); sfx('win');
    $('#evt').innerHTML = `<div class="ttl" style="font-size:34px;margin-top:10px"><span style="color:#FFB0C8">なかよしの すがた</span></div><p style="font-size:20px;font-weight:800">いつも いっしょに いてくれて ありがとう！<br>${esc(dispName(k))}は なかよしの すがたに なった！</p>
      <p class="sub" style="color:#C9D4FF">「きせかえ」で もとの すがたにも もどせるよ。</p>${nextBtn('home()', 'ホームへ ▶')}`; }, 2200);
}
{ const _home = home; home = function () { brFix(); const k = nfCheck(); if (k && !(typeof isNight === 'function' && isNight())) return nfEvolve(k); return _home.apply(this, arguments); }; }
// きせかえで えらぶ
{ const _ks = kiseScreen; kiseScreen = function (k) { _ks.apply(this, arguments); const m = S.mons[kiseK], w = m.wear || {}; if (m.st !== 2 || isSolo(kiseK)) return;
  const c = document.createElement('div'); c.className = 'card';
  const sw = (key, on, t, ok) => `<button class="kzsw${on ? ' on' : ''}" ${ok ? `onclick="formTog('${key}')"` : 'disabled style="opacity:.5"'}><i></i>${t}</button>`;
  c.innerHTML = `<b>とくべつな すがた</b><div class="sub" style="margin:4px 0">${w.br ? `${BR_NM[w.br]}：さいごの すがたに なった とき、いちばん 正解が 多かった 領域の もよう。` : ''}</div>
    ${sw('br', w.br && !w.brOff, `もよう（${BR_NM[w.br] || '－'}）`, !!w.br)}${nfOk(kiseK, 2) ? sw('nf', !!w.nf, m.nfOk ? 'なかよしの すがた' : 'なかよしの すがた（なかよし 10で ひらく）', !!m.nfOk) : ''}`;
  const cards = document.querySelectorAll('#app .card'); if (cards[1]) cards[1].after(c); }; }
function formTog(t) { const w = S.mons[kiseK].wear; if (t === 'nf') w.nf = w.nf ? 0 : 1; else { if (w.brOff) { w.br = w.brOff; delete w.brOff; } else { w.brOff = w.br; w.br = ''; } } save(); kiseScreen(); }

// ---------- たまごの もよう（中身の タイプが わかる）----------
function eggPre(e) {
  const own = SPECIES.filter(k => S.mons[k]); if (!own.length) return null;
  const P = e.pre; if (P && !(P.isNew && S.mons[P.key]) && !(P.iro && S.shiny[P.key]) && (!e.iro || P.iro)) return P;
  const noShiny = own.filter(k => !S.shiny[k]), rare = EGG_ONLY.filter(k => !S.mons[k]);
  const isNew = !e.iro && rare.length > 0 && Math.random() < .2, iro = !isNew && noShiny.length > 0 && (e.iro || Math.random() < .1 * iroRate());
  e.pre = { isNew, iro, key: isNew ? PK(rare) : iro ? PK(noShiny) : PK(own), kd: PK(['A', 'B', 'C', 'D']) }; save(); return e.pre;
}
const EGG_PAT = {
  A: ['あかい てんてん', '#FFE3D6', (c) => [[22, 26], [40, 18], [30, 44], [16, 54], [44, 52], [28, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>`).join('')],
  B: ['みどりの さんかく', '#E2F8E6', (c) => [[24, 28], [40, 44], [20, 58], [42, 64]].map(([x, y]) => `<path d="M${x} ${y - 5} l6 10 h-12z" fill="${c}"/>`).join('')],
  C: ['あおい なみ', '#E0F0FF', (c) => [30, 48, 64].map(y => `<path d="M8 ${y} q6 -6 12 0 t12 0 t12 0 t12 0" fill="none" stroke="${c}" stroke-width="4"/>`).join('')],
  D: ['むらさきの ほし', '#F1E8FF', (c) => [[24, 30], [40, 48], [22, 62]].map(([x, y]) => `<path d="M${x} ${y - 6} l2 4.5 5 .6 -3.7 3.4 1 5 -4.3 -2.5 -4.3 2.5 1 -5 -3.7 -3.4 5 -.6z" fill="${c}"/>`).join('')],
  N: ['はいいろの しましま', '#F4F4F8', () => [24, 40, 56].map(y => `<path d="M6 ${y} h52" stroke="#9A9AAE" stroke-width="5"/>`).join('')],
  S: ['キラキラ にじいろ', '#FFF7DA', () => [[20, 28, '#FF6F9C'], [42, 36, '#FFD84D'], [26, 52, '#4AA3F0'], [44, 62, '#4CC27A']].map(([x, y, c]) => `<path d="M${x} ${y - 7} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="${c}"/>`).join('')],
};
function eggPat(e) { const p = eggPre(e); if (!p) return 'N'; return p.iro ? 'S' : p.isNew ? 'N' : p.kd; }
function eggArt(t, sz) { const [, bg, f] = EGG_PAT[t], c = TYPES[t] ? TYPES[t].col : '#999';
  return `<svg viewBox="0 0 64 80" width="${sz * .8}" height="${sz}"><defs><clipPath id="egc${t}"><path d="M32 4 C14 4 4 34 4 50 C4 68 17 77 32 77 C47 77 60 68 60 50 C60 34 50 4 32 4Z"/></clipPath></defs><path d="M32 4 C14 4 4 34 4 50 C4 68 17 77 32 77 C47 77 60 68 60 50 C60 34 50 4 32 4Z" fill="${bg}"/><g clip-path="url(#egc${t})">${f(c)}</g><path d="M32 4 C14 4 4 34 4 50 C4 68 17 77 32 77 C47 77 60 68 60 50 C60 34 50 4 32 4Z" fill="none" stroke="#4A3020" stroke-width="3.5"/><ellipse cx="22" cy="22" rx="5" ry="9" fill="#fff" opacity=".7" transform="rotate(20 22 22)"/></svg>`; }
const EGG_HINT = { A: 'カズ（数と計算）の けはい…？', B: 'カタチ（図形）の けはい…？', C: 'ハカリ（測定）の けはい…？', D: 'グラフ（データ）の けはい…？', N: 'みたことの ない けはい…？', S: 'なんだか キラキラ してる…！' };
{ const _ed = eggDaily; eggDaily = function () { _ed.apply(this, arguments); if (S.iroEggNext && S.egg && !S.egg.done) { S.egg.iro = 1; delete S.egg.pre; delete S.iroEggNext; save(); } }; }
{ const _ec = eggCard; eggCard = function () { let h = _ec.apply(this, arguments); const e = S.egg; if (!e || e.done) return h; const t = eggPat(e);
  h = h.replace(art('egg', 48), eggArt(t, 50));
  return h.replace(/<small>正解 /, `<small class="egh">${EGG_PAT[t][0]}…${EGG_HINT[t]}</small><small>正解 `); }; }
// かえす ときは きめて おいた 中身で（もとの eggHatch と 同じ 流れ）
{ const _eh = eggHatch; eggHatch = function () { const e = S.egg; if (!e || e.done || e.n < EGG_N) return; const p = eggPre(e); if (!p) return _eh();
  const { isNew, iro, key, kd } = p, shiny = iro;
  e.done = 1; if (isNew) { addMon(key); } else if (shiny) { S.shiny[key] = 1; const m = S.mons[key]; m.wear = Object.assign({}, m.wear, { c: 'shiny' }); } else S.kakera[kd]++;
  giveExp(key, 30); addNk(S.mons[key]); save(); window.scrollTo(0, 0); sfx('sp');
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><div style="height:30px"></div>
    <div class="hatch"><span class="egg big shake">${eggArt(iro ? 'S' : isNew ? 'N' : kd, 170)}</span></div>
    <div class="hatched" style="display:none"><div class="flash" style="display:inline-block">${monSvg(key, S.mons[key].st, { size: 240, cls: 'bob', wear: shiny ? { c: 'shiny' } : S.mons[key].wear })}</div>
      <p style="font-size:26px;font-weight:900;margin:6px 0">${isNew ? `<span style="color:#FFD84D">めずらしい！ ${monName(key, 0)}</span>が うまれた！` : shiny ? `<span style="color:#FFD84D">✨色違いの ${monName(key, S.mons[key].st)}</span>が うまれた！` : `${monName(key, S.mons[key].st)}の あかちゃんが うまれた！`}</p>
      <div class="dark" style="text-align:left">${isNew ? `${typeTag('N')} たまごからしか うまれない カズモン！ ずかんに とうろく された。${S.party.includes(key) ? 'チームに 入ったよ！' : '「なかま」で チームに 入れられるよ。'}` : shiny ? `めったに 会えない 色違いの カズモン！ ずかんの 色違いに とうろく された。<b>きせかえ</b>で もとの 色にも もどせるよ。` : `${gem(kd)} ${TYPES[kd].kakera}を 1こ もらった！`}<br>${esc(dispName(key))}に けいけんち +30・なかよし +1</div>
      ${nextBtn('home()', 'ホームへ ▶')}</div></div>`;
  setTimeout(() => { const h = $('.hatch'), d = $('.hatched'); if (h && d) { h.style.display = 'none'; d.style.display = ''; sfx('win'); } }, 1600);
}; }

// ---------- おくりものコード（先生が つくる → 子どもが 入れる）----------
const GIFTS = [['coin', '🪙 カズコイン 50まい'], ['iro', '✨ 色違いの たまご（つぎの たまご）'], ['nk', '💗 なかよし +2（パートナー）'], ['food', '🍱 ごちそう べんとう ×3'],
  ...HATS.map(([id, nm]) => [id, '🎀 ' + nm]), ...Object.keys(ACC).map(id => [id, '🕶 ' + ACC[id][1]])];
const GB32 = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const gb32e = bytes => { let bits = '', o = ''; bytes.forEach(b => bits += b.toString(2).padStart(8, '0')); for (let i = 0; i < bits.length; i += 5) o += GB32[parseInt(bits.substr(i, 5).padEnd(5, '0'), 2)]; return o; };
const gb32d = s => { let bits = ''; for (const c of s) { const i = GB32.indexOf(c); if (i < 0) return null; bits += i.toString(2).padStart(5, '0'); } const out = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.substr(i, 8), 2)); return out; };
async function giftSig(p) { const d = new TextEncoder().encode('kzgift:' + T_HASH + ':' + p.join(',')); const h = new Uint8Array(await crypto.subtle.digest('SHA-256', d)); return [h[0], h[1]]; }
async function giftMake(gid) {
  const p = [gid, RND(0, 255), RND(0, 255)], sig = await giftSig(p), s = gb32e([...p, ...sig]); return `GIFT-${s.slice(0, 4)}-${s.slice(4, 8)}`;
}
async function giftRead(code) {
  const s = String(code).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/^GIFT/, ''); if (s.length !== 8) return null;
  const b = gb32d(s); if (!b || b.length < 5) return null; const sig = await giftSig(b.slice(0, 3)); if (sig[0] !== b[3] || sig[1] !== b[4] || !GIFTS[b[0]]) return null;
  return { gid: b[0], key: s };
}
function giftScreen(sel) {
  window.scrollTo(0, 0); sel = sel || 0;
  $('#app').innerHTML = `<div class="scr paper">${head('おくりものコード（先生用）', 'vsTop()')}<div class="card"><b>配る ものを えらぶ</b><select class="tx" id="gsel" style="margin:8px 0">${GIFTS.map((g, i) => `<option value="${i}"${i === sel ? ' selected' : ''}>${g[1]}</option>`).join('')}</select>
    <button class="btn y" style="width:100%" onclick="giftNew()">コードを つくる</button><div class="code" id="gcode" style="margin:10px 0;font-size:24px;text-align:center"></div>
    <div class="sub">同じ コードを クラス全員に 見せて だいじょうぶ（1人 1回だけ うけとれる）。コードは この アプリだけで たしかめるので、インターネットには 送られません。</div></div></div>`;
}
async function giftNew() { const g = +$('#gsel').value; try { $('#gcode').textContent = await giftMake(g); } catch (e) { toast('この ブラウザでは コードを つくれません'); } }
async function giftGet() {
  const v = $('#giftin').value; let g = null; try { g = await giftRead(v); } catch (e) { return toast('この ブラウザでは コードを たしかめられません'); }
  if (!g) return toast('コードが ちがうみたい。もう いちど たしかめてね');
  S.gifts = S.gifts || []; if (S.gifts.includes(g.key)) return toast('この おくりものは もう うけとったよ');
  const id = GIFTS[g.gid][0], h = homeS(); S.gifts.push(g.key);
  if (id === 'coin') S.coin = coinS() + 50;
  else if (id === 'iro') { if (S.egg && !S.egg.done) { S.egg.iro = 1; delete S.egg.pre; } else S.iroEggNext = 1; }
  else if (id === 'nk') { const m = S.mons[lead()]; addNk(m); addNk(m); }
  else if (id === 'food') h.food.gochi = (h.food.gochi || 0) + 3;
  else if (!S.kise.includes(id)) S.kise.push(id);
  save(); sfx('win'); $('#giftin').value = ''; toast(`🎁 おくりもの ゲット！ ${GIFTS[g.gid][1]}`, 3500);
}
{ const _vt = vsTop; vsTop = function () { _vt.apply(this, arguments); const box = document.querySelectorAll('#app .dark'); const last = [...box].pop(); if (!last) return;
  last.insertAdjacentHTML('afterend', `<div class="dark"><b>🎁 おくりものコード（先生用）</b><div class="sub">クラスに 配る ごほうびの コードを つくる</div><button class="btn wh" style="margin-top:6px" onclick="teacherGate(giftScreen)">ひらく</button></div>`); }; }
{ const _ss = settingScreen; settingScreen = function () { _ss.apply(this, arguments);
  const c = document.createElement('div'); c.className = 'card';
  c.innerHTML = `<b>🎁 おくりものコード</b><div class="sub">先生から もらった コードを 入れよう</div><input class="tx" id="giftin" placeholder="GIFT-XXXX-XXXX" style="margin:6px 0;text-transform:uppercase"><button class="btn y" onclick="giftGet()">うけとる</button>
    <hr style="border:none;border-top:1px solid #DDE3F0;margin:12px 0"><b>🎵 BGM</b><div class="sub">ばめんに あわせた 音楽（はじめは オフ）</div><button class="btn wh" onclick="bgmTog()">${S.bgm ? '🎵 いまは オン（タッチで オフ）' : '🔇 いまは オフ（タッチで オン）'}</button>`;
  const cards = document.querySelectorAll('#app .card'); if (cards[0]) cards[0].after(c); }; }

// ---------- BGM（アプリの 中で 作る オリジナルの 曲。はじめは オフ）----------
//  音は [音の 高さ(MIDI), 長さ(8分音符の 数)]。0 は 休み。
const SONGS = {
  field: { bpm: 112, w: 'triangle', mel: [[72, 2], [76, 2], [79, 2], [76, 2], [77, 2], [74, 2], [71, 4], [72, 2], [74, 2], [76, 2], [79, 2], [81, 3], [79, 1], [76, 4], [77, 2], [76, 2], [74, 2], [72, 2], [71, 2], [72, 2], [74, 4], [76, 2], [74, 2], [72, 2], [71, 2], [72, 8]],
    bass: [48, 48, 53, 55, 48, 48, 57, 55, 53, 52, 50, 55, 53, 55, 48, 48] },
  ouchi: { bpm: 92, w: 'sine', mel: [[76, 3], [74, 1], [72, 2], [74, 2], [76, 2], [76, 2], [76, 4], [74, 2], [74, 2], [74, 4], [76, 2], [79, 2], [79, 4], [76, 3], [74, 1], [72, 2], [74, 2], [76, 2], [76, 2], [76, 2], [72, 2], [74, 2], [74, 2], [76, 2], [74, 2], [72, 8]],
    bass: [48, 48, 43, 43, 48, 48, 43, 48, 48, 48, 43, 43, 48, 48, 43, 48] },
  battle: { bpm: 152, w: 'square', mel: [[69, 1], [69, 1], [72, 1], [69, 1], [76, 2], [74, 2], [72, 1], [71, 1], [69, 2], [64, 2], [67, 2], [69, 1], [69, 1], [72, 1], [69, 1], [77, 2], [76, 2], [74, 1], [72, 1], [71, 2], [72, 2], [74, 2], [76, 4], [79, 2], [77, 2], [76, 2], [74, 2], [72, 2], [71, 2], [69, 4]],
    bass: [45, 45, 45, 45, 41, 41, 43, 43, 45, 45, 45, 45, 41, 41, 40, 40] },
  boss: { bpm: 164, w: 'sawtooth', mel: [[64, 1], [64, 1], [67, 1], [64, 1], [70, 2], [69, 2], [67, 1], [65, 1], [64, 2], [63, 2], [64, 2], [64, 1], [64, 1], [67, 1], [64, 1], [71, 2], [70, 2], [69, 1], [67, 1], [66, 2], [67, 2], [69, 2], [70, 4], [71, 2], [72, 2], [74, 2], [72, 2], [71, 2], [70, 2], [69, 4]],
    bass: [40, 40, 40, 40, 39, 39, 38, 38, 40, 40, 40, 40, 43, 43, 45, 46] },
};
let BGM = { name: '', iv: null, t: 0, i: 0, b: 0, g: null };
function bgmCtx() { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
function bgmNote(f, t0, d, w, v) { const o = AC.createOscillator(), g = AC.createGain(); o.type = w; o.frequency.setValueAtTime(f, t0); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .02); g.gain.exponentialRampToValueAtTime(.0005, t0 + d * .95); o.connect(g); g.connect(BGM.g); o.start(t0); o.stop(t0 + d); }
const mf = n => 440 * Math.pow(2, (n - 69) / 12);
function bgmPlay(name) {
  if (!S || !S.bgm || !SONGS[name]) return bgmStop(); if (BGM.name === name && BGM.iv) return;
  bgmStop(); try { bgmCtx(); } catch (e) { return; }
  const s = SONGS[name], e8 = 60 / s.bpm / 2; BGM.name = name; BGM.g = AC.createGain(); BGM.g.gain.value = name === 'boss' || name === 'battle' ? .05 : .07; BGM.g.connect(AC.destination);
  BGM.t = AC.currentTime + .1; BGM.i = 0; BGM.b = 0; let bt = BGM.t;
  BGM.iv = setInterval(() => { if (!AC) return; while (BGM.t < AC.currentTime + .5) { const [n, l] = s.mel[BGM.i % s.mel.length]; if (n) bgmNote(mf(n), BGM.t, l * e8, s.w, s.w === 'sawtooth' ? .35 : .6); BGM.t += l * e8; BGM.i++; }
    while (bt < AC.currentTime + .5) { bgmNote(mf(s.bass[BGM.b % s.bass.length]), bt, e8 * 2, 'triangle', .7); bt += e8 * 2; BGM.b++; } }, 120);
}
function bgmStop() { if (BGM.iv) clearInterval(BGM.iv); BGM.iv = null; BGM.name = ''; if (BGM.g) { try { BGM.g.gain.setTargetAtTime(0, AC.currentTime, .05); const g = BGM.g; setTimeout(() => g.disconnect(), 400); } catch (e) { } BGM.g = null; } }
function bgmTog() { S.bgm = !S.bgm; save(); if (S.bgm) bgmPlay('field'); else bgmStop(); settingScreen(); }
const BGM_OF = { home: 'field', mapScreen: 'field', unitScreen: 'field', zukanScreen: 'field', partyScreen: 'field', jrScreen: 'field', settingScreen: 'field', ouchiScreen: 'ouchi', shopScreen: 'ouchi', mgScreen: 'ouchi', tripScreen: 'ouchi', dojoTop: 'field', nigateTop: 'field', towerTop: 'battle', vsTop: 'field' };
Object.entries(BGM_OF).forEach(([n, s]) => { if (typeof window[n] !== 'function') return; const f = window[n]; window[n] = function () { const r = f.apply(this, arguments); if (!BT) bgmPlay(s); return r; }; });
{ const _bc = battleCore; battleCore = function (c) { const r = _bc.apply(this, arguments); bgmPlay(c.boss ? 'boss' : 'battle'); if (BT) { const _f = BT.finish; BT.finish = function () { bgmStop(); return _f.apply(this, arguments); }; } return r; }; }
document.addEventListener('visibilitychange', () => { if (document.hidden) bgmStop(); });
