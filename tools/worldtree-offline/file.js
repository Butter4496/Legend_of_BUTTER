document.getElementById('installGame').hidden=true;
const badge=document.getElementById('offlineState');
badge.textContent='오프라인 실행 파일';badge.dataset.ready='true';
const blobs=new Map();
function decodeBytes(b64){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(b64);
 const str=atob(b64),bytes=new Uint8Array(str.length);
 for(let i=0;i<str.length;i++)bytes[i]=str.charCodeAt(i);
 return bytes;
}
function asset(uri){
 if(!blobs.has(uri)){
  const bytes=decodeBytes(uri.slice(uri.indexOf(',')+1));
  blobs.set(uri,URL.createObjectURL(new Blob([bytes],{type:uri.slice(5,uri.indexOf(';'))})));
 }
 return blobs.get(uri);
}
async function loadEngine(){
 const code=new Blob([decodeBytes('ENGINE_BYTES')]).stream().pipeThrough(new DecompressionStream('gzip'));
 const node=document.createElement('script');
 node.textContent=await new Response(code).text();
 document.head.appendChild(node);node.remove();
}
