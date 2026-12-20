// ===== カズモン：グラフを 見て 読み取る 問題（D1・D2）と、ほかの 単元の 問題パターンの 追加（第20版）=====
//  公開されている 都道府県の 練習プリント（東京・長野・宮城・埼玉・岐阜など）の「問題の 種類」を 参考に した。問題文は 写していない。
const GW = 300;
const gsvg = (h, body) => `<div class="gfig"><svg viewBox="0 0 ${GW} ${h}" width="100%" style="max-width:340px" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">${body}</svg></div>`;
const gtx = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 11}" text-anchor="${o.a || 'middle'}" fill="${o.c || '#2A3150'}"${o.b ? ' font-weight="700"' : ''}>${t}</text>`;
const GCOL = ['#4F8BFF', '#FF8A3D', '#3DBE8B', '#B46CFF', '#F2C94C', '#9AA3BC'];
// たての じく（step ごとに 目もり、5目もりごとに 数字）
function gaxis(maxV, step, x0, x1, y0, y1, unit) {
  const nT = Math.ceil(maxV / step / 5) * 5, top = nT * step, Y = v => y1 - (y1 - y0) * v / top; let s = '';
  for (let i = 0; i <= nT; i++) { const y = Y(i * step), b = i % 5 === 0; s += `<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" stroke="${b ? '#9AA3BC' : '#DDE2EE'}" stroke-width="${b ? 1 : .7}"/>`; if (b) s += gtx(x0 - 4, y + 4, i * step, { a: 'end', fs: 10 }); }
  s += `<line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="#2A3150"/>` + gtx(x0 - 4, y0 - 6, `（${unit}）`, { a: 'end', fs: 9 });
  return { s, Y };
}
function barG(cats, vals, step, unit) {
  const x0 = 40, x1 = 292, y0 = 18, y1 = 150, { s, Y } = gaxis(Math.max(...vals), step, x0, x1, y0, y1, unit), w = (x1 - x0) / cats.length;
  return gsvg(172, s + cats.map((c, i) => `<rect x="${x0 + i * w + w * .2}" y="${Y(vals[i])}" width="${w * .6}" height="${y1 - Y(vals[i])}" fill="${GCOL[0]}"/>${gtx(x0 + i * w + w / 2, 166, c)}`).join(''));
}
function lineG(cats, vals, step, unit, base = 0) {
  const x0 = 40, x1 = 292, y0 = 18, y1 = 150, v2 = vals.map(v => v - base), { s, Y } = gaxis(Math.max(...v2), step, x0, x1, y0, y1, unit), w = (x1 - x0) / cats.length;
  const lab = base ? s.replace(/>(\d+)<\/text>/g, (m, n) => `>${+n + base}</text>`) : s;
  const pts = v2.map((v, i) => [x0 + i * w + w / 2, Y(v)]);
  return gsvg(172, lab + `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${GCOL[1]}" stroke-width="2.5"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${GCOL[1]}"/>`).join('') + cats.map((c, i) => gtx(x0 + i * w + w / 2, 166, c, { fs: 10 })).join(''));
}
function bandG(items, label) {   // items: [名前, %]
  const x0 = 10, x1 = 290, y0 = 26, h = 34, X = p => x0 + (x1 - x0) * p / 100; let s = '', acc = 0;
  items.forEach(([n, p], i) => { s += `<rect x="${X(acc)}" y="${y0}" width="${X(acc + p) - X(acc)}" height="${h}" fill="${GCOL[i % GCOL.length]}" stroke="#fff"/>` + (X(acc + p) - X(acc) >= 40 ? gtx((X(acc) + X(acc + p)) / 2, y0 + 21, n, { fs: 10, c: '#fff', b: 1 }) : ''); acc += p; });
  for (let i = 0; i <= 20; i++) { const x = X(i * 5), b = i % 2 === 0; s += `<line x1="${x}" x2="${x}" y1="${y0 + h}" y2="${y0 + h + (b ? 7 : 4)}" stroke="#2A3150" stroke-width=".8"/>`; if (i % 4 === 0) s += gtx(x, y0 + h + 18, i * 5, { fs: 9 }); }
  return gsvg(104, (label ? gtx(x0, 16, label, { a: 'start', fs: 11, b: 1 }) : '') + s + glegend(items, 100));
}
function pieG(items) {
  const cx = 150, cy = 92, r = 70; let s = '', acc = 0; const P = (p, rr) => [cx + rr * Math.sin(2 * Math.PI * p / 100), cy - rr * Math.cos(2 * Math.PI * p / 100)];
  items.forEach(([n, p], i) => { const [ax, ay] = P(acc, r), [bx, by] = P(acc + p, r), [lx, ly] = P(acc + p / 2, r * .62);
    s += `<path d="M${cx},${cy} L${ax},${ay} A${r},${r} 0 ${p > 50 ? 1 : 0} 1 ${bx},${by} Z" fill="${GCOL[i % GCOL.length]}" stroke="#fff"/>` + (p >= 15 ? gtx(lx, ly + 4, n, { fs: 10, c: '#fff', b: 1 }) : ''); acc += p; });
  for (let i = 0; i < 20; i++) { const [a1, b1] = P(i * 5, r), [a2, b2] = P(i * 5, r + (i % 2 ? 4 : 8)); s += `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="#2A3150" stroke-width=".8"/>`; if (i % 2 === 0) { const [tx, ty] = P(i * 5, r + 17); s += gtx(tx, ty + 3, i * 5, { fs: 8 }); } }
  return gsvg(204, s + glegend(items, 200));
}
function histG(lo, wd, counts, unit, step = 1) {   // lo 以上 lo+wd 未満 …
  const x0 = 36, x1 = 292, y0 = 18, y1 = 146, { s, Y } = gaxis(Math.max(...counts), step, x0, x1, y0, y1, '人'), w = (x1 - x0) / counts.length;
  return gsvg(176, s + counts.map((c, i) => `<rect x="${x0 + i * w}" y="${Y(c)}" width="${w}" height="${y1 - Y(c)}" fill="${GCOL[2]}" stroke="#fff"/>`).join('') + counts.concat([0]).map((_, i) => gtx(x0 + i * w, 160, lo + i * wd, { fs: 9 })).join('') + gtx(x1, 173, `（${unit}）`, { a: 'end', fs: 9 }));
}
function dotG(xs, lo, hi, unit) {
  const x0 = 16, x1 = 284, n = hi - lo, X = v => x0 + (x1 - x0) * (v - lo) / n, cnt = {}; let s = `<line x1="${x0}" x2="${x1}" y1="120" y2="120" stroke="#2A3150"/>`;
  for (let v = lo; v <= hi; v++) s += `<line x1="${X(v)}" x2="${X(v)}" y1="117" y2="123" stroke="#2A3150"/>` + gtx(X(v), 136, v, { fs: 9 });
  xs.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; s += `<circle cx="${X(v)}" cy="${120 - 9 * cnt[v]}" r="4" fill="${GCOL[0]}"/>`; });
  return gsvg(150, s + gtx(x1 + 14, 148, `（${unit}）`, { a: 'end', fs: 9 }));
}
const glegend = (items, y) => items.map(([n], i) => `<rect x="${8 + i * 58}" y="${y - 9}" width="10" height="10" rx="2" fill="${GCOL[i % GCOL.length]}"/>` + gtx(21 + i * 58, y, n, { a: 'start', fs: 10 })).join('');
const pick3 = (ok, pool) => shuf([ok, ...shuf(pool.filter(x => x !== ok)).slice(0, 2)]);

