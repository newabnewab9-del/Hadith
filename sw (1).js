const C='sitta-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const net=()=>fetch(req).then(r=>{
    if(r.ok){const copy=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(req,copy)))}
    return r;
  });
  const own=new URL(req.url).origin===location.origin;
  e.respondWith(own
    ?net().catch(()=>caches.open(C).then(c=>c.match(req)))
    :caches.match(req).then(hit=>hit||net()));
});
