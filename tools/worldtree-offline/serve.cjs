// Serve only the packaged game. No repository tree or directory listings.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const types={'.js':'text/javascript; charset=utf-8','.html':'text/html; charset=utf-8','.webmanifest':'application/manifest+json',
 '.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml'};
function createServer(folder,...older){
 const files=new Map();
 function add(name,source=folder,key='/'+name){
  const type=types[path.extname(name)];
  if(!type)throw Error('Unknown game resource '+name);
  const data=fs.readFileSync(path.join(source,name));
  const gzip=/^text|svg|json/.test(type)?zlib.gzipSync(data,{level:6}):null;
  files.set(key,{data,gzip,type});
 }
 const portable='Butter-G-405-Mobile.html';
 for(const name of ['worldtree.html','butter-worker.js','butter.webmanifest',portable])add(name);
 // Open a new version's practice link even if a previous offline installation
 // still controls /worldtree.html. Both URLs use the same local save origin.
 const entries=['/Butter-G-405.html','/Butter-G-404.html','/Butter-G-403.html','/Butter-G-402.html','/Butter-G-401.html','/Butter-G-400.html','/Butter-G-399.html','/Butter-G-398.html','/Butter-G-397.html','/Butter-G-396.html','/Butter-G-395.html','/Butter-G-394.html','/Butter-G-393.html','/Butter-G-392.html','/Butter-G-391.html'];
 for(const entry of entries)files.set(entry,files.get('/worldtree.html'));
 // The V383 field illustrations are unchanged in the combat build.
 const gallery='Butter-G-383-cast.html';
 if(fs.existsSync(path.join(folder,gallery)))add(gallery);
 const comparison='Butter-G-383-faces.html';
 if(fs.existsSync(path.join(folder,comparison)))add(comparison);
 for(const name of fs.readdirSync(path.join(folder,'g')))if(/^[0-9a-f]{16}\.[a-z0-9]+$/.test(name))add('g/'+name);
 // Existing tabs can finish loading their own rooms. Serve only packaged
 // static assets from prior versions and never replace a current URL.
 for(const previous of older)for(const name of fs.readdirSync(path.join(previous,'g'))){
  if(!files.has('/g/'+name)&&/^(play\.js|(\d\d|[0-9a-f]{16})\.(png|svg|webp|woff2|js))$/.test(name))add('g/'+name,previous);
 }
 // Keep the last restored drawing set playable if its self-contained
 // game is present. No cache installation or new service worker scope.
 const prior='Butter-G-376-Mobile.html';
 const classic=older.find(dir=>fs.existsSync(path.join(dir,prior)));
 if(classic)add(prior,classic,'/classic.html');
 return http.createServer((req,res)=>{
  const key=req.url.split('?')[0];
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end();
  if(['/', '/index.html'].includes(key)||/^\/Butter-G-3(69|7\d|8\d|90)\.html$/.test(key)||
     entries.includes(key)&&!new URLSearchParams(req.url.slice(key.length)).has('scene')){
   return res.writeHead(302,{Location:'/worldtree.html'+req.url.slice(key.length)}).end();
  }
  if(/^\/Butter-G-3(7[56789]|8[012])-cast\.html$/.test(key)&&files.has('/'+gallery)){
   return res.writeHead(302,{Location:'/'+gallery}).end();
  }
  if(/^\/Butter-G-38[12]-faces\.html$/.test(key)&&files.has('/'+gallery))return res.writeHead(302,{Location:'/'+gallery}).end();
  // Earlier menus can request the download after the game has updated.
  const downloading=key==='/'+portable||/^\/Butter-G-(?:3(?:7[1-9]|[89]\d)|40[01234])-Mobile\.html$/.test(key);
  const file=files.get(downloading?'/'+portable:key);
  if(!file)return res.writeHead(404).end('Not found');
  if(downloading)res.setHeader('Content-Disposition','attachment; filename="'+portable+'"');
  if(/^\/g\/[0-9a-f]{16}\./.test(key))res.setHeader('Cache-Control','private, max-age=31536000, immutable');
  if(key==='/butter-worker.js')res.setHeader('Service-Worker-Allowed','/worldtree.html');
  const gzip=file.gzip&&/\bgzip\b/.test(req.headers['accept-encoding']||'');
  if(file.gzip)res.setHeader('Vary','Accept-Encoding');
  if(gzip)res.setHeader('Content-Encoding','gzip');
  const data=gzip?file.gzip:file.data;
  res.setHeader('Content-Type',file.type);res.setHeader('Content-Length',data.length);
  res.end(req.method==='HEAD'?undefined:data);
 });
}
module.exports={createServer};
if(require.main===module){
 const port=Number(process.env.PORT||3000),folder=process.argv[2];
 if(!folder)throw Error('Supply the packaged game directory');
 createServer(folder,...process.argv.slice(3)).listen(port,port===3000?'0.0.0.0':'127.0.0.1',()=>console.log('Butter G ready',port));
}
