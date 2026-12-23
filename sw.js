// カズモン：オフラインでも うごく ように ファイルを ためておく
const V = 'kazumon-v46';
const FILES = ['./', 'index.html', 'app.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  ...['qbank', 'qhard', 'qmore', 'qchal', 'qgraph', 'qnyushi', 'mon_base', 'chara', 'evo', 'mon_cool1', 'mon_cool2', 'mon_cute1', 'mon_cute2', 'mon_new', 'mon_legend', 'mon_manabi', 'mon_manabi2', 'mon_manabi3', 'mon_story', 'mon_story2', 'mon_fuwa', 'data', 'art', 'char', 'core', 'trainer', 'costume', 'battle', 'screens', 'hint', 'vs', 'auto', 'dojo', 'learn', 'nigate', 'extras', 'hidden', 'care', 'care2', 'grow', 'rival', 'r2', 'legend', 'taikai2', 'collect', 'taikai3', 'board', 'plus', 'manabi_q1', 'manabi_q2', 'manabi_q3', 'manabi_q4', 'speak', 'manabi', 'qrgen', 'jsqr', 'versus', 'story_q5', 'story_q6', 'story_q4', 'story_w', 'story_b', 'story', 'town_talk', 'town_tale', 'town_koma', 'town', 'town_esc', 'town_design', 'kind'].map(n => `${n}.js`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
