// ===== カズモン 第33版：やさしさ（見やすさ・がんばりカード・休けい・夜は ねる）=====
//  いちばん さいごに 読む（ほかの 画面の 関数を 包む）。

// ---------- 見やすさ ----------
const optS = () => { S.opt = Object.assign({ fs: 0, calm: false, cb: false }, S.opt || {}); return S.opt; };
const FS_ZOOM = [1, 1.12, 1.25], FS_NM = ['ふつう', '大きい', 'とても 大きい'];
function optApply() {
  if (!S) return; const o = optS(), b = document.body, app = $('#app');
  b.classList.toggle('kzcalm', !!o.calm); b.classList.toggle('kzcb', !!o.cb);
  const z = Math.min(FS_ZOOM[o.fs], Math.max(1, window.innerWidth / 360));   // せまい 画面では はみ出さない ところまで
  if (app) app.style.zoom = z <= 1 ? '' : z.toFixed(2);
}
window.addEventListener('resize', () => optApply());
function optSet(k, v) { const o = optS(); o[k] = v; save(); optApply(); settingScreen(); }
{ const _load = load; load = function () { const r = _load.apply(this, arguments); optApply(); return r; }; }
{ const _ss = settingScreen; settingScreen = function () {
  _ss.apply(this, arguments); optApply(); const o = optS(), sw = (k, on, t) => `<button class="kzsw${on ? ' on' : ''}" onclick="optSet('${k}',${!on})"><i></i>${t}</button>`;
  const card = document.createElement('div'); card.className = 'card';
  card.innerHTML = `<b>見やすさ</b>
    <p class="sub" style="margin:6px 0 4px">文字の 大きさ</p><div class="kzseg">${FS_NM.map((n, i) => `<button class="${o.fs === i ? 'on' : ''}" onclick="optSet('fs',${i})" style="font-size:${14 + i * 3}px">${n}</button>`).join('')}</div>
    <p class="sub" style="margin:10px 0 4px">うごき・色</p>${sw('calm', o.calm, 'うごきを 少なく する')}${sw('cb', o.cb, '色だけに たよらない（しるしも 出す）')}`;
  const card2 = document.createElement('div'); card2.className = 'card';
  card2.innerHTML = `<b>がんばりカード</b><p class="sub">おうちの 人や 先生に 見せる 1まい。いんさつも できるよ。</p><button class="btn wh" onclick="ganbariScreen()">がんばりカードを 見る</button>`;
  const first = document.querySelector('#app .card'); if (first) { first.after(card); card.after(card2); }
}; }

// ---------- がんばりカード（名前は 空らん。手で 書く）----------
function ganbariScreen() {
  window.scrollTo(0, 0); BT = null;
  const k = lead(), m = S.mons[k], D = ['A', 'B', 'C', 'D'], tot = D.reduce((a, d) => a + S.acc[d][0], 0), all = D.reduce((a, d) => a + S.acc[d][1], 0);
  const boss = UNITS.filter(u => us(u.id).norm).length, chal = UNITS.filter(u => us(u.id).chal).length;
  const zk = SPECIES.reduce((a, x) => a + (S.mons[x] ? (isSolo(x) ? 1 : stTop(x) + 1) : 0), 0), X = S.ngX || { kok: 0 }, dj = (S.dojo || {}).best || 0;
  const tests = [...UNITS, ...(typeof JR !== 'undefined' ? JR : [])].filter(u => us(u.id).test != null);
  const d = new Date(), ds = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  const row = (t, v) => `<tr><th>${t}</th><td>${v}</td></tr>`;
  $('#app').innerHTML = `<div class="scr kzgbw"><div class="noprint" style="display:flex;gap:8px;margin-bottom:10px"><button class="btn wh" onclick="settingScreen()">もどる</button><button class="btn y" style="flex:1" onclick="window.print()">🖨 いんさつする</button></div>
    <div class="kzgb">
      <div class="kzgbh"><b>カズモン がんばりカード</b><span>${ds}</span></div>
      <div class="kzgbn">なまえ <span></span></div>
      <div class="kzgbm"><div>${monSvg(k, m.st, { size: 120 })}</div><div><b>パートナー：${esc(monName(k, m.st))}</b><br>Lv ${m.lv}　なかよし ${m.nk || 0} / 10</div></div>
      <table class="kzgbt">${row('正解した 問題', `${tot}問（ぜんぶで ${all}問）`)}${row('ボスを たおした 単元', `${boss} / ${UNITS.length}`)}${row('ちょうせんしゃに かった 単元', `${chal} / ${UNITS.length}`)}
        ${row('バッジ', `${badges().length} / 4${S.hof ? '　でんどういり！' : ''}`)}${row('ずかん', `${zk} / ${ZMAX}`)}${row('苦手を こくふく', `${X.kok || 0}こ`)}${row('計算道場', `${dj}かい`)}${row('夢幻の塔', `${(S.tower || {}).best || 0}かい`)}</table>
      <div class="kzgbs"><b>領域ごとの 正答率</b>${D.map(x => { const a = S.acc[x], p = a[1] ? Math.round(a[0] / a[1] * 100) : 0; return `<div class="kzgbr"><span>${TYPES[x].dom}</span><i><b style="width:${p}%"></b></i><em>${a[1] ? p + '%' : '－'}</em></div>`; }).join('')}</div>
      ${tests.length ? `<div class="kzgbs"><b>まとめテスト（さいこう点）</b><div class="kzgbtt">${tests.map(u => `<span>${esc(u.name)} <b>${us(u.id).test}</b></span>`).join('')}</div></div>` : ''}
      <div class="kzgbc"><b>がんばったこと・つぎの めあて</b><div></div><div></div></div>
      <div class="kzgbc"><b>おうちの 人から ひとこと</b><div></div><div></div></div>
    </div></div>`;
}

