const V='chord-app-v7';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','lib/vexflow-bravura.js','lib/jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim();});
// samples: cache after first use. page: network first so updates show up, cache when offline.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin&&u.pathname.includes('/samples/')){e.respondWith(caches.open(V).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res;}))));return;}
  e.respondWith(fetch(e.request).then(res=>{if(res.ok&&u.origin===location.origin){const cl=res.clone();caches.open(V).then(c=>c.put(e.request,cl));}return res;}).catch(()=>caches.match(e.request)));});
