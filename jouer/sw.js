// Garde tout le jeu sur le téléphone. publier-web.sh remplace 20261223153632 et __FICHIERS__.
const C='ks-web-20261223153632',F=['./','./index.html','./icone-512.png','./icone.png','./manifest.json','./fonts/outfit-latin-700-normal.woff2','./fonts/outfit-latin-600-normal.woff2','./fonts/outfit-latin-400-normal.woff2','./fonts/outfit-latin-300-normal.woff2','./fonts/outfit-latin-500-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ks-web-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
