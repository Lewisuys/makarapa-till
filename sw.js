// Keeps the till working with no internet.
const C='till-576117e9',P='till-photos';
const SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png','img/bbq.jpg','img/pine.jpg','img/meaty.jpg','img/pep.jpg','img/switch.jpg','img/water.jpg','img/pepsi.jpg'];
const PHOTOS=["https://knead.romanspizza.co.za/wp-content/uploads/2026/10/cap-burgundy-front-891x1024.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/cap-navy-front-891x1024.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/hoodie-burgundy-front-891x1024.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/hoodie-romaneerdj-navy-front-v2-891x1024.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/tee-chowdown-navy-front-891x1024.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/tee-dj-white-front.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/tee-hands-burgundy-front-891x1024.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/tee-hands-navy-front.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/tee-hands-white-front.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/tee-runningman-white-front-891x1024.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/tee-stackafriend-burgundy-front.webp", "https://knead.romanspizza.co.za/wp-content/uploads/2026/10/tee-stackman-white-front.webp"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  await (await caches.open(C)).addAll(SHELL.map(u=>new Request(u,{cache:'reload'})));
  self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==C&&k!==P)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message',e=>{if(e.data==='photos')e.waitUntil((async()=>{
  const c=await caches.open(P);
  await Promise.all(PHOTOS.map(async u=>{if(!(await c.match(u)))try{await c.put(u,await fetch(u,{mode:'no-cors'}))}catch(x){}}));
})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate')return e.respondWith(caches.match('./').then(r=>r||fetch(e.request)));
  e.respondWith(caches.match(e.request.url).then(r=>r||fetch(e.request)));
});
