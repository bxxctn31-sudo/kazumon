// ===== カズモン 第41版：ホワイトボード（問題を とく ときに 筆算や 図を かく）=====
//  taikai3.js の あと、kind.js の 前に 読む。かいた ものは 端末にも 残さない（つぎの 問題で 白紙に もどる）。
let WB = { on: false, q: null, ops: [], cur: null, pid: null, col: '#1E2A4A', er: false, grid: true, pen: false, iv: null };
const WB_COL = [['#1E2A4A', 'くろ'], ['#E23B2E', 'あか'], ['#1F6FE0', 'あお']];
const wbWide = () => innerWidth >= 1000 && innerWidth > innerHeight;

// 数の ボタンの 上に「ホワイトボード」ボタンを 出す（あんざんの しゅぎょうは のぞく）
{ const _ih = inHtml; inHtml = function (q) { const h = _ih.apply(this, arguments);
  if (!q || !BT || (typeof DJ !== 'undefined' && DJ && DJ.mabo && BT.q === q && !BT.view)) return h;
  const sw = typeof swapBtn === 'function' ? swapBtn() : '', wb = WB.on && wbWide() ? '' : `<button class="wbb" onclick="wbToggle()">📝 ホワイトボード${WB.q === q && WB.ops.length ? '（つづき）' : ''}</button>`;   // 右に 出て いる ときは ボードの「しまう」を つかう
  return (sw || wb ? `<div class="wbr">${sw}${wb}</div>` : '') + h; }; }

function wbToggle() { WB.on ? wbClose() : wbOpen(); }
function wbOpen() {
  if (!BT || !BT.q) return;
  if (WB.q !== BT.q) { WB.q = BT.q; WB.ops = []; }
  WB.on = true; WB.er = false; WB.cur = null; WB.pid = null;
  let d = $('#wb'); if (d) d.remove();
  d = document.createElement('div'); d.id = 'wb'; document.body.appendChild(d);
  d.innerHTML = `<div class="wbq"></div>
    <div class="wbt">${WB_COL.map(c => `<button class="wbc" data-c="${c[0]}" aria-label="${c[1]}の ペン" onclick="wbPen('${c[0]}')"><i style="background:${c[0]}"></i></button>`).join('')}
      <button class="wbe" onclick="wbEraser()">けしゴム</button><button onclick="wbUndo()">↩ もどす</button><button onclick="wbClear()">ぜんぶ けす</button><button class="wbg" onclick="wbGrid()">マス目</button>
      <span class="wbtm"></span><button class="wbx" onclick="wbClose()"></button></div>
    <div class="wbs"><canvas></canvas></div>`;
  const cv = d.querySelector('canvas');
  cv.addEventListener('pointerdown', wbDown); cv.addEventListener('pointermove', wbMove);
  ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, wbUp));
  wbFit(); wbTools(); clearInterval(WB.iv); WB.iv = setInterval(wbSync, 200); redrawIn();
}
function wbClose() { WB.on = false; WB.cur = null; clearInterval(WB.iv); WB.iv = null; const d = $('#wb'); if (d) d.remove(); document.body.classList.remove('wbwide'); wbApp(false); if (BT && BT.q && !BT.wait) redrawIn(); }
// 広い 画面は 右に ならべる。せまい 画面は 全面に 出して 上に 問題を うつす
function wbFit() {
  const d = $('#wb'); if (!d) return; const w = wbWide(); d.className = w ? 'wide' : 'full'; document.body.classList.toggle('wbwide', w); wbApp(w);
  d.querySelector('.wbq').innerHTML = w ? '' : fr(WB.q.q); d.querySelector('.wbx').textContent = w ? '✕ しまう' : 'こたえを 入れる ▶';
  const s = d.querySelector('.wbs'), cv = d.querySelector('canvas'), r = devicePixelRatio || 1;
  cv.width = Math.round(s.clientWidth * r); cv.height = Math.round(s.clientHeight * r); wbDraw();
}
const wbApp = w => { const a = $('#app'); a.style.maxWidth = w ? innerWidth / 2 / (parseFloat(a.style.zoom) || 1) + 'px' : ''; };   // 文字を 大きく して いても 重ならない
function wbSync() {
  if (!WB.on) return;
  if (!BT || !BT.q || !$('#inp')) return wbClose();   // けっか画面・ホームに もどった
  if (BT.q !== WB.q) { if (!wbWide()) return wbClose(); WB.q = BT.q; WB.ops = []; WB.cur = null; wbDraw(); redrawInIf(); }
  else if (BT.wait && !wbWide()) return wbClose();     // 時間ぎれ など
  const t = $('#tm') || $('#djt'), o = $('#wb .wbtm'); if (o) o.textContent = t && !wbWide() ? '⏱ ' + t.textContent : '';
}
const redrawInIf = () => { if (BT && !BT.wait) redrawIn(); };
function wbTools() { const d = $('#wb'); if (!d) return; d.querySelectorAll('.wbc').forEach(b => b.classList.toggle('on', !WB.er && b.dataset.c === WB.col)); d.querySelector('.wbe').classList.toggle('on', WB.er); d.querySelector('.wbg').classList.toggle('on', WB.grid); d.querySelector('.wbs').classList.toggle('grid', WB.grid); }
function wbPen(c) { WB.col = c; WB.er = false; wbTools(); }
function wbEraser() { WB.er = true; wbTools(); }
function wbGrid() { WB.grid = !WB.grid; wbTools(); }
function wbUndo() { WB.ops.pop(); wbDraw(); }
function wbClear() { if (WB.ops.length && WB.ops[WB.ops.length - 1] !== 'clear') WB.ops.push('clear'); wbDraw(); }   // 「もどす」で とりけせる

