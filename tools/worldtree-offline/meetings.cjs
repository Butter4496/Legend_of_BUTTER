// The launcher's optional rehearsals use the real rooms and their dialogue.
// Each start faces an existing resident. Never add a prop to the campaign.
const path=require('node:path'),assert=require('node:assert/strict');
const visits=[
 ['mistletoe','겨우살이','witch','right'],['eshur','에슈르','bakery','up'],
 ['erpin','에르핀','hub','up'],['posher','포셔','stackroom','up'],
 ['gabia','가비아','gabiaHall','left'],['naia','나이아','lake','up'],
 ['ifrit','이프리트','hearth','right'],['belita','벨리타','witchCourt','up'],
 ['maison','메죵','loomhouse','right'],['sari','사리','loomhouse','up'],
 ['veroo','베루','loomhouse','left'],['garden','안뜰','palaceGarden','right']
];
async function meetings(){
 const {SCENES}=await import('../../worldtree-journey-world.js');
 const {DIRECTIONS}=await import('../../worldtree-world.js');
 const {game,nearby,interact}=await import('../../worldtree-journey.js');
 const {speechLine}=await import('../../worldtree-speech.js');
 const starts={};
 for(const [id,name,scene,face] of visits){
  const garden=id==='garden',kind=garden?'maison':id;
  const person=SCENES[scene].props.find(o=>o.kind===kind);
  const [dx,dy]=DIRECTIONS[face],p={x:person.x-dx,y:person.y-dy};
  const start={v:1,scene,p,face,owned:['staff','bow','sword','rope'],equipped:'staff'};
  if(garden||scene==='loomhouse'){
   start.owned.push('shroud');
   start.veil={stitches:3,hemmed:true,reached:garden,latch:garden};
   if(garden)start.court={inside:true};
  }
  // Three residents also guard dungeon entrances. Their object IDs do not
  // change when the entrance takes precedence over the conversation.
  start.dungeons={cleared:start.owned.filter(item=>item!=='staff')};
  const run=game(start,{campaign:true});
  assert.equal(nearby(run)?.kind,kind,'Cannot reach '+name);
  interact(run);
  assert.equal(speechLine(run.message)?.name,garden?'메죵':name,'Cannot greet '+name);
  starts['talk-'+id]=start;
 }
 return starts;
}
// Use the greeting cel in the launcher, with space for the full head.
// Only the smaller in-game speech bubbles use the close-up.
async function faces(){
 const sharp=require('sharp');
 const {speakerCell}=await import('../../worldtree-speaker-portrait.js');
 const {markNative,nativeCast,nativeName}=await import('../../worldtree-native-cast.js?v=cast382');
 const art={},empty={r:0,g:0,b:0,alpha:0};
 for(const [key,[,naturalWidth,naturalHeight]] of Object.entries(nativeCast))
  art[key]=markNative({naturalWidth,naturalHeight},key);
 const size=96,layers=[],heads={},medals={};
 async function head(id){
  art.conversation={id,at:0};
  const {sheet,unit,row,col,box:[x,y,w]}=speakerCell(id,{scene:'hub',clock:.45},art,'menu');
  const source=path.join(__dirname,'../../assets',nativeCast[nativeName(sheet)][0]);
  return sharp(source).extract({left:col*unit+x,top:row*unit+y,width:w,height:w})
   .resize(size).webp({lossless:true}).toBuffer();
 }
 for(const [i,[id]] of visits.entries()){
  if(id==='garden'){
   for(const [j,who] of ['maison','veroo','sari'].entries()){
    const input=await sharp(heads[who]).resize(53).png().toBuffer();
    layers.push({input,left:i*size+[0,43,21][j],top:[6,6,43][j]});
   }
   continue;
  }
  const input=heads[id]=await head(id);
  layers.push({input,left:i*size,top:0});
 }
 const strip=await sharp({create:{width:visits.length*size,height:size,channels:4,background:empty}})
  .composite(layers).webp({lossless:true}).toBuffer();
 for(const id of ['erpin','neti','ifrit','belita','shady','uros','cart','tailors']){
  const key=id==='cart'?'posher':id;
  medals[id+'.webp']=id==='tailors'?
   await sharp(strip).extract({left:(visits.length-1)*size,top:0,width:size,height:size}).webp({lossless:true}).toBuffer():
   heads[key]??await head(key);
 }
 return {strip,medals};
}
function controls(disposition){
 return visits.map(([id,name],i)=>
  '<button data-start="talk-'+id+'"><span class="guest" style="background-position:'+
  (i*100/(visits.length-1)).toFixed(4)+'% center"></span><span><strong>'+name+'</strong><small>'+
  (id==='erpin'?'딸기 케이크':disposition(id)||(id==='garden'?'궁전 재봉실':'숲길의 동행'))+'</small></span></button>'
 ).join('\n');
}
module.exports={visits,meetings,faces,controls};
