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
    <p style="margin-top:30px;color:#1E3A6A;font-weight:700;font-size:15px">6年間の 算数の 力が「カズモン」に なって 25の 単元に すんでいる。</p></div>`;
}
let pickS = null;
function setup() {
  S = load() || blank();
  $('#app').innerHTML = `<div class="scr night"><h1 class="t" style="text-align:center;margin:10px 0 16px">さいしょの パートナーを えらぼう</h1>
    <div class="grid3">${STARTERS.map(k => `<button class="card" style="border:${pickS === k ? '5px solid #FFB800' : '5px solid transparent'};text-align:center;padding:8px" onclick="pickS='${k}';setup()">${monSvg(k, 0, { size: 'min(120px, 22vw)' })}<b style="display:block;font-size:20px">${monName(k, 0)}</b>${typeTag(MON[k].type)}<div class="sub" style="font-size:12px">${MON[k].group}</div></button>`).join('')}</div>
    ${pickS ? `<div class="dark"><div style="display:flex;gap:14px;align-items:center">${monSvg(pickS, 2, { size: 110, sh: true })}<div class="sub">しんかすると…？<br>そだてて たしかめよう！</div></div></div>` : ''}
    <div class="dark"><b>パートナーの ニックネーム</b>（ひらがな・カタカナ 6文字まで）<input class="tx" id="nk" maxlength="6" value="${esc(S.nick)}" placeholder="れい：ピコ">
      <p class="sub" style="margin:4px 0">※ じぶんの 本当の 名前は 入れないでね。たいせんコードに のるよ。</p>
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
  window.scrollTo(0, 0); BT = null;
  const k = lead(), m = S.mons[k], ev = evoCheck(k), cap = lvCap();
  const line = m.nk >= 10 ? 'いつも いっしょで うれしいな！' : ev && ev.ok ? 'なんだか 体が むずむず する…！' : m.lv >= cap ? 'もっと 強く なりたい！ バッジが ほしいな' : ['きょうは どこへ いく？', 'もんだい、いっしょに とこう！', 'ふつうの ボスに いどもう！'][new Date().getDate() % 3];
  $('#app').innerHTML = `<div class="scr night">
    <div class="row" style="justify-content:space-between"><div class="row"><button class="btn nv" onclick="partyScreen()">なかま</button><button class="btn nv" onclick="zukanScreen()">ずかん</button><button class="btn nv" onclick="kiseScreen()">きせかえ</button></div><button class="btn nv" onclick="settingScreen()">せってい</button></div>
    <div style="text-align:center;margin-top:16px"><div style="display:inline-block;background:#101845;border:4px solid #36E0FF;border-radius:20px;padding:10px 18px;font-size:20px;font-weight:800;box-shadow:0 0 16px #36E0FF">${line}</div></div>
    <div style="text-align:center;position:relative" onclick="pet()">${mDraw(k, 250, { cls: 'bob' })}<div style="width:300px;height:40px;margin:-24px auto 0;border-radius:50%;border:5px solid #36E0FF;box-shadow:0 0 24px #36E0FF;opacity:.8"></div></div>
    <div class="dark"><div class="row" style="justify-content:space-between"><span style="font-size:30px;font-weight:900">${esc(leadName())} <small style="font-size:15px;color:#9FB2F0">${monName(k, m.st)}</small></span><span style="font-size:26px;font-weight:900;color:#FFD84D">Lv ${m.lv}</span></div>
      <div class="row" style="gap:3px;margin:6px 0;font-size:15px;color:#C9D4FF">なかよし ${Array.from({ length: 10 }, (_, i) => heart(i < (m.nk || 0))).join('')}${S.pet !== today() ? '<span style="margin-left:6px">（タッチで なでる）</span>' : ''}</div>
      <div class="xp"><i style="width:${m.lv >= cap ? 100 : m.exp / needExp(m.lv) * 100}%"></i></div>
      <div class="sub" style="margin-top:4px">${m.st < 2 ? (ev && ev.ok ? '<b style="color:#FFD84D">しんか できる！「なかま」へ</b>' : `つぎの しんか：レベル ${m.st === 0 ? EVO.lv2 : EVO.lv3}＋かけら`) : 'さいごの すがた'}　／　レベル上限 ${cap}</div></div>
    <button class="btn y" style="width:100%;height:96px;font-size:32px" onclick="mapScreen()">ぼうけん マップ<small>25の 単元の すごろく</small></button>
    <div class="grid3" style="margin-top:14px"><button class="btn nv" style="height:70px" onclick="towerTop()">むげんタワー</button><button class="btn nv" style="height:70px;border-color:#FF5FA2" onclick="vsTop()">たいせん</button><button class="btn nv" style="height:70px" onclick="bagScreen()">かばん</button></div>
    <div class="dark" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px" onclick="bagScreen()">
      <span>${['A', 'B', 'C', 'D'].map(t => gem(t, S.kakera[t])).join('　')}</span><span>${['A', 'B', 'C', 'D'].map(d => `<span class="badge${badges().includes(d) ? '' : ' off'}" style="background:${TYPES[d].col};width:34px;height:34px;font-size:11px;border-width:3px">${TYPES[d].name.slice(0, 2)}</span>`).join(' ')}</span></div></div>`;
}
function pet() {
  if (S.pet === today()) return toast(`${esc(leadName())}は うれしそう！`);
  const m = S.mons[lead()]; addNk(m); S.pet = today(); save(); toast('なでなで… なかよしが 1 アップ！'); home();
}

