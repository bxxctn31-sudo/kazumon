// ===== カズモン：おせわ（ごはん・なでる・あそぶ）・おうちの もようがえ・ぼうし・なまえ・なかまの 入れかえ =====

// ---------- カズコイン（どこで 正解しても +1） ----------
const coinS = () => { if (S.coin == null) S.coin = 30; return S.coin; };
{ const _rec = rec; rec = function (dom, ok) { _rec(dom, ok); if (ok) S.coin = coinS() + 1; }; }
const coinTag = () => `<span class="kcoin">🪙 ${coinS()}</span>`;

// ---------- ぼうし・かざり（きせかえ） ----------
const HAT_SVG = {
  h1: '<path d="M50 52 L20 34 Q13 50 20 66 Z" fill="#FF7AA8"/><path d="M50 52 L80 34 Q87 50 80 66 Z" fill="#FF7AA8"/><circle cx="50" cy="52" r="9" fill="#FF4F8B"/>',
  h2: '<ellipse cx="50" cy="60" rx="48" ry="9" fill="#F2CF73"/><path d="M25 60 Q25 26 50 26 Q75 26 75 60 Z" fill="#F7DA86"/><path d="M26 50 Q50 57 74 50 L75 58 Q50 65 25 58 Z" fill="#E8484F"/>',
  h3: '<path d="M18 63 L13 25 L32 42 L50 15 L68 42 L87 25 L82 63 Z" fill="#FFD84D"/><circle cx="50" cy="49" r="6" fill="#FF5A6E"/><circle cx="31" cy="54" r="4.5" fill="#5AB8FF"/><circle cx="69" cy="54" r="4.5" fill="#6BD48A"/>',
  h4: '<ellipse cx="50" cy="60" rx="46" ry="8" fill="#5A3FB0"/><path d="M27 60 L52 3 Q60 0 62 9 L73 60 Z" fill="#7B5CE0"/><path d="M47 30 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 Z" fill="#FFE27A" stroke-width="2"/>',
  h5: '<path d="M22 58 Q28 14 60 10 Q84 12 90 34 L80 37 Q74 25 64 27 Q72 42 78 58 Z" fill="#E8484F"/><rect x="17" y="52" width="66" height="14" rx="7" fill="#fff"/><circle cx="86" cy="39" r="8" fill="#fff"/>',
  h6: '<path d="M10 60 Q50 46 90 60" fill="none" stroke="#5BAE4A" stroke-width="7"/>' + [[16, '#FF8FB1'], [33, '#FFE27A'], [50, '#FF8FB1'], [67, '#FFE27A'], [84, '#FF8FB1']].map(([x, c], i) => `<g transform="translate(${x} ${i % 2 ? 52 : 56})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 6).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 6).toFixed(1)}" r="5" fill="${c}" stroke-width="2"/>`).join('')}<circle r="3.5" fill="#FF9E3D" stroke-width="2"/></g>`).join(''),
  h7: '<ellipse cx="50" cy="61" rx="42" ry="7" fill="#2E2E3A"/><rect x="29" y="12" width="42" height="49" rx="4" fill="#3B3B48"/><rect x="29" y="45" width="42" height="9" fill="#E8484F"/>',
  h8: '<path d="M13 55 Q10 29 50 27 Q91 29 87 55 Q70 63 50 61 Q30 63 13 55 Z" fill="#3A6FE0"/><rect x="46" y="18" width="8" height="11" rx="4" fill="#3A6FE0"/>',
};
const HATS = [['h1', 'リボン', 60], ['h2', 'むぎわらぼうし', 80], ['h8', 'ベレーぼう', 80], ['h6', 'はなかんむり', 100], ['h5', 'サンタぼうし', 120], ['h4', 'まほうの ぼうし', 150], ['h7', 'シルクハット', 150], ['h3', 'おうかん', 200]];
HATS.forEach(([id, name, price]) => KISE.push({ id, kind: 'h', name, price }));
const hatSvg = (id, sz) => `<svg viewBox="0 0 100 70" width="${sz}" height="${sz * .7}"><g stroke="#4A3020" stroke-width="3.5" stroke-linejoin="round">${HAT_SVG[id]}</g></svg>`;

// 頭の 位置を 絵から はかる（まん中あたりの いちばん 上）
const HEADY_KEY = 'kz_heady_2';
let HEADY = {"tenten0":[120,122,104],"tenten1":[120,88,132],"tenten2":[135,64,182],"kake0":[120,98,76],"kake1":[120,10,80],"kake2":[120,62,88],"placchi0":[120,62,124],"placchi1":[120,32,112],"placchi2":[120,28,80],"moji0":[120,120,80],"moji1":[120,40,96],"moji2":[120,60,120],"koron0":[120,116,72],"koron1":[120,76,92],"koron2":[120,44,108],"kame0":[102,116,132],"kame1":[120,44,88],"kame2":[120,72,136],"tile0":[120,132,136],"tile1":[120,42,152],"tile2":[120,50,60],"enban0":[120,66,112],"enban1":[120,32,88],"enban2":[120,20,60],"toke0":[120,66,132],"toke1":[120,36,128],"toke2":[120,56,176],"hayate0":[120,74,104],"hayate1":[122,28,88],"hayate2":[120,20,88],"shark0":[120,104,104],"shark1":[120,46,96],"shark2":[118,28,60],"graphy0":[120,38,80],"graphy1":[121,18,78],"graphy2":[117,38,78],"zero0":[120,20,92],"zero1":[120,4,100],"zero2":[120,14,132],"ikori0":[120,38,140],"ikori1":[120,32,132],"ikori2":[120,30,132],"kakko0":[128,26,88],"kakko1":[124,12,116],"kakko2":[120,6,136],"tsuru0":[120,60,172],"tsuru1":[119,42,62],"tsuru2":[120,32,196],"pai0":[108,28,104],"pai1":[116,22,124],"pai2":[110,18,108],"naga0":[114,34,164],"naga1":[132,4,68],"naga2":[129,0,62],"mugen0":[120,42,80],"mugen1":[120,42,80],"mugen2":[120,42,80],"hatena0":[129,14,94],"hatena1":[129,14,94],"hatena2":[129,14,94]};   // はかった けっか（はかれない ブラウザ用）
try { Object.assign(HEADY, JSON.parse(localStorage.getItem(HEADY_KEY)) || {}); } catch (e) { }
function headScan(key, st) {
  return new Promise(res => {
    const img = new Image(), N = 120;
    img.onload = () => { try {
      const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.drawImage(img, 0, 0, N, N);
      const d = x.getImageData(0, 0, N, N).data, A = (i, j) => d[(j * N + i) * 4 + 3] > 90;
      let top = -1; for (let j = 0; j < N && top < 0; j++) for (let i = 46; i <= 74; i++) if (A(i, j)) { top = j; break; }
      if (top < 0) return res(null);
      const span = j => { let l = -1, r = -1; for (let i = 46; i <= 74; i++) if (A(i, j)) { if (l < 0) l = i; r = i; } if (l < 0) return [60, 60, 0];
        while (l > 0 && A(l - 1, j)) l--; while (r < N - 1 && A(r + 1, j)) r++; return [l, r, r - l + 1]; };
      let j = top; while (j < Math.min(N - 12, top + 50) && span(j)[2] < 26) j++;   // つの・しょっかくの 先では なく、はばの ある ところ
      const [l, r] = span(Math.min(N - 1, j + 8));
      res([(l + r + 1), j * 2, (r - l + 1) * 2]);
    } catch (e) { res(null); } };
    img.onerror = () => res(null);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(MON[key].draw[st]());
  });
}
async function headAll() {
  let n = 0;
  for (const k of SPECIES) for (let st = 0; st < 3; st++) { const id = k + st; if (HEADY[id] || !MON[k] || !MON[k].draw[st]) continue; const h = await headScan(k, st); if (h) { HEADY[id] = h; n++; } }
  if (n) { try { localStorage.setItem(HEADY_KEY, JSON.stringify(HEADY)); } catch (e) { } }
}
setTimeout(headAll, 400);
function hatOver(key, st, id) {
  const h = HEADY[key + st]; if (!h || !HAT_SVG[id]) return '';
  const w = Math.max(64, Math.min(124, h[2] * .9)), s = w / 100, y = h[1] + 8 - 61 * s;
  return `<svg class="khat" viewBox="0 0 240 240"><g transform="translate(${(h[0] - w / 2).toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})" stroke="#4A3020" stroke-width="3.5" stroke-linejoin="round">${HAT_SVG[id]}</g></svg>`;
}
{ const _ms = monSvg; monSvg = function (key, st = 0, o = {}) { const html = _ms(key, st, o), w = o.wear || {};
  if (!w.h || o.sh) return html; const i = html.lastIndexOf('</div>'); return html.slice(0, i) + hatOver(key, st, w.h) + html.slice(i); }; }

// ---------- おせわ（おなか・ごきげん） ----------
const FD_H = 6, FUN_H = 8, HR = 3600e3;
function careTick(m) {
  const now = Date.now();
  if (m.fd == null) { m.fd = 4; m.fun = 4; m.fdT = m.funT = now; }
  const a = Math.floor((now - m.fdT) / (FD_H * HR)); if (a > 0) { m.fd = Math.max(0, m.fd - a); m.fdT = m.fd ? m.fdT + a * FD_H * HR : now; }
  const b = Math.floor((now - m.funT) / (FUN_H * HR)); if (b > 0) { m.fun = Math.max(0, m.fun - b); m.funT = m.fun ? m.funT + b * FUN_H * HR : now; }
  return m;
}
const happy = m => { careTick(m); return m.fd >= 3 && m.fun >= 3; };
{ const _ge = giveExp; giveExp = function (key, n) { const m = S.mons[key]; if (m && n > 0 && happy(m)) n = Math.round(n * 1.1); return _ge(key, n); }; }
{ const _pet = pet; pet = function () { const m = S.mons[lead()]; if (m && S.pet !== today()) { careTick(m); m.fun = Math.min(5, m.fun + 1); } _pet(); }; }

const FOOD = { ringo: ['🍎', 'りんご', 3, 1, 0], onigiri: ['🍙', 'おにぎり', 5, 2, 0], purin: ['🍮', 'プリン', 8, 1, 1], curry: ['🍛', 'カレー', 10, 4, 0], cake: ['🍰', 'ケーキ', 15, 2, 2], gochi: ['🍱', 'ごちそう べんとう', 25, 5, 2] };
const FURN = {
  plant: ['🪴', 'はちうえ', 30, 8, 52], isu: ['🪑', 'いす', 30, 30, 60], fusen: ['🎈', 'ふうせん', 20, 60, 8], kuma: ['🧸', 'くまの ぬいぐるみ', 40, 70, 62],
  ball: ['⚽', 'ボール（あそべる）', 40, 46, 74], e: ['🖼️', 'かべの え', 40, 40, 10], tokei: ['🕰️', 'おきどけい', 50, 84, 44], suiso: ['🐠', 'すいそう', 60, 20, 44],
  tree: ['🎄', 'クリスマスツリー', 60, 4, 40], bed: ['🛏️', 'ベッド', 80, 64, 56], sofa: ['🛋️', 'ソファ', 80, 22, 58], tv: ['📺', 'テレビ', 120, 78, 30], piano: ['🎹', 'ピアノ', 150, 36, 50],
};
const WALLS = { cream: ['クリーム', 0, '#FFF4E0'], sora: ['そら', 50, 'linear-gradient(#BFE6FF,#EAF7FF)'], stripe: ['しましま', 50, 'repeating-linear-gradient(90deg,#FFF1C9 0 14px,#FFE39A 14px 28px)'],
  mori: ['もり', 60, 'repeating-linear-gradient(90deg,#DFF3D2 0 18px,#CDEBBE 18px 36px)'], dot: ['ピンクの 水玉', 60, 'radial-gradient(#FFC2D6 26%,transparent 28%) 0 0/22px 22px,#FFE9F1'],
  yozora: ['よぞら', 100, 'radial-gradient(#fff 1.4px,transparent 2px) 0 0/26px 26px,radial-gradient(#FFE27A 1.4px,transparent 2px) 13px 13px/26px 26px,linear-gradient(#1D2B6B,#3A3F8F)'] };
const FLOORS = { wood: ['フローリング', 0, 'repeating-linear-gradient(90deg,#E8B98A 0 34px,#D9A472 34px 37px)'], tatami: ['たたみ', 50, 'repeating-linear-gradient(90deg,#D3DC92 0 46px,#B9C475 46px 49px)'],
  tile: ['タイル', 50, 'conic-gradient(#fff 25%,#D6E2F2 0 50%,#fff 0 75%,#D6E2F2 0) 0 0/28px 28px'], carpet: ['じゅうたん', 60, 'radial-gradient(#F7A6B4 20%,transparent 22%) 0 0/18px 18px,#E57C8E'], kusa: ['しばふ', 60, 'repeating-linear-gradient(100deg,#9ED46A 0 8px,#8CC75A 8px 16px)'] };
const homeS = () => { S.home = S.home || {}; const h = S.home; h.food = h.food || {}; h.furn = h.furn || {}; h.walls = h.walls || ['cream']; h.floors = h.floors || ['wood']; h.wall = h.wall || 'cream'; h.floor = h.floor || 'wood'; return h; };

let CARE = { k: null, food: false, edit: false };
const meter = (ic, v) => `<span class="kmt">${Array.from({ length: 5 }, (_, i) => `<i class="${i < v ? 'on' : ''}">${ic}</i>`).join('')}</span>`;
function roomHtml(gold) {
  const h = homeS(), own = ITEM_KEYS.filter(k => itemHave(k));
  return `<div class="room kzroom${gold ? ' gold' : ''}${CARE.edit ? ' edit' : ''}" id="kroom" style="background:${WALLS[h.wall][2]}"><div class="kfloor" style="background:${FLOORS[h.floor][2]}"></div>
    ${h.wall === 'cream' ? '<div class="win"></div>' : ''}<div class="shelf">${own.map(k => itemIco(k, 30)).join('')}</div>
    ${Object.entries(h.furn).filter(([, f]) => f.on).map(([id, f]) => `<span class="kf" data-id="${id}" style="left:${f.x}%;top:${f.y}%">${FURN[id][0]}</span>`).join('')}
    ${S.party.map((k, i) => `<div class="walker" style="animation-delay:${-i * 2.3}s;animation-duration:${9 + i * 2}s;bottom:${8 + i * 14}px">${mDraw(k, 74)}</div>`).join('')}</div>`;
}
function carePanel() {
  const own = SPECIES.filter(k => S.mons[k]); if (!CARE.k || !S.mons[CARE.k]) CARE.k = lead();
  const k = CARE.k, m = careTick(S.mons[k]), h = homeS(), hf = Object.entries(h.food).filter(([, n]) => n > 0);
  const msg = m.fd === 0 ? 'おなかが ぺこぺこ… ごはんを ちょうだい！' : m.fun === 0 ? 'さびしいよ… なでて ほしいな' : happy(m) ? '✨ おせわ ばっちり！ けいけんち 1.1ばい' : m.fd < 3 ? 'ちょっと おなかが すいたかも' : 'もっと あそんで ほしいな';
  return `<div class="card kcare"><div class="kchead"><b>🍙 おせわ</b>${coinTag()}</div>
    <div class="ksel">${own.map(x => `<button class="${x === k ? 'on' : ''}" onclick="CARE.k='${x}';CARE.food=false;careRedraw()">${mDraw(x, 52)}${happy(S.mons[x]) ? '' : '<i>!</i>'}</button>`).join('')}</div>
    <div class="kcmain"><div class="kcmon" id="kcmon">${mDraw(k, 120, { cls: 'bob' })}</div><div class="kcinfo"><b>${esc(dispName(k))}</b>
      <div class="kml">おなか ${meter('🍙', m.fd)}</div><div class="kml">ごきげん ${meter('🎵', m.fun)}</div><div class="sub">${msg}</div></div></div>
    <div class="kbtns"><button class="btn y" onclick="CARE.food=!CARE.food;careRedraw()">🍙 ごはん</button><button class="btn wh" onclick="careDo('pet')">🤚 なでる</button>
      <button class="btn wh${h.furn.ball ? '' : ' off'}" onclick="careDo('play')">⚽ あそぶ</button></div>
    ${CARE.food ? `<div class="kfood">${hf.length ? hf.map(([id, n]) => `<button onclick="careFeed('${id}')"><span>${FOOD[id][0]}</span><small>${FOOD[id][1]} ×${n}</small></button>`).join('') : '<div class="sub">ごはんが ないよ。おみせで 買おう！</div>'}</div>` : ''}
    <div class="sub" style="margin-top:6px">おなかは 6時間、ごきげんは 8時間で 1つ へるよ（いなく なったりは しない）。どちらも 3いじょうだと、けいけんちが 1.1ばい。</div>
    <div class="kbtns"><button class="btn pk" onclick="shopScreen()">🛒 おみせ</button><button class="btn wh" onclick="CARE.edit=!CARE.edit;ouchiScreen()">${CARE.edit ? '✔ もようがえ おわり' : '🪑 もようがえ'}</button></div>
    ${CARE.edit ? editPanel() : ''}</div>`;
}
function editPanel() {
  const h = homeS(), fl = Object.keys(h.furn);
  return `<div class="kedit"><div class="sub">へやの かぐを ゆびで ひっぱると うごかせるよ。</div>
    <b>かぐ</b><div class="kfood">${fl.length ? fl.map(id => `<button class="${h.furn[id].on ? 'on' : ''}" onclick="furnTog('${id}')"><span>${FURN[id][0]}</span><small>${h.furn[id].on ? 'しまう' : 'おく'}</small></button>`).join('') : '<div class="sub">まだ かぐが ないよ</div>'}</div>
    <b>かべ</b><div class="kfood">${h.walls.map(id => `<button class="${h.wall === id ? 'on' : ''}" onclick="S.home.wall='${id}';save();ouchiScreen()"><span class="ksw" style="background:${WALLS[id][2]}"></span><small>${WALLS[id][0]}</small></button>`).join('')}</div>
    <b>ゆか</b><div class="kfood">${h.floors.map(id => `<button class="${h.floor === id ? 'on' : ''}" onclick="S.home.floor='${id}';save();ouchiScreen()"><span class="ksw" style="background:${FLOORS[id][2]}"></span><small>${FLOORS[id][0]}</small></button>`).join('')}</div></div>`;
}
function careRedraw() { const c = $('.kcare'); if (!c) return ouchiScreen(); const y = window.scrollY; c.outerHTML = carePanel(); window.scrollTo(0, y); roomDrag(); }
function careFx(t) { const el = $('#kcmon'); if (!el) return; const d = document.createElement('div'); d.className = 'kfx'; d.textContent = t; el.appendChild(d); setTimeout(() => d.remove(), 1100); }
function careNk(m) { if (m.careDay !== today() && m.fd >= 4 && m.fun >= 4) { m.careDay = today(); addNk(m); setTimeout(() => toast('おせわ ありがとう！ なかよしが 1 アップ！'), 700); } }
function careFeed(id) {
  const h = homeS(), m = careTick(S.mons[CARE.k]), f = FOOD[id]; if (!h.food[id]) return;
  if (m.fd >= 5 && !f[4]) return toast('もう おなか いっぱい！');
  h.food[id]--; m.fd = Math.min(5, m.fd + f[3]); m.fun = Math.min(5, m.fun + f[4]); m.fdT = Date.now(); careNk(m); save(); sfx('hit'); careRedraw(); careFx(f[0] + ' もぐもぐ');
}
function careDo(t) {
  const m = careTick(S.mons[CARE.k]), now = Date.now();
  if (t === 'play' && !homeS().furn.ball) return toast('おみせで ボールを 買うと あそべるよ');
  const key = t === 'pet' ? 'petT' : 'playT', gap = t === 'pet' ? 30 * 60e3 : 2 * HR;
  if (m[key] && now - m[key] < gap) { careFx(t === 'pet' ? '💗' : '💤'); return toast(t === 'pet' ? 'なでなで… うれしそう！（ごきげんは 30分に 1回 上がる）' : 'ちょっと つかれた みたい。また あとで あそぼう'); }
  m[key] = now; m.fun = Math.min(5, m.fun + (t === 'pet' ? 1 : 2)); m.funT = now; careNk(m); save(); sfx('sp'); careRedraw(); careFx(t === 'pet' ? '💗💗' : '⚽ わーい！');
}
function furnTog(id) { const f = S.home.furn[id]; f.on = !f.on; save(); ouchiScreen(); }
function roomDrag() {
  const r = $('#kroom'); if (!r || !CARE.edit) return;
  r.querySelectorAll('.kf').forEach(el => el.addEventListener('pointerdown', e => {
    e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (er) { } const rc = r.getBoundingClientRect(), f = S.home.furn[el.dataset.id];
    const mv = ev => { f.x = Math.max(0, Math.min(88, (ev.clientX - rc.left) / rc.width * 100 - 6)); f.y = Math.max(0, Math.min(80, (ev.clientY - rc.top) / rc.height * 100 - 10)); el.style.left = f.x + '%'; el.style.top = f.y + '%'; };
    const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); f.x = Math.round(f.x); f.y = Math.round(f.y); save(); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }));
}
{ const _ou = ouchiScreen; ouchiScreen = function () {
  _ou(); const r = $('.room'); if (!r) return;
  r.outerHTML = roomHtml(r.classList.contains('gold')); $('#kroom').insertAdjacentHTML('afterend', carePanel()); roomDrag();
}; }

// ---------- おみせ ----------
let SHOP = 'food';
function shopScreen(tab) {
  if (tab) SHOP = tab; window.scrollTo(0, 0); const h = homeS(), c = coinS();
  const buy = (fn, id, price, label, have) => `<button class="kshop${have ? ' have' : ''}" ${have ? '' : `onclick="shopBuy('${fn}','${id}',${price})"`}>${label}<small>${have ? 'もっている' : `🪙 ${price}`}</small></button>`;
  const tabs = [['food', '🍙 ごはん'], ['furn', '🪑 かぐ'], ['room', '🧱 へや'], ['hat', '🎀 ぼうし']];
  let body = '';
  if (SHOP === 'food') body = Object.entries(FOOD).map(([id, f]) => buy('food', id, f[2], `<span class="kbig">${f[0]}</span><b>${f[1]}</b><em>おなか +${f[3]}${f[4] ? `・ごきげん +${f[4]}` : ''}　もっている ${h.food[id] || 0}</em>`, false)).join('');
  if (SHOP === 'furn') body = Object.entries(FURN).map(([id, f]) => buy('furn', id, f[2], `<span class="kbig">${f[0]}</span><b>${f[1]}</b>`, !!h.furn[id])).join('');
  if (SHOP === 'room') body = Object.entries(WALLS).map(([id, f]) => buy('wall', id, f[1], `<span class="ksw big" style="background:${f[2]}"></span><b>かべ：${f[0]}</b>`, h.walls.includes(id))).join('')
    + Object.entries(FLOORS).map(([id, f]) => buy('floor', id, f[1], `<span class="ksw big" style="background:${f[2]}"></span><b>ゆか：${f[0]}</b>`, h.floors.includes(id))).join('');
  if (SHOP === 'hat') body = HATS.map(([id, nm, p]) => buy('hat', id, p, `<span class="kbig">${hatSvg(id, 54)}</span><b>${nm}</b>`, S.kise.includes(id))).join('');
  $('#app').innerHTML = `<div class="scr paper">${head('おみせ', 'ouchiScreen()')}
    <div class="card kchead"><b>カズコイン</b>${coinTag()}</div><div class="sub" style="margin:-4px 0 8px">どこで 問題に 正解しても 1まい もらえるよ。</div>
    <div class="ktabs">${tabs.map(([id, t]) => `<button class="${SHOP === id ? 'on' : ''}" onclick="shopScreen('${id}')">${t}</button>`).join('')}</div>
    <div class="kshops">${body}</div>${SHOP === 'hat' ? '<p class="sub">買った ぼうしは「きせかえ」で かぶせられるよ。</p>' : ''}</div>`;
  if (c < 0) S.coin = 0;
}
function shopBuy(fn, id, price) {
  if (coinS() < price) return toast(`カズコインが ${price - S.coin}まい たりないよ`);
  const h = homeS(); S.coin -= price;
  if (fn === 'food') h.food[id] = (h.food[id] || 0) + 1;
  if (fn === 'furn') h.furn[id] = { on: true, x: FURN[id][3], y: FURN[id][4] };
  if (fn === 'wall') { h.walls.push(id); h.wall = id; }
  if (fn === 'floor') { h.floors.push(id); h.floor = id; }
  if (fn === 'hat') S.kise.push(id);
  save(); sfx('sp'); toast(fn === 'food' ? '買ったよ！ おうちで ごはんを あげよう' : fn === 'hat' ? '買ったよ！「きせかえ」で かぶせよう' : '買ったよ！ おうちに おいたよ'); shopScreen();
}

// ---------- なまえを つける ----------
{ const _add = addMon; addMon = function (key) { const r = _add(key); if (r && S.starter && key !== S.starter) { S.nameQ = (S.nameQ || []).filter(k => k !== key).concat(key); } return r; }; }
function nameAsk(k, done) {
  const m = S.mons[k]; if (!m || $('.kzmodal')) return;
  const d = document.createElement('div'); d.className = 'kzmodal';
  d.innerHTML = `<div class="kzbox">${mDraw(k, 140, { cls: 'bob' })}<b>${esc(monName(k, m.st))}に なまえを つけよう！</b>
    <input class="tx" id="kzn" maxlength="6" value="${esc(m.nm || '')}" placeholder="${esc(monName(k, m.st))}"><div class="sub">ひらがな・カタカナ 6文字まで。あとから「なかま」で かえられるよ。</div>
    <button class="btn y" id="kzok">きめる</button><button class="btn wh" id="kzno">${m.nm ? 'もとの なまえに もどす' : `「${esc(monName(k, m.st))}」の ままに する`}</button></div>`;
  document.body.appendChild(d);
  const fin = () => { d.remove(); save(); if (done) done(); };
  d.querySelector('#kzok').onclick = () => { const v = d.querySelector('#kzn').value.trim(); if (!v) return toast('なまえを 入れてね'); if (!KANA.test(v)) return toast('ひらがな・カタカナで 6文字まで'); m.nm = v; toast(`よろしくね、${esc(v)}！`); fin(); };
  d.querySelector('#kzno').onclick = () => { delete m.nm; fin(); };
}
function nameQ() { if (!S || !S.nameQ || !S.nameQ.length || $('.kzmodal')) return; const k = S.nameQ.shift(); save(); if (!S.mons[k]) return nameQ(); nameAsk(k, () => { const r = window.__kzRedraw; setTimeout(nameQ, 300); if (r) r(); }); }
['getScreen', 'eggHatch', 'towerEnd', 'home'].forEach(fn => { const f = window[fn]; if (typeof f !== 'function') return; window[fn] = function () { const r = f.apply(this, arguments); window.__kzRedraw = null; setTimeout(nameQ, fn === 'home' ? 500 : 1000); return r; }; });

// ホーム：おなかが すいて いたら ふきだしで おしえる
{ const _home = home; home = function () { _home.apply(this, arguments); const b = $('.hbub'), m = S.mons[lead()]; if (!b || !m) return; careTick(m);
  if (m.fd === 0) b.textContent = 'おなか すいたよ〜 おうちで ごはん ちょうだい！'; else if (m.fun === 0) b.textContent = 'さびしいな… おうちで あそぼう！'; }; }

// ---------- なかま：ながおしで ひっぱって 入れかえ・スワイプで かえる ----------
let DRG = null, noClickUntil = 0;
document.addEventListener('touchmove', e => { if (DRG && DRG.on) e.preventDefault(); }, { passive: false });
document.addEventListener('click', e => { if (Date.now() < noClickUntil) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
const keyOf = el => { const m = (el.getAttribute('onclick') || '').match(/monDetail\('(\w+)'\)/); return m ? m[1] : null; };
function partyPlace(k, j) {
  const p = S.party.slice(), from = p.indexOf(k);
  if (from === j) return;
  if (from >= 0) { if (j < p.length) { p[from] = p[j]; p[j] = k; } else { p.splice(from, 1); p.push(k); } }
  else if (j < p.length) p[j] = k; else p.push(k);
  S.party = p.filter(Boolean).slice(0, 3); save(); sfx('hit'); partyScreen(); toast(j === 0 ? `${esc(dispName(k))}が リーダーに なった！` : 'チームを 入れかえたよ');
}
function slotCycle(j, dir) {
  const own = SPECIES.filter(k => S.mons[k]), cur = S.party[j], c = own.filter(k => !S.party.includes(k) || k === cur);
  if (c.length < 2 && cur) return toast('ほかに 入れかえられる カズモンが いないよ');
  if (!c.length) return;
  const i = cur ? c.indexOf(cur) : (dir > 0 ? -1 : 0), nk = c[(i + dir + c.length) % c.length];
  if (j < S.party.length) S.party[j] = nk; else S.party.push(nk);
  save(); sfx('hit'); partyScreen();
}
function dragBind(el, k, slot) {
  el.addEventListener('contextmenu', e => e.preventDefault());
  el.addEventListener('pointerdown', e => {
    if (e.button > 0) return;
    const st = { x: e.clientX, y: e.clientY, k, slot, on: false, el };
    st.t = setTimeout(() => { if (!k) return; st.on = true; DRG = st; el.classList.add('kdsrc'); if (navigator.vibrate) navigator.vibrate(20);
      const g = document.createElement('div'); g.className = 'kzghost'; g.innerHTML = mDraw(k, 84); document.body.appendChild(g); st.g = g; move(e); }, 320);
    const over = ev => { const t = document.elementFromPoint(ev.clientX, ev.clientY); return t && t.closest('.pslot'); };
    const move = ev => {
      if (!st.on) { const dx = ev.clientX - st.x, dy = ev.clientY - st.y;
        if (slot != null && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { clearTimeout(st.t); end(); noClickUntil = Date.now() + 400; slotCycle(slot, dx < 0 ? 1 : -1); return; }
        if (Math.hypot(dx, dy) > 10) clearTimeout(st.t); return; }
      st.g.style.transform = `translate(${ev.clientX - 42}px,${ev.clientY - 60}px)`;
      document.querySelectorAll('.pslot.kdover').forEach(x => x.classList.remove('kdover')); const o = over(ev); if (o) o.classList.add('kdover');
    };
    const end = ev => {
      clearTimeout(st.t); document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', end); document.removeEventListener('pointercancel', end);
      if (!st.on) return; st.on = false; DRG = null; noClickUntil = Date.now() + 400; if (st.g) st.g.remove(); el.classList.remove('kdsrc');
      document.querySelectorAll('.pslot.kdover').forEach(x => x.classList.remove('kdover'));
      if (!ev || ev.type === 'pointercancel') return;
      const o = over(ev);
      if (o) return partyPlace(k, [...document.querySelectorAll('.pteam .pslot')].indexOf(o));
      const t = document.elementFromPoint(ev.clientX, ev.clientY);
      if (slot != null && t && t.closest('.pgrid')) { if (S.party.length <= 1) return toast('チームには 1体は いないと だめだよ'); S.party.splice(slot, 1); save(); partyScreen(); toast('チームから はずしたよ'); }
    };
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
  });
}
{ const _ps = partyScreen; partyScreen = function () {
  _ps.apply(this, arguments); window.__kzRedraw = () => partyScreen();
  document.querySelectorAll('.pteam .pslot').forEach((el, i) => dragBind(el, S.party[i] || null, i));
  document.querySelectorAll('.pgrid .pcard').forEach(el => { const k = keyOf(el); if (k) dragBind(el, k, null); });
  const t = $('.ptitle'); if (t) t.insertAdjacentHTML('afterend', '<div class="sub khint">👆 カズモンを ながおし して、チームの わくへ ひっぱると 入れかえ。チームの わくを 左右に スワイプしても かわるよ。</div>');
}; }

// ---------- なかまの くわしい 画面：なまえを かえる・左右で となりの カズモンへ ----------
{ const _md = monDetail; monDetail = function (k) {
  _md.apply(this, arguments); if (!S.mons[k]) return; window.__kzRedraw = () => monDetail(k);
  const own = SPECIES.filter(x => S.mons[x]), i = own.indexOf(k), go = d => monDetail(own[(i + d + own.length) % own.length]);
  const n = $('.pname'); if (n) n.insertAdjacentHTML('afterend', `<button class="kzren" onclick="nameAsk('${k}',()=>monDetail('${k}'))">✏️ なまえを かえる</button>`);
  const c = $('.pcard.big'); if (!c || own.length < 2) return;
  c.insertAdjacentHTML('beforeend', '<button class="knav l" aria-label="まえの カズモン">‹</button><button class="knav r" aria-label="つぎの カズモン">›</button>');
  c.querySelector('.knav.l').onclick = () => go(-1); c.querySelector('.knav.r').onclick = () => go(1);
  let sx = null, sy = 0;
  c.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  c.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { noClickUntil = Date.now() + 300; go(dx < 0 ? 1 : -1); } });
}; }
