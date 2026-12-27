// Dibuat oleh rakit.js. Menyimpan seluruh permainan supaya jalan tanpa internet.
const VERSI = 'naik-pangkat-26006e8b37', HURUF = 'naik-pangkat-huruf', BERKAS = ["./","soal.js","verbal.js","figural.js","manifest.webmanifest","ikon-180.png","ikon-192.png","ikon-512.png"];
const CSS = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
// Huruf ikut disimpan kalau bisa; kalau gagal, permainan memakai huruf bawaan ponsel.
const simpanHuruf = async () => { const c = await caches.open(HURUF), r = await fetch(CSS); if (!r.ok) return; await c.put(CSS, r.clone()); await Promise.all([...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => c.add(m[1]))); };
self.addEventListener('install', e => e.waitUntil((async () => { const c = await caches.open(VERSI); await c.addAll(BERKAS.map(u => new Request(u, { cache: 'reload' }))); await simpanHuruf().catch(() => {}); await self.skipWaiting(); })()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('naik-pangkat-') && k !== VERSI && k !== HURUF) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), huruf = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (e.request.method !== 'GET' || (u.origin !== location.origin && !huruf)) return;
  e.respondWith((async () => { const c = await caches.open(huruf ? HURUF : VERSI), ada = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: !huruf }); if (ada) return ada; const r = await fetch(e.request); if (huruf && r.ok) c.put(e.request, r.clone()); return r; })());
});