// ---- マップ ----
let mapDom = 'A';
function mapScreen(d) {
  if (d) mapDom = d; window.scrollTo(0, 0);
  const t = TYPES[mapDom];
  $('#app').innerHTML = `<div class="scr" style="background:${t.bg}">${head('ぼうけん マップ')}
    <div class="row" style="margin-bottom:12px">${['A', 'B', 'C', 'D'].map(x => `<button class="btn" style="background:${x === mapDom ? TYPES[x].col : '#fff'};color:${x === mapDom ? '#fff' : TYPES[x].dark};box-shadow:0 5px 0 ${TYPES[x].dark};font-size:17px;padding:8px 12px" onclick="mapScreen('${x}')">${TYPES[x].dom}</button>`).join('')}</div>
    ${UNITS.filter(u => u.id[0] === mapDom).map(u => {
      const s = us(u.id), key = UNIT_MON[u.id], got = !!S.mons[key], pos = sgPos(u.id);
      return `<button class="card" style="width:100%;text-align:left;border:none;display:flex;gap:12px;align-items:center" onclick="unitScreen('${u.id}')">
        ${monSvg(key, 0, { size: 70, sh: !got })}<div style="flex:1"><b style="font-size:20px">${u.name}</b><div class="sub" style="font-size:13px">${u.grade}　すむ カズモン：${got ? monName(key, 0) : '？？？'}</div>
        <div style="height:12px;border-radius:8px;background:#E6EAF3;margin-top:6px;overflow:hidden"><i style="display:block;height:100%;width:${pos / 6 * 100}%;background:${t.col}"></i></div></div>
        <div style="text-align:center;font-size:12px;font-weight:800;min-width:64px">${s.easy ? '★' : '☆'}${s.norm ? '★' : '☆'}${s.chal ? '★' : '☆'}<br>${pos}/6</div></button>`; }).join('')}</div>`;
}
// すごろくの いち：0 スタート 1 かいせつ 2 やさしい 3 ゲット 4 ボス 5 ちょうせん 6 ゴール
function sgPos(id) { const s = us(id); return s.chal ? 6 : s.norm ? 5 : s.easy ? 4 : s.seen ? 2 : 0; }
function unitScreen(id) {
  window.scrollTo(0, 0); BT = null;
  const u = U(id), s = us(id), key = UNIT_MON[id], got = !!S.mons[key], pos = sgPos(id), t = TYPES[id[0]];
  const sqs = [['スタート', '', null, ''], ['かいせつ', 'これだけは・れい・まちがいやすい ところ', `kaisetsu('${id}')`, ''], ['やさしい', '🎯6 ❤9　やせいの カズモンを つかまえろ！ 💡ヒントあり', `unitBattle('${id}','easy')`, s.easy ? `クリア ${s.easy}回` : ''],
    ['ゲット！', got ? `${monName(key, 0)} を ゲットずみ` : 'やさしいを クリアすると…？', null, ''], ['ボス', '🎯8 ❤10　ボスを たおして かけら・バッジを ゲット！ さいごに ほんきの 1問', `unitBattle('${id}','norm')`, s.norm ? `クリア ${s.norm}回${s.normDay === today() ? '（きょうの かけらは もらった）' : ''}` : ''],
    ['ちょうせん', '🎯10 ❤10　7分・ミス0で こうげき+5と きせかえ！', `unitBattle('${id}','chal')`, s.chal ? `クリア ${s.chal}回` : ''], ['ゴール', 'この 単元を ぜんぶ クリア！', null, '']];
  const open = i => i === 1 || i === 2 || (i === 4 && s.easy > 0) || (i === 5 && s.norm > 0);
  $('#app').innerHTML = `<div class="scr" style="background:${t.bg}">${head(u.name, `mapScreen('${id[0]}')`)}
    <div class="card" style="display:flex;gap:12px;align-items:center">${monSvg(key, got ? Math.max(0, S.mons[key].st) : 0, { size: 90, sh: !got, wear: got && S.mons[key].wear })}<div>${typeTag(id[0])} <b>${t.dom}</b><div class="sub">${u.grade}の ないよう。すむ カズモン：<b>${got ? MON[key].name.join(' → ') : '？？？'}</b></div></div></div>
    <div class="sg">${sqs.map(([n, d, f, done], i) => `<button class="sq${i < pos ? ' done' : ''}${f && !open(i) ? ' lock' : ''}" ${f && open(i) ? `onclick="${f}"` : f ? `onclick="toast('${i === 4 ? 'さきに やさしいを クリアしよう' : 'さきに ボスに かとう'}')"` : ''}>
      <span class="no" style="background:${i < pos ? t.col : i === pos ? '#FFB800' : '#B8C0D2'}">${i}</span><span>${n}<small>${d}${done ? '　✔ ' + done : ''}</small></span>${i === pos ? `<span class="me">${mDraw(lead(), 56)}</span>` : ''}</button>`).join('')}</div>
    <p class="sub">${QZNOTE.replace('分数は 3/4、帯分数は 1と3/4 の ように 入れる。', '分数は「分数」ボタンで 上に 分子・下に 分母。')}</p></div>`;
}
function kaisetsu(id) {
  const u = U(id), s = us(id); if (!s.seen) { s.seen = 1; save(); }
  window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr paper">${head('かいせつ', `unitScreen('${id}')`)}
    <div class="card kaisetsu"><h2 style="margin:0 0 6px">${u.name}　<span class="sub">${u.grade}</span></h2><b style="color:${TYPES[id[0]].col}">これだけは</b>${u.kore.map(k => `<p>${fr(k)}</p>`).join('')}</div>
    <div class="card kaisetsu"><b style="color:${TYPES[id[0]].col}">れい</b><p style="font-weight:800">${fr(u.rei[0])}</p><ol>${u.rei[1].map(x => `<li>${fr(x)}</li>`).join('')}</ol><p>答え　<b style="font-size:24px">${fr(u.rei[2])}</b></p></div>
    <div class="card kaisetsu"><b style="color:#F0643C">まちがいやすい ところ</b><p>✖ ${fr(u.machi[0])}</p><p>○ ${fr(u.machi[1])}</p></div>
    ${nextBtn(`unitBattle('${id}','easy')`, 'やさしいに ちょうせん！')}<button class="link" onclick="unitScreen('${id}')">すごろくに もどる</button></div>`;
}

// ---- ずかん ----
function zukanScreen() {
  window.scrollTo(0, 0);
  const n = SPECIES.reduce((a, k) => a + (S.mons[k] ? S.mons[k].st + 1 : 0), 0);
  $('#app').innerHTML = `<div class="scr paper">${head(`ずかん　${n} / 36`)}
    ${SPECIES.map((k, i) => { const m = S.mons[k];
      return `<div class="card" style="padding:10px 12px"><div class="row" style="justify-content:space-between"><b>No.${String(i + 1).padStart(2, '0')} ${m ? monName(k, 0) : '？？？'}</b><span>${typeTag(MON[k].type)} <span class="sub" style="font-size:12px">${MON[k].group}</span></span></div>
      <div class="zk" style="margin-top:6px">${[0, 1, 2].map(st => { const seen = m && m.st >= st; return `<div class="c" style="box-shadow:none;background:${seen ? '#F4F7FD' : '#EEF0F5'}">${monSvg(k, st, { size: 96, sh: !seen })}<div>${seen ? monName(k, st) : '？？？'}</div></div>`; }).join('')}</div>
      <div class="sub" style="font-size:12px">すむ 単元：${HOME[k].map(id => U(id).name).join('・')}</div></div>`; }).join('')}</div>`;
}

// ---- なかま（チーム・しんか） ----
function partyScreen() {
  window.scrollTo(0, 0);
  const keys = SPECIES.filter(k => S.mons[k]);
  $('#app').innerHTML = `<div class="scr paper">${head('なかま')}
    <div class="card"><b>チーム（3体まで。1ばんめが リーダー）</b><div class="row" style="margin-top:8px">${S.party.map((k, i) => `<div style="text-align:center">${mDraw(k, 80)}<div style="font-size:13px;font-weight:800">${i === 0 ? '👑 ' : ''}${monName(k, S.mons[k].st)}</div></div>`).join('')}</div>
      <p class="sub" style="margin:4px 0">リーダーが 単元の バトルに 出て、けいけんちを もらう。タワーと たいせんは 3体で たたかう。</p></div>
    ${keys.map(k => { const m = S.mons[k], ev = evoCheck(k), inP = S.party.indexOf(k);
      return `<div class="card"><div style="display:flex;gap:12px;align-items:center">${mDraw(k, 100)}<div style="flex:1"><b style="font-size:20px">${monName(k, m.st)}</b> ${typeTag(MON[k].type)}<div class="sub">Lv ${m.lv}（上限 ${lvCap()}）　こうげき ${statAtk(m)}${m.atk ? `（+${m.atk}）` : ''}　HP ${statHp(m)}　なかよし ${m.nk || 0}/10</div>
        <div class="row" style="margin-top:6px">${inP === 0 ? '<span class="tag" style="background:#FFB800">リーダー</span>' : `<button class="btn wh" style="font-size:15px;padding:6px 12px" onclick="setLead('${k}')">リーダーにする</button>`}
        ${inP > 0 ? `<button class="btn wh" style="font-size:15px;padding:6px 12px" onclick="togP('${k}')">チームから はずす</button>` : inP < 0 ? `<button class="btn wh" style="font-size:15px;padding:6px 12px" onclick="togP('${k}')">チームに 入れる</button>` : ''}</div></div></div>
        <div class="wz"><b>ひっさつわざ「${WAZA[k]}」</b><div class="row">${Object.entries(WTYPE).map(([w, t]) => `<button class="${(m.waza || 'guard') === w ? 'on' : ''}" onclick="setWaza('${k}','${w}')">${t[0]} ${t[1]}<small>${t[2]}</small></button>`).join('')}</div></div>
        ${ev ? `<div style="margin-top:8px;background:#F4F7FD;border-radius:14px;padding:8px 12px"><b>${MON[k].name[ev.to]} への しんか</b>${ev.items.map(([t, ok]) => `<div style="font-size:15px">${ok ? '✅' : '⬜'} ${t}</div>`).join('')}
          ${ev.ok ? `<button class="btn pk" style="width:100%;margin-top:6px" onclick="evolve('${k}')">しんか させる！（${ev.use.map(t => TYPES[t].kakera).join('・')}を つかう）</button>` : ''}</div>` : '<div class="sub">さいごの すがた！</div>'}</div>`; }).join('')}
    <p class="sub">まだ いない カズモンは、マップの 単元で「やさしい」を クリアすると ゲット できる。</p></div>`;
}
function setWaza(k, w) { S.mons[k].waza = w; save(); const y = window.scrollY; partyScreen(); window.scrollTo(0, y); toast(`${WTYPE[w][0]} ${WTYPE[w][1]} に した！`); }
function setLead(k) { S.party = [k, ...S.party.filter(x => x !== k)].slice(0, 3); save(); partyScreen(); }
function togP(k) { const i = S.party.indexOf(k); if (i > 0) S.party.splice(i, 1); else if (i < 0) { if (S.party.length >= 3) return toast('チームは 3体まで。だれかを はずしてね'); S.party.push(k); } save(); partyScreen(); }
function evolve(k) {
  const ev = evoCheck(k); if (!ev || !ev.ok) return;
  ev.use.forEach(t => S.kakera[t]--); const m = S.mons[k], from = m.st; m.st = ev.to; save();
  window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><p style="font-size:24px;font-weight:900;margin-top:30px">おや…？ ${monName(k, from)}の ようすが…！</p>
    <div id="ev" class="flash" style="display:inline-block">${monSvg(k, from, { size: 260, wear: m.wear })}</div><div id="evt"></div></div>`;
  setTimeout(() => { $('#ev').innerHTML = monSvg(k, m.st, { size: 280, wear: m.wear, cls: 'bob' });
    $('#evt').innerHTML = `<div class="ttl" style="font-size:40px;margin-top:10px"><span style="color:#FFD84D">${monName(k, m.st)}</span></div><p style="font-size:22px;font-weight:800">に しんかした！</p>${nextBtn('partyScreen()', 'やったね！')}`; }, 1700);
}

