// ===== カズモン：とくせい・せいかく・タイプ相性の 見せ方 =====
// とくせい：リーダーで たたかう とき（単元・くさむら・ジム・さいごの しれん）に はたらく
Object.assign(ICON, {
  t_gem: `<path d="M14 22 l8-12 h20 l8 12 -18 30z" fill="#4DD0FF" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M14 22 h36 M24 10 l8 42 8-42" fill="none" stroke="${OL}" stroke-width="2"/><path d="M20 20 l4-6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  t_horn: `<path d="M12 56 q4-30 34-48 q-6 22 4 40 z" fill="#FFB000" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M22 44 q8-16 20-26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,
  t_fist: `<rect x="12" y="20" width="36" height="30" rx="10" fill="#FF8A5B" stroke="${OL}" stroke-width="3"/><path d="M22 20 v12 M32 20 v12 M42 22 v10" stroke="${OL}" stroke-width="3"/><path d="M48 30 h6 M50 22 l6-4 M50 40 l6 4" stroke="#F0643C" stroke-width="4" stroke-linecap="round"/>`,
  t_bulb: `<path d="M32 6 q18 0 18 18 q0 10-8 16 v8 h-20 v-8 q-8-6-8-16 q0-18 18-18z" fill="#FFE45C" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="48" width="20" height="10" rx="3" fill="#B8C2E0" stroke="${OL}" stroke-width="3"/><path d="M26 22 q6-8 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  t_heart: `<path d="M32 56 C4 36 8 8 32 20 C56 8 60 36 32 56z" fill="#FF5FA2" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M18 24 q4-6 10-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  t_shell: `<path d="M8 44 q0-32 24-32 q24 0 24 32z" fill="#7BD88F" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M20 44 l4-16 h16 l4 16 M24 28 l-8-10 M40 28 l8-10 M32 28 v-16" fill="none" stroke="${OL}" stroke-width="2.5"/><rect x="6" y="44" width="52" height="8" rx="4" fill="#3DB45C" stroke="${OL}" stroke-width="3"/>`,
  t_wall: `<rect x="8" y="10" width="48" height="44" rx="4" fill="#FFB08A" stroke="${OL}" stroke-width="3"/><path d="M8 25 h48 M8 39 h48 M24 10 v15 M40 10 v15 M16 25 v14 M32 25 v14 M48 25 v14 M24 39 v15 M40 39 v15" stroke="${OL}" stroke-width="2.5"/>`,
  t_spin: `<circle cx="32" cy="32" r="22" fill="#9FD8FF" stroke="${OL}" stroke-width="3"/><path d="M32 16 a16 16 0 1 1 -14 8" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M12 18 l6 7 7-5" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  t_clock: `<circle cx="32" cy="34" r="24" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="32" cy="34" r="18" fill="#FFF1C9"/><path d="M32 34 v-12 M32 34 l9 6" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M24 6 h16" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`,
  t_bolt: `<path d="M36 4 l-22 32 h14 l-6 24 26-34 h-14 z" fill="#FFE45C" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`,
  t_wave: `<path d="M4 40 q10-14 20 0 t20 0 t20 0 v18 h-60z" fill="#4D9BFF" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M32 8 l4 9 10 1 -8 7 3 10 -9-5 -9 5 3-10 -8-7 10-1z" fill="#FFD84D" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`,
  t_eye: `<path d="M4 32 q28-28 56 0 q-28 28-56 0z" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="32" r="11" fill="#9161D6" stroke="${OL}" stroke-width="3"/><circle cx="32" cy="32" r="4" fill="${OL}"/><circle cx="36" cy="28" r="2.5" fill="#fff"/>`,
});
const TOKU = {
  tenten: { ic: 't_gem', name: 'あつめじょうず', d: 'かけらを もらえた とき、もう 1こ ふえる' },
  kake: { ic: 't_horn', name: 'するどい つの', d: 'ひっさつわざの ダメージが +1' },
  placchi: { ic: 't_fist', name: 'さきどり', d: 'さいしょの 正解は 2ダメージ' },
  moji: { ic: 't_bulb', name: 'ひらめき', d: 'はじめから ひっさつゲージが 1つ たまっている' },
  koron: { ic: 't_heart', name: 'がんばりや', d: 'HPが 0に なっても 1回だけ ふんばる' },
  kame: { ic: 't_shell', name: 'かたい こうら', d: 'さいしょの はんげきを ふせぐ' },
  tile: { ic: 't_wall', name: 'しきつめ', d: 'バリアで 2回 ふせげる（わざが バリアの とき）' },
  enban: { ic: 't_spin', name: 'かいてん', d: 'まちがえても コンボが 0に ならない（1へる だけ）' },
  toke: { ic: 't_clock', name: 'とけいの ちから', d: 'ちょうせんの じかんが +1分' },
  hayate: { ic: 't_bolt', name: 'しっぷう', d: 'あいての HPが のこり 2いかの とき、1回だけ 2ダメージ' },
  shark: { ic: 't_wave', name: 'うみの めぐみ', d: 'かつと けいけんちが 1.3ばい' },
  graphy: { ic: 't_eye', name: 'よみとり', d: 'ひっかけわざを まちがえても はんげきを うけない' },
};
const tokuOf = k => TOKU[k] || null;
const tokuChip = (k, big) => { const t = TOKU[k]; return t ? `<div class="toku${big ? ' big' : ''}">${art(t.ic, big ? 40 : 26)}<span><b>${t.name}</b>${big ? `<small>${t.d}</small>` : ''}</span></div>` : ''; };

