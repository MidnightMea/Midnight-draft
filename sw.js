const V='md-202612081236',IMG='md-img',DATA='md-data',MAXIMG=500;
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('md-')&&k!==V&&k!==IMG&&k!==DATA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
async function trim(c){const ks=await c.keys();for(let i=0;i<ks.length-MAXIMG;i++)await c.delete(ks[i]);}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname==='cards.scryfall.io'){e.respondWith(caches.open(IMG).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok||res.type==='opaque'){c.put(r,res.clone()).then(()=>trim(c));}return res;}));return;}
  if(u.hostname==='json.edhrec.com'){e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(DATA).then(c=>c.put(r,cl));}return res;}).catch(()=>caches.match(r)));return;}
  if(u.origin===self.location.origin){e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl));}return res;}).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));}
});