// ---- きせかえ ----
let kiseK = null;
function kiseScreen(k) {
  if (k) kiseK = k; if (!kiseK || !S.mons[kiseK]) kiseK = lead(); window.scrollTo(0, 0);
  const m = S.mons[kiseK], w = m.wear || (m.wear = {});
  const item = (it, on) => `<button class="card" style="border:${on ? '4px solid #FFB800' : '4px solid transparent'};padding:8px;text-align:center;margin:0" onclick="wear('${it ? it.id : ''}','${it ? it.kind : ''}')">${it ? `${monSvg(kiseK, m.st, { size: 70, wear: it.kind === 'c' ? { c: it.id } : { a: it.id } })}<div style="font-size:12px;font-weight:800">${it.name}</div>` : '<div style="height:70px;display:flex;align-items:center;justify-content:center;font-weight:800">なし</div>'}</button>`;
  const own = KISE.filter(x => S.kise.includes(x.id));
  $('#app').innerHTML = `<div class="scr paper">${head('きせかえ')}
    <div class="row" style="overflow-x:auto;flex-wrap:nowrap;padding-bottom:6px">${SPECIES.filter(x => S.mons[x]).map(x => `<button class="card" style="margin:0;padding:4px;border:${x === kiseK ? '4px solid #FFB800' : '4px solid transparent'}" onclick="kiseScreen('${x}')">${mDraw(x, 60)}</button>`).join('')}</div>
    <div class="card" style="text-align:center">${monSvg(kiseK, m.st, { size: 220, wear: w, cls: 'bob' })}<b style="display:block;font-size:20px">${monName(kiseK, m.st)}</b></div>
    <div class="card"><b>いろちがい</b><div class="grid3" style="margin-top:8px">${item(null, !w.c)}${own.filter(x => x.kind === 'c').map(x => item(x, w.c === x.id)).join('')}</div></div>
    <div class="card"><b>オーラ</b><div class="grid3" style="margin-top:8px">${item(null, !w.a).replace("wear('','')", "wear('','a')")}${own.filter(x => x.kind === 'a').map(x => item(x, w.a === x.id)).join('')}</div></div>
    <p class="sub">もっている きせかえ ${own.length} / ${KISE.length}。「ちょうせん」の はじめての クリア・むげんタワー 10かいごと・なかよし MAX で ふえるよ。</p></div>`;
}
function wear(id, kind) { const w = S.mons[kiseK].wear; if (!kind) { w.c = ''; } else w[kind] = id; save(); kiseScreen(); }

