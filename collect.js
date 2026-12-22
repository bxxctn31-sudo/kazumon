// ===== カズモン 第40版：Forms で コードを あつめる =====
//  子ども：「コピー」→ 先生の フォームに はりつけて 送信（KZ_FORM が あれば コード入りの フォームが ひらく）。
//  先生：フォームの 回答（Excel）を まるごと コピーして 1回 はりつけ。KZ- の コードだけを ひろい、
//        同じ 子が 2回 出して いたら あたらしい ほう（下の 行）を つかう。まだ 出していない 番号も 出す。

// 先生の フォームの アドレス（コード入りで ひらく リンク）。{code} の ところに コードが 入る。から なら ボタンを 出さない。
const KZ_FORM = 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=vn-wqivvFEKoshzweIrnAYR1L6bN5pFKtCyIZwOWZbpUN05MRFVVREczUzlRVVM3NlpBODA5U0xIUCQlQCNjPTEu&r6692fe0e683d425c86c6da79c2249f09=%22{code}%22';

// はりつけた 文から コードを ひろう
function kzPick(raw) {
  const hits = String(raw || '').toUpperCase().match(/KZ-?[0-9A-Z]{2,}(?:-[0-9A-Z]{1,})*/g) || [];
  const map = new Map(); let bad = 0;
  hits.forEach(h => { const p = readCode(h); if (!p) { bad++; return; } const id = p.no ? 'n' + p.no : 'k' + p.nick; map.delete(id); map.set(id, { p, code: h }); });
  const list = [...map.values()].sort((a, b) => (a.p.no || 99) - (b.p.no || 99));
  const nos = list.map(x => x.p.no).filter(Boolean), mx = Math.max(0, ...nos), miss = [];
  for (let i = 1; i <= mx; i++) if (!nos.includes(i)) miss.push(i);
  return { list, bad, dup: hits.length - bad - list.length, miss };
}
// あつまり具合の カード
function kzInfo(r) {
  return `<div class="card kzinfo"><b>📥 よめた コード ${r.list.length}人</b>
    ${r.dup ? `<span class="sub">（同じ 子の 2回目 ${r.dup}こ は あたらしい ほうを つかいました）</span>` : ''}
    ${r.bad ? `<div class="kzbad">よめない コードが ${r.bad}こ あります（とちゅうで きれている かも）</div>` : ''}
    ${r.miss.length ? `<div class="kzmiss">まだの 番号：${r.miss.map(n => `<i>${n}</i>`).join('')}</div>` : `<div class="kzok">番号は ぜんいん そろっています</div>`}</div>`;
}
// はりつけ欄を きれいな 1行1人に そろえる
function kzClean(id) {
  const el = $(id); if (!el) return null; const r = kzPick(el.value);
  if (r.list.length) el.value = r.list.map(x => x.code).join('\n');
  return r;
}
// フォームの つくりかた（先生向け）
const kzGuide = () => `<details class="card kzguide"><summary><b>📮 Forms で あつめる つくりかた</b></summary>
  <ol><li>Microsoft Forms で 新しい フォームを つくり、しつもんは「テキスト（記述式）」を 1つだけ（例：たいせんコードを はりつけてね）。</li>
  <li>フォームの リンクを Teams などで 子どもに くばる。</li>
  <li>子どもは カズモンの「たいせん」で「コピーする」→ フォームに はりつけて 送信。</li>
  <li>先生は 回答を Excel で ひらき、<b>全部 えらんで コピー</b>（ほかの 列や 見出しが まざって いても だいじょうぶ）→ 下の らんに はりつける。</li></ol>
  <div class="sub">コードに 入るのは 出席番号・ニックネーム・チーム・正答率 など。本当の 名前や 写真は 入りません。</div></details>`;

// 先生の 大会：はりつけ → ひろう → 人数を 見せる
{
  const _make = taikaiMake;
  taikaiMake = function () { const r = kzClean('#codes'); _make(); if (r && $('#tk')) $('#tk').insertAdjacentHTML('afterbegin', kzInfo(r) + `<div class="row" style="margin:-4px 0 8px"><button class="btn wh" onclick="kzToSensei()">この コードで クラスの まとめも 見る</button></div>`); };
  const _scr = taikaiScreen;
  taikaiScreen = function () { _scr(); const c = $('#codes'); if (c) { c.placeholder = 'Forms の 回答（Excel）を まるごと はりつけても OK\nKZ-…'; c.closest('.card').insertAdjacentHTML('beforebegin', kzGuide()); } };
  const _sm = senseiMake;
  senseiMake = function () { const r = kzClean('#scodes'); _sm(); if (r && $('#sout')) $('#sout').insertAdjacentHTML('afterbegin', kzInfo(r)); };
  const _ss = senseiScreen;
  senseiScreen = function () { _ss(); const c = $('#scodes'); if (c) { c.placeholder = 'Forms の 回答（Excel）を まるごと はりつけても OK\nKZ-…'; c.closest('.card').insertAdjacentHTML('beforebegin', kzGuide()); } };
}
function kzToSensei() { const v = $('#codes') ? $('#codes').value : ''; try { localStorage.setItem(TKEY, v); } catch (e) { } senseiScreen(); }

// 子ども：先生に だす カード（たいせん画面）
{
  const _vs = vsTop;
  vsTop = function () {
    _vs(); const box = $('#mycode'); if (!box) return; const card = box.closest('.dark');
    card.insertAdjacentHTML('afterend', `<div class="dark kzsend"><b>📮 先生に コードを だす</b>
      <div class="kzstep"><span>1</span>「コピーする」を おす</div><div class="kzstep"><span>2</span>先生の フォームを ひらいて はりつける</div><div class="kzstep"><span>3</span>「送信」を おす</div>
      <div class="row" style="margin-top:6px"><button class="btn y" onclick="copyCode()">コピーする</button>${KZ_FORM ? ` <button class="btn gr" onclick="kzOpenForm()">フォームを ひらく</button>` : ''}</div>
      <div class="sub">チームや レベルを かえたら、もう いちど だしてね（先生は あたらしい ほうを つかう）。</div></div>`);
  };
}
function kzOpenForm(code) { const c = code || $('#mycode').textContent; (navigator.clipboard ? navigator.clipboard.writeText(c) : Promise.reject()).catch(() => { }); window.open(KZ_FORM.replace('{code}', encodeURIComponent(c)), '_blank'); }
