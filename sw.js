self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),scope=self.registration.scope
 if(e.request.method!=='GET'||!u.href.startsWith(scope))return
 const path=u.pathname.slice(new URL(scope).pathname.length)
 const move=e.request.mode==='navigate'&&['','index.html','privacy.html'].includes(path)
 e.respondWith((async()=>{
  const dest='https://pdfng.github.io/'+(path==='privacy.html'?path:'')
  if(move&&self.navigator.onLine!==false)return Response.redirect(dest,302)
  const cache=(await caches.keys()).find(k=>k.startsWith('pdf-ng:'+scope+':'))
  const page=cache&&await (await caches.open(cache)).match(new URL(path||'index.html',scope).href)
  return page||fetch(e.request)
 })())
})