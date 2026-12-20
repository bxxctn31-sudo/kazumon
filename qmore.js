// ===== カズモン：問題の バリエーション（各単元 2つずつ）=====
//  _v1：やさしい・ボス 両方で 出る 型　_v2：ボスで 出る 少し むずかしい 型
//  qhard.js の hq / hc / shuf を つかう。build_qbank.py で qbank.js を 作り直しても のこる。
const kanN = n => ['', '', '', '三', '四', '五', '六', '七', '八', '九', '十'][n] || String(n);
Object.assign(GEN, {
  // ---- 数と計算 ----
  A1_v1() { const n = RND(1001, 9999) / 1000, k = PK([['小数第一位（1/10の位）', 1], ['小数第二位（1/100の位）', 2], ['小数第三位（1/1000の位）', 3]]);
    return hq(`${saN(n)} の ${k[0]}の 数字は？`, String(n.toFixed(3))[1 + k[1]], '小数点の すぐ右が 1/10の位、その右が 1/100の位。'); },
  A1_v2() { const a = RND(1, 9), b = RND(1, 9), c = RND(1, 9);
    return hq(`1を ${a}こ、0.1を ${b}こ、0.01を ${c}こ あわせた 数は？`, saN(saD(a + b / 10 + c / 100, 2)), '位ごとに ならべる → 一の位・1/10の位・1/100の位。'); },
  A2_v1() { const d = RND(1, 9); return hq(`0.${d} を 分数で 表しましょう（約分 しよう）。`, saFr(d, 10), `0.1 ＝ ${saF(1, 10)}。0.${d} は ${saF(d, 10)}。`); },
  A2_v2() { const [n, d] = PK([[3, 8], [5, 8], [2, 5], [3, 4], [7, 10], [4, 5], [1, 4]]); let x, y; do { x = RND(1, 9) / 10; y = RND(1, 9) / 10; } while (Math.abs(x - n / d) < 1e-9 || Math.abs(y - n / d) < 1e-9 || x === y);
    const v = [[`${n}/${d}`, n / d], [saN(x), x], [saN(y), y]], big = v.reduce((a, b) => b[1] > a[1] ? b : a);
    return hc(`${saF(n, d)}・${saN(x)}・${saN(y)} の うち、いちばん 大きいのは どれ？`, shuf(v.map(z => z[0])), big[0], `${saF(n, d)} を 小数に（${n} ÷ ${d} ＝ ${saN(n / d)}）して くらべる。`); },
  A3_v1() { const a = RND(2, 20), b = RND(11, a * 10 - 1) / 10; return hq(`${a} − ${saN(b)} ＝`, saN(saD(a - b, 2)), `${a} を ${a}.0 と 考えて 小数点を そろえる。`); },
  A3_v2() { const b = RND(110, 899) / 100, c = saD(b + RND(110, 999) / 100, 2); return hq(`□ ＋ ${saN(b)} ＝ ${saN(c)}　□に 入る 数は？`, saN(saD(c - b, 2)), `□ ＝ ${saN(c)} − ${saN(b)}。`); },
  A4_v1() { const d = PK([5, 7, 8, 9, 10, 12]); let a, b, p; do { a = RND(1, d - 1); b = RND(1, d - 1); p = Math.random() < 0.6; } while ((!p && a <= b) || (p && a + b === d));
    return hq(`${saF(a, d)} ${p ? '＋' : '−'} ${saF(b, d)} ＝`, saFr(p ? a + b : a - b, d), '分母が 同じ → 分子だけ 計算。約分 できれば 約分。'); },
  A4_v2() { const d1 = PK([2, 3, 4, 6]), d2 = PK([3, 4, 5, 8]); const n1 = saCop(d1), n2 = saCop(d2), w1 = RND(1, 3), w2 = RND(1, 3);
    return hq(`${w1}と${saF(n1, d1)} ＋ ${w2}と${saF(n2, d2)} ＝`, saFr((w1 * d1 + n1) * d2 + (w2 * d2 + n2) * d1, d1 * d2), '整数どうし・分数どうしを たす。分数は 通分。'); },
  A5_v1() { const a = RND(2, 9), b = RND(2, 9), c = RND(2, 9), d = RND(1, Math.min(9, a + b * c - 1)); return hq(`${a} ＋ ${b} × ${c} − ${d} ＝`, a + b * c - d, '× を 先に。そのあと 左から。'); },
  A5_v2() { const a = RND(11, 89), bb = 100 - a, c = RND(3, 19);
    return hq(`${a} × ${c} ＋ ${bb} × ${c} ＝（くふう して）`, (a + bb) * c, `(${a} ＋ ${bb}) × ${c} と まとめる。`); },
  A6_v1() { const a = RND(2, 9), b = RND(11, 99) / 10; return hq(`${a} × ${saN(b)} ＝`, saN(saD(a * b, 2)), '整数の かけ算を して、小数点を うつ。'); },
  A6_v2() { const p = PK([80, 120, 150, 240, 360]), x = RND(12, 49) / 10; return hq(`1m ${p}円の リボンを ${saN(x)}m 買うと 何円？`, saN(saD(p * x, 2)), `${p} × ${saN(x)}。`, '円'); },
  A7_v1() { const d = RND(3, 12), n = saCop(d), a = RND(2, 9); return hq(`${a} × ${saF(n, d)} ＝`, saFr(a * n, d), '整数は 分子に かける。約分 できれば 約分。'); },
  A7_v2() { const b = PK([2, 3, 4, 5]), a = saCop(b), c = RND(2, 6); return hq(`${saF(a, b)}L の ジュースを ${c}人で 等しく 分けます。1人 何L？`, saFr(a, b * c), `${saF(a, b)} ÷ ${c} ＝ ${saF(a, b)} × ${saF(1, c)}。`, 'L'); },
  A8_v1() { const k = RND(3, 12), x = RND(2, 12); return hq(`x × ${k} ＝ ${k * x}　x は？`, x, `x ＝ ${k * x} ÷ ${k}。`); },
  A8_v2() { const a = RND(2, 9), x = RND(2, 12), b = RND(1, 30); return hq(`${a} × x ＋ ${b} ＝ ${a * x + b}　x は？`, x, `まず ${a} × x ＝ ${a * x + b} − ${b}。`); },
  A9_v1() { const n = PK([12, 16, 18, 20, 24, 28, 30, 36]); let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++;
    return hq(`${n} の 約数は ぜんぶで 何こ？`, c, `1 × ${n}、2 × ${n / 2} … と ペアで さがす。`, 'こ'); },
  A9_v2() { const [a, b] = PK([[3, 4], [4, 6], [5, 6], [6, 8], [4, 5], [6, 9]]); return hq(`${a} で わっても ${b} で わっても 1 あまる 整数の うち、いちばん 小さい 数は？（1 より 大きい）`, saLcm(a, b) + 1, `${a} と ${b} の 最小公倍数に 1 を たす。`); },
  A10_v1() { const n = RND(1001, 9899), up = Math.random() < 0.5; if (n % 100 === 0) return GEN.A10_v1();
    return hq(`${n} を ${up ? '切り上げ' : '切り捨て'}で 百の位までの がい数に しましょう。`, up ? Math.ceil(n / 100) * 100 : Math.floor(n / 100) * 100, `${up ? '十の位から 下が 0 で なければ 百の位を 1 ふやす' : '十の位から 下を 0 に する'}。`); },
  A10_v2() { const a = RND(120, 980), b = RND(120, 980); return hq(`${a} ＋ ${b} を、それぞれ 百の位までの がい数に して 見積もると？`, Math.round(a / 100) * 100 + Math.round(b / 100) * 100, '十の位で 四捨五入 してから たす。'); },
  // ---- 図形 ----
  B1_v1() { const L = [['向かい合った 1組の 辺だけが 平行な 四角形', '台形'], ['向かい合った 2組の 辺が 平行な 四角形（ひし形・長方形 いがい）', '平行四辺形'], ['4つの 辺の 長さが みんな 等しい 四角形（正方形 いがい）', 'ひし形'], ['4つの 角が みんな 直角で、辺の 長さが みんな 等しい 四角形', '正方形']];
    const [q, a] = PK(L); return hc(`「${q}」の 名前は？`, shuf(['台形', '平行四辺形', 'ひし形', '正方形']), a, '辺の 平行・長さ・角に 目を つける。'); },
  B1_v2() { const a = RND(9, 16) * 5, opp = Math.random() < 0.5; return hq(`ひし形の 1つの 角が ${a}° です。${opp ? '向かい合う' : 'となりの'} 角は 何度？`, opp ? a : 180 - a, opp ? '向かい合う 角は 等しい。' : 'となり合う 角の 和は 180°。', '°'); },
  B2_v1() { const [n, k] = PK([['長方形', 2], ['ひし形', 2], ['正方形', 4], ['二等辺三角形', 1], ['正三角形', 3]]); return hq(`${n}の 対称の 軸は 何本？`, k, '折って ぴったり 重なる 線を ぜんぶ さがす。', '本'); },
  B2_v2() { const a = RND(3, 12); let b; do { b = RND(3, 12); } while (b === a); return hq(`点対称な 平行四辺形 ABCD で、辺 AB は ${a}cm、辺 BC は ${b}cm。辺 CD は 何cm？`, a, '対称の 中心で 180° 回すと AB と CD が 重なる。', 'cm'); },
  B3_v1() { const k = PK([2, 3, 4]), x = RND(2, 6); return hq(`${k}倍の 拡大図で ${x * k}cm の 辺は、もとの 図では 何cm？`, x, `${x * k} ÷ ${k}。`, 'cm'); },
  B3_v2() { const [s, per] = PK([[25000, 4], [50000, 2], [100000, 1]]), cm = per * RND(1, 6); return hq(`縮尺 ${saF(1, s)} の 地図で ${cm}cm の 長さは、実際は 何km？`, saN(cm * s / 100000), `${cm} × ${s} ＝ ${cm * s}cm。1km ＝ 100000cm。`, 'km'); },
  B4_v1() { const a = RND(20, 160); return hq(`一直線を 2つに 分けた 角の 1つが ${a}° です。もう 1つの 角は？`, 180 - a, '一直線は 180°。', '°'); },
  B4_v2() { const ang = [30, 45, 60, 90]; const a = PK(ang), b = PK(ang.filter(x => x !== a)), add = Math.random() < 0.6;
    return add ? hq(`三角定規の ${a}° の 角と ${b}° の 角を あわせると 何度？`, a + b, `${a} ＋ ${b}。`, '°') : hq(`三角定規の ${Math.max(a, b)}° の 角から ${Math.min(a, b)}° の 角を ひくと 何度？`, Math.abs(a - b), `${Math.max(a, b)} − ${Math.min(a, b)}。`, '°'); },
  B5_v1() { const a = RND(3, 15), b = RND(3, 15); return hq(`縦 ${a}cm・横 ${b}cm の 長方形の 面積は？`, a * b, '縦 × 横。', 'cm²'); },
  B5_v2() { let b, h; do { b = RND(3, 12); h = RND(2, 12); } while ((b * h) % 2); return hq(`面積が ${b * h / 2}cm² で 底辺が ${b}cm の 三角形の 高さは？`, h, `底辺 × 高さ ÷ 2 ＝ 面積 → 高さ ＝ ${b * h / 2} × 2 ÷ ${b}。`, 'cm'); },
  B6_v1() { const r = RND(1, 10); return hq(`半径 ${r}cm の 円の 円周の 長さは？（円周率は 3.14）`, saN(saD(2 * r * 3.14, 2)), '直径 × 3.14。', 'cm'); },
  B6_v2() { const r = PK([2, 4, 6, 8, 10]); return hq(`半径 ${r}cm の 円を 4等分した 形（おうぎ形）の 面積は？（円周率は 3.14）`, saN(saD(r * r * 3.14 / 4, 2)), '円の 面積 ÷ 4。', 'cm²'); },
  B7_v1() { const S = RND(4, 30), h = RND(2, 12); return hq(`底面積 ${S}cm²、高さ ${h}cm の 角柱の 体積は？`, S * h, '底面積 × 高さ。', 'cm³'); },
  B7_v2() { const a = RND(2, 9), b = RND(2, 9), c = RND(2, 9); return hq(`体積が ${a * b * c}cm³、縦 ${a}cm・横 ${b}cm の 直方体の 高さは？`, c, `${a * b * c} ÷ (${a} × ${b})。`, 'cm'); },
  // ---- 変化と関係・測定 ----
  C1_v1() { const h = RND(1, 3), m = RND(1, 5) * 10; return hq(`${h}時間${m}分 は 何分？`, h * 60 + m, `1時間 ＝ 60分 → ${h} × 60 ＋ ${m}。`, '分'); },
  C1_v2() { const t = PK([['a', 100], ['ha', 10000]]), x = PK([2, 3, 5, 1.5, 0.5]); return hq(`${x}${t[0]} は 何m²？`, saN(saD(x * t[1], 2)), `1${t[0]} ＝ ${t[1]}m²。`, 'm²'); },
  C2_v1() { const k = PK([2, 3, 4, 5, 6, 8]), x = RND(2, 12); return hq(`y ＝ ${k} × x の 式で、x が ${x} の とき y は？`, k * x, `x に ${x} を あてはめる。`); },
  C2_v2() { const c = PK([12, 18, 24, 36, 48]); const ds = []; for (let i = 2; i < c; i++) if (c % i === 0) ds.push(i); const a = PK(ds); let b; do { b = PK(ds); } while (b === a);
    return hq(`y は x に 反比例し、x が ${a} の とき y は ${c / a} です。y が ${c / b} の とき、x は？`, b, `x × y ＝ ${c}（決まった数）。x ＝ ${c} ÷ ${c / b}。`); },
  C3_v1() { const n = RND(2, 9), p = PK([30, 40, 50, 60, 80, 120]); return hq(`${n}こで ${p * n}円の ガム。1こ あたり 何円？`, p, '代金 ÷ こ数。', '円'); },
  C3_v2() { const n = RND(3, 7), m = RND(12, 40); return hq(`${n}日間 本を 読み、1日 平均 ${m}ページ でした。ぜんぶで 何ページ 読んだ？`, n * m, '平均 × 日数 ＝ 合計。', 'ページ'); },
  C4_v1() { const v = PK([4, 40, 50, 60, 80]), t = RND(2, 5); return hq(`${v * t}km を 時速 ${v}km で 進むと 何時間 かかる？`, t, '時間 ＝ 道のり ÷ 速さ。', '時間'); },
  C4_v2() { const v = PK([60, 70, 75, 80, 90]), t = PK([12, 20, 24, 30, 40]); return hq(`分速 ${v}m で ${t}分 歩いた 道のりは 何km？`, saN(v * t / 1000), `${v} × ${t} ＝ ${v * t}m。1km ＝ 1000m。`, 'km'); },
  C5_v1() { const b = PK([20, 25, 40, 50]), a = (b / 5) * RND(1, 4); return hq(`${a}人は ${b}人の 何% ですか。`, saN(a / b * 100), `${a} ÷ ${b} ＝ ${saN(a / b)} → 100倍 して %。`, '%'); },
  C5_v2() { const p = PK([10, 20, 25, 40]), N = PK([40, 80, 120, 200]); return hq(`クラブの ${p}% に あたる ${N * p / 100}人が 6年生 です。クラブ 全体は 何人？`, N, `全体 × ${p / 100} ＝ ${N * p / 100} → 全体 ＝ ${N * p / 100} ÷ ${p / 100}。`, '人'); },
  C6_v1() { let a, b; do { a = RND(1, 9); b = RND(2, 9); } while (a === b); return hq(`${a}：${b} の 比の 値は？（分数で）`, saFr(a, b), `比の 値 ＝ ${a} ÷ ${b}。`); },
  C6_v2() { let a, b; do { a = RND(1, 7); b = RND(2, 9); } while (a === b || qgcd(a, b) !== 1); const k = RND(2, 9);
    return hq(`${a}：${b} ＝ ${a * k}：□　□に 入る 数は？`, b * k, `${a} → ${a * k} は ${k}倍。${b} も ${k}倍。`); },
  // ---- データの活用 ----
  D1_v1() { let a, b, c; do { a = RND(2, 8) * 5; b = RND(2, 6) * 5; c = RND(1, 4) * 5; } while (a + b + c >= 95);
    return hq(`帯グラフで、A が ${a}%、B が ${b}%、C が ${c}%、のこりが「その他」です。その他は 何%？`, 100 - a - b - c, '全体は 100%。', '%'); },
  D1_v2() { const N = PK([40, 60, 80, 120, 200]), p = PK([5, 10, 15, 20, 25, 30, 35, 40, 45]); if ((N * p) % 100) return GEN.D1_v2();
    return hq(`${N}人に 聞いた 円グラフで、${p}% の 部分は 何人？`, N * p / 100, `${N} × ${p / 100}。`, '人'); },
  D2_v1() { const mode = RND(3, 9), xs = shuf([mode, mode, mode, ...Array.from({ length: 4 }, (_, i) => mode + i + 1)]), rng = Math.random() < 0.5;
    return rng ? hq(`${xs.join('、')} の ちらばりの 範囲（いちばん 大きい 値 − いちばん 小さい 値）は？`, Math.max(...xs) - Math.min(...xs), '最大 − 最小。')
      : hq(`${xs.join('、')} の 最頻値（いちばん 多く 出てくる 値）は？`, mode, '同じ 値が いくつ あるか 数える。'); },
  D2_v2() { const xs = Array.from({ length: 7 }, () => RND(10, 50)), s = xs.slice().sort((a, b) => a - b); return hq(`${xs.join('、')} の 中央値は？`, s[3], '小さい 順に ならべて、まん中（4番目）。'); },
});
for (const u of UNITS) { u.easy = [...u.easy, u.id + '_v1']; u.norm = [...u.norm, u.id + '_v1', u.id + '_v2']; }
