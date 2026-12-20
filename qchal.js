// ===== カズモン：「ちょうせん」用の すこし むずかしい 問題（各単元 2型。2だんかいで 考える 問題）=====
//  ちょうせんは 7問。はじめの 2問は ボスと 同じ 型、のこり 5問は この 型と「ほんきの 1問」から 出る。
Object.assign(GEN, {
  // ---- 数と計算 ----
  A1_c1() { const c = RND(1, 9), a = RND(11, 19), b = RND(11, 29);
    return hq(`1を ${c}こ、0.1を ${a}こ、0.01を ${b}こ あわせた 数は？`, saN(saD(c + a / 10 + b / 100, 2)), `0.1が ${a}こ で ${saN(a / 10)}、0.01が ${b}こ で ${saN(b / 100)}。くり上がりに 注意。`); },
  A1_c2() { const y = RND(11, 99) / 100, k = PK([10, 100]);
    return hq(`ある 数の ${saF(1, 100)} は ${saN(y)} です。ある 数の ${k}倍は？`, saN(saD(y * 100 * k, 4)), `ある 数 ＝ ${saN(y)} × 100 ＝ ${saN(saD(y * 100, 4))}。それを ${k}倍。`); },
  A2_c1() { const P = [[1, 4], [3, 4], [2, 5], [3, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 2], [7, 20], [9, 20]];
    let v; do { v = shuf(P).slice(0, 3); } while (new Set(v.map(([n, d]) => n / d)).size < 3);
    const o = v.map(([n, d], i) => i === 1 ? saN(n / d) : `${n}/${d}`), big = v.reduce((m, x, i) => x[0] / x[1] > v[m][0] / v[m][1] ? i : m, 0);
    return hc(`いちばん 大きい 数は どれ？`, shuf(o), o[big], 'ぜんぶ 小数に そろえて くらべる（分子 ÷ 分母）。'); },
  A2_c2() { const d = PK([4, 8, 20, 25, 40]), n = saCop(d);
    return hq(`□/${d} ＝ ${saN(n / d)} の □ に あてはまる 数は？`, n, `${saN(n / d)} × ${d} ＝ ${n}。`); },
  A3_c1() { const b = RND(105, 495) / 100, a = RND(12, 89) / 10;
    return hq(`□ − ${saN(b)} ＝ ${saN(a)} の □ は？`, saN(saD(a + b, 2)), `□ ＝ ${saN(a)} ＋ ${saN(b)}。小数点を そろえて たす。`); },
  A3_c2() { const p = RND(105, 395) / 100, r = RND(12, 79) / 10;
    return hq(`ある 数に ${saN(p)} を たす ところを、まちがえて ひいたら ${saN(r)} に なりました。正しい 答えは？`, saN(saD(r + 2 * p, 2)), `ある 数 ＝ ${saN(r)} ＋ ${saN(p)}。それに ${saN(p)} を たす。`); },
  A4_c1() { let n1, d1, n2, d2, v; do { d1 = PK([3, 4, 6, 8]); d2 = PK([2, 3, 4, 6, 12]); n1 = saCop(d1); n2 = RND(1, d2 * 2 - 1); v = n2 * d1 - n1 * d2; } while (d1 === d2 || v <= 0);
    return hq(`□ ＋ ${saF(n1, d1)} ＝ ${saF(n2, d2)} の □ は？`, saFr(v, d1 * d2), `□ ＝ ${saF(n2, d2)} − ${saF(n1, d1)}。通分して ひく。`); },
  A4_c2() { let a1, a2, r1, r2, v; do { a2 = PK([3, 4, 6]); a1 = saCop(a2); r2 = PK([2, 3, 4, 6, 12]); r1 = RND(r2 + 1, r2 * 3); v = r1 * a2 - 2 * a1 * r2; } while (v <= 0);
    return hq(`ある 数から ${saF(a1, a2)} を ひく ところを、まちがえて たしたら ${saFr(r1, r2).replace(/(\d+)\/(\d+)/, (m, x, y) => saF(x, y))} に なりました。正しい 答えは？`, saFr(v, r2 * a2), `ある 数 ＝ ${saFr(r1, r2).replace(/(\d+)\/(\d+)/, (m, x, y) => saF(x, y))} − ${saF(a1, a2)}。そこから ${saF(a1, a2)} を ひく。`); },
  A5_c1() { const a = RND(13, 49), b = RND(11, 19), c = b - PK([1, 10]);
    return hq(`くふうして 計算しましょう。${a} × ${b} − ${a} × ${c} ＝`, a * (b - c), `${a} × (${b} − ${c}) と まとめられる。`); },
  A5_c2() { let a, b, c, d, e; do { a = RND(2, 9); b = RND(2, 15); c = RND(2, 15); e = RND(2, 6); d = e * RND(2, 9); } while (a * (b + c) - d / e <= 0);
    return hq(`${a} × (${b} ＋ ${c}) − ${d} ÷ ${e} ＝`, a * (b + c) - d / e, '( ) の 中 → × と ÷ → − の 順。'); },
  A6_c1() { let b, q, r, a; do { b = RND(12, 49) / 10; q = RND(2, 9); r = RND(1, Math.round(b * 10) - 1) / 10; a = saD(q * b + r, 1); } while (a >= 100);
    return hq(`${saN(a)} ÷ ${saN(b)} の 商を 一の位まで もとめた とき、あまりは？`, saN(saD(r, 1)), `商は ${q}。あまり ＝ ${saN(a)} − ${saN(b)} × ${q}。あまりの 小数点は もとの 位置に。`); },
  A6_c2() { const a = RND(12, 48) / 10, b = PK([0.5, 0.25, 0.75, 1.5, 2.5, 1.2]);
    return hq(`1m の 重さが ${saN(a)}kg の 鉄の ぼうが あります。この ぼう ${saN(b)}m の 重さは 何kg？`, saN(saD(a * b, 4)), `${saN(a)} × ${saN(b)}。`, 'kg'); },
  A7_c1() { const d1 = RND(2, 9), n1 = saCop(d1), d2 = RND(2, 9), n2 = RND(1, d2 * 2);
    return hq(`1dL で かべを ${saF(n1, d1)}m² ぬれる ペンキが あります。${saF(n2, d2)}dL では 何m² ぬれる？`, saFr(n1 * n2, d1 * d2), `${saF(n1, d1)} × ${saF(n2, d2)}。`, 'm²'); },
  A7_c2() { let q, p, rd, rn; do { q = RND(2, 5); p = saCop(q); rd = RND(2, 6); rn = saCop(rd); } while (rd * q * q / qgcd(rn * p * p, rd * q * q) > 60);
    return hq(`ある 数に ${saF(p, q)} を かける ところを、まちがえて わったら ${saF(rn, rd)} に なりました。正しい 答えは？`, saFr(rn * p * p, rd * q * q), `ある 数 ＝ ${saF(rn, rd)} × ${saF(p, q)}。それに ${saF(p, q)} を かける。`); },
  A8_c1() { const a = RND(3, 12), x = RND(3, 15), b = RND(5, 40);
    return hq(`x × ${a} − ${b} ＝ ${a * x - b} の x は？`, x, `x × ${a} ＝ ${a * x - b} ＋ ${b}。`); },
  A8_c2() { const a = RND(2, 12), b = RND(2, 8), x = RND(3, 20);
    return hq(`(x ＋ ${a}) × ${b} ＝ ${(x + a) * b} の x は？`, x, `x ＋ ${a} ＝ ${(x + a) * b} ÷ ${b}。`); },
  A9_c1() { const [a, b] = PK([[2, 3], [3, 4], [4, 6], [6, 8], [3, 5], [4, 10], [6, 9]]), N = PK([50, 60, 100, 120]), L = saLcm(a, b);
    return hq(`1から ${N}までの 整数の うち、${a} でも ${b} でも わりきれる 数は いくつ？`, Math.floor(N / L), `${a} と ${b} の 公倍数 ＝ ${L} の 倍数を 数える。`, 'こ'); },
  A9_c2() { let g, m1, m2, r1, r2; do { g = RND(5, 12); m1 = RND(2, 7); m2 = RND(2, 7); r1 = RND(1, 3); r2 = RND(1, 3); } while (m1 === m2 || qgcd(m1, m2) !== 1 || r1 >= g || r2 >= g);
    const a = g * m1 + r1, b = g * m2 + r2;
    return hq(`ある 数で ${a} を わると ${r1} あまり、${b} を わると ${r2} あまります。ある 数で いちばん 大きいのは？`, g, `${a} − ${r1} ＝ ${a - r1} と ${b} − ${r2} ＝ ${b - r2} の 最大公約数。`); },
  A10_c1() { const h = RND(12, 98) * 100, lo = Math.random() < 0.5;
    return hq(`四捨五入して 百の位までの がい数に すると ${h} に なる 整数の うち、いちばん ${lo ? '小さい' : '大きい'} 数は？`, lo ? h - 50 : h + 49, `百の位までの がい数 → 十の位を 四捨五入。${h - 50} 以上 ${h + 50} 未満。`); },
  A10_c2() { const xs = [RND(110, 980), RND(110, 980), RND(110, 980)], r = xs.map(x => Math.round(x / 100) * 100);
    return hq(`${xs.join('円・')}円の 買い物を します。それぞれ 百の位までの がい数に して、代金を 見積もると 何円？`, r[0] + r[1] + r[2], `${r.join(' ＋ ')}。`, '円'); },
  // ---- 図形 ----
  B1_c1() { const d = RND(2, 12) * 10;
    return hq(`平行四辺形 ABCD で、角A は 角B より ${d}° 大きい です。角A は 何度？`, (180 + d) / 2, `角A ＋ 角B ＝ 180°。差が ${d}° だから (180 ＋ ${d}) ÷ 2。`, '°'); },
  B1_c2() { const b = RND(3, 12), d = RND(1, 8), a = b + d, P = 2 * (a + b);
    return hq(`まわりの 長さが ${P}cm で、縦が 横より ${d}cm 長い 長方形の 面積は？`, a * b, `縦 ＋ 横 ＝ ${P / 2}。差が ${d} → 縦 ${a}cm、横 ${b}cm。`, 'cm²'); },
  B2_c1() { const F = [['正三角形', 3], ['正方形', 4], ['正五角形', 5], ['正六角形', 6], ['正八角形', 8]], p = shuf(F).slice(0, 2);
    return hq(`${p[0][0]}と ${p[1][0]}の 対称の 軸の 本数を あわせると 何本？`, p[0][1] + p[1][1], '正多角形の 対称の 軸は、頂点の 数と 同じ 本数。', '本'); },
  B2_c2() { const n = PK([5, 6, 7, 8, 9, 10, 12]), nm = { 5: '五', 6: '六', 7: '七', 8: '八', 9: '九', 10: '十', 12: '十二' }[n], ok = n % 2 === 0;
    const o = [`${n}本・点対称`, `${n}本・点対称でない`, `${n / 2 | 0}本・点対称`, `${n / 2 | 0}本・点対称でない`];
    return hc(`正${nm}角形の 対称の 軸の 本数と、点対称か どうかの 組み合わせは？`, shuf(o), ok ? o[0] : o[1], '軸は 頂点の 数と 同じ。頂点の 数が 偶数なら 点対称。'); },
  B3_c1() { const s = PK([500, 1000, 2000]), a = RND(2, 8), b = RND(2, 8), m = s / 100;
    return hq(`縮尺 ${saF(1, s)} の 地図で、縦 ${a}cm・横 ${b}cm の 長方形の 土地が あります。実際の 面積は 何m²？`, a * m * b * m, `実際の 縦 ${a * m}m、横 ${b * m}m。`, 'm²'); },
  B3_c2() { const a = RND(3, 9), b = RND(3, 9), c = RND(3, 9), k = PK([2, 3]);
    if (Math.random() < 0.5) return hq(`辺の 長さが ${a}cm・${b}cm・${c}cm の 三角形の ${k}倍の 拡大図の まわりの 長さは？`, k * (a + b + c), `どの 辺も ${k}倍 → (${a} ＋ ${b} ＋ ${c}) × ${k}。`, 'cm');
    return hq(`ある 三角形の ${k}倍の 拡大図を かきました。面積は もとの 何倍？`, k * k, `縦も 横も ${k}倍 → ${k} × ${k}。`, '倍'); },
  B4_c1() { const x = RND(10, 40) * 2;
    return hq(`二等辺三角形の 頂角（等しい 2辺に はさまれた 角）が ${x}° の とき、1つの 底角は 何度？`, (180 - x) / 2, `底角は 等しい → (180 − ${x}) ÷ 2。`, '°'); },
  B4_c2() { const n = PK([5, 6]), S = 180 * (n - 2); let as, rest; do { as = Array.from({ length: n - 1 }, () => RND(80, 150)); rest = S - as.reduce((x, y) => x + y, 0); } while (rest < 40 || rest > 170);
    return hq(`${n === 5 ? '五' : '六'}角形の 角の うち ${n - 1}つが ${as.join('°・')}° です。のこりの 角は 何度？`, rest, `${n}角形の 角の 和は 180 × ${n - 2} ＝ ${S}°。`, '°'); },
  B5_c1() { const a = RND(2, 10) * 2, b = RND(3, 14);
    return hq(`対角線が ${a}cm と ${b}cm の ひし形の 面積は？`, a * b / 2, `対角線 × 対角線 ÷ 2。`, 'cm²'); },
  B5_c2() { const a = RND(6, 15), b = RND(4, 10), c = RND(1, Math.floor((a - 1) / 2)) * 2;
    return hq(`縦 ${b}cm・横 ${a}cm の 長方形から、底辺 ${c}cm・高さ ${b}cm の 三角形を 切りとりました。のこりの 面積は？`, a * b - c * b / 2, `${a} × ${b} − ${c} × ${b} ÷ 2。`, 'cm²'); },
  B6_c1() { const r = RND(2, 6) * 2;
    return hq(`直径 ${r}cm の 半円の 面積は？（円周率は 3.14）`, saN(saD((r / 2) * (r / 2) * 3.14 / 2, 3)), `半径 ${r / 2}cm。${r / 2} × ${r / 2} × 3.14 ÷ 2。`, 'cm²'); },
  B6_c2() { const r = PK([4, 6, 8, 10, 12]);
    return hq(`半径 ${r}cm の 円を 4等分した おうぎ形の まわりの 長さは？（円周率は 3.14）`, saN(saD(2 * r * 3.14 / 4 + 2 * r, 3)), `曲線 ${r * 2} × 3.14 ÷ 4 と、半径 2本ぶん ${r * 2}cm。`, 'cm'); },
  B7_c1() { const a = RND(3, 12), b = RND(3, 12), h = RND(2, 12);
    return hq(`縦 ${a}cm・横 ${b}cm の 直方体の 体積が ${a * b * h}cm³ です。高さは？`, h, `高さ ＝ ${a * b * h} ÷ (${a} × ${b})。`, 'cm'); },
  B7_c2() { const a = RND(5, 10), b = RND(2, a - 2);
    return hq(`1辺 ${a}cm の 立方体から、1辺 ${b}cm の 立方体を くりぬきました。のこりの 体積は？`, a ** 3 - b ** 3, `${a} × ${a} × ${a} − ${b} × ${b} × ${b}。`, 'cm³'); },
  // ---- 変化と関係・測定 ----
  C1_c1() { const x = PK([0.3, 0.05, 1.2, 0.08, 2.5, 0.6]);
    return hq(`${saN(x)}m² は 何cm²？`, saN(saD(x * 10000, 2)), '1m² ＝ 100cm × 100cm ＝ 10000cm²。', 'cm²'); },
  C1_c2() { const a = RND(1, 5), b = RND(1, 9), c = PK([0, 20, 50]);
    return hq(`${a}L ${b}dL ${c ? c + 'mL ' : ''}は 何mL？`, a * 1000 + b * 100 + c, '1L ＝ 1000mL、1dL ＝ 100mL。', 'mL'); },
  C2_c1() { let a, b, c; do { a = RND(2, 12); b = RND(2, 12); c = RND(2, 24); } while ((a * b) % c || c === a);
    return hq(`y は x に 反比例し、x が ${a} の とき y は ${b} です。x が ${c} の とき、y は？`, a * b / c, `x × y ＝ ${a * b} で きまっている。`); },
  C2_c2() { const w = PK([20, 25, 40, 50]), m = RND(2, 6), g = w * RND(3, 12);
    return hq(`はりがね ${m}m の 重さは ${w * m}g です。同じ はりがね ${g}g の 長さは 何m？`, g / w, `1m の 重さ ${w}g。${g} ÷ ${w}。`, 'm'); },
  C3_c1() { const a = PK([4, 5, 8, 12, 15, 25]), d = RND(30, 400);
    return hq(`面積 ${a}km² に ${a * d}人が 住んでいる 町の 人口密度（1km² あたりの 人数）は？`, d, `${a * d} ÷ ${a}。`, '人'); },
  C3_c2() { const ns = shuf([3, 4, 5, 6, 8, 10]).slice(0, 3); let ps; do { ps = ns.map(n => n * RND(40, 90)); } while (new Set(ps.map((p, i) => p / ns[i])).size < 3);
    const per = ps.map((p, i) => p / ns[i]), k = per.indexOf(Math.min(...per)), o = ['Aの 店', 'Bの 店', 'Cの 店'];
    return hc(`ノートが Aの 店では ${ns[0]}さつ ${ps[0]}円、Bの 店では ${ns[1]}さつ ${ps[1]}円、Cの 店では ${ns[2]}さつ ${ps[2]}円です。1さつ あたり いちばん 安いのは？`, o, o[k], `1さつ あたり A ${per[0]}円、B ${per[1]}円、C ${per[2]}円。`); },
  C4_c1() { const v = PK([30, 36, 40, 45, 48, 60]), t = PK([10, 15, 20, 30, 40, 45, 50]);
    if ((v * t) % 60) return GEN.C4_c1();
    return hq(`時速 ${v}km で ${t}分 走ると 何km 進む？`, v * t / 60, `${t}分 ＝ ${saF(t, 60)}時間。${v} × ${saF(t, 60)}。`, 'km'); },
  C4_c2() { const a = PK([60, 70, 80]), b = PK([50, 60, 90, 100]), t = RND(5, 20);
    return hq(`${(a + b) * t}m はなれた 2人が、分速 ${a}m と 分速 ${b}m で 向かい合って 同時に 歩きはじめました。何分後に 出会う？`, t, `1分で ${a} ＋ ${b} ＝ ${a + b}m ずつ ちかづく。`, '分'); },
  C5_c1() { const p = PK([20, 25, 40, 60, 75, 80, 120, 150]), x = PK([20, 40, 60, 80, 120, 200]);
    if ((x * p) % 100) return GEN.C5_c1();
    return hq(`ある 数の ${p}% が ${x * p / 100} です。ある 数は？`, x, `ある 数 ＝ ${x * p / 100} ÷ ${p / 100}。`); },
  C5_c2() { const C = RND(2, 8) * 1000, a = PK([10, 20, 30]), b = PK([10, 20]);
    return hq(`${C}円の 品物が ${a}% 引きに なり、さらに その ${b}% 引きに なりました。いくらに なった？`, C * (100 - a) * (100 - b) / 10000, `${C} × ${(100 - a) / 100} × ${(100 - b) / 100}。2回目は 新しい ねだんの ${b}%。`, '円'); },
  C6_c1() { let a, b, c; do { a = RND(2, 9); b = RND(2, 12); c = RND(2, 9); } while ((a * b) % c || a === c);
    return hq(`x：${a} ＝ ${b}：${c} の x は？`, a * b / c, `${c} を ${b} に する 倍で、${a} も かける（または 外側の 積 ＝ 内側の 積）。`); },
  C6_c2() { let a, b; do { a = RND(1, 6); b = RND(a + 1, 9); } while (qgcd(a, b) !== 1); const k = RND(2, 12);
    return hq(`兄と 弟の 持っている お金の 比は ${b}：${a} で、兄の 方が ${(b - a) * k}円 多いです。兄は 何円 持っている？`, b * k, `比の 差 ${b} − ${a} ＝ ${b - a} が ${(b - a) * k}円 → 1 あたり ${k}円。`, '円'); },
  // ---- データの活用 ----
  D1_c1() { const N = PK([40, 80, 120, 200]); let p, q; do { p = RND(5, 9) * 5; q = RND(3, 7) * 5; } while (p + q >= 90 || (N * (100 - p - q)) % 100);
    return hq(`${N}人に 聞いた 帯グラフで、Aが ${p}%、Bが ${q}%、のこりが「その他」です。「その他」は 何人？`, N * (100 - p - q) / 100, `その他は 100 − ${p} − ${q} ＝ ${100 - p - q}%。`, '人'); },
  D1_c2() { const M = ['4月', '5月', '6月', '7月', '8月']; let t, d; do { t = [RND(10, 16)]; for (let i = 1; i < 5; i++) t.push(t[i - 1] + RND(0, 7)); d = t.slice(1).map((x, i) => x - t[i]); } while (d.filter(x => x === Math.max(...d)).length > 1);
    const k = d.indexOf(Math.max(...d)), o = [0, 1, 2, 3].map(i => `${M[i]}→${M[i + 1]}`);
    return hc(`気温の 折れ線グラフ（${M.map((m, i) => `${m} ${t[i]}℃`).join('、')}）で、上がり方が いちばん 大きいのは？`, o, o[k], '線の かたむきが いちばん 急な ところ ＝ 差が いちばん 大きい ところ。'); },
  D2_c1() { let xs, mode; do { xs = Array.from({ length: 9 }, () => RND(1, 6)); const cnt = [0, 0, 0, 0, 0, 0, 0]; xs.forEach(x => cnt[x]++); const mx = Math.max(...cnt); mode = cnt.indexOf(mx); if (cnt.filter(c => c === mx).length > 1) mode = 0; } while (!mode);
    return hq(`${xs.join('、')}（さつ）の 最頻値は？`, mode, 'いちばん 多く 出てくる 値。', 'さつ'); },
  D2_c2() { const m = RND(20, 50), xs = Array.from({ length: 4 }, () => m + RND(-8, 8)), x = 5 * m - xs.reduce((a, b) => a + b, 0);
    if (x <= 0) return GEN.D2_c2();
    return hq(`${xs.join('点、')}点、□点 の 5人の 平均が ${m}点 です。□ は？`, x, `5人の 合計 ${5 * m} から 4人の 合計を ひく。`, '点'); },
});
for (const u of UNITS) u.chal = [u.id + '_c1', u.id + '_c2', u.hard];
