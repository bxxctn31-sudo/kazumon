// ===== カズモン 第32版：学び（なぜ？・式と図・おたすけ道具・まとめテスト・中学の島）=====
//  nigate.js より 前に 読む（GEN に 足した 型にも 名前が つく ように）。

// ---------- 図の 部品（SVG）----------
const KL_OL = '#33405C';
const klSvg = (w, h, b) => `<svg class="klfig" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${b}</svg>`;
const klT = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 15}" text-anchor="${o.a || 'middle'}" fill="${o.c || KL_OL}" font-weight="${o.b ? 700 : 400}"${o.halo ? ' stroke="#fff" stroke-width="4" paint-order="stroke"' : ''}>${t}</text>`;
// 分数の 文字（SVG の 中は 上下に ならべる）
const klF = (x, y, n, d, c) => `${klT(x, y - 9, n, { s: 13, c })}<line x1="${x - 9}" y1="${y - 5}" x2="${x + 9}" y2="${y - 5}" stroke="${c || KL_OL}" stroke-width="1.5"/>${klT(x, y + 8, d, { s: 13, c })}`;
const klLab = (x, y, v, c) => Array.isArray(v) ? klF(x, y, v[0], v[1], c) : klT(x, y, v, { c, b: v === '？' });
// 2本の 数直線：top/bot = [なまえ, [[いち(0〜1), 文字], …]]
function klNl2(top, bot) {
  const X0 = 92, W = 206, px = p => X0 + p * W;
  const line = (y, [nm, marks], up) => `<line x1="${X0}" y1="${y}" x2="${X0 + W + 14}" y2="${y}" stroke="${KL_OL}" stroke-width="2.5"/>${klT(4, y + 5, nm, { s: 12, a: 'start' })}`
    + marks.map(([p, t]) => `<line x1="${px(p)}" y1="${y - 6}" x2="${px(p)}" y2="${y + 6}" stroke="${KL_OL}" stroke-width="2"/>${klLab(px(p), up ? y - 14 : y + 26, t, t === '？' ? '#E0402A' : KL_OL)}`).join('');
  const dash = top[1].map(([p]) => `<line x1="${px(p)}" y1="40" x2="${px(p)}" y2="84" stroke="#9AA6C0" stroke-width="1.5" stroke-dasharray="4 4"/>`).join('');
  return klSvg(320, 128, dash + line(40, top, true) + line(84, bot, false));
}
// テープ図：parts = [[長さ, 文字, 色]]、全体の 文字
function klTape(parts, total, w = 280) {
  const sum = parts.reduce((a, p) => a + p[0], 0); let x = 20, b = '';
  for (const [v, t, c] of parts) { const pw = v / sum * w; b += `<rect x="${x}" y="40" width="${pw}" height="30" fill="${c || '#FFE6A8'}" stroke="${KL_OL}" stroke-width="2"/>${klLab(x + pw / 2, 61, t, t === '？' ? '#E0402A' : KL_OL)}`; x += pw; }
  if (total != null) b += `<path d="M20 34 q0 -12 12 -12 H${20 + w - 12} q12 0 12 12" fill="none" stroke="${KL_OL}" stroke-width="1.8"/>${klLab(20 + w / 2, 16, total, total === '？' ? '#E0402A' : KL_OL)}`;
  return klSvg(320, 80, b);
}
const KL_QN = '<div class="tqn">この 図に あう 式は どれ？</div>';
// 3つの 式から えらぶ 問題
const klQ = (txt, fig, ok, ng, h) => ({ q: `<div class="klq">${txt}</div>${fig}${KL_QN}`, t: 'choice', o: shuf([ok, ...ng.filter((x, i, a) => x !== ok && a.indexOf(x) === i).slice(0, 2)]), a: ok, h, u: '', zk: true });
const klD1 = () => { let n = RND(12, 49); while (n % 10 === 0) n = RND(12, 49); return (n / 10).toFixed(1); };   // 1.2〜4.9（2.0 などは 出さない）

// ---------- 式と図（単元ごとの 型）----------
GEN.zk_a2 = () => { const a = RND(2, 7); let b = RND(3, 8); while (b === a) b = RND(3, 8);
  let f = ''; const w = 280 / b; for (let i = 0; i < b; i++) f += `<rect x="${20 + i * w}" y="40" width="${w}" height="30" fill="${i === 0 ? '#FFC870' : '#fff'}" stroke="${KL_OL}" stroke-width="2"/>`;
  f = klSvg(320, 80, f + `<path d="M20 34 q0 -12 12 -12 H288 q12 0 12 12" fill="none" stroke="${KL_OL}" stroke-width="1.8"/>${klT(160, 16, a + ' m')}`);
  return klQ(`${a} m の テープを ${b}人で 同じ 長さに 分けます。1人分（色の ところ）は 何 m？`, f, `${a} ÷ ${b}`, [`${b} ÷ ${a}`, `${a} × ${b}`, `${a} − ${b}`], `全体 ÷ 人数 → ${a} ÷ ${b} ＝ ${a}/${b} m（わられる数が 分子）`); };
GEN.zk_a3 = () => { const a = klD1(), b = klD1(), sum = saN(saD(+a + +b, 1));
  if (Math.random() < .5) return klQ(`赤い リボンが ${a} m、青い リボンが ${b} m あります。あわせて 何 m？`, klTape([[+a, a + ' m', '#FFB3A8'], [+b, b + ' m', '#A8D4FF']], '？'), `${a} ＋ ${b}`, [`${a} − ${b}`, `${a} × ${b}`], 'あわせた 長さ（全体）を もとめる → たし算');
  return klQ(`リボンが ぜんぶで ${sum} m あります。${a} m 使うと、のこりは 何 m？`, klTape([[+a, a + ' m', '#FFB3A8'], [+b, '？', '#fff']], sum + ' m'), `${sum} − ${a}`, [`${sum} ＋ ${a}`, `${a} − ${sum}`, `${sum} × ${a}`], '全体から 使った 分を ひく → ひき算'); };
