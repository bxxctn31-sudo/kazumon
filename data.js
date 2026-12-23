// ===== カズモン：きまりの データ（モンスター・単元の なかま・タイプ・きせかえ） =====
MON.placchi = { name: ['プラッチ', 'プラッガー', 'プラグレオン'], type: 'A', style: 'cool', group: '分数の 計算', draw: [EV.cool1, EV.cool2, EV.cool3] };
MON.koron = { name: ['コロン', 'コロリボン', 'コロフェアリ'], type: 'B', style: 'cute', group: '図形の 性質', draw: [EV.cute1, EV.cute2, EV.cute3] };

// 図鑑の じゅんばん と すんでいる 単元
const WILD = ['tenten', 'kake', 'placchi', 'moji', 'koron', 'kame', 'tile', 'enban', 'toke', 'hayate', 'shark', 'graphy'];   // 単元・塔に 出る
const EGG_ONLY = ['zero', 'ikori', 'kakko'];   // たまごからだけ
const TOWER_MON = { 25: 'tsuru', 50: 'pai', 75: 'naga', 100: 'mugen' };   // 塔の とうの ばんにんを はじめて たおすと
const LEGEND = ['kachi', 'ginga', 'chishi'];   // 伝説の 3体（第38版）
const SPECIES = [...WILD, ...EGG_ONLY, 'tsuru', 'pai', 'naga', 'mugen', 'hatena', ...LEGEND, ...MANABI, ...STORYM, ...FUWA];   // ずかんの じゅん（たいせんコードも この じゅん。うしろに 足すだけ）
const isSolo = k => k === 'mugen' || k === 'hatena' || LEGEND.includes(k) || MANABI.includes(k) || STORYM.includes(k) || FUWA.includes(k);   // すがたが 1つだけ
const ZMAX = SPECIES.reduce((a, k) => a + (isSolo(k) ? 1 : 3), 0);   // ずかんの すがたの 数
const HOME = {
  tenten: ['A1', 'A2', 'A10'], kake: ['A3', 'A6'], placchi: ['A4', 'A7'], moji: ['A5', 'A8', 'A9'],
  koron: ['B1', 'B2', 'B4'], kame: ['B3'], tile: ['B5'], enban: ['B6', 'B7'],
  toke: ['C1', 'C2'], hayate: ['C3', 'C4'], shark: ['C5', 'C6'], graphy: ['D1', 'D2'],
};
const UNIT_MON = {}; for (const k in HOME) for (const u of HOME[k]) UNIT_MON[u] = k;

// タイプ（領域）。カズ→カタチ→ハカリ→グラフ→カズ に つよい（1.5倍）
const TYPES = {
  A: { name: 'カズ', dom: '数と計算', col: '#F0643C', dark: '#B83A18', bg: 'linear-gradient(#FFB08A,#FFE3CF)', kakera: 'あかの かけら' },
  B: { name: 'カタチ', dom: '図形', col: '#3DB45C', dark: '#1F7A38', bg: 'linear-gradient(#8FE0A0,#E2F8E6)', kakera: 'みどりの かけら' },
  C: { name: 'ハカリ', dom: '変化と関係・測定', col: '#3D8FE0', dark: '#1F5DA6', bg: 'linear-gradient(#8EC6FF,#E0F0FF)', kakera: 'あおの かけら' },
  D: { name: 'グラフ', dom: 'データの活用', col: '#9161D6', dark: '#5E3A9C', bg: 'linear-gradient(#C9A8F5,#F1E8FF)', kakera: 'むらさきの かけら' },
  N: { name: 'ノーマル', dom: 'たまご 限定', col: '#8C8C9A', dark: '#5E5E6A', bg: 'linear-gradient(#DADAE6,#F7F7FB)', kakera: '' },
  M: { name: 'ムゲン', dom: '夢幻の塔', col: '#4B3BB0', dark: '#231A66', bg: 'linear-gradient(#8C7CE8,#E6E0FF)', kakera: '' },
};
// ノーマル：どの タイプとも 1ばい。ムゲン：あいての タイプで 不利に ならない（どちらも STRONG に 入れない）
const STRONG = { A: 'B', B: 'C', C: 'D', D: 'A' };
const typeMul = (atk, def) => STRONG[atk] === def ? 1.5 : 1;

// レベル：バッジの 数で 上限が 上がる
const LV_CAP = [20, 30, 40, 50, 99];
const needExp = lv => lv < 20 ? 30 + 5 * lv : Math.round((30 + 5 * lv) * (1 + .1 * (lv - 19)));   // 20から 上は だんだん 多く   // lv → lv+1 に ひつような けいけんち（はじめが 上がりすぎない ように 30を 足す）
const CAP_GEM = 100;   // レベル上限で あまった けいけんち 100で かけら 1こ
const EVO = { lv2: 10, lv3: 25 };

// きせかえ（いろちがい と オーラ）
const KISE = [
  { id: 'c1', kind: 'c', name: 'いろちがい ピンク', css: 'hue-rotate(300deg) saturate(1.1)' },
  { id: 'c2', kind: 'c', name: 'いろちがい みどり', css: 'hue-rotate(90deg)' },
  { id: 'c3', kind: 'c', name: 'いろちがい ゴールド', css: 'sepia(.7) saturate(2.2) hue-rotate(-12deg) brightness(1.05)' },
  { id: 'c4', kind: 'c', name: 'いろちがい ナイト', css: 'hue-rotate(200deg) saturate(1.3) brightness(.92)' },
  { id: 'a1', kind: 'a', name: 'ほしの オーラ', aura: 'star' },
  { id: 'a2', kind: 'a', name: 'にじの わ', aura: 'rainbow' },
  { id: 'a3', kind: 'a', name: 'ハートの オーラ', aura: 'heart' },
  { id: 'a4', kind: 'a', name: 'ほのおの オーラ', aura: 'fire' },
  { id: 'a5', kind: 'a', name: 'さくらの オーラ', aura: 'sakura' },
  { id: 'c5', kind: 'c', name: 'いろちがい スノー', css: 'saturate(.35) brightness(1.15)' },
];
const STARTERS = ['placchi', 'koron', 'hayate'];
