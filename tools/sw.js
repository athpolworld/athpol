const C='athpol-tools-v4';
const A=['./','./index.html','./qr-data-lab.html','./qr-studio.html','./manifest.webmanifest','./icon.svg','./vendor/qrcode-generator.js','./vendor/jsQR.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const isPage=e.request.mode==='navigate'||/\\.html?$/.test(new URL(e.request.url).pathname);
 if(isPage){
  e.respondWith(fetch(e.request).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(C).then(cache=>cache.put(e.request,copy));}
   return response;
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
 }else{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(C).then(cache=>cache.put(e.request,copy));}
   return response;
  })));
 }
});