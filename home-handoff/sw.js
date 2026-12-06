
const prefix='home-handoff:'+self.registration.scope+':', cache=prefix+'f5c71e6d7d5b';
const files=["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener('install', e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(cache).then(async c=>(await c.match(e.request))||fetch(e.request).catch(()=>{if(e.request.mode==='navigate')return c.match(files[0]);throw Error('Offline')})))});
