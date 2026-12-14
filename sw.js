// Trail & Hearth 1.0.0 — optional, same-origin offline support.
// The standalone index.html itself requires no service worker.
const SCOPE=new URL(self.registration.scope);
const PREFIX='trail-hearth:'+SCOPE.pathname+':';
const CACHE=PREFIX+'1.0.0';
const INDEX=new URL('index.html',SCOPE).href;
const FILES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==SCOPE.origin)return;
 if(req.mode==='navigate'&&(url.pathname===SCOPE.pathname||url.pathname===new URL(INDEX).pathname)){
  event.respondWith((async()=>{
   try{const response=await fetch(req);if(response.ok){const cache=await caches.open(CACHE);try{await cache.put(INDEX,response.clone())}catch(e){}return response}throw Error('Site unavailable')}
   catch(e){return await caches.match(INDEX)||new Response('Open Trail & Hearth once while connected to prepare offline play.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
  })());
 }else if(FILES.includes(url.href)){
  event.respondWith((async()=>await caches.match(url.href)||fetch(req))());
 }
});
