// eac04676a5 — cached copy first, refreshed in the background
const C='simlab-tr-eac04676a5',F=['./','app.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('simlab-tr-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
