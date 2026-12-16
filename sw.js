const prefix='starlit-night-'+self.registration.scope+'-'
const cacheID=prefix+'563cca72dc8912c5'
const assets=["index.html","app.js","scene.css","script.woff2","letter.woff2","still-0.webp","still-1.webp","still-2.webp","still-3.webp","still-4.webp","still-5.webp","thumb-0.webp","thumb-1.webp","thumb-2.webp","thumb-3.webp","thumb-4.webp","thumb-5.webp"]
self.oninstall=e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheID)
  await cache.addAll(assets.map(name=>new Request(new URL(name,self.registration.scope),{cache:'reload'})))
  await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheID)await caches.delete(key)
  await self.clients.claim()
})())
self.onfetch=e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
  const path=new URL(e.request.url).pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
  if(!assets.includes(path))return
  e.respondWith((async()=>{
    const cache=await caches.open(cacheID)
    return (await cache.match(new URL(path,self.registration.scope)))||fetch(e.request)
  })())
}