GEN.zk_a5 = () => { const a = RND(3, 9), b = RND(2, 8), c = RND(3, 7), s = 18;
  const f = klSvg(320, 150, `<rect x="30" y="20" width="${a * s}" height="${c * 14}" fill="#FFE6A8" stroke="${KL_OL}" stroke-width="2"/><rect x="${30 + a * s}" y="20" width="${b * s}" height="${c * 14}" fill="#C7EBC9" stroke="${KL_OL}" stroke-width="2"/>`
    + klT(30 + a * s / 2, 20 + c * 14 + 20, a + ' cm') + klT(30 + a * s + b * s / 2, 20 + c * 14 + 20, b + ' cm') + klT(30 + (a + b) * s + 26, 26 + c * 7, c + ' cm'));
  return klQ(`2つの 長方形を あわせた 全体の 面積を、1つの 式で 表すと？`, f, `(${a} ＋ ${b}) × ${c}`, [`${a} ＋ ${b} × ${c}`, `${a} × ${b} × ${c}`, `${a} × ${c} ＋ ${b}`], `よこを まとめて (${a} ＋ ${b}) cm、たて ${c} cm の 長方形 → (${a} ＋ ${b}) × ${c}。( ) を わすれると × が 先に なって しまう`); };
GEN.zk_a6 = () => { const p = RND(6, 18) * 10, x = klD1(), T = saN(saD(p * x, 1));
  if (Math.random() < .5) return klQ(`1 m ${p}円の リボンを ${x} m 買います。代金は 何円？`, klNl2(['代金(円)', [[0, '0'], [1 / x, p], [1, '？']]], ['長さ(m)', [[0, '0'], [1 / x, '1'], [1, x]]]), `${p} × ${x}`, [`${p} ÷ ${x}`, `${x} ÷ ${p}`, `${p} ＋ ${x}`], `1 m の ${x}倍 → 代金も ${x}倍。${p} × ${x}`);
  return klQ(`リボン ${x} m の 代金が ${T}円 でした。1 m では 何円？`, klNl2(['代金(円)', [[0, '0'], [1 / x, '？'], [1, T]]], ['長さ(m)', [[0, '0'], [1 / x, '1'], [1, x]]]), `${T} ÷ ${x}`, [`${T} × ${x}`, `${x} ÷ ${T}`, `${T} − ${x}`], `1 m は ${x} m の 何分の1 → □ × ${x} ＝ ${T} だから ${T} ÷ ${x}`); };
GEN.zk_a7 = () => { const [n, d] = PK([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]]), [m, e] = PK([[3, 4], [2, 3], [4, 7], [5, 8], [7, 9], [3, 7]]);
  const big = m / e;
  if (Math.random() < .5) return klQ(`1 dL で ${n}/${d} m² ぬれる ペンキが あります。${m}/${e} dL では 何 m² ぬれる？`, klNl2(['面積(m²)', [[0, '0'], [big, '？'], [1, [n, d]]]], ['ペンキ(dL)', [[0, '0'], [big, [m, e]], [1, '1']]]), `${n}/${d} × ${m}/${e}`, [`${n}/${d} ÷ ${m}/${e}`, `${m}/${e} ÷ ${n}/${d}`, `${n}/${d} ＋ ${m}/${e}`], `1 dL の ${m}/${e}倍 → ${n}/${d} × ${m}/${e}（1より 小さい 数を かけると へる）`);
  return klQ(`${m}/${e} dL で ${n}/${d} m² ぬれる ペンキが あります。1 dL では 何 m² ぬれる？`, klNl2(['面積(m²)', [[0, '0'], [big, [n, d]], [1, '？']]], ['ペンキ(dL)', [[0, '0'], [big, [m, e]], [1, '1']]]), `${n}/${d} ÷ ${m}/${e}`, [`${n}/${d} × ${m}/${e}`, `${m}/${e} ÷ ${n}/${d}`, `${n}/${d} − ${m}/${e}`], `□ × ${m}/${e} ＝ ${n}/${d} → □ ＝ ${n}/${d} ÷ ${m}/${e}`); };
GEN.zk_a8 = () => { const p = RND(8, 25) * 10;
  if (Math.random() < .5) return klQ(`x円の おかしと ${p}円の ジュースを 買うと、代金は y円。`, klTape([[2, 'x円', '#FFE6A8'], [1.4, p + '円', '#A8D4FF']], 'y円'), `x ＋ ${p} ＝ y`, [`x × ${p} ＝ y`, `${p} − x ＝ y`, `x ÷ ${p} ＝ y`], '2つを あわせた 代金 → たし算');
  const k = RND(3, 6), parts = Array.from({ length: k }, () => [1, 'x円', '#FFE6A8']);
  return klQ(`1こ x円の パンを ${k}こ 買うと、代金は y円。`, klTape(parts, 'y円'), `x × ${k} ＝ y`, [`x ＋ ${k} ＝ y`, `${k} ÷ x ＝ y`, `x ÷ ${k} ＝ y`], `x円が ${k}こ分 → x × ${k}`); };
