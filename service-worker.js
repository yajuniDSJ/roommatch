const CACHE='roommatch-upc-v11-iphone-corrected-2026';
const ASSETS=[
  './','index.html','style.css','app.js','manifest.webmanifest',
  'assets/logo.png','assets/icon.png','assets/apple-touch-icon.png','assets/upc-logo.png','assets/portada-whatsapp-roommatch.jpg',
  ...Array.from({length:6},(_,i)=>`assets/student-${i+1}.webp`),
  ...Array.from({length:4},(_,i)=>`assets/gallery-zone-${i+1}.png`),
  ...Array.from({length:4},(_,i)=>`assets/gallery-room-${i+1}.png`),
  ...Array.from({length:6},(_,i)=>`assets/gallery-extra-${i+1}.webp`)
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))])));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.match(e.request).then(v=>v||fetch(e.request)))});
