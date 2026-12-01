// Turni · service worker. Generato da tools/build-pwa.cjs: non modificarlo a mano.
// - App (index.html, manifest, icone, firebase-config.js): prima la rete, la copia in cache se manca la rete.
//   Con internet si apre sempre l'ultima versione pubblicata; senza internet l'ultima vista.
// - Firebase SDK (…/firebasejs/<versione>/…js): dalla cache dopo il primo download (i file di una versione non cambiano),
//   così il cloud riparte anche senza rete e manda le modifiche quando torna.
// - Tutto il resto (Firebase Auth e Firestore, altri siti) non passa di qui.
// - 🔄 Aggiorna: la pagina chiede "turni-build?" e riceve il nome della cache, che finisce con l'impronta della build; se non è
//   la sua, l'app mostra il pulsante. La pagina si chiede alla rete come "no-cache" (il server conferma o manda quella nuova),
//   così dopo Aggiorna non torna una copia vecchia dalla cache del browser.
const CACHE = "turni-app-2027.11.27-d08be5a7ad";
const SDK_CACHE = "turni-sdk-v1";
const FILES = ["index.html","manifest.webmanifest","firebase-config.js","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png"];

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", ev => {
  ev.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("turni-app-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const isSdk = url => /\/firebasejs\/[^/]+\/[^/]+\.js$/.test(url.pathname);

async function sdkFirst(ev) {
  const c = await caches.open(SDK_CACHE);
  const hit = await c.match(ev.request);
  if (hit) return hit;
  const r = await fetch(ev.request);
  if (r.ok) ev.waitUntil(c.put(ev.request, r.clone()));
  return r;
}

async function networkFirst(ev, key, ms) {
  const req = ms ? new Request(ev.request.url, { cache: "no-cache", credentials: "same-origin" }) : ev.request;
  const net = fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); ev.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return r;
  });
  try {
    return await (ms ? Promise.race([net, new Promise((_, no) => setTimeout(() => no(new Error("timeout")), ms))]) : net);
  } catch (e) {
    const hit = await caches.match(key, { ignoreSearch: true });
    return hit || net;
  }
}

self.addEventListener("message", ev => {
  if (ev.data === "turni-build?" && ev.ports && ev.ports[0]) ev.ports[0].postMessage(CACHE);
});

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (isSdk(url)) { ev.respondWith(sdkFirst(ev)); return; }
  if (url.origin !== self.location.origin) return;
  const scope = self.registration.scope, bare = url.href.split(/[?#]/)[0];
  const isIndex = req.mode === "navigate" && (bare === scope || bare === scope + "index.html");
  const key = isIndex ? scope + "index.html" : bare;
  // pagina: aspetto la rete al massimo 4 secondi, poi apro la copia salvata (la rete aggiorna la copia per la prossima volta)
  ev.respondWith(networkFirst(ev, key, req.mode === "navigate" ? 4000 : 0));
});
