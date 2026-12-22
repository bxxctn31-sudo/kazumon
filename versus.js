// ===== カズモン 第45版：ともだちと 対戦（QR）=====
//  2台の QRを 見せ合って よみとる → 2台で 同じ バトル・同じ 勝ち負けが ながれる。サーバーは つかわない。
//  対戦用の QRに 入れるのは ニックネーム・主人公・カズモン・（もんだいモードの）正解数だけ。出席番号・正答率・つまずきは 入れない。その日だけ 有効。
const VQ_DAY = 5, VQ_SAME = 2, VQ_VER = 1, VQ_COIN = 5;

// ---------- ニックネームの 使えない ことば ----------
const NG_IN = ['ころす', 'ころせ', 'きもい', 'きしょい', 'うざい', 'きえろ', 'ちんこ', 'ちんちん', 'まんこ', 'おっぱい', 'せっくす', 'うんこ', 'うんち', 'しんで', 'しねよ', 'ばかや'], NG_EQ = ['しね', 'ばか', 'あほ', 'ぶす', 'でぶ', 'くそ', 'ごみ', 'くず', 'かす', 'ぼけ', 'はげ', 'えろ', 'ちび', 'ざこ', 'むのう', 'ころし'];
const nickNG = s => { const h = String(s || '').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/ー/g, ''); return NG_IN.some(w => h.includes(w)) || NG_EQ.includes(h) || NG_EQ.some(w => h === w + w); };
{ const _t = KANA.test.bind(KANA); KANA.test = s => { if (!_t(s)) return false; if (nickNG(s)) { setTimeout(() => toast('その ことばは つかえないよ。みんなが 気もちよく よべる 名前に しよう', 3500), 30); return false; } return true; }; }

