const V='schicht-v15',F=['./','index.html','pdf.min.mjs','pdf.worker.min.mjs','manifest.webmanifest','icon.png'];
// Installation: Dateien immer frisch vom Server holen (nicht aus dem HTTP-Zwischenspeicher) und sofort aktivieren
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw 0;return c.put(u,r)})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