// ---- かばん ----
function bagScreen() {
  window.scrollTo(0, 0); const b = badges();
  $('#app').innerHTML = `<div class="scr paper">${head('かばん')}
    <div class="card"><b>かけら</b>（しんかで つかうと へる）${['A', 'B', 'C', 'D'].map(t => `<div style="font-size:19px;margin:6px 0">${gem(t, S.kakera[t])}　${TYPES[t].kakera}（${TYPES[t].dom}）</div>`).join('')}
      <p class="sub">ボス（ふつう）に かつと その領域の 色：はじめて 2こ、2回目から 1こ（1つの 単元で 1日1回）。むげんタワーは 5かいごとに 1こ。</p></div>
    <div class="card"><b>バッジ ${b.length} / 4</b>　レベルの 上限 <b>${lvCap()}</b><div class="row" style="margin:8px 0">${['A', 'B', 'C', 'D'].map(d => `<div style="text-align:center"><span class="badge${b.includes(d) ? '' : ' off'}" style="background:${TYPES[d].col}">${TYPES[d].name}</span><div style="font-size:12px">${UNITS.filter(u => u.id[0] === d && us(u.id).norm).length}/2</div></div>`).join('')}</div>
      <p class="sub">その領域で 2つの 単元の ボス（ふつう）に かつと バッジ。バッジ 0こ→上限20、1こ→30、2こ→40、3こ→50、4こ→上限なし。</p></div>
    <div class="card"><b>きろく</b><div class="sub">${['A', 'B', 'C', 'D'].map(d => `${TYPES[d].dom}：せいかい ${S.acc[d][0]} / ${S.acc[d][1]}問`).join('<br>')}<br>むげんタワー さいこう ${S.tower.best}かい</div></div></div>`;
}

