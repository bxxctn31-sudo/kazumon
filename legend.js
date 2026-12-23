// ===== カズモン 第38版：伝説の 3体が あらわれる しくみ =====
//  r2.js の あと、kind.js の 前に 読む。絵は mon_legend.js。
Object.assign(BASE, { kachi: [73, 94, 60, 85], ginga: [96, 67, 84, 58], chishi: [73, 73, 85, 69] });
Object.assign(PERS, { kachi: 'genki', ginga: 'nonbiri', chishi: 'cool' });
Object.assign(WAZA, { kachi: 'リボーン フレア', ginga: 'ギャラクシー スプラッシュ', chishi: 'ちしきの だいほうてん' });
Object.assign(WHERE, { kachi: '苦手道場で 30こ こくふく すると あらわれる', ginga: '夢幻の塔 150かいに たどりつくと あらわれる', chishi: 'ずかんの すがたを ぜんぶ うめると あらわれる' });
Object.assign(ZTXT, {
  kachi: ['', '', 'まちがいを のりこえた 子の まえに あらわれる 不死鳥。何度 たおれても ほのおの 中から 立ち上がる。むねの ○は「できた！」の しるし。'],
  ginga: ['', '', '夢幻の塔の さらに 上、星の 海を およぐ クジラ。おなかの 目もりで 宇宙の ひろさを はかっている と いわれる。'],
  chishi: ['', '', 'ずかんを ぜんぶ うめた 子に だけ 会える、本の つばさの フクロウの 王さま。つばさの ページには 6年間の 算数が ぜんぶ 書いてある。'] });
const LEG = {
  kachi: { ok: () => ((S.ngX || {}).kok || 0) >= 30, now: () => `こくふく ${Math.min(30, (S.ngX || {}).kok || 0)} / 30`, col: '#FF7A22', bg: 'radial-gradient(circle at 50% 35%,#7A2A10,#2A0C14)',
    say: 'のりこえた 力が ほのおに なって ひかっている…！', win: 'カチドリオンは あなたを みとめた！' },
  ginga: { ok: () => ((S.tower || {}).best || 0) >= 150, now: () => `夢幻の塔 ${Math.min(150, (S.tower || {}).best || 0)} / 150かい`, col: '#6E7BFF', bg: 'radial-gradient(circle at 50% 35%,#2E3598,#0A0C30)',
    say: '星の 海から 大きな かげが おりてきた…！', win: 'ギンガクジラは あなたを 星の 海へ さそった！' },
  chishi: { ok: () => LEGZ() >= LEGZMAX, now: () => `ずかん ${LEGZ()} / ${LEGZMAX}`, col: '#A673EC', bg: 'radial-gradient(circle at 50% 35%,#4E2296,#140A30)',
    say: 'ずかんの ページが かってに めくれて ひかりだした…！', win: 'チシキングは あなたを 本の せかいの なかまに みとめた！' },
};
const LEGZMAX = SPECIES.filter(k => !LEGEND.includes(k) && !MANABI.includes(k) && !STORYM.includes(k) && !FUWA.includes(k)).reduce((a, k) => a + (isSolo(k) ? 1 : 3), 0);
const LEGZ = () => SPECIES.filter(k => !LEGEND.includes(k) && !MANABI.includes(k) && !STORYM.includes(k) && !FUWA.includes(k)).reduce((a, k) => a + (S.mons[k] ? (isSolo(k) ? 1 : stTop(k) + 1) : 0), 0);
const legReady = () => LEGEND.filter(k => !S.mons[k] && LEG[k].ok());
function legCard() {
  const k = legReady()[0]; if (!k) return '';
  return `<button class="lgcard" style="--c:${LEG[k].col}" onclick="legMeet('${k}')"><span class="lgsil">${monSvg(k, 2, { size: 58, sh: true })}</span><span style="flex:1;text-align:left"><b>⚡ 伝説の けはいが する…！</b><small>${LEG[k].say}</small></span><span class="rvgo">▶</span></button>`;
}
{ const _home = home; home = function () { const r = _home.apply(this, arguments); const h = $('.hpair'); if (h && !$('.lgcard') && legReady().length) h.insertAdjacentHTML('beforebegin', legCard()); return r; }; }
function legMeet(k) {
  if (typeof isNight === 'function' && isNight()) return typeof nightMsg === 'function' ? nightMsg() : toast('よるは おやすみ');
  window.scrollTo(0, 0); BT = null; markSeen(k, 2); const L = LEG[k];
  $('#app').innerHTML = `<div class="scr night lgmeet" style="background:${L.bg};text-align:center">${head('伝説', 'home()')}
    <p class="lgsay">${L.say}</p>
    <div class="lgstage"><i class="evray" style="--rc:${L.col}"></i><div class="lgin">${monSvg(k, 2, { size: 280, cls: 'bob' })}</div></div>
    <div class="ttl lgnm" style="color:${L.col}">${MON[k].name[2]}</div>
    <div class="dark" style="text-align:left">${ZTXT[k][2]}<div class="sub" style="color:#C9D4FF;margin-top:6px">伝説の カズモンが しょうぶを まっている。<b>1問でも まちがえたら まけ</b>（全問正解で かつ）。ちょうせん問題も たくさん 出る。かつと なかまに なる！</div></div>
    <button class="btn y" style="width:100%;font-size:22px" onclick="legBattle('${k}')">いどむ！</button></div>`;
  sfx('sp');
}
function legBattle(k) {
  if (S.mons[k] || !LEG[k].ok()) return home();
  const me = lead(), lv = S.mons[me].lv, lb = lifeBonus(me, null, 2), play = UNITS.filter(u => us(u.id).easy > 0), units = play.length ? play : UNITS, chU = UNITS.filter(u => u.chal && u.chal.length);
  battleCore({ kind: 'legend', uid: null, dom: 'A', title: `⚡ 伝説の ${MON[k].name[2]}`, boss: true, mixed: true, konran: true, oneMiss: true, leader: '', enemies: [{ key: k, st: 2, type: 'M', hp: 10, name: MON[k].name[2], lv: lv + 5, rank: 5 }], vsName: MON[k].name[2],
    meHp: 14 + lb.bonus, bonus: lb.bonus, expQ: 10, expEnemy: 0, winExp: 200, stars: 0,
    gen: () => { const ch = Math.random() < .5, u = ch ? PK(chU) : PK(units); return Object.assign(GEN[ch ? PK(u.chal) : PK(u.norm)](), { _u: u }); },
    hard: () => { const u = PK(chU); return Object.assign(GEN[PK(u.chal)](), { _u: u }); },
    intro: `伝説の ${MON[k].name[2]}が あらわれた！`, chip3: '⚡ 全問正解<br>ミス 0回', winMsg: LEG[k].win,
    retry: `legBattle('${k}')`, back: 'home()', backLabel: 'ホームへ ▶', loseTip: '伝説は にげない。全問正解 できるように しゅぎょう してから また いどもう！',
    onWin: out => { if (addMon(k)) { S.mons[k].got = today(); S.mons[k].lv = Math.max(1, Math.min(lvCap(), lv)); out.push(`⚡<br>伝説の<br>${MON[k].name[2]}`); return k; } } });
}