// ---------- 夜は ねる（22時〜6時）----------
const isNight = () => { if (window.__night != null) return !!window.__night; const h = new Date().getHours(); return h >= 22 || h < 6; };
function nightMsg() {
  if ($('.kzmodal')) return; const k = lead(), d = document.createElement('div'); d.className = 'kzmodal';
  d.innerHTML = `<div class="kzbox kznbox"><div class="kzzz">${monSvg(k, S.mons[k].st, { size: 130, wear: S.mons[k].wear })}<span>Z</span><span>z</span><span>z</span></div>
    <b>${esc(dispName(k))}は ねているよ…</b><div class="sub">夜 10時から 朝 6時までは バトル・道場・まちは おやすみ。<br>おせわ・おうち・ずかん・なかまは 見られるよ。<br>あしたも いっしょに がんばろう！</div><button class="btn y" style="width:100%">わかった</button></div>`;
  d.querySelector('.btn').onclick = () => d.remove(); document.body.appendChild(d);
}
['unitBattle', 'kusaBattle', 'gymBattle', 'finalBattle', 'jrBattle', 'testStart', 'dojoTop', 'nigateTop', 'towerTop', 'vsTop', 'maboTop', 'zoroGo', 'kaisetsu', 'jrKai'].forEach(n => {
  if (typeof window[n] !== 'function') return; const f = window[n];
  window[n] = function () { if (isNight()) return nightMsg(); return f.apply(this, arguments); };
});
{ const _home = home; home = function () { const r = _home.apply(this, arguments); optApply(); restCheck();
  if (isNight() && S && S.party.length) { const b = $('.hbub'); if (b) b.textContent = 'すや すや…（朝 6時に おきるよ）'; const st = $('.hstage'); if (st) st.classList.add('kzsleep'); }
  return r; }; }

// ---------- 休けい（つづけて 20分で 1分 休む）----------
const REST_MIN = 20, REST_SEC = 60, REST_GAP = 5 * 60e3;
const restS = () => { try { return JSON.parse(localStorage.getItem('kz_rest')) || {}; } catch (e) { return {}; } };
const restW = r => { try { localStorage.setItem('kz_rest', JSON.stringify(r)); } catch (e) { } };
function restTick() {
  if (document.hidden || !S) return; const now = Date.now(), r = restS();
  if (!r.t0 || !r.last || now - r.last > REST_GAP) r.t0 = now;   // 5分 はなれたら 数えなおし
  r.last = now; restW(r);
}
function restCheck() {
  restTick(); const r = restS(), lim = window.__restMin != null ? window.__restMin : REST_MIN;
  if (!S || !S.party || !S.party.length || BT || $('.kzmodal') || $('.tkst') || $('.tkq') || $('.tkvs') || $('.tkf') || $('.vqr') || $('.vqbg') || $('#codes') || $('#scodes') || !r.t0 || Date.now() - r.t0 < lim * 60e3) return;
  const k = lead(), d = document.createElement('div'); d.className = 'kzmodal kzrest'; let left = window.__restSec || REST_SEC;
  d.innerHTML = `<div class="kzbox"><div class="kzeye">${monSvg(k, S.mons[k].st, { size: 120, wear: S.mons[k].wear })}</div><b>${esc(dispName(k))}「ちょっと 目を 休めよう！」</b>
    <div class="sub">${lim}分 つづけて あそんだよ。<br>まどの 外の 遠くを 見て、目を ぱちぱち しよう。</div><div class="kzrc">${left}</div></div>`;
  document.body.appendChild(d);
  const iv = setInterval(() => { left--; const c = d.querySelector('.kzrc'); if (c) c.textContent = left;
    if (left <= 0) { clearInterval(iv); restW({ t0: Date.now(), last: Date.now() }); d.querySelector('.kzbox').insertAdjacentHTML('beforeend', '<button class="btn y" style="width:100%">また あそぶ</button>'); d.querySelector('.kzbox .btn').onclick = () => d.remove(); } }, 1000);
}
setInterval(() => { restTick(); restCheck(); }, 15000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) restCheck(); });
