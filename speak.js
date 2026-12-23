// ===== カズモン 第46版：自分の モンスターが しゃべって 教える（授業モードの 解説・ストーリーの 特訓）=====
//  manabi.js の 前に 読む。せいかく（PERS）で 話し方が かわる。
const SPT = {
  genki: { hi: ['だいじょうぶ！ いっしょに 考えよう！', 'ここ、おしい！ 考え方を 教えるね！', 'よーし、作戦会議だ！'], st: ['まず、', 'つぎに、', 'それから、', 'そして、'], ans: a => `だから 答えは ${a}！ わかったかな？`, go: 'こんどは キミの 番だよ！', ok: ['やったー！ その とおり！', 'すごい！ カンペキ！', 'いいぞ いいぞ！'], ng: 'ドンマイ！ もう一度 いっしょに 見よう！', re: 'リベンジ！ さっきの 考え方を 使おう！' },
  cool: { hi: ['…よく 見ておけ。考え方は こうだ。', 'まちがいは 強くなる チャンスだ。', '…落ちついて 整理しよう。'], st: ['まず、', 'つぎに、', 'さらに、', 'そして、'], ans: a => `つまり 答えは ${a} だ。`, go: '…つぎは おまえの 番だ。', ok: ['…みごとだ。', 'ふっ、やるな。', '計算どおり だ。'], ng: '…あせるな。もう一度 確かめるぞ。', re: '…さっきの 借りを 返すぞ。' },
  nonbiri: { hi: ['ゆっくり いっしょに 見よ〜', 'あわてなくて いいよ〜。考え方は ね〜', 'おちゃでも のみながら 聞いてね〜'], st: ['まずは ね〜、', 'つぎに〜、', 'それから〜、', 'そうすると〜、'], ans: a => `だから 答えは ${a} だよ〜`, go: 'こんどは キミが やってみて〜', ok: ['できたね〜 すごい〜', 'その 調子〜', 'ばっちり だよ〜'], ng: 'だいじょうぶ〜。もう一回 見よ〜', re: 'さっきの やつだよ〜。思い出して〜' },
  tereya: { hi: ['あ、あのね… こう 考えると いいよ…', 'い、いっしょに 見よう…', 'わ、わたしも ここ 迷ったの…'], st: ['まず…、', 'つぎに…、', 'それから…、', 'すると…、'], ans: a => `こ、答えは ${a} …だよ！`, go: 'つ、つぎは やってみて… おうえん してる…！', ok: ['す、すごい…！', 'や、やったね…！', 'か、かっこいい…！'], ng: 'だ、だいじょうぶ… もう一度 見よう…', re: 'さ、さっきの だよ… きっと できる…！' },
};
const sptOf = k => SPT[PERS[k] || 'genki'], spk1 = a => Array.isArray(a) ? a[Math.floor(Math.random() * a.length)] : a;
const spkAns = q => `<b class="sa">${fr(Array.isArray(q.a) ? q.a.join('：') : String(q.a).split('|')[0].replace(/^R:([\d.]+):([\d.]+)$/, '$1〜$2'))}${q.u ? ` ${q.u}` : ''}</b>`;
const spkMon = (k, sz = 96) => `<div class="spkm">${mDraw(k, sz, { cls: 'bob' })}<small>${esc(dispName(k))}</small></div>`;
const spkB = (t, cls = '') => `<div class="spkb ${cls}">${fr(t)}</div>`;
// 考え方を セリフに する
function spkLines(q, k = lead(), hi) { const T = sptOf(k), h = [].concat(q.h || []), n = h.length; return [hi || spk1(T.hi), ...h.map((x, i) => (n > 1 ? `<i class="sst">${T.st[Math.min(i, T.st.length - 1)]}</i>` : '') + x), T.ans(spkAns(q))]; }
// いちどに ぜんぶ 話す
const spkBox = (lines, k = lead(), sz) => `<div class="spk">${spkMon(k, sz)}<div class="spkl">${lines.map(t => spkB(t)).join('')}</div></div>`;
const spkHow = (q, hi) => spkBox(spkLines(q, lead(), hi));
// 1つずつ 話す（おすと つぎの セリフ）。さいごまで 聞くと end の ボタンが 出る
let SPK = null;
function spkPlay(id, lines, end, k = lead(), sz) { SPK = { id, lines, end, i: 0 }; const e = $('#' + id); if (!e) return; e.innerHTML = `<div class="spk" onclick="spkNext()">${spkMon(k, sz)}<div class="spkl"></div></div><div class="spkn"></div>`; spkNext(); }
function spkNext() {
  if (!SPK) return; const e = $('#' + SPK.id); if (!e || SPK.i >= SPK.lines.length) return; const l = e.querySelector('.spkl');
  l.insertAdjacentHTML('beforeend', spkB(SPK.lines[SPK.i], 'in')); sfx('tap'); const m = e.querySelector('.mon'); if (m && m.animate) m.animate([{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-10px) scale(1.06)' }, { transform: 'translateY(0) scale(1)' }], { duration: 260 });
  SPK.i++; e.querySelector('.spkn').innerHTML = SPK.i >= SPK.lines.length ? SPK.end : nextBtn('spkNext()', 'つぎ ▶'); l.lastElementChild.scrollIntoView({ block: 'nearest' });
}
