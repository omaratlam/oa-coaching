const C='oa-diet-v17';
const SHELL=['./','index.html','app.js','alt.js','manifest.json','logo.png','icon3-192.png','apple3.png','cairo-ar.woff2','cairo-lat.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('oa-diet-v')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(u.hostname==='lh3.googleusercontent.com'){
    e.respondWith(caches.open('oa-diet-img').then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}));
  }else if(u.origin===location.origin){
    e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r,{ignoreSearch:true});
      const n=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});
      if(!h)return n;
      return Promise.race([n.then(x=>x.ok?x:h),new Promise(ok=>setTimeout(()=>ok(h),2500))]).catch(()=>h)}));
  }
});
