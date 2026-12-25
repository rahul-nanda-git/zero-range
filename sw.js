// Zero Range © 2026 Rahul Nanda. All rights reserved. Powered by Nearbuystore.in.
// Network first: players always get the newest version when online; the saved copy is only used offline.
const CACHE='zero-range-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=e.request.url;
  if(/peerjs\.com/.test(u))return; // live match signalling is never cached
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok&&(u.startsWith(self.location.origin)||/jsdelivr|storage\.googleapis|gstatic|googleapis/.test(u))){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match(e.request)));
});
