const C='roltec-v1',V='https://www.gstatic.com/firebasejs/10.14.1/firebase-';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png',V+'app-compat.js',V+'auth-compat.js',V+'firestore-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),own=u.origin===location.origin,lib=['www.gstatic.com','fonts.gstatic.com','fonts.googleapis.com'].includes(u.hostname);
 if(r.method!=='GET'||!(own||lib))return;
 const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
 // البرنامج: الإنترنت أولاً ليصل التحديث، والنسخة المحفوظة عند انقطاعه
 e.respondWith(own?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))):caches.match(r).then(x=>x||net()));
});
