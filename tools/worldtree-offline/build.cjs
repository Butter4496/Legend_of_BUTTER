// Build the private G launcher and a self-contained, lower-bandwidth copy.
// Add --compact for a small single-file attachment as well as the normal
// installation and download. Node 20+, esbuild and sharp.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),zlib=require('node:zlib');
const sharp=require('sharp'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'../..');
const read=name=>fs.readFileSync(path.join(root,name));
const template=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const types={'.js':'text/javascript; charset=utf-8','.woff2':'font/woff2','.webp':'image/webp','.svg':'image/svg+xml',
 '.png':'image/png','.html':'text/html; charset=utf-8','.webmanifest':'application/manifest+json'};
const hash=data=>crypto.createHash('sha256').update(data).digest();
const tag=data=>hash(data).toString('hex').slice(0,16);
const inline=value=>JSON.stringify(value).replaceAll('<','\\u003c');
const encoded=(type,data)=>'data:'+type+';base64,'+data.toString('base64');
const release='407',mobileFile='Butter-G-'+release+'-Mobile.html';

async function bundle(device){
 // Only the installed WebView supplies a control layout. Its HTML export
 // uses this same engine with the browser's own input capabilities.
 const media=device?{matchMedia:'controlMedia','globalThis.matchMedia':'controlMedia'}:{};
 const controls=device?'const controlMedia=window.butterMedia||window.matchMedia.bind(window);':'';
 const r=await esbuild.build({
  absWorkingDir:root,entryPoints:['worldtree-journey-ui.js'],write:false,bundle:true,format:'iife',minify:true,
  target:'es2022',charset:'utf8',define:{localStorage:'sessionStore',...media},
  banner:{js:'window.startButter=(sessionStore,urlFor,inspectSave)=>{'+controls},footer:{js:'};'},
  plugins:[{name:'static-game-paths',setup(build){
   // In the game a sheet is relative to the module. For this build it can
   // be a hashed image or an object URL in a fully disconnected document.
   build.onResolve({filter:/^\.\/.*\.js\?/},args=>({path:path.resolve(args.resolveDir,args.path.split('?')[0])}));
   build.onLoad({filter:/worldtree-(art-library|sprites|journey-ui)\.js$/},args=>{
    let contents=fs.readFileSync(args.path,'utf8')
     .replaceAll('new URL(path,import.meta.url)','new URL(urlFor(path))')
     .replace("new URLSearchParams(location.search).get('butter')??'G'","'G'");
    if(path.basename(args.path)==='worldtree-journey-ui.js'){
     // Reuse the exact campaign loader on the title screen without
     // mounting a renderer, attaching controls or writing the active save.
     const entry=contents.indexOf('const $=id=>document.getElementById(id),cv=');
     if(entry<0)throw Error('Missing worldtree UI entry point');
     contents="import {changedFootprint} from './tools/worldtree-offline/landings.js';\n"+
      contents.slice(0,entry)+'if(inspectSave)inspectSave(raw=>{const save=progress(loadCampaign(raw));return {save,changed:changedFootprint(raw,save)};});else{\n'+contents.slice(entry)+'\n}';
    }
    return {contents};
   });
  }}]
 });
 return Buffer.from(r.outputFiles[0].contents);
}

