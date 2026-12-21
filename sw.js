// Trail & Hearth 1.0.1. Scope and cache names are specific to this repository.
const scope=new URL(self.registration.scope);
const name='trail-hearth:'+scope.pathname+':1.0.1';
const assets=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(f=>new URL(f,scope).href);
const main=assets[0];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const responses=await Promise.all(assets.map(async url=>{
  const res=await fetch(url,{cache:'reload'});
  if(!res.ok||res.redirected)throw Error('Missing release asset');
  if(url===main){
   const html=await res.clone().text();
   if(!html.includes('<meta name="th-release" content="1.0.1">')||!html.trimEnd().endsWith('</html>'))throw Error('Incomplete rollout');
  }else if(url===assets[1]){
   const manifest=await res.clone().json();if(manifest.name!=='Trail & Hearth')throw Error('Invalid manifest');
  }else if(!res.headers.get('content-type')?.includes('image/png'))throw Error('Invalid icon');
  return res
 }));
 const cache=await caches.open(name);
 await Promise.all(responses.map((res,i)=>cache.put(assets[i],res)));
 await self.skipWaiting()
})()));
// Keep the older installation for rollback. Never force a game in progress to reload.
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==scope.origin)return;
 const url=u.origin+u.pathname;
 const nav=req.mode==='navigate'&&(url===scope.href||url===main);
 if(!nav&&!assets.includes(url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(name);
  if(nav){try{const res=await fetch(req,{cache:'no-cache'});if(res.ok)return res}catch{}}
  const copy=await cache.match(nav?main:url);
  return copy||fetch(req)
 })())
});
