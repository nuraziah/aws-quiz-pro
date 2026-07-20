const CACHE="aws-quiz-pro-v3";
const CORE=["./","index.html","style.css","app.js","manifest.json","assets/icons/icon.svg","data/sets.json","data/set01.json","data/set02.json","data/set03.json","data/set04.json","data/set05.json","data/set06.json","data/set07.json","data/set08.json","data/set09.json","data/set10.json","data/set11.json"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{if(event.request.method!=="GET")return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match("index.html"))))});
