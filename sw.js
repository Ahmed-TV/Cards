const CACHE="ahmed-cards-v1";
const FILES=["./","./index.html","https://ahmed-tv.github.io/NFC/ahmed-tv-logo.jpg","https://ahmed-tv.github.io/NFC/welcome.mp3","https://ahmed-tv.github.io/Ahmed-Studio/sah.mp3","https://ahmed-tv.github.io/Ahmed-Studio/ghalat.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
let net=fetch(e.request).then(res=>{if(res&&res.ok){let cl=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cl))}return res}).catch(()=>hit);
return hit||net}))});