GEN.zk_b5 = () => { const a = RND(4, 11), h = RND(3, 8), t = RND(0, 2), s = 17, X = 40, Y = 20, H = h * s, A = a * s, VH = Y + H + 32;
  if (t === 0) return klQ('この 三角形の 面積を もとめる 式は？', klSvg(320, VH, `<path d="M${X} ${Y + H} H${X + A} L${X + A * .65} ${Y} Z" fill="#C7EBC9" stroke="${KL_OL}" stroke-width="2"/><line x1="${X + A * .65}" y1="${Y}" x2="${X + A * .65}" y2="${Y + H}" stroke="#E0402A" stroke-width="2" stroke-dasharray="5 4"/>${klT(X + A / 2, Y + H + 22, a + ' cm')}${klT(X + A * .65 + 5, Y + H / 2 + 5, h + ' cm', { c: '#E0402A', a: 'start', halo: 1 })}`), `${a} × ${h} ÷ 2`, [`${a} × ${h}`, `${a} ＋ ${h} ÷ 2`, `(${a} ＋ ${h}) × 2`], '三角形 ＝ 底辺 × 高さ ÷ 2（同じ 平行四辺形の 半分）');
  if (t === 1) return klQ('この 平行四辺形の 面積を もとめる 式は？', klSvg(320, VH, `<path d="M${X} ${Y + H} H${X + A} L${X + A + 40} ${Y} H${X + 40} Z" fill="#FFE6A8" stroke="${KL_OL}" stroke-width="2"/><line x1="${X + 40}" y1="${Y}" x2="${X + 40}" y2="${Y + H}" stroke="#E0402A" stroke-width="2" stroke-dasharray="5 4"/>${klT(X + A / 2, Y + H + 22, a + ' cm')}${klT(X + 45, Y + H / 2 + 5, h + ' cm', { c: '#E0402A', a: 'start', halo: 1 })}`), `${a} × ${h}`, [`${a} × ${h} ÷ 2`, `${a} ＋ ${h}`, `${a} × ${a}`], '平行四辺形 ＝ 底辺 × 高さ（ななめの 辺では ない）');
  const b = Math.max(2, a - RND(2, 4)); return klQ('この 台形の 面積を もとめる 式は？', klSvg(320, VH, `<path d="M${X} ${Y + H} H${X + A} L${X + (A + b * s) / 2} ${Y} H${X + (A - b * s) / 2} Z" fill="#E2D4FF" stroke="${KL_OL}" stroke-width="2"/><line x1="${X + (A - b * s) / 2}" y1="${Y}" x2="${X + (A - b * s) / 2}" y2="${Y + H}" stroke="#E0402A" stroke-width="2" stroke-dasharray="5 4"/>${klT(X + A / 2, Y - 4, b + ' cm')}${klT(X + A / 2, Y + H + 22, a + ' cm')}${klT(X + (A - b * s) / 2 + 5, Y + H / 2 + 5, h + ' cm', { c: '#E0402A', a: 'start', halo: 1 })}`), `(${b} ＋ ${a}) × ${h} ÷ 2`, [`${b} × ${a} × ${h} ÷ 2`, `(${b} ＋ ${a}) × ${h}`, `${b} ＋ ${a} × ${h} ÷ 2`], '台形 ＝ (上底 ＋ 下底) × 高さ ÷ 2'); };
GEN.zk_b6 = () => { const r = RND(2, 9), circ = Math.random() < .35, R = 56;
  const f = klSvg(320, 150, `<circle cx="160" cy="75" r="${R}" fill="#CDE8FF" stroke="${KL_OL}" stroke-width="2.5"/><circle cx="160" cy="75" r="3" fill="${KL_OL}"/><line x1="160" y1="75" x2="${160 + R}" y2="75" stroke="#E0402A" stroke-width="2.5"/>${klT(160 + R / 2, 68, r + ' cm', { c: '#E0402A', b: true })}`);
  return circ ? klQ(`この 円の まわりの 長さ（円周）を もとめる 式は？`, f, `${r} × 2 × 3.14`, [`${r} × ${r} × 3.14`, `${r} × 3.14`, `${r} × 2 ＋ 3.14`], '円周 ＝ 直径 × 3.14。直径は 半径の 2倍')
    : klQ(`この 円の 面積を もとめる 式は？`, f, `${r} × ${r} × 3.14`, [`${r} × 2 × 3.14`, `${r} × 3.14`, `${r} × ${r} × 2`], '円の 面積 ＝ 半径 × 半径 × 3.14（直径では ない）'); };
GEN.zk_b7 = () => { const a = RND(3, 9), b = RND(2, 7), c = RND(2, 6), s = 13, X = 70, Y = 40, W = a * s, D = b * 7, H = c * s;
  const f = klSvg(320, 160, `<path d="M${X} ${Y + D} h${W} v${H} h${-W} Z" fill="#FFE6A8" stroke="${KL_OL}" stroke-width="2"/><path d="M${X} ${Y + D} l${D} ${-D} h${W} l${-D} ${D} Z" fill="#FFF3D1" stroke="${KL_OL}" stroke-width="2"/><path d="M${X + W} ${Y + D} l${D} ${-D} v${H} l${-D} ${D} Z" fill="#F2CF86" stroke="${KL_OL}" stroke-width="2"/>`
    + klT(X + W / 2, Y + D + H + 20, a + ' cm') + klT(X + W + D / 2 + 26, Y + D + H - D / 2 + 6, b + ' cm') + klT(X - 26, Y + D + H / 2 + 5, c + ' cm'));
  return klQ('この 直方体の 体積を もとめる 式は？', f, `${a} × ${b} × ${c}`, [`${a} ＋ ${b} ＋ ${c}`, `${a} × ${b}`, `(${a} ＋ ${b}) × ${c}`], '直方体 ＝ たて × よこ × 高さ（底面積 × 高さ）'); };
GEN.zk_c3 = () => { const p = RND(3, 9) * 4, x = RND(3, 9), T = p * x;
  if (Math.random() < .5) return klQ(`1 m² あたり ${p}本の 花を うえます。${x} m² では 何本？`, klNl2(['花(本)', [[0, '0'], [1 / x, p], [1, '？']]], ['広さ(m²)', [[0, '0'], [1 / x, '1'], [1, x]]]), `${p} × ${x}`, [`${p} ÷ ${x}`, `${x} ÷ ${p}`, `${p} ＋ ${x}`], `1 m² あたりの ${x}倍 → ${p} × ${x}`);
  return klQ(`${x} m² の 花だんに ${T}本 うえました。1 m² あたり 何本？`, klNl2(['花(本)', [[0, '0'], [1 / x, '？'], [1, T]]], ['広さ(m²)', [[0, '0'], [1 / x, '1'], [1, x]]]), `${T} ÷ ${x}`, [`${x} ÷ ${T}`, `${T} × ${x}`, `${T} − ${x}`], `1 m² あたり ＝ 全体の 本数 ÷ 広さ → ${T} ÷ ${x}`); };
