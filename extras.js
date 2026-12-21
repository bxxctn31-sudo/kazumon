// ===== カズモン 第29版：コンボ・どうぐの きょうか・師範・オート実況・カズモンの おうち・ずかんの 称号 =====

// ---------- コンボ（つづけて 正解で ほんの すこし けいけんち）----------
let COMBO = 0;
function comboRec(ok) {
  if (typeof VS !== 'undefined' && VS && VS.mode === 'local' && VS.turn === 'B') return;
  if (!ok) { COMBO = 0; return; }
  COMBO++; const add = COMBO === 3 ? 1 : COMBO >= 5 && COMBO % 5 === 0 ? 2 : 0;
  if (add && S.party && S.party.length) { giveExp(lead(), add); comboFx(COMBO, add); }
}
function comboFx(n, add) { const d = document.createElement('div'); d.className = 'kzcombo'; d.innerHTML = `🔥 ${n} COMBO!<small>けいけんち +${add}</small>`; document.body.appendChild(d); setTimeout(() => d.remove(), 1400); }

// ---------- どうぐの きょうか（同じ どうぐ 2こ → ＋2、3こ → ＋3）----------
const ITEM_P = { hane: [20, 30, 40], genki: [20, 30, 40], hachi: [20, 30, 40], koura: [20, 30, 40], niji: [8, 12, 16], clover: [6, 5, 4], suzu: [10, 14, 18] };
const ITEM_BASE = { hane: 'すばやさ', genki: 'HP', hachi: 'こうげき', koura: 'ぼうぎょ' };
const ITEM_NM0 = {}; ITEM_KEYS.forEach(k => ITEM_NM0[k] = ITEMS[k].name);
const itemLv = k => Math.min(3, Math.max(1, ((S && S.dojo && S.dojo.up) || {})[k] || 1));
ITEM_KEYS.forEach(k => {
  Object.defineProperty(ITEMS[k], 'name', { get() { const l = itemLv(k); return ITEM_NM0[k] + (l > 1 ? ` ＋${l}` : ''); }, configurable: true });
  Object.defineProperty(ITEMS[k], 'd', { get() { const p = ITEM_P[k][itemLv(k) - 1];
    return k === 'clover' ? `きゅうしょに あたりやすい（16回に1回 → ${p}回に1回）` : k === 'niji' || k === 'suzu' ? `4つの 力 ぜんぶ ＋${p}%` : `${ITEM_BASE[k]} ＋${p}%`; }, configurable: true });
});
// 力に かける（lv は コードから 来た ときも つかう）
itemApply = function (s, it, lv) {
  if (!it || !ITEMS[it]) return s; const i = ITEMS[it].st, k = ['hp', 'atk', 'def', 'spd'], L = lv || itemLv(it), p = ITEM_P[it][L - 1] / 100;
  if (i >= 0 && i <= 3) s[k[i]] = Math.round(s[k[i]] * (1 + p));
  if (i === 9) k.forEach(x => s[x] = Math.round(s[x] * (1 + p)));
  return s;
};
function itemForge(k) {
  const d = dojoS(); d.up = d.up || {}; const l = itemLv(k);
  if (l >= 3 || itemHave(k) < 2 || itemHave(k) - itemUsed(k) < 1) return toast('あまっている 同じ どうぐが 1こ いるよ');
  d.items[k]--; d.up[k] = l + 1; save(); sfx('sp'); toast(`${ITEM_NM0[k]}が ＋${l + 1}に なった！`); dojoTop();
}
const forgeBtn = k => itemLv(k) < 3 && itemHave(k) >= 2 && itemHave(k) - itemUsed(k) >= 1 ? `<button class="btn y fg" onclick="itemForge('${k}')">きょうか ＋${itemLv(k) + 1}</button>` : '';

// ---------- 師範（計算道場の 20かいごと）----------
const shihanKey = f => SPECIES[(f / 20 - 1) % SPECIES.length];
function shihanPanel() {
  if (!DJ || !DJ.f || DJ.f % 20) return ''; const k = shihanKey(DJ.f), ok = DJ.res.filter(x => x).length;
  return `<div class="shihan">${monSvg(k, isSolo(k) ? 2 : 2, { size: 96, cls: 'bob' })}<div style="flex:1"><b>師範 ${monName(k, 2)}</b><div class="sub" style="color:#C9D4FF">正解 5問で たおせ！</div>
    <div class="bar" style="margin-top:4px"><i style="width:${(DOJO_N - ok) / DOJO_N * 100}%;background:#F0643C"></i></div></div></div>`;
}

// ---------- オート実況 ----------
function jikkyo(at, df, r, first, A, B) {
  if (first && Math.abs(at.spd - df.spd) >= 8 && at.spd > df.spd) return 'すばやさで 先手を とった！';
  if (df.hp <= 0) { const la = A.filter(m => m.hp > 0).length, lb = B.filter(m => m.hp > 0).length; if (la === 1 && lb === 1) return 'これで 1たい1！ さいごの しょうぶだ！'; return ''; }
  if (df.hp / df.max < .25 && !df._low) { df._low = 1; return 'のこり HP わずか！ ふんばれるか！'; }
  if (!r.crit && r.dmg <= df.max * .06 && !df._hard && Math.random() < .4) { df._hard = 1; return 'かたい！ ぼうぎょが 光る！'; }
  if (r.eff && r.waza) return 'あいしょうの いい ひっさつわざが きまった！';
  return '';
}