// せいかく：セリフと 動き
const PERS = { tenten: 'genki', placchi: 'genki', shark: 'genki', kake: 'cool', enban: 'cool', hayate: 'cool', koron: 'nonbiri', kame: 'nonbiri', graphy: 'nonbiri', moji: 'tereya', tile: 'tereya', toke: 'tereya',
  zero: 'genki', ikori: 'cool', kakko: 'tereya', tsuru: 'nonbiri', pai: 'cool', naga: 'genki', mugen: 'cool', hatena: 'cool' };
const PTXT = {
  genki: { name: 'げんき', home: ['はやく ぼうけんに いこうよ！', 'きょうも ぜんりょくで いくぞ！', 'つぎの ボス、たのしみだね！', 'もっと 問題 とこう！'],
    ok: ['よっしゃー！', 'その ちょうし！', 'いけいけー！'], miss: ['ドンマイ！ つぎ いこう！', 'まだまだ これから！'], win: 'やったー！ さいこう！' },
  cool: { name: 'クール', home: ['…じゅんびは できている。', 'しずかに しゅうちゅう だ。', 'つぎの あいては だれだ？', '…ふっ。まけないさ。'],
    ok: ['…わるくない。', 'けいさん どおり だ。', 'ふっ。'], miss: ['…おちつけ。', 'つぎで とりかえす。'], win: '…とうぜんの けっか だ。' },
  nonbiri: { name: 'のんびり', home: ['ふわぁ… いい てんき だねぇ。', 'ゆっくり いこうよ〜', 'おやつ たべたら がんばる〜', 'あわてない あわてない〜'],
    ok: ['いいね〜', 'できた〜', 'のんびり せいかい〜'], miss: ['あれれ〜？', 'ゆっくり 見なおそ〜'], win: 'かったね〜 ひと やすみ しよ〜' },
  tereya: { name: 'てれや', home: ['あ、あの… いっしょに がんばろ…', 'み、見ないで… はずかしい…', 'き、きょうも よろしくね…', 'そっと おうえん してるよ…'],
    ok: ['や、やった…！', 'え、えへへ…', 'で、できた…！'], miss: ['ご、ごめん…', 'つ、つぎは がんばる…'], win: 'か、かてた… うれしい…！' },
};
const persOf = k => PTXT[PERS[k] || 'genki'];
const persCls = k => 'p-' + (PERS[k] || 'genki');
const pick = a => a[Math.floor(Math.random() * a.length)];

// タイプ相性
const typeBadge = (t, s = 34) => `<span class="tbad" style="--tc:${TYPES[t].col};height:${s}px;min-width:${s}px;padding:0 ${Math.round(s * .22)}px;border-radius:${s}px;font-size:${Math.max(10, Math.round(s * .42))}px">${TYPES[t].name}</span>`;
const strongVs = t => Object.keys(STRONG).find(x => STRONG[x] === t);   // t に つよい タイプ
function typeChart(hl) {   // 4つの タイプの つよい じゅんばん（ぐるっと 1しゅう）
  const P = { A: [60, 18], B: [102, 60], C: [60, 102], D: [18, 60] };
  const ar = (a, b) => { const [x1, y1] = P[a], [x2, y2] = P[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const sx = x1 + ux * 18, sy = y1 + uy * 18, ex = x2 - ux * 21, ey = y2 - uy * 21, on = hl && (a === hl || b === hl);
    return `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${on ? '#F0643C' : '#8A93AB'}" stroke-width="${on ? 5 : 3.5}" marker-end="url(#ah${on ? 'r' : ''})"/>`; };
  return `<svg class="tchart" viewBox="0 0 120 120"><defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#8A93AB"/></marker><marker id="ahr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#F0643C"/></marker></defs>
    ${['A', 'B', 'C', 'D'].map(a => ar(a, STRONG[a])).join('')}
    ${['A', 'B', 'C', 'D'].map(t => `<circle cx="${P[t][0]}" cy="${P[t][1]}" r="16" fill="${TYPES[t].col}" stroke="${hl === t ? '#FFD84D' : '#fff'}" stroke-width="${hl === t ? 4 : 3}"/><text x="${P[t][0]}" y="${P[t][1] + 4}" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">${TYPES[t].name}</text>`).join('')}</svg>`;
}
const typeChartCard = hl => `<div class="tcard">${typeChart(hl)}<div><b>タイプの あいしょう</b><small>やじるしの さきの タイプに つよい。<br>つよい タイプで いどむと<br><b style="color:#F0643C">ライフ +2・こうかは ばつぐん！</b></small></div></div>`;
