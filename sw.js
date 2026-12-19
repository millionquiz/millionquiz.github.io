// Abre rápido e funciona sem internet: a página vem da rede (ou do cache se a rede demorar); mapa, ícones e fontes vêm do cache.
const V='qm-8e3208157c', CORE=['/','/manifest.webmanifest','/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request, u=new URL(r.url); if(r.method!=='GET') return; const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if(u.origin!==location.origin&&!font) return;
  const save=x=>{ if(x&&(x.ok||x.type==='opaque')){ const y=x.clone(); caches.open(V).then(c=>c.put(r,y)); } return x; };
  if(r.mode==='navigate'){ e.respondWith(new Promise(ok=>{ let done=false; const use=x=>{ if(!done&&x){ done=true; ok(x); } }; const t=setTimeout(()=>caches.match(r).then(use),3500); fetch(r).then(x=>{ clearTimeout(t); use(save(x)); }).catch(()=>caches.match(r).then(x=>x||caches.match('/')).then(x=>use(x||Response.error()))); })); return; }
  e.respondWith(caches.match(r).then(x=>x||fetch(r).then(save))); });