// ---- D1 グラフの 読み取り ----
const BARSET = [['すきな スポーツ', ['サッカー', 'やきゅう', 'バスケ', 'すいえい', 'テニス'], '人'], ['すきな くだもの', ['いちご', 'みかん', 'りんご', 'ぶどう', 'もも'], '人'], ['図書室で かりた 本', ['物語', '図かん', 'でんき', 'まんが', 'し'], 'さつ']];
const pieItems = () => { const names = shuf(['犬', 'ねこ', '鳥', '魚', 'うさぎ']).slice(0, 4); let ps; do { ps = [RND(6, 9), RND(3, 6), RND(2, 4), RND(2, 3)].map(x => x * 5); } while (ps.reduce((a, b) => a + b, 0) >= 95 || new Set(ps).size < 4);
  ps.sort((a, b) => b - a); const it = names.map((n, i) => [n, ps[i]]); it.push(['その他', 100 - ps.reduce((a, b) => a + b, 0)]); return it; };
Object.assign(GEN, {
  D1_g1() { const [t, cats, u] = PK(BARSET), step = PK([2, 5]), vals = cats.map(() => RND(1, 9) * step), i = RND(0, 4);
    return hq(`${t}（ぼうグラフ）${barG(cats, vals, step, u)}「${cats[i]}」は 何${u}？`, vals[i], `たての 1目もりは ${step}${u}。目もりを 数えて 読む。`, u); },
  D1_g2() { const [t, cats, u] = PK(BARSET), step = PK([2, 5, 10]); let vals; do { vals = cats.map(() => RND(1, 9) * step); } while (new Set(vals).size < 5);
    const mx = vals.indexOf(Math.max(...vals)), mn = vals.indexOf(Math.min(...vals));
    return hq(`${t}（ぼうグラフ）${barG(cats, vals, step, u)}いちばん 多い ものは、いちばん 少ない ものより 何${u} 多い？`, vals[mx] - vals[mn], `${cats[mx]} ${vals[mx]}${u}、${cats[mn]} ${vals[mn]}${u}。1目もり ${step}${u}。`, u); },
  D1_g3() { const [t, cats, u] = PK(BARSET), step = PK([2, 5, 10, 20]), vals = cats.map(() => RND(1, 9) * step);
    return hq(`${t}（ぼうグラフ）${barG(cats, vals, step, u)}たての じくの 1目もりは 何${u}？`, step, `数字が 書いてある 目もり（${5 * step}${u}）までに 5目もり ある。`, u); },
  D1_g4() { const M = ['4月', '5月', '6月', '7月', '8月', '9月', '10月'], base = PK([0, 10]); let v; do { v = [RND(12, 16)]; for (let i = 1; i < 7; i++) v.push(i < 4 ? v[i - 1] + RND(1, 6) : v[i - 1] - RND(-1, 5)); } while (Math.max(...v) > base + 30 || Math.min(...v) <= base);
    const i = RND(0, 6); return hq(`1年間の 気温（折れ線グラフ）${lineG(M, v, 1, '℃', base)}${M[i]}の 気温は 何℃？`, v[i], base ? `たての じくは ${base}℃から はじまって いる。1目もり 1℃。` : '1目もり 1℃。', '℃'); },
  D1_g5() { const M = ['4月', '5月', '6月', '7月', '8月', '9月']; let v, d; do { v = [RND(10, 15)]; for (let i = 1; i < 6; i++) v.push(v[i - 1] + RND(-1, 7)); d = v.slice(1).map((x, i) => x - v[i]); } while (d.filter(x => x === Math.max(...d)).length > 1 || Math.max(...v) > 30);
    const k = d.indexOf(Math.max(...d)), o = M.slice(0, 5).map((m, i) => `${m}と ${M[i + 1]}の 間`);
    return hc(`気温の 変わり方（折れ線グラフ）${lineG(M, v, 1, '℃')}上がり方が いちばん 大きいのは？`, pick3(o[k], o), o[k], '線の かたむきが いちばん 急な ところ。'); },
  D1_g6() { const it = pieItems(), i = RND(0, 3), band = Math.random() < .5;
    return hq(`かっている ペット（${band ? '帯' : '円'}グラフ）${band ? bandG(it) : pieG(it)}「${it[i][0]}」は 全体の 何%？`, it[i][1], band ? '下の 目もり 1つは 5%。左はしからの 長さを 読む。' : 'まわりの 目もり 1つは 5%。', '%'); },
  D1_g7() { const it = pieItems(), i = RND(0, 3), N = PK([40, 60, 80, 120, 200]); if ((N * it[i][1]) % 100) return GEN.D1_g7();
    return hq(`${N}人に 聞いた かっている ペット（円グラフ）${pieG(it)}「${it[i][0]}」は 何人？`, N * it[i][1] / 100, `「${it[i][0]}」は ${it[i][1]}%。${N} × ${it[i][1] / 100}。`, '人'); },
  D1_g8() { let it, a, b; do { it = pieItems(); a = 0; b = RND(1, 3); } while (it[a][1] % it[b][1]);
    return hq(`かっている ペット（帯グラフ）${bandG(it)}「${it[a][0]}」は「${it[b][0]}」の 何倍？`, it[a][1] / it[b][1], `${it[a][1]}% ÷ ${it[b][1]}%。`, '倍'); },
  D1_g9() { const p = PK([20, 25, 30, 40]), NA = PK([200, 300, 400]), NB = PK([150, 250, 500]), o = ['A小の ほうが 多い', 'B小の ほうが 多い', '同じ'];
    const itA = [['読書', p], ['外あそび', 40], ['ゲーム', 100 - p - 40 - 10], ['その他', 10]].filter(x => x[1] > 0), itB = [['読書', p], ['外あそび', 30], ['ゲーム', 100 - p - 30 - 15], ['その他', 15]].filter(x => x[1] > 0);
    const a = NA * p / 100, b = NB * p / 100;
    return hc(`休み時間の すごし方（帯グラフ）。A小は ${NA}人、B小は ${NB}人に 聞きました。${bandG(itA, 'A小')}${bandG(itB, 'B小')}「読書」の 人数は？`, o, a > b ? o[0] : a < b ? o[1] : o[2], `割合は どちらも ${p}%。でも 全体が ちがう → A小 ${a}人、B小 ${b}人。`); },
  D1_g10() { const it = pieItems(), i = RND(0, 3), N = PK([40, 60, 80, 120, 200]); if ((N * it[i][1]) % 100) return GEN.D1_g10();
    return hq(`かっている ペット（円グラフ）${pieG(it)}「${it[i][0]}」と 答えた 人は ${N * it[i][1] / 100}人 でした。全体は 何人？`, N, `${N * it[i][1] / 100}人が ${it[i][1]}%。全体 ＝ ${N * it[i][1] / 100} ÷ ${it[i][1] / 100}。`, '人'); },
});

