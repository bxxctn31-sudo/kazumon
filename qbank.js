// 自動で 作った ファイル（tools/build_qbank.py）。直接 書きかえない。

function qnorm(s) {
  s = (s || '').replace(/[０-９．／－]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  return s.replace(/[^0-9.\/\-と]/g, '');
}
function qval(s) {
  s = qnorm(s); if (!s) return null;
  let m = s.match(/^(\d+)と(\d+)\/(\d+)$/);
  if (m) return { v: +m[1] + m[2] / m[3], f: [m[1] * m[3] + +m[2], +m[3]] };
  m = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (m) return { v: m[1] / m[2], f: [+m[1], +m[2]] };
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return { v: +s };
  return null;
}
const qgcd = (a, b) => b ? qgcd(b, a % b) : a;
function qjudge(inp, ans) {
  const al = String(ans).split('|'); if (al.length > 1) { let best = 'n'; for (const a of al) { const r = qjudge1(inp, a); if (r === 'o') return 'o'; if (r !== 'n') best = r; } return best; }
  return qjudge1(inp, ans);
}
function qjudge1(inp, ans) {
  const g = qval(inp); if (g === null) return 'n';
  if (String(ans).startsWith('R:')) { const [lo, hi] = String(ans).slice(2).split(':').map(Number); return g.v >= lo - 1e-9 && g.v <= hi + 1e-9 ? 'o' : 'x'; }
  const e = qval(ans);
  if (Math.abs(g.v - e.v) > 1e-9) return 'x';
  if (g.f && Number.isInteger(g.f[0]) && Number.isInteger(g.f[1]) && g.f[1] !== 1 && qgcd(g.f[0], g.f[1]) !== 1) return 't';
  return 'o';
}
const RND = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const PK = a => a[RND(0, a.length - 1)];
const GEN = {};
const QZNOTE = '分数は 3/4、帯分数は 1と3/4 の ように 入れる。約分して 答えよう。単位は 書かなくて よい。';

// ===== 算数のしあげ：もう1問の 型（build_unit.py が 共通エンジンに 入れる）。答えは 分数なら 約分した 形、小数は 3けた まで =====
const saF = (n, d) => `<span class="f"><span class="n">${n}</span><span class="d">${d}</span></span>`;
const saFr = (n, d) => { const g = qgcd(Math.abs(n), d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
const saPair = () => { const ds = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]; let a = PK(ds), b = PK(ds); while (b === a) b = PK(ds); return [a, b]; };
const saLcm = (a, b) => a / qgcd(a, b) * b;
const saD = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);   // 小数の 誤差を けす
const saN = x => String(+(+x).toPrecision(12));   // 小さい 小数も そのまま 文字に
Object.assign(GEN, {
  sa_kurai() {   // 数の しくみ
    const t = PK(['big', 'dec', 'x10', 'frac']);
    if (t === 'big') { const a = RND(1, 9), b = RND(1, 9), c = RND(1, 9);
      return { q: `1億を ${a}こ、1万を ${b}こ、1を ${c}こ あわせた 数を 数字で 書きましょう。`, a: String(a * 1e8 + b * 1e4 + c), h: '位の 表に 書いて、0 の 位も わすれずに。', r: 'D1' }; }
    if (t === 'dec') { const n = RND(11, 999), u = PK([0.1, 0.01]);
      return { q: `${u} を ${n}こ 集めた 数は？`, a: saN(saD(n * u, 3)), h: `${u} が 10こ で ${saD(u * 10, 2)}。位を 1つずつ 上げて 考える。`, r: 'D1' }; }
    if (t === 'x10') { const x = PK([2.35, 12.3, 0.48, 7.6, 51.2]), up = Math.random() < 0.5, dp = (String(x).split('.')[1] || '').length; const k = up ? PK([10, 100, 1000]) : PK([10, 100, 1000].filter(v => dp + String(v).length - 1 <= 3));
      return up ? { q: `${x} を ${k}倍 した 数は？`, a: saN(saD(x * k, 3)), h: `${k}倍 → 小数点が 右へ ${String(k).length - 1}けた。`, r: 'D1' }
        : { q: `${x} を ${saF(1, k)} に した 数は？`, a: saN(saD(x / k, 6)), h: `1/${k} → 小数点が 左へ ${String(k).length - 1}けた。`, r: 'D1' }; }
    const [n, d] = PK([[1, 4], [3, 4], [1, 5], [2, 5], [3, 8], [7, 20], [9, 25], [1, 2]]);
    return { q: `${saF(n, d)} を 小数で 表しましょう。`, a: saN(n / d), h: `${n} ÷ ${d}。`, r: 'A1' };
  },
  sa_shosu() {   // 小数の たし算・ひき算
    const a = RND(10, 999) / PK([10, 100]), b = RND(10, 999) / PK([10, 100]); const p = Math.random() < 0.5;
    const [x, y] = p ? [a, b] : [Math.max(a, b), Math.min(a, b)];
    return { q: `${x} ${p ? '＋' : '−'} ${y} ＝`, a: saN(saD(p ? x + y : x - y, 3)), h: '小数点を そろえて 書いて 計算する。', r: 'A2' };
  },
  sa_bunka() {   // 分数の たし算・ひき算（通分）
    const [d1, d2] = saPair(); const n1 = saCop(d1), n2 = saCop(d2); const L2 = saLcm(d1, d2);   // 問題の 分数は 約分 できない 形に
    let v1 = n1 * L2 / d1, v2 = n2 * L2 / d2; const p = Math.random() < 0.55 || v1 === v2;
    let [a, b, c, e] = [n1, d1, n2, d2]; if (!p && v1 < v2) { [a, b, c, e] = [n2, d2, n1, d1]; [v1, v2] = [v2, v1]; }
    return { q: `${saF(a, b)} ${p ? '＋' : '−'} ${saF(c, e)} ＝`, a: saFr(p ? v1 + v2 : v1 - v2, L2), h: `分母を ${L2} に 通分 → ${saF(v1, L2)} ${p ? '＋' : '−'} ${saF(v2, L2)}。約分 できれば 約分。`, r: 'T1' };
  },
  sa_seisu() {   // 整数の かけ算・わり算
    if (Math.random() < 0.5) { const a = RND(120, 980), b = RND(12, 98); return { q: `${a} × ${b} ＝`, a: String(a * b), h: '筆算で。くり上がりに 注意。', r: '' }; }
    const b = RND(12, 48), q = RND(12, 45); return { q: `${b * q} ÷ ${b} ＝`, a: String(q), h: '商の 見当を つけて 筆算。', r: '' };
  },
  sa_kakewari() {   // 小数の かけ算・わり算
    const t = PK(['mul', 'mul', 'div']);
    if (t === 'mul') { const a = RND(11, 99) / 10, b = PK([RND(11, 99) / 10, RND(2, 9), RND(11, 99) / 100]);
      return { q: `${a} × ${b} ＝`, a: saN(saD(a * b, 4)), h: '整数で 計算して、けた数の 和だけ 小数点を うつ。', r: 'T3' }; }
    const b = PK([1.2, 2.5, 0.4, 3.5, 0.25, 1.6]), q = PK([2, 3, 4, 6, 8, 12, 2.5, 1.5]);
    const k = Math.pow(10, (String(b).split('.')[1] || '').length);
    return { q: `${saN(saD(b * q, 4))} ÷ ${b} ＝`, a: saN(q), h: `わる数を 整数に（${b} → ${saN(saD(b * k, 3))}）。わられる数も 同じだけ 小数点を うつす。`, r: 'T3' };
  },
  sa_bunjo() {   // 分数の かけ算・わり算
    const d1 = RND(2, 12), n1 = saCop(d1), d2 = RND(2, 12), n2 = saCop(d2); const mul = Math.random() < 0.5;   // 問題の 分数は 約分 できない 形に
    const N = mul ? n1 * n2 : n1 * d2, Dd = mul ? d1 * d2 : d1 * n2;
    return { q: `${saF(n1, d1)} ${mul ? '×' : '÷'} ${saF(n2, d2)} ＝`, a: saFr(N, Dd),
      h: mul ? '分母どうし・分子どうしを かける（とちゅうで 約分）。' : `わる数の 逆数 ${saF(d2, n2)} を かける。`, r: 'T2' };
  },
  sa_kongo() {   // 計算の 順じょ
    const a = RND(20, 90), b = RND(2, 9), c = RND(2, 9); const t = PK([0, 1, 2]);
    if (t === 0) return { q: `${a} − ${b * c} ÷ ${b} ＝`, a: String(a - c), h: '÷ を 先に 計算する。', r: '' };
    if (t === 1) return { q: `${a} ＋ ${b} × ${c} ＝`, a: String(a + b * c), h: '× を 先に 計算する。', r: '' };
    return { q: `(${a} − ${b}) × ${c} ＝`, a: String((a - b) * c), h: '( ) の 中を 先に。', r: '' };
  },
  sa_kimari() {   // くふう
    const t = PK(['25', '125', 'bun', '99']);
    if (t === '25') { const x = RND(3, 49); return { q: `25 × ${x} × 4 ＝`, a: String(100 * x), h: '25 × 4 ＝ 100 を 先に。', r: 'T4' }; }
    if (t === '125') { const x = PK([3.6, 7.2, 2.4, 4.8, 9]); return { q: `1.25 × ${x} × 8 ＝`, a: saN(saD(10 * x, 3)), h: '1.25 × 8 ＝ 10 を 先に。', r: 'T4' }; }
    if (t === 'bun') { const c = PK([2.4, 3.6, 1.5, 4]), a = RND(5, 12), b = RND(1, a - 1);
      return { q: `${c} × ${a + 0.3} − ${b + 0.3} × ${c} ＝`, a: saN(saD(c * (a - b), 3)), h: `(${a + 0.3} − ${b + 0.3}) × ${c} と まとめる。`, r: 'T4' }; }
    const a = RND(3, 9), n = PK([99, 98, 999, 998]); return { q: `${a} × ${n} ＝`, a: String(a * n), h: `${n} ＝ ${n < 100 ? 100 : 1000} − ${(n < 100 ? 100 : 1000) - n} と みる。`, r: 'T4' };
  },
  sa_seishitsu() {   // 公倍数・公約数・偶奇
    const t = PK(['lcm', 'gcd', 'eo']);
    if (t === 'eo') { const ev = Math.random() < 0.5; let ns; do { ns = [RND(10, 9999), RND(10, 9999), RND(10, 9999)]; } while (ns.filter(n => (n % 2 === 0) === ev).length !== 1 || new Set(ns).size < 3);
      return { t: 'choice', q: `つぎの うち、${ev ? '偶数' : '奇数'}は どれ？`, o: ns.map(String), a: String(ns.find(n => (n % 2 === 0) === ev)), h: '一の位を 見る。', r: '' }; }
    const [a, b] = PK([[4, 6], [6, 8], [6, 9], [8, 12], [10, 15], [12, 18], [9, 12], [14, 21], [16, 24]]);
    return t === 'lcm' ? { q: `(${a}、${b}) の 最小公倍数は？`, a: String(saLcm(a, b)), h: `${b} の 倍数を 順に 書いて、${a} で わりきれる ものを さがす。`, r: 'A1' }
      : { q: `(${a}、${b}) の 最大公約数は？`, a: String(qgcd(a, b)), h: `${a} の 約数の うち、${b} も わりきれる いちばん 大きい 数。`, r: 'A1' };
  },
  sa_gaisu() {   // 四捨五入
    const [name, k] = PK([['千', 1000], ['一万', 10000], ['十万', 100000]]); const n = RND(k * 2, k * 99) + RND(0, k - 1);
    return { q: `${n} を 四捨五入して、${name}の位までの がい数に しましょう。`, a: String(Math.round(n / k) * k), h: `${name}の位の 1つ 下の 位を 見る。`, r: '' };
  },
  sa_kakudo() {   // 角度
    const t = PK(['tri', 'quad', 'poly']);
    if (t === 'tri') { const a = RND(30, 80), b = RND(30, 80); return { q: `三角形の 2つの 角が ${a}° と ${b}° です。のこりの 角は？`, a: String(180 - a - b), u: '°', h: '三角形の 角の 和は 180°。', r: '' }; }
    if (t === 'quad') { let a, b, c; do { a = RND(60, 120); b = RND(60, 110); c = RND(50, 100); } while (360 - a - b - c < 40 || 360 - a - b - c > 150); return { q: `四角形の 3つの 角が ${a}°・${b}°・${c}° です。のこりの 角は？`, a: String(360 - a - b - c), u: '°', h: '四角形の 角の 和は 360°。', r: '' }; }
    const n = PK([5, 6, 7, 8]); return { q: `${['', '', '', '', '', '五', '六', '七', '八'][n]}角形の ${n}つの 角の 大きさの 和は？`, a: String(180 * (n - 2)), u: '°', h: `1つの 頂点から 対角線を ひくと 三角形 ${n - 2}つ。`, r: '' };
  },
  sa_men() {   // 面積
    const t = PK(['tri', 'trap', 'para', 'circle', 'rhom']);
    if (t === 'tri') { let b = RND(3, 14), h = RND(2, 12); if ((b * h) % 2) b++; return { q: `底辺 ${b}cm・高さ ${h}cm の 三角形の 面積は？`, a: String(b * h / 2), u: 'cm²', h: '底辺 × 高さ ÷ 2。', r: 'T5' }; }
    if (t === 'trap') { const u = RND(2, 8), l = u + RND(1, 6); let h = RND(2, 8); if (((u + l) * h) % 2) h++; return { q: `上底 ${u}cm・下底 ${l}cm・高さ ${h}cm の 台形の 面積は？`, a: String((u + l) * h / 2), u: 'cm²', h: '(上底 ＋ 下底) × 高さ ÷ 2。', r: 'T5' }; }
    if (t === 'para') { const b = RND(3, 12), h = RND(2, 10); return { q: `底辺 ${b}cm・高さ ${h}cm の 平行四辺形の 面積は？`, a: String(b * h), u: 'cm²', h: '底辺 × 高さ。', r: 'T5' }; }
    if (t === 'rhom') { const a = RND(2, 10) * 2, b = RND(2, 12); return { q: `対角線が ${a}cm と ${b}cm の ひし形の 面積は？`, a: String(a * b / 2), u: 'cm²', h: '対角線 × 対角線 ÷ 2。', r: 'T5' }; }
    const r = RND(1, 10); return { q: `半径 ${r}cm の 円の 面積は？（円周率は 3.14）`, a: saN(saD(r * r * 3.14, 2)), u: 'cm²', h: '半径 × 半径 × 3.14。', r: 'A3' };
  },
  sa_tai() {   // 体積
    const t = PK(['box', 'cube', 'tri', 'cyl']);
    if (t === 'box') { const a = RND(2, 9), b = RND(2, 9), c = RND(2, 9); return { q: `縦 ${a}cm・横 ${b}cm・高さ ${c}cm の 直方体の 体積は？`, a: String(a * b * c), u: 'cm³', h: '縦 × 横 × 高さ。', r: 'T5' }; }
    if (t === 'cube') { const a = RND(2, 10); return { q: `1辺 ${a}cm の 立方体の 体積は？`, a: String(a * a * a), u: 'cm³', h: '1辺 × 1辺 × 1辺。', r: 'T5' }; }
    if (t === 'tri') { let b = RND(2, 8), h = RND(2, 8); if ((b * h) % 2) b++; const H = RND(3, 10); return { q: `底面が 底辺 ${b}cm・高さ ${h}cm の 三角形で、高さ ${H}cm の 三角柱の 体積は？`, a: String(b * h / 2 * H), u: 'cm³', h: '底面積 × 高さ。', r: 'T5' }; }
    const r = RND(1, 5), H = RND(2, 10); return { q: `底面の 半径 ${r}cm・高さ ${H}cm の 円柱の 体積は？（円周率は 3.14）`, a: saN(saD(r * r * 3.14 * H, 2)), u: 'cm³', h: '半径 × 半径 × 3.14 × 高さ。', r: 'T5' };
  },
  sa_tani() {   // 単位
    const it = PK([['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['t', 'kg', 1000], ['L', 'cm³', 1000], ['L', 'mL', 1000], ['m²', 'cm²', 10000], ['km²', 'm²', 1000000], ['m³', 'cm³', 1000000]]);
    const x = PK([2, 3, 5, 1.5, 2.5, 0.4]); const down = Math.random() < 0.6;
    return down ? { q: `${x}${it[0]} ＝ □${it[1]}`, a: saN(saD(x * it[2], 3)), h: `1${it[0]} ＝ ${it[2]}${it[1]}。`, r: 'A4' }
      : { q: `${saN(saD(x * it[2], 3))}${it[1]} ＝ □${it[0]}`, a: saN(x), h: `1${it[0]} ＝ ${it[2]}${it[1]} → ÷ ${it[2]}。`, r: 'A4' };
  },
  sa_hirei() {   // 比例・反比例
    const k = PK([2, 3, 4, 5, 6, 12]), x1 = PK([2, 3, 4]), x2 = PK([6, 8, 12]);
    if (Math.random() < 0.5) return { q: `y は x に 比例し、x が ${x1} の とき y は ${k * x1} です。x が ${x2} の とき、y は？`, a: String(k * x2), h: `決まった数 ＝ ${k * x1} ÷ ${x1} ＝ ${k} → y ＝ ${k} × x。`, r: '' };
    const c = k * 12; return { q: `y は x に 反比例し、x が ${x1} の とき y は ${saN(c / x1)} です。x が ${x2} の とき、y は？`, a: saN(c / x2), h: `決まった数 ＝ ${x1} × ${saN(c / x1)} ＝ ${c} → y ＝ ${c} ÷ x。`, r: '' };
  },
  sa_kisoku() {   // 図形の 棒の きまり
    const [name, first, add] = PK([['正三角形', 3, 2], ['正方形', 4, 3], ['正五角形', 5, 4], ['正六角形', 6, 5]]); const n = PK([10, 15, 20, 30, 50]);
    return { q: `長さの 等しい 棒で ${name}を 横に つなげて 作ります（1こ ${first}本、2こ ${first + add}本 …）。${n}こ 作る とき、棒は 何本？`, a: String(first + add * (n - 1)), u: '本',
      h: `1こ ふえる ごとに ${add}本 ふえる → ${first} ＋ ${add} × (${n} − 1)。`, r: '' };
  },
  sa_hayasa() {   // 速さ
    const t = PK(['v', 'd', 't']);
    if (t === 'v') { const v = PK([40, 45, 50, 60, 80]), h = PK([2, 3, 4]); return { q: `${v * h}km を ${h}時間で 走る 車の 時速は？`, a: String(v), u: 'km', h: '速さ ＝ 道のり ÷ 時間。', r: 'T6' }; }
    if (t === 'd') { const v = PK([60, 70, 75, 80]), m = PK([12, 15, 20, 25]); return { q: `分速 ${v}m で ${m}分 歩くと 何m 進みますか。`, a: String(v * m), u: 'm', h: '道のり ＝ 速さ × 時間。', r: 'T6' }; }
    const v = PK([50, 60, 80]), m = PK([10, 15, 20, 30]); return { q: `${v * m}m を 分速 ${v}m で 歩くと 何分 かかりますか。`, a: String(m), u: '分', h: '時間 ＝ 道のり ÷ 速さ。', r: 'T6' };
  },
  sa_wariai() {   // 割合
    const t = PK(['pct', 'cmp', 'base', 'rate']);
    if (t === 'pct') { const x = PK([0.03, 0.25, 0.6, 1.2, 0.075]); return { q: `${x} を 百分率で 表しましょう。`, a: saN(saD(x * 100, 3)), u: '%', h: '× 100。', r: 'T7' }; }
    const B = PK([40, 80, 200, 500, 1200]), p = PK([5, 15, 20, 25, 30, 75]);
    if (t === 'cmp') return { q: `${B} の ${p}% は いくつ？`, a: saN(saD(B * p / 100, 3)), h: `${B} × ${p / 100}。`, r: 'T7' };
    if (t === 'base') return { q: `□ の ${p}% が ${saN(saD(B * p / 100, 3))} です。□は？`, a: String(B), h: `もとにする量 ＝ 比べる量 ÷ 割合 → ${saN(saD(B * p / 100, 3))} ÷ ${p / 100}。`, r: 'T7' };
    return { q: `${saN(saD(B * p / 100, 3))} は ${B} の 何% ですか。`, a: String(p), u: '%', h: `${saN(saD(B * p / 100, 3))} ÷ ${B} → × 100。`, r: 'T7' };
  },
  sa_hi() {   // 比
    const t = PK(['simp', 'x', 'split']);
    if (t === 'simp') { const a = RND(1, 7), b = RND(1, 7), k = RND(2, 9); const g = qgcd(a, b);
      return { t: 'ratio', strict: true, q: `${a * k} ： ${b * k} を 簡単な 比に しましょう。`, a: [String(a / g), String(b / g)], h: '同じ 数で わる（最大公約数）。', r: 'T7' }; }
    if (t === 'x') { const a = RND(2, 9), b = RND(2, 9), k = RND(2, 8); return { q: `${a} ： ${b} ＝ x ： ${b * k} の x は？`, a: String(a * k), h: `${b} → ${b * k} は ${k}倍 → ${a} も ${k}倍。`, r: 'T7' }; }
    const a = RND(2, 7), b = RND(1, a - 1), k = PK([100, 120, 200, 300]);
    return { q: `${(a + b) * k}円を 兄と 弟で ${a} ： ${b} に 分けます。兄は 何円？`, a: String(a * k), h: `全体を ${a + b} と みる → ${(a + b) * k} × ${saF(a, a + b)}。`, r: 'T7' };
  },
  sa_daihyo() {   // 代表値（5この データ・1つ だけ 重なる）
    const v = []; while (v.length < 4) { const x = RND(3, 20); if (!v.includes(x)) v.push(x); }
    const dup = PK(v); const xs = [...v, dup]; const s = [...xs].sort((a, b) => a - b); const show = [...xs].sort(() => Math.random() - 0.5).join('、');
    const t = PK(['mean', 'mode', 'med']);
    if (t === 'mean') return { q: `${show} の 平均値は？`, a: saN(xs.reduce((a, b) => a + b, 0) / 5), h: `合計 ${xs.reduce((a, b) => a + b, 0)} ÷ 5。`, r: 'T8' };
    if (t === 'mode') return { q: `${show} の 最頻値は？`, a: String(dup), h: 'いちばん 多く 出て くる 値。', r: 'T8' };
    return { q: `${show} の 中央値は？`, a: String(s[2]), h: `小さい 順に 並べて まん中（3番め）：${s.join('、')}。`, r: 'T8' };
  }
});

// ===== やさしい 段階の「もう1問」（しあげ「しぼって 深く」の ② れんしゅう・やさしい 3問 で 使う。2026-10-22 追記） =====
//   h は「見る ところ」だけ（答えは 書かない）。r は ふつうの 型と 同じ やり方の 見本（T1〜T7）。
const saOne = () => { let x; do { x = RND(11, 99); } while (x % 10 === 0); return x; };   // 11〜99（10の 倍数を のぞく）→ ÷10 で 1.1〜9.9
const saCop = d => { let n; do { n = RND(1, d - 1); } while (qgcd(n, d) !== 1); return n; };   // 約分 できない 分子（1〜d−1）
Object.assign(GEN, {
  sa_kakewari1() {   // 小数 × 整数（1けた）、小数 ÷ 整数（1けた・わり切れる）
    const b = RND(2, 9);
    if (Math.random() < 0.5) { const a = saOne() / 10;
      return { q: `${a} × ${b} ＝`, a: saN(saD(a * b, 3)), u: '', h: '整数と 同じように 計算して、かけられる数と 同じ 位置に 小数点を うつ。', r: 'T3' }; }
    let q; do { q = saOne(); } while ((q * b) % 10 === 0);   // わられる数も 小数に する（整数 ÷ 整数に しない）
    return { q: `${saN(saD(q * b / 10, 3))} ÷ ${b} ＝`, a: saN(saD(q / 10, 3)), u: '', h: '商の 小数点は、わられる数の 小数点に そろえて うつ。', r: 'T3' };
  },
  sa_bunka1() {   // 分母が 同じ、または 一方が 他方の 倍数の 分数の たし算・ひき算（答えは 約分。ひき算は 答えが 正）
    const same = Math.random() < 0.4;
    let [d1, d2] = same ? (d => [d, d])(PK([3, 4, 5, 6, 7, 8, 9])) : PK([[2, 4], [2, 6], [2, 8], [3, 6], [3, 9], [4, 8], [5, 10], [3, 12], [4, 12], [6, 12]]);
    if (Math.random() < 0.5) [d1, d2] = [d2, d1];
    let n1 = saCop(d1), n2 = saCop(d2); const L = Math.max(d1, d2);
    let v1 = n1 * L / d1, v2 = n2 * L / d2; const p = Math.random() < 0.5 || v1 === v2;
    if (!p && v1 < v2) [n1, d1, n2, d2, v1, v2] = [n2, d2, n1, d1, v2, v1];
    return { q: `${saF(n1, d1)} ${p ? '＋' : '−'} ${saF(n2, d2)} ＝`, a: saFr(p ? v1 + v2 : v1 - v2, L), u: '',
      h: same ? '分母は そのまま、分子どうしを 計算する。答えは 約分 できるか 見る。' : '大きい ほうの 分母に そろえてから 計算する。答えは 約分 できるか 見る。', r: 'T1' };
  },
  sa_bunjo1() {   // 分数 × 整数、分数 ÷ 整数（整数は 2〜5）
    const d = RND(2, 9), n = saCop(d), k = RND(2, 5), mul = Math.random() < 0.5;
    return { q: `${saF(n, d)} ${mul ? '×' : '÷'} ${k} ＝`, a: mul ? saFr(n * k, d) : saFr(n, d * k), u: '',
      h: mul ? '分母は そのまま、分子に 整数を かける。約分 できるか 見る。' : '分子は そのまま、分母に 整数を かける。約分 できるか 見る。', r: 'T2' };
  },
  sa_men1() {   // 三角形・平行四辺形・長方形の 面積（数は 2〜12。三角形は 底辺 × 高さが 偶数）
    const t = PK(['tri', 'para', 'rect']), x = RND(2, 12), y = RND(2, 12);
    if (t === 'tri') { const b = (x * y) % 2 ? x + 1 : x;   // x・y が どちらも 奇数 → x は 11 以下 なので x ＋ 1 も 12 以下
      return { q: `底辺 ${b}cm・高さ ${y}cm の 三角形の 面積は？`, a: String(b * y / 2), u: 'cm²', h: '三角形 → 底辺 × 高さ ÷ 2。', r: 'T5' }; }
    if (t === 'para') return { q: `底辺 ${x}cm・高さ ${y}cm の 平行四辺形の 面積は？`, a: String(x * y), u: 'cm²', h: '平行四辺形 → 底辺 × 高さ。', r: 'T5' };
    return { q: `縦 ${x}cm・横 ${y}cm の 長方形の 面積は？`, a: String(x * y), u: 'cm²', h: '長方形 → 縦 × 横。', r: 'T5' };
  },
  sa_tai1() {   // 直方体・立方体の 体積（数は 2〜9）
    if (Math.random() < 0.6) { const a = RND(2, 9), b = RND(2, 9), c = RND(2, 9);
      return { q: `縦 ${a}cm・横 ${b}cm・高さ ${c}cm の 直方体の 体積は？`, a: String(a * b * c), u: 'cm³', h: '直方体 → 縦 × 横 × 高さ。', r: 'T5' }; }
    const a = RND(2, 9);
    return { q: `1辺 ${a}cm の 立方体の 体積は？`, a: String(a * a * a), u: 'cm³', h: '立方体 → 1辺 × 1辺 × 1辺。', r: 'T5' };
  },
  sa_hayasa1() {   // 時速・分速（きりの よい 数。単位を なおす 計算は 入れない）
    const car = Math.random() < 0.5, t = PK(['d', 'v', 't']);
    const v = car ? PK([20, 30, 40, 50, 60, 80]) : PK([50, 60, 70, 80, 100]), x = car ? PK([2, 3, 4, 5]) : PK([2, 3, 4, 5, 10]);
    const [sp, du, tu, who, go] = car ? ['時速', 'km', '時間', '車', '走る'] : ['分速', 'm', '分', '人', '歩く'];
    if (t === 'd') return { q: `${sp} ${v}${du} で ${x}${tu} ${go}と、何${du} 進みますか。`, a: String(v * x), u: du, h: '道のり ＝ 速さ × 時間。', r: 'T6' };
    if (t === 'v') return { q: `${v * x}${du} を ${x}${tu}で ${go} ${who}の ${sp}は？`, a: String(v), p: sp, u: du, h: '速さ ＝ 道のり ÷ 時間。', r: 'T6' };
    return { q: `${v * x}${du} を ${sp} ${v}${du} で ${go}と、何${tu} かかりますか。`, a: String(x), u: tu, h: '時間 ＝ 道のり ÷ 速さ。', r: 'T6' };
  },
  sa_wariai1() {   // 「□ の 10%・20%・25%・50% は？」「x は y の 何%？」（きりの よい 数）
    if (Math.random() < 0.5) { const B = PK([20, 40, 60, 80, 100, 120, 160, 200, 240, 300, 400, 500, 600, 800, 1000, 1200]), p = PK([10, 20, 25, 50]);
      return { q: `${B} の ${p}% は いくつ？`, a: String(B * p / 100), u: '', h: `${p}% を 小数に なおして、もとにする量に かける。`, r: 'T7' }; }
    const y = PK([20, 40, 60, 80, 100, 120, 200, 400, 500]), p = PK([10, 20, 25, 50, 75]);
    return { q: `${y * p / 100} は ${y} の 何% ですか。`, a: String(p), u: '%', h: '比べる量 ÷ もとにする量 で 割合。百分率に するには × 100。', r: 'T7' };
  }
});

// ===== しあげ 診断と練習：足りない 単元の 問題の 型（sa_gen.js に ない もの） =====
//  形：{ q, a, h, u? }（数を 入れる）　{ t:'choice', q, o:[…], a }（えらぶ）
const yn = (q, ok, h) => ({ t: 'choice', q, o: ['はい', 'いいえ'], a: ok ? 'はい' : 'いいえ', h });
Object.assign(GEN, {
  a3_easy() { const a = RND(11, 99) / 10, b = RND(11, 99) / 10, p = Math.random() < 0.5; const [x, y] = p ? [a, b] : [Math.max(a, b), Math.min(a, b)];
    return { q: `${x} ${p ? '＋' : '−'} ${y} ＝`, a: saN(saD(p ? x + y : x - y, 2)), h: '小数点を たてに そろえて 計算する。' }; },
  a2_easy() {
    const t = PK(['f2d', 'div']);
    if (t === 'f2d') { const [n, d] = PK([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [7, 10]]);
      return { q: `${saF(n, d)} を 小数で 表しましょう。`, a: saN(n / d), h: `分子 ÷ 分母 → ${n} ÷ ${d}` }; }
    const d = RND(3, 9), n = saCop(d); return { q: `${n} ÷ ${d} の 商を 分数で 表しましょう。`, a: `${n}/${d}`, h: 'わられる数が 分子、わる数が 分母。' };
  },
  a2() {
    const t = PK(['f2d', 'd2f', 'div', 'bai']);
    if (t === 'f2d') { const [n, d] = PK([[3, 8], [7, 20], [9, 25], [1, 8], [5, 4], [9, 4]]); return { q: `${saF(n, d)} を 小数で 表しましょう。`, a: saN(n / d), h: `${n} ÷ ${d}` }; }
    if (t === 'd2f') { const x = PK([0.3, 0.7, 0.9, 0.03, 0.47, 0.25, 0.6, 1.2]); const k = x * 100 % 10 === 0 ? 10 : 100;
      return { q: `${x} を 分数で 表しましょう（約分 しよう）。`, a: saFr(Math.round(x * k), k), h: `0.1 ＝ 1/10、0.01 ＝ 1/100 を 使う。` }; }
    if (t === 'div') { const d = RND(3, 12); let n; do { n = RND(1, 3 * d); } while (n % d === 0); return { q: `${n} ÷ ${d} の 商を 分数で 表しましょう。`, a: saFr(n, d), h: 'わられる数が 分子、わる数が 分母。約分 できるか 見る。' }; }
    const b = RND(2, 9); let a; do { a = RND(2, 9); } while (a % b === 0); return { q: `${a}m は ${b}m の 何倍ですか（分数で）。`, a: saFr(a, b), h: `${a} ÷ ${b} を 分数で。` };
  },
  a8_easy() {
    const t = PK(['mul', 'add']);
    if (t === 'mul') { const p = PK([80, 120, 150, 200]), x = RND(2, 9); return { q: `1本 ${p}円の ペンを x本 買うと 代金は y円。式は ${p} × x ＝ y。x が ${x} の とき、y は？`, a: String(p * x), h: `x に ${x} を あてはめる。` }; }
    const c = PK([150, 200, 250]), x = RND(100, 400); return { q: `x円の おかしと ${c}円の 飲み物を 買うと 代金は y円。式は x ＋ ${c} ＝ y。x が ${x} の とき、y は？`, a: String(x + c), h: `x に ${x} を あてはめる。` };
  },
  a8() {
    const t = PK(['mul', 'sub', 'rev', 'kind']);
    if (t === 'mul') { const k = PK([1.5, 2.5, 3, 4]), x = RND(4, 20); return { q: `高さ x m の 木の ${k}倍の 高さが y m。x が ${x} の とき、y は？`, a: saN(saD(k * x, 2)), h: `y ＝ x × ${k}` }; }
    if (t === 'sub') { const T = PK([1000, 1500, 2000]), x = RND(3, 9) * 100; return { q: `${T}m の コースを x m 走ったら、残りは y m。x が ${x} の とき、y は？`, a: String(T - x), h: `y ＝ ${T} − x` }; }
    if (t === 'rev') { const p = PK([120, 150, 180]), x = RND(3, 8); return { q: `1こ ${p}円の パンを x こ 買ったら ${p * x}円 でした。x は？`, a: String(x), h: `${p} × x ＝ ${p * x} → x ＝ ${p * x} ÷ ${p}` }; }
    const c = PK([150, 200]); return { t: 'choice', q: `「x円の おかしと ${c}円の ジュースを 買った 代金 y円」を 表す 式は？`, o: [`x ＋ ${c} ＝ y`, `x × ${c} ＝ y`, `${c} − x ＝ y`], a: `x ＋ ${c} ＝ y`, h: '合わせた 代金 → たし算。' };
  },
  a10_range() { const k = PK([100, 1000]), n = RND(12, 98) * k; const lo = n - k / 2;
    return { q: `四捨五入して ${k === 100 ? '百' : '千'}の位までの がい数に すると ${n} に なる 整数の うち、いちばん 小さい 数は？`, a: String(lo), h: `1つ 下の 位が 5 なら 切り上げ → ${n} に なる。` }; },
  b1() {
    const S = ['台形', '平行四辺形', 'ひし形', '長方形', '正方形'];
    const P = [['向かい合った 2組の 辺が 平行', [0, 1, 1, 1, 1]], ['4つの 辺の 長さが すべて 等しい', [0, 0, 1, 0, 1]], ['4つの 角が すべて 直角', [0, 0, 0, 1, 1]],
      ['2本の 対角線の 長さが 等しい', [0, 0, 0, 1, 1]], ['2本の 対角線が 垂直に 交わる', [0, 0, 1, 0, 1]]];
    const [p, v] = PK(P), yes = S.filter((_, i) => v[i]), no = S.filter((_, i) => !v[i]), ask = yes.length <= no.length, a = PK(ask ? yes : no);
    return { t: 'choice', q: ask ? `いつでも「${p}」と いえる 四角形は どれ？` : `「${p}」と いつでも いえる とは かぎらない 四角形は どれ？`, o: shuf([a, ...shuf(ask ? no : yes).slice(0, 2)]), a, h: 'ふりかえりコーナー ⑯⑰ の 図で、辺・角・対角線を 見る。' };
  },
  b2() {
    const F = [['正方形', 1, 1, 4], ['長方形', 1, 1, 2], ['ひし形', 1, 1, 2], ['平行四辺形', 0, 1, 0], ['二等辺三角形', 1, 0, 1], ['正三角形', 1, 0, 3], ['正五角形', 1, 0, 5], ['正六角形', 1, 1, 6], ['円', 1, 1, 0]];
    const [n, l, p, ax] = PK(F), t = PK(['l', 'p', 'ax']);
    if (t === 'ax' && ax > 0 && n.startsWith('正')) return { q: `${n}の 対称の 軸は 何本？`, a: String(ax), u: '本', h: '折って 重なる 線を さがす。' };
    const ip = t === 'p' ? 2 : 1, nm = ip === 2 ? '点対称' : '線対称', yes = F.filter(f => f[ip]).map(f => f[0]), no = F.filter(f => !f[ip]).map(f => f[0]), ask = yes.length <= no.length, a = PK(ask ? yes : no);
    return { t: 'choice', q: ask ? `${nm}な 図形は どれ？` : `${nm}で ない 図形は どれ？`, o: shuf([a, ...shuf(ask ? no : yes).slice(0, 2)]), a, h: ip === 2 ? '180° 回して 重なるか。' : '1本の 直線で 折って 重なるか。' };
  },
  b3_easy() { const k = PK([2, 3]), x = RND(2, 6), big = Math.random() < 0.5;
    return big ? { q: `もとの 辺が ${x}cm。${k}倍の 拡大図では 何cm？`, a: String(x * k), u: 'cm', h: `辺は ${k}倍。` }
      : { q: `もとの 辺が ${x * k}cm。${saF(1, k)} の 縮図では 何cm？`, a: String(x), u: 'cm', h: `辺は ${saF(1, k)}。` }; },
  b3() {
    const t = PK(['len', 'ang', 'map', 'gou']);
    if (t === 'len') return GEN.b3_easy();
    if (t === 'ang') { const a = RND(30, 80), k = PK([2, 3]); return { q: `もとの 図形の 角が ${a}°。${k}倍の 拡大図では、その 角は 何度？`, a: String(a), u: '°', h: '角の 大きさは 変わらない。' }; }
    if (t === 'map') { const cm = RND(2, 8), s = PK([1000, 5000, 25000]); return { q: `縮尺 1/${s} の 地図で ${cm}cm の 長さは、実際は 何m？`, a: saN(cm * s / 100), u: 'm', h: `${cm} × ${s} ＝ ${cm * s}cm → m に なおす（÷100）。` }; }
    const a = RND(3, 9); return { q: `合同な 2つの 三角形で、辺アイ と 対応する 辺カキ。アイ が ${a}cm の とき、カキ は 何cm？`, a: String(a), u: 'cm', h: '合同なら 対応する 辺の 長さは 等しい。' };
  },
  b5() { let g; do { g = GEN.sa_men(); } while (g.q.includes('円')); return g; },
  b6_easy() { const r = RND(1, 10); return { q: `半径 ${r}cm の 円の 面積は？（円周率は 3.14）`, a: saN(saD(r * r * 3.14, 2)), u: 'cm²', h: '半径 × 半径 × 3.14' }; },
  b6() {
    const t = PK(['d', 'half', 'r']);
    if (t === 'd') { const d = RND(2, 10) * 2; return { q: `直径 ${d}cm の 円の 面積は？（円周率は 3.14）`, a: saN(saD((d / 2) ** 2 * 3.14, 2)), u: 'cm²', h: `半径は ${d} ÷ 2。` }; }
    if (t === 'half') { const r = PK([2, 4, 6, 10]); return { q: `半径 ${r}cm の 半円の 面積は？（円周率は 3.14）`, a: saN(saD(r * r * 3.14 / 2, 2)), u: 'cm²', h: '円の 面積 ÷ 2。' }; }
    return GEN.b6_easy();
  },
  c2_kind() {
    const L = [['1本 80円の えんぴつの 本数と 代金', '比例'], ['面積 24cm² の 長方形の 縦と 横の 長さ', '反比例'], ['分速 70m で 歩く 時間と 道のり', '比例'],
      ['12km を 進む ときの 時速と かかる 時間', '反比例'], ['1辺の 長さと 正方形の 面積', 'どちらでもない'], ['年れいと 身長', 'どちらでもない'], ['正方形の 1辺の 長さと まわりの 長さ', '比例']];
    const [q, a] = PK(L); return { t: 'choice', q: `「${q}」は 比例？ 反比例？`, o: ['比例', '反比例', 'どちらでもない'], a, h: '表を 作って、2倍・3倍に したら どう なるか 見る。' };
  },
  c3_easy() {
    const t = PK(['ppl', 'avg']);
    if (t === 'ppl') { const m = PK([10, 20, 25, 40]), k = PK([2, 3, 4]); return { q: `${m}m² の 部屋に ${m * k}人。1m² あたり 何人？`, a: String(k), u: '人', h: '人数 ÷ 面積。' }; }
    const d = 7, x = RND(3, 12) * 7 * 10; return { q: `1週間（7日）で ${x}L の 水を 使った。1日 平均 何L？`, a: String(x / 7), u: 'L', h: '合計 ÷ 日数。' };
  },
  c3() {
    const t = PK(['ppl', 'price', 'cmp']);
    if (t === 'ppl') { const m = PK([12, 15, 20, 30]), n = RND(1, 8) * 3; return { q: `${m}m² に ${n}人。1m² あたり 何人？（わりきれる まで）`, a: saN(saD(n / m, 4)), u: '人', h: '人数 ÷ 面積。' }; }
    if (t === 'price') { const L = PK([2, 4, 5]), p = PK([120, 150, 180]); return { q: `${L}L で ${p * L}円の ジュース。1L あたり 何円？`, a: String(p), u: '円', h: '代金 ÷ 量。' }; }
    const a = [20, 12], b = PK([[30, 18], [30, 15], [40, 20]]); const ra = a[1] / a[0], rb = b[1] / b[0];
    return { t: 'choice', q: `A の 部屋：${a[0]}m² に ${a[1]}人、B の 部屋：${b[0]}m² に ${b[1]}人。こんで いるのは？`, o: ['A', 'B', '同じ'], a: ra > rb ? 'A' : ra < rb ? 'B' : '同じ', h: 'どちらも 1m² あたりの 人数に そろえる。' };
  },
  c4_conv() {
    const t = PK(['h2m', 'm2s', 'time']);
    if (t === 'h2m') { const v = PK([60, 120, 180, 240, 300]) / 60 * 60 * 1000 / 1000; const kmh = PK([3, 6, 12, 18, 36]); return { q: `時速 ${kmh}km は 分速 何m？`, a: String(kmh * 1000 / 60), u: 'm', h: `${kmh}km ＝ ${kmh * 1000}m。1時間 ＝ 60分 → ÷ 60。` }; }
    if (t === 'm2s') { const m = PK([60, 120, 180, 300, 600]); return { q: `分速 ${m}m は 秒速 何m？`, a: String(m / 60), u: 'm', h: '1分 ＝ 60秒 → ÷ 60。' }; }
    const v = PK([40, 60, 80]), mi = PK([15, 30, 45]); return { q: `時速 ${v}km で 1時間${mi}分 走ると、何km 進む？`, a: saN(saD(v * (1 + mi / 60), 2)), u: 'km', h: `${mi}分 ＝ ${mi / 60}時間 → 1${String(mi / 60).slice(1)}時間。` };
  },
  c6_easy() { const a = RND(1, 6), b = RND(1, 6), k = RND(2, 6); const g = qgcd(a, b); return { t: 'ratio', q: `${a * k} ： ${b * k} を 簡単な 比に しましょう。`, a: [String(a / g), String(b / g)], h: '両方を 同じ 数（最大公約数）で わる。' }; },
  d1() {
    const L = [['1日の 気温の 変わり方', '折れ線グラフ'], ['クラスごとの 好きな 給食の 人数を くらべる', 'ぼうグラフ'], ['好きな 給食の 割合（全体の 中の わけ方）', '円グラフ・帯グラフ'],
      ['ソフトボール投げの 記録の ちらばり', 'ヒストグラム'], ['1年間の 体重の 変わり方', '折れ線グラフ'], ['学年ごとの 図書室の 利用者数を くらべる', 'ぼうグラフ'], ['50m走の 記録の ちらばり', 'ヒストグラム']];
    const [q, a] = PK(L); return { t: 'choice', q: `「${q}」を 表すのに いちばん 合う グラフは？`, o: ['折れ線グラフ', 'ぼうグラフ', '円グラフ・帯グラフ', 'ヒストグラム'], a, h: '何を 見たいか（変化・くらべる・割合・ちらばり）。' };
  },
  d2_easy() { const xs = [RND(2, 9), RND(2, 9), RND(2, 9), RND(2, 9)]; let s = xs.reduce((a, b) => a + b, 0); const r = s % 4; if (r) xs[0] += 4 - r; s = xs.reduce((a, b) => a + b, 0);
    return { q: `${xs.join('、')} の 平均値は？`, a: String(s / 4), h: `合計 ${s} ÷ 個数 4` }; },
});

// ===== 算数のしあげ 診断と練習：25の 単元カード（東京書籍 新しい算数6 p.196〜219） =====
//  furi: ふりかえりコーナー（p.260〜263）の 番号　pages: しあげの ページ（img/p○○.jpg）
//  easy: チェック練習の 型　norm: 確認テストの 型（GEN の 名前。配列から 順に 回す）
//  kore: これだけは　rei: [問題, [手順…], 答え]　machi: [まちがい, 正しい]　card: カードの 例　rare: つなげられそうな カード
const DOMS = { A: '数と計算', B: '図形', C: '変化と関係・測定', D: 'データの活用' };
const UNITS = [
 { id: 'A1', short: '数の/しくみ', name: '数の しくみ', grade: '4・5年', tb: 'p.197 1・2', pages: [197], furi: [4],
   kore: ['整数も 小数も、<b>10こ 集まると 1つ 上の 位</b>に なる。', '10倍 → 位が 1つ 上がる（小数点が 右へ 1つ）。1/10 → 位が 1つ 下がる。'],
   rei: ['0.01 を 37こ 集めた 数は？', ['0.01 が 10こ で 0.1', '37こ ＝ 0.1 が 3こ と 0.01 が 7こ'], '0.37'],
   machi: ['2.35 × 100 ＝ 2.3500', '× 100 は 小数点が 右へ 2つ → 235'],
   card: ['「位の 部屋」カード', '「10こで 1つ 上」カード'], rare: ['4年 整数の しくみ', '5年 小数の 倍'],
   easy: ['sa_kurai'], norm: ['sa_kurai'] },
 { id: 'A2', short: '分数と/小数', name: '分数と 小数・わり算と 分数', grade: '3〜5年', tb: 'p.197 3・4', pages: [197], furi: [6],
   kore: ['<b>a ÷ b ＝ a/b</b>（わられる数が 分子、わる数が 分母）。', '分数 → 小数は 分子 ÷ 分母。小数 → 分数は 0.1 ＝ 1/10、0.01 ＝ 1/100 を 使う。'],
   rei: ['3/4 を 小数で 表すと？', ['分数は わり算の 答え', '3 ÷ 4 を 計算する'], '0.75'],
   machi: ['3 ÷ 5 ＝ 5/3', 'わられる数 3 が 分子 → 3/5'],
   card: ['「わり算は 分数に できる」カード', '「1/10 ＝ 0.1」カード'], rare: ['5年 分数と 小数・整数の 関係', '3年 分数'],
   easy: ['a2_easy'], norm: ['a2'] },
 { id: 'A3', short: '小数の/＋ と −', name: '小数の たし算・ひき算', grade: '3・4年', tb: 'p.198 5', pages: [198], furi: [4],
   kore: ['<b>小数点の 位置を そろえて</b> 書いて、整数と 同じように 計算する。', '答えの 小数点も、そのまま 下に おろす。'],
   rei: ['2.53 ＋ 8.6 ＝', ['小数点を たてに そろえる（8.6 は 8.60 と 考える）', '整数と 同じように たす'], '11.13'],
   machi: ['4.8 − 2 ＝ 4.6（2 を 0.2 と まちがえた）', '2 は 2.0 → 4.8 − 2.0 ＝ 2.8'],
   card: ['「小数点 そろえ」カード', '「0 を つけて そろえる」カード'], rare: ['3年 小数', '4年 小数の しくみ'],
   easy: ['a3_easy'], norm: ['sa_shosu'] },
 { id: 'A4', short: '分数の/＋ と −', name: '分数の たし算・ひき算', grade: '4・5年', tb: 'p.198 6', pages: [198], furi: [10, 8],
   kore: ['分母が ちがう ときは、<b>通分</b>（分母を そろえる）してから 分子を 計算する。', '答えは <b>約分</b> できるか かならず 見る。'],
   rei: ['1/2 ＋ 1/3 ＝', ['2 と 3 の 公倍数 6 に 通分：3/6 ＋ 2/6', '分子どうしを たす'], '5/6'],
   machi: ['1/2 ＋ 1/3 ＝ 2/5（分母も たした）', '分母は そろえるだけ。たさない → 5/6'],
   card: ['「通分」カード', '「約分 チェック」カード'], rare: ['5年 分数の たし算・ひき算', '4年 同じ 分母の 分数'],
   easy: ['sa_bunka1'], norm: ['sa_bunka'] },
 { id: 'A5', short: '計算の/きまり', name: '計算の きまり・計算の 順じょ', grade: '4〜6年', tb: 'p.198 7・8、p.199 11・12', pages: [198, 199], furi: [3],
   kore: ['<b>( ) の 中 → × ÷ → ＋ −</b> の 順。同じ なかまは 左から。', '(■＋●)×▲ ＝ ■×▲＋●×▲ などの きまりで くふうできる。'],
   rei: ['25 × 7 × 4 ＝', ['25 × 4 ＝ 100 を 先に（かける 順を かえても よい）', '100 × 7'], '700'],
   machi: ['30 ＋ 4 × 5 ＝ 170（左から 計算した）', '× を 先に：4 × 5 ＝ 20 → 30 ＋ 20 ＝ 50'],
   card: ['「× ÷ が 先」カード', '「100 を つくる」カード'], rare: ['4年 計算の きまり', '5年 小数の くふう'],
   easy: ['sa_kongo'], norm: ['sa_kongo', 'sa_kimari'] },
 { id: 'A6', short: '整数小数/× と ÷', name: '整数・小数の かけ算・わり算', grade: '3〜5年', tb: 'p.199 10①〜⑫', pages: [199], furi: [7, 9, 1, 2],
   kore: ['小数の かけ算：小数点が ない ものと して 計算し、<b>小数点の 右の けた数の 和</b>だけ 小数点を うつ。', '小数の わり算：<b>わる数を 整数に</b>。わられる数の 小数点も 同じだけ うつす。'],
   rei: ['1.7 × 3.6 ＝', ['17 × 36 ＝ 612', 'けた数は 1 ＋ 1 ＝ 2 → 6.12'], '6.12'],
   machi: ['9.1 ÷ 2.6 で わられる数の 小数点を うつさない', 'わる数を ×10 → わられる数も ×10：91 ÷ 26'],
   card: ['「けた数の 和」カード', '「わる数を 整数に」カード'], rare: ['5年 小数の かけ算・わり算', '4年 わり算の 性質'],
   easy: ['sa_kakewari1'], norm: ['sa_kakewari', 'sa_seisu'] },
 { id: 'A7', short: '分数の/× と ÷', name: '分数の かけ算・わり算', grade: '6年', tb: 'p.199 10⑬〜⑱', pages: [199], furi: [8],
   kore: ['かけ算：<b>分母どうし・分子どうし</b>を かける（とちゅうで 約分）。', 'わり算：<b>わる数の 逆数</b>を かける。'],
   rei: ['2/3 ÷ 4/5 ＝', ['わる数を 逆数に：2/3 × 5/4', '約分して 1/3 × 5/2'], '5/6'],
   machi: ['2/3 ÷ 4/5 ＝ 8/15（そのまま かけた）', 'わる数 4/5 を ひっくり返して かける → 5/6'],
   card: ['「逆数を かける」カード', '「とちゅうで 約分」カード'], rare: ['6年 分数の かけ算', '5年 約分'],
   easy: ['sa_bunjo1'], norm: ['sa_bunjo'] },
 { id: 'A8', short: '文字の/式', name: '文字を 使った 式', grade: '6年', tb: 'p.198 9、p.199 13', pages: [198, 199], furi: [],
   kore: ['わからない 数や 変わる 数を <b>x や y</b> で 表して、<b>文章の とおりの 順に</b> 式を 書く。', 'x に 数を あてはめると、y の 値が 決まる。'],
   rei: ['1本 150円の 飲み物を x本 買うと 代金は y円。x が 5 の とき y は？', ['式は 150 × x ＝ y', 'x に 5 を あてはめる：150 × 5'], '750'],
   machi: ['「x円の おかしと 150円の 飲み物」を x × 150 ＝ y', '合わせた 代金 → x ＋ 150 ＝ y'],
   card: ['「文章の 順に 式」カード', '「x に あてはめる」カード'], rare: ['3年 □を 使った 式', '4年 ○と □の 関係'],
   easy: ['a8_easy'], norm: ['a8'] },
 { id: 'A9', short: '約数/倍数', name: '偶数・奇数、約数・倍数', grade: '5年', tb: 'p.200 14〜16', pages: [200], furi: [],
   kore: ['偶数は 2で わりきれる 数（一の位が 0・2・4・6・8）。', '<b>公倍数</b>：どちらの 倍数にも なる 数。<b>公約数</b>：どちらも わりきれる 数。'],
   rei: ['(6、8) の 最小公倍数は？', ['8 の 倍数を 順に：8、16、24…', '6 で わりきれる 最初の 数'], '24'],
   machi: ['(8、12) の 最大公約数を 2 と した', 'いちばん 大きい 公約数 → 4'],
   card: ['「大きい ほうの 倍数から さがす」カード', '「一の位で 偶数・奇数」カード'], rare: ['5年 偶数と 奇数、倍数と 約数', '5年 通分・約分'],
   easy: ['sa_seishitsu'], norm: ['sa_seishitsu'] },
 { id: 'A10', short: 'がい数', name: 'がい数・見積もり', grade: '4年', tb: 'p.200 17〜19', pages: [200], furi: [5],
   kore: ['<b>四捨五入</b>：求める 位の <b>1つ 下の 位</b>が 0〜4 → 切り捨て、5〜9 → 切り上げ。', '「以上」は その 数を ふくむ、「未満」は ふくまない。'],
   rei: ['24351 を 千の位までの がい数に すると？', ['1つ 下の 百の位を 見る → 3', '3 は 切り捨て'], '24000'],
   machi: ['24351 を 千の位まで → 25000（千の位を 見た）', '見るのは 1つ 下の 百の位 → 24000'],
   card: ['「1つ 下を 見る」カード', '「以上・未満」カード'], rare: ['4年 がい数', '4年 見積もり'],
   easy: ['sa_gaisu'], norm: ['sa_gaisu', 'a10_range'] },
 { id: 'B1', short: '四角形の/性質', name: '四角形の 性質', grade: '2〜4年', tb: 'p.202 1', pages: [202], furi: [16, 17],
   kore: ['平行四辺形：向かい合った <b>2組の 辺が 平行</b>。ひし形：<b>4つの 辺が 等しい</b>。', '長方形：4つの 角が 直角。正方形：長方形 でも あり、ひし形 でも ある。'],
   rei: ['2本の 対角線が 垂直に 交わる 四角形を 1つ 言うと？', ['ふりかえりコーナー ⑰ の 図を 見る', '対角線が 直角に 交わって いる 形'], 'ひし形（正方形も）'],
   machi: ['正方形は ひし形では ない', '4つの 辺が 等しい → 正方形も ひし形の なかま'],
   card: ['「辺・角・対角線で 見る」カード', '「なかま分け」カード'], rare: ['4年 垂直・平行と 四角形', '2年 三角形と 四角形'],
   easy: ['b1'], norm: ['b1'] },
 { id: 'B2', short: '対称な/図形', name: '対称な 図形', grade: '6年', tb: 'p.203 2・4', pages: [203], furi: [],
   kore: ['<b>線対称</b>：1本の 直線で 折ると ぴったり 重なる。', '<b>点対称</b>：1つの 点の まわりに 180° 回すと ぴったり 重なる。'],
   rei: ['平行四辺形は 線対称？ 点対称？', ['折って 重なるか 考える → 重ならない', '180° 回すと 重なる'], '点対称'],
   machi: ['長方形の 対角線を 対称の 軸と した', '長方形の 軸は 向かい合う 辺の まん中を 通る 2本'],
   card: ['「折る・回す」カード', '「対応する 点を 結ぶ」カード'], rare: ['6年 対称な 図形', '5年 合同'],
   easy: ['b2'], norm: ['b2'] },
 { id: 'B3', short: '合同/拡大図', name: '合同・拡大図と 縮図', grade: '5・6年', tb: 'p.203 3', pages: [203], furi: [18, 19],
   kore: ['<b>合同</b>：形も 大きさも 同じ。対応する 辺の 長さ・角の 大きさは 等しい。', '<b>拡大図・縮図</b>：形は 同じ。辺の 長さは 同じ 倍率、<b>角の 大きさは 変わらない</b>。'],
   rei: ['3cm の 辺は、2倍の 拡大図では 何cm？', ['対応する 辺は すべて 2倍', '3 × 2'], '6'],
   machi: ['2倍の 拡大図で 角も 2倍に した', '角の 大きさは そのまま'],
   card: ['「辺は 倍・角は そのまま」カード', '「3つ はかれば かける」カード'], rare: ['5年 合同な 図形', '6年 拡大図と 縮図'],
   easy: ['b3_easy'], norm: ['b3'] },
 { id: 'B4', short: '角の/大きさ', name: '角の 大きさ', grade: '5年', tb: 'p.203 5', pages: [203], furi: [21, 20],
   kore: ['三角形の 3つの 角の 和は <b>180°</b>、四角形の 4つの 角の 和は <b>360°</b>。', '多角形は 三角形に 分けて 考える。'],
   rei: ['三角形の 2つの 角が 60° と 70°。のこりは？', ['3つの 和は 180°', '180 − 60 − 70'], '50'],
   machi: ['五角形の 角の 和を 360° と した', '三角形 3つに 分けられる → 180 × 3 ＝ 540°'],
   card: ['「三角形に 分ける」カード', '「180° と 360°」カード'], rare: ['5年 図形の 角', '4年 角の 大きさ'],
   easy: ['sa_kakudo'], norm: ['sa_kakudo'] },
 { id: 'B5', short: '三角形/の面積', name: '三角形・四角形の 面積', grade: '4・5年', tb: 'p.204 6、p.205 7', pages: [204, 205], furi: [23],
   kore: ['平行四辺形 ＝ 底辺 × 高さ、<b>三角形 ＝ 底辺 × 高さ ÷ 2</b>、台形 ＝ (上底 ＋ 下底) × 高さ ÷ 2。', '高さは 底辺に <b>垂直</b>な 長さ。'],
   rei: ['上底 4cm・下底 6cm・高さ 3cm の 台形の 面積は？', ['(上底 ＋ 下底) × 高さ ÷ 2', '(4 ＋ 6) × 3 ÷ 2'], '15'],
   machi: ['三角形で ÷ 2 を わすれた', '三角形は 平行四辺形の 半分 → ÷ 2'],
   card: ['「知っている 形に 変える」カード', '「半分 → ÷2」カード'], rare: ['5年 四角形と 三角形の 面積', '4年 面積'],
   easy: ['sa_men1'], norm: ['b5'] },
 { id: 'B6', short: '円の/面積', name: '円の 面積', grade: '6年', tb: 'p.205 8', pages: [205], furi: [22],
   kore: ['<b>円の 面積 ＝ 半径 × 半径 × 3.14</b>。', '直径が わかって いる ときは、まず 半分に して 半径に する。'],
   rei: ['直径 10cm の 円の 面積は？', ['半径は 10 ÷ 2 ＝ 5', '5 × 5 × 3.14'], '78.5'],
   machi: ['直径 10cm で 10 × 10 × 3.14 と した', '使うのは 半径 → 5 × 5 × 3.14'],
   card: ['「半径 × 半径 × 3.14」カード', '「直径 → 半分」カード'], rare: ['6年 円の 面積', '5年 円周'],
   easy: ['b6_easy'], norm: ['b6'] },
 { id: 'B7', short: '体積', name: '体積', grade: '5・6年', tb: 'p.205 9・10', pages: [205], furi: [25, 24],
   kore: ['直方体 ＝ 縦 × 横 × 高さ、立方体 ＝ 1辺 × 1辺 × 1辺。', '<b>角柱・円柱 ＝ 底面積 × 高さ</b>。'],
   rei: ['底面の 半径 2cm・高さ 5cm の 円柱の 体積は？', ['底面積 ＝ 2 × 2 × 3.14 ＝ 12.56', '12.56 × 5'], '62.8'],
   machi: ['三角柱で 底面の 三角形の ÷ 2 を わすれた', '底面積を 先に 正しく 出す'],
   card: ['「底面積 × 高さ」カード', '「1cm³ が 何こ」カード'], rare: ['5年 直方体の 体積', '6年 角柱と 円柱'],
   easy: ['sa_tai1'], norm: ['sa_tai'] },
 { id: 'C1', short: '単位の/しくみ', name: '単位の しくみ', grade: '2〜5年', tb: 'p.207 1・2', pages: [207], furi: [],
   kore: ['k（キロ）＝ 1000倍、c（センチ）＝ 1/100、m（ミリ）＝ 1/1000。', '面積・体積は 1辺の 倍が 2回・3回 かかる（1m² ＝ 10000cm²）。'],
   rei: ['2.5km ＝ □m', ['1km ＝ 1000m', '2.5 × 1000'], '2500'],
   machi: ['1m² ＝ 100cm² と した', '1m ＝ 100cm → 100 × 100 ＝ 10000cm²'],
   card: ['「キロ ＝ 1000」カード', '「面積は 2回 かける」カード'], rare: ['2年 長さ', '5年 体積の 単位'],
   easy: ['sa_tani'], norm: ['sa_tani'] },
 { id: 'C2', short: '比例/反比例', name: '変わり方・比例と 反比例', grade: '4・6年', tb: 'p.208 1〜3', pages: [208], furi: [13],
   kore: ['<b>比例</b>：x が 2倍・3倍 → y も 2倍・3倍。y ＝ 決まった数 × x。', '<b>反比例</b>：x が 2倍・3倍 → y は 1/2・1/3。x × y ＝ 決まった数。'],
   rei: ['y は x に 比例。x が 3 の とき y は 12。x が 8 の とき y は？', ['決まった数 ＝ 12 ÷ 3 ＝ 4', 'y ＝ 4 × 8'], '32'],
   machi: ['x が ふえると y が へる → ぜんぶ 反比例', 'x × y が いつも 同じ ときだけ 反比例'],
   card: ['「決まった数を 見つける」カード', '「表を たてに 見る」カード'], rare: ['4年 変わり方', '5年 比例'],
   easy: ['sa_hirei'], norm: ['sa_hirei', 'c2_kind'] },
 { id: 'C3', short: '単位量', name: '単位量あたりの 大きさ', grade: '5年', tb: 'p.210 4・5', pages: [210], furi: [11],
   kore: ['ちがう 2つの 量は、<b>1あたり</b>に そろえて くらべる。', 'こみぐあい ＝ 人数 ÷ 面積、1日 平均 ＝ 合計 ÷ 日数。'],
   rei: ['30m² に 12人。1m² あたり 何人？', ['人数 ÷ 面積', '12 ÷ 30'], '0.4'],
   machi: ['面積 ÷ 人数 で こみぐあいを 出し、大きい ほうを こむと した', '人数 ÷ 面積 なら 大きい ほうが こんで いる'],
   card: ['「1あたりに そろえる」カード', '「何 ÷ 何？」カード'], rare: ['5年 単位量あたりの 大きさ', '5年 平均'],
   easy: ['c3_easy'], norm: ['c3'] },
 { id: 'C4', short: '速さ', name: '速さ', grade: '5年', tb: 'p.209、p.210 6・7', pages: [209, 210], furi: [11],
   kore: ['<b>速さ ＝ 道のり ÷ 時間</b>、道のり ＝ 速さ × 時間、時間 ＝ 道のり ÷ 速さ。', '時速 → 分速 は ÷ 60、分速 → 秒速 は ÷ 60。'],
   rei: ['500m を 4分で 走る。分速は？', ['速さ ＝ 道のり ÷ 時間', '500 ÷ 4'], '125'],
   machi: ['時速 40km で 1時間15分 → 40 × 1.15', '15分 ＝ 0.25時間 → 40 × 1.25 ＝ 50'],
   card: ['「1分間に 何m」カード', '「時間を 小数に」カード'], rare: ['5年 速さ', '5年 単位量あたり'],
   easy: ['sa_hayasa1'], norm: ['sa_hayasa', 'c4_conv'] },
 { id: 'C5', short: '割合', name: '割合・百分率', grade: '5年', tb: 'p.211、p.212 8〜10', pages: [211, 212], furi: [14],
   kore: ['<b>割合 ＝ 比べられる量 ÷ もとにする量</b>。', '百分率は 割合 × 100（0.25 → 25%）。'],
   rei: ['80 の 25% は？', ['25% ＝ 0.25', '80 × 0.25'], '20'],
   machi: ['900人 は 750人の 何%？ → 750 ÷ 900', 'もとにする量（先週 750人）で わる → 900 ÷ 750 ＝ 1.2 → 120%'],
   card: ['「もとにする量を さがす」カード', '「% → 小数」カード'], rare: ['5年 割合', '4年 倍'],
   easy: ['sa_wariai1'], norm: ['sa_wariai'] },
 { id: 'C6', short: '比', name: '比', grade: '6年', tb: 'p.212 11・12', pages: [212], furi: [],
   kore: ['比の 両方に 同じ 数を かけても、わっても、<b>等しい 比</b>。', '全体を 比で 分ける ときは、全体を「比の 和」と みる。'],
   rei: ['15 ： 9 を 簡単な 比に すると？', ['15 と 9 の 最大公約数 3 で わる', '5 ： 3'], '5：3'],
   machi: ['3：2 で 1000mL → 牛乳は 1000 × 2/3', '全体は 3 ＋ 2 ＝ 5 → 1000 × 2/5 ＝ 400'],
   card: ['「同じ 数で わる」カード', '「比の 和が 全体」カード'], rare: ['6年 比', '5年 割合'],
   easy: ['c6_easy'], norm: ['sa_hi'] },
 { id: 'D1', short: 'グラフ', name: 'グラフの 選び方・読み取り', grade: '3〜5年', tb: 'p.214 1', pages: [214], furi: [],
   kore: ['変化を 見る → <b>折れ線グラフ</b>。量を くらべる → <b>ぼうグラフ</b>。', '全体の 中の 割合 → <b>円グラフ・帯グラフ</b>。ちらばり → <b>ヒストグラム</b>。'],
   rei: ['1年間の 気温の 変わり方を 表すには？', ['「変わり方」を 見たい', '変化 → 折れ線'], '折れ線グラフ'],
   machi: ['割合が 同じ だから 人数も 同じ', '全体の 人数が ちがえば 人数も ちがう'],
   card: ['「目的で グラフを 選ぶ」カード', '「割合と 人数は ちがう」カード'], rare: ['4年 折れ線グラフ', '5年 割合の グラフ'],
   easy: ['d1'], norm: ['d1'] },
 { id: 'D2', short: '代表値', name: '代表値・ヒストグラム', grade: '6年', tb: 'p.215 2', pages: [215], furi: [12],
   kore: ['<b>平均値</b> ＝ 合計 ÷ 個数。<b>中央値</b>：小さい 順に 並べた まん中。<b>最頻値</b>：いちばん 多い 値。', 'データの 数が 偶数なら、まん中 2つの 平均が 中央値。'],
   rei: ['4、7、7、9、13 の 中央値は？', ['小さい 順に 並んで いる', '5この まん中は 3番め'], '7'],
   machi: ['並べかえずに まん中を 中央値と した', 'かならず 小さい 順に 並べてから'],
   card: ['「並べて まん中」カード', '「合計 ÷ 個数」カード'], rare: ['5年 平均', '6年 データの 調べ方'],
   easy: ['d2_easy'], norm: ['sa_daihyo'] },
];
