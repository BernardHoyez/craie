const CACHE_NAME='craie-cache-v1798361113';
const ASSETS=['./','index.html','data.js','app.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();
 e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))
  .then(()=>fetch('contenu/liste.json',{cache:'reload'})).then(r=>r.ok?r.json():[])
  .then(l=>Promise.allSettled(l.map(u=>c.add(new Request(u,{cache:'reload'})))))))});
// Ne purge que les caches "craie-" : les autres PWA du même domaine sont préservées
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
 .then(k=>Promise.all(k.filter(n=>n.startsWith('craie-cache-')&&n!==CACHE_NAME).map(n=>caches.delete(n))))
 .then(()=>clients.claim())));
// Réseau d'abord, cache en secours hors-ligne
self.addEventListener('fetch',e=>{const r=e.request;
 if(r.method!=='GET')return;
 const o=new URL(r.url).origin;
 if(o==='https://craies.pages.dev'){ // contenu du site : cache conservé d'une version à l'autre
  e.respondWith(caches.open('craie-contenu').then(c=>fetch(r).then(res=>{
   if(res.ok)e.waitUntil(c.put(r,res.clone()));return res}).catch(()=>c.match(r,{ignoreVary:true}).then(m=>m||Response.error()))));
  return}
 if(o!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{
  if(res.ok){const copie=res.clone();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.put(r,copie)))}
  return res}).catch(()=>caches.match(r,{ignoreSearch:true,cacheName:CACHE_NAME})))});
