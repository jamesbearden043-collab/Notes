const CACHE='textnotes-v8';
const FILES=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));
});
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('textnotes-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>e.respondWith(
  caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request))
));