GEN.zk_c4 = () => { const v = RND(4, 12) * 5, t = RND(2, 5), D = v * t;
  if (Math.random() < .5) return klQ(`時速 ${v} km で ${t}時間 走ると、何 km 進む？`, klNl2(['道のり(km)', [[0, '0'], [1 / t, v], [1, '？']]], ['時間(時間)', [[0, '0'], [1 / t, '1'], [1, t]]]), `${v} × ${t}`, [`${v} ÷ ${t}`, `${t} ÷ ${v}`, `${v} ＋ ${t}`], '道のり ＝ 速さ × 時間');
  return klQ(`${D} km を ${t}時間で 走りました。時速 何 km？`, klNl2(['道のり(km)', [[0, '0'], [1 / t, '？'], [1, D]]], ['時間(時間)', [[0, '0'], [1 / t, '1'], [1, t]]]), `${D} ÷ ${t}`, [`${D} × ${t}`, `${t} ÷ ${D}`, `${D} − ${t}`], '速さ ＝ 道のり ÷ 時間（1時間あたりに 進む 道のり）'); };
GEN.zk_c5 = () => { const r = PK([.2, .3, .4, .6, .75, .8]), base = RND(2, 9) * 100, cmp = saN(saD(base * r, 2));
  if (Math.random() < .5) return klQ(`定員 ${base}人の 会場に、定員の ${r}倍の 人が 来ました。来た 人は 何人？`, klNl2(['人数(人)', [[0, '0'], [r, '？'], [1, base]]], ['割合', [[0, '0'], [r, r], [1, '1']]]), `${base} × ${r}`, [`${base} ÷ ${r}`, `${r} ÷ ${base}`, `${base} − ${r}`], 'くらべる量 ＝ もとに する量 × 割合');
  return klQ(`来た 人は ${cmp}人で、これは 定員の ${r}倍 でした。定員は 何人？`, klNl2(['人数(人)', [[0, '0'], [r, cmp], [1, '？']]], ['割合', [[0, '0'], [r, r], [1, '1']]]), `${cmp} ÷ ${r}`, [`${cmp} × ${r}`, `${r} ÷ ${cmp}`, `${cmp} − ${r}`], `もとに する量（1に あたる 量）を もとめる → □ × ${r} ＝ ${cmp} だから ${cmp} ÷ ${r}`); };
GEN.zk_c6 = () => { const [a, b] = PK([[2, 3], [3, 2], [1, 3], [3, 4], [2, 5], [4, 3]]), T = (a + b) * RND(2, 9) * 10;
  const parts = [...Array.from({ length: a }, (_, i) => [1, i === Math.floor(a / 2) ? '？' : '', '#FFC870']), ...Array.from({ length: b }, () => [1, '', '#A8D4FF'])];
  return klQ(`${T}円を 兄と 弟で ${a}：${b} に 分けます。兄（オレンジ）は 何円？`, klTape(parts, T + '円'), `${T} × ${a}/${a + b}`, [`${T} × ${a}/${b}`, `${T} ÷ ${a}/${a + b}`, `${T} × ${b}/${a + b}`], `全体は ${a} ＋ ${b} ＝ ${a + b}こ分。兄は その ${a}こ分 → ${T} × ${a}/${a + b}`); };
const ZK = { A2: 'zk_a2', A3: 'zk_a3', A5: 'zk_a5', A6: 'zk_a6', A7: 'zk_a7', A8: 'zk_a8', B5: 'zk_b5', B6: 'zk_b6', B7: 'zk_b7', C3: 'zk_c3', C4: 'zk_c4', C5: 'zk_c5', C6: 'zk_c6' };
UNITS.forEach(u => { if (ZK[u.id]) u.zk = [ZK[u.id]]; });
// やせい・ボスで 5問に 1問くらい 式と図
const zkPick = (u, k, n) => u && u.zk && n % 5 === 3 ? u.zk[0] : k;

// ---------- なぜ？（正解の あと、そう 考えた りゆうを えらぶ）----------
const klPlain = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
function whyMark(q) {
  if (!BT || !q || !q._u || !q._u.kore || q.trick || q.hard) return;
  BT.whyN = (BT.whyN || 0) + 1; if (BT.whyN % 2 === 0) BT.whyQ = q;
}
function whyAsk(q, done) {
  const u = q._u, others = (UNITS.some(x => x.id === u.id) ? UNITS.filter(x => x.id[0] === u.id[0] && x.id !== u.id) : [...JR.filter(x => x.id !== u.id), ...UNITS.filter(x => x.id[0] === 'A')]);
  const ok = klPlain(u.kore[0]), ng = shuf(others).map(x => klPlain(x.kore[0])).filter(x => x !== ok).slice(0, 2), opts = shuf([ok, ...ng]);
  const me = lead(), d = document.createElement('div'); d.className = 'kzmodal';
  const el = BT && BT.limit ? Date.now() - BT.t0 : 0, hold = el ? setInterval(() => { if (BT && BT.limit) BT.t0 = Date.now() - el; }, 200) : 0;   // ちょうせんの 時間を 止める
  d.innerHTML = `<div class="kzbox klwhy"><div class="klwh">${monSvg(me, S.mons[me].st, { size: 56, wear: S.mons[me].wear })}<b>せいかい！ どう 考えて とけた？</b></div>
    <div class="sub">いまの 問題で つかった 考え方を えらぼう</div>${opts.map((o, i) => `<button class="klopt" data-i="${i}">${fr(esc(o))}</button>`).join('')}<div class="klres"></div></div>`;
  document.body.appendChild(d);
  d.querySelectorAll('.klopt').forEach(b => b.onclick = () => {
    if (d.dataset.done) return; d.dataset.done = 1; const hit = opts[+b.dataset.i] === ok;
    d.querySelectorAll('.klopt').forEach(x => { if (opts[+x.dataset.i] === ok) x.classList.add('ok'); else if (x === b) x.classList.add('ng'); });
    if (hit && BT) BT.combo++;
    const s = us(u.id); s.why = s.why || [0, 0]; s.why[1]++; if (hit) s.why[0]++;
    d.querySelector('.klres').innerHTML = `${hit ? '<b style="color:#2E9E4A">そのとおり！ ひっさつわざ ゲージ ＋1</b>' : '<b style="color:#E0402A">この 単元の こつは みどりの 考え方だよ</b>'}<button class="btn y" style="width:100%;margin-top:8px">つぎへ ▶</button>`;
    sfx(hit ? 'sp' : 'miss');
    d.querySelector('.klres .btn').onclick = () => { if (hold) clearInterval(hold); d.remove(); save(); done(); };
  });
}

