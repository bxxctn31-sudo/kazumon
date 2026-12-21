// ===== カズモン 第36版：こんらん（ボタンが いれかわる）・ライバル（ダブルバトル）=====
//  grow.js の あと、kind.js の 前に 読む。

// ---------- こんらん：数の ボタンが いれかわる（その 問題の あいだは おなじ ならび）----------
{ const _ih = inHtml; inHtml = function (q) { let h = _ih(q); if (!BT || !BT.conf || !q || q.t === 'choice') return h;
  if (!BT.confP) BT.confP = shuf(['7', '8', '9', '4', '5', '6', '1', '2', '3', '0']);
  let i = 0; h = h.replace(/<button onclick="inKey\('(\d)'\)">\d<\/button>/g, () => { const d = BT.confP[i++]; return `<button class="cf" onclick="inKey('${d}')">${d}</button>`; });
  return h.replace('<div class="kp">', '<div class="kpcf">😵 こんらん中！ 数の ボタンの ばしょが かわっているよ</div><div class="kp">'); }; }
// ジム・さいごの しれんの あいても こんらんを つかう
{ const _bc = battleCore; battleCore = function (c) { if (c && (c.kind === 'gym' || c.kind === 'final')) c.konran = true; return _bc.apply(this, arguments); }; }

// ---------- ライバル「ソラ」（バッジを とるたびに あらわれる）----------
const RIVAL = 'ソラ';
const rivalFace = (sz = 120) => `<svg viewBox="0 0 120 120" width="${sz}" height="${sz}" aria-hidden="true">
  <circle cx="60" cy="64" r="40" fill="#FFE0C2" stroke="#4A3020" stroke-width="4"/>
  <path d="M18 58 L24 30 L36 42 L44 16 L56 36 L66 12 L74 36 L88 18 L90 42 L104 34 L100 60 C92 44 80 38 60 38 C40 38 28 44 18 58Z" fill="#2E3A70" stroke="#4A3020" stroke-width="4" stroke-linejoin="round"/>
  <path d="M30 44 C46 30 76 30 92 44 L96 38 C78 22 42 22 24 38Z" fill="#F0643C" stroke="#4A3020" stroke-width="3"/>
  <path d="M40 60 l12 4 M80 60 l-12 4" stroke="#4A3020" stroke-width="4" stroke-linecap="round"/>
  <circle cx="47" cy="72" r="5" fill="#4A3020"/><circle cx="73" cy="72" r="5" fill="#4A3020"/><circle cx="49" cy="70" r="1.6" fill="#fff"/><circle cx="75" cy="70" r="1.6" fill="#fff"/>
  <path d="M50 88 Q60 94 72 86" stroke="#4A3020" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M90 84 l10 -3" stroke="#F0643C" stroke-width="3" stroke-linecap="round"/></svg>`;
