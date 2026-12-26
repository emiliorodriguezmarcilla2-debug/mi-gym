const V='gym-258f51c2d6',FILES=['./','manifest.webmanifest','archivo.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gym-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* La página: primero internet (3 s como mucho) y, si no hay, la copia guardada. El resto, de la copia. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate')e.respondWith((async()=>{const c=await caches.open(V);try{const n=await Promise.race([fetch(r),new Promise((_,j)=>setTimeout(j,3000))]);if(n.ok)c.put('./',n.clone());return n}catch(x){return(await c.match('./'))||fetch(r)}})());
 else e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
