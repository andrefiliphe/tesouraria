// Service worker: deixa o app abrir sem internet depois de instalado.
const V='ibm-v4';
const SHELL=['./','index.html','manifest.json','logo-emblema-160.png','logo-emblema.png','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){ // página: tenta a rede primeiro para pegar atualizações
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(k=>k.put('./',c));return res}).catch(()=>caches.match('./')));return}
  const mesma=u.origin===location.origin;
  const lib=/^(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|www\.gstatic\.com|tessdata\.projectnaptha\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname);
  if(!mesma&&!lib)return;
  e.respondWith(caches.match(r).then(hit=>{
    const rede=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(k=>k.put(r,c))}return res}).catch(()=>hit);
    return hit||rede}));
});
