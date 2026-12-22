var C='mes-dramas-1', F=['./','index.html','icon.png'];
self.addEventListener('install',function(e){ e.waitUntil(caches.open(C).then(function(c){ return c.addAll(F); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){ return x.indexOf('mes-dramas-')===0&&x!==C; }).map(function(x){ return caches.delete(x); })); }).then(function(){ return self.clients.claim(); })); });
/* en ligne : la dernière version ; hors ligne : la copie gardée */
self.addEventListener('fetch',function(e){ if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(function(r){ if(r.ok){ var k=r.clone(); caches.open(C).then(function(c){ c.put(e.request,k); }); } return r; }).catch(function(){ return caches.match(e.request,{ignoreSearch:true}).then(function(m){ return m||caches.match('index.html'); }); })); });
