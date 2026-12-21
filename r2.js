// ===== カズモン 第37版：2しゅうめ（でんどういりの あと。つよい ジムと さいごの しれん・ダブルバトル・ちょうせん問題）=====
//  rival.js の あと、kind.js の 前に 読む。
const r2S = () => (S.r2 = S.r2 || { g: {}, f: '' });
const golds = () => ['A', 'B', 'C', 'D'].filter(d => r2S().g[d]);
const r2Night = () => typeof isNight === 'function' && isNight() && (typeof nightMsg === 'function' ? (nightMsg(), true) : true);
// 問題：ふつうと ちょうせんを はんぶんずつ
const r2Gen = units => () => { const u = PK(units), ch = u.chal && u.chal.length && Math.random() < .5, k = ch ? PK(u.chal) : PK(u.norm); return Object.assign(GEN[k](), { _u: u }); };
function r2Card() {
  if (!S.hof) return ''; const g = golds().length;
  return `<button class="r2card" onclick="r2Screen()"><span class="r2i">🥇</span><span style="flex:1;text-align:left"><b>2しゅうめ</b><small>${r2S().f ? 'クリア！ もう いちど いどめるよ' : `ほんきの ジム。金の バッジ ${g} / 4`}</small></span><span class="rvgo">▶</span></button>`;
}
{ const _home = home; home = function () { const r = _home.apply(this, arguments); const f = $('.finc');
  if (f && !$('.r2card') && S.hof) f.insertAdjacentHTML('afterend', r2Card());
  if (f && r2S().f) f.classList.add('gold'); document.querySelectorAll('.hbdg i').forEach((el, i) => { if (r2S().g['ABCD'[i]]) el.classList.add('gold'); }); return r; }; }
function r2Screen() {
  window.scrollTo(0, 0); BT = null; const s = r2S(), g = golds().length;
  $('#app').innerHTML = `<div class="scr night">${head('2しゅうめ', 'home()')}
    <div class="dark"><b>ほんきの ジムリーダーが まっている！</b><div class="sub" style="color:#C9D4FF">あいては みんな さいごの すがた。2体 どうじの <b>ダブルバトル</b>で、<b>ちょうせん問題</b>も 出る。こんらん こうげきにも 気を つけよう。かつと <b>金の バッジ</b>！</div></div>
    ${['A', 'B', 'C', 'D'].map(d => `<button class="r2g${s.g[d] ? ' done' : ''}" style="--c:${TYPES[d].col}" onclick="r2Gym('${d}')"><span class="r2b">${s.g[d] ? '🥇' : '🏛️'}</span><span style="flex:1;text-align:left"><b>${TYPES[d].dom}の ジム（2しゅうめ）</b><small>${GYM[d]}・4体${s.g[d] ? '・金の バッジ ゲット！' : ''}</small></span><span class="rvgo">▶</span></button>`).join('')}
    <button class="r2g fin${g < 4 ? ' lock' : ''}${s.f ? ' done' : ''}" onclick="r2Final()"><span class="r2b">${g < 4 ? '🔒' : '👑'}</span><span style="flex:1;text-align:left"><b>さいごの しれん（2しゅうめ）</b><small>${g < 4 ? `金の バッジ 4つで ひらく（いま ${g}つ）` : s.f ? 'クリア！ 金の かんむりの しるし' : '6体・HP たっぷり・ダブルバトル'}</small></span><span class="rvgo">▶</span></button></div>`;
}
function r2Gym(d) {
  if (!S.hof) return toast('でんどういり すると ひらくよ'); if (r2Night()) return;
  const units = UNITS.filter(u => u.id[0] === d), sp = [...new Set(units.map(u => UNIT_MON[u.id]))], me = lead(), lv = S.mons[me].lv, lb = lifeBonus(me, d, 2), ld = `ジムリーダー ${GYM[d]}`;
  const enemies = [0, 1, 2, 3].map(i => { const key = sp[i % sp.length]; return { key, st: 2, type: d, hp: 5, name: monName(key, 2), lv: lv + 3 + i * 2, rank: 4, shiny: i === 3 }; });
  battleCore({ kind: 'r2gym', uid: null, dom: d, title: `🥇 ${TYPES[d].dom}の ジム 2しゅうめ`, boss: true, mixed: true, double: true, konran: true, leader: ld, enemies, vsName: ld,
    meHp: 18 + lb.bonus, bonus: lb.bonus, expQ: 9, expEnemy: 14, winExp: 120, stars: 0,
    gen: r2Gen(units), hard: () => { const u = PK(units.filter(x => x.chal && x.chal.length)); return u ? Object.assign(GEN[PK(u.chal)](), { _u: u }) : null; },
    trick: en => trickQ(PK(units.filter(u => u.machi)), en), trickEach: true,
    intro: `${ld}「2しゅうめの わたしは ほんきだよ！」`, chip3: '🥇 4体<br>ダブル', winMsg: `${ld}「まいった…！ 金の バッジを うけとって！」`,
    retry: `r2Gym('${d}')`, back: 'r2Screen()', backLabel: '2しゅうめへ ▶', loseTip: 'ちょうせん問題で しゅぎょう してから また いどもう！',
    onWin: out => { const s = r2S(); if (!s.g[d]) { s.g[d] = today(); out.push(`🥇<br>${TYPES[d].dom}の<br>金の バッジ！`); } S.kakera[d] += 3; out.push(`${gem(d)}<br>${TYPES[d].kakera}<br>×3`); } });
}
function r2Final() {
  if (golds().length < 4) return toast(`金の バッジを 4つ あつめると いどめるよ（いま ${golds().length}つ）`); if (r2Night()) return;
  const me = lead(), lv = S.mons[me].lv, lb = lifeBonus(me, null, 2), units = UNITS;
  const enemies = ['A', 'B', 'C', 'D', 'A', 'C'].map((d, i) => { const key = PK([...new Set(UNITS.filter(u => u.id[0] === d).map(u => UNIT_MON[u.id]))]); return { key, st: 2, type: d, hp: 6, name: monName(key, 2), lv: lv + 6 + i * 2, rank: 5, shiny: i >= 4 }; });
  battleCore({ kind: 'r2final', uid: null, dom: 'A', title: '👑 さいごの しれん 2しゅうめ', boss: true, mixed: true, double: true, konran: true, leader: 'チャンピオン', enemies, vsName: 'チャンピオン',
    meHp: 26 + lb.bonus, bonus: lb.bonus, expQ: 10, expEnemy: 18, winExp: 250, stars: 3,
    gen: r2Gen(units), hard: () => { const u = PK(units.filter(x => x.chal && x.chal.length)); return Object.assign(GEN[PK(u.chal)](), { _u: u }); },
    trick: en => trickQ(PK(UNITS.filter(u => u.machi)), en), trickEach: true,
    intro: 'チャンピオン「よく きたね。6体 ぜんぶ ほんきで いくよ！」', chip3: '👑 6体<br>ダブル', winMsg: 'チャンピオン「きみこそ ほんとうの チャンピオンだ！」',
    retry: 'r2Final()', back: 'r2Screen()', backLabel: '2しゅうめへ ▶', loseTip: 'にがてな 領域の 2しゅうめ ジムで しゅぎょう しよう！',
    onWin: out => { const s = r2S(); if (!s.f) { s.f = today(); S.coin = coinS() + 300; out.push('👑<br>2しゅうめ<br>クリア！'); out.push('🪙<br>カズコイン<br>+300'); } } });
}
