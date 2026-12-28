// The build supplies VERSION and FILES. Only the game's own static files
// may enter this cache. Redirects, portal error pages and saves stay out.
const base=new URL('./',self.location.href),home=new URL('worldtree.html',base);
const prefix='butter-g:'+base.pathname+':',bucket=prefix+VERSION;
const assets=new Map(FILES.map(([key,...meta])=>[new URL(key,base).href,meta]));

async function download(url,hash,mime){
 const r=await fetch(url,{cache:'no-store',redirect:'error',credentials:'same-origin'});
 if(r.status!==200)throw Error('HTTP '+r.status);
 const bytes=await r.arrayBuffer();
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
 if(btoa(String.fromCharCode(...digest))!==hash)throw Error('Invalid game data');
 return new Response(bytes,{headers:{'Content-Type':mime,'X-Content-Type-Options':'nosniff'}});
}
async function fill(cache,remaining){
 let count=assets.size-remaining.length,failed=false;
 async function lane(){
  while(!failed&&remaining.length){
   const [url,[hash,mime]]=remaining.shift();
   try{
    await cache.put(url,await download(url,hash,mime));count++;
    if(count%5===0){
     for(const c of await self.clients.matchAll({includeUncontrolled:true,type:'window'})){
      if(new URL(c.url).pathname===home.pathname)c.postMessage({type:'butter-progress',percent:Math.floor(count*100/assets.size)});
     }
    }
   }catch{failed=true;}
  }
 }
 await Promise.all(Array.from({length:4},lane));
 return !failed&&count===assets.size;
}
async function install(){
 const cache=await caches.open(bucket);
 if(!await fill(cache,Array.from(assets))){
  await caches.delete(bucket);
  throw Error('Incomplete installation');
 }
}
// If a browser has evicted some assets, restore just those entries. Keep
// every verified file through a failed repair. Multiple tabs share the work.
let checking;
async function check(){
 const cache=await caches.open(bucket);
 const stored=new Set((await cache.keys()).map(req=>req.url));
 const missing=Array.from(assets).filter(([url])=>!stored.has(url));
 if(!missing.length)return true;
 return navigator.onLine!==false&&await fill(cache,missing);
}
self.addEventListener('install',e=>e.waitUntil(install()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==bucket)await caches.delete(key);
})()));
self.addEventListener('message',e=>{
 if(e.data==='butter-update'){e.waitUntil(self.skipWaiting());return;}
 if(e.data!=='butter-check'||!e.ports[0])return;
 checking??=check().catch(()=>false).finally(()=>{checking=null;});
 e.waitUntil(checking.then(ready=>e.ports[0].postMessage({ready})));
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==base.origin)return;
 url.search='';url.hash='';
 if(!assets.has(url.href))return;
 e.respondWith((async()=>{
  const cache=await caches.open(bucket);
  const entry=await cache.match(url.href);
  if(entry)return entry;
  const r=await download(url.href,...assets.get(url.href));
  await cache.put(url.href,r.clone());
  return r;
 })());
});