// ---- せってい（データの ひっこし） ----
function settingScreen() {
  window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr paper">${head('せってい')}
    <div class="card"><b>ニックネーム・出席番号</b><input class="tx" id="nk" maxlength="6" value="${esc(S.nick)}" style="margin:6px 0"><input class="tx" id="no" inputmode="numeric" maxlength="2" value="${S.no || ''}">
      <button class="btn wh" style="margin-top:8px" onclick="if(!KANA.test($('#nk').value.trim()))return toast('ひらがな・カタカナ 6文字まで');S.nick=$('#nk').value.trim();S.no=Math.min(63,+$('#no').value||0);save();toast('かえたよ')">かえる</button></div>
    <div class="card"><b>ひっさつわざ</b><p class="sub">3れんぞく 正解で 出る わざ。カズモン ごとに「🛡️ バリア」か「💥 2ダメージ」を えらべる。</p><button class="btn wh" onclick="partyScreen()">なかまの 画面で えらぶ</button></div>
    <div class="card"><b>こうかおん</b><p class="sub">バトルの 音を ならす／けす</p><button class="btn wh" onclick="S.snd=S.snd===false;save();settingScreen()">${S.snd === false ? '🔇 いまは オフ（タッチで オン）' : '🔊 いまは オン（タッチで オフ）'}</button></div>
    <div class="card"><b>データの ひっこし</b><p class="sub">データは この タブレットの 中だけに ある。べつの タブレットに うつすときは ファイルに して、あたらしい ほうで よみこむ。</p>
      <button class="btn wh" onclick="backup()">ファイルに する</button> <label class="btn wh">よみこむ<input type="file" accept=".json,application/json" style="display:none" onchange="restore(this)"></label></div>
    <div class="card"><b>はじめから</b><p class="sub">ぜんぶ きえます。</p><button class="btn wh" style="color:#C62828" onclick="if(confirm('ほんとうに ぜんぶ けす？'))if(confirm('もどせません。いい？')){localStorage.removeItem(KEY);S=null;pickS=null;titleScreen()}">データを けす</button></div></div>`;
}
function backup() { const b = new Blob([JSON.stringify(S)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `kazumon_${S.no || 0}_${today()}.json`; a.click(); }
function restore(inp) { const f = inp.files[0]; if (!f) return; f.text().then(t => { const d = JSON.parse(t); if (!d || !d.mons || !d.party) throw 0; if (!confirm('いまの データを うわがき する？')) return; S = Object.assign(blank(), d); save(); home(); }).catch(() => toast('よみこめない ファイルでした')); }