const wbXY = e => { const b = $('#wb canvas').getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
function wbDown(e) {
  if (e.pointerType === 'pen') WB.pen = true; else if (WB.pen && e.pointerType === 'touch') return;   // ペンの ときは 手のひらを むし
  if (WB.cur || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault();
  WB.pid = e.pointerId; WB.cur = { c: WB.col, er: WB.er, p: [wbXY(e)] }; WB.ops.push(WB.cur); try { e.target.setPointerCapture(e.pointerId); } catch (x) { } wbDraw();
}
function wbMove(e) {
  if (!WB.cur || e.pointerId !== WB.pid) return; const n = WB.cur.p.length, l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (l.length ? l : [e]).forEach(v => WB.cur.p.push(wbXY(v)));
  wbLine(wbCtx(), WB.cur, n - 1);
}
function wbUp(e) { if (e.pointerId === WB.pid) { WB.cur = null; WB.pid = null; } }
function wbCtx() { const x = $('#wb canvas').getContext('2d'), r = devicePixelRatio || 1; x.setTransform(r, 0, 0, r, 0, 0); x.lineCap = x.lineJoin = 'round'; return x; }
function wbLine(x, o, from) {
  x.globalCompositeOperation = o.er ? 'destination-out' : 'source-over'; x.strokeStyle = o.c; x.lineWidth = o.er ? 34 : 4; x.beginPath();
  const p = o.p, i = Math.max(0, from || 0); x.moveTo(p[i][0], p[i][1]); if (p.length - i < 2) x.lineTo(p[i][0] + .01, p[i][1]); for (let j = i + 1; j < p.length; j++) x.lineTo(p[j][0], p[j][1]); x.stroke();
}
function wbDraw() { const cv = $('#wb canvas'); if (!cv) return; const x = wbCtx(); x.clearRect(0, 0, cv.width, cv.height); WB.ops.slice(WB.ops.lastIndexOf('clear') + 1).forEach(o => wbLine(x, o)); }
addEventListener('resize', () => { if (WB.on) { wbFit(); wbTools(); } });