// ---- D2 ちらばり（ドットプロット・ヒストグラム）----
function dotData(n) { const lo = PK([10, 20, 30]), xs = []; let mode = lo + RND(3, 6); for (let i = 0; i < n; i++) xs.push(Math.random() < .3 ? mode : lo + RND(0, 10)); return { lo, xs }; }
function histData() { const [nm, lo, wd, u] = PK([['ソフトボール投げ', 10, 5, 'm'], ['50m走', 7, .5, '秒'], ['あく力', 10, 5, 'kg'], ['1週間の 読書', 0, 20, '分']]);
  let c; do { c = [RND(1, 3), RND(2, 6), RND(4, 9), RND(3, 8), RND(1, 5), RND(0, 2)]; } while (new Set(c).size < 4 || [20, 25, 30].indexOf(c.reduce((a, b) => a + b, 0)) < 0 && Math.random() < .7);
  return { nm, lo, wd, u, c, N: c.reduce((a, b) => a + b, 0) }; }
const cls = (h, i) => `${saN(h.lo + i * h.wd)}${h.u} 以上 ${saN(h.lo + (i + 1) * h.wd)}${h.u} 未満`;
Object.assign(GEN, {
  D2_g1() { let d, cnt, mode; do { d = dotData(RND(12, 18)); cnt = {}; d.xs.forEach(v => cnt[v] = (cnt[v] || 0) + 1); const mx = Math.max(...Object.values(cnt)); const ks = Object.keys(cnt).filter(k => cnt[k] === mx); mode = ks.length === 1 ? +ks[0] : null; } while (!mode);
    return hq(`ある はんの 記録（ドットプロット）${dotG(d.xs, d.lo, d.lo + 10, '回')}最頻値は？`, mode, '●が いちばん 高く つみ上がって いる 値。', '回'); },
  D2_g2() { const d = dotData(PK([11, 13, 15, 17])), s = d.xs.slice().sort((a, b) => a - b), m = (s.length - 1) / 2;
    return hq(`ある はんの 記録（ドットプロット）${dotG(d.xs, d.lo, d.lo + 10, '回')}中央値は？（${s.length}人）`, s[m], `小さい 方から ${m + 1}番目（まん中）の ●。`, '回'); },
  D2_g3() { let d, t; do { d = dotData(RND(12, 18)); t = d.lo + RND(4, 8); } while (!d.xs.some(v => v >= t));
    return hq(`ある はんの 記録（ドットプロット）${dotG(d.xs, d.lo, d.lo + 10, '回')}${t}回 以上の 人は 何人？`, d.xs.filter(v => v >= t).length, `${t} の 上の ●も ふくめて、右がわを 数える。`, '人'); },
  D2_g4() { const h = histData(), i = RND(1, 4);
    return hq(`${h.nm}の 記録（ヒストグラム）${histG(h.lo, h.wd, h.c, h.u)}${cls(h, i)}の 人は 何人？`, h.c[i], 'その はんいの 柱の 高さを 読む。', '人'); },
  D2_g5() { const h = histData(), i = RND(2, 4), x = h.c.slice(i).reduce((a, b) => a + b, 0);
    return hq(`${h.nm}の 記録（ヒストグラム）${histG(h.lo, h.wd, h.c, h.u)}${saN(h.lo + i * h.wd)}${h.u} 以上の 人は 何人？`, x, `${saN(h.lo + i * h.wd)}${h.u} より 右の 柱を ぜんぶ たす。`, '人'); },
  D2_g6() { let h, k; do { h = histData(); let a = 0; k = -1; const m = (h.N + 1) / 2; for (let i = 0; i < h.c.length; i++) { a += h.c[i]; if (a >= m) { k = i; break; } } if (h.N % 2 === 0) { let a2 = 0, k2 = -1; for (let i = 0; i < h.c.length; i++) { a2 += h.c[i]; if (a2 >= h.N / 2 + 1) { k2 = i; break; } } if (k2 !== k) k = -1; } } while (k < 0);
    const o = h.c.map((_, i) => cls(h, i));
    return hc(`${h.nm}の 記録（ヒストグラム・${h.N}人）${histG(h.lo, h.wd, h.c, h.u)}中央値が 入って いるのは？`, pick3(o[k], o), o[k], `${h.N}人の まん中は ${h.N % 2 ? (h.N + 1) / 2 + '番目' : h.N / 2 + '番目と ' + (h.N / 2 + 1) + '番目'}。小さい 方から 人数を たして いく。`); },
  D2_g7() { let h, i; do { h = histData(); i = RND(1, 4); } while ((h.c[i] * 100) % h.N);
    return hq(`${h.nm}の 記録（ヒストグラム）${histG(h.lo, h.wd, h.c, h.u)}${cls(h, i)}の 人は、全体の 何%？`, h.c[i] * 100 / h.N, `全体は ${h.N}人。${h.c[i]} ÷ ${h.N} × 100。`, '%'); },
  D2_g8() { let d, s; do { d = dotData(PK([5, 6, 8, 10])); s = d.xs.reduce((a, b) => a + b, 0); } while (s % d.xs.length);
    return hq(`ある はんの 記録（ドットプロット）${dotG(d.xs, d.lo, d.lo + 10, '回')}平均値は？（${d.xs.length}人）`, s / d.xs.length, `合計 ${s} ÷ ${d.xs.length}人。`, '回'); },
  D2_g9() { const h = histData();
    return hq(`${h.nm}の 記録（ヒストグラム）${histG(h.lo, h.wd, h.c, h.u)}全部で 何人の 記録？`, h.N, '柱の 高さを ぜんぶ たす。', '人'); },
});

