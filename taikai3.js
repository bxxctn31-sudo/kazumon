// ===== カズモン 第40版：大会の たたかいを「かっこいい うちあい」に =====
//  1人 1体（パーティの せんとう）。かまえ → とっしん → なげとばし → たたきつけ（ゆれ・すなけむり・ダメージ）。
//  ひっさつわざは 画面が くらくなって アップ → 大きな 一げき。さいごの 一げきは スロー。
//  けっしょうに ちかいほど 1しあいが 長く・はでに なる。27人で 5分くらい。

// ---------- 効果音（その場で つくる） ----------
let TK_NOISE = null;
function tkAC() { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
function tkNoise() { const ac = tkAC(); if (TK_NOISE) return TK_NOISE; const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return TK_NOISE = b; }
function tkSnd(kind, vol) {
  if (S && S.snd === false) return;
  try {
    const ac = tkAC(), t = ac.currentTime, out = ac.createGain(); out.gain.value = vol || 1; out.connect(ac.destination);
    const nz = (dur, f0, f1, q, g0, type) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = tkNoise(); f.type = type || 'bandpass'; f.Q.value = q || 1;
      f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(g0, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + .05); };
    const tone = (dur, f0, f1, g0, type, at) => { const o = ac.createOscillator(), g = ac.createGain(), t0 = t + (at || 0); o.type = type || 'sine';
      o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + dur); g.gain.setValueAtTime(g0, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + dur);
      o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + dur + .05); };
    if (kind === 'woosh') nz(.28, 400, 3200, 1.5, .35);
    if (kind === 'charge') { tone(.35, 180, 720, .08, 'sawtooth'); nz(.35, 800, 4000, 3, .08); }
    if (kind === 'hit') { tone(.18, 150, 45, .5); nz(.12, 2500, 600, .8, .45); }
    if (kind === 'slam') { tone(.32, 95, 32, .7); nz(.3, 900, 120, .7, .5, 'lowpass'); }
    if (kind === 'crit') { tone(.25, 220, 50, .6, 'square'); nz(.2, 5000, 800, 1, .5); }
    if (kind === 'dodge') nz(.22, 3000, 900, 2, .25);
    if (kind === 'sp') { tone(.7, 110, 880, .12, 'sawtooth'); tone(.7, 165, 1320, .06, 'square'); nz(.7, 300, 6000, 2, .12); }
    if (kind === 'boom') { tone(.6, 70, 25, .9); nz(.6, 3000, 80, .6, .7, 'lowpass'); tone(.25, 600, 120, .2, 'square'); }
    if (kind === 'ko') { tone(1.2, 60, 22, .9); nz(1, 1500, 60, .5, .6, 'lowpass'); tone(.9, 880, 440, .12, 'triangle', .15); }
    if (kind === 'fan') [[523, 0], [659, .12], [784, .24], [1046, .38], [784, .56], [1046, .68]].forEach(([f, at]) => { tone(at === .68 ? .6 : .14, f, f, .13, 'square', at); tone(at === .68 ? .6 : .14, f / 2, f / 2, .08, 'triangle', at); });
    if (kind === 'beam') { tone(.8, 220, 180, .14, 'sawtooth'); tone(.8, 331, 270, .08, 'square'); nz(.8, 1200, 3000, 1, .25); }
    if (kind === 'shot') { tone(.18, 1200, 300, .14, 'square'); nz(.15, 3000, 800, 2, .15); }
    if (kind === 'zap') { for (let i = 0; i < 4; i++) tone(.05, 1800 - i * 300, 300, .12, 'square', i * .04); nz(.25, 6000, 1500, .7, .35, 'highpass'); }
    if (kind === 'slash') nz(.16, 7000, 1500, 3, .45, 'highpass');
    if (kind === 'bell') { tone(.7, 1320, 1318, .12, 'sine'); tone(.7, 1980, 1975, .05, 'sine'); }
    if (kind === 'splash') { nz(.6, 600, 2400, .8, .45, 'lowpass'); nz(.4, 4000, 800, 1, .2); }
    if (kind === 'fire') { nz(.7, 300, 1800, .6, .5, 'lowpass'); for (let i = 0; i < 6; i++) nz(.04, 3000, 2000, 4, .25); }
    if (kind === 'magic') [880, 1175, 1480, 1760, 2349].forEach((f, i) => tone(.3, f, f, .06, 'triangle', i * .06));
    if (kind === 'chomp') { tone(.12, 300, 80, .5, 'square'); nz(.1, 2000, 400, 1, .4); }
    if (kind === 'vs') { tone(.5, 90, 40, .7); nz(.5, 4000, 200, .8, .4); }
  } catch (e) { }
}

// ---------- 1人 1体 ----------
const tkSolo = p => Object.assign({}, p, { team: [p.team[0]] });
const TK_MOVE = ['とっしん', 'すくいなげ', 'ぶちかまし', 'かちあげ', 'なぎはらい', 'たいあたり', 'ひっくりがえし', 'うちおとし'];
// のこり 回戦（0=けっしょう）ごとの 長さ・見せ方
const TK_LV = [{ sec: 36, ex: 1350, stage: 2400, vs: 3400, win: 2600 }, { sec: 26, ex: 1250, stage: 1600, vs: 2400, win: 2000 }, { sec: 20, ex: 1150, stage: 1300 }, { sec: 18, ex: 1050, stage: 1200 }, { sec: 17, ex: 1000, stage: 1200 }];
const tkLvN = R => Math.min(TK_LV.length - 1, Math.round(Math.log2(R.length)));

// VS（1体 ずつ・大きく）
tkVs = function (m, label, cb, ms) {
  const side = (p, cls) => `<div class="tks ${cls}"><div class="tkn">${pName(p)}</div>${p.av ? `<div class="tkav">${trainerSvg(p.av, { size: 120, pose: 'throw' })}</div>` : ''}<div class="tkl">${monSvg(p.team[0].key, p.team[0].st, { size: 210, wear: p.team[0].wear, style: cls === 'r' ? '' : 'transform:scaleX(-1)' })}</div><div class="tkt"><b>${monName(p.team[0].key, p.team[0].st)}　Lv ${p.team[0].lv}</b></div></div>`;
  const d = document.createElement('div'); d.className = 'tkvs';
  d.innerHTML = `<div class="tkbg l"></div><div class="tkbg r"></div><div class="tkslash"></div><div class="tklab">${label}</div>${side(m.a, 'l')}<div class="tkvw">VS</div>${side(m.b, 'r')}`;
  document.body.appendChild(d); tkSnd('woosh'); setTimeout(() => tkSnd('vs'), 380);
  let done = false; const go = () => { if (done) return; done = true; d.remove(); cb(); };
  d.onclick = go; TK.tm = setTimeout(go, ms || 3200);
};
tkWin = function (p, label, cb, ms) {
  const d = document.createElement('div'); d.className = 'tkwin';
  d.innerHTML = `<div class="rays"></div><div class="tkwl">${label}</div><div class="tkwm">${monSvg(p.team[0].key, p.team[0].st, { size: 200, wear: p.team[0].wear, cls: 'bob' })}${p.av ? trainerSvg(p.av, { size: 130 }) : ''}</div><div class="tkgold">WINNER</div><div class="tkwn">${pName(p)}</div>`;
  document.body.appendChild(d); tkSnd('fan');
  let done = false; const go = () => { if (done) return; done = true; d.remove(); cb(); };
  d.onclick = go; TK.tm = setTimeout(go, ms || 2600);
};
{
  const _champ = tkChamp;
  tkChamp = function () { _champ(); const w = $('.tkwin.champ .tkwm'); if (w) w.innerHTML = monSvg(TK.champ.team[0].key, TK.champ.team[0].st, { size: 230, wear: TK.champ.team[0].wear, cls: 'bob' }) + (TK.champ.av ? trainerSvg(TK.champ.av, { size: 150, pose: 'throw' }) : ''); tkSnd('fan'); };
}

