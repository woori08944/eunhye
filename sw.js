const base=self.registration.scope,prefix='sy7-'+base+'-',name=prefix+'4571d7d98a02f4'
const paths=['index.html','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png'].map(x=>new URL(x,base).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(paths.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k.length===prefix.length+14&&k!==name)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const r=e.request,url=new URL(r.url)
 if(r.method!=='GET'||url.origin!==location.origin)return
 url.hash='';url.search=''
 const u=url.href===base?paths[0]:url.href
 if(!paths.includes(u))return
 e.respondWith((async()=>{const c=await caches.open(name);return await c.match(u)||fetch(r)})())
})