async function phoneAsset(name,data,cache,compact=false){
 const ext=path.extname(name),raw=()=>encoded(types[ext],data);
 if(!['.png','.webp'].includes(ext)||data.length<(compact?14000:45000))return raw();
 // The regular download preserves the original portraits and action cells.
 // The small attachment compresses whole sheets at their native dimensions.
 // Keep the title portraits and two idle cells identical in both editions.
 if(name.endsWith('/faces.webp')||name==='idle.webp')return raw();
 if(!compact&&/\/(residents383|cast300|boss-walk306|action386)\/|\/(voice382|journey-uros)\.webp$/.test(name))return raw();
 const hero=/\/(swish357|grip352|swing369|cast378)\//.test(name);
 const settings=compact?{quality:40,effort:5,chromaSubsampling:'4:2:0'}:
  {quality:hero?60:name.endsWith('elias333.png')?64:51,effort:4,chromaSubsampling:hero?'4:4:4':'4:2:0'};
 const file=path.join(cache,tag(data)+(compact?'-compact-':'-')+settings.quality+'.avif');
 if(!fs.existsSync(file)){
  const avif=await sharp(data).avif(settings).toBuffer();
  fs.writeFileSync(file,avif);
 }
 const compressed=fs.readFileSync(file);
 return compressed.length<data.length?encoded('image/avif',compressed):raw();
}
async function icon(size){
 // Use the same unmodified G idle cell as the menu. Leave room for a mask.
 const w=Math.round(size*.8);
 const hero=await sharp(read('assets/worldtree-plush/swish357/G.png'))
  .extract({left:0,top:40,width:168,height:168}).resize(w,w).png().toBuffer();
 return sharp({create:{width:size,height:size,channels:3,background:'#ffe2a0'}})
  .composite([{input:hero,gravity:'center'}]).png().toBuffer();
}

function subsetFont(data,cache,text){
 const filename=path.join(cache,'ui-'+tag(data+text)+'.woff2');
 if(!fs.existsSync(filename)){
  const chars=[...new Set('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'+text)].join('');
  const r=require('node:child_process').spawnSync('pyftsubset',[
   path.join(root,'assets/picnic-ui/oneMobilePop.woff2'),'--text='+chars,'--flavor=woff2','--output-file='+filename
  ],{encoding:'utf8'});
  if(r.status!==0)throw Error(r.stderr||'pyftsubset is required for the mobile file');
 }
 return fs.readFileSync(filename);
}

