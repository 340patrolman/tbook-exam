/* T-Book 기출 — 서비스워커 v1. 오프라인용. 캐시 먼저, 뒤에서 갱신(stale-while-revalidate). 같은 출처 GET만. */
var CACHE='tbook-exam-v2', CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(CORE).catch(function(){}); })); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k.indexOf('tbook-exam-')===0 && k!==CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('fetch',function(e){ var r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin) return;
 e.respondWith(caches.open(CACHE).then(function(c){ return c.match(r).then(function(hit){ var net=fetch(r,{cache:'no-cache'}).then(function(res){ if(res&&res.ok) c.put(r,res.clone()); return res; }).catch(function(){ return hit; }); return hit||net; }); })); });
