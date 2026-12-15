import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {strata,ledges} from './worldtree-strata.js?v=petal334';
import {environmentScenery} from './worldtree-environment-art.js?v=petal334';
import {materialFill,materialPattern,terrainEdge} from './worldtree-environment-tiles.js?v=petal334';
import {drawWorldObject} from './worldtree-object-ink.js?v=round333';
import {banks,polygon,stroke,rect,sample,sideDoor} from './worldtree-fieldcraft-art.js?v=bloom337';
import {freightLift} from './worldtree-mine.js?v=gather341';
import {hopperFrame} from './worldtree-freight-geometry.js?v=gather341';
import {BOW_TRIAL} from './worldtree-secret-fields.js?v=secrets313';

const T=32,ink='#362b4a',iron='#62668c',brass='#f5ab32';
const plates=['lift','gate','hopper','ore','bucket','brake','gauge','lamp','brace','desk','plate'];
export function foundryPiece(c,art,key,x,foot,scale){
 if(environmentScenery(c,art,key==='lamp'?'hangingLamp':key,x,foot,scale))return;
 const i=plates.indexOf(key),size=Math.round(96*scale);
 drawWorldObject(c,art.foundry,(i%4)*96,(i>>2)*96,96,96,Math.round(x-48*scale),Math.round(foot-85*scale),size,size);
}
const local=(map,x,y)=>map.tiles[y]?.[x]==='.';
const path=(points)=>points.map(([u,v])=>[(u+.5)*T,(v+.5)*T]);
const paths={
 serviceHall:[[[3,12],[6,12],[7,10],[12,10],[17,10],[18,8],[20,7],[21,6]],[[12,10],[12,7]]],
 entry:[[[12,15],[12,12],[12,10],[12,6],[12,2]],[[12,12],[16,12],[19.5,12],[21,11],[21,8]],[[4,9],[8,9],[11,9]]],
 cache:[[[3,12],[7,12],[10,11],[15,11],[19,11],[20,9],[21,7]],[[5,11],[5,10]]],
 gallery:[[[3,8],[5,8],[9,8]],[[13,8],[15,8],[18,8],[20,6],[20,4]]]
};
const equipment={
 serviceHall:[['lamp',6,10,.6],['brace',6,5,.66],['brace',18,5,.66],['lamp',18,9,.6]],
 entry:[['desk',9.0,11.0,.80],['brace',8.2,7.4,.80],['lamp',9.7,6.6,.82],['lamp',15.6,10.25,.78],['brace',13.8,9.9,.79],['gauge',13.12,6.55,.79],['lamp',19.3,7.6,.69]],
 cache:[['lamp',5.75,9.5,.68],['brace',6.7,3.7,.95],['lamp',8.2,3.7,.9],['brace',11.8,2.55,.96],['desk',20.3,4.8,.8],['lamp',19.2,5.5,.84]],
 gallery:[['desk',5.4,5.6,.76],['lamp',7.7,5.6,.83],['brace',13.2,5.4,.8],['lamp',18.45,3.4,.91]]
};
function wear(c,points,width,tone){
 c.save();c.lineJoin='round';c.lineCap='round';stroke(c,path(points),tone,width);c.restore();
}
function gangway(c,left,top,width,height){
 c.save();c.translate(left,top);
 const b=brush(c),vertical=height>width;
 const length=vertical?height:width,across=vertical?width:height,n=Math.round(length/42);
 if(vertical){c.translate(width,0);c.rotate(Math.PI/2);}
 b.box(0,0,length,across,4,'#585068','#503d58',1);
 b.box(.6,1,length-1.2,across-4,3,'#a4b4be');
 const span=(length-1.8)/n,h=across-9;
 for(let i=0;i<n;i++){
  c.save();c.translate(.9+span*i,3.5);
  b.box(0,0,span,h,2.8,i%3===0?'#879bb1':'#93a4b6','#56516d',.81);
  b.box(2,1,span-4,1.45,.72,'#d1dcce');
  b.box(1.3,h-3,span-2.6,2.1,1,'#727b99');
  if(i%3!==1){
   c.save();c.translate(span*.54,h*.48);
   b.path(vertical?'M-4 -7L4 4M-1 -7L3 -2':'M-7 5L4 -4M-2 5L5 0',null,'#f3ffea50',.94);
   c.restore();
  }
  if(i)for(const d of [0,h]){ // Bronze lugs sit on the joint between two plates.
   const y=d?d-1.6:0;
   b.box(-3.5,y-2.65,7,5.3,1.66,'#c18260','#704957',.74);
   b.oval(-.15,y-.36,1.8,1.5,'#ffdb92','#955659',.68);
  }
  c.restore();
 }
 c.restore();
}