// ---------- たたかい ----------
function tkFight(m, label, lvN, cb, opt) {
  opt = opt || {}; const SC = opt.sc || 1, MUTE = !!opt.mute, snd = (k2, v2) => { if (!MUTE) tkSnd(k2, v2); };
  const L = TK_LV[lvN], fin = lvN === 0, big = lvN <= 1;
  // けっしょうに ちかいほど ダメージを 小さく して うちあいを 長く する
  const _h = abHit, sim = dv => { abHit = (a, b) => { const x = _h(a, b); if (x.dmg) x.dmg = Math.max(1, Math.round(x.dmg / dv * Math.pow((a.lv || 1) / (b.lv || 1), 1.8))); return x; }; try { return abSim(tkSolo(m.a), tkSolo(m.b)); } finally { abHit = _h; } };
  const LV = opt.live; if (LV && !TK) TK = { live: 1 };
  let r = LV ? { A: [LV.A], B: [LV.B], ev: [] } : sim(1); const n0 = r.ev.filter(e => e.fx).length, want = Math.max(4, Math.floor((L.sec * 1000 - 1900) / (L.ex * 1.45)));
  if (!LV && n0 < want) r = sim(want / n0);
  let A = r.A[0], B = r.B[0], MVN = '';
  // こうげきの 場面だけ。多すぎる ときは ひっさつわざと さいごを のこして まびく
  const all = r.ev.filter(e => e.fx), wzN = all.filter(e => e.wz).length, spMs = fin ? 2200 : big ? 1700 : 1300, wzMs = (lvN <= 3 ? spMs : 700) + 950;
  const room = Math.max(3, Math.floor((L.sec * 1000 - 1900 - wzN * wzMs) / L.ex));
  let pick = all;
  if (all.length > room) { const keep = new Set([all.length - 1]); all.forEach((e, i) => { if (e.wz && keep.size < room) keep.add(i); });
    const rest = all.map((e, i) => i).filter(i => !keep.has(i)), need = room - keep.size; for (let k = 0; k < need; k++) keep.add(rest[Math.floor((k + .5) * rest.length / need)]);
    pick = all.filter((e, i) => keep.has(i)); }
  const ex = LV ? 1000 : Math.min(1600, Math.max(L.ex, (L.sec * 1000 - 1900 - wzN * wzMs) / Math.max(1, pick.length)));
  const d = document.createElement('div'); d.className = `tkf lv${lvN}`;
  const hud = (p, x, c) => `<div class="tfh ${c}"><div class="tfn">${pName(p)}</div><div class="tfmn"><span class="tflv">Lv<b>${x.lv}</b></span>${monName(x.key, x.st)}</div>
    <div class="tfbar"><i class="lag" id="tfl${c}"></i><i class="cur" id="tfc${c}"></i></div><div class="tfnum" id="tfn${c}">${x.max}</div></div>`;
  const sz = big ? 210 : 180;
  d.innerHTML = `<div class="tfbg"></div><div class="tffloor"></div>${fin ? '<div class="tfspot"></div>' : ''}
    <div class="tflab">${label}</div>${hud(m.a, A, 'a')}${hud(m.b, B, 'b')}
    <div class="tfst"><div class="tfm a" id="tfma"><div class="tfsh"></div><div class="tfaura"></div><div class="tfimg">${monSvg(A.key, A.st, { size: sz, wear: A.wear, style: 'transform:scaleX(-1)' })}</div></div>
      <div class="tfm b" id="tfmb"><div class="tfsh"></div><div class="tfaura"></div><div class="tfimg">${monSvg(B.key, B.st, { size: sz, wear: B.wear })}</div></div><div class="tffx" id="tffx"></div></div>
    <div class="tfmove" id="tfmove"></div><div class="tfflash" id="tfflash"></div><div class="tfsp" id="tfsp"></div><div class="tfend" id="tfend"></div>`;
  (opt.host || document.body).appendChild(d); if (opt.host) d.classList.add('pane');
  const rr = el => { const q = el.getBoundingClientRect(); return { left: q.left / SC, top: q.top / SC, width: q.width / SC, height: q.height / SC, bottom: q.bottom / SC }; };
  const $d = s => d.querySelector(s), mon = c => $d('#tfm' + c), img = c => $d('#tfm' + c + ' .tfimg');
  let hpA = LV ? A.hp : A.max, hpB = LV ? B.hp : B.max, k = 0, dead = false;
  const setHp = (c, h, mx) => { const w = Math.max(0, h) / mx * 100; $d('#tfc' + c).style.width = w + '%'; setTimeout(() => { if (d.isConnected) $d('#tfl' + c).style.width = w + '%'; }, 450);
    $d('#tfc' + c).classList.toggle('low', w < 30); const nEl = $d('#tfn' + c), from = +nEl.textContent || 0, to = Math.max(0, h), t0 = performance.now();
    const tick = t => { const q = Math.min(1, (t - t0) / 380); nEl.textContent = Math.round(from + (to - from) * q); if (q < 1 && d.isConnected) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
  const shake = (px, ms) => d.animate([{ transform: 'translate(0,0)' }, { transform: `translate(${px}px,${-px / 2}px)` }, { transform: `translate(${-px}px,${px / 2}px)` }, { transform: `translate(${px / 2}px,${px}px)` }, { transform: 'translate(0,0)' }], { duration: ms || 260 });
  const flash = (col, ms, op) => { const f = $d('#tfflash'); f.style.background = col || '#fff'; f.animate([{ opacity: op || .45 }, { opacity: 0 }], { duration: ms || 220 }); };
  const burst = (c, n, col, sp) => { const box = $d('#tffx'), M = rr(mon(c)), S0 = rr(box), x = M.left - S0.left + M.width / 2, y = M.top - S0.top + M.height * .55;
    for (let i = 0; i < n; i++) { const p = document.createElement('i'), a = Math.random() * Math.PI * 2, v = (sp || 1) * (60 + Math.random() * 110); p.className = 'tfpt'; p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.background = col || '#FFE27A'; box.appendChild(p);
      p.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * v}px),calc(-50% + ${Math.sin(a) * v}px)) scale(.2)`, opacity: 0 }], { duration: 380 + Math.random() * 260, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => p.remove(); }
    const ring = document.createElement('b'); ring.className = 'tfring'; ring.style.left = x + 'px'; ring.style.top = y + 'px'; ring.style.borderColor = col || '#FFE27A'; box.appendChild(ring);
    ring.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(2.6)', opacity: 0 }], { duration: 420, easing: 'ease-out' }).onfinish = () => ring.remove(); };
  const dust = c => { const box = $d('#tffx'), M = rr(mon(c)), S0 = rr(box); for (let i = 0; i < 9; i++) { const p = document.createElement('i'); p.className = 'tfdust'; p.style.left = (M.left - S0.left + M.width * (.2 + Math.random() * .6)) + 'px'; p.style.top = (M.bottom - S0.top - 18) + 'px'; box.appendChild(p);
    const dx = (Math.random() - .5) * 160; p.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: .9 }, { transform: `translate(calc(-50% + ${dx}px),-90%) scale(1.8)`, opacity: 0 }], { duration: 600 + Math.random() * 300, easing: 'ease-out' }).onfinish = () => p.remove(); } };
  const num = (c, t, cls) => { const box = $d('#tffx'), M = rr(mon(c)), S0 = rr(box), n = document.createElement('div'); n.className = 'tfdmg ' + (cls || ''); n.textContent = t; n.style.left = (M.left - S0.left + M.width / 2) + 'px'; n.style.top = (M.top - S0.top + 10) + 'px'; box.appendChild(n);
    n.animate([{ transform: 'translate(-50%,0) scale(2.2)', opacity: 0 }, { transform: 'translate(-50%,-10px) scale(1)', opacity: 1, offset: .18 }, { transform: 'translate(-50%,-26px) scale(1)', opacity: 1, offset: .75 }, { transform: 'translate(-50%,-40px) scale(.9)', opacity: 0 }], { duration: 1000, easing: 'ease-out' }).onfinish = () => n.remove(); };
  const moveName = (c, t, sp) => { t = MVN || t; MVN = ''; const el = $d('#tfmove'); el.className = 'tfmove ' + c + (sp ? ' sp' : ''); el.innerHTML = `<span>${t}</span>`; el.getAnimations().forEach(a => a.cancel());
    el.animate([{ opacity: 0, transform: `translateX(${c === 'a' ? -60 : 60}px) skewX(-12deg)` }, { opacity: 1, transform: 'translateX(0) skewX(-12deg)', offset: .15 }, { opacity: 1, transform: 'translateX(0) skewX(-12deg)', offset: .8 }, { opacity: 0, transform: 'translateX(0) skewX(-12deg)' }], { duration: Math.max(700, ex * .9), fill: 'forwards' }); };
  // ---------- エフェクトの 道具 ----------
  const box = () => $d('#tffx');
  const P = c2 => { const B0 = rr(box()), M = rr(mon(c2)); return { x: M.left - B0.left + M.width / 2, y: M.top - B0.top + M.height * .5, w: M.width, h: M.height, bot: M.bottom - B0.top }; };
  const fxEl = (cls, st, html) => { const e2 = document.createElement('div'); e2.className = 'fx ' + cls; Object.entries(st || {}).forEach(([k2, v2]) => k2.startsWith('--') ? e2.style.setProperty(k2, v2) : (e2.style[k2] = v2)); if (html) e2.innerHTML = html; box().appendChild(e2); return e2; };
  const kill = (el, ms) => setTimeout(() => el.remove(), ms);
  const star = (c2, col, s) => { const p = P(c2), el = fxEl('fxstar', { left: p.x + 'px', top: p.y + 'px', color: col || '#FFF2A0' }, '<svg viewBox="-50 -50 100 100"><polygon points="0,-50 11,-14 48,-16 18,6 30,44 0,20 -30,44 -18,6 -48,-16 -11,-14" fill="currentColor" stroke="#fff" stroke-width="5"/></svg>');
    el.animate([{ transform: 'translate(-50%,-50%) scale(.2) rotate(0)', opacity: 1 }, { transform: `translate(-50%,-50%) scale(${s || 1.4}) rotate(25deg)`, opacity: 1, offset: .35 }, { transform: `translate(-50%,-50%) scale(${(s || 1.4) * 1.3}) rotate(40deg)`, opacity: 0 }], { duration: 380 }); kill(el, 400); };
  const streak = (c2, dir) => { const p = P(c2); for (let i = 0; i < 3; i++) { const el = fxEl('fxstreak', { left: p.x + 'px', top: (p.y - 30 + i * 30) + 'px' });
    el.animate([{ transform: `translate(-50%,-50%) rotate(${-20 * dir}deg) scaleX(0)`, opacity: 1 }, { transform: `translate(-50%,-50%) rotate(${-20 * dir}deg) scaleX(1)`, opacity: 1, offset: .4 }, { transform: `translate(-50%,-50%) rotate(${-20 * dir}deg) scaleX(1.2)`, opacity: 0 }], { duration: 260, delay: i * 40 }); kill(el, 400); } };
  const speed = (c2, ms) => { const el = fxEl('fxspeed ' + c2, {}); el.animate([{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 0 }], { duration: ms }); kill(el, ms); };
  const ghosts = (c2, dist, ms) => { for (let i = 1; i <= 3; i++) { const g = img(c2).cloneNode(true); g.className = 'tfimg ghost'; mon(c2).appendChild(g);
    g.animate([{ transform: 'translateX(0)', opacity: 0 }, { transform: `translateX(${-dist * i * .12}px)`, opacity: .5 - i * .12, offset: .3 }, { transform: `translateX(${-dist * i * .12}px)`, opacity: 0 }], { duration: ms }); kill(g, ms); } };
  const lunge = (c2, o2, dir, ms, then) => { const dist = (P(o2).x - P(c2).x) - dir * P(o2).w * .55;
    mon(c2).animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dist}px)`, offset: .4 }, { transform: `translateX(${dist}px)`, offset: .6 }, { transform: 'translateX(0)' }], { duration: ms, easing: 'cubic-bezier(.5,0,.3,1)' });
    ghosts(c2, dist, ms * .5); setTimeout(then, ms * .4); };
  // 技名を ドーンと 出す
  const slamName = (host, t, c2, ms, col) => { const el = document.createElement('div'); el.className = 'fxname ' + c2; el.style.setProperty('--c', col || '#FFD54A'); el.innerHTML = `<i></i><b><small>ひっさつわざ</small>${t}</b>`; host.appendChild(el);
    el.querySelector('i').animate([{ transform: 'skewY(-6deg) scaleX(0)' }, { transform: 'skewY(-6deg) scaleX(1)', offset: .12 }, { transform: 'skewY(-6deg) scaleX(1)', offset: .85 }, { transform: 'skewY(-6deg) scaleX(1)', opacity: 0 }], { duration: ms });
    el.querySelector('b').animate([{ transform: 'skewY(-6deg) scale(4)', opacity: 0, filter: 'blur(6px)' }, { transform: 'skewY(-6deg) scale(.92)', opacity: 1, filter: 'blur(0)', offset: .16 }, { transform: 'skewY(-6deg) scale(1)', offset: .22 }, { transform: 'skewY(-6deg) scale(1.03)', opacity: 1, offset: .85 }, { transform: 'skewY(-6deg) scale(1.2)', opacity: 0 }], { duration: ms, easing: 'ease-out' });
    setTimeout(() => { if (d.isConnected) { snd('boom', .7); shake(16, 300); flash('#fff', 200, .5); } }, ms * .16); kill(el, ms); };
  // ひっさつわざの アップ（くらく なって、モンスターが よって、技名 ドーン）
  const special = (c, x, w, ms, then) => {
    const sp = $d('#tfsp'); sp.className = 'tfsp on ' + c;
    sp.innerHTML = `<div class="tfsl"></div><div class="tfcm">${monSvg(x.key, x.st, { size: fin ? 320 : 260, wear: x.wear, style: c === 'a' ? 'transform:scaleX(-1)' : '' })}</div>`;
    snd('sp'); mon(c).classList.add('aura');
    sp.querySelector('.tfcm').animate([{ transform: `translateX(${c === 'a' ? -120 : 120}%) scale(.8)` }, { transform: 'translateX(0) scale(1)', offset: .2 }, { transform: 'translateX(0) scale(1.08)', offset: .9 }, { transform: 'translateX(0) scale(1.3)', opacity: 0 }], { duration: ms, easing: 'cubic-bezier(.2,.8,.3,1)' });
    setTimeout(() => { if (d.isConnected) slamName(sp, w.name, c, ms * .78, TCOL(x.key)); }, ms * .2);
    TK.tm = setTimeout(() => { if (!d.isConnected) return; sp.className = 'tfsp'; sp.innerHTML = ''; then(); }, ms);
  };
  // ---------- わざごとの エフェクト（done() で あたる） ----------
  const WFX = { tenten: 'rush', kake: 'horn', placchi: 'punch', moji: 'bolt', koron: 'spin', kame: 'shield', tile: 'stomp', enban: 'beam', toke: 'rings', hayate: 'rush', shark: 'bite', graphy: 'wave',
    zero: 'flash', ikori: 'slash', kakko: 'slash3', tsuru: 'shield', pai: 'breath', naga: 'fall', mugen: 'nova', hatena: 'mirage', kachi: 'flame', ginga: 'galaxy', chishi: 'book', soro: 'galaxy', orizu: 'slash3', meja: 'spin', hirei: 'flame', histo: 'rings', hani: 'beam', panda: 'slash', gori: 'stomp', kakupen: 'spin', bundog: 'slash3', wariwool: 'galaxy', hyakuryu: 'breath', hiramek: 'flash', seizard: 'nova', moya: 'mirage', okucho: 'galaxy', warigani: 'slash3', heikou: 'slash', shishago: 'rings', taisekirin: 'stomp', goudori: 'rush', baisuma: 'horn', yakusagi: 'spin', heikingyo: 'wave', hayasabu: 'rush', taishogun: 'slash', xphinx: 'beam', bunbun: 'bolt', kakudai: 'fall', hiyoko: 'flash', koroneko: 'spin', shimaena: 'rush', harimiri: 'slash3', mashuroku: 'stomp', rakkonma: 'fall', momonga: 'galaxy', arupaka: 'galaxy', komoya: 'mirage' };
  const TCOL = k => (TYPES[MON[k].type] || {}).col || '#FFD54A';
  const wazaFx = (key, c, o, dir, done) => {
    const kind = WFX[key] || 'rush', col = TCOL(key), a = P(c), b = P(o);
    const beam = (c1, thick, ms, rainbow) => {
      const sx = a.x + dir * a.w * .32, orb = fxEl('fxorb', { left: sx + 'px', top: a.y + 'px', background: `radial-gradient(circle,#fff 0 30%,${c1} 55%,transparent 70%)` });
      orb.animate([{ transform: 'translate(-50%,-50%) scale(0)' }, { transform: 'translate(-50%,-50%) scale(1.6)' }], { duration: 380, fill: 'forwards' }); snd('charge');
      setTimeout(() => {
        if (!d.isConnected) return; snd('beam');
        const x1 = Math.min(sx, b.x + dir * 40), w2 = Math.abs(b.x + dir * 40 - sx), bm = fxEl('fxbeam' + (rainbow ? ' rb' : ''), { left: x1 + 'px', top: (a.y - thick / 2) + 'px', width: w2 + 'px', height: thick + 'px', transformOrigin: dir > 0 ? 'left center' : 'right center', '--c': c1 });
        bm.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)', offset: .15 }, { transform: 'scaleX(1) scaleY(1.3)', offset: .3 }, { transform: 'scaleX(1) scaleY(.9)', offset: .45 }, { transform: 'scaleX(1) scaleY(1.25)', offset: .6 }, { transform: 'scaleX(1) scaleY(1)', offset: .8 }, { transform: 'scaleX(1) scaleY(0)' }], { duration: ms });
        shake(8, ms); orb.animate([{ transform: 'translate(-50%,-50%) scale(1.6)' }, { transform: 'translate(-50%,-50%) scale(0)' }], { duration: ms, fill: 'forwards' }); kill(orb, ms); kill(bm, ms);
        setTimeout(() => { burst(o, 18, c1, 1.4); star(o, '#fff', 1.8); }, ms * .15);
        setTimeout(done, ms * .35);
      }, 380);
    };
    if (kind === 'beam') return beam('#7FE3FF', 54, 800);
    if (kind === 'breath') return beam('#5BE39A', 70, 800);
    if (kind === 'nova') { beam('#fff', 96, 1000, 1); setTimeout(() => { const n = fxEl('fxnova', { left: b.x + 'px', top: b.y + 'px' }); n.animate([{ transform: 'translate(-50%,-50%) scale(0)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(5)', opacity: 0 }], { duration: 700 }); kill(n, 700); }, 900); return; }
    if (kind === 'bolt') { snd('charge'); [0, 160, 320].forEach((t, i) => setTimeout(() => { if (!d.isConnected) return; snd('zap'); flash('#FFF7A0', 120, .5);
      let pts = '', x = b.x + (i - 1) * 40, y = -60; while (y < b.y) { pts += `${x},${y} `; x += (Math.random() - .5) * 70; y += 40; } pts += `${b.x},${b.y}`;
      const el = fxEl('fxbolt', {}, `<svg width="100%" height="100%"><polyline points="${pts}" /></svg>`); el.animate([{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }, { opacity: 0 }], { duration: 260 }); kill(el, 260); star(o, '#FFF27A', 1.3); }, 300 + t));
      setTimeout(done, 520); return; }
    if (kind === 'rush' || kind === 'horn') { speed(c, 700); snd('woosh'); mon(c).classList.add('aura'); return lunge(c, o, dir, 700, () => { star(o, kind === 'horn' ? '#FFB060' : '#fff', 1.8); streak(o, dir); done(); }); }
    if (kind === 'punch') { snd('charge'); setTimeout(() => { if (!d.isConnected) return; snd('woosh'); const f = fxEl('fxfist', { left: a.x + 'px', top: a.y + 'px' }, `<span style="display:inline-block;transform:scaleX(${-dir})">👊</span>`);
      f.animate([{ transform: 'translate(-50%,-50%) scale(.4)' }, { transform: `translate(calc(-50% + ${b.x - a.x}px),-50%) scale(2.4)` }], { duration: 300, easing: 'cubic-bezier(.6,0,.9,.6)', fill: 'forwards' });
      setTimeout(() => { f.remove(); star(o, '#FFD54A', 2.2); done(); }, 300); }, 250); return; }
    if (kind === 'slash' || kind === 'slash3') { const n = kind === 'slash3' ? 3 : 1; speed(c, 500); lunge(c, o, dir, 600, () => {}); for (let i = 0; i < n; i++) setTimeout(() => { if (!d.isConnected) return; snd('slash');
      const s = fxEl('fxslash', { left: b.x + 'px', top: b.y + 'px' }), rot = [-35, 35, 0][i] * dir; s.animate([{ transform: `translate(-50%,-50%) rotate(${rot}deg) scale(.3)`, opacity: 1 }, { transform: `translate(-50%,-50%) rotate(${rot + 40 * dir}deg) scale(1.3)`, opacity: 1, offset: .5 }, { transform: `translate(-50%,-50%) rotate(${rot + 60 * dir}deg) scale(1.5)`, opacity: 0 }], { duration: 320 }); kill(s, 330); flash('#fff', 90, .35); }, 240 + i * 120);
      setTimeout(done, 260 + n * 120); return; }
    if (kind === 'spin') { snd('woosh'); img(c).animate([{ transform: 'rotate(0)' }, { transform: `rotate(${1080 * dir}deg)` }], { duration: 700 }); const t = fxEl('fxtornado', { left: a.x + 'px', top: a.y + 'px' });
      t.animate([{ transform: 'translate(-50%,-50%) scale(.6)', opacity: .9 }, { transform: `translate(calc(-50% + ${b.x - a.x}px),-50%) scale(1.2)`, opacity: .9, offset: .7 }, { transform: `translate(calc(-50% + ${b.x - a.x}px),-50%) scale(1.6)`, opacity: 0 }], { duration: 750 }); kill(t, 750);
      return lunge(c, o, dir, 700, () => { star(o, '#fff', 1.6); done(); }); }
    if (kind === 'shield') { snd('charge'); const h = fxEl('fxhex', { left: (a.x + dir * a.w * .5) + 'px', top: a.y + 'px', '--c': col });
      h.animate([{ transform: 'translate(-50%,-50%) scale(0)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .35 }, { transform: `translate(calc(-50% + ${b.x - a.x - dir * a.w * .5}px),-50%) scale(1.1)`, opacity: 1, offset: .8 }, { transform: `translate(calc(-50% + ${b.x - a.x - dir * a.w * .5}px),-50%) scale(1.6)`, opacity: 0 }], { duration: 800, easing: 'cubic-bezier(.5,0,.5,1)' }); kill(h, 800);
      setTimeout(() => { snd('crit'); star(o, '#BFE8FF', 2); done(); }, 640); return; }
    if (kind === 'stomp') { snd('woosh'); const t = fxEl('fxtile', { left: b.x + 'px', top: '0px' }); t.animate([{ transform: 'translate(-50%,-140%) rotate(-12deg)' }, { transform: `translate(-50%,${b.y - 60}px) rotate(0)` }], { duration: 420, easing: 'cubic-bezier(.7,0,1,.6)', fill: 'forwards' });
      setTimeout(() => { if (!d.isConnected) return; t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }); kill(t, 320); dust(o); dust(o); shake(20, 400); done(); }, 420); return; }
    if (kind === 'rings') { for (let i = 0; i < 5; i++) setTimeout(() => { if (!d.isConnected) return; snd('bell', .5); const r2 = fxEl('fxringw', { left: a.x + 'px', top: a.y + 'px', borderColor: col });
      r2.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${b.x - a.x}px),-50%) scale(1.6)`, opacity: 0 }], { duration: 600 }); kill(r2, 600);
      const nt = fxEl('fxnote', { left: a.x + 'px', top: (a.y - 40) + 'px' }, '♪'); nt.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${(b.x - a.x) * .7}px,-60px)`, opacity: 0 }], { duration: 650 }); kill(nt, 650); }, i * 110);
      setTimeout(() => { star(o, col, 1.6); done(); }, 600); return; }
    if (kind === 'wave') { snd('splash'); const W = box().clientWidth, wv = fxEl('fxwave', { left: (dir > 0 ? a.x : 0) + 'px', width: Math.abs(b.x - a.x) + 120 + 'px', top: (a.y - 60) + 'px' }, `<svg viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 60 Q25 0 50 60 T100 60 T150 60 T200 60 T250 60 T300 60 T350 60 T400 60" /></svg>`);
      wv.animate([{ clipPath: dir > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0)', offset: .5 }, { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: .8 }, { clipPath: 'inset(0 0 0 0)', opacity: 0 }], { duration: 800 }); kill(wv, 800);
      setTimeout(() => { burst(o, 16, '#7FD0FF', 1.3); done(); }, 420); return; }
    if (kind === 'fall' || kind === 'flame' || kind === 'galaxy') { const cc = kind === 'fall' ? ['#BFF0FF', '#3DA8F0'] : kind === 'flame' ? ['#FFF2A0', '#FF5A1F'] : ['#F0D8FF', '#7A4AE0'];
      snd(kind === 'flame' ? 'fire' : 'splash'); const pl = fxEl('fxpillar', { left: b.x + 'px', top: b.bot + 'px', '--c1': cc[0], '--c2': cc[1] });
      pl.animate([{ transform: 'translate(-50%,-100%) scaleY(0)' }, { transform: 'translate(-50%,-100%) scaleY(1)', offset: .25 }, { transform: 'translate(-50%,-100%) scaleY(1) scaleX(1.2)', offset: .7 }, { transform: 'translate(-50%,-100%) scaleY(1) scaleX(0)' }], { duration: 900 }); kill(pl, 900);
      if (kind === 'galaxy') for (let i = 0; i < 14; i++) { const s2 = fxEl('fxtwinkle', { left: (b.x + (Math.random() - .5) * 260) + 'px', top: '-20px' }, '✦'); s2.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: `translateY(${b.y + 20}px)`, opacity: 0 }], { duration: 500 + Math.random() * 300, delay: Math.random() * 300 }); kill(s2, 1100); }
      if (kind === 'flame') { const ring = fxEl('fxfirering', { left: b.x + 'px', top: b.y + 'px' }); ring.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(2.4)', opacity: 0 }], { duration: 700, delay: 250 }); kill(ring, 950); }
      shake(12, 700); setTimeout(done, 260); return; }
    if (kind === 'flash') { snd('charge'); const s2 = fxEl('fxsun', { left: a.x + 'px', top: a.y + 'px' }); s2.animate([{ transform: 'translate(-50%,-50%) scale(0) rotate(0)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1) rotate(90deg)', opacity: 1, offset: .5 }, { transform: 'translate(-50%,-50%) scale(8) rotate(180deg)', opacity: 0 }], { duration: 800 }); kill(s2, 800);
      setTimeout(() => { flash('#fff', 500, .95); snd('boom'); star(o, '#FFF6C0', 2); done(); }, 420); return; }
    if (kind === 'mirage') { snd('magic'); const cl = []; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx2, sy2], i) => { const g = fxEl('fxclone', { left: (b.x + sx2 * 150) + 'px', top: (b.y + sy2 * 70) + 'px' }, monSvg(MON[key] ? key : 'hatena', 2, { size: 120 }));
      g.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: .75, offset: .4 }, { transform: `translate(calc(-50% + ${-sx2 * 150}px),calc(-50% + ${-sy2 * 70}px)) scale(.6)`, opacity: .9 }], { duration: 700, delay: i * 60, fill: 'forwards' }); kill(g, 900); });
      setTimeout(() => { star(o, '#E0B0FF', 2); done(); }, 760); return; }
    if (kind === 'bite') { snd('woosh'); const top = fxEl('fxjaw t', { left: b.x + 'px', top: (b.y - 40) + 'px' }), bot = fxEl('fxjaw b', { left: b.x + 'px', top: (b.y + 40) + 'px' });
      top.animate([{ transform: 'translate(-50%,-180%)', opacity: 0 }, { transform: 'translate(-50%,-100%)', opacity: 1, offset: .5 }, { transform: 'translate(-50%,-40%)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.7,0,1,.6)', fill: 'forwards' });
      bot.animate([{ transform: 'translate(-50%,80%)', opacity: 0 }, { transform: 'translate(-50%,0)', opacity: 1, offset: .5 }, { transform: 'translate(-50%,-60%)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.7,0,1,.6)', fill: 'forwards' });
      setTimeout(() => { snd('chomp'); kill(top, 200); kill(bot, 200); star(o, '#fff', 1.8); done(); }, 420); return; }
    if (kind === 'book') { snd('magic'); const mc = fxEl('fxcircle', { left: b.x + 'px', top: (b.bot - 10) + 'px' }); mc.animate([{ transform: 'translate(-50%,-50%) rotateX(70deg) scale(0) rotate(0)' }, { transform: 'translate(-50%,-50%) rotateX(70deg) scale(1) rotate(180deg)', offset: .4 }, { transform: 'translate(-50%,-50%) rotateX(70deg) scale(1.1) rotate(360deg)', opacity: 1, offset: .85 }, { transform: 'translate(-50%,-50%) rotateX(70deg) scale(1.3) rotate(400deg)', opacity: 0 }], { duration: 1000 }); kill(mc, 1000);
      for (let i = 0; i < 12; i++) { const pg = fxEl('fxpage', { left: b.x + 'px', top: b.y + 'px' }), an = i / 12 * Math.PI * 2; pg.animate([{ transform: `translate(${Math.cos(an) * 160}px,${Math.sin(an) * 90}px) rotate(${i * 40}deg)`, opacity: 0 }, { transform: `translate(${Math.cos(an + 2) * 90}px,${Math.sin(an + 2) * 50}px) rotate(${i * 40 + 200}deg)`, opacity: 1, offset: .5 }, { transform: 'translate(0,0) rotate(720deg) scale(.3)', opacity: 0 }], { duration: 800, delay: i * 20 }); kill(pg, 1100); }
      setTimeout(() => { if (!d.isConnected) return; const pl = fxEl('fxpillar', { left: b.x + 'px', top: b.bot + 'px', '--c1': '#FFFBE0', '--c2': '#FFD54A' }); pl.animate([{ transform: 'translate(-50%,-100%) scaleY(0)' }, { transform: 'translate(-50%,-100%) scaleY(1)', offset: .3 }, { transform: 'translate(-50%,-100%) scaleX(0)' }], { duration: 500 }); kill(pl, 500); snd('boom'); done(); }, 760); return; }
    lunge(c, o, dir, 600, done);
  };
  // ---------- ふだんの こうげき（モンスターごとに ちがう） ----------
  const SHOT = { beam: ['こうせん', '#7FE3FF', ''], breath: ['いぶき', '#5BE39A', ''], nova: ['ひかりだん', '#FFFFFF', '✦'], bolt: ['でんげき', '#FFE94A', '⚡'], rings: ['おとのわ', '#FFD54A', '♪'], wave: ['みずでっぽう', '#6EC8FF', ''],
    fall: ['みずしぶき', '#6EC8FF', ''], flame: ['ひのこ', '#FF7A2A', '🔥'], galaxy: ['ほしくず', '#C9A0FF', '✦'], flash: ['ひかりの たま', '#FFF6A0', ''], book: ['まほうだん', '#FFE27A', '📖'] };
  const MELEE = { rush: 'たいあたり', horn: 'つので つく', punch: 'れんぞく パンチ', bite: 'かみつく', slash: 'きりさく', slash3: 'はさみ うち', spin: 'かいてん アタック', shield: 'シールド バッシュ', stomp: 'ふみつけ', mirage: 'しゅんかん いどう' };
  const normalFx = (key, c, o, dir, T, done) => {
    const kind = WFX[key] || 'rush', a = P(c), b = P(o);
    if (SHOT[kind]) { const [nm, col, gl] = SHOT[kind]; moveName(c, nm); mon(c).classList.add('aura'); snd('charge', .4);
      img(c).animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-12 * dir}px)`, offset: .5 }, { transform: 'translateX(0)' }], { duration: T(300) });
      setTimeout(() => { if (!d.isConnected) return; snd(kind === 'bolt' ? 'zap' : kind === 'rings' ? 'bell' : kind === 'flame' ? 'fire' : 'shot', .6);
        const n = kind === 'rings' || kind === 'galaxy' ? 3 : 1;
        for (let i = 0; i < n; i++) { const s2 = fxEl('fxshot ' + kind, { left: (a.x + dir * a.w * .3) + 'px', top: (a.y + (i - (n - 1) / 2) * 26) + 'px', '--c': col }, gl ? `<span>${gl}</span>` : '');
          s2.animate([{ transform: 'translate(-50%,-50%) scale(.4)' }, { transform: 'translate(-50%,-50%) scale(1)', offset: .15 }, { transform: `translate(calc(-50% + ${b.x - a.x - dir * a.w * .3}px),calc(-50% + ${(b.y - a.y) - (i - (n - 1) / 2) * 26}px)) scale(1.2)` }], { duration: T(380), delay: i * 70, easing: 'cubic-bezier(.4,0,.9,.6)' }); kill(s2, T(380) + i * 70); }
        setTimeout(done, T(380) + (n - 1) * 70); }, T(260));
      return; }
    moveName(c, MELEE[kind] || 'たいあたり'); mon(c).classList.add('aura'); snd('charge', .4);
    if (kind === 'stomp') { setTimeout(() => { if (!d.isConnected) return; snd('woosh'); const dist = b.x - a.x - dir * b.w * .2;
      mon(c).animate([{ transform: 'translate(0,0)' }, { transform: `translate(${dist * .5}px,-180px)`, offset: .35 }, { transform: `translate(${dist}px,-30px)`, offset: .55 }, { transform: `translate(${dist}px,-30px)`, offset: .65 }, { transform: 'translate(0,0)' }], { duration: T(800), easing: 'ease-in-out' });
      setTimeout(() => { dust(o); done(); }, T(440)); }, T(200)); return; }
    if (kind === 'mirage') { setTimeout(() => { if (!d.isConnected) return; snd('magic', .5); const dist = b.x - a.x - dir * b.w * .6;
      mon(c).animate([{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(0)', opacity: 0, offset: .2 }, { transform: `translateX(${dist}px)`, opacity: 0, offset: .25 }, { transform: `translateX(${dist}px)`, opacity: 1, offset: .4 }, { transform: `translateX(${dist}px)`, opacity: 1, offset: .65 }, { transform: 'translateX(0)', opacity: 1 }], { duration: T(900) });
      setTimeout(done, T(380)); }, T(160)); return; }
    setTimeout(() => { if (!d.isConnected) return; snd('woosh', .8); speed(c, T(500));
      if (kind === 'spin') img(c).animate([{ transform: 'rotate(0)' }, { transform: `rotate(${720 * dir}deg)` }], { duration: T(560) });
      if (kind === 'shield') { const h = fxEl('fxhex sm', { left: (a.x + dir * a.w * .45) + 'px', top: a.y + 'px', '--c': TCOL(key) }); h.animate([{ transform: 'translate(-50%,-50%) scale(0)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .3 }, { transform: `translate(calc(-50% + ${b.x - a.x - dir * a.w}px),-50%) scale(1)`, opacity: 0 }], { duration: T(560) }); kill(h, T(560)); }
      lunge(c, o, dir, T(560), () => {
        if (kind === 'punch') [0, 90, 180].forEach(t => setTimeout(() => { if (!d.isConnected) return; const f = fxEl('fxfist sm', { left: (b.x + (Math.random() - .5) * 50) + 'px', top: (b.y + (Math.random() - .5) * 50) + 'px' }, '👊'); f.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.2)', opacity: 0 }], { duration: 220 }); kill(f, 230); snd('hit', .5); }, t));
        if (kind === 'bite') { const j = fxEl('fxjaw sm t', { left: b.x + 'px', top: b.y + 'px' }), j2 = fxEl('fxjaw sm b', { left: b.x + 'px', top: b.y + 'px' }); j.animate([{ transform: 'translate(-50%,-140%)' }, { transform: 'translate(-50%,-60%)' }], { duration: 160, fill: 'forwards' }); j2.animate([{ transform: 'translate(-50%,40%)' }, { transform: 'translate(-50%,-40%)' }], { duration: 160, fill: 'forwards' }); kill(j, 260); kill(j2, 260); snd('chomp', .6); }
        if (kind === 'slash' || kind === 'slash3') { const sl = fxEl('fxslash', { left: b.x + 'px', top: b.y + 'px' }); sl.animate([{ transform: `translate(-50%,-50%) rotate(${-30 * dir}deg) scale(.4)`, opacity: 1 }, { transform: `translate(-50%,-50%) rotate(${20 * dir}deg) scale(1.1)`, opacity: 0 }], { duration: 260 }); kill(sl, 270); snd('slash', .6); }
        done(); });
    }, T(220));
  };
  const exchange = (e0, then0) => {
    if (!d.isConnected || dead) return;
    if (!then0 && k >= pick.length) return end();
    const after = then0 || (() => exchange()), e = then0 ? e0 : pick[k++], last = then0 ? Math.min(e.ha[0], e.hb[0]) <= 0 : k >= pick.length, c = e.anim === 'o' ? 'a' : 'b', o = c === 'a' ? 'b' : 'a', dir = c === 'a' ? 1 : -1, x = c === 'a' ? A : B;
    const nA = Math.max(0, e.ha[0]), nB = Math.max(0, e.hb[0]), dmg = c === 'a' ? hpB - nB : hpA - nA, miss = (e.fx.en || e.fx.me) === 'MISS', crit = /きゅうしょ/.test(e.msg), slow = last && (fin || big) ? 2 : last ? 1.4 : 1;
    const T = ms => ms * (ex / 1000) * slow, ko = last && (nA <= 0 || nB <= 0);
    // あたった あとの うごき（ヒットストップ → なげとばし → たたきつけ）
    const hit = () => {
      if (!d.isConnected) return; mon(c).classList.remove('aura');
      if (miss) { snd('dodge'); const g = img(o).cloneNode(true); g.className = 'tfimg ghost'; mon(o).appendChild(g); g.animate([{ opacity: .6 }, { opacity: 0, transform: `translateX(${dir * 30}px)` }], { duration: 400 }).onfinish = () => g.remove();
        mon(o).animate([{ transform: 'translate(0,0)' }, { transform: `translate(${dir * 80}px,-50px)`, offset: .4 }, { transform: 'translate(0,0)' }], { duration: T(520), easing: 'ease-out' }); num(o, e.txt || 'MISS', 'miss'); TK.tm = setTimeout(after, T(560)); return; }
      snd(crit || e.wz ? 'crit' : 'hit'); flash(crit ? '#FF5040' : '#fff', e.wz ? 260 : 140, crit ? .5 : .3); burst(o, e.wz ? 26 : 12, crit ? '#FF6B4A' : e.wz ? TCOL(x.key) : '#FFF2B0', e.wz ? 1.6 : 1); if (!e.wz) { star(o, crit ? '#FF8A6A' : '#FFF2A0', crit ? 1.8 : 1.3); streak(o, dir); } shake(e.wz ? 14 : 7, 240);
      // ヒットストップ（ほんの すこし とまる）
      const stop = ko ? 180 : e.wz || crit ? 110 : 60; if (ko) { if (c === 'a') { hpB = nB; setHp('b', nB, B.max); } else { hpA = nA; setHp('a', nA, A.max); } num(o, dmg > 0 ? dmg : '', 'crit'); } if (ko) { flash('#fff', 260, .9); d.getAnimations({ subtree: true }).forEach(a2 => { if (a2.effect && a2.effect.target && a2.effect.target.closest && a2.effect.target.closest('.tfm')) a2.pause(); }); setTimeout(() => d.getAnimations({ subtree: true }).forEach(a2 => a2.playState === 'paused' && a2.play()), 170); }
      setTimeout(() => {
        if (!d.isConnected) return;
        const up = e.wz ? 220 : 120, rot = (e.wz ? 720 : 360) * dir;
        if (ko) mon(o).classList.add('down');
        mon(o).animate(ko ? [{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${dir * 26}px,-70px) rotate(${110 * dir}deg)`, offset: .22 }, { transform: `translate(${dir * 60}px,34px) rotate(${180 * dir}deg)`, offset: .5 }, { transform: `translate(${dir * 64}px,14px) rotate(${180 * dir}deg)`, offset: .66 }, { transform: `translate(${dir * 66}px,34px) rotate(${180 * dir}deg)`, offset: .8 }, { transform: `translate(${dir * 66}px,34px) rotate(${180 * dir}deg)` }]
          : [{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${dir * 40}px,${-up}px) rotate(${rot / 2}deg)`, offset: .45 }, { transform: `translate(${dir * 50}px,0) rotate(${rot}deg)`, offset: .8 }, { transform: 'translate(0,0) rotate(' + rot + 'deg)' }],
          { duration: T(ko ? 900 : 620), easing: ko ? 'ease-out' : 'cubic-bezier(.3,.6,.4,1)', fill: ko ? 'forwards' : 'none' });
        setTimeout(() => { if (!d.isConnected) return; snd(ko ? 'ko' : 'slam', ko ? 1 : .8); dust(o); if (ko) { dust(o); flash('#fff', 700, .85); } shake(ko ? 20 : 10, ko ? 520 : 260);
          if (!ko) num(o, dmg > 0 ? dmg : '', crit ? 'crit' : e.wz ? 'sp' : ''); if (c === 'a') { hpB = nB; setHp('b', nB, B.max); } else { hpA = nA; setHp('a', nA, A.max); } }, T(ko ? 420 : 360));
        if (ko) { if (then0) { TK.tm = setTimeout(after, T(950) + 350); return; } dead = true; TK.tm = setTimeout(end, T(950) + 600); return; }
        TK.tm = setTimeout(after, T(620) + 60);
      }, stop);
    };
    if (!e.wz) {   // ふつうの こうげき：ためて → とっしん
      normalFx(x.key, c, o, dir, T, hit);
      return;
    }
    // ひっさつわざ：アップ ＋ 技名 ドーン → わざの エフェクト
    const goFx = () => wazaFx(x.key, c, o, dir, hit);
    if (lvN <= 3) special(c, x, e.wz, spMs, goFx);
    else { mon(c).classList.add('aura'); slamName(d, e.wz.name, c, 760, TCOL(x.key)); TK.tm = setTimeout(goFx, 700); }
  };
  const end = () => {
    if (!d.isConnected) return; const w = r.win === 'A' ? m.a : m.b, en = $d('#tfend');
    en.innerHTML = `<div class="tfwinb"><span>WINNER</span><b>${pName(w)}</b></div>`; snd('fan', .9);
    en.firstChild.animate([{ transform: 'scaleX(0)', opacity: 0 }, { transform: 'scaleX(1)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
    TK.tm = setTimeout(() => { if (!opt.keep) d.remove(); cb(r); }, fin ? 1900 : lvN <= 2 ? 1300 : 1000);
  };
  setHp('a', LV ? A.hp : A.max, A.max); setHp('b', LV ? B.hp : B.max, B.max);
  mon('a').animate([{ transform: 'translateX(-60vw)' }, { transform: 'translateX(0)' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)' }); mon('b').animate([{ transform: 'translateX(60vw)' }, { transform: 'translateX(0)' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)' });
  snd('woosh', .6);
  if (LV) {
    const nmH = (c, x) => { const h = $d('.tfh.' + c); h.querySelector('.tfn').innerHTML = x.nm; h.querySelector('.tfmn').innerHTML = `<span class="tflv">Lv<b>${x.lv}</b></span>${typeTag(MON[x.key].type)}`; };
    nmH('a', A); nmH('b', B);
    LV.ready({ el: d, hit: (e, then) => { MVN = e.mv || ''; exchange(e, then); }, snd, shake, flash, burst, num, star, moves: key => { const w = WFX[key] || 'rush'; return (SHOT[w] && SHOT[w][0]) || MELEE[w] || 'たいあたり'; }, aura: (c, on) => mon(c).classList.toggle('aura', on),
      swap: (c, x) => { if (c === 'a') { A = x; hpA = x.hp; } else { B = x; hpB = x.hp; } const m2 = mon(c); m2.getAnimations({ subtree: true }).forEach(a2 => a2.cancel()); m2.className = 'tfm ' + c; img(c).innerHTML = monSvg(x.key, x.st, { size: sz, wear: x.wear, style: c === 'a' ? 'transform:scaleX(-1)' : '' }); nmH(c, x); setHp(c, x.hp, x.max); snd('woosh', .6); m2.animate([{ transform: `translateX(${c === 'a' ? -300 : 300}px)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)' }); } });
    return;
  }
  d.onclick = () => { if (!dead) { dead = true; clearTimeout(TK.tm); setHp('a', Math.max(0, r.A[0].hp), A.max); setHp('b', Math.max(0, r.B[0].hp), B.max); end(); } };
  TK.tm = setTimeout(exchange, 650);
}