// ---- ほかの 単元の 問題パターンの 追加 ----
Object.assign(GEN, {
  A7_p1() { const t = RND(0, 2);
    if (t === 0) { const d = RND(2, 9), n = saCop(d); return hq(`${saF(n, d)} の 逆数は？`, saFr(d, n), '分子と 分母を 入れかえる。'); }
    if (t === 1) { const n = RND(2, 12); return hq(`${n} の 逆数は？`, `1/${n}`, `${n} ＝ ${saF(n, 1)}。分子と 分母を 入れかえる。`); }
    const [x, f] = PK([[0.4, '5/2'], [0.2, '5'], [0.25, '4'], [0.5, '2'], [0.6, '5/3'], [0.8, '5/4'], [1.5, '2/3'], [0.3, '10/3']]); return hq(`${x} の 逆数は？`, f, `${x} を 分数に（${x} ＝ ${saF(Math.round(x * 10), 10)}）してから 入れかえる。`); },
  A7_p2() { let a, b, c, d; do { b = RND(2, 6); a = saCop(b); d = RND(2, 9); c = saCop(d); } while (a * d === c * b);
    return hq(`${saF(a, b)}dL の ペンキで、かべを ${saF(c, d)}m² ぬれました。このペンキ 1dL では 何m² ぬれる？`, saFr(c * b, d * a), `1dL あたり → ${saF(c, d)} ÷ ${saF(a, b)}。`, 'm²'); },
  A8_p1() { const a = RND(12, 89) / 10, x = saD(a + RND(5, 60) / 10, 1), t = Math.random() < .5;
    return t ? hq(`x − ${saN(a)} ＝ ${saN(saD(x - a, 1))} の x は？`, saN(x), `x ＝ ${saN(saD(x - a, 1))} ＋ ${saN(a)}。`) : hq(`x ＋ ${saN(a)} ＝ ${saN(saD(x + a, 1))} の x は？`, saN(x), `x ＝ ${saN(saD(x + a, 1))} − ${saN(a)}。`); },
  B3_p1() { const t = RND(0, 1);
    if (t === 0) { const s = PK([25000, 50000, 100000]), cm = RND(2, 8); return hq(`縮尺 1：${s} の 地図で ${cm}cm の 長さは、実際には 何km？`, saN(saD(cm * s / 100000, 3)), `${cm} × ${s} ＝ ${cm * s}cm。1km ＝ 100000cm。`, 'km'); }
    const [k, cm] = PK([[1, 4], [1, 2], [2, 4], [1, 5], [2, 8]]); return hq(`${k}km を ${cm}cm に ちぢめて かいた 地図の 縮尺は 1：□。□ は？`, k * 100000 / cm, `${k}km ＝ ${k * 100000}cm。${k * 100000} ÷ ${cm}。`); },
  B6_p1() { const t = RND(0, 1), r = PK([2, 4, 6, 10]);
    if (t === 0) return hq(`1辺 ${2 * r}cm の 正方形の 中に、ぴったり 入る 円を かきました。円の 外がわ（正方形の 中の のこり）の 面積は？（円周率は 3.14）`, saN(saD(4 * r * r - r * r * 3.14, 2)), `${2 * r} × ${2 * r} − ${r} × ${r} × 3.14。`, 'cm²');
    return hq(`半径 ${r}cm の 円を 4等分した おうぎ形の 面積は？（円周率は 3.14）`, saN(saD(r * r * 3.14 / 4, 2)), `${r} × ${r} × 3.14 ÷ 4。`, 'cm²'); },
  B7_p1() { const t = RND(0, 1);
    if (t === 0) { const r = RND(1, 5), h = RND(2, 10); return hq(`底面の 半径が ${r}cm、高さが ${h}cm の 円柱の 体積は？（円周率は 3.14）`, saN(saD(r * r * 3.14 * h, 2)), `底面積 ${r} × ${r} × 3.14 に 高さ ${h} を かける。`, 'cm³'); }
    let a, b, h; do { a = RND(2, 10); b = RND(2, 10); h = RND(2, 10); } while ((a * b) % 2); return hq(`底面が 底辺 ${a}cm・高さ ${b}cm の 三角形で、高さが ${h}cm の 三角柱の 体積は？`, a * b / 2 * h, `底面積 ${a} × ${b} ÷ 2 ＝ ${a * b / 2}。× ${h}。`, 'cm³'); },
  C2_p1() { const k = PK([0.5, 1.5, 2.5, 3, 4, 4.5, 6, 7.5]), x = PK([2, 4, 6, 8]);
    return hq(`y は x に 比例し、x が ${x} の とき y は ${saN(k * x)} です。y ＝ □ × x の □ は？`, saN(k), `□ ＝ ${saN(k * x)} ÷ ${x}。`); },
  C2_p2() { const P = PK([12, 18, 24, 36]), ds = []; for (let i = 1; i <= P; i++) if (P % i === 0) ds.push(i); const x1 = PK(ds.slice(1, -1)), x2 = PK(ds.filter(v => v !== x1));
    return hq(`面積が ${P}cm² の 長方形の 縦 x cm と 横 y cm は 反比例します。縦が ${x1}cm の とき 横は ${P / x1}cm。縦が ${x2}cm の とき 横は？`, P / x2, `縦 × 横 ＝ ${P} で きまって いる。`, 'cm'); },
  C4_p1() { const [kh, ms] = PK([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30]]), t = Math.random() < .5;
    return t ? hq(`時速 ${kh}km は 秒速 何m？`, ms, `${kh}km ＝ ${kh * 1000}m。1時間 ＝ 3600秒。`, 'm') : hq(`秒速 ${ms}m は 時速 何km？`, kh, `${ms} × 3600 ＝ ${ms * 3600}m。`, 'km'); },
  C4_p2() { let v; do { v = [RND(40, 90), RND(1, 2) * 0.5 + RND(0, 1), RND(10, 25)]; } while (new Set([v[0], v[1] * 60, Math.round(v[2] * 3.6)]).size < 3);
    const kh = [v[0], v[1] * 60, v[2] * 3.6], o = [`時速 ${v[0]}km の バス`, `分速 ${saN(v[1])}km の 車`, `秒速 ${v[2]}m の 電車`], k = kh.indexOf(Math.max(...kh));
    return hc('いちばん 速いのは どれ？', shuf(o), o[k], `時速に そろえる：バス ${v[0]}km、車 ${saN(v[1] * 60)}km、電車 ${saN(saD(v[2] * 3.6, 1))}km。`); },
  C6_p1() { let a, b, k; do { a = RND(1, 9); b = RND(1, 9); } while (a === b || qgcd(a, b) !== 1); k = PK([0.1, 0.2, 0.4, 0.5]);
    return { t: 'ratio', strict: true, q: `${saN(saD(a * k, 2))} ： ${saN(saD(b * k, 2))} を 簡単な 比に しましょう。`, a: [String(a), String(b)], h: '10倍 などして 整数に してから、同じ 数で わる。' }; },
  C6_p2() { const [a, b] = PK([[2, 3], [3, 4], [4, 5], [2, 5], [3, 5]]), k = RND(2, 6);
    return hq(`長さ ${a}m の ぼうの かげが ${b}m でした。同じ とき、かげが ${b * k}m の 木の 高さは？`, a * k, `ぼう：かげ ＝ ${a}：${b}。かげが ${k}倍 → 高さも ${k}倍。`, 'm'); },
});
const ADD = { D1: [['D1_g1', 'D1_g3', 'D1_g4', 'D1_g6'], ['D1_g2', 'D1_g5', 'D1_g7', 'D1_g8', 'D1_g9', 'D1_g10'], ['D1_g9', 'D1_g10']],
  D2: [['D2_g1', 'D2_g4', 'D2_g9'], ['D2_g2', 'D2_g3', 'D2_g5', 'D2_g6', 'D2_g7', 'D2_g8'], ['D2_g6', 'D2_g7']],
  A7: [['A7_p1'], ['A7_p1', 'A7_p2'], []], A8: [['A8_p1'], ['A8_p1'], []], B3: [['B3_p1'], ['B3_p1'], []], B6: [[], ['B6_p1'], ['B6_p1']], B7: [['B7_p1'], ['B7_p1'], []],
  C2: [['C2_p2'], ['C2_p1', 'C2_p2'], []], C4: [[], ['C4_p1', 'C4_p2'], ['C4_p2']], C6: [['C6_p2'], ['C6_p1', 'C6_p2'], []] };