// ===== 第40版：とくせいが なかった 11しゅるいにも とくせいを つける（はたらきは 今の とくせいと 同じ しくみを かりる） =====
Object.assign(TOKU, {
  zero: { as: 'moji', ic: 't_bulb', name: 'ゼロからの ひらめき', d: 'はじめから ひっさつゲージが 1つ たまっている' },
  ikori: { as: 'graphy', ic: 't_eye', name: 'つりあいの め', d: 'ひっかけわざを まちがえても はんげきを うけない' },
  kakko: { as: 'kame', ic: 't_shell', name: 'かっこの まもり', d: 'さいしょの はんげきを ふせぐ' },
  tsuru: { as: 'koron', ic: 't_heart', name: 'ねばりづよさ', d: 'HPが 0に なっても 1回だけ ふんばる' },
  pai: { as: 'kake', ic: 't_horn', name: 'えんの ちから', d: 'ひっさつわざの ダメージが +1' },
  naga: { as: 'hayate', ic: 't_bolt', name: 'はやい ながれ', d: 'あいての HPが のこり 2いかの とき、1回だけ 2ダメージ' },
  mugen: { as: 'enban', ic: 't_spin', name: 'むげんループ', d: 'まちがえても コンボが 0に ならない（1へる だけ）' },
  hatena: { as: 'placchi', ic: 't_fist', name: 'なぞの いちげき', d: 'さいしょの 正解は 2ダメージ' },
  kachi: { as: 'koron', ic: 't_heart', name: 'ふっかつの ほのお', d: 'HPが 0に なっても 1回だけ ふんばる' },
  ginga: { as: 'shark', ic: 't_wave', name: 'ほしの めぐみ', d: 'かつと けいけんちが 1.3ばい' },
  chishi: { as: 'moji', ic: 't_bulb', name: 'ちしきの たくわえ', d: 'はじめから ひっさつゲージが 1つ たまっている' },
});