// ---------- おたすけ道具 ----------
const TOOL_KUKU = () => `<table class="kltb kuku"><tr><th>×</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<th>${i}</th>`).join('')}</tr>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(a => `<tr><th>${a}</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(b => `<td>${a * b}</td>`).join('')}</tr>`).join('')}</table>`;
const TOOL_NL = () => { let b = ''; for (let i = 0; i <= 100; i++) { const x = 12 + i * 2.96, big = i % 10 === 0, mid = i % 5 === 0; b += `<line x1="${x}" y1="${big ? 22 : mid ? 28 : 31}" x2="${x}" y2="40" stroke="${KL_OL}" stroke-width="${big ? 2 : 1}"/>`; if (big) b += klT(x, 58, i === 0 ? '0' : i === 100 ? '1' : (i / 100).toFixed(1), { s: 12 }); }
  return klSvg(320, 66, `<line x1="12" y1="40" x2="308" y2="40" stroke="${KL_OL}" stroke-width="2"/>${b}`) + '<div class="sub">1目もり ＝ 0.01、5目もり ＝ 0.05、10目もり ＝ 0.1</div>'; };
const TOOL_FR = () => { const ds = [1, 2, 3, 4, 5, 6, 8, 10, 12], cols = ['#FFB3A8', '#FFD08A', '#FFF08A', '#C7EBC9', '#A8E0E0', '#A8D4FF', '#C9B8FF', '#F2B8E8', '#E0E0E0'];
  return `<div class="klfw">${ds.map((d, j) => `<div class="klfr">${Array.from({ length: d }, () => `<i style="background:${cols[j]}">${d === 1 ? '1' : fr('1/' + d)}</i>`).join('')}</div>`).join('')}</div><div class="sub">たての 線を そろえて 見ると 大きさを くらべられる（1/2 ＝ 2/4 ＝ 3/6）</div>`; };
const TOOL_UNIT = () => `<table class="kltb"><tr><th>k</th><th>h</th><th>da</th><th>（もと）</th><th>d</th><th>c</th><th>m</th></tr><tr><td>1000倍</td><td>100倍</td><td>10倍</td><td>1</td><td>1/10</td><td>1/100</td><td>1/1000</td></tr>
  <tr><td>km</td><td></td><td></td><td>m</td><td></td><td>cm</td><td>mm</td></tr><tr><td>kg</td><td></td><td></td><td>g</td><td></td><td></td><td>mg</td></tr><tr><td>kL</td><td></td><td></td><td>L</td><td>dL</td><td></td><td>mL</td></tr></table>
  <div class="klul">1 m² ＝ 10000 cm²　1 a ＝ 100 m²　1 ha ＝ 10000 m²<br>1 L ＝ 1000 cm³　1 m³ ＝ 1000 L<br>1時間 ＝ 60分 ＝ 3600秒　1分 ＝ 60秒</div>`;
const TOOL_KOSHIKI = () => `<div class="klul">長方形 ＝ たて × よこ<br>正方形 ＝ 1辺 × 1辺<br>平行四辺形 ＝ 底辺 × 高さ<br>三角形 ＝ 底辺 × 高さ ÷ 2<br>台形 ＝ (上底 ＋ 下底) × 高さ ÷ 2<br>ひし形 ＝ 対角線 × 対角線 ÷ 2<br>円 ＝ 半径 × 半径 × 3.14　円周 ＝ 直径 × 3.14<br>直方体 ＝ たて × よこ × 高さ<br>角柱・円柱 ＝ 底面積 × 高さ</div>`;
const TOOLS = { kuku: ['九九の 表', TOOL_KUKU], nl: ['数直線', TOOL_NL], fr: ['分数の 図', TOOL_FR], unit: ['単位の 表', TOOL_UNIT], kos: ['公式カード', TOOL_KOSHIKI] };
const TOOL_U = { A1: ['nl'], A2: ['fr', 'nl'], A3: ['nl'], A4: ['fr', 'kuku'], A5: ['kuku'], A6: ['kuku', 'nl'], A7: ['fr', 'kuku'], A8: ['kuku'], A9: ['kuku'], A10: ['nl'],
  B4: ['kuku'], B5: ['kos', 'kuku'], B6: ['kos', 'kuku'], B7: ['kos', 'kuku', 'unit'], C1: ['unit'], C2: ['kuku'], C3: ['kuku', 'unit'], C4: ['unit', 'kuku'], C5: ['nl', 'kuku'], C6: ['fr', 'kuku'], D2: ['kuku'] };
const toolBtn = q => BT && BT.toolOK && q && !BT.wait && q._u && TOOL_U[q._u.id] ? `<button class="hintb kltool" onclick="toolOpen()">📐 どうぐ</button>` : '';
function toolOpen(k) {
  const q = BT && BT.q; if (!q || !q._u) return; const ks = TOOL_U[q._u.id] || []; k = k || ks[0];
  if (!BT.toolUsed) { BT.toolUsed = true; const s = us(q._u.id); s.hn = (s.hn || 0) + 1; s.tl = (s.tl || 0) + 1; save(); }
  const old = $('.kzmodal.kltm'); if (old) old.remove();
  const d = document.createElement('div'); d.className = 'kzmodal kltm';
  d.innerHTML = `<div class="kzbox kltbox"><div class="kltabs">${ks.map(x => `<button class="${x === k ? 'on' : ''}" onclick="toolOpen('${x}')">${TOOLS[x][0]}</button>`).join('')}</div><div class="kltb-w">${TOOLS[k][1]()}</div><button class="btn wh" style="width:100%" onclick="this.closest('.kzmodal').remove()">とじる</button></div>`;
  d.onclick = e => { if (e.target === d) d.remove(); };
  document.body.appendChild(d);
}

// ---------- まとめテスト（10問・ヒントなし・さいごに 答え合わせ）----------
let TS = null;
function testMake(u) {
  const pk = a => a && a.length ? PK(a) : null, out = [], seen = new Set();
  const plan = [...Array(3).fill(u.easy), ...Array(5).fill(u.norm), u.zk || u.norm, GEN[u.hard] ? [u.hard] : (u.chal && u.chal.length ? u.chal : u.norm)];
  for (const pool of plan) { let q = null; for (let t = 0; t < 6; t++) { const k = pk(pool); q = Object.assign(GEN[k](), { _u: u }); if (!seen.has(q.q)) break; } seen.add(q.q); delete q.hard; out.push(q); }
  return out;
}
function testStart(id) {
  const u = U(id); if (!u) return; window.scrollTo(0, 0);
  TS = { id, u, qs: testMake(u), i: 0, ok: [], ans: [] }; testDraw();
}
function testDraw() {
  const q = TS.qs[TS.i];
  BT = { q, wait: false, ngs: false, test: true, answer: testAns }; inReset(q);
  $('#app').innerHTML = `<div class="scr kltest"><div class="kltop"><button class="btn wh" style="padding:4px 14px;font-size:15px" onclick="testQuit()">やめる</button><b>まとめテスト</b><span>${TS.i + 1} / ${TS.qs.length}</span></div>
    <div class="klsheet"><div class="klun">${esc(TS.u.name)}</div><div class="klno">${TS.i + 1}</div><div class="klqq">${fr(q.q)}</div></div>
    <div id="inp">${inHtml(q)}</div><p class="sub" style="text-align:center">こたえ合わせは さいごに まとめて するよ</p></div>`;
}
function testAns(ok, q) {
  const dom = q._u && UNITS.includes(q._u) ? q._u.id[0] : 'A'; rec(dom, ok);
  TS.ok.push(ok); TS.ans.push(BT.lastAns); BT.wait = true; TS.i++;
  if (TS.i < TS.qs.length) return testDraw();
  testEnd();
}
function testQuit() { if (!confirm('テストを やめる？（ここまでの 答えは のこらない）')) return; const id = TS.id; TS = null; BT = null; testBack(id); }
const testBack = id => JR.some(x => x.id === id) ? jrScreen() : unitScreen(id);
function testEnd() {
  BT = null; const n = TS.ok.filter(Boolean).length, sc = n * 10, s = us(TS.id), first = !(s.test >= 80), me = lead(), out = [];
  s.test = Math.max(s.test || 0, sc); s.testN = (s.testN || 0) + 1; s.last = today();
  const exp = n * 3; giveExp(me, exp); out.push(`✨ けいけんち +${exp}`);
  if (sc >= 80 && first) { S.coin = coinS() + 20; out.push('🪙 はじめての 80点いじょう！ カズコイン +20'); }
  save(); sfx(sc >= 80 ? 'win' : 'go');
  const stamp = sc === 100 ? 'はなまる' : sc >= 80 ? 'よくできました' : sc >= 50 ? 'もうすこし' : 'がんばろう';
  const ansShow = a => a == null ? '' : Array.isArray(a) ? a.join(' ： ') : fr(String(a));
  $('#app').innerHTML = `<div class="scr kltest"><div class="kltop"><span></span><b>まとめテスト けっか</b><span></span></div>
    <div class="klsheet klres2"><div class="klun">${esc(TS.u.name)}</div><div class="klscore">${sc}<small>点</small></div><div class="klstamp${sc === 100 ? ' hana' : ''}">${stamp}</div>
      <div class="sub">${out.join('<br>')}${n < 10 ? '<br>まちがえた 問題は 苦手道場に 入ったよ。' : ''}</div></div>
    ${TS.qs.map((q, i) => `<div class="klsheet klrow"><div class="klmk ${TS.ok[i] ? 'o' : 'x'}">${TS.ok[i] ? '○' : '✓'}</div><div class="klno">${i + 1}</div><div class="klqq sm">${fr(q.q)}</div>
      ${TS.ok[i] ? `<div class="klok">こたえ ${fr(ansText(q))}</div>` : `<div class="klng">あなたの こたえ ${ansShow(TS.ans[i])}<br>正しい こたえ <b>${fr(ansText(q))}</b>${q.h ? `<div class="klh">💡 ${fr(q.h)}</div>` : ''}</div>`}</div>`).join('')}
    <button class="btn y" style="width:100%;height:64px;font-size:22px;margin-top:10px" onclick="testStart('${TS.id}')">もう いちど テスト</button>
    <button class="btn wh" style="width:100%;margin-top:8px" onclick="testBack('${TS.id}')">もどる</button></div>`;
  window.scrollTo(0, 0);
}
const testCard = id => { const s = us(id), open = s.easy > 0;
  return `<button class="uprep${s.test >= 80 ? ' done' : ''}" onclick="${open ? `testStart('${id}')` : `toast('STAGE 1を クリアすると うけられる')`}"><span>${art(open ? 'check' : 'lock', 44)}</span><b>まとめテスト（10もん）</b><small>${s.test != null ? `さいこう ${s.test}点${s.test === 100 ? ' 💮' : ''}` : open ? 'ヒントなし。こたえ合わせは さいごに' : 'STAGE 1を クリアすると ひらく'}</small></button>`; };

// ---------- 中学の 島（でんどういりの あと）----------
const jrN = () => RND(1, 9) * (Math.random() < .5 ? -1 : 1);
const jrS = n => n < 0 ? `(−${-n})` : `(＋${n})`;
const jrA = n => String(n);   // 答え（−は 半かく）
const jrNeg = (q, a, h) => ({ q, a: jrA(a), h, u: '', neg: true });
GEN.j1_line = () => { const n = RND(-6, 6); let b = ''; for (let i = -6; i <= 6; i++) { const x = 160 + i * 23; b += `<line x1="${x}" y1="${i === 0 ? 26 : 32}" x2="${x}" y2="46" stroke="${KL_OL}" stroke-width="${i === 0 ? 2.5 : 1.5}"/>`; if (i % 2 === 0) b += klT(x, 66, i < 0 ? '−' + -i : i, { s: 13 }); }
  return jrNeg(`<div class="klq">↓の 点が さす 数は？</div>${klSvg(320, 74, `<line x1="10" y1="40" x2="310" y2="40" stroke="${KL_OL}" stroke-width="2"/>${b}<path d="M${160 + n * 23} 22 l-7 -12 h14 z" fill="#E0402A"/>`)}`, n, '0より 左は −（マイナス）。0から 何目もり はなれて いるか 数える'); };
GEN.j1_cmp = () => { let a = RND(1, 9), b = RND(1, 9); while (b === a) b = RND(1, 9); const A = -a, B = Math.random() < .5 ? -b : b, big = Math.max(A, B), f = x => x < 0 ? '−' + -x : '＋' + x;
  return { q: `<div class="klq">${f(A)} と ${f(B)}、大きいのは どっち？</div>`, t: 'choice', o: shuf([f(A), f(B)]), a: f(big), h: '数直線で 右に ある ほうが 大きい。−どうしは 0に 近い ほうが 大きい', u: '' }; };
GEN.j1_temp = () => { const t = RND(1, 9), d = RND(2, 12), now = t - d; return jrNeg(`<div class="klq">いまの 気温は ${t}℃。夜に なって ${d}℃ 下がりました。夜の 気温は 何℃？</div>`, now, `${t} − ${d} ＝ ${now}。0℃より 下は −`); };
GEN.j1_add = () => { const a = jrN(), b = jrN(); return jrNeg(`<div class="dq">${jrS(a)} ＋ ${jrS(b)} ＝</div>`, a + b, '同じ 符号 → たして 符号は そのまま。ちがう 符号 → 大きい ほうから 小さい ほうを ひいて、大きい ほうの 符号'); };
GEN.j1_sub = () => { const a = jrN(), b = jrN(); return jrNeg(`<div class="dq">${jrS(a)} − ${jrS(b)} ＝</div>`, a - b, 'ひき算は ひく 数の 符号を かえて たし算に する（− (−3) は ＋3）'); };
GEN.j1_mul = () => { const a = jrN(), b = jrN(); return jrNeg(`<div class="dq">${jrS(a)} × ${jrS(b)} ＝</div>`, a * b, '符号が 同じ → ＋、ちがう → −。数の 部分は ふつうに かける'); };
GEN.j2_val = () => { const x = RND(2, 9), a = RND(2, 6), b = RND(1, 9); return { q: `<div class="klq">x ＝ ${x} の とき、${a}x ＋ ${b} の 値は？</div>`, a: String(a * x + b), h: `${a}x は ${a} × x の こと → ${a} × ${x} ＋ ${b}`, u: '' }; };
GEN.j2_rule = () => { const a = RND(2, 9), v = PK(['x', 'a', 'y']); return { q: `<div class="klq">${v} × ${a} を、文字の 式の きまりで 書くと？</div>`, t: 'choice', o: shuf([`${a}${v}`, `${v}${a}`, `${a}＋${v}`]), a: `${a}${v}`, h: '× は はぶいて、数を 文字の 前に 書く', u: '' }; };
GEN.j2_word = () => { const k = RND(3, 8); return { q: `<div class="klq">1こ a円の パンを ${k}こ 買った ときの 代金は？</div>`, t: 'choice', o: shuf([`${k}a 円`, `(a ＋ ${k}) 円`, `a/${k} 円`]), a: `${k}a 円`, h: `a円が ${k}こ → a × ${k} ＝ ${k}a`, u: '' }; };
GEN.j2_like = () => { const a = RND(2, 7); let b = RND(2, 7); while (a + b === a * b) b = RND(3, 7); return { q: `<div class="klq">${a}x ＋ ${b}x を 計算すると？</div>`, t: 'choice', o: shuf([`${a + b}x`, `${a * b}x`, `${a + b}x²`]), a: `${a + b}x`, h: `x が ${a}こ と ${b}こ → あわせて ${a + b}こ`, u: '' }; };
GEN.j2_eq = () => { const x = RND(2, 9), a = RND(2, 6), b = RND(1, 12), c = a * x + b; return { q: `<div class="klq">${a}x ＋ ${b} ＝ ${c} の とき、x は？</div>`, a: String(x), h: `りょうほうから ${b} を ひく → ${a}x ＝ ${c - b}。${a} で わる → x ＝ ${x}`, u: '' }; };
GEN.j2_eq2 = () => { const x = RND(3, 12), b = RND(2, 9), c = x - b; return jrNeg(`<div class="klq">x − ${b} ＝ ${c < 0 ? '−' + -c : c} の とき、x は？</div>`, x, `りょうほうに ${b} を たす → x ＝ ${c} ＋ ${b}`); };
const JR = [
  { id: 'J1', name: '正負の数', mon: 'zero', grade: '中学1年',
    kore: ['0より 小さい 数は <b>−（マイナス）</b>を つけて 表す。数直線で <b>右に ある ほど 大きい</b>。', 'ひき算は ひく 数の 符号を かえて たし算に。かけ算は 符号が 同じなら ＋、ちがえば −。'],
    rei: ['(−3) ＋ (＋5) ＝', ['ちがう 符号 → 5 − 3 ＝ 2', '大きい ほう（＋5）の 符号 → ＋2'], '2'],
    easy: ['j1_line', 'j1_cmp', 'j1_temp'], norm: ['j1_add', 'j1_sub', 'j1_mul'] },
  { id: 'J2', name: '文字と式', mon: 'ikori', grade: '中学1年',
    kore: ['<b>× は はぶいて</b>、数を 文字の 前に 書く（x × 3 → 3x）。', '方程式は <b>りょうほうに 同じ ことを して</b> x だけに する。'],
    rei: ['2x ＋ 3 ＝ 11 の とき x は？', ['りょうほうから 3 を ひく → 2x ＝ 8', 'りょうほうを 2 で わる → x ＝ 4'], '4'],
    easy: ['j2_val', 'j2_rule', 'j2_word'], norm: ['j2_like', 'j2_eq', 'j2_eq2'] },
];
function jrCard() {
  if (!S.hof) return `<button class="bigc lock klj"><span class="bge">${art('lock', 64)}</span><span class="bgt"><b>中学の 島</b><small>でんどういり すると ひらく</small></span><span class="bga"></span></button>`;
  const n = JR.filter(u => us(u.id).norm).length;
  return `<button class="bigc klj" onclick="jrScreen()"><span class="bge">${art('book', 64)}</span><span class="bgt"><b>中学の 島</b><small>中学1年の 入り口　ボス ${n} / ${JR.length}</small></span><span class="bga">▶</span></button>`;
}
function jrScreen() {
  window.scrollTo(0, 0); BT = null; TS = null;
  const card = u => { const s = us(u.id), k = u.mon;
    const st = (kind, no, nm, est, open, cnt) => `<button class="stg${open ? '' : ' lock'}${cnt ? ' clr' : ''}" style="--sc:${no === 1 ? '#3DBE4E' : '#F0643C'}" onclick="${open ? `jrBattle('${u.id}','${kind}')` : `toast('STAGE 1を クリアしよう')`}">
      <span class="sno">STAGE<b>${no}</b></span><span class="sen">${cnt || seenForm(k, est) ? monSvg(k, est, { size: 64 }) : '<i class="sq">？</i>'}</span>
      <span class="sbody"><b>${nm}</b><span class="spz">${no === 1 ? '🪙 はじめて かつと 30' : '🪙60 💎かけら'}</span></span><span class="sgo">${open ? (cnt ? `<i class="scl">CLEAR</i>${'★'.repeat(no)}` : '▶') : art('lock', 34)}</span></button>`;
    return `<div class="card kljc"><b class="kljt">${u.name}</b><small class="sub">${u.grade}の ないよう</small>
      <button class="uprep${s.seen ? ' done' : ''}" onclick="jrKai('${u.id}')"><span>${art('scroll', 44)}</span><b>さくせんを たてる</b><small>${s.seen ? '✔ よんだ' : 'まずは ここから！'}</small></button>
      ${st('easy', 1, 'やせい', 0, true, s.easy)}${st('norm', 2, 'ボス', 1, s.easy > 0, s.norm)}${testCard(u.id)}</div>`; };
  $('#app').innerHTML = `<div class="scr kljbg">${head('中学の 島', 'mapScreen()')}
    <div class="card" style="text-align:center"><b>でんどういり おめでとう！</b><div class="sub">ここは 中学1年の 入り口。小学校の 算数が つかえるか ためして みよう。<br>答えが − の ときは キーの「−」を おす。</div></div>
    ${JR.map(card).join('')}</div>`;
}
function jrKai(id) {
  const u = U(id), s = us(id); if (!s.seen) { s.seen = 1; save(); } window.scrollTo(0, 0);
  $('#app').innerHTML = `<div class="scr kljbg">${head(u.name + 'の さくせん', 'jrScreen()')}
    <div class="card">${u.kore.map(k => `<p>📌 ${k}</p>`).join('')}</div>
    <div class="card"><b>れいだい</b><p style="font-size:20px">${fr(u.rei[0])}</p>${u.rei[1].map((x, i) => `<p>${i + 1}. ${fr(x)}</p>`).join('')}<p>こたえ <b>${fr(u.rei[2])}</b></p></div>
    <button class="btn y" style="width:100%;height:64px;font-size:22px" onclick="jrBattle('${id}','easy')">やせいに いどむ ▶</button></div>`;
}
function jrBattle(id, kind) {
  const u = U(id), key = u.mon, est = kind === 'easy' ? 0 : 1, [enMax, meBase] = LIFE[kind], enName = kind === 'easy' ? `やせいの ${monName(key, 0)}` : `ボスの ${monName(key, 1)}`, gens = kind === 'easy' ? u.easy : u.norm;
  let qi = 0;
  battleCore({ kind, uid: id, dom: 'A', title: `🎓 ${u.name}　${KIND[kind]}`, boss: kind === 'norm', hint: kind === 'easy', spOnce: kind === 'norm',
    enemies: [{ key, st: est, type: 'N', hp: enMax, name: kind === 'easy' ? enName : monName(key, est), lv: [12, 24][est], rank: est + 2 }], vsName: enName,
    meHp: meBase, bonus: 0, expQ: kind === 'easy' ? 6 : 9, winExp: kind === 'easy' ? 30 : 60, stars: est + 1,
    gen: () => Object.assign(GEN[gens[qi++ % gens.length]](), { _u: u }), hard: null, trick: null,
    intro: kind === 'easy' ? `${enName}が とびだしてきた！` : `${enName}が たちはだかった！`, chip3: kind === 'easy' ? '💡 ヒント<br>あり' : '🎓 中学の<br>ボス',
    winMsg: `${enName}を たおした！`, retry: `jrBattle('${id}','${kind}')`, back: 'jrScreen()', backLabel: '中学の 島へ ▶', loseTip: '「さくせん」で こつを 見なおして、もう いちど！',
    onWin: out => { const s = us(id); s.last = today();
      if (kind === 'easy') { if (!s.easy) { S.coin = coinS() + 30; out.push('🪙<br>カズコイン<br>+30'); } s.easy++; }
      else { if (!s.norm) { S.coin = coinS() + 60; out.push('🪙<br>カズコイン<br>+60'); const t = ['A', 'B', 'C', 'D'].sort((a, b) => S.kakera[a] - S.kakera[b])[0]; S.kakera[t]++; out.push(`${gem(t)}<br>${TYPES[t].kakera}`); } s.norm++; }
      return null; } });
}
