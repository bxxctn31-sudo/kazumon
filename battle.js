// ===== カズモン：バトル（問題を とくと こうげき）。単元・タワー・たいせん で つかう =====
let BT = null;
const KIND = { easy: 'やさしい', norm: 'ふつう（ボス）', chal: 'ちょうせん' };

// 画面（BT.view() が 敵・みかたの 様子を かえす）
function drawBattle(anim) {
  const v = BT.view(), q = BT.q, t = TYPES[v.type || 'A'];
  const stat = (s, cls) => `<div class="st ${cls}"><b>${esc(s.name)}</b><span class="lv">${s.lv != null ? 'Lv ' + s.lv : ''}</span>${s.sub ? `<div style="font-size:13px;font-weight:700;color:#55607E">${s.sub}</div>` : ''}
    <div class="hp${s.hp / s.max <= .3 ? ' low' : ''}" style="margin-top:4px"><i style="width:${Math.max(0, s.hp / s.max * 100)}%"></i></div></div>`;
  $('#app').innerHTML = `<div class="bt" style="background:${t.bg}">
    <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn wh" onclick="quitBattle()" style="padding:6px 14px;font-size:16px">にげる</button>
      <b style="font-size:18px">${v.title}</b>${BT.limit ? `<span class="timer" id="tm">${fmtT(BT.limit - (Date.now() - BT.t0))}</span>` : '<span></span>'}</div>
    <div class="field">${stat(v.en, 'stE')}<div class="en${anim === 'o' ? ' hit' : anim === 'x' ? ' atk' : ''}">${monSvg(v.en.key, v.en.st, { wear: v.en.wear, size: '100%', style: 'width:100%;height:100%', cls: v.en.boss ? 'bob' : '' })}</div>
      <div class="me${anim === 'o' ? ' atk' : anim === 'x' ? ' hit' : ''}">${monSvg(v.me.key, v.me.st, { wear: v.me.wear, style: 'width:100%;height:100%;transform:scaleX(-1)' })}</div>${stat(v.me, 'stM')}
      ${v.team ? `<div style="position:absolute;left:10px;bottom:150px;display:flex;gap:4px">${v.team.map(m => `<div style="width:36px;height:36px;border-radius:50%;background:#fff;${m.down ? 'opacity:.3' : ''}">${monSvg(m.key, m.st, { size: 36 })}</div>`).join('')}</div>` : ''}</div>
    ${v.dots ? `<div class="dots">${v.dots.map(d => `<i class="${d}"></i>`).join('')}</div>` : ''}
    <div class="msg" id="msg">${BT.msg || ''}</div>
    ${q ? `<div class="qcard">${v.qhead ? `<div class="unit">${v.qhead}</div>` : ''}${fr(q.q)}</div>` : ''}
    <div id="inp">${q && !BT.wait ? inHtml(q) : BT.btn || ''}</div></div>`;
}
const fmtT = ms => { ms = Math.max(0, ms); const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function boom(ch, col) { const d = document.createElement('div'); d.className = 'res'; d.innerHTML = `<span style="color:${col};-webkit-text-stroke:8px #fff;paint-order:stroke fill">${ch}</span>`; document.body.appendChild(d); setTimeout(() => d.remove(), 750); }
function quitBattle() { if (!confirm('バトルを やめる？（ここまでの けいけんちは もらえるよ）')) return; stopTimer(); if (BT.quit) BT.quit(); else home(); }
function stopTimer() { if (BT && BT.iv) { clearInterval(BT.iv); BT.iv = null; } }

// こたえる
function answer(i) {
  if (!BT || !BT.q || BT.wait) return;
  const q = BT.q, ans = q.t === 'choice' ? q.o[i] : inValue(), r = judgeQ(q, ans);
  if (r === 'n') { toast('こたえを 入れてから「こたえる」を おそう'); return; }
  if (r === 't') { toast('△ 約分 できるよ！ もう一度'); return; }
  BT.answer(r === 'o', q);
}
// つぎへ ボタン
const nextBtn = (f = 'BT.next()', label = 'つぎへ →') => `<button class="btn y" style="width:100%;height:70px;font-size:26px" onclick="${f}">${label}</button>`;

// ---------- 単元の バトル（やさしい・ふつう・ちょうせん）----------
function unitBattle(uid, kind) {
  const u = U(uid), key = UNIT_MON[uid], me = lead(), est = kind === 'easy' ? 0 : kind === 'norm' ? 1 : 2;
  const gens = kind === 'easy' ? u.easy : u.norm;
  BT = { kind, uid, slots: [], n: 0, ok: 0, tries: 0, exp: 0, hits: 0, wrong: 0, qi: 0,
    enMax: kind === 'norm' ? 8 : 10, meMax: kind === 'easy' ? 10 : kind === 'norm' ? 3 : 1,
    msg: kind === 'easy' ? `やせいの <b>${monName(key, 0)}</b> が あらわれた！ 10問 ぜんぶ ○ で ゲット！ まちがえても 数を かえて もう一度。` :
      kind === 'norm' ? `ボスの <b>${monName(key, 1)}</b> が あらわれた！ ヒントなし。10問中 8問 ○ で かち！` : `ちょうせんしゃ <b>${monName(key, 2)}</b>！ 7分いないに 10問 ぜんぶ ○ で クリア！` };
  if (kind === 'chal') { BT.limit = 7 * 60 * 1000; BT.t0 = Date.now(); BT.iv = setInterval(() => { const el = $('#tm'); const left = BT.limit - (Date.now() - BT.t0); if (el) el.textContent = fmtT(left); if (left <= 0) { stopTimer(); BT.wait = true; BT.timeout = true; BT.finish(); } }, 500); }
  BT.gen = () => { const g = GEN[gens[BT.qi++ % gens.length]](); return g; };
  BT.view = () => {
    const m = S.mons[me], done = kind === 'easy' ? BT.ok : BT.n;
    return { type: u.id[0], title: `${u.name}　${KIND[kind]}`, qhead: `${BT.slots.length < 10 ? `${(kind === 'easy' ? BT.ok : BT.n) + 1} / 10 問` : ''}　${kind === 'easy' ? '💡ヒントあり' : 'ヒントなし'}`,
      en: { key, st: est, name: monName(key, est), lv: [5, 15, 30][est], hp: BT.enMax - BT.hits, max: BT.enMax, boss: kind !== 'easy' },
      me: { key: me, st: m.st, wear: m.wear, name: dispName(me), lv: m.lv, hp: Math.max(kind === 'easy' ? 1 : 0, BT.meMax - BT.wrong), max: BT.meMax },
      dots: Array.from({ length: 10 }, (_, i) => BT.slots[i] || (i === done ? 'now' : '')) };
  };
  BT.next = () => {
    if ((kind === 'easy' && BT.ok >= 10) || (kind !== 'easy' && BT.n >= 10)) return BT.finish();
    BT.q = BT.gen(); BT.wait = false; inReset(BT.q); drawBattle();
  };
  BT.answer = (ok, q) => {
    rec(u.id[0], ok); BT.tries++;
    if (ok) {
      BT.slots[kind === 'easy' ? BT.ok : BT.n] = 'o'; BT.ok++; if (kind !== 'easy') BT.n++;
      BT.hits = Math.min(BT.enMax, BT.hits + 1); BT.exp += kind === 'easy' ? 4 : kind === 'norm' ? 6 : 8;
      const mul = typeMul(MON[me].type, MON[key].type);
      BT.msg = `<b>せいかい！</b> ${monName(me, S.mons[me].st)}の こうげき！${mul > 1 ? ' <b>こうかは ばつぐんだ！</b>' : ''}`;
      BT.wait = true; boom('○', '#3DBE4E'); drawBattle('o'); setTimeout(() => BT && BT.next(), 850);
    } else {
      BT.wrong++;
      if (kind === 'easy') { BT.msg = `ざんねん… 答えは <b>${ansText(q)}</b>。${q.h ? `<br>💡 ${fr(q.h)}` : ''}<br>数を かえて もう一度 でるよ。`; }
      else { BT.slots[BT.n] = 'x'; BT.n++; BT.msg = `ざんねん… 答えは <b>${ansText(q)}</b>。`; }
      BT.wait = true; boom('×', '#F0643C');
      if (kind === 'chal') { stopTimer(); BT.btn = nextBtn('BT.finish()', 'けっかへ'); }
      else if (kind === 'norm' && BT.wrong >= 3) { BT.btn = nextBtn('BT.finish()', 'けっかへ'); }
      else BT.btn = nextBtn();
      drawBattle('x');
    }
  };
  BT.finish = () => {
    stopTimer(); const s = us(uid), m = S.mons[me], out = [];
    let win = kind === 'easy' ? BT.ok >= 10 : kind === 'norm' ? BT.ok >= 8 : BT.ok >= 10 && !BT.timeout;
    let exp = BT.exp + (win ? { easy: 20, norm: 40, chal: 60 }[kind] : 0), newMon = null, evoNote = '';
    if (win) {
      if (kind === 'easy') { s.easy++; if (addMon(key)) newMon = key; }
      if (kind === 'norm') {
        const first = !s.norm; s.norm++;
        if (s.normDay !== today()) { const n = first ? 2 : 1; S.kakera[u.id[0]] += n; s.normDay = today(); out.push(`${gem(u.id[0])} ${TYPES[u.id[0]].kakera}を <b>${n}こ</b> ゲット！`); }
        else out.push('かけらは 1日1回（この 単元は きょう もらったよ）');
        const b = badges(); if (b.length && first) out.push(`バッジ：${b.map(d => TYPES[d].name).join('・')}（レベルの 上限 ${lvCap()}）`);
      }
      if (kind === 'chal') {
        if (!s.chal) { m.atk = (m.atk || 0) + 5; out.push(`${monName(me, m.st)}の こうげきが <b>+5</b>！`); const k = nextKise(); if (k) out.push(`きせかえ「<b>${k.name}</b>」を ゲット！`); }
        s.chal++;
      }
    }
    const up = giveExp(me, exp); if (win) addNk(m);
    const ev = evoCheck(me); if (ev && ev.ok) evoNote = `<p style="font-weight:900;color:#C2337A">${monName(me, m.st)}が しんか できるよ！「なかま」で しんかさせよう</p>`;
    save();
    const lines = [`せいかい ${BT.ok}問${kind === 'easy' ? `（とけた 回数 ${BT.tries}回）` : ' / 10問'}`, `けいけんち +${exp}${up ? `　<b>レベル ${m.lv} に アップ！</b>` : ''}`, ...out];
    if (m.lv >= lvCap()) lines.push(`レベルの 上限（${lvCap()}）。ふつうを クリアして バッジを ふやそう`);
    const tout = BT.timeout; BT = null;
    $('#app').innerHTML = `<div class="scr" style="background:${TYPES[u.id[0]].bg}"><div class="card" style="text-align:center">
      <h1 class="t" style="font-size:40px;color:${win ? '#E08A00' : '#55607E'}">${win ? (kind === 'easy' ? 'クリア！' : kind === 'norm' ? 'ボスに かった！' : 'ちょうせん せいこう！') : (tout ? 'じかん ぎれ！' : 'おしい！')}</h1>
      <div style="display:flex;justify-content:center;gap:20px;align-items:flex-end">${mDraw(me, 150, { cls: 'bob' })}${monSvg(key, est, { size: 120 })}</div>
      ${lines.map(l => `<p style="font-size:19px;margin:6px 0">${l}</p>`).join('')}${evoNote}
      ${!win ? `<p class="sub">${kind === 'norm' ? '8問 ○ で かち。やさしいで れんしゅう してから もう一度！' : kind === 'chal' ? '10問 ぜんぶ ○ が じょうけん。おちついて もう一度！' : ''}</p>` : ''}</div>
      ${newMon ? nextBtn(`getScreen('${newMon}','${uid}')`, 'つぎへ →') : `${nextBtn(`unitScreen('${uid}')`, 'すごろくへ もどる')}${!win ? `<button class="link" onclick="unitBattle('${uid}','${kind}')">もう一度 ちょうせん</button>` : ''}`}</div>`;
  };
  BT.quit = () => { const m = S.mons[me]; giveExp(me, BT.exp); save(); BT = null; unitScreen(uid); };
  BT.next();
}

function getScreen(key, uid) {
  $('#app').innerHTML = `<div class="scr night" style="text-align:center"><div style="height:30px"></div>
    <div class="ttl" style="font-size:44px"><span style="color:#FFD84D">${monName(key, 0)}</span></div><p style="font-size:26px;font-weight:900">を ゲットした！</p>
    <div class="flash" style="display:inline-block">${monSvg(key, 0, { size: 260, cls: 'bob' })}</div>
    <div class="dark" style="text-align:left">${typeTag(MON[key].type)} <b>${MON[key].group}</b> の カズモン<br><span class="sub">しんかすると「${MON[key].name[1]}」→「${MON[key].name[2]}」に なるよ。${S.party.includes(key) ? 'チームに 入ったよ！' : '「なかま」で チームに 入れられるよ。'}</span></div>
    ${nextBtn(`unitScreen('${uid}')`, 'すごろくへ もどる')}</div>`;
}
