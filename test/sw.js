// TEST copy. Network first (always fresh when online), cached copy when offline.
// Uses its own cache and only clears its own old caches, so it never touches the main app's cache.
const C='surf-test-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','i18n.js','manifest.webmanifest','icon-test-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('surf-test-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin===location.origin){
    const key=u.origin+(u.pathname.endsWith('/index.html')?u.pathname.slice(0,-10):u.pathname);
    e.respondWith(fetch(req.mode==='navigate'?req.url:req,{cache:'no-store'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(key,cp))}return r}).catch(()=>caches.match(key)));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(req,cp));return r})));
  }
});
