// ===== カズモン：足場かけの ヒント（3だん）と、パートナーが 話す さくせん会議 =====
//  ヒント 1だんめ：問い返し（考える むきを しめす）→ 2だんめ：おもいだそう（これだけは・算数カード）→ 3だんめ：やりかた（q.h）
const TOI = {
  A1: 'どの 位に 何が いくつ あるかな？ 位の 表に 入れて みよう。',
  A2: '分数と 小数、どちらかに そろえるには どう したら いい？',
  A3: '小数点の 位置は たてに そろって いるかな？',
  A4: '分母は そろって いる？ そろって いなければ どう する？',
  A5: 'どこから 計算する きまり だった？ ( ) や × ÷ を さがそう。',
  A6: '答えは だいたい いくつに なりそう？ 先に 見積もって みよう。',
  A7: 'かけ算かな？ わり算かな？ それぞれ どう 計算する きまり だった？',
  A8: 'x の ところに 数を 入れて みたら どう なる？',
  A9: 'これは「倍数」を 使う 問題？「約数」を 使う 問題？',
  A10: '何の 位までの がい数？ その 1つ 下の 位を 見て みよう。',
  B1: 'この 四角形の 辺・角・対角線には どんな きまりが あった？',
  B2: '「折って 重なる」と「180° 回して 重なる」、どっちを きいて いる？',
  B3: '何倍（何分の1）に なって いるかな？ 長さと 角は どう かわる？',
  B4: '三角形の 角の 和は 何度 だった？ 三角形に 分けられないかな？',
  B5: 'どの 公式を 使う？ 底辺と 高さは どこ かな？',
  B6: '半径は いくつ？ 直径と まちがえて いないかな？',
  B7: '縦・横・高さは わかる？ 単位は そろって いるかな？',
  C1: '大きい 単位 1つは、小さい 単位 いくつ分 だった？',
  C2: 'x が 2倍に なると、y は どう なる 関係かな？',
  C3: '何を「1つ分」に して くらべれば いいかな？',
  C4: 'わかって いるのは、速さ・時間・道のりの どれと どれ？',
  C5: 'もとに する 量は どれ？ くらべる 量は どれ？',
  C6: '全体や 差は、比の 数で いくつ分 かな？',
  D1: '1目もりの 大きさや 全体の 数を たしかめたかな？',
  D2: '平均・中央値・最頻値の どれを きいて いるかな？',
};
function hintSteps(q) {
  const u = q._u, out = [];
  if (u && TOI[u.id]) out.push(['かんがえる てがかり', TOI[u.id]]);
  if (u && u.kore) out.push(['おもいだそう', `${u.kore[0]}${u.card ? `<br><small>つかえる 算数カード：${u.card.join('・')}</small>` : ''}`]);
  if (q.h) out.push(['やりかた', q.h]);
  return out;
}
// バトルの 中の ヒント（パートナーが 話す）
function hintHtml(q, me) {
  const st = hintSteps(q); if (!st.length) return '';
  const n = BT.hintN || 0;
  if (!n) return `<button class="hintb" onclick="hintMore()">💡 ヒント</button>`;
  return `<div class="hnbox">${st.slice(0, n).map(([t, x], i) => `<div class="hnrow">${i === 0 ? `<span class="hnmon">${monSvg(me, S.mons[me].st, { size: 40, wear: S.mons[me].wear })}</span>` : '<span class="hnmon"></span>'}<div class="hnbub"><b>${i + 1}. ${t}</b><br>${fr(x)}</div></div>`).join('')}
    ${n < st.length ? `<button class="hintb sm" onclick="hintMore()">💡 もう すこし ヒント（${n + 1}/${st.length}）</button>` : ''}</div>`;
}
function hintMore() {
  if (!BT || !BT.q) return;
  if (!BT.hintN && BT.q._u) { const s = us(BT.q._u.id); s.hn = (s.hn || 0) + 1; }
  BT.hintN = (BT.hintN || 0) + 1; drawBattle();
}

// ---- さくせん会議（パートナーが 教えて くれる）----
function kaisetsu(id, step) {
  const u = U(id), s = us(id); if (!s.seen) { s.seen = 1; save(); }
  const me = lead(), m = S.mons[me], col = TYPES[id[0]].col, nS = u.rei[1].length;
  step = step || 0; if (!step) window.scrollTo(0, 0);
  const face = (k = me) => `<span class="kmon">${monSvg(k, S.mons[k].st, { size: 58, wear: S.mons[k].wear })}</span>`;
  const say = (html, cls = '') => `<div class="krow">${face()}<div class="kbub ${cls}">${html}</div></div>`;
  const nm = esc(dispName(me));
  let h = say(`<b>${u.name}</b>の さくせん会議 だよ！<br>まずは <b style="color:${col}">これだけ</b> おぼえよう。${u.kore.map(k => `<p class="kpt">⭐ ${fr(k)}</p>`).join('')}`);
  if (step >= 1) h += say(`れいだいを いっしょに やって みよう！<p class="kq">${fr(u.rei[0])}</p>${step < 2 ? '<p class="sub">どう やって とく？ 考えてから「つぎは？」を おしてね。</p>' : ''}`);
  for (let i = 0; i < Math.min(nS, step - 1); i++) h += say(`<b>${i + 1}.</b> ${fr(u.rei[1][i])}`, 'kstep');
  if (step >= nS + 2) h += say(`だから 答えは <b class="kans">${fr(u.rei[2])}</b>`, 'kstep');
  if (step >= nS + 3) h += say(`<b style="color:#E0483C">ひっかけに ちゅうい！</b> ぼくも よく まちがえ そうに なるんだ。<p>✖ ${fr(u.machi[0])}</p><p>○ ${fr(u.machi[1])}</p>`, 'kwarn');
  const done = step >= nS + 3;
  $('#app').innerHTML = `<div class="scr paper">${head('さくせん会議', `unitScreen('${id}')`)}
    <div class="kchat">${h}</div>
    ${done ? `${nextBtn(`unitBattle('${id}','easy')`, `${nm}と やせいバトルへ！`)}<button class="link" onclick="unitScreen('${id}')">ステージ えらびに もどる</button>`
      : `<button class="btn y" style="width:100%;height:64px;font-size:24px;margin-top:8px" onclick="kaisetsu('${id}',${step + 1})">${step === 0 ? 'れいだいへ ▶' : step < nS + 2 ? 'つぎは？ ▶' : 'ひっかけを 見る ▶'}</button>
         <button class="link" onclick="kaisetsu('${id}',${nS + 3})">ぜんぶ 見る</button>`}</div>`;
  if (step) { const r = $('.kchat').lastElementChild; if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
}