// ---------- しあいの ながれ（表 → (VS) → たたかい → (はっぴょう) → 表） ----------
taikaiWatch = function (auto) {
  if (auto != null) TK.auto = auto;
  const R = TK.rounds[TK.ri]; if (!R) return; const m = R.find(x => !x.w); if (!m) return;
  const lvN = tkLvN(R), L = TK_LV[lvN], ix = R.indexOf(m) + 1, label = `${tkRoundName(R, TK.ri)}${R.length > 1 ? ` だい${ix}しあい` : ''}`;
  const stop = `<button class="btn wh" onclick="TK.auto=false;clearTimeout(TK.tm);tkStage(TK.rounds[TK.ri].find(x=>!x.w),null,'カズモン 大会',tkBtns())">じどうを とめる</button>`;
  tkStage(m, null, 'カズモン 大会', TK.auto ? stop : '');
  const after = r => {
    m.w = r.win === 'A' ? m.a : m.b; m.log = r.log;
    const next = () => { taikaiAdv();
      if (TK.champ) { tkStage(null, m.w, 'カズモン 大会'); TK.tm = setTimeout(tkChamp, 1600); return; }
      const nR = TK.rounds[TK.ri]; tkStage(nR.find(x => !x.w), m.w, 'カズモン 大会', TK.auto ? stop : tkBtns());
      if (TK.auto) TK.tm = setTimeout(() => { if (TK && TK.auto && $('.tkst')) taikaiWatch(); }, lvN <= 1 ? 1500 : 700); };
    L.win && !(lvN === 0) ? tkWin(m.w, label, next, L.win) : next();
  };
  const fight = () => tkFight(m, label, lvN, after);
  TK.tm = setTimeout(() => L.vs ? tkVs(m, label, fight, L.vs) : fight(), TK.auto ? L.stage : 500);
};

