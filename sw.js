const prefix='skst:'+self.registration.scope+':', version=prefix+'7';
const files=['./','index.html','manifest.webmanifest','192.png','512.png'].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(url=>new Request(url,{cache:"reload"}))))));
self.skipWaiting();
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return;
 e.respondWith(fetch(e.request).catch(()=>caches.open(version).then(c=>c.match(e.request))));
});




