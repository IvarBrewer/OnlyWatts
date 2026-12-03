/* OnlyWatts service worker – lets the hosted app open without internet after the first visit.
   Network first, always checking the server for a newer page (so updates arrive straight away), cached copy when offline. Nothing is sent anywhere. */
const CACHE='onlywatts-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll([new Request('./',{cache:'reload'}),new Request('./index.html',{cache:'reload'}),'./manifest.webmanifest','./icons/favicon.svg','./icons/icon-192.png','./icons/apple-touch-icon.png'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  /* pages and scripts always ask the server for the latest version (cheap: unchanged files come back as 304) */
  const fresh=r.mode==='navigate'||/\.(html|js|webmanifest)$|\/$/.test(new URL(r.url).pathname);
  e.respondWith((fresh?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):fetch(r)).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
});