// ===== 人数が 多い とき：4画面・2画面で 同時に たたかう（1しあいは みじかく しない） =====
const tkSplitN = R => tkCount() >= 10 ? (R.length >= 8 ? 4 : R.length === 4 ? 2 : 1) : (R.length >= 4 ? 2 : 1);
{
  const _single = taikaiWatch;
  taikaiWatch = function (auto) {
    if (auto != null) TK.auto = auto;
    const R = TK.rounds[TK.ri]; if (!R) return; const todo = R.filter(x => !x.w); if (!todo.length) return;
    const n = tkSplitN(R), ms = todo.slice(0, n); if (ms.length < 2) return _single();
    const lvN = tkLvN(R), L = TK_LV[lvN], rn = tkRoundName(R, TK.ri);
    const stop = `<button class="btn wh" onclick="TK.auto=false;clearTimeout(TK.tm);tkStage(TK.rounds[TK.ri].filter(x=>!x.w).slice(0,${n}),null,'カズモン 大会',tkBtns())">じどうを とめる</button>`;
    tkStage(ms, null, 'カズモン 大会', TK.auto ? stop : '');
    TK.tm = setTimeout(() => {
      const g = document.createElement('div'); g.className = 'tkgrid n' + (n === 4 ? 4 : 2); document.body.appendChild(g); tkSnd('vs', .6);
      let left = ms.length; const res = [];
      ms.forEach((m, i) => {
        const cell = document.createElement('div'); cell.className = 'tkcell'; const sc = document.createElement('div'); sc.className = 'tkscale'; cell.appendChild(sc); g.appendChild(cell);
        tkFight(m, `${rn} だい${R.indexOf(m) + 1}しあい`, lvN, r => { res[i] = r; if (--left === 0) setTimeout(() => {
          g.remove(); ms.forEach((mm, j) => { mm.w = res[j].win === 'A' ? mm.a : mm.b; mm.log = res[j].log; });
          taikaiAdv(); const nR = TK.rounds[TK.ri], nx = nR.filter(x => !x.w).slice(0, tkSplitN(nR));
          TK.freshList = ms.map(mm => mm.w); tkStage(nx.length > 1 ? nx : nx[0], null, 'カズモン 大会', TK.auto ? stop : tkBtns()); TK.freshList = null;
          if (TK.auto) TK.tm = setTimeout(() => { if (TK && TK.auto && $('.tkst')) taikaiWatch(); }, 1300);
        }, 900); }, { host: sc, sc: n === 4 ? .5 : .5, mute: i > 0, keep: true });
      });
    }, TK.auto ? L.stage : 500);
  };
}
