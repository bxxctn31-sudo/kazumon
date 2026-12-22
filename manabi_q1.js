// ===== カズモン 第43版：授業モード「算数の しあげ」の 問題（前半：数と計算）=====
//  MQ.S[型] = { n: 名前, g: [形の ちがう 問題を つくる 関数…] }。問題 = { q, a, u, t, o, h:[とき方の 順じょ] }
//  計算の 式は 教科書と 同じ 数。文章題・図の 問題は このアプリの ために つくった もの。
const MQ = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), P = a => a[R(0, a.length - 1)], sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const d = x => String(+(+x).toFixed(6)), gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
  // 分数：[分子, 分母]
  const F = (n, m = 1) => { const g = gcd(Math.abs(n), m) || 1; return [n / g, m / g]; }, fs = f => { f = F(f[0], f[1]); return f[1] === 1 ? String(f[0]) : `${f[0]}/${f[1]}`; };
  const pf = s => { let m = String(s).match(/^(\d+)と(\d+)\/(\d+)$/); if (m) return [+m[1] * +m[3] + +m[2], +m[3]]; m = String(s).match(/^(\d+)\/(\d+)$/); if (m) return [+m[1], +m[2]]; const k = 10 ** ((String(s).split('.')[1] || '').length); return F(Math.round(+s * k), k); };
  const fo = { '＋': (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), '−': (a, b) => F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]), '×': (a, b) => F(a[0] * b[0], a[1] * b[1]), '÷': (a, b) => F(a[0] * b[1], a[1] * b[0]) };
  const Q = (q, a, h, x) => Object.assign({ q, a: String(a), h: [].concat(h) }, x), C = (q, a, w, h, x) => Object.assign({ q, a: String(a), t: 'choice', o: sh([...new Set([a, ...w].map(String))]).slice(0, 6), h: [].concat(h) }, x);
  const Ck = (q, a, list, h, x) => Object.assign({ q, a: String(a), t: 'choice', o: list.map(String), h: [].concat(h) }, x);   // えらぶ 順を かえない
  // 1つの 計算 a op b ＝ c を いろいろな 形に する
  const VB = { '＋': (a, b) => P([`${a} と ${b} の 和は いくつ？`, `${a} より ${b} 大きい 数は？`]), '−': (a, b) => P([`${a} と ${b} の 差は いくつ？`, `${a} より ${b} 小さい 数は？`]), '×': (a, b) => P([`${a} を ${b}倍した 数は？`, `${a} と ${b} の 積は いくつ？`]), '÷': (a, b) => P([`${a} を ${b} で わった 商は？`, `${b} を 何倍すると ${a} に なる？`]) };
  const forms = (op, mk, words) => {   // mk() → {a, b, c, w:[ありがちな まちがい], h}
    const f = fn => () => { const m = mk(); return fn(m); };
    const inv = { '＋': m => [`□ ＋ ${m.b} ＝ ${m.c}`, `□ は ${m.c} − ${m.b} で もとめる。`], '−': m => [`□ − ${m.b} ＝ ${m.c}`, `□ は ${m.c} ＋ ${m.b} で もとめる。`], '×': m => [`□ × ${m.b} ＝ ${m.c}`, `□ は ${m.c} ÷ ${m.b} で もとめる。`], '÷': m => [`□ ÷ ${m.b} ＝ ${m.c}`, `□ は ${m.c} × ${m.b} で もとめる。`] };
    const g = [f(m => Q(`${m.a} ${op} ${m.b} ＝`, m.c, m.h)), f(m => { const [q, h] = inv[op](m); return Q(`□に あてはまる 数を 書こう。<br>${q}`, m.a, [h, `たしかめ：${m.a} ${op} ${m.b} ＝ ${m.c}`]); }),
      f(m => Q(VB[op](m.a, m.b), m.c, [`式は ${m.a} ${op} ${m.b}`, ...m.h])), f(m => C(`${m.a} ${op} ${m.b} の 答えは どれ？`, m.c, m.w, m.h)), f(m => Q(`まちがい さがし。<br>「${m.a} ${op} ${m.b} ＝ ${m.w[0]}」は まちがっている。正しい 答えは？`, m.c, m.h))];
    if (words) g.push(f(m => { const [q, u] = P(words)(m.a, m.b); return Q(q, m.c, [`式は ${m.a} ${op} ${m.b}`, ...m.h], { u }); }));
    return g; };
  const T = {}, S = {};
  return { R, P, sh, d, gcd, lcm, F, fs, pf, fo, Q, C, Ck, forms, S, T, B: {} };
})();
{
  const { R, P, d, gcd, lcm, F, fs, pf, fo, Q, C, Ck, forms, S, B, T } = MQ;
  const uniq = (c, l) => l.map(String).filter((x, i, a) => x !== String(c) && a.indexOf(x) === i && !/NaN|-/.test(x));
  // ---------- 1 数の 表し方と しくみ（p.197）----------
  const jn = n => { let o = '', x = Math.floor(n / 1e8), y = Math.floor(n % 1e8 / 1e4), z = n % 1e4; if (x) o += x + '億'; if (y) o += y + '万'; if (z) o += z; return o; };
  B.oku = (a, b, c) => { const n = a * 1e8 + b * 1e6 + c * 1e4; return Q(`1億を ${a}こ、100万を ${b}こ、1万を ${c}こ 合わせた 数を 数字で 書こう。`, n, [`1億が ${a}こ → ${a}億`, `100万が ${b}こ → ${b * 100}万、1万が ${c}こ → ${c}万`, `合わせて ${jn(n)} ＝ ${n}（0の 数に 注意）`]); };
  B.nanko = (n, k) => Q(`${n * k} は、${k} を 何こ 集めた 数？`, n, [`${n * k} ÷ ${k} と 考える。`, `${k} の 0 の 数だけ、おわりの 0 を とる → ${n}`], { u: 'こ' });
  S.oku = { n: '大きな 数の しくみ', g: [() => B.oku(R(1, 9), R(1, 9), R(1, 9)), () => B.nanko(R(12, 98) * 10 + R(1, 9), P([100, 1000])),
    () => { const a = R(2, 9), b = R(1, 9); return Q(`${a}億${b * 100}万 は、100万を 何こ 集めた 数？`, a * 100 + b, [`1億は 100万が 100こ。${a}億 → ${a * 100}こ`, `${b * 100}万 → ${b}こ。合わせて ${a * 100 + b}こ`], { u: 'こ' }); },
    () => { const a = R(1, 9), b = R(1, 9), n = a * 1e8 + b * 1e4; return C(`${jn(n)} を 数字で 書くと どれ？`, n, [a * 1e8 + b * 1e5, a * 1e7 + b * 1e4, a * 1e9 + b * 1e4], ['位を 4けたずつ（億・万・一）に 区切る。', `${a}｜${String(b).padStart(4, '0')}｜0000 → ${n}`]); }] };
  B.bai = (x, k) => Q(`${x} を ${k}倍した 数は？`, d(x * k), [`${k}倍すると 位が ${String(k).length - 1}つ 上がる。`, `小数点を 右へ ${String(k).length - 1}つ → ${d(x * k)}`]);
  B.bun1 = (x, k) => Q(`${x} を 1/${k} に した 数は？`, d(x / k), [`1/${k} に すると 位が ${String(k).length - 1}つ 下がる。`, `小数点を 左へ ${String(k).length - 1}つ → ${d(x / k)}`]);
  const rx = () => d(R(102, 989) / P([10, 100]));
  S.bai = { n: '10倍・100倍・1/10・1/100', g: [() => B.bai(rx(), P([10, 100, 1000])), () => B.bun1(rx(), P([10, 100])),
    () => { const x = rx(), k = P([10, 100]); return Q(`□に あてはまる 数を 書こう。<br>${x} を □倍すると ${d(x * k)}`, k, ['小数点が 右へ いくつ 動いたかを 見る。', `${String(k).length - 1}つ 動いたので ${k}倍`]); },
    () => { const x = R(12, 98), k = P([100, 1000]); return C(`${x}万 を 1/${k} に した 数は どれ？`, x * 1e4 / k, [x * 1e4 / k * 10, x * 1e4 / k / 10, x * 1e4 / k * 100], [`${x}万 ＝ ${x * 1e4}`, `おわりの 0 を ${String(k).length - 1}つ とる → ${x * 1e4 / k}`]); },
    () => { const x = rx(); return Q(`ある 数を 100倍したら ${d(x * 100)} に なった。ある 数は？`, d(x), ['100倍の 反対は 1/100。', `小数点を 左へ 2つ → ${d(x)}`]); }] };
  B.shoG = (t, o, a, b, c) => { const v = d(t * 10 + o + a / 10 + b / 100 + c / 1000); return Q(`10を ${t}こ、1を ${o}こ、0.1を ${a}こ、0.01を ${b}こ、0.001を ${c}こ 合わせた 数は？`, v, ['位の 部屋に 数字を 入れる。', `十の位 ${t}、一の位 ${o}、小数第一位 ${a}、第二位 ${b}、第三位 ${c} → ${v}`]); };
  B.atsu = (u, n) => { const v = d(u * n), k = Math.round(1 / u); return Q(`${u} を ${n}こ 集めた 数は？`, v, [`${u} が ${k}こで 1。`, `${n} の 小数点を 左へ ${String(k).length - 1}つ → ${v}`]); };
  S.sho = { n: '小数の しくみ', g: [() => B.shoG(R(1, 9), R(1, 9), R(1, 9), R(1, 9), R(1, 9)), () => B.atsu(P([.1, .01]), R(103, 989)),
    () => { const u = P([.1, .01]), n = R(12, 98); return Q(`${d(u * n)} は、${u} を 何こ 集めた 数？`, n, [`1 は ${u} が ${Math.round(1 / u)}こ。`, `小数点を 右へ ${String(Math.round(1 / u)).length - 1}つ → ${n}`], { u: 'こ' }); },
    () => { const v = [d(R(2, 9) / 10), d(R(11, 19) / 100), d(R(1, 9) / 1000)], mx = v.reduce((a, b) => +a > +b ? a : b); return Ck('いちばん 大きい 数は どれ？', mx, MQ.sh(v), ['大きい 位から じゅんに くらべる。', `小数第一位が いちばん 大きいのは ${mx}（けたの 数では 決まらない）`]); }] };
  B.bunA = (n, m) => Q(`1/${m} を ${n}こ 集めた 数を 分数で 書こう。`, fs([n, m]), [`分母は そのまま ${m}、分子は 集めた 数 ${n}。`, `${n}/${m}${gcd(n, m) > 1 ? ` を 約分して ${fs([n, m])}` : ''}`]);
  B.bunN = (w, m) => Q(`${w} は、1/${m} を 何こ 集めた 数？`, w * m, [`1 は 1/${m} が ${m}こ。`, `${w} は その ${w}倍 → ${m} × ${w} ＝ ${w * m}`], { u: 'こ' });
  const cop = (lo, hi) => { let n, m; do { m = R(lo, hi); n = R(1, m - 1); } while (gcd(n, m) > 1); return [n, m]; };
  S.bun = { n: '分数の しくみ', g: [() => { const [n, m] = cop(3, 11); return B.bunA(n, m); }, () => B.bunN(R(2, 6), P([3, 4, 5, 6, 8, 10])),
    () => { const [n, m] = cop(3, 11); return Q(`${n}/${m} は、1/${m} を 何こ 集めた 数？`, n, ['分子が「何こ」を 表している。'], { u: 'こ' }); },
    () => { const [n, m] = cop(2, 7), k = R(2, 4); return Q(`□に あてはまる 数を 書こう。<br>${n}/${m} ＝ □/${m * k}`, n * k, [`分母が ${m} → ${m * k} で ${k}倍。`, `分子も ${k}倍 → ${n} × ${k} ＝ ${n * k}`]); }] };
  B.toSho = (n, m) => Q(`${n}/${m} を 小数で 表そう。`, d(n / m), ['分数は わり算の 答え。', `${n} ÷ ${m} ＝ ${d(n / m)}`]);
  B.toBun = x => { const k = 10 ** (String(x).split('.')[1].length), n = Math.round(x * k); return Q(`${x} を 分数で 表そう。`, fs([n, k]), [`${d(1 / k)} は 1/${k}。${x} は その ${n}こ分 → ${n}/${k}`, ...(gcd(n, k) > 1 ? [`約分して ${fs([n, k])}`] : [])]); };
  const kf = () => P([[1, 4], [3, 4], [3, 8], [5, 8], [7, 8], [2, 5], [4, 5], [7, 5], [9, 4], [11, 8], [7, 20], [6, 25]]);
  S.shobun = { n: '分数と 小数', g: [() => B.toSho(...kf()), () => B.toBun(d(P([R(1, 9) / 10, R(101, 399) / 100, R(11, 49) / 100].filter(x => x % 1)))),
    () => { const [a, b] = cop(3, 11); return Q(`${a} ÷ ${b} の 商を 分数で 表そう。`, `${a}/${b}`, ['わられる数が 分子、わる数が 分母。', `${a} ÷ ${b} ＝ ${a}/${b}`]); },
    () => { const [n, m] = P([[3, 5], [3, 4], [5, 8], [2, 5]]), v = n / m, w = +d(v + P([.05, -.05])); return Ck(`${n}/${m} と ${d(w)} は、どちらが 大きい？`, v > w ? `${n}/${m}` : d(w), [`${n}/${m}`, d(w)], [`${n}/${m} を 小数に する：${n} ÷ ${m} ＝ ${d(v)}`, `${d(v)} と ${d(w)} を くらべる。`]); },
    () => { const [n, m] = P([[1, 4], [3, 5], [5, 8], [2, 5]]); return C(`${d(n / m)} と 同じ 大きさの 分数は どれ？`, `${n}/${m}`, [`${m}/${n}`, `${n}/${m + 1}`, `${n + 1}/${m}`], [`${n} ÷ ${m} ＝ ${d(n / m)}`]); }] };
  // 数直線：0〜max、1めもり 1/seg
  T.line = (max, seg, at, lab) => { const W = 300, x = v => 16 + v / max * (W - 32); let g = `<path d="M8 40 H${W - 4}" stroke="#1E2A4A" stroke-width="3"/>`; for (let i = 0; i <= max * seg; i++) { const big = i % seg === 0; g += `<path d="M${x(i / seg)} ${big ? 28 : 34} V40" stroke="#1E2A4A" stroke-width="${big ? 3 : 2}"/>`; if (big) g += `<text x="${x(i / seg)}" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#1E2A4A">${i / seg}</text>`; }
    return `<svg viewBox="0 0 ${W} 68" width="100%" style="max-width:420px;display:block;margin:6px auto">${g}${at.map((v, i) => `<path d="M${x(v)} 6 v18 m-5-6 l5 7 5-7" stroke="#E23B2E" stroke-width="3" fill="none"/><text x="${x(v) + 7}" y="14" font-size="14" font-weight="700" fill="#E23B2E">${lab[i]}</text>`).join('')}</svg>`; };
  B.lineS = (n, max = 3) => Q(`${T.line(max, 10, [n / 10], ['ア'])}ア の めもりが 表す 数を 小数で 書こう。`, d(n / 10), ['1 を 10等分している → 1めもりは 0.1。', `0 から ${n}めもり → ${d(n / 10)}`]);
  B.lineB = (n, m, max = 3) => Q(`${T.line(max, m, [n / m], ['ア'])}ア の めもりが 表す 数を 分数で 書こう。`, fs([n, m]), [`1 を ${m}等分している → 1めもりは 1/${m}。`, `0 から ${n}めもり → ${n}/${m}`]);
  S.line = { n: '数直線を 読む', g: [() => B.lineS(P([3, 7, 12, 14, 18, 23, 27])), () => { const m = P([3, 4, 5]); let n; do n = R(1, m * 3 - 1); while (n % m === 0); return B.lineB(n, m); },
    () => { const m = P([3, 4, 5]), n = m + R(1, m - 1); return C(`${T.line(3, m, [n / m, (n + 1) / m, (n - 1) / m], ['イ', 'ウ', 'ア'])}${n}/${m} を 表す めもりは どれ？`, 'イ', ['ア', 'ウ'], [`1めもりは 1/${m}。${n}/${m} は 0 から ${n}めもり。`]); },
    () => { const m = P([2, 4, 5]), n = R(m + 1, 2 * m - 1); return Q(`${T.line(2, m, [n / m], ['ア'])}ア の めもりが 表す 数を 小数で 書こう。`, d(n / m), [`1 を ${m}等分 → 1めもりは 1 ÷ ${m} ＝ ${d(1 / m)}`, `${n}めもり → ${d(n / m)}`]); }] };

  // ---------- 2 たし算と ひき算（p.198）----------
  const w0 = (a, b, op) => { const [x, y] = [a, b].map(s => String(s).replace('.', '')); const v = op === '＋' ? +x + +y : +x - +y, k = Math.max(...[a, b].map(s => (String(s).split('.')[1] || '').length)); return d(Math.abs(v) / 10 ** k); };
  const hd = (a, b, op, c) => [`小数点を たてに そろえる。${String(b).includes('.') && String(a).includes('.') ? '' : 'けたが 足りない ところは 0 と 考える（れい：3 ＝ 3.0）。'}`, `${a} ${op} ${b} ＝ ${c}（小数点は そのまま 下に おろす）`];
  const mkAdd = () => { const a = d(R(12, 98) / 10), b = d(R(105, 989) / 100), c = d(+a + +b); return { a, b, c, h: hd(a, b, '＋', c), w: uniq(c, [w0(a, b, '＋'), d(+c + 1), d(+c - .1), d(+c + .09)]) }; };
  const mkSub = () => { const t = R(0, 2), b = t ? d(R(105, 489) / 100) : String(R(2, 4)), a = d(t === 1 ? R(5, 9) : R(51, 98) / 10), c = d(+a - +b); return { a, b, c, h: hd(a, b, '−', c), w: uniq(c, [w0(a, b, '−'), d(+c + 1), d(+c + .1), d(+c - .1)]) }; };
  B.ex = (q, a, h) => Q(`${q} ＝`, a, h);
  B.dadd = (a, b) => B.ex(`${a} ＋ ${b}`, d(+a + +b), hd(a, b, '＋', d(+a + +b))); B.dsub = (a, b) => B.ex(`${a} − ${b}`, d(+a - +b), hd(a, b, '−', d(+a - +b)));
  S.dadd = { n: '小数の たし算', g: forms('＋', mkAdd, [(a, b) => [`${a}kg の 箱に、${b}kg の りんごを 入れた。全体の 重さは？`, 'kg'], (a, b) => [`リボンを ${a}m 使ったら、${b}m のこった。はじめの 長さは？`, 'm'], (a, b) => [`水そうに 水が ${a}L 入っている。${b}L 足すと 何L？`, 'L']]) };
  S.dsub = { n: '小数の ひき算', g: forms('−', mkSub, [(a, b) => [`お茶が ${a}L ある。${b}L 飲むと、のこりは？`, 'L'], (a, b) => [`兄は ${a}km、弟は ${b}km 走った。ちがいは？`, 'km'], (a, b) => [`${a}m の テープから ${b}m 切り取る。のこりは？`, 'm']]) };
  // 分数の たし算・ひき算
  const hf = (a, b, op, c) => { const x = pf(a), y = pf(b), l = lcm(x[1], y[1]), p = x[0] * l / x[1], q = y[0] * l / y[1], r = op === '＋' ? p + q : p - q, mx = /と/.test(a + b); return [...(mx ? [`帯分数を 仮分数に：${fs(x)} ${op} ${fs(y)}`] : []), ...(x[1] === y[1] ? ['分母が 同じなので 分子だけ 計算する。'] : [`${x[1]} と ${y[1]} の 最小公倍数 ${l} で 通分：${p}/${l} ${op} ${q}/${l}`]), `${r}/${l}${gcd(r, l) > 1 ? ` を 約分して ${c}` : ''}${pf(c)[0] > pf(c)[1] && pf(c)[1] > 1 ? `（帯分数なら ${Math.floor(pf(c)[0] / pf(c)[1])}と${pf(c)[0] % pf(c)[1]}/${pf(c)[1]}）` : ''}`]; };
  const wf = (a, b, op, c) => { const x = pf(a), y = pf(b), l = lcm(x[1], y[1]); const n = op === '＋' ? x[0] + y[0] : Math.abs(x[0] - y[0]) || 1, m = op === '＋' ? x[1] + y[1] : Math.abs(x[1] - y[1]) || l; const cc = pf(c); return uniq(c, [`${n}/${m}`, `${n}/${l}`, `${cc[0] + 1}/${cc[1] === 1 ? 2 : cc[1]}`, `${cc[0]}/${cc[1] + 1}`]).filter(s => { const z = pf(s); return Math.abs(z[0] / z[1] - cc[0] / cc[1]) > 1e-9; }); };
  const mkF = op => () => { let a, b, x, y; do { const [n1, m1] = cop(2, 9), [n2, m2] = cop(2, 9), w = R(0, 2) ? 0 : R(1, 2); x = [n1 + w * m1, m1]; y = [n2, m2]; a = w ? `${w}と${n1}/${m1}` : `${n1}/${m1}`; b = `${n2}/${m2}`; } while (lcm(x[1], y[1]) > 40 || x[1] === y[1] && R(0, 3) || x[0] / x[1] <= y[0] / y[1]); const c = fs(fo[op](x, y)); return { a, b, c, h: hf(a, b, op, c), w: wf(a, b, op, c) }; };
  B.fadd = (a, b) => { const c = fs(fo['＋'](pf(a), pf(b))); return B.ex(`${a} ＋ ${b}`, c, hf(a, b, '＋', c)); }; B.fsub = (a, b) => { const c = fs(fo['−'](pf(a), pf(b))); return B.ex(`${a} − ${b}`, c, hf(a, b, '−', c)); };
  S.fadd = { n: '分数の たし算', g: forms('＋', mkF('＋'), [(a, b) => [`ジュースを きのう ${a}L、今日 ${b}L 飲んだ。合わせて 何L？`, 'L'], (a, b) => [`${a}kg の かごに、みかんを ${b}kg 入れた。全体は 何kg？`, 'kg']]) };
  S.fsub = { n: '分数の ひき算', g: forms('−', mkF('−'), [(a, b) => [`牛乳が ${a}L ある。${b}L 使うと、のこりは 何L？`, 'L'], (a, b) => [`${a}m の 赤い テープと ${b}m の 青い テープ。ちがいは 何m？`, 'm']]) };
  // 計算の きまり
  B.kimA = (a, b, c) => Q(`□に あてはまる 数を 書こう。<br>(${a} ＋ ${b}) ＋ ${c} ＝ ${a} ＋ (□ ＋ ${c})`, b, ['たし算は、どこを 先に たしても 答えは 同じ。', `まん中の 数 ${b} が 入る。`]);
  B.kimB = (a, b) => Q(`□に あてはまる 数を 書こう。<br>${a} ＋ ${b} ＝ □ ＋ ${a}`, b, ['たされる数と たす数を 入れかえても 和は 同じ。']);
  S.kimari = { n: '計算の きまり', g: [() => B.kimA(R(120, 480), R(21, 98), R(11, 49)), () => B.kimB(d(R(11, 98) / 10), d(R(11, 98) / 10)),
    () => { const a = R(11, 49), b = R(3, 9), c = R(11, 49); return Q(`□に あてはまる 数を 書こう。<br>(${a} ＋ ${c}) × ${b} ＝ ${a} × ${b} ＋ □ × ${b}`, c, ['(■＋●)×▲ ＝ ■×▲＋●×▲', `● に あたるのは ${c}`]); },
    () => { const a = d(R(11, 98) / 10), b = R(3, 9); return Q(`□に あてはまる 数を 書こう。<br>${a} × ${b} ＝ □ × ${a}`, b, ['かけられる数と かける数を 入れかえても 積は 同じ。']); },
    () => C('「(■ × ●) × ▲」と いつも 答えが 同じに なる 式は？', '■ × (● × ▲)', ['■ × ● ＋ ▲', '(■ ＋ ●) × ▲', '■ ＋ ● × ▲'], ['かけ算だけの 式は、どこを 先に かけても 答えは 同じ。'])] };
  // ( ) の ある 計算・順じょ
  B.ex3 = (q, a, h) => B.ex(q, a, h);
  const jun = [() => { const a = R(20, 60) * 10, b = R(11, 19) * 10, c = R(2, 9) * 10; return Q(`${a} − (${b} − ${c}) ＝`, a - (b - c), [`( ) の 中が 先：${b} − ${c} ＝ ${b - c}`, `${a} − ${b - c} ＝ ${a - b + c}`]); },
    () => { const a = d(R(120, 290) / 10), b = d(R(21, 58) / 10), c = d(R(11, 58) / 10), s = d(+b + +c); return Q(`${a} − (${b} ＋ ${c}) ＝`, d(a - s), [`( ) の 中が 先：${b} ＋ ${c} ＝ ${s}`, `${a} − ${s} ＝ ${d(a - s)}`]); },
    () => { const a = d(R(11, 88) / 10), b = d(R(105, 389) / 100), c = d(10 - a % 10 + 0), s = d(+a + +c); return Q(`くふうして 計算しよう。<br>${a} ＋ ${b} ＋ ${c} ＝`, d(+s + +b), [`${a} ＋ ${c} ＝ ${s} を 先に たすと らく。`, `${s} ＋ ${b} ＝ ${d(+s + +b)}`]); },
    () => { const a = R(5, 9) * 100, b = R(12, 29) * 10, c = R(2, 9) * 10; return Q(`${a}円 持って、${b}円の パンと ${c}円の ガムを 買った。のこりは 何円？（1つの 式で 考えよう）`, a - b - c, [`式：${a} − (${b} ＋ ${c})`, `( ) の 中 ${b + c} を 先に。${a} − ${b + c} ＝ ${a - b - c}`], { u: '円' }); },
    () => { const [a, b, c] = P([['3/2', '2/3', '1/6'], ['5/2', '1/3', '1/6'], ['7/4', '1/2', '1/4'], ['5/3', '1/2', '1/6']]), s = fs(fo['＋'](pf(b), pf(c))), r = fs(fo['−'](pf(a), pf(s))); return Q(`${a} − (${b} ＋ ${c}) ＝`, r, [`( ) の 中が 先：${b} ＋ ${c} ＝ ${s}`, `${a} − ${s} ＝ ${r}`]); },
    () => { const a = R(30, 90), b = R(11, 19), c = R(2, 9); return C(`${a} − (${b} − ${c}) を 正しく 計算して いるのは？`, `${a} − ${b - c} ＝ ${a - b + c}`, [`${a - b} − ${c} ＝ ${a - b - c}`, `${a} − ${b + c} ＝ ${a - b - c}`, `${a + b} − ${c} ＝ ${a + b - c}`], ['( ) の 中を 先に 計算する。', `${b} − ${c} ＝ ${b - c}`]); }];
  S.kakko = { n: '( ) の ある 計算', g: jun };
  // x・y の 式（たし算・ひき算）
  const xA = [() => { const t = R(12, 30) * 100, r = R(3, 9) * 100; return C(`${t}m の コースを x m 走ったら、のこりは ${r}m だった。文章の とおりの 式は？`, `${t} − x ＝ ${r}`, [`x − ${t} ＝ ${r}`, `${t} ＋ x ＝ ${r}`, `${r} − x ＝ ${t}`], ['全体 − 走った 分 ＝ のこり', `${t} − x ＝ ${r}`]); },
    () => { const p = R(9, 19) * 10; return C(`x円の おにぎりと ${p}円の お茶を 買ったら、代金は y円だった。式は？`, `x ＋ ${p} ＝ y`, [`x × ${p} ＝ y`, `x − ${p} ＝ y`, `y ＋ ${p} ＝ x`], ['おにぎり ＋ お茶 ＝ 代金']); },
    () => { const p = R(5, 12) * 100; return C(`x g の かごに y g の くりを 入れたら、全体で ${p}g に なった。式は？`, `x ＋ y ＝ ${p}`, [`x − y ＝ ${p}`, `x × y ＝ ${p}`, `${p} ＋ x ＝ y`], ['かご ＋ くり ＝ 全体']); },
    () => { const x = R(12, 60), b = R(11, 39); return Q(`x ＋ ${b} ＝ ${x + b} の x に あてはまる 数は？`, x, [`x ＝ ${x + b} − ${b} ＝ ${x}`]); },
    () => { const p = R(5, 9) * 100, y = R(1, 4) * 100; return Q(`${p} − x ＝ ${y} の x に あてはまる 数は？`, p - y, [`x ＝ ${p} − ${y} ＝ ${p - y}`]); },
    () => { const b = R(3, 9); return C(`「x − ${b} ＝ y」に 合う 場面は？`, `x まいの 色紙から ${b}まい 使うと、のこりは y まい`, [`x まいの 色紙を ${b}人に くばると、1人分は y まい`, `x まいの 色紙が ${b}たばで、全部で y まい`, `x まいの 色紙に ${b}まい 足すと、全部で y まい`], ['「−」は のこりや ちがいを 表す。']); }];
  S.mojiA = { n: '文字を 使った 式（＋・−）', g: xA };
  B.pick = (g, i) => g[i]();
}