async function build(args,device){
 const compact=args.includes('--compact');
 const [output,cachePath]=args.filter(arg=>arg!=='--compact');
 if(!output)throw Error('Supply an output directory');
 const folder=path.resolve(output);
 const cache=path.resolve(cachePath||path.join(folder,'../.butter-avif'));
 fs.mkdirSync(path.join(folder,'g'),{recursive:true});
 if(!device)fs.mkdirSync(cache,{recursive:true});
 const files=new Map(),urls={},images={},rehearsals=require('./scenes.json');
 const {meetings,faces,controls,visits}=require('./meetings.cjs');
 const {disposition}=await import('../../worldtree-apostles.js');
 const meetingsByName=await meetings();
 const {first,ifrit}=require('../../test/fixtures/worldtree-g367-effects.json');
 const {linkRun,linkTrial}=await import('../../worldtree-link-practice.js');
 const {progress}=await import('../../worldtree-journey.js');
 const activities={
  ...require('./returns.cjs')(first),
  reply:progress(linkRun(linkTrial('link-reply'))),
  spirit:progress(linkRun(linkTrial('link-chain-help-ifrit'))),
  chain:progress(linkRun(linkTrial('link-chain'))),
  parry:progress(linkRun(linkTrial('link-parry'))),
  rally:progress(linkRun(linkTrial('link-rally'))),
  cup:progress(linkRun(linkTrial('link-rally-cup'))),
  combo:progress(linkRun(linkTrial('link-silk'))),
  watch:{...first,scene:'hub',p:{x:12,y:12}},
  bag:{...first,purse:{...first.purse,huntGold:19,gold:19}},
  run:require('../../test/fixtures/worldtree-home390.json')
 };
 const {staff:bud}=require('../../test/fixtures/worldtree-g369-swing.json');
 const {gArtPaths}=await import('../../worldtree-art-library.js');
 const {SCENES}=await import('../../worldtree-journey-world.js');
 const locations=Object.fromEntries(Object.entries(SCENES).map(([id,scene])=>[id,scene.name.split(' · ')[0]]));
 function resource(data,ext){
  const name='g/'+tag(data)+ext;files.set(name,data);return './'+name;
 }
 // The menu needs only the names of the isolated starts. Keep the full
 // records in the engine's existing compressed stream, so all editions
 // can keep the same sheets, sample counts and image quality.
 const starts={...rehearsals,bud,first,ifrit,...activities,...meetingsByName};
 const data=Buffer.from('\nwindow.startButter.rehearsals='+inline(starts)+';\n');
 const engine=Buffer.concat([await bundle(device),data]),code=resource(engine,'.js');
 for(const key of gArtPaths()){
  const data=read('assets/'+key),url=resource(data,path.extname(key));
  urls[key]=url;images[url]={name:key,data};
 }
 const book=read('worldtree.html').toString();
 const sourceCSS=[...book.matchAll(/<link rel="stylesheet" href="([^"?]+)/g)].map(m=>read(m[1]).toString()).join('\n')
  .replace(/url\(['"]?(assets\/[^'")]+)['"]?\)/g,(_,key)=>{
   const data=read(key),url=resource(data,path.extname(key));images[url]={name:key,data};return 'url('+url+')';
  });
 // The WebView shipped with Android 13 ignores nested touch rules.
 const css=esbuild.transformSync(sourceCSS,{loader:'css',supported:{nesting:false},
  charset:'utf8',minifyWhitespace:true}).code;
 const {strip:portraits,medals}=await faces(),strip=resource(portraits,'.webp');
 // The menu puts all twelve faces on one strip, above the AVIF cutoff.
 // Preserve the same fine eyelids and highlights as the in-game portraits.
 images[strip]={name:'worldtree-plush/residents383/faces.webp',data:portraits};
 // The two original G idle cells share a ground anchor. Crop the same
 // empty margins from both, keeping every part of the pose intact.
 medals['idle.webp']=await sharp(read('assets/worldtree-plush/swish357/G.png'))
  .extract({left:0,top:66,width:336,height:148}).webp({lossless:true}).toBuffer();
 const menu=template('menu.html')
  .replace('COVER_ART',()=>template('meadow.svg'))
  .replace('COVER_RULES',()=>template('cover.css'))
  .replaceAll('GAME_RELEASE',release)
  .replace(/\.\/g\/([a-z0-9]+\.webp)/g,(_,name)=>{
  const data=medals[name]??fs.readFileSync(path.join(__dirname,'icons',name)),url=resource(data,'.webp');
  images[url]={name,data};return url;
 }).replace('SPIRIT_FACES','HEAD_naiaHEAD_gabiaHEAD_ifrit').replace(/HEAD_(naia|ifrit|gabia|erpin)/g,(_,id)=>{
  const i=visits.findIndex(v=>v[0]===id);
  if(i<0)throw Error('Missing portrait '+id);
  return '<i class="guest" style="background-position:'+(i*100/(visits.length-1)).toFixed(4)+'% center"></i>';
 }).replace('MEETING_BUTTONS',controls(disposition)).replace('MEETING_FACES',strip).replace('MEETING_SIZE',visits.length*100+'%');
 const body=book.slice(book.indexOf('<body'),book.lastIndexOf('</dialog>')+9)
  .replace(/<p><a href="worldtree-six-roots\.html">.*?<\/a><\/p>/,'');
 const head=book.slice(0,book.indexOf('<link rel="icon"')).replace(/<title>.*?<\/title>/,'<title>버터와 여섯 보물 · G V'+release+'</title>');
 // Reuse the card reader on the title screen without loading game art.
 const card=await esbuild.build({stdin:{
  contents:"export {RALLY_KEY,readCard,portableCard,countClean} from './worldtree-rally-card.js';",resolveDir:root
 },bundle:true,write:false,format:'iife',globalName:'rallyInfo',target:'es2022',minify:true});
 const header=(links,js,resolve)=>head+links+'<style>'+css+'</style></head>\n'+body+'\n'+menu+
  '<script>\n(()=>{\n'+template('viewport.js')+'\n'+js+'\nconst sceneNames='+inline(Object.keys(starts))+',locations='+inline(locations)+',images='+inline(urls)+';\n'+
  'function artURL(key){const url=images[key.split("?")[0].replace("./assets/","")];return asset(url);}\n'+
  resolve+'\n'+card.outputFiles[0].text+'\n'+template('records.js')+'\n'+template('launcher.js')+'\n})();\n</script></body></html>\n';
 const resolve='function asset(url){return new URL(url,document.baseURI).href;}\n'+
  'function loadEngine(){return new Promise((ok,bad)=>{const s=document.createElement("script");s.src="'+code+'";s.onload=ok;s.onerror=bad;document.head.appendChild(s);});}';
 const offline=(script,loader='')=>header('<link rel="icon" href="data:,">',script,loader)
  .replace(' download href="./'+mobileFile+'"','');
 // The Android recovery screen can write a standalone copy without a
 // WebView. Bundle just the template, sharing all 73 files with the app.
 if(device){
  files.set('worldtree.html',offline(device,resolve));
  files.set('browser.tpl',offline(template('file.js').replace('ENGINE_BYTES',code)));
  for(const [name,data]of files)fs.writeFileSync(path.join(folder,name),data);
  return {release,icon:await icon(512)};
 }
 const icons=[];
 for(const size of [180,192,512]){
  const src=resource(await icon(size),'.png');
  icons.push({src,sizes:size+'x'+size,type:'image/png',purpose:'any'});
 }
 files.set('butter.webmanifest',JSON.stringify({
  id:'./worldtree.html',name:'버터와 여섯 보물',short_name:'버터의 모험',lang:'ko',
  start_url:'./worldtree.html',scope:'./worldtree.html',display:'standalone',
  background_color:'#215344',theme_color:'#38423a',icons:icons.slice(1)
 }));
 const links='<link rel="manifest" href="./butter.webmanifest"><link rel="apple-touch-icon" href="'+icons[0].src+'">'+
  '<link rel="icon" href="'+icons[1].src+'"><meta name="apple-mobile-web-app-capable" content="yes">';
 files.set('worldtree.html',header(links,template('install.js'),resolve));
 const inventory=[];
 for(const [name,data]of files){
  fs.writeFileSync(path.join(folder,name),data);
  inventory.push([name,hash(data).toString('base64'),types[path.extname(name)]]);
 }
 const worker=template('worker.js'),spec=JSON.stringify(inventory),version=tag(worker+spec);
 fs.writeFileSync(path.join(folder,'butter-worker.js'),'const VERSION="'+version+'",FILES='+spec+';\n'+worker);
 console.log('Offline cache',inventory.length,'files',version);
 // Keep the download independent of service workers, the cache, and HTTP.
 sharp.concurrency(3);
 const inlineEngine=zlib.gzipSync(engine,{level:9}).toString('base64');
 const standalone=offline(template('file.js').replace('ENGINE_BYTES',inlineEngine));
 async function writeAttachment(filename,small){
  const local={};
  for(const [key,{name,data}]of Object.entries(images)){
   const bytes=name.endsWith('.woff2')?subsetFont(data,cache,files.get('worldtree.html')+engine+template('file.js')):data;
   local[key]=await phoneAsset(name,bytes,cache,small);
  }
  const html=standalone.replace(/\.\/g\/[0-9a-f]{16}\.[a-z0-9]+/g,k=>{
   if(!local[k])throw Error('Missing local file '+k);
   return local[k];
  });
  fs.writeFileSync(path.join(folder,filename),html);
  console.log(filename,Buffer.byteLength(html),'bytes');
 }
 await writeAttachment(mobileFile,false);
 if(compact)await writeAttachment('Butter-G-'+release+'-Play.html',true);
}
module.exports={build};
if(require.main===module)build(process.argv.slice(2)).catch(e=>{console.error(e);process.exitCode=1;});