const RIVAL_TEAM = ['shark', 'enban', 'graphy', 'kake'];
const RIVAL_TALK = [
  [`よう！ おれは ${RIVAL}。きみも バッジを とったんだって？ どっちが 先に 4つ あつめるか しょうぶだ！`, 'くっ…！ やるじゃないか。つぎは まけないからな！', 'へへっ、まだまだ だな！ しゅぎょう してきなよ。'],
  ['また 会ったな！ こんどは 2体 いっぺんに いくぞ。どっちを ねらうか よく 考えろよ！', 'ねらう じゅんばんが うまかった…。おれも 考えなおさなきゃ。', 'あわてると まちがえるぞ。おちついて いこうぜ！'],
  ['バッジ 3つめか。おれの チームも しんかしたんだ。ほんきで いくぞ！', 'まいった！ きみの カズモン、ほんとうに つよく なったな。', 'おしい！ でも きみ、さいしょより ずっと はやく とけてるぜ。'],
  ['とうとう 4つ そろったな。チャンピオンに いく 前に、おれを こえてみろ！', 'きみなら チャンピオンにも かてる。…いってこい！', 'ここで まけてたら チャンピオンは むりだぜ？ もう いっかい だ！'],
];
const rivalN = () => S.rival || 0;
const rivalReady = () => badges().length > rivalN() && rivalN() < 4;
function rivalCard() {
  if (!rivalReady()) return '';
  return `<button class="rvcard" onclick="rivalTalk()"><span class="rvf">${rivalFace(54)}</span><span style="flex:1;text-align:left"><b>ライバルの ${RIVAL}が まっている！</b><small>2体 どうじの ダブルバトル</small></span><span class="rvgo">▶</span></button>`;
}
{ const _home = home; home = function () { const r = _home.apply(this, arguments); const h = $('.hpair'); if (h && !$('.rvcard') && rivalReady()) h.insertAdjacentHTML('beforebegin', rivalCard()); return r; }; }
function rivalTalk() {
  if (typeof isNight === 'function' && isNight()) return typeof nightMsg === 'function' ? nightMsg() : toast('よるは おやすみ');
  if (!rivalReady()) return home();
  const n = rivalN(); window.scrollTo(0, 0); BT = null;
  $('#app').innerHTML = `<div class="scr night" style="text-align:center">${head('ライバル', 'home()')}
    <div class="rvbig">${rivalFace(150)}</div><div class="rvsay"><b>${RIVAL}</b>${RIVAL_TALK[n][0]}</div>
    <div class="dark" style="text-align:left"><b>ダブルバトルの ルール</b><div class="sub" style="color:#C9D4FF">あいては 2体 いっぺんに 出てくる。正解すると チームの 2体で こうげき！ どっちを ねらうか えらべるよ。あいては 2体とも はんげき してくる。</div></div>
    <button class="btn y" style="width:100%;font-size:22px" onclick="rivalBattle()">しょうぶ！</button></div>`;
}
function rivalBattle() {
  if (!rivalReady()) return home();
  const n = rivalN() + 1, me = lead(), lv = S.mons[me].lv, st = lv >= EVO.lv3 ? 2 : lv >= EVO.lv2 ? 1 : 0, cnt = [2, 3, 3, 4][n - 1], lb = lifeBonus(me, null, 2);
  const doms = badges(), units = UNITS.filter(u => doms.includes(u.id[0])), play = units.filter(u => us(u.id).easy > 0);
  const enemies = RIVAL_TEAM.slice(0, cnt).map((key, i) => ({ key, st, type: MON[key].type, hp: [4, 4, 5, 5][n - 1], name: monName(key, st), lv: lv + (i === cnt - 1 ? 2 : 0), rank: Math.min(4, n + 1) }));
  battleCore({ kind: 'rival', uid: null, dom: doms[0] || 'A', title: `⚡ ライバル ${RIVAL}`, boss: true, mixed: true, double: true, konran: true, leader: RIVAL, enemies, vsName: RIVAL,
    meHp: [12, 14, 17, 20][n - 1] + lb.bonus, bonus: lb.bonus, expQ: 6, expEnemy: 8, winExp: 50 + n * 20, stars: 0,
    gen: mixGen(play.length ? play : units.length ? units : UNITS),
    intro: `ライバルの ${RIVAL}が しょうぶを しかけてきた！ ダブルバトルだ！`, chip3: '⚡ 2体<br>どうじ', winMsg: `${RIVAL}「${RIVAL_TALK[n - 1][1]}」`,
    retry: 'rivalBattle()', back: 'home()', backLabel: 'ホームへ ▶', loseTip: `${RIVAL}「${RIVAL_TALK[n - 1][2]}」`,
    onWin: out => { S.rival = n; const c = 30 * n; S.coin = coinS() + c; out.push(`🪙<br>カズコイン<br>+${c}`); out.push(`⚡<br>ライバルに<br>${n}かい かった`); } });
}
