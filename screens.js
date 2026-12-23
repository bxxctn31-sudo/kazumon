// ===== カズモン：がめん（タイトル・ホーム・マップ・すごろく・かいせつ・ずかん・なかま・きせかえ・かばん・せってい） =====
const title = (sz = 84) => `<div class="ttl" style="font-size:${sz}px">${[['カ', '#FF6A3D'], ['ズ', '#FFB300'], ['モ', '#2EBB57'], ['ン', '#2F8CF0']].map(([c, col]) => `<span style="color:${col}">${c}</span>`).join('')}</div>`;
const heart = on => `<svg width="20" height="18" viewBox="0 0 24 22"><path d="M12 21 C-6 9 4 -4 12 5 C20 -4 30 9 12 21Z" fill="${on ? '#FF5FA2' : '#2E3B78'}"/></svg>`;
const backBtn = (f = 'home()', t = 'もどる') => `<button class="btn wh back" onclick="${f}">${t}</button>`;
const head = (t, f) => `<div class="top">${backBtn(f)}<h1 class="t">${t}</h1></div>`;
const KANA = /^[ぁ-ゖァ-ヺー]{1,6}$/;

function titleScreen() {
  window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr sky" style="text-align:center;padding-top:15vh">${title()}
    <div style="margin-top:16px;display:inline-block;background:#22306A;color:#fff;font-size:24px;font-weight:800;padding:6px 28px;border-radius:30px">算数の しあげ</div><div style="font-size:12px;color:#22306A;opacity:.6;margin-top:4px">だい ${APP_VER} はん</div>
    <div style="display:flex;justify-content:center;align-items:flex-end;margin:30px 0 20px">${monSvg('koron', 0, { size: 110 })}${monSvg('placchi', 0, { size: 150, cls: 'bob' })}${monSvg('hayate', 0, { size: 120 })}${monSvg('graphy', 0, { size: 100 })}</div>
    ${load() && S.party.length ? `<button class="btn y" style="width:80%;height:90px;font-size:34px" onclick="home()">つづきから</button>`
      : `<button class="btn y" style="width:80%;height:90px;font-size:34px" onclick="setup()">はじめる</button>`}
    <p style="margin-top:30px;color:#1E3A6A;font-weight:700;font-size:15px">6年間の 算数の 力が カズモンに なって 25の 単元に かくれている！<br>つかまえて そだてて、さいきょうの チームを つくろう！</p></div>`;
}
let pickS = null;
function setup() {
  S = load() || blank();
  $('#app').innerHTML = `<div class="scr night"><h1 class="t" style="text-align:center;margin:10px 0 16px">さいしょの パートナーを えらぼう！</h1>
    <div class="grid3">${STARTERS.map(k => `<button class="card" style="border:${pickS === k ? '5px solid #FFB800' : '5px solid transparent'};text-align:center;padding:8px" onclick="pickS='${k}';setup()">${monSvg(k, 0, { size: 'min(120px, 22vw)' })}<b style="display:block;font-size:20px">${monName(k, 0)}</b>${typeTag(MON[k].type)}<div class="sub" style="font-size:12px">${MON[k].group}</div></button>`).join('')}</div>
    ${pickS ? `<div class="dark"><div style="display:flex;gap:14px;align-items:center">${monSvg(pickS, 2, { size: 110, sh: true })}<div class="sub">しんかすると…？<br>そだてて たしかめよう！</div></div></div>` : ''}
    <div class="dark"><b>パートナーの ニックネーム</b>（ひらがな・カタカナ 6文字まで）<div class="nknote">⚠ 自分の 本当の 名前（名字も 下の 名前も）は 入れないでね。れい：ピコ、もち、くろねこ</div><input class="tx" id="nk" maxlength="6" value="${esc(S.nick)}" placeholder="れい：ピコ">
      <p class="sub" style="margin:4px 0">ニックネームは、たいせんや 大会で みんなに 見えるよ。</p>
      <b>出席番号</b>（先生の 大会で つかう）<input class="tx" id="no" inputmode="numeric" maxlength="2" value="${S.no || ''}" placeholder="れい：12"></div>
    <button class="btn y" style="width:100%;height:80px;font-size:30px" onclick="setupGo()">ぼうけんに でる！</button></div>`;
}
function setupGo() {
  const nk = $('#nk').value.trim(), no = +$('#no').value || 0;
  if (!pickS) return toast('パートナーを えらんでね');
  if (!KANA.test(nk)) return toast('ニックネームは ひらがな・カタカナで 6文字まで');
  S.nick = nk; S.no = Math.min(63, no); S.starter = pickS; addMon(pickS); S.party = [pickS]; S.mons[pickS].got = S.made; save(); home();
}

// ---- ホーム ----
const leadName = () => dispName(lead());
function home() {
  window.scrollTo(0, 0); BT = null; if (typeof hatenaCheck === 'function' && hatenaCheck()) return;
  const k = lead(), m = S.mons[k], ev = evoCheck(k), cap = lvCap(); eggDaily();
  const line = m.nk >= 10 ? 'いつも いっしょで うれしいな！' : ev && ev.ok ? 'なんだか 体が むずむず する…！' : m.lv >= cap ? 'もっと 強く なりたい！ ジムで バッジを とろう（いまの けいけんちは かけらに なるよ）' : persOf(k).home[(new Date().getDate() + new Date().getHours()) % persOf(k).home.length];
  const sp = monName(k, m.st), nm = dispName(k), b = badges();
  const g = nextGoal();
  const ico = (e, t, f, x = '') => `<button class="hico${x}" onclick="${f}"><span>${e}</span><small>${t}</small></button>`;
  $('#app').innerHTML = `<div class="scr night homescr" style="background:${SCENE[g.d].bg}">
    <div class="hhud" onclick="bagScreen()"><span class="hgems">${['A', 'B', 'C', 'D'].map(t => gem(t, S.kakera[t])).join('')}</span>
      <span class="hbdg">${['A', 'B', 'C', 'D'].map(d => `<i class="${b.includes(d) ? 'on' : ''}" style="--bc:${TYPES[d].col}">${b.includes(d) ? art('medal', 18) : ''}</i>`).join('')}</span></div>
    <div class="hicos">${ico(art('party', 34), 'なかま', 'partyScreen()', ev && ev.ok ? ' alert' : '')}${ico(art('book', 34), 'ずかん', 'zukanScreen()')}${ico(art('shirt', 34), 'きせかえ', 'kiseScreen()')}${ico(art('gear', 34), 'せってい', 'settingScreen()')}</div>
    <div class="hstage" onclick="pet()">
      <div class="hbub">${line}</div>
      ${mDraw(k, 210, { cls: persCls(k) })}<div class="hplat"></div>
      ${S.pet !== today() ? '<span class="hpet">👆 タッチで なでる</span>' : ''}
    </div>
    <div class="hplate">
      <div class="hrow"><b class="hnm">${esc(nm)}</b>${nm !== sp ? `<small>${sp}</small>` : ''}<span class="hlv">Lv<b>${m.lv}</b></span></div>
      <div class="hhrt">${Array.from({ length: 10 }, (_, i) => heart(i < (m.nk || 0))).join('')}</div>
      <div class="xp"><i style="width:${m.lv >= cap ? 100 : m.exp / needExp(m.lv) * 100}%"></i></div>
      <div class="hchips">${m.st >= 2 ? '<span>👑 さいごの すがた</span>' : ev && ev.ok ? '<span class="go" onclick="event.stopPropagation();partyScreen()">✨ しんか できる！</span>' : `<span>✨ しんか Lv${m.st === 0 ? EVO.lv2 : EVO.lv3}</span>`}<span>⬆️ 上限 Lv${cap}</span></div>
    </div>
    ${goalCard(g)}
    <div class="hpair"><button class="btn y hgo2" onclick="mapScreen('${g.d}')"><span>${art('map', 46)}</span>マップ</button>${eggCard()}</div>
    ${finalCard()}${postCard()}
    <div class="hsub">${ico(art('dojo', 42), '計算<ruby>道場<rt>どうじょう</rt></ruby>', 'dojoTop()')}${ico(art('nigate', 42), '苦手<ruby>道場<rt>どうじょう</rt></ruby>', 'nigateTop()', ngDue().length ? ' alert' : '')}${ico(art('tower', 42), '<ruby>夢幻<rt>むげん</rt></ruby>の<ruby>塔<rt>とう</rt></ruby>', 'towerTop()')}${ico(art('swords', 42), 'たいせん', 'vsTop()', ' pk')}${ico(art('bag', 42), 'かばん', 'bagScreen()')}${ico(art('house', 42), 'おうち', 'ouchiScreen()')}</div>
  </div>`;
}
function pet() {
  if (S.pet === today()) return toast(`${esc(leadName())}は うれしそう！`);
  const m = S.mons[lead()]; addNk(m); S.pet = today(); save(); toast('なでなで… なかよしが 1 アップ！'); home();
}

// ---- マップ ----
let mapDom = 'A';
// 領域ごとの けしき（数と計算＝火山・図形＝森・測定＝海・データ＝空）
const SCENE = {
  A: { land: 'ほのおの 火山', bg: 'linear-gradient(180deg,#FF7A4D 0%,#FFB08A 38%,#FFE3CF 100%)', deco: ['🌋', '🔥', '🪨'] },
  B: { land: 'みどりの 森', bg: 'linear-gradient(180deg,#43C06A 0%,#8FE0A0 38%,#E2F8E6 100%)', deco: ['🌲', '🌳', '🍄'] },
  C: { land: 'あおい 海', bg: 'linear-gradient(180deg,#3D9BFF 0%,#8EC6FF 38%,#E0F0FF 100%)', deco: ['🌊', '🐚', '⛵'] },
  D: { land: 'ほしの 空', bg: 'linear-gradient(180deg,#7B52D6 0%,#C9A8F5 38%,#F1E8FF 100%)', deco: ['☁️', '⭐', '🌙'] },
};
const sceneBanner = (d, sub) => `<div class="sban">${land(d)}<div class="sbt"><b>${SCENE[d].land}</b><small>${sub}</small></div></div>`;
function mapScreen(d) {
  if (d) mapDom = d; window.scrollTo(0, 0);
  const t = TYPES[mapDom], units = UNITS.filter(u => u.id[0] === mapDom), nowI = units.findIndex(u => !us(u.id).norm);
  const tab = x => `<button class="isl${x === mapDom ? ' on' : ''}" style="--ic:${TYPES[x].col};--id:${TYPES[x].dark}" onclick="mapScreen('${x}')"><span class="ib">${land(x)}</span><small>${TYPES[x].dom.split('・')[0]}</small>${S.gym[x] ? `<i class="ibd">${art('medal', 22)}</i>` : ''}</button>`;
  const card = (u, i) => {
    const s = us(u.id), key = UNIT_MON[u.id], got = !!S.mons[key], all = s.easy && s.norm && s.chal;
    const pip = (on, e, n) => `<span class="pip${on ? ' on' : ''}">${art(on ? 'check' : e, 24)}<small>${n}</small></span>`;
    return `<button class="ucard${all ? ' gold' : ''}${i === nowI ? ' now' : ''}" style="--uc:${t.col};--ud:${t.dark}" onclick="unitScreen('${u.id}')">
      ${i === nowI ? '<span class="unow">▶ いま ここ</span>' : ''}${all ? `<span class="unow gd">${art('crown', 16)} せいは！</span>` : ''}
      <span class="ubg">${monSvg(key, got ? S.mons[key].st : 0, { size: 104, sh: !got, wear: got && S.mons[key].wear })}</span>
      <span class="ubd"><small class="uno">${i + 1}</small><b>${u.name}</b><span class="umn">${got ? monName(key, 0) : '？？？'}</span>
        <span class="pips">${pip(s.easy, 'easy', 'やせい')}${pip(s.norm, 'boss', 'ボス')}${pip(s.chal, 'chal', 'ちょうせんしゃ')}</span></span></button>`; };
  const gOpen = gymOpen(mapDom), won = S.gym[mapDom], bossN = units.filter(u => us(u.id).norm).length;
  $('#app').innerHTML = `<div class="scr mapscr" style="background:${SCENE[mapDom].bg}">${head('ぼうけん マップ')}
    <div class="isls">${['A', 'B', 'C', 'D'].map(tab).join('')}</div>
    ${sceneBanner(mapDom, `${t.dom}の 単元　ボス ${bossN} / ${units.length}`)}
    <button class="bigc kusa2" onclick="kusaBattle()"><span class="bge">${art('grass', 64)}</span><span class="bgt"><b>くさむら</b><small>${kusaPool().length ? 'なにが 出るかは おたのしみ！' : 'やさしいに かつと 入れる'}</small></span><span class="bga">▶</span></button>
    ${units.map(card).join('')}
    ${mapDom === 'A' && typeof jrCard === 'function' ? jrCard() : ''}
    <button class="bigc gym2${gOpen ? '' : ' lock'}${won ? ' won' : ''}" style="--gc:${t.col};--gd:${t.dark}" onclick="gymBattle('${mapDom}')"><span class="bge">${art(won ? 'medal' : gOpen ? 'castle' : 'lock', 64)}</span><span class="bgt"><b>${t.dom.split('・')[0]}の ジム</b><small>${won ? 'バッジ ゲットずみ！' : gOpen ? 'ジムリーダー ' + GYM[mapDom] + 'が まっている！' : 'ボスを 2体 たおすと ひらく（いま ' + bossN + '体）'}</small></span><span class="bga">${gOpen ? '▶' : ''}</span></button>
  </div>`;
  const nw = $('.ucard.now'); if (nw && nowI > 1) setTimeout(() => nw.scrollIntoView({ block: 'center' }), 50);
}
// すごろくの いち：0 スタート 1 かいせつ 2 やさしい 3 ゲット 4 ボス 5 ちょうせん 6 ゴール
function sgPos(id) { const s = us(id); return s.chal ? 6 : s.norm ? 5 : s.easy ? 4 : s.seen ? 2 : 0; }
function unitScreen(id) {
  window.scrollTo(0, 0); BT = null;
  const u = U(id), s = us(id), key = UNIT_MON[id], got = !!S.mons[key], t = TYPES[id[0]], mst = got ? S.mons[key].st : 0;
  const stage = (kind, no, name, est, icons, prize, cnt, open, lockMsg, col) => `
    <button class="stg${open ? '' : ' lock'}${cnt ? ' clr' : ''}" style="--sc:${col}" onclick="${open ? `unitBattle('${id}','${kind}')` : `toast('${lockMsg}')`}">
      <span class="sno">STAGE<b>${no}</b></span>
      <span class="sen">${cnt || seenForm(key, est) ? monSvg(key, est, { size: 64 }) : '<i class="sq">？</i>'}</span>
      <span class="sbody"><b>${name}</b><span class="sic">${icons}</span><span class="spz">${prize}</span></span>
      <span class="sgo">${open ? (cnt ? `<i class="scl">CLEAR</i>${'★'.repeat(no)}` : '▶') : art('lock', 34)}</span></button>`;
  $('#app').innerHTML = `<div class="scr" style="background:${t.bg}">${head(`<span style="font-size:${u.name.length > 9 ? 21 : 28}px;line-height:1.2">${u.name}</span>`, `mapScreen('${id[0]}')`)}
    <div class="uhero" style="--hc:${t.col};--hd:${t.dark}">
      <div class="uhm">${monSvg(key, mst, { size: 150, sh: !got, cls: got ? 'bob' : '', wear: got && S.mons[key].wear })}<i class="uhp"></i></div>
      <div class="uhi">${typeTag(id[0])}<b>${got ? MON[key].name[mst] : '？？？'}</b><small>${got ? 'つかまえた！' : 'この 単元に かくれている…'}</small><small>${u.grade}の ないよう</small></div>
    </div>
    ${leadPick(id)}
    <button class="uprep${s.seen ? ' done' : ''}" onclick="kaisetsu('${id}')"><span>${art('scroll', 44)}</span><b>さくせんを たてる</b><small>${s.seen ? '✔ よんだ' : 'まずは ここから！ こつを おぼえよう'}</small></button>
    ${stage('easy', 1, 'やせい', 0, '🎯6 ❤9 💡', got ? 'けいけんちを ためよう' : '🎁 かつと つかまえる！', s.easy, true, '', '#3DBE4E')}
    ${stage('norm', 2, 'ボス', 1, '🎯8 ❤10 ⚠️', '💎 かけら ゲット', s.norm, s.easy > 0, 'STAGE 1を クリアしよう', '#F0643C')}
    ${stage('chal', 3, 'ちょうせんしゃ', 2, '🎯7 ⏱5分 ミス0', '💪+5 👕きせかえ', s.chal, s.norm > 0, 'STAGE 2を クリアしよう', '#7A3FD0')}
    ${typeof testCard === 'function' ? testCard(id) : ''}
    <p class="sub" style="margin-top:12px">${QZNOTE.replace('分数は 3/4、帯分数は 1と3/4 の ように 入れる。', '分数は「分数」ボタンで 上に 分子・下に 分母。')}</p></div>`;
}
// ---- ずかん ----
function zukanScreen() {
  window.scrollTo(0, 0); titleCheck();
  const n = SPECIES.reduce((a, k) => a + (S.mons[k] ? (isSolo(k) ? 1 : stTop(k) + 1) : 0), 0);
  $('#app').innerHTML = `<div class="scr paper">${head(`ずかん　${n} / ${ZMAX}`)}${titleList().length ? `<div class="kzttl" style="margin:0 0 6px">${titleList().map(t => `<span>${t}</span>`).join('')}</div>` : ''}<p class="sub" style="margin:0 0 6px">✨色違い ${Object.keys(S.shiny || {}).length} / ${SPECIES.length}（めったに 会えない）</p>${typeChartCard()}<p class="sub">つかまえた カズモンを タッチすると くわしく 見られるよ。</p>
    ${SPECIES.map((k, i) => { const m = S.mons[k];
      return `<div class="card zcard" style="padding:10px 12px" ${m ? `onclick="zukanDetail('${k}')"` : ''}><div class="row" style="justify-content:space-between"><b>No.${String(i + 1).padStart(2, '0')} ${m ? monName(k, isSolo(k) ? 2 : 0) : '？？？'}${m ? ' <span class="zmore">くわしく ▶</span>' : ''}</b><span>${typeTag(MON[k].type)} <span class="sub" style="font-size:12px">${MON[k].group}</span></span></div>
      <div class="zk" style="margin-top:6px">${(isSolo(k) ? [2] : [0, 1, 2]).map(st => { const seen = m && stTop(k) >= st; return `<div class="c" style="box-shadow:none;background:${seen ? '#F4F7FD' : '#EEF0F5'}">${monSvg(k, st, { size: 96, sh: !seen })}<div>${seen ? monName(k, st) : '？？？'}</div></div>`; }).join('')}${m && S.shiny[k] ? `<div class="c" style="box-shadow:none;background:#FFF7DA">${monSvg(k, isSolo(k) ? 2 : m.st, { size: 96, wear: { c: 'shiny' } })}<div>✨色違い</div></div>` : ''}</div>
      <div class="sub" style="font-size:12px">${HOME[k] ? 'すむ 単元：' + HOME[k].map(id => U(id).name).join('・') : WHERE[k]}</div></div>`; }).join('')}</div>`;
}

const ZTXT = {
  tenten: ['小数点を しっぽに つけて ころころ はねる。0.1が 10こ あつまると 1に なって 大よろこび。', '位を 1つ ずらすだけで 10ばいにも 10分の1にも へんしんする。', '分数も 小数も おなじ 数だと 見ぬく 目を もつ。数の 森の ものしり。'],
  kake: ['かけ算と わり算が だいすき。小数の 計算で 小数点の いちを まちがえると すねる。', 'するどい ツノで 大きな 数も まっぷたつ。くふうして 計算するのが とくい。', '0.1や 0.01の わり算も ひと うちで こたえを 出す、森の チャンピオン。'],
  placchi: ['分母が ちがうと そわそわ する。通分して そろうと 元気 いっぱい。', '約分の パンチで 分数を いちばん かんたんな すがたに する。', '分数の かけ算も わり算も、ぎゃく数の ちからで いっしゅんで とく。'],
  moji: ['x や a の 文字が だいすき。わからない 数を 文字に して 考える。', '約数と 倍数を ベレーぼうに かくしている。公約数を 見つけるのが とくい。', 'きまりを 見つけて 式に あらわす ちから で、どんな なぞも にじ色に かがやかせる。'],
  koron: ['かどが 大すき。三角形の 角を あわせると 180度に なるのを 知っている。', '線対称と 点対称の リボンで、ぴったり かさなる すがたを 見ぬく。', '多角形の 角の 大きさを ひかりの はねで はかる、図形の ようせい。'],
  kame: ['こうらに 合同な もようが ならんでいる。うらがえしても おなじ 形。', '拡大図と 縮図の たてで、なん倍に なっても 形を まもる。', '縮尺を つかって 地図の 上から 本当の きょりを はかる、まもりの きょじん。'],
  tile: ['1cm²の タイルを しきつめて 面積を はかる。すきまが あると おちつかない。', '平行四辺形も 三角形も、うごかして 長方形に して 面積を もとめる。', 'どんな 形の 面積も「底辺×高さ」の まほうで ととのえる おひめさま。'],
  enban: ['まるい からだ。まわりの 長さは 直径の 約3.14ばい だと 知っている。', '円の 面積を「半径×半径×3.14」で はかる ロボット に へんけい。', '角柱も 円柱も 体積を「底面積×高さ」で いっきに はかる 大きな ロボ。'],
  toke: ['時計の かおを した カズモン。時間と 長さと 重さの 単位を まちがえない。', 'ともなって かわる 2つの 数を 見つけると、リボンを ゆらして よろこぶ。', '比例と 反比例を 表と 式と グラフで 見わける、ハカリの 女王。'],
  hayate: ['かぜの ように はしる。1分間に すすむ 道のりで 速さを くらべる。', '単位量あたりの 大きさで、こんでいる・すいている を 見ぬく。', '速さ・道のり・時間の どれが かくれても すぐに 見つける、さいそくの おおかみ。'],
  shark: ['もとに する 量を さがして およぐ。割合が 何倍かを すぐに 見ぬく。', '百分率の キバで、30% や 1.2倍を すばやく かみくだく。', '比を ひとのみに する 海の おう。等しい 比を つくるのが とくい。'],
  graphy: ['ぼうグラフや 折れ線グラフの すきまに すんでいる。', '帯グラフと 円グラフで、全体の うちわけを 見せてくれる。', '平均・中央値・最頻値を つかいわけて、データの 本当の すがたを 見つける。'],
};
function zukanDetail(k) {
  window.scrollTo(0, 0); const m = S.mons[k]; if (!m) return; const t = TYPES[MON[k].type], i = SPECIES.indexOf(k);
  const star = id => { const s = us(id); return `${s.easy ? '★' : '☆'}${s.norm ? '★' : '☆'}${s.chal ? '★' : '☆'}`; };
  $('#app').innerHTML = `<div class="scr" style="background:${t.bg}">${head(`No.${String(i + 1).padStart(2, '0')} ${monName(k, m.st)}`, 'zukanScreen()')}
    <div class="card" style="text-align:center">${monSvg(k, m.st, { size: 200, wear: m.wear, cls: 'bob' })}<div><b style="font-size:24px">${esc(dispName(k))}</b> ${typeTag(MON[k].type)}</div>
      <div class="sub">Lv ${m.lv}　なかよし ${m.nk || 0}/10　${(s => `❤️${s.hp} ⚔️${s.atk} 🛡️${s.def} 💨${s.spd}`)(monStat(k))}<br><b>${traitOf(k).text}</b><br>つかまえた 日：${m.got || '？'}</div></div>
    <div class="card"><b>しんかの すがた</b><div class="zk" style="margin-top:6px">${(isSolo(k) ? [2] : [0, 1, 2]).map(st => { const seen = stTop(k) >= st; return `<div class="c" style="box-shadow:none;background:${seen ? '#F4F7FD' : '#EEF0F5'}">${monSvg(k, st, { size: 90, sh: !seen })}<div>${seen ? monName(k, st) : '？？？'}</div><div style="font-size:11px;font-weight:600;color:#55607E;text-align:left;margin-top:4px">${seen ? ZTXT[k][st] : 'しんか すると わかる…'}</div></div>`; }).join('')}</div></div>
    <div class="card"><b>とくせい</b>　<small class="sub">せいかく：${persOf(k).name}</small>${tokuChip(k, true)}</div>
    <div class="card"><b>ひっさつわざ</b>　「${WAZA[k]}」 ${WTYPE[wazaOf(k)][0]} ${WTYPE[wazaOf(k)][1]}<div class="sub">3れんぞく 正解で 出る。「なかま」で かえられる。</div></div>
    ${HOME[k] ? `<div class="card"><b>すんでいる 単元</b>（★ やせい・ボス・ちょうせんしゃ）${HOME[k].map(id => `<button class="zu" onclick="unitScreen('${id}')"><span>${U(id).name}<small>${U(id).grade}</small></span><b>${star(id)}</b></button>`).join('')}</div>` : `<div class="card"><b>どこで 会える？</b><div class="sub">${WHERE[k]}</div></div>`}</div>`;
}

// ---- なかま（チーム・しんか） ----
let partyDet = null;
const redrawParty = () => { const y = window.scrollY; partyDet ? monDetail(partyDet) : partyScreen(); window.scrollTo(0, y); };
function partyScreen() {
  window.scrollTo(0, 0); partyDet = null;
  const own = SPECIES.filter(k => S.mons[k]);
  const slot = i => { const k = S.party[i];
    if (!k) return `<button class="pslot add" onclick="toast('下の カズモンを タッチして「チームに 入れる」')">＋</button>`;
    return `<button class="pslot${i === 0 ? ' ld' : ''}" onclick="monDetail('${k}')">${i === 0 ? '<span class="crown">👑</span>' : ''}${mDraw(k, 64)}<b>${esc(dispName(k))}</b><small>Lv ${S.mons[k].lv}</small></button>`; };
  const card = k => { const m = S.mons[k];
    if (!m) return `<div class="pcard none">${monSvg(k, 0, { size: 64, sh: true })}<b>？？？</b></div>`;
    const ev = evoCheck(k), inP = S.party.indexOf(k);
    return `<button class="pcard${ev && ev.ok ? ' evo' : ''}" onclick="monDetail('${k}')">${ev && ev.ok ? '<span class="evtag">しんか!</span>' : ''}${inP >= 0 ? `<span class="intag">${inP === 0 ? '👑' : 'チーム'}</span>` : ''}
      ${mDraw(k, 72)}<b>${esc(dispName(k))}</b><small>Lv ${m.lv}</small>${typeTag(MON[k].type)}</button>`; };
  $('#app').innerHTML = `<div class="scr paper">${head(`なかま　${own.length} / ${SPECIES.length}`)}
    <div class="ptitle">⚔️ バトルチーム</div><div class="pteam">${[0, 1, 2].map(slot).join('')}</div>
    <div class="ptitle">もっている カズモン</div><div class="pgrid">${[...own, ...SPECIES.filter(k => !S.mons[k])].map(card).join('')}</div></div>`;
}
function monDetail(k) {
  const m = S.mons[k]; if (!m) return; partyDet = k; window.scrollTo(0, 0);
  const t = TYPES[MON[k].type], ev = evoCheck(k), inP = S.party.indexOf(k), w = m.waza || 'guard';
  const bar = (ic, lb, v, mx, col) => `<div class="sbar"><span>${ic} ${lb}</span><b>${v}</b></div><div class="bar"><i style="width:${Math.min(100, v / mx * 100)}%;background:${col}"></i></div>`;
  let evo = '<div class="pdone">✨ さいごの すがた！</div>';
  if (ev) { const have = ['A', 'B', 'C', 'D'].filter(x => S.kakera[x] > 0).length;
    const lb = m.st === 0 ? ['🏆<br>リーダーで<br>ボスに かつ', `⬆️<br>Lv ${m.lv}/${EVO.lv2}`, '💎<br>ほかの 色の かけら'] : [`⬆️<br>Lv ${m.lv}/${EVO.lv3}`, `💎<br>かけら ${Math.min(have, 3)}/3色`];
    evo = `<div class="ptitle">しんかまで　<small>${seenForm(k, ev.to) ? MON[k].name[ev.to] : "？？？"} へ</small></div><div class="echips">${ev.items.map(([, ok], i) => `<div class="echip${ok ? ' ok' : ''}">${ok ? '<i>✔</i>' : ''}${lb[i]}</div>`).join('')}</div>
      ${ev.ok ? `<button class="btn pk" style="width:100%;margin-top:8px" onclick="evolve('${k}')">✨ しんか させる！</button>` : ''}`; }
  $('#app').innerHTML = `<div class="scr" style="background:${t.bg}">${head('なかま', 'partyScreen()').replace('>もどる<', '>とじる<')}
    <div class="pcard big"><div style="position:absolute;right:12px;top:10px">${typeTag(MON[k].type)}</div>${mDraw(k, 150, { cls: persCls(k) })}<div class="pname">${esc(dispName(k))}</div><div class="sub">${monName(k, m.st)}　Lv ${m.lv}${m.lv >= lvCap() ? '（上限）' : ''}</div>
      <div class="pstats">${statBars(k)}</div></div>${itemCard(k)}
    <div class="ptitle">とくせい　<small>せいかく：${persOf(k).name}</small></div>${tokuChip(k, true)}
    <div class="ptype">${typeBadge(MON[k].type, 40)}<span>${STRONG[MON[k].type] ? `${typeBadge(STRONG[MON[k].type], 30)}に つよい<br>${typeBadge(strongVs(MON[k].type), 30)}に よわい` : MON[k].type === 'M' ? 'どの タイプにも 不利に ならない<br>（ムゲンの ちから）' : 'どの タイプとも ごかく<br>（つよい・よわいが ない）'}</span></div>
    <div class="ptitle">ひっさつわざ「${WAZA[k]}」</div>
    <div class="wchips">${Object.entries(WTYPE).map(([x, tt]) => `<button class="wchip${w === x ? ' on' : ''}" onclick="setWaza('${k}','${x}')"><span>${tt[0]}</span>${tt[1]}</button>`).join('')}</div>
    <div class="sub" style="margin:-2px 0 6px;text-align:center">${WTYPE[w][2]}</div>
    ${evo}
    <div class="pbtns">${inP === 0 ? '<div class="pbtn lead">👑 リーダー</div>' : `<button class="pbtn lead" onclick="setLead('${k}')">👑 リーダーに</button>`}
      ${inP > 0 ? `<button class="pbtn" onclick="togP('${k}')">チームから はずす</button>` : inP < 0 ? `<button class="pbtn" onclick="togP('${k}')">チームに 入れる</button>` : ''}</div>
    <button class="link" onclick="kiseScreen('${k}')">きせかえ ▶</button></div>`;
}
function setWaza(k, w) { S.mons[k].waza = w; save(); redrawParty(); toast(`${WTYPE[w][0]} ${WTYPE[w][1]} に した！`); }
function setLead(k) { S.party = [k, ...S.party.filter(x => x !== k)].slice(0, 3); save(); redrawParty(); }
function togP(k) { const i = S.party.indexOf(k); if (i > 0) S.party.splice(i, 1); else if (i < 0) { if (S.party.length >= 3) return toast('チームは 3体まで。だれかを はずしてね'); S.party.push(k); } save(); redrawParty(); }
function evolve(k) {
  const ev = evoCheck(k); if (!ev || !ev.ok) return;
  ev.use.forEach(t => S.kakera[t]--); const m = S.mons[k], from = m.st, oldN = dispName(k); m.st = ev.to; save();
  window.scrollTo(0, 0); BT = null;
  $('#app').innerHTML = `<div class="scr night evscr" style="text-align:center"><p style="font-size:24px;font-weight:900;margin-top:30px">おや…？ ${esc(oldN)}の ようすが…！</p>
    <div class="evstage"><i class="evray"></i><div id="ev">${monSvg(k, from, { size: 260, wear: m.wear })}</div></div><div id="evt"></div></div>`;
  sfx('go'); let i = 0; const gap = [420, 380, 330, 280, 230, 190, 150, 120, 100, 90, 80, 70];
  const flip = () => { if (!$('#ev')) return; const to = i % 2 === 0; $('#ev').innerHTML = monSvg(k, to ? m.st : from, { size: 260, sh: true }); i++;
    if (i < gap.length) return setTimeout(flip, gap[i]);
    const f = document.createElement('div'); f.className = 'wflash'; document.body.appendChild(f); setTimeout(() => f.remove(), 900);
    setTimeout(() => { if (!$('#ev')) return; $('#ev').innerHTML = monSvg(k, m.st, { size: 280, wear: m.wear, cls: 'bob' }); $('.evscr').classList.add('done'); sfx('win');
      $('#evt').innerHTML = `<div class="ttl" style="font-size:40px;margin-top:10px"><span style="color:#FFD84D">${monName(k, m.st)}</span></div><p style="font-size:22px;font-weight:800">${esc(oldN)}は ${monName(k, m.st)}に しんかした！</p><p class="sub" style="color:#C9D4FF">こうげき・HPが ぐんと 上がった！</p>${nextBtn('partyScreen()', 'やったね！')}`; }, 350); };
  setTimeout(flip, 900);
}

// ---- きせかえ ----
let kiseK = null;
function kiseScreen(k) {
  if (k) kiseK = k; if (!kiseK || !S.mons[kiseK]) kiseK = lead(); window.scrollTo(0, 0);
  const m = S.mons[kiseK], w = m.wear || (m.wear = {});
  const item = (it, on) => `<button class="card" style="border:${on ? '4px solid #FFB800' : '4px solid transparent'};padding:8px;text-align:center;margin:0" onclick="wear('${it ? it.id : ''}','${it ? it.kind : ''}')">${it ? `${monSvg(kiseK, m.st, { size: 70, wear: it.kind === 'c' ? { c: it.id } : it.kind === 'h' ? { h: it.id } : { a: it.id } })}<div style="font-size:12px;font-weight:800">${it.name}</div>` : '<div style="height:70px;display:flex;align-items:center;justify-content:center;font-weight:800">なし</div>'}</button>`;
  const own = KISE.filter(x => S.kise.includes(x.id));
  $('#app').innerHTML = `<div class="scr paper">${head('きせかえ')}
    <div class="row" style="overflow-x:auto;flex-wrap:nowrap;padding-bottom:6px">${SPECIES.filter(x => S.mons[x]).map(x => `<button class="card" style="margin:0;padding:4px;border:${x === kiseK ? '4px solid #FFB800' : '4px solid transparent'}" onclick="kiseScreen('${x}')">${mDraw(x, 60)}</button>`).join('')}</div>
    <div class="card" style="text-align:center">${monSvg(kiseK, m.st, { size: 220, wear: w, cls: 'bob' })}<b style="display:block;font-size:20px">${esc(dispName(kiseK))}</b></div>
    <div class="card"><b>いろちがい</b><div class="grid3" style="margin-top:8px">${item(null, !w.c)}${S.shiny && S.shiny[kiseK] ? item(SHINY, w.c === 'shiny') : ''}${own.filter(x => x.kind === 'c').map(x => item(x, w.c === x.id)).join('')}</div></div>
    <div class="card"><b>オーラ</b><div class="grid3" style="margin-top:8px">${item(null, !w.a).replace("wear('','')", "wear('','a')")}${own.filter(x => x.kind === 'a').map(x => item(x, w.a === x.id)).join('')}</div></div>
    <div class="card"><b>ぼうし・かざり</b><div class="grid3" style="margin-top:8px">${item(null, !w.h).replace("wear('','')", "wear('','h')")}${own.filter(x => x.kind === 'h').map(x => item(x, w.h === x.id)).join('')}</div><div class="sub" style="margin-top:6px">「おうち」の おみせで カズコインで 買えるよ</div></div>
    <p class="sub">もっている きせかえ ${own.length} / ${KISE.length}。「ちょうせん」で はじめて かつ・夢幻の塔 10かいごと・なかよし MAX で 手に 入る！</p></div>`;
}
function wear(id, kind) { const w = S.mons[kiseK].wear; if (!kind) { w.c = ''; } else w[kind] = id; save(); kiseScreen(); }

// ---- かばん ----
function bagScreen() {
  window.scrollTo(0, 0); const b = badges();
  $('#app').innerHTML = `<div class="scr paper">${head('かばん')}
    <div class="card"><b>💎 かけら</b>（しんかに つかう）${['A', 'B', 'C', 'D'].map(t => `<div style="font-size:19px;margin:6px 0">${gem(t, S.kakera[t])}　${TYPES[t].kakera}（${TYPES[t].dom}）</div>`).join('')}
      <p class="sub">ボスに かつと その 色の かけらを ゲット！ はじめては 2こ、2回目からは 1こ（1つの 単元で 1日1回）。夢幻の塔は 5かいごとに 1こ（とうの ばんにんは 2こ）。</p></div>
    <div class="card"><b>🏅 バッジ ${b.length} / 4</b>　レベルの 上限 <b>${lvCap()}</b><div class="row" style="margin:8px 0">${['A', 'B', 'C', 'D'].map(d => `<div style="text-align:center"><span class="badge${b.includes(d) ? '' : ' off'}" style="background:${TYPES[d].col}">${TYPES[d].name}</span><div style="font-size:12px">${UNITS.filter(u => u.id[0] === d && us(u.id).norm).length}/2</div></div>`).join('')}</div>
      <p class="sub">おなじ 色の 単元で ボスを 2体 たおすと バッジ！ バッジが ふえると レベルの 上限が 上がる（0こ 20／1こ 30／2こ 40／3こ 50／4こ 上限なし）。</p></div>
    <div class="card"><b>📊 ぼうけんの きろく</b><div class="sub">${['A', 'B', 'C', 'D'].map(d => `${TYPES[d].dom}：せいかい ${S.acc[d][0]} / ${S.acc[d][1]}問`).join('<br>')}<br>夢幻の塔 さいこう ${S.tower.best}かい</div></div></div>`;
}

// ---- せってい（データの ひっこし） ----
function settingScreen() {
  window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr paper">${head('せってい')}
    <div class="card"><b>ニックネーム・出席番号</b><div class="nknote">⚠ 自分の 本当の 名前（名字も 下の 名前も）は 入れないでね。れい：ピコ、もち、くろねこ</div><input class="tx" id="nk" maxlength="6" value="${esc(S.nick)}" style="margin:6px 0"><input class="tx" id="no" inputmode="numeric" maxlength="2" value="${S.no || ''}">
      <button class="btn wh" style="margin-top:8px" onclick="if(!KANA.test($('#nk').value.trim()))return toast('ひらがな・カタカナ 6文字まで');S.nick=$('#nk').value.trim();S.no=Math.min(63,+$('#no').value||0);save();toast('かえたよ')">かえる</button></div>
    <div class="card"><b>ひっさつわざ</b><p class="sub">3れんぞく 正解で 出る わざ。カズモン ごとに「🛡️ バリア」か「💥 2ダメージ」を えらべる。</p><button class="btn wh" onclick="partyScreen()">なかまの 画面で えらぶ</button></div>
    <div class="card"><b>こうかおん</b><p class="sub">バトルの 音を ならす／けす</p><button class="btn wh" onclick="S.snd=S.snd===false;save();settingScreen()">${S.snd === false ? '🔇 いまは オフ（タッチで オン）' : '🔊 いまは オン（タッチで オフ）'}</button></div>
    <div class="card"><b>データの ひっこし</b><p class="sub">データは この タブレットの 中だけに ある。べつの タブレットに うつすときは ファイルに して、あたらしい ほうで よみこむ。</p>
      <button class="btn wh" onclick="backup()">ファイルに する</button> <label class="btn wh">よみこむ<input type="file" accept=".json,application/json" style="display:none" onchange="restore(this)"></label></div>
    <div class="card"><b>はじめから</b><p class="sub">ぜんぶ きえます。</p><button class="btn wh" style="color:#C62828" onclick="if(confirm('ほんとうに ぜんぶ けす？'))if(confirm('もどせません。いい？')){localStorage.removeItem(KEY);S=null;pickS=null;titleScreen()}">データを けす</button></div></div>`;
}
function backup() { const b = new Blob([JSON.stringify(S)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `kazumon_${S.no || 0}_${today()}.json`; a.click(); }
function restore(inp) { const f = inp.files[0]; if (!f) return; f.text().then(t => { const d = JSON.parse(t); if (!d || !d.mons || !d.party) throw 0; if (!confirm('いまの データを うわがき する？')) return; S = Object.assign(blank(), d); save(); home(); }).catch(() => toast('よみこめない ファイルでした')); }

// ---- くさむら・ジム・さいごの しれん の 入口 ----
function kusaCard() {
  const n = kusaPool().length;
  return `<button class="kusa" onclick="kusaBattle()"><span class="kgr">🌿🌿🌿</span><span><b>くさむらに 入る</b><small>${n ? `おわった ${n}単元から ランダムに 出る。ひさしぶりの 単元ほど 出やすい！ たまに ✨キラキラが…` : 'どこかの 単元で「やさしい」に かつと 入れる'}</small></span></button>`;
}
function gymCard(d) {
  const units = UNITS.filter(u => u.id[0] === d), n = units.filter(u => us(u.id).norm > 0).length, t = TYPES[d], won = S.gym[d];
  return `<button class="gymc${gymOpen(d) ? '' : ' lock'}" style="--gc:${t.col};--gd:${t.dark}" onclick="gymBattle('${d}')">
    <span class="gb">${won ? '🏅' : gymOpen(d) ? '🏛️' : '🔒'}</span><span style="flex:1"><b>${t.dom}の ジム</b><small>${won ? `${t.name}バッジ ゲットずみ！ なんども いどめる` : gymOpen(d) ? `ジムリーダー ${GYM[d]}と 3体 つづけて しょうぶ！ かつと バッジ` : `この 領域の ボスを 2体 たおすと ひらく（いま ${n}体）`}</small></span></button>`;
}
function postCard() {   // でんどういりの あとの もくひょう
  if (!S.hof) return '';
  const z = SPECIES.reduce((a, k) => a + (S.mons[k] ? (isSolo(k) ? 1 : stTop(k) + 1) : 0), 0), sh = Object.keys(S.shiny || {}).length, sei = UNITS.filter(u => us(u.id).chal).length;
  const bar = (t, n, N) => `<div class="pgrow"><span>${t}</span><b>${n} / ${N}</b><i><em style="width:${Math.min(100, n / N * 100)}%"></em></i></div>`;
  return `<div class="card pgc"><b>${art('crown', 22)} でんどういりの あとの ぼうけん</b>${bar('ずかんの すがた', z, ZMAX)}${bar('色違い', sh, SPECIES.length)}${bar('せいは した 単元', sei, UNITS.length)}</div>`;
}
function finalCard() {
  const b = badges().length;
  if (S.hof) return `<button class="finc done" onclick="finalBattle()">${art('crown', 34)} でんどういり！<small>さいごの しれんに また いどむ</small></button>`;
  return `<button class="finc${b < 4 ? ' lock' : ''}" onclick="finalBattle()">${art(b < 4 ? 'lock' : 'crown', 34)} さいごの しれん<small>${b < 4 ? `バッジ 4つで ひらく（いま ${b}つ）` : '4体 つづけて ぜんぶの 領域の 問題！ かてば でんどういり'}</small></button>`;
}
// ---- たまご（1日 1こ。正解 10回で うまれる）----
const EGG_N = 10;
function eggDaily() { if (!S.egg || (S.egg.done && S.egg.day !== today())) { S.egg = { day: today(), n: 0 }; save(); } }
function eggCard() {
  const e = S.egg; if (!e) return '';
  if (e.done) return `<div class="eggc done"><span class="egg sm">${art('egg', 36)}</span><span><b>きょうの たまごは かえった！</b><small>あしたも 1こ もらえるよ</small></span></div>`;
  const ok = e.n >= EGG_N;
  return `<button class="eggc${ok ? ' ready' : ''}" onclick="${ok ? 'eggHatch()' : "toast('どこかで 正解すると たまごが そだつよ！')"}"><span class="egg${ok ? ' shake' : ''}">${art('egg', 48)}</span><span style="flex:1"><b>${ok ? 'たまごが うごいている！ タッチ！' : 'きょうの たまご'}</b>
    <span class="egbar"><i style="width:${Math.min(1, e.n / EGG_N) * 100}%"></i></span><small>正解 ${Math.min(e.n, EGG_N)} / ${EGG_N}　${ok ? '' : 'どこで 正解しても そだつ'}</small></span></button>`;
}
function eggHatch() {
  const e = S.egg; if (!e || e.done || e.n < EGG_N) return;
  const own = SPECIES.filter(k => S.mons[k]), noShiny = own.filter(k => !S.shiny[k]), rare = EGG_ONLY.filter(k => !S.mons[k]);
  const isNew = !e.iro && rare.length > 0 && Math.random() < .2, iro = !isNew && noShiny.length > 0 && (e.iro || Math.random() < .1 * iroRate()), key = isNew ? PK(rare) : iro ? PK(noShiny) : PK(own), shiny = iro, kd = PK(['A', 'B', 'C', 'D']);
  e.done = 1; if (isNew) { addMon(key); } else if (shiny) { S.shiny[key] = 1; const m = S.mons[key]; m.wear = Object.assign({}, m.wear, { c: 'shiny' }); } else S.kakera[kd]++;
  giveExp(key, 30); addNk(S.mons[key]); save(); window.scrollTo(0, 0); sfx('sp');
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><div style="height:30px"></div>
    <div class="hatch"><span class="egg big shake">${art('egg', 170)}</span></div>
    <div class="hatched" style="display:none"><div class="flash" style="display:inline-block">${monSvg(key, S.mons[key].st, { size: 240, cls: 'bob', wear: shiny ? { c: 'shiny' } : S.mons[key].wear })}</div>
      <p style="font-size:26px;font-weight:900;margin:6px 0">${isNew ? `<span style="color:#FFD84D">めずらしい！ ${monName(key, 0)}</span>が うまれた！` : shiny ? `<span style="color:#FFD84D">✨色違いの ${monName(key, S.mons[key].st)}</span>が うまれた！` : `${monName(key, S.mons[key].st)}の あかちゃんが うまれた！`}</p>
      <div class="dark" style="text-align:left">${isNew ? `${typeTag('N')} たまごからしか うまれない カズモン！ ずかんに とうろく された。${S.party.includes(key) ? 'チームに 入ったよ！' : '「なかま」で チームに 入れられるよ。'}` : shiny ? `めったに 会えない 色違いの カズモン！ ずかんの 色違いに とうろく された。<b>きせかえ</b>で もとの 色にも もどせるよ。` : `${gem(kd)} ${TYPES[kd].kakera}を 1こ もらった！`}<br>${esc(dispName(key))}に けいけんち +30・なかよし +1</div>
      ${nextBtn('home()', 'ホームへ ▶')}</div></div>`;
  setTimeout(() => { const h = $('.hatch'), d = $('.hatched'); if (h && d) { h.style.display = 'none'; d.style.display = ''; sfx('win'); } }, 1600);
}

// ---- つぎの もくひょう（ホームの まんなか）----
function nextGoal() {
  for (const d of ['A', 'B', 'C', 'D']) {
    const us_ = UNITS.filter(u => u.id[0] === d);
    const e = us_.find(u => !us(u.id).easy && us(u.id).seen) || null;
    if (e) return { d, kind: 'easy', u: e, f: `unitBattle('${e.id}','easy')`, t: `${e.name}`, sub: 'やせいの カズモンを つかまえよう！', key: UNIT_MON[e.id], st: 0, tag: 'やせい' };
    const b = us_.find(u => us(u.id).easy && !us(u.id).norm);
    if (b) return { d, kind: 'norm', u: b, f: `unitBattle('${b.id}','norm')`, t: `${b.name}`, sub: 'ボスが まっている！ かけらを ゲット', key: UNIT_MON[b.id], st: 1, tag: 'ボス' };
    if (gymOpen(d) && !S.gym[d]) return { d, kind: 'gym', f: `gymBattle('${d}')`, t: `${TYPES[d].dom.split('・')[0]}の ジム`, sub: `ジムリーダー ${GYM[d]}に かって バッジを！`, key: UNIT_MON[us_[0].id], st: 2, tag: 'ジム' };
  }
  if (badges().length >= 4 && !S.hof) return { d: 'D', kind: 'final', f: 'finalBattle()', t: 'さいごの しれん', sub: 'かてば でんどういり！', key: lead(), st: 2, tag: '👑' };
  const n = UNITS.find(u => !us(u.id).easy);
  if (n) { if (!us(n.id).seen) return { d: n.id[0], kind: 'new', u: n, f: `unitScreen('${n.id}')`, t: n.name, sub: 'あたらしい 単元を たんけん しよう！', key: UNIT_MON[n.id], st: 0, sh: !S.mons[UNIT_MON[n.id]], tag: 'NEW' }; }
  const cu = UNITS.find(u => us(u.id).norm && !us(u.id).chal);
  if (cu) return { d: cu.id[0], kind: 'chal', u: cu, f: `unitBattle('${cu.id}','chal')`, t: cu.name, sub: 'ちょうせんしゃに かって 単元を せいは！', key: UNIT_MON[cu.id], st: 2, tag: '👑' };
  return { d: 'B', kind: 'kusa', f: 'kusaBattle()', t: 'くさむら', sub: 'ふくしゅうで もっと 強く！', key: lead(), st: S.mons[lead()].st, tag: '🌿' };
}
function goalCard(g) {
  const t = TYPES[g.d];
  return `<button class="goal" style="--gc:${t.col};--gd:${t.dark}" onclick="${g.f}">
    <span class="gl">つぎの もくひょう</span><span class="gtag">${g.tag}</span>
    <span class="gm">${!g.sh && seenForm(g.key, g.st) ? monSvg(g.key, g.st, { size: 92 }) : '<i class="sq big">？</i>'}</span>
    <span class="gt"><b>${g.t}</b><small>${g.sub}</small></span><span class="gp">▶</span></button>`;
}

// ---- たたかう リーダーを えらぶ（相性が わかるように）----
function leadPick(id) {
  const et = id[0], good = strongVs(et), own = SPECIES.filter(k => S.mons[k]);
  own.sort((a, b) => (MON[b].type === good) - (MON[a].type === good) || S.mons[b].lv - S.mons[a].lv);
  return `<div class="lpick"><div class="lph">${typeChart(et)}<div><b>${typeBadge(good, 26)} が ゆうり！</b><small>${TYPES[et].name}タイプの あいてには ${TYPES[good].name}タイプで いどもう</small></div></div>
    <div class="lprow">${own.map(k => { const m = S.mons[k], on = lead() === k, ad = MON[k].type === good;
      return `<button class="lpm${on ? ' on' : ''}${ad ? ' ad' : ''}" onclick="pickLead('${k}','${id}')">${ad ? '<i class="lpad">ゆうり!</i>' : ''}${mDraw(k, 54)}<b>${esc(dispName(k))}</b><small>${typeBadge(MON[k].type, 18)} Lv${m.lv}</small>${on ? '<i class="lpon">リーダー</i>' : ''}</button>`; }).join('')}</div></div>`;
}
function pickLead(k, id) {
  if (lead() === k) return toast(`${esc(dispName(k))}は もう リーダーだよ`);
  const i = S.party.indexOf(k); if (i >= 0) S.party.splice(i, 1); S.party.unshift(k); if (S.party.length > 3) S.party.length = 3;
  save(); const y = window.scrollY; unitScreen(id); window.scrollTo(0, y); toast(`${esc(dispName(k))}が リーダーに なった！`);
}
// ---- たまご限定・塔の カズモン（ずかんの 文と 会える 場所）----
const WHERE = { zero: 'たまごから だけ うまれる（ときどき）', ikori: 'たまごから だけ うまれる（ときどき）', kakko: 'たまごから だけ うまれる（ときどき）',
  tsuru: '夢幻の塔 25かいの とうの ばんにんを たおす', pai: '夢幻の塔 50かいの とうの ばんにんを たおす', naga: '夢幻の塔 75かいの とうの ばんにんを たおす', mugen: '夢幻の塔 100かいの とうの ばんにんを たおす' };
Object.assign(ZTXT, {
  zero: ['頭の 上に 光の わっかを うかべた ふわふわの ひよこ。どこから 来たのか だれも 知らない。', 'わっかが 強く 光り、かざり羽が のびた。はばたくと あたりが ぽかぽか あたたかい。', '光の 輪を せおう 不死鳥。たおれても わっかから なんども よみがえると いう。'],
  ikori: ['月の 夜に だけ すがたを 見せる ねこ。しっぽの 三日月で 足もとを てらす。', '星空の マントを はおった 魔法ねこ。マントの 星は ほんものの 夜空と つながって いる。', '三日月の 盾と 光の 剣を もつ 騎士。なかまを まもる ためなら 一歩も ひかない。'],
  kakko: ['クリスタルの 貝がらを せおう ヤドカリ。はさみを ひらくと かっこの 形に なる。', 'クリスタルが ふえて、光を あびると にじ色に かがやく。', '水晶の はさみと 王冠を もつ 王。せなかの 結晶は 何百年も かけて そだつ。'],
  tsuru: ['つるの 子が かめの こうらに のって 旅を する。2人で いつも いっしょ。', 'こうらの 上に やしろが できた。つるも 大きく なって 首を のばす。', '雲の 上を 歩く 守り神。つるが つばさを ひろげると えんぎの いい 風が ふく。'],
  pai: ['ひすい色の 子りゅう。光る 玉を だいじに だいて ねむる。', 'つばさが はえて 空を とぶ 練習中。ひたいの 玉が 力の みなもと。', '空を およぐ 東洋の 龍。玉を まわすと 天気が かわると いう。'],
  naga: ['水の せいれい。体の 中を あわが のぼって いく。すきとおった ひれで なみに のる。', 'ひれが のびて、川の 流れに さからって も すいすい 進める。', 'なみから 立ちあがる 大海竜。ひたいの 宝石が 海の 流れを あやつる。'],
  mugen: ['', '', '夢幻の塔の ぬし。∞の 光の 輪と 星空の マントを もつ 宇宙の 王。'] });
