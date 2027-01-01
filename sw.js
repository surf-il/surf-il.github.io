// Network first for the site itself (always fresh when online), cached copy when offline.
// Clears only its own old caches, never those of the test version (surf-test-*).
const C='surf-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','i18n.js','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k.startsWith('surf-')&&!k.startsWith('surf-test-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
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