// Scuffs sit on the rock face, in the local earth palette.
function rockScuffs(c,edges){
 c.save();const b=brush(c);
 for(const {pts,side,k}of edges){
  if(side===2||k%5)continue;
  const [x,y]=pts[2];
  c.save();c.translate(x+(side===1?-8:6),y+6);
  if(k&1)c.scale(-1,1);
  b.path('M-7 1Q-4 2 1 1L6 -1',null,'#a86c584f',1);
  b.path('M-4 0Q-3 -3 -1 -3Q1 -4 3 -1L2 .4L-2 1Z','#c59370','#ad7865',.57);
  b.path('M-3 -1Q-2 -3 0 -2.5L1 -2',null,'#f3c686',.91);
  b.oval(5,-2,1.6,1.02,'#bd886b',null,0,-.32);
  c.restore();
 }
 c.restore();
}
function lanternPools(c,map,land){
 c.save();c.clip(land.clip);
 for(const [key,col,row] of equipment[map.id]??[]){
  if(key!=='lamp')continue;const x=(col+.5)*T+7,y=(row+.8)*T+15;
  for(const [r,h,col] of [[51,30,'#efd39518'],[35,19,'#f3cc8521'],[19,10,'#ffe2a322']]){
   polygon(c,[[x-r,y+1],[x-r+7,y-h/2],[x-r/2,y-h],[x+4,y-h-1],[x+r*.7,y-h*.63],[x+r,y-1],[x+r*.84,y+h*.55],[x+r*.24,y+h],[x-r*.56,y+h*.72]],col);
  }
 }
 c.restore();
}
export function foundryGround(c,map,art){
 const id=map.id;
 strata(c,art,map,'amethyst');
 const land=banks(c,map,(x,y)=>local(map,x,y),{dark:'#404d51',rock:'#697269',lip:'#a6a18a'},11);
 c.save();c.clip(land.clip);
 rect(c,0,0,800,544,id==='cache'?'#a09e87':id==='gallery'?'#ab9f86':'#b3a58b');
 const material=materialFill(c,art,'foundry');
 const routes=paths[id]??[];
 if(routes.length&&!terrainEdge(c,art,'haul',(q,tone,d)=>{for(const pts of routes)wear(q,pts,49+d,tone);}))for(const pts of routes){
  if(material){wear(c,pts,56,'#ab6b57');wear(c,pts,52,materialPattern(c,art,'dirt'));continue;}
  wear(c,pts,76,id==='cache'?'#9e9e88':'#b5a78c');
  wear(c,pts,50,id==='gallery'?'#b8ab90':'#bcad91');
  wear(c,pts,29,id==='gallery'?'#bbaf94':'#c1b295');
 }
 // A compacted earthen floor bleeds between the repairs. Break up the large areas in clusters.
 if(!material)for(let y=5;y<545;y+=15)for(let x=5;x<800;x+=23){
  const k=sample(x,y);if(k%4>1)continue;
  const a=x+k%17,b=y+(k>>>7)%11;
  stroke(c,[[a-4,b+1],[a-2,b],[a+1,b],[a+4,b-1]],k%5===0?'#9d947f':'#b4a68b');
  if(k%7===0){rect(c,a+7,b+2,3,1,'#d3c09e');rect(c,a-7,b+1,2,1,'#a69a83');}
 }
 rockScuffs(c,land.edges);
 if(id==='cache'){gangway(c,88,324,541,50);gangway(c,600,187,37,170);}
 if(id==='gallery'){gangway(c,104,254,238,41);gangway(c,403,254,172,41);}
 if(id==='entry')gangway(c,382,110,36,212);
 c.restore();ledges(c,map,art,'mine');lanternPools(c,map,land);
 for(const [key,x,y,scale] of equipment[id]??[]){
  const col=Math.floor(x+.5),row=Math.floor(y+.8);
  if(!local(map,col,row))foundryPiece(c,art,key,(x+.5)*T,(y+.8)*T,scale);
 }
}
export function shaftWater(c,map,pit){
 const cache=map.id==='cache',clip=new Path2D();
 for(let y=0;y<map.tiles.length;y++)for(let x=0;x<map.tiles[y].length;x++){
  if(local(map,x,y)&&pit(map.id,{x,y}))clip.rect(x*T,y*T,T,T);
 }
 c.save();c.clip(clip);rect(c,0,0,800,544,cache?'#485459':'#4c686e');
 if(cache){
  // The ore lines are a storey below the working catwalk.
  for(let x=211;x<655;x+=78){
   polygon(c,[[x,240],[x+5,238],[x+40,151],[x+34,145]],'#5d6462');
   rect(c,x,96,5,210,'#525b5e');rect(c,x+1,98,2,194,'#686963');
  }
  for(let y=102;y<312;y+=53){
   stroke(c,[[211,y+6],[276,y+6],[285,y],[621,y]],'#3f4e52',5);
   stroke(c,[[211,y+4],[276,y+4],[285,y-2],[621,y-2]],'#777768',2);
  }
 }else{
  for(let y=155;y<371;y+=11)for(let x=283;x<473;x+=31){
   const k=sample(x,y);if(k%3)continue;const u=x+k%21,v=y+(k>>>9)%9;
   stroke(c,[[u-5,v+1],[u,v],[u+7,v],[u+10,v-1]],k%4===0?'#83a09a':'#617f80');
  }
  stroke(c,[[356,181],[353,212],[365,241],[365,299],[378,318],[382,358]],'#40595e',7);
  stroke(c,[[355,181],[352,212],[364,241],[364,299],[377,318],[381,358]],'#738682',3);
 }
 c.restore();
 for(let y=1;y<map.tiles.length;y++)for(let x=1;x<map.tiles[y].length;x++){
  if(!local(map,x,y)||!pit(map.id,{x,y}))continue;const a=x*T,b=y*T;
  if(!local(map,x,y-1)||!pit(map.id,{x,y:y-1})){
   rect(c,a,b,T,8,'#626d68');rect(c,a,b,T,2,'#a39e86');rect(c,a,b+6,T,2,'#485959');
  }
  if(!local(map,x-1,y)||!pit(map.id,{x:x-1,y})){rect(c,a,b,4,T,'#63756f');rect(c,a,b,1,T,'#b2ad8e');}
  if(!local(map,x+1,y)||!pit(map.id,{x:x+1,y})){rect(c,a+29,b,3,T,'#8a9483');rect(c,a+30,b,1,T,'#c1b497');}
  if(!local(map,x,y+1)||!pit(map.id,{x,y:y+1})){rect(c,a,b+29,T,3,'#c4b491');rect(c,a,b+31,T,1,'#768478');}
 }
}
const underground=new Set(['entry','gallery','cache']);
export function foundryDoor(c,s,art,door,locked){
 if(!door.freight&&!underground.has(s.scene))return false;
 const x=(door.x+.5)*T,y=(door.y+.5)*T;
 if(!door.freight){
  const daylight=door.to==='works';
  if(door.face==='left'||door.face==='right'){
   sideDoor(c,x,y,door.face,locked,{floor:'#8e998a',stone:'#9b7771',edge:'#555d5e',light:'#c5b895',shade:'#404e51'});
   return true;
  }
  c.save();c.translate(x,y);
  for(const d of [-1,1]){
   const xx=d*16,yy=0;
   rect(c,xx-3,yy-16,7,27,'#765e5d');rect(c,xx-2,yy-16,2,24,'#bc8576');
   rect(c,xx-4,yy+8,9,4,'#8e998a');rect(c,xx-3,yy+8,7,1,'#c3bb9b');
  }
  const center=daylight&&!locked?'#b2ab85':'#52625f';
  rect(c,-13,-15,26,25,center);
  if(door.trace){
   // The winch underlay owns the moving shutter. A second set of fixed
   // bars here remained visible after its green lamp and physical opening.
   rect(c,-12,6,24,4,'#8e998a');rect(c,-12,6,24,1,'#c5b895');
  }else{
   for(let i=0;i<5;i++){
    const yy=-11+i*4;
    rect(c,-13,yy,26,2,daylight&&!locked?['#d6c49a','#c5b693','#baa98b','#ad9e81','#9b9481'][i]:'#8a9789');
    rect(c,-12,yy+2,24,1,'#747f74');
   }
  }
  rect(c,-20,-21,40,6,'#866761');rect(c,-19,-21,38,2,'#c79780');
  for(const dx of [-15,-7,5,13])stroke(c,[[dx,-18],[dx+3,-15]],'#b68570',2);
  if(locked&&!door.trace){
   stroke(c,[[-13,-3],[0,0],[13,-3]],'#685d58',3);
   rect(c,-2,-3,5,5,'#c4a270');
  }
  c.restore();return true;
 }
 foundryPiece(c,art,'lift',x,y+11,.76);
 const lift=freightLift(s);
 if(lift<1){
  c.save();c.beginPath();c.rect(x-22,y-19,44,24);c.clip();
  foundryPiece(c,art,'gate',x,y+11-Math.round(26*lift),.76);c.restore();
 }
 const tone=locked?'#ad8472':'#a3c4a8';
 rect(c,x-25,y-18,4,4,tone);rect(c,x-24,y-18,2,1,locked?'#d2ab87':'#e2edbb');
 return true;
}
export function hopperLoad(c,s,art){
 const frame=hopperFrame(),x=frame.cx,y=frame.cy,t=s.cart?.phase==='loading'?Math.min(1,(s.clock-s.cart.since)/.76):0;
 foundryPiece(c,art,'hopper',frame.x,frame.foot,frame.scale);
 if(t){
  for(let i=0;i<5;i++){
   const f=Math.max(0,(t-i*.11)/.46);if(f<=0||f>1)continue;
   const xx=x+((i%3)-1)*3,yy=y-19+f*f*20;
   polygon(c,[[xx-2,yy],[xx,yy-3],[xx+3,yy-1],[xx+2,yy+2]],'#d7b78a','#887a66');
  }
 }
}
export function pressureGate(c,s,art,gate,fraction,latched,open){
 const x=(gate.p.x+.5)*T,y=(gate.p.y+.5)*T,px=(gate.plate.x+.5)*T,py=(gate.plate.y+.5)*T;
 const exposed=s.flashUntil>s.clock;
 const trial=gate.id==='secretBow',cornerY=(BOW_TRIAL.corner.y+.5)*T;
 const pipe=trial?[[px+11,py+3],[px+19,py+3],[px+19,cornerY+12],[x+19,cornerY+12],[x+19,y-4]]:[[px+11,py+3],[px+17,py+3],[px+19,py+1],[px+19,y+9],[x+23,y+5],[x+23,y-4]];
 c.save();const b=brush(c);
 const glass=i=>fraction>(i+.25)/3?latched?'#bfffb1':'#ffe296':'#645065';
 stroke(c,pipe,'#69475c',3.35);stroke(c,pipe,trial?latched?'#93dbad':fraction>0?'#ffcb73':'#c99965':exposed?'#ebc995':'#d5a374',1.93);
 stroke(c,pipe,'#ffefb58c',.73);
 if(!trial)for(let v=py-15;v>y+12;v-=32)b.box(px+16.4,v,5.2,3.1,1.1,'#ebb577','#87545b',.68);
 if(trial)for(const p of [BOW_TRIAL.launch,BOW_TRIAL.corner,BOW_TRIAL.bank]){
  const lx=(p.x+.5)*T+18,ly=(p.y+.5)*T+4;
  b.box(lx-4,ly-10,8,21,3.7,'#c7885e','#593f54',.93);
  b.box(lx-3,ly-9,6,18.7,3,'#ffdc92');
  for(let i=0;i<3;i++)b.oval(lx,ly-5.6+i*6,2.1,2.22,glass(i),'#774354',.85);
 }
 const down=(!s.motion&&s.p.x===gate.plate.x&&s.p.y===gate.plate.y)||latched;
 foundryPiece(c,art,'plate',px,py+11+(down?2:0),.53);
 for(const dx of [-17,16]){
  b.box(x+dx-2,y-13,5,26,2.2,'#b3796d','#644453',.92);
  b.box(x+dx-1.1,y-12,1.18,23,.6,'#ffcc8d');
  b.box(x+dx-3,y+7,7,5,1.6,'#98a893','#534356',.8);
  b.box(x+dx-2,y+7.45,5,1.22,.6,'#fbe3b4');
 }
 // Twin shutters retract into the jambs; their teeth meet at Butter's actual blocked cell.
 for(const side of [-1,1]){
  const reach=open?1+Math.round((1-fraction)*2):15,origin=x+side*15,tip=origin-side*reach;
  polygon(c,[[origin,y-11],[tip,y-11],[tip-side*2,y-7],[tip,y-4],[tip-side*2,y],[tip,y+5],[origin,y+5]],'#778b85',ink);
  stroke(c,[[origin,y-10],[tip,y-10]],'#bfc3a8',2);
  if(reach>6)stroke(c,[[origin-side*3,y-2],[tip+side*2,y-5]],'#97a499',2);
 }
 // Three indicator glasses are on the housing, with an analogue gauge on the next shelf.
 b.box(x-16,y-18,32,6.5,2.9,'#bb8264','#603b53',.93);
 b.box(x-14,y-17.4,28,1.24,.6,'#ffdf96');
 for(let i=0;i<3;i++)b.oval(x-8+i*8,y-14.55,2.3,2,glass(i),'#704158',.78);
 if(!trial){
  const gx=13.62*T,gy=7.35*T,ax=gx+.5,ay=gy-35,angle=-2.72+2.37*fraction;
  stroke(c,[[ax,ay],[ax+Math.cos(angle)*8,ay+Math.sin(angle)*8]],'#a65f57',2);b.oval(ax,ay,1.9,1.9,brass,'#733c53',.73);
 }
 c.restore();
}
