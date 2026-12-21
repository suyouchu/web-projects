// Only the public standalone experience is stored. Never cache campus API
// responses, reservations, user media, request URLs (including join codes) or errors.
const offlineFile=new URL('./day.bin',self.registration.scope).href
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET'||request.mode!=='navigate')return
 const url=new URL(request.url)
 if(url.origin+url.pathname!==self.registration.scope&&url.origin+url.pathname!==self.registration.scope+'index.html')return
 event.respondWith((async()=>{
  let server
  try{
   if(self.navigator.onLine!==false)server=await fetch(request,{cache:'no-store'})
   if(server && server.status<500)return server
  }catch{}
  const page=await (await caches.open('iroha-model-offline-v1')).match(offlineFile)
  if(!page)return server||Response.error()
  return new Response(page.body,{headers:{
   'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store',
   'Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src blob:; img-src blob: data:; media-src blob:; connect-src blob: data:; base-uri 'none'; form-action 'none'; frame-ancestors 'self'"
  }})
 })())
})