// ---------- 対戦用コード ----------
const vqDay = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5); };
const vqSig = b => { let h = 0x811C9DC5; for (const x of [...b, 75, 90, 109, 45]) { h ^= x; h = Math.imul(h, 0x01000193) >>> 0; } h ^= h >>> 15; return [h >>> 8 & 255, h & 255]; };
const vqPid = () => { if (!S.pid) { S.pid = 1 + Math.floor(Math.random() * 65534); save(); } return S.pid; };
const VQK = ['h', 'g', 'm', 'b'];
function vqMake(mode, pow) {   // mode 0:オート 1:もんだい（pow=正解数）
  const nk = [...(S.nick || '')].slice(0, 6).map(kanaB).filter(Boolean), dy = vqDay(), pid = vqPid(), rn = Math.floor(Math.random() * 65536), av = S.av || AV0[0];
  const a = av.hair << 13 | av.hc << 10 | av.skin << 8 | av.coat << 5 | (Object.keys(TR.COS).indexOf(av.cos) + 1), b = [VQ_VER, dy >> 8, dy & 255, mode << 4 | pow, pid >> 8, pid & 255, rn >> 8, rn & 255, a >> 8, a & 255, nk.length, ...nk];
  S.party.slice(0, 3).forEach(k => { const m = S.mons[k], w = m.wear || {}, iv = m.iv || [7, 7, 7, 7], v = x => kIdx(w[x], x);
    b.push(SPECIES.indexOf(k) << 2 | m.st, m.lv, iv[0] << 4 | iv[1], iv[2] << 4 | iv[3], Math.min(255, Math.round((m.atk || 0) / 5)), m.item ? ITEM_KEYS.indexOf(m.item) + 1 + (itemLv(m.item) - 1) * 16 : 0,
      (w.c === 'shiny' ? 15 : v('c')) << 4 | v('a'), v('h') << 4 | v('g') << 2 | v('m'), v('b') << 4 | (w.nf ? 8 : 0) | ('ABCD'.indexOf(w.br || '-') + 1)); });
  b.push(...vqSig(b)); let t = b.map(x => x.toString(2).padStart(8, '0')).join(''); while (t.length % 5) t += '0'; return 'KB' + t.match(/.{5}/g).map(x => B32[parseInt(x, 2)]).join('');
}
function vqRead(str) {   // { err } か { 内容 }
  const s = String(str || '').toUpperCase().replace(/[\s-]/g, ''); if (s.startsWith('KZ')) return { err: 'それは 先生に 出す コードだよ。「対戦」の QRを 見せてもらおう' }; if (!s.startsWith('KB')) return { err: 'カズモンの 対戦QRでは ないよ' };
  const c = [...s.slice(2)].map(x => B32.indexOf(x)); if (c.includes(-1)) return { err: 'コードが よめなかった' }; const b = (c.map(x => x.toString(2).padStart(5, '0')).join('').match(/.{8}/g) || []).map(x => parseInt(x, 2));
  if (b[0] !== VQ_VER) return { err: 'アプリの 版が ちがうよ。2台とも 開き直して 新しくしよう' }; const n = b[10], tn = Math.floor((b.length - 11 - n - 2) / 9), end = 11 + n + tn * 9; if (n > 6 || tn < 1 || tn > 3) return { err: 'コードが よめなかった' };
  const g = vqSig(b.slice(0, end)); if (g[0] !== b[end] || g[1] !== b[end + 1]) return { err: 'コードが こわれているか、書きかえられているよ' };
  if ((b[1] << 8 | b[2]) !== vqDay()) return { err: 'この QRは きょうの ものでは ないよ。新しい QRを 見せてもらおう' };
  const av = b[8] << 8 | b[9], nk = b.slice(11, 11 + n).map(bKana).join(''), pow = b[3] & 15, W = (kind, i) => { const x = KISE.filter(z => z.kind === kind)[i - 1]; return x ? x.id : ''; }, team = [];
  for (let i = 0; i < tn; i++) { const p = 11 + n + i * 9, key = SPECIES[b[p] >> 2]; if (!key) return { err: 'アプリの 版が ちがうよ。2台とも 開き直して 新しくしよう' }; const it = ITEM_KEYS[(b[p + 5] & 15) - 1];
    const w = { c: b[p + 6] >> 4 === 15 ? 'shiny' : W('c', b[p + 6] >> 4), a: W('a', b[p + 6] & 15), h: W('h', b[p + 7] >> 4), g: W('g', b[p + 7] >> 2 & 3), m: W('m', b[p + 7] & 3), b: W('b', b[p + 8] >> 4), nf: b[p + 8] & 8 ? 1 : 0, br: ' ABCD'[b[p + 8] & 7].trim(), brSet: 1 };
    team.push({ key, st: Math.min(2, b[p] & 3), lv: Math.max(1, Math.min(99, b[p + 1])), iv: [b[p + 2] >> 4, b[p + 2] & 15, b[p + 3] >> 4, b[p + 3] & 15], plus: b[p + 4] * 5, item: it, itemLv: it ? Math.min(3, (b[p + 5] >> 4) + 1) : 1, wear: w, pow }); }
  return { code: s, mode: b[3] >> 4, pow, pid: b[4] << 8 | b[5], rn: b[6] << 8 | b[7], nick: !nk || nickNG(nk) ? 'ともだち' : nk, av: { hair: av >> 13 & 3, hc: Math.min(TR.HC.length - 1, av >> 10 & 7), skin: av >> 8 & 3, coat: Math.min(TR.COAT.length - 1, av >> 5 & 7), cos: Object.keys(TR.COS)[(av & 31) - 1] || '' }, team };
}
// 2台で 同じ 結果に する：2つの コードから つくった 乱数を つかう（どちらの 端末でも ならびは 同じ）
const vqSeed = s => { let h = 1779033703; for (const c of s) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
const vqPair = (me, op) => me.code < op.code ? [me, op] : [op, me], vqWith = (seed, fn) => { const r = Math.random; Math.random = vqSeed(seed); try { return fn(); } finally { Math.random = r; } };

// ---------- 画面 ----------
let VQ = null;
const vqS = () => { if (!S.vq || S.vq.d !== today()) S.vq = { d: today(), n: 0, op: {} }; return S.vq; };
function vqTop() {
  if (typeof isNight === 'function' && isNight()) return nightMsg(); vqStop(); BT = null; VQ = null; window.scrollTo(0, 0); const left = VQ_DAY - vqS().n;
  $('#app').innerHTML = `<div class="scr paper">${head('ともだちと 対戦', 'vsTop()')}
    <div class="card"><b>きみの チーム</b>（ならんだ じゅんに 戦う）<div class="vqtm">${S.party.map(k => `<div>${mDraw(k, 84)}<b>${esc(dispName(k))}</b><small>Lv ${S.mons[k].lv}</small></div>`).join('')}</div><button class="btn wh" style="width:100%" onclick="partyScreen()">チームを かえる</button></div>
    ${left > 0 ? `<button class="btn y vqb" onclick="vqReady(0)">⚔️ オートバトル<small>育てた カズモンで ガチンコ勝負</small></button><button class="btn gr vqb" onclick="vqReady(1)">📝 もんだいバトル<small>5問 解いて、正解した 数だけ こうげきが 上がる</small></button><p style="text-align:center;font-weight:800">きょうは あと ${left}回 対戦できるよ</p>` : '<div class="card" style="text-align:center"><b>きょうの 対戦は おしまい。</b><p>また あした！ それまでに もっと 育てよう。</p></div>'}
    <div class="card"><b>🤝 対戦の やくそく</b><ul class="vqul"><li>相手に「対戦しよう」と 聞いて、「いいよ」と 言って もらってから。</li><li>はじめに「おねがいします」、おわりに「ありがとう」。</li><li>勝っても いばらない。負けても せめない。</li><li>物や お金を かけない。</li></ul><div class="sub">2人とも 同じ モードを えらぶ。1日 ${VQ_DAY}回、同じ 相手とは ${VQ_SAME}回まで。勝っても 負けても もらえる 物は 同じ。</div></div></div>`;
}
function vqReady(mode) {
  if (vqS().n >= VQ_DAY) return vqTop(); VQ = { mode, i: 0, ok: 0 }; if (!mode) return vqShow(); vqAsk();
}
function vqAsk() {   // もんだいバトル：5問
  if (VQ.i >= 5) return vqShow(); const q = pickUnitQ(0, 99); window.scrollTo(0, 0);
  BT = { q, wait: false, ngs: false, test: true, answer: ok => { rec(q._u.id[0], ok); BT.wait = true; VQ.i++; if (ok) VQ.ok++; save(); sfx(ok ? 'hit' : 'miss'); $('#inp').innerHTML = `<div class="card mnr ${ok ? 'o' : 'x'}"><b>${ok ? '○ 正解！ こうげき アップ' : `✕ 答えは ${fr(ansText(q))}`}</b>${!ok && q.h ? `<div>${fr(q.h)}</div>` : ''}</div>${nextBtn('vqAsk()', VQ.i >= 5 ? 'QRを 出す ▶' : 'つぎの 問題 ▶')}`; } }; inReset(q);
  $('#app').innerHTML = `<div class="scr mn"><div class="mnhd"><button class="btn wh" onclick="vqTop()">やめる</button><b>もんだいバトル</b><span>${VQ.i + 1} / 5</span></div><div class="vqp">⚔️ こうげき ＋${VQ.ok * 5}%　${[0, 1, 2, 3, 4].map(i => `<i class="${i < VQ.ok ? 'on' : ''}"></i>`).join('')}</div><div class="qcard mnq"><div class="unit">${q._u.name}</div>${fr(q.q)}</div><div id="inp">${inHtml(q)}</div></div>`;
}
const vqQR = code => { const q = qrcode(0, 'M'); q.addData(code, 'Alphanumeric'); q.make(); const n = q.getModuleCount(); let p = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) p += `M${x + 4} ${y + 4}h1v1h-1z`; return `<svg viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="対戦用の QR"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#000"/></svg>`; };
function vqShow() {
  BT = null; window.scrollTo(0, 0); VQ.code = vqMake(VQ.mode, VQ.ok); VQ.me = vqRead(VQ.code); VQ.op = null;
  $('#app').innerHTML = `<div class="scr paper vqr">${head(VQ.mode ? 'もんだいバトル' : 'オートバトル', 'vqTop()')}
    <div class="vqg"><div class="card"><b>① 相手に この QRを 見せる</b><div class="vqq">${vqQR(VQ.code)}</div><small>この QRは きょうだけ つかえる。写真に とって 送らないでね</small></div>
      <div class="card" id="vqc"><b>② 相手の QRを よみとる</b><div class="vqv"><p>「カメラを つかう」を おすと、QRを 読む ときだけ カメラが 動くよ。<br>写真や 動画は のこらない。</p></div><button class="btn y" style="width:100%" onclick="vqCam()">📷 カメラを つかう</button><details><summary>カメラが つかえない とき</summary><p class="sub">相手の コードを 入れてね。きみの コード：</p><div class="code vqcode">${VQ.code.match(/.{1,4}/g).join(' ')}</div><input class="tx" id="vqi" placeholder="KB…" autocomplete="off"><button class="btn wh" onclick="vqGot($('#vqi').value)">これで 対戦</button></details></div></div>
    <p style="text-align:center;font-weight:800">2台の 画面を 向かい合わせると、いっしょに 読みとれるよ</p></div>`;
}
let VC = null;   // カメラ
function vqStop() { if (!VC) return; clearTimeout(VC.tm); if (VC.st) VC.st.getTracks().forEach(t => t.stop()); VC = null; }
const vqLib = () => window.jsQR ? Promise.resolve() : new Promise((ok, ng) => { const b = [...document.scripts].find(s => /plus\.js/.test(s.src)), e = document.createElement('script'); e.src = b.src.replace('plus.js', 'jsqr.js'); e.onload = ok; e.onerror = ng; document.head.appendChild(e); });
async function vqCam(face) {
  vqStop(); const box = $('.vqv'); if (!box) return; if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast('この 端末では カメラが つかえないよ。下の コードを 入れてね', 3500); const me = VC = { face: face || 'environment' };
  try { me.st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: me.face }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }); } catch (e) { if (VC === me) VC = null; box.innerHTML = `<p>${e && e.name === 'NotAllowedError' ? 'カメラが「きょか しない」に なっているよ。先生に 聞いてね。' : 'カメラが 見つからなかったよ。'}<br>「カメラが つかえない とき」から コードでも できるよ。</p>`; return; }
  if (VC !== me || !$('.vqv')) { me.st.getTracks().forEach(t => t.stop()); return; }
  const v = document.createElement('video'), tr = me.st.getVideoTracks()[0], fr0 = (tr.getSettings().facingMode || 'user') !== 'environment'; v.playsInline = true; v.muted = true; v.srcObject = me.st; if (fr0) v.style.transform = 'scaleX(-1)'; box.innerHTML = '<i class="vqw"></i>'; box.prepend(v); await v.play().catch(() => { });
  const b = $('#vqc .btn'); if (b) { b.textContent = '🔄 カメラを 切りかえる'; b.className = 'btn wh'; b.setAttribute('onclick', `vqCam('${me.face === 'user' ? 'environment' : 'user'}')`); }
  let det = null; try { if (!window.__noBD && 'BarcodeDetector' in window && (await BarcodeDetector.getSupportedFormats()).includes('qr_code')) det = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { } try { await vqLib(); } catch (e) { if (!det) return toast('よみとりの 部品が 開けなかったよ。電波の ある ところで 開き直してね', 3500); }   // 標準の よみとりが 弱い 端末も あるので、2つの 方法を かわるがわる つかう
  let turn = 0;
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  const look = async () => { if (VC !== me) return; if (!v.isConnected) return vqStop(); let t = ''; if (v.videoWidth) { try { if (det && (turn++ % 2 === 0 || !window.jsQR)) { const r = await Promise.race([det.detect(v), new Promise(z => setTimeout(() => z([]), 500))]); t = r[0] ? r[0].rawValue : ''; } else { const k = Math.min(1, 800 / v.videoWidth); cv.width = v.videoWidth * k; cv.height = v.videoHeight * k; cx.drawImage(v, 0, 0, cv.width, cv.height); const m = cx.getImageData(0, 0, cv.width, cv.height), r = jsQR(m.data, cv.width, cv.height); t = r ? r.data : ''; } } catch (e) { } }
    if (VC !== me) return; if (t && t !== me.last) { me.last = t; if (vqGot(t)) return; setTimeout(() => { me.last = ''; }, 2500); } me.tm = setTimeout(look, 160); }; look();
}
document.addEventListener('visibilitychange', () => { if (document.hidden && VC) { vqStop(); const b = $('.vqv'); if (b) b.innerHTML = '<p>カメラを 止めたよ。もう一度 おしてね。</p>'; } });
function vqGot(t) {
  const p = vqRead(t), ng = m => { sfx('miss'); toast(m, 3000); return false; }; if (!VQ || !VQ.code) return false; if (p.err) return ng(p.err); if (p.pid === VQ.me.pid) return ng('それは じぶんの QRだよ。相手の QRを 読もう');
  if (p.mode !== VQ.mode) return ng(`相手は「${p.mode ? 'もんだいバトル' : 'オートバトル'}」を えらんでいるよ。同じ モードに しよう`); if ((vqS().op[p.pid] || 0) >= VQ_SAME) return ng(`${p.nick}さんとは きょう ${VQ_SAME}回 対戦したよ。ほかの 友だちとも 対戦しよう`);
  vqStop(); VQ.op = p; sfx('sp'); const c = $('#vqc');
  c.innerHTML = `<b>✅ よみとれた！</b><div class="vqop">${trainerSvg(p.av, { size: 80 })}<div><b>${esc(p.nick)}</b>さん<div class="row">${p.team.map(m => `<span>${monSvg(m.key, m.st, { size: 52, wear: m.wear })}<small>Lv${m.lv}</small></span>`).join('')}</div>${p.mode ? `<small>正解 ${p.pow} / 5　こうげき ＋${p.pow * 5}%</small>` : ''}</div></div><p style="font-weight:800">相手も 読みとれるまで、左の QRを 見せて いてね。</p><button class="btn y" style="width:100%;height:64px;font-size:20px" onclick="vqGo()">2人とも 読めた！ せーの で はじめる</button>`; return true;
}
// ---------- たたかい：1体ずつ 3回せん（2勝で 勝ち）。どちらかが 3体 いない ときは リーダーの 1回せん ----------
function vqPlan(me, op) { const [a, b] = vqPair(me, op); return { a, b, n: a.team.length === 3 && b.team.length === 3 ? 3 : 1, seed: a.code + b.code }; }
const vqSolo = (p, i) => Object.assign({}, p, { no: 0, team: [p.team[i]] });
function vqGo() {
  if (!VQ || !VQ.op) return; const q = vqS(), P = VQ.P = vqPlan(VQ.me, VQ.op); q.n++; q.op[VQ.op.pid] = (q.op[VQ.op.pid] || 0) + 1; save(); P.w = [0, 0]; P.i = 0; P.log = [];
  TK = { rounds: [[{ a: P.a, b: P.b }]], ri: 0, auto: true }; $('#app').innerHTML = '<div class="tkst vqbg"></div>'; const d = pop(`<div style="font-size:56px">🙇</div><b style="font-size:26px">おねがいします！</b><p>${esc(VQ.op.nick)}さんに、声に 出して 言おう。</p><button class="btn y" style="width:100%">バトル スタート！</button>`, 'plus'); d.querySelector('.btn').onclick = () => { d.remove(); vqRound(); };
}
function vqRound() {
  const P = VQ.P, m = { a: vqSolo(P.a, P.i), b: vqSolo(P.b, P.i) }, lb = P.n === 1 ? 'しょうぶ！' : ['1回せん', '2回せん', '3回せん（けっちゃく）'][P.i];
  tkVs(m, `${lb}　${P.n > 1 ? `${P.w[0]} － ${P.w[1]}` : ''}`, () => { const lv = P.n === 1 || P.i === 2 ? 1 : 3; vqWith(P.seed + P.i, () => tkFight(m, lb, lv, r => { const w = r.win === 'A' ? 0 : 1; P.w[w]++; P.log.push(w); P.i++; const need = P.n === 1 ? 1 : 2; if (P.w[0] >= need || P.w[1] >= need) return vqEnd(); vqRound(); })); }, 2600);
}
function vqEnd() {
  const P = VQ.P, w = P.w[0] > P.w[1] ? 0 : 1, win = (w === 0 ? P.a : P.b).code === VQ.me.code, W = w === 0 ? P.a : P.b; TK = null; S.coin = coinS() + VQ_COIN; S.party.forEach(k => giveExp(k, 10)); S.vqN = (S.vqN || 0) + 1; S.vqF = [...new Set([...(S.vqF || []), VQ.op.pid])].slice(-200); if (typeof msAdd === 'function') msAdd('vs'); save(); sfx(win ? 'win' : 'go');
  $('#app').innerHTML = `<div class="scr winbg" style="text-align:center"><div class="wword" style="font-size:44px">${win ? 'WIN!' : 'ナイス ファイト！'}</div><div class="wpair">${trainerSvg(W.av, { size: 120, pose: 'throw' })}${monSvg(W.team[0].key, W.team[0].st, { size: 180, wear: W.team[0].wear, cls: 'bob' })}</div><p style="font-size:21px;font-weight:800">${esc(W.nick)}さんの チームの 勝ち！${P.n > 1 ? `（${Math.max(...P.w)} － ${Math.min(...P.w)}）` : ''}</p>
    <div class="dark"><b>2人とも もらえるよ</b><br>🪙 カズコイン +${VQ_COIN}　✨ チームに けいけんち +10<div class="sub" style="color:#C9D4FF">これまで ${S.vqF.length}人の 友だちと ${S.vqN}回 対戦</div></div>
    <p style="font-weight:800">${win ? '相手の カズモンの よかった ところを 1つ 伝えよう。' : 'レベルや チームの じゅんばんを 見なおして、また いどもう！'}</p>${nextBtn('vqBye()', '🙇 ありがとう ございました！')}</div>`;
}
function vqBye() { VQ = null; vqTop(); }
{ const _vt = vsTop; vsTop = function () { vqStop(); _vt.apply(this, arguments); const h = $('#app .scr .top'); if (h) h.insertAdjacentHTML('afterend', `<button class="btn y vqb" onclick="vqTop()">🤝 ともだちと 対戦（QR）<small>2台で QRを 見せ合って しょうぶ！</small></button>`); }; }
{ const _h = home; home = function () { vqStop(); return _h.apply(this, arguments); }; }
