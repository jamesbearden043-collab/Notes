const CACHE='textnotes-v1';
const FILES=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>e.respondWith(
  caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request))
));