// ---------- ずかんの 称号 ----------
const zCount = () => SPECIES.reduce((a, k) => a + (S.mons[k] ? (isSolo(k) ? 1 : S.mons[k].st + 1) : 0), 0);
const TITLES = [['z25', 'カズモン みならい', () => zCount() >= ZMAX * .25], ['z50', 'カズモン ハンター', () => zCount() >= ZMAX * .5], ['z75', 'カズモン マスター', () => zCount() >= ZMAX * .75],
  ['z100', 'カズモン はかせ', () => zCount() >= ZMAX], ['iro', '色違い コレクター', () => SPECIES.every(k => S.shiny && S.shiny[k])]];
function titleCheck() { S.titles = S.titles || []; const nw = TITLES.filter(t => !S.titles.includes(t[0]) && t[2]()); nw.forEach(t => S.titles.push(t[0])); if (nw.length) { save(); setTimeout(() => toast(`🏆 称号「${nw.map(t => t[1]).join('」「')}」を もらった！`), 400); } }
const titleList = () => TITLES.filter(t => (S.titles || []).includes(t[0])).map(t => t[1]);

// ---------- カズモンの おうち ----------
function ouchiScreen() {
  window.scrollTo(0, 0); BT = null; titleCheck();
  const d = dojoS(), X = S.ngX || { kok: 0, medal: 0 }, stars = Object.values(d.star || {}).reduce((a, x) => a + x, 0), tl = titleList(), own = ITEM_KEYS.filter(k => itemHave(k));
  const tro = [[art('tower', 40), '夢幻の塔', `${(S.tower || {}).best || 0}かい`], [art('dojo', 40), '計算道場', `${d.best}かい・★${stars}`], [art('nigate', 40), 'こくふく', `${X.kok}こ・メダル${X.medal}`],
    [art('medal', 40), 'ジムバッジ', `${badges().length} / 4`], [art('book', 40), 'ずかん', `${zCount()} / ${ZMAX}`], ['<span style="font-size:34px">✨</span>', '色違い', `${Object.keys(S.shiny || {}).length} / ${SPECIES.length}`], ...(d.zoro ? [['<span class="zbadge">22</span>', 'ぞろ目バッジ', `${d.zoro}こ`]] : [])];
  $('#app').innerHTML = `<div class="scr paper">${head('カズモンの おうち')}
    <div class="room${tl.includes('カズモン はかせ') ? ' gold' : ''}"><div class="win"></div><div class="shelf">${own.map(k => itemIco(k, 34)).join('')}</div>
      ${S.party.map((k, i) => `<div class="walker" style="animation-delay:${-i * 2.3}s;animation-duration:${9 + i * 2}s;bottom:${8 + i * 14}px">${mDraw(k, 74)}</div>`).join('')}</div>
    ${tl.length ? `<div class="card"><b>🏆 称号</b><div class="kzttl">${tl.map(t => `<span>${t}</span>`).join('')}</div></div>` : ''}
    <div class="card"><b>きろく</b><div class="trow">${tro.map(t => `<div class="tro">${t[0]}<small>${t[1]}</small><b>${t[2]}</b></div>`).join('')}</div></div>
    <div class="card"><b>称号の 集め方</b><div class="sub">${TITLES.map(t => `${(S.titles || []).includes(t[0]) ? '✅' : '⬜'} ${t[1]}：${{ z25: 'ずかん 4分の1', z50: 'ずかん 半分', z75: 'ずかん 4分の3', z100: 'ずかん ぜんぶ（金の おうちに なる）', iro: '色違い ぜんぶ' }[t[0]]}`).join('<br>')}</div></div></div>`;
}

// ---------- 50問 正解ごとに ランダムな どうぐ ----------
const giftIco = (sz = 40) => `<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" style="vertical-align:middle"><rect x="10" y="26" width="44" height="30" rx="3" fill="#FF7AA0" stroke="${IOL}" stroke-width="3.5"/><rect x="6" y="18" width="52" height="12" rx="3" fill="#FF9BB8" stroke="${IOL}" stroke-width="3.5"/><path d="M32 18 V56" stroke="#FFD84D" stroke-width="7"/><path d="M32 18 Q20 4 14 12 Q12 18 32 18 Q52 18 50 12 Q44 4 32 18" fill="#FFD84D" stroke="${IOL}" stroke-width="3" stroke-linejoin="round"/><text x="32" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" stroke="${IOL}" stroke-width="1">?</text></svg>`;
function itemRand() { const r = Math.random(); return r < .08 ? 'niji' : r < .2 ? 'clover' : PK(['hane', 'genki', 'hachi', 'koura']); }
function dojoGain() { const d = dojoS(); d.q = (d.q || 0) + 1; d.next = d.next || 50; if (d.q < d.next) return null;
  const it = itemRand(); d.items[it] = (d.items[it] || 0) + 1; d.next += 50; save(); return it; }
function itemPop(it) { const el = document.createElement('div'); el.className = 'ipop'; el.innerHTML = `${itemIco(it, 64)}<b>50問 正解！<br>どうぐ「${ITEMS[it].name}」を ゲット！</b>`; document.body.appendChild(el); sfx('sp'); setTimeout(() => el.remove(), 2200); }