for (const u of UNITS) { const a = ADD[u.id]; if (!a) continue; u.easy = [...u.easy, ...a[0]]; u.norm = [...u.norm, ...a[1]]; u.chal = [...u.chal, ...a[2]]; }

// ---- ボスの ひっかけわざ：同じ 問題に たいする 3つの 答えから えらぶ（まちがいは よく ある まちがい）----
const TRAP = {
  A1: ['2.35 × 100 ＝ ？', '235', ['2.3500', '23.5']], A2: ['3 ÷ 5 を 分数で あらわすと？', '3/5', ['5/3', '3/8']], A3: ['4.8 − 2 ＝ ？', '2.8', ['4.6', '2.6']],
  A4: ['1/2 ＋ 1/3 ＝ ？', '5/6', ['2/5', '2/6']], A5: ['30 ＋ 4 × 5 ＝ ？', '50', ['170', '39']], A6: ['9.1 ÷ 2.6 ＝ ？', '3.5', ['0.35', '35']],
  A7: ['2/3 ÷ 4/5 ＝ ？', '5/6', ['8/15', '6/5']], A8: ['x円の おかしと 150円の 飲み物を 買った 代金 y円を 式に すると？', 'x ＋ 150 ＝ y', ['x × 150 ＝ y', '150 − x ＝ y']],
  A9: ['8と 12の 最大公約数は？', '4', ['2', '24']], A10: ['24351 を 四捨五入して 千の位までの がい数に すると？', '24000', ['25000', '24400']],
  B1: ['正方形と ひし形に ついて 正しいのは？', '正方形は ひし形の なかま', ['正方形は ひし形では ない', 'ひし形は みんな 正方形']],
  B2: ['長方形の 対称の 軸は？', '向かい合う 辺の まん中を 通る 2本', ['2本の 対角線', '4本']],
  B3: ['三角形の 2倍の 拡大図で、60° の 角は 何度に なる？', '60°', ['120°', '30°']], B4: ['五角形の 角の 大きさの 和は？', '540°', ['360°', '720°']],
  B5: ['底辺 6cm・高さ 4cm の 三角形の 面積は？', '12cm²', ['24cm²', '10cm²']], B6: ['直径 10cm の 円の 面積は？（円周率 3.14）', '78.5cm²', ['314cm²', '31.4cm²']],
  B7: ['底面が 底辺 4cm・高さ 3cm の 三角形、高さ 5cm の 三角柱の 体積は？', '30cm³', ['60cm³', '12cm³']], C1: ['1m² は 何cm²？', '10000cm²', ['100cm²', '1000cm²']],
  C2: ['反比例と いえるのは どれ？', 'x × y が いつも 同じ', ['x が ふえると y が へる ものは ぜんぶ', 'x ＋ y が いつも 同じ']],
  C3: ['A室は 20m² に 10人、B室は 30m² に 12人。こんで いるのは？', 'A室', ['B室', '同じ']], C4: ['時速 40km で 1時間15分 走ると 何km？', '50km', ['46km', '55km']],
  C5: ['先週は 750人、今週は 900人。今週は 先週の 何%？', '120%', ['83%', '150%']], C6: ['牛乳と コーヒーを 3：2 で まぜて 1000mL 作る。コーヒーは 何mL？', '400mL', ['667mL', '600mL']],
  D1: ['1組 40人の 20% と、2組 30人の 20%。人数は？', '1組の ほうが 多い', ['同じ', '2組の ほうが 多い']], D2: ['7、2、9、4、5 の 中央値は？', '5', ['9', '5.4']],
};
