import {lockClick} from './worldtree-device-art.js?v=ink368';
import {courtSconces} from './worldtree-wicks.js?v=promise407';
import {braid,hitch,throwLine,catchPull,chime,castProfile} from './worldtree-tether-art.js?v=ink368';
import {glint as ringLight,unit as clipUnit,out as easePull} from './worldtree-effect-ink.js?v=ink368';
import {frames,hands,model01} from './worldtree-butter-model.js?v=bounce356';
import {combatCell} from './worldtree-butter-combat-poses.js?v=bounce356';
import {BUTTER_WORLD_SIZE} from './worldtree-actor-density.js?v=focus187';
import {HERO_PLANT} from './worldtree-hero-ground.js?v=ground205';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {linedPalm,chaseCord,bindWaist,waist} from './worldtree-link-cord.js?v=synergy392';
import {gatherRadius,hookedPosition} from './worldtree-rope-combat.js?v=gather341';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {fragments} from './worldtree-interior-details.js?v=bloom337';
import {strata} from './worldtree-strata.js?v=petal334';
import {masonryDepth} from './worldtree-room-backdrop.js?v=bloom337';
import {environmentScenery} from './worldtree-environment-art.js?v=petal334';
import {marshPaths} from './worldtree-marsh-paths.js?v=polish373';
import {materialFill} from './worldtree-environment-tiles.js?v=petal334';
import {drawWorldObject,OBJECT_EDGE} from './worldtree-object-ink.js?v=round333';
import {npcFrame,residentPose} from './worldtree-npc-art.js?v=duels295';
import {burntBank} from './worldtree-apothecary-art.js?v=bloom337';
import {mireWater,marshTrees} from './worldtree-mire-art.js?v=gather341';
import {banks,bankRim,craft,rect,polygon,stroke,sample,sideDoor} from './worldtree-fieldcraft-art.js?v=bloom337';
import {twinkle} from './worldtree-journey-scenery.js?v=gather341';
import {movingDecks,DECKS,RING_TRAVEL,HINGE,SHELF_FALL,deckPoint,deckOffset,cleat,ringPoint,ropeTarget,shelfCells} from './worldtree-witch.js?v=gather341';
import {SCENES} from './worldtree-journey-world.js?v=gather341';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {roadVergeAt,roadRuns} from './worldtree-passages.js?v=lane336';
import {ropeLootPosition} from './worldtree-rope-loot.js?v=gather341';

const T=32,TAU=2*Math.PI;
const pos=p=>[(p.x+.5)*T,(p.y+.5)*T];
const ink='#554753',wood='#a78873',pale='#e3c391',pink='#d98176',darkRed='#834c55';
const structures=['house','charred','window','bell','portal','seat','medicine','ghostBell','crooktree','eyeTree','phials','candles'];
export function town(c,art,key,x,feet,scale=1){
 if(key==='crooktree'&&environmentScenery(c,art,'snag',x,feet,scale))return;
 if(environmentScenery(c,art,({house:'herbalist',charred:'ruin',window:'witchWindow',seat:'witchSeat',eyeTree:'watchTree'})[key]??key,x,feet,scale))return;
 const i=structures.indexOf(key),size=Math.round(96*scale);
 drawWorldObject(c,art.town,i%4*96,Math.floor(i/4)*96,96,96,Math.round(x-size/2),Math.round(feet-83*scale),size,size);
}
function oval(c,x,y,rx,ry,fill,edge){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();
 if(edge){c.strokeStyle=edge;c.lineWidth=OBJECT_EDGE;c.lineJoin='round';c.stroke();}
}
const palettes={
 ashmarket:{ground:'#352443',dark:'#3a283f',rock:'#804461',lip:'#ffbf8f',floor:'#ad8e90',joint:'#977a81',light:'#cba599'},
 stackroom:{ground:'#4d4250',dark:'#574853',rock:'#8c726b',lip:'#c4a184',floor:'#b2957b',joint:'#9c806e',light:'#cbae8f'},
 witchCourt:{ground:'#514751',dark:'#62505d',rock:'#8f4b6a',lip:'#c4a49a',floor:'#bb9f9e',joint:'#a88d92',light:'#d0b7a7'},
 belfry:{ground:'#392842',dark:'#60505a',rock:'#957b75',lip:'#c5a58c',floor:'#bda58c',joint:'#a18a7b',light:'#d4bc98'},
 reedgate:{ground:'#728b87',dark:'#5b6c69',rock:'#88917d',lip:'#b6b597',floor:'#acb08d',joint:'#929d83',light:'#c3c5a0',foam:'#b0c4b3'}
};
export const witchScene=id=>Object.hasOwn(palettes,id);
const native=(m,x,y)=>m.tiles[y]?.[x]==='.';
const isDeckCell=(d,x,y)=>d.axis==='x'?y===d.lane&&x>d.a&&x<d.b:x===d.lane&&y>d.a&&y<d.b;
function groundMist(c,id){
 const p=palettes[id];
 if(id==='witchCourt'||id==='stackroom'){masonryDepth(c,'rope');return;}
 rect(c,0,0,800,544,p.ground);
 for(let y=3;y<544;y+=17)for(let x=0;x<800;x+=28){
  const k=sample(x,y);if(k%4>1)continue;const a=x+k%15,b=y+(k>>>4)%11;
  if(id==='reedgate')stroke(c,[[a,b],[a+4,b-1],[a+9+k%7,b-1]],k%2?'#7e9e95':'#527f80');
  else if(k%3===0)stroke(c,[[a-4,b+1],[a,b-1],[a+9,b-2]],id==='ashmarket'?'#695560':'#655763');
 }
 if(id==='ashmarket'||id==='belfry'){
  const bands=id==='ashmarket'?[[254,50,457,214],[500,345,799,372],[154,441,485,507]]:[[0,191,228,244],[502,209,798,258],[94,359,283,397]];
  for(const [x,y,xx,yy] of bands){
   polygon(c,[[x,y+8],[x+31,y],[x+71,y+5],[xx-36,yy-13],[xx,yy],[xx-24,yy+6],[x+38,y+15]],'#725d6a');
   stroke(c,[[x+11,y+8],[x+41,y+5],[x+75,y+12],[xx-24,yy-1]],'#8a6971',2);
  }
 }
}
function flagstone(c,p,w,h){
 for(let row=0;row<h/12;row++){
  const y=row*12,offset=(row%2)*10;
  for(let col=-1;col<w/20;col++){
   const x=col*20+offset,k=sample(col,row);
   if(k%8===0)continue;const bx=k%3,by=(k>>>3)%2;
   polygon(c,[[x+1,y+4+by],[x+5+bx,y+1],[x+15,y+1],[x+19,y+3],[x+18,y+8],[x+13,y+10],[x+4,y+10],[x,y+7]],k%4?p.floor:p===palettes.witchCourt?'#c1a5a1':'#b39a94');
   if(k%5!==0)stroke(c,[[x+1,y+7],[x+4,y+10],[x+13,y+10]],p.joint);
  }
 }
}
function woodFloor(c,p){
 for(let row=0;row<50;row++){
  const y=row*11;rect(c,0,y,800,1,p.joint);rect(c,0,y+1,800,1,p.light);
  for(let x=(row%3)*15-45;x<800;x+=45){
   const k=sample(x,row);rect(c,x,y+1,1,10,p.joint);
   if(k%3===1)stroke(c,[[x+8,y+6],[x+13,y+5],[x+18,y+5],[x+21,y+6]],p.light);
  }
 }
}
function carpet(c,points,width,fill,border){
 c.save();c.lineCap='butt';c.lineJoin='round';
 stroke(c,points,'#80636e',width+4);stroke(c,points,border,width+2);stroke(c,points,fill,width-2);
 c.restore();
}
function lobby(c,x,y,w,h){
 polygon(c,[[x,y+6],[x+5,y],[x+w-6,y],[x+w,y+6],[x+w,y+h-5],[x+w-6,y+h],[x+5,y+h],[x,y+h-4]],'#8f6c7c','#735b6a');
 rect(c,x+4,y+3,w-8,2,'#d9b78e');rect(c,x+4,y+h-5,w-8,2,'#c39986');
 for(let u=x+10;u<x+w-4;u+=15){polygon(c,[[u,y+6],[u+3,y+9],[u,y+12],[u-3,y+9]],'#c7a292');}
}
function wetRoad(c,pts,width,art){
 marshPaths(c,art,[[width,pts.map(([x,y])=>pos({x,y}))]]);
}
function surface(c,map,art){
 const id=map.id,p=palettes[id],decks=movingDecks(id);
 const gaps=id==='stackroom'?[...shelfCells('up'),...shelfCells('right')]:[];
 const land=(x,y)=>native(map,x,y)&&!decks.some(d=>isDeckCell(d,x,y))&&!gaps.some(q=>q.x===x&&q.y===y);
 const openings=map.exits.filter(e=>e.road);
 const shore=banks(c,map,land,p,id==='reedgate'?6:11,openings);c.save();c.clip(shore.clip);rect(c,0,0,800,544,p.floor);
 const material=materialFill(c,art,id==='stackroom'||id==='belfry'?'wood':id==='reedgate'?'wetGrass':'archive');
 if(!material){if(id==='stackroom'||id==='belfry')woodFloor(c,p);else if(id!=='reedgate')flagstone(c,p,800,544);}
 if(id==='witchCourt'){
  carpet(c,[[110,337],[247,337],[247,259],[485,259],[485,189]],36,'#9e396c','#ffc86a');
  carpet(c,[[488,260],[693,260]],24,'#ab4879','#f5bf64');
  lobby(c,420,147,124,72);
 }
 if(id==='ashmarket'){
  for(const [x,y,s] of [[104,322,1],[173,218,.72],[142,362,.9],[636,250,1],[420,359,.8]]){
   c.save();c.translate(x,y);c.scale(s,s);
   polygon(c,[[-27,3],[-13,-4],[4,-6],[13,-3],[22,-3],[28,1],[15,5],[1,6],[-14,7]],'#968087');
   for(let i=0;i<4;i++)stroke(c,[[-15+i*6,2-i%2],[-10+i*6,-i%2],[-7+i*6,-i%2]],'#826d78');c.restore();
  }
 }
 if(id==='reedgate'){
  for(const [from,to] of roadRuns(map)){
   if(to[0]<0)wetRoad(c,[[9,8],[7,9],[5,10],from,to],34,art);
   else wetRoad(c,[[15,8],[17,8],[19,7],[21,7],from,to],30,art);
  }
  for(let y=0;y<544;y+=15)for(let x=0;x<800;x+=21){
   const k=sample(x,y);if(k%4>1)continue;const a=x+k%10,b=y+(k>>>5)%8;
   stroke(c,[[a-3,b],[a-2,b-3],[a,b-1],[a+2,b-5]],'#899c82');if(k%7===0)rect(c,a+2,b-5,2,2,'#d5cba7');
  }
 }
 c.restore();bankRim(c,shore,p.light);
 if(id==='stackroom'||id==='witchCourt'){
  for(let y=0;y<map.tiles.length;y++)for(let x=0;x<map.tiles[y].length;x++){
   if(!land(x,y)||land(x,y-1)||gaps.some(q=>q.x===x&&Math.abs(q.y-y)<=1))continue;
   const a=x*T,b=y*T;rect(c,a,b-25,T,25,id==='stackroom'?'#7e4559':'#b66480');rect(c,a,b-27,T,3,'#3e274c');
   rect(c,a,b-24,T,2,id==='stackroom'?'#bc9783':'#ffc592');rect(c,a,b-5,T,5,id==='stackroom'?'#785f5c':'#83486c');rect(c,a,b-5,T,1,'#d9b494');
   if(x%2===0){rect(c,a+3,b-23,4,20,'#674060');rect(c,a+4,b-23,2,19,'#eca96d');}
  }
 }
 if(id==='stackroom')for(const [x,y] of [[166,188],[217,187],[260,188],[450,188],[498,188],[555,154],[657,124],[292,91],[337,91],[379,91]]){
  craft(c,art,'bookbay',x,y,.9);
 }
 if(id==='witchCourt'){
  town(c,art,'phials',358,139,.75);town(c,art,'phials',596,139,.74);
  town(c,art,'candles',491,103,.93);
  for(const x of [423,484,548])town(c,art,'window',x,125,.85);
  for(const [x,y] of [[363,188],[574,213],[247,188],[619,215]])craft(c,art,'witchBanner',x,y,1);
  town(c,art,'seat',475,130,.86);
  for(const x of courtSconces)craft(c,art,'sconce',x,149,.92);
 }
}
function terrace(c,x,y,w){
 polygon(c,[[x-w,y-4],[x-w+8,y-10],[x-w*.45,y-14],[x+w*.55,y-12],[x+w-1,y-7],[x+w,y+7],[x+w*.56,y+14],[x-w*.42,y+13],[x-w+2,y+7]],'#75616d','#584c5b');
 polygon(c,[[x-w,y-5],[x-w+7,y-11],[x-w*.45,y-15],[x+w*.55,y-13],[x+w,y-7],[x+w*.75,y],[x+w*.2,y+3],[x-w*.48,y+2]],'#96808a','#745f6f');
 stroke(c,[[x-w+4,y-9],[x-w*.45,y-14],[x+w*.48,y-13]],'#af9397',2);
 for(let k=-w+9;k<w-5;k+=15)stroke(c,[[x+k,y+4],[x+k-2,y+8],[x+k,y+10]],'#625560');
}
function canal(c,near,far){
 const a=near,b=far;
 const banks=[[a-28,-7],[b+20,-7],[b+9,73],[b+13,136],[b-3,210],[b,294],[b+6,357],[b+3,411],[b+31,550],
  [a-21,550],[a+5,433],[a-4,367],[a+5,291],[a-2,208],[a+7,149],[a-8,78]];
 polygon(c,banks,'#332547','#6e4764');
 c.save();const path=new Path2D();path.moveTo(...banks[0]);for(const q of banks.slice(1))path.lineTo(...q);path.closePath();c.clip(path);
 for(let y=7;y<544;y+=13)for(let x=a-23;x<b+27;x+=29){
  const k=sample(x,y);if(k%3===0)continue;const xx=x+k%8,yy=y+(k>>>3)%7;
  stroke(c,[[xx,yy+1],[xx+4,yy],[xx+10+(k>>>6)%5,yy]],k%2?'#61546b':'#6b576b');
 }
 for(const y of [120,259,362,432]){stroke(c,[[a+4,y+2],[a+16,y],[a+26,y+2]],'#897080',2);stroke(c,[[b-24,y+30],[b-14,y+29],[b-8,y+30]],'#806b79');}
 // Broken strokes carry the last warm windows onto the dark canal.
 for(const [xx,y] of [[a+18,170],[b-23,340],[a+9,400]]){
  for(let i=0;i<6;i++){
   const k=sample(xx,i),w=4+(k%12)*(1-i/8),off=(k%8)-4;
   stroke(c,[[xx+off-w,y+i*4],[xx+off-2,y+i*4-1],[xx+off+w,y+i*4]],i<2?'#a37e82':'#7d6379',i%3===0?2:1);
  }
 }
 c.restore();
}
function cityPavement(c){
 masonryDepth(c,'rope');
 canal(c,257,383);canal(c,480,603);
 for(const [x,y,w] of [[126,165,63],[385,127,52],[541,198,56],[77,415,66],[684,414,74]]){
  stroke(c,[[x-w,y],[x-w*.5,y-6],[x+3,y-5],[x+w*.48,y-11],[x+w,y-8]],'#675a69',6);
  stroke(c,[[x-w,y-2],[x-w*.5,y-8],[x+3,y-7],[x+w*.48,y-13],[x+w,y-10]],'#9d8590',2);
 }
}
function paneledWall(c,x,y,w,h,warm=false){
 const edge=warm?'#67535c':'#625462',beam=warm?'#927369':'#8f7581',high=warm?'#b5937c':'#b59394';
 polygon(c,[[x,y],[x+w,y],[x+w,y+h-2],[x+w-5,y+h+2],[x+6,y+h+2],[x,y+h-3]],warm?'#796369':'#7f6b79',edge);
 for(let u=x+6;u<x+w-14;u+=30){
  rect(c,u,y+4,24,h-10,edge);rect(c,u+2,y+6,20,h-14,warm?'#886d6a':'#917987');
  stroke(c,[[u+4,y+h-10],[u+4,y+15],[u+11,y+9],[u+18,y+15],[u+18,y+h-10]],warm?'#796364':'#816c7c');
 }
 rect(c,x-2,y-3,w+4,6,beam);rect(c,x-1,y-3,w+2,2,high);
 rect(c,x,y+h-6,w,7,beam);rect(c,x,y+h-6,w,2,high);
 for(let u=x+2;u<x+w;u+=58){rect(c,u,y,5,h,edge);rect(c,u+1,y,2,h,beam);}
}
function backHall(c,art,id){
 if(id==='stackroom'){
  // The shelves wrap a damaged upper storey. Charred joists still span the shaft below.
  for(const [x,y,w,h] of [[100,141,208,49],[247,50,172,47],[422,134,146,56],[547,69,152,55]])paneledWall(c,x,y,w,h,true);
  for(const [x,y] of [[115,179],[148,180],[586,115],[630,114],[285,90],[337,89]])craft(c,art,'bookbay',x,y,.75);
  for(const [x,y] of [[319,320],[332,232],[356,192],[400,317]]){
   stroke(c,[[x-14,y+12],[x-8,y+8],[x+12,y-10]],'#453e4c',5);stroke(c,[[x-14,y+10],[x-8,y+6],[x+12,y-12]],'#89716b',3);
  }
 }else{
  paneledWall(c,326,54,296,75);paneledWall(c,94,200,170,54);paneledWall(c,624,138,103,78);
  const arch=[[315,67],[341,58],[364,58],[391,48],[429,48],[471,28],[485,23],[502,32],[534,46],[572,51],[601,63],[628,68]];
  stroke(c,arch,'#584b5a',10);stroke(c,arch.map(([x,y])=>[x,y-2]),'#a78b92',5);stroke(c,arch.map(([x,y])=>[x,y-4]),'#c5a395',2);
  for(const x of [338,388,569,605]){
   polygon(c,[[x,61],[x+16,62],[x+15,91],[x+10,111],[x+5,115],[x+1,104]],'#8e6378','#70556a');
   stroke(c,[[x+4,62],[x+5,87],[x+7,102]],'#bb8895',2);
   stroke(c,[[x+2,90],[x+13,94]],'#c4a081',2);
  }
 }
}
function townBackdrop(c,map,art){
 if(map.id==='ashmarket'){
  cityPavement(c);
  burntBank(c,art,map.id);
 }else if(map.id==='belfry'){
  for(const [x,y,w] of [[65,159,109],[196,126,88],[604,147,119],[729,174,97],[153,388,156],[655,369,145]])terrace(c,x,y,w);
  burntBank(c,art,map.id);
 }else if(map.id==='witchCourt'||map.id==='stackroom'){
  backHall(c,art,map.id);

 }
}
function rails(c,x,y,vertical){
 c.save();c.translate(x,y);if(vertical)c.rotate(Math.PI/2);
 for(const k of [-10,10]){
  rect(c,-5,k-2,10,4,'#716461');rect(c,-5,k-2,10,1,'#c7a17b');rect(c,1,k-1,2,2,'#efcf91');
 }c.restore();
}
export function witchFloor(c,map,art){
 if(map.id==='reedgate')mireWater(c,map,art);else{if(map.id==='belfry')strata(c,art,map,'shale');else if(map.id!=='ashmarket')groundMist(c,map.id);townBackdrop(c,map,art);}
 surface(c,map,art);
 if(map.id==='ashmarket'||map.id==='belfry'){
  for(const [v,row] of map.tiles.entries())for(let u=1;u<row.length-1;u++){
   if(row[u]!=='.'||map.tiles[v+1]?.[u]==='.'||sample(u,v)%3!==1)continue;
   if(map.exits.some(e=>Math.abs(e.x-u)+Math.abs(e.y-v)<2))continue;
   // Give adjacent chips a different silhouette without changing the edge.
   const n=sample(v,u),near=row[u-1]==='.'&&map.tiles[v+1]?.[u-1]!=='.'&&sample(u-1,v)%3===1;
   c.save();c.translate(u*32+10+(n>>>21)%11,v*32+32+(n>>>6)%5);
   if(u%2)c.scale(-1,1);
   fragments(c,0,0,near?.21+(n>>>12)%4*.04:.42+(n>>>12)%5*.043);
   c.restore();
  }
 }
 if(map.id==='reedgate')marshTrees(c,map,art);
 if(map.id==='belfry'){
  c.save();c.translate(0,-65);
  for(const x of [336,457]){
   rect(c,x,101,10,100,'#715e66');rect(c,x+2,102,3,97,'#a88778');rect(c,x-2,195,15,7,'#8d726b');rect(c,x,195,11,2,'#cead8b');
  }
  polygon(c,[[326,104],[342,93],[392,74],[411,75],[461,93],[476,102],[472,110],[462,107],[395,91],[336,112]],'#93758b','#624f62');
  stroke(c,[[330,104],[350,94],[394,78],[411,80],[467,101]],'#ccb09b',3);
  c.restore();
 }
 if(map.id==='stackroom'){
  for(const [direction,cells] of [['right',shelfCells('right')],['up',shelfCells('up')]]){
   const end=cells.at(-1),[x,y]=pos(end),dx=direction==='right'?1:0,dy=direction==='up'?-1:0;
   rails(c,x+dx*20,y+dy*20,!!dy);
  }
  const [x,y]=pos(HINGE);oval(c,x,y+3,17,8,'#806b64','#65545b');oval(c,x,y+1,12,5,'#b79878','#79645f');
 }
 for(const deck of movingDecks(map.id))for(const end of ['low','high']){
  const post=cleat(deck,end),[x,y]=pos(post);
  rails(c,x,y,deck.axis==='y');
  c.save();c.translate(x,y);if(deck.axis==='y')c.rotate(Math.PI/2);
  rect(c,-7,-3,14,7,'#957c68');rect(c,-5,-3,10,2,'#e0ba83');stroke(c,[[-4,0],[-4,3],[0,5],[4,3],[4,0]],'#e2b879',2);c.restore();
 }
}
// A pair of small bells distinguishes this stair from the market and
// the hidden gallery. The same bells appear on the receiving lock.
export function bellPair(c,x,y,big,small,scale=1,swing=0){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const b=brush(c);
 b.path('M-12 -5Q0 -9 12 -5',null,'#6c4150',2.1);
 b.path('M-11 -5Q0 -8 11 -5',null,'#eeb574',.88);
 for(const [side,lit] of [[-1,big],[1,small]]){
  c.save();c.translate(side*6,-6);c.rotate(swing*side);
  if(side===1)c.scale(.83,.83);
  b.oval(0,0,1.7,2.2,lit?'#ffdda1':'#ad8991',ink,.82);
  b.oval(0,10.5,1.8,2,lit?'#ffc467':'#a1838c',ink,.9);
  b.path('M-5 9C-2 6 -6 1 0 1C6 1 2 6 5 9Q0 11 -5 9Z',lit?'#ffce62':'#98808a',ink,1);
  b.path('M-2 6Q-2 2 0 3',null,lit?'#fffabe':'#e3c7be',1.4);
  b.path('M-4 8Q0 9 4 8',null,lit?'#c97b43':'#705262',1);
  c.restore();
 }
 c.restore();
}
function bellStair(c,s,x,y,down,locked,quiet){
 c.save();c.translate(x,y);
 const b=brush(c),note=s.events.findLast(e=>e.type==='knot'),age=note?s.clock-note.t:2;
 const swing=quiet||age>1.6?0:Math.sin(age*17)*.34*(1-age/1.6);
 b.oval(0,10,20,6,'#33253849');
 b.box(-16,down?-6:-25,32,down?21:38,6,'#493748','#67415b',1.25);
 if(!down){
  b.path('M-18 -5L-18 -18Q-17 -30 0 -33Q17 -30 18 -18L18 -5L13 -5L13 -18Q0 -36 -13 -18L-13 -5Z','#9f7b84',ink,1.1);
  b.path('M-17 -21Q0 -40 17 -21',null,'#f2c085',1.4);
 }
 for(let i=0;i<4;i++){
  const w=down?14-i:11+i;
  b.box(-w,-5+i*4.7,w*2,4.9,1.4,['#755968','#a87878','#bf926f','#ebbc87'][down?3-i:i],ink,.9);
  b.box(-w+1,-5+i*4.7,2*w-2,1,.4,'#ffdeae');
 }
 for(const side of [-1,1]){
  b.box(side*16-3,down?-10:-16,6,down?24:29,2,'#8d6676',ink,1.1);
  b.box(side*16-4,down?-11:-16,8,6,1.8,'#6eb8a0','#67465a',1);
  b.box(side*16-4,7,8,5,1,'#e3b46f','#67465a',.9);
 }
 if(locked){
  b.path('M-16 0Q0 9 16 0',null,'#664451',3.2);
  b.path('M-16 0Q0 9 16 0',null,'#ffc56a',1.4);
  b.box(-3.4,2,6.8,6,1.8,'#ffcb71','#654656',1);
 }
 bellPair(c,0,down?-10:-21,s.witch.ties.has('bell'),s.witch.ties.has('reeds'),1,swing);
 c.restore();
}
export function witchDoor(c,s,art,door,locked){
 if(door.bellStair){
  bellStair(c,s,...pos(door),door.face==='down',locked,art.actorQuiet);
  return true;
 }
 if(!witchScene(s.scene)&&!(s.scene==='refuge'&&door.to==='ashmarket'))return false;
 const [x,y]=pos(door),marsh=s.scene==='reedgate';
 if(!marsh&&(door.face==='left'||door.face==='right')){
  sideDoor(c,x,y,door.face,locked,{floor:'#ae9380',stone:'#a48a80',edge:'#725d65',light:'#d2af8e',shade:'#594e59'});
  return true;
 }
 if(door.face==='up'&&(door.to==='stackroom'||door.to==='witchCourt'||s.scene==='belfry')){
  polygon(c,[[x-17,y+9],[x-16,y-8],[x-12,y-18],[x-3,y-25],[x+5,y-24],[x+15,y-14],[x+17,y+9]],'#554652');
  town(c,art,'portal',x,y+13,.72);
 }else if(marsh){
  const map=SCENES[s.scene],[dx,dy]=DIRECTIONS[door.face],across=[-dy,dx];
  for(const side of [-1,1]){
   const verge={x:door.x+across[0]*side,y:door.y+across[1]*side};
   const half=(roadVergeAt(map,verge)===door?1.5:.5)*T+12;
   // Frame the actual exit and its allowed verge, beyond the threshold cell.
   // This upright artwork rises 22px above its foot at the existing scale;
   // keep the lower post's whole silhouette clear of the walking lane too.
   const rise=across[1]*side>0?22:0;
   craft(c,art,'mooring',x+dx*(T/2+4)+across[0]*side*half,y+dy*(T/2+4)+across[1]*side*half+rise,.53);
  }
  stroke(c,[[x-14,y+3],[x-5,y+1],[x+4,y+1]],'#b6a687',2);return true;
 }else{
  for(const side of [-1,1]){rect(c,x+side*15-2,y-8,5,20,'#79646a');rect(c,x+side*15-1,y-8,2,17,'#b69b89');}
 }
 for(let i=0;i<3;i++){rect(c,x-10-i,y-2+i*4,20+2*i,3,['#816d70','#a28a7d','#c1a98d'][i]);}
 if(locked){stroke(c,[[x-14,y],[x-5,y+3],[x+5,y+3],[x+14,y]],'#88695d',2);rect(c,x-1,y+2,4,4,'#d5aa74');}
 return true;
}
function plank(c,deck,offset,wet){
 const len=(deck.b-deck.a-.82)*T,mid=(deck.b+deck.a)/2;
 const [x,y]=pos(deckPoint(deck,mid,deck.lane+offset));c.save();c.translate(x,y);if(deck.axis==='y')c.rotate(Math.PI/2);
 const l=-Math.round(len/2);
 const b=brush(c);
 b.box(l,-12,len,27,2,'#392844');
 for(let i=0;i<len;i+=10){
  const a=l+i,w=Math.min(9.8,len-i),k=sample(i,6);
  b.box(a,-11,w,24,1.5,wet?k%2?'#996957':'#89665d':k%2?'#c27d50':'#ac6552','#603748',1.2);
  b.box(a+1,-10,w*.38,20,1,wet?'#bc9268':'#e29560');
  if(k%3===0)b.oval(a+5,3,1.1,3,'#72404a');
 }
 const steps=Math.ceil(len/40);
 for(const yy of [-13,10]){
  for(let j=0;j<steps;j++){
   const a=l+j*len/steps,w=len/steps;
   c.beginPath();c.moveTo(a,yy);c.quadraticCurveTo(a+w/2,yy+5,a+w,yy);
   c.strokeStyle='#482f45';c.lineWidth=4;c.stroke();
   c.strokeStyle=wet?'#e5b579':'#b6a7a7';c.lineWidth=1.9;c.stroke();
  }
  for(let j=0;j<=steps;j++){
   const a=l+j*len/steps;
   b.box(a-2.5,yy-3,5,8,1.4,wet?'#986045':'#786478','#513448',1.2);
   b.oval(a,yy-3,3,1.8,wet?'#f0c680':'#d4c8b8','#513448');
  }
 }
 c.restore();
}
export function movingSpan(c,s,deck,quiet=false){
 const tied=s.witch.ties.has(deck.id),wet=deck.scene==='reedgate',target=s.owned.includes('rope')?ropeTarget(s):null;
 if(!tied){
  for(const u of [deck.a+.75,deck.b-.75]){
   const [x,y]=pos(deckPoint(deck,u,deck.lane-deck.travel-.22)),[xx,yy]=pos(deckPoint(deck,u,deck.lane+deck.travel+.22));
   stroke(c,[[x,y],[xx,yy]],wet?'#6b8a81':'#71636d',2);if(deck.axis==='y'){rect(c,x-2,y-3,3,6,'#9d8173');rect(c,xx,yy-3,3,6,'#9d8173');}
   else{rect(c,x-3,y-2,6,3,'#9d8173');rect(c,xx-3,yy,6,3,'#9d8173');}
  }
 }
 const knot=tied?s.events.findLast(e=>e.type==='knot'&&e.id===deck.id):null,age=knot?s.clock-knot.t:1;
 // Finish the last inches of a fast pull instead of snapping the
 // whole span sideways on the frame the second input ties it down.
 const offset=knot?.offset&&age<.14?knot.offset*(1-easePull(age/.14)):deckOffset(s,deck);
 c.save();if(!quiet&&age<.38)c.translate(0,Math.round(Math.sin(age/.38*Math.PI*2)*2.4*(1-age/.38)));
 plank(c,deck,offset,wet);c.restore();
 for(const end of ['low','high']){
  const [x,y]=pos(ringPoint(s,deck,end,offset)),[px,py]=pos(cleat(deck,end));
  if(s.tether?.id===deck.id&&s.tether.end===end&&s.clock-s.tether.t>=RING_TRAVEL){
   oval(c,px,py+2,9,5,'#e8c68d33','#f3d69b');
   stroke(c,[[px-5,py-4],[px,py-7],[px+5,py-4]],'#ffe8a8',1.5);
  }
  if(tied){
   braid(c,x,y,px,py,age<.22&&!quiet?6*(1-age/.22):1);
   hitch(c,px,py,4.5,true);
   if(knot&&age<.62){
    catchPull(c,x,y,age,quiet);
    chime(c,px,py,age,quiet);
   }
  }
  const glow=target?.deck===deck&&target.end===end&&target.aligned&&!s.tether;
  if(glow){
   // Keep the existing catch window and physical ring centre. A contrasting
   // rim stays readable on the planks and at the smaller touch-screen scale.
   c.save();c.beginPath();c.ellipse(x,y-1,7.5,5.5,0,0,TAU);
   c.strokeStyle=ink;c.lineWidth=3;c.stroke();
   c.strokeStyle='#fff5d5';c.lineWidth=1.5;c.stroke();c.restore();
  }
  oval(c,x,y,5,4,ink);oval(c,x,y-1,4,3,glow?'#ffe8a8':'#caa87b');oval(c,x,y-1,2,1.5,'#766665');
  if(glow)ringLight(c,x-6,y-7,3.7);
  if(s.tether?.id===deck.id&&s.tether.end===end){
   const at=s.clock-s.tether.t;
   catchPull(c,x,y,at-RING_TRAVEL,quiet);
  }
 }
}
function foldingShelf(c,s,quiet){
 const [x,y]=pos(HINGE),angle={standing:[0,-52],up:[0,-80],right:[80,-2]},event=s.events.findLast(e=>e.type==='tip');
 let [dx,dy]=angle[s.witch.shelf],u=s.witch.shelf==='standing'?0:1;
 if(event){
  const t=Math.min(1,(s.clock-event.t)/SHELF_FALL),v=t*t*(3-2*t),[ax,ay]=angle[event.from];
  dx=ax+(dx-ax)*v;dy=ay+(dy-ay)*v-Math.sin(t*Math.PI)*8;
  u=(event.from==='standing'?0:1)*(1-v)+u*v;
 }
 const len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
 const at=(w,h)=>[x+w*nx+h*dx,y+w*ny+h*dy];
 const quad=(l,b,r,t,col,border)=>polygon(c,[at(l,b),at(l,t),at(r,t),at(r,b)],col,border);
 quad(-14,-.05,14,1.02,'#78615c',ink);quad(-11,0,11,.96,'#6b5559','#795f5d');
 for(let row=0;row<4;row++){
  const from=.06+row*.23,to=from+.16;
  for(let i=0;i<5;i++){
   const left=-10+i*4.2,top=to-(sample(i,row)%3)*.017;
   quad(left,from,left+3.3,top,['#a28c78','#b29284','#899a88','#a28292'][(row+i)%4]);
  }
  quad(-12,to,12,to+.045,u>.5?'#c1a183':'#ba9576');
 }
 for(const side of [-1,1]){
  quad(side*12-.8,0,side*12+1.4,1,'#caa681');
  oval(c,x+side*11,y+2,3,3,'#927763','#5c5056');
 }
 const landed=s.events.findLast(e=>e.type==='shelfLand'),age=landed?s.clock-landed.t:1;
 if(age>=0&&age<.4){
  const [px,py]=pos(landed.at);
  c.save();c.translate(px,py);
  if(landed.face==='right')c.rotate(Math.PI/2);
  lockClick(c,0,0,age,quiet,true,13);c.restore();
 }
}
export function witchUnder(c,s,art,quiet=false){
 if(!witchScene(s.scene)&&s.scene!=='secretRope')return;
 for(const deck of movingDecks(s.scene))movingSpan(c,s,deck,quiet);
 if(s.scene==='stackroom')foldingShelf(c,s,quiet);
 if(s.scene==='belfry'){
  const note=s.events.findLast(e=>e.type==='knot'),age=note?s.clock-note.t:8;
  c.save();c.translate(399,21);
  chime(c,0,46,age,quiet);
  if(!quiet)c.rotate(age<1.5?Math.sin(age*14)*.16*(1-age/1.5):Math.sin(s.clock*1.35)*.018);
  stroke(c,[[0,0],[0,23]],'#75635f',3);town(c,art,'bell',0,62,1.05);c.restore();
 }
 const ash=s.scene==='ashmarket',wet=s.scene==='reedgate';
 if(ash||wet)for(let i=0;i<13;i++){
  const u=(s.clock*(wet?.11:.17)+i*.137)%1,base=sample(i,7),x=50+base%720+Math.sin(i+u*4)*6,y=45+(base>>>9)%415-u*14;
  if(u>.13&&u<.8)rect(c,x,y,2,wet&&i%3===0?2:1,wet?'#c7d1a1':'#c29e94');
 }
}
export function witchPerson(c,s,art,o,x,y,face,treasure,quiet=false){
 if(o.kind==='hinge')return true;
 if(o.kind==='medicine'){town(c,art,'medicine',x,y,.84);return true;}
 if(o.kind==='bellNotice'){craft(c,art,'nightdesk',x,y,.85);return true;}
 if(o.kind==='ghostBell'){
  const e=s.events.findLast(e=>e.type==='chime'),t=e?s.clock-e.t:2;
  chime(c,x,y-15,t,quiet);c.save();c.translate(x,y);if(!quiet&&t<.65)c.rotate(Math.sin(t*21)*.035*(1-t/.65));town(c,art,'ghostBell',0,0,1);c.restore();
  if(s.expedition&&!s.witch.ring)bellPair(c,x,y-35,s.witch.ties.has('bell'),s.witch.ties.has('reeds'),.88);
  return true;
 }
 if(o.kind!=='belita'&&o.kind!=='posher')return false;
 const pose=residentPose(o.kind,s.clock);
 const carries=o.kind==='belita'&&!s.owned.includes('rope'),dx=face==='left'?-9:9;
 if(carries&&face==='up')treasure(c,art,'rope',x+dx,y-9,20);
 npcFrame(c,art,o.kind,x,y,face,null,46,s.clock);
 if(carries&&face!=='up')treasure(c,art,'rope',x+dx,y-8+(pose===2?-2:0),20);
 return true;
}
// The loop sweeps the ground behind the actors. Only the small knots pass
// over their bodies, so a pull from behind never draws across Butter's face.
function ropeGrip(s,p,design){
 const pose=combatCell(s),face=s.hook?.face??s.face;
 const point=groundPixel(p);
 if(pose?.action==='hook'){
  const hand=hands(face,frames.hook+pose.frame,design),k=BUTTER_WORLD_SIZE/model01.unit;
  return [Math.round(point.x-model01.center*k)+hand.x*k,Math.round(point.y+HERO_PLANT-model01.foot*k)+(hand.y+4)*k];
 }
 const [dx,dy]=DIRECTIONS[face],[x,y]=pos(p);
 return [x+dx*12,y-2+dy*10];
}
export function gatherUnder(c,s,p,quiet,design){
 const h=s.hook,miss=!h&&s.events.findLast(e=>e.type==='throwRope'&&e.sweep);
 if(!h&&(!miss||s.clock-miss.t>.28))return;
 const [x,y]=pos(h?.home??miss.at),time=s.clock-(h?.start??miss.t);
 const travel=h?.castTime??.11,extend=clipUnit(time/travel);
 const pull=clipUnit((time-travel)/((h?h.end-h.start:.28)-travel));
 c.save();
 if(!h){
  // Only a missed sweep needs to show the reach of the cast.
  const r=gatherRadius(s)*T*(quiet?1:1-(1-extend)**2)*(quiet?1:1-.84*pull*pull);
  c.globalAlpha*=(quiet?.52:.78)*(1-pull);
  c.beginPath();c.arc(x,y,r,0,TAU);
  c.strokeStyle='#884831';c.lineWidth=2.25;c.stroke();
  c.strokeStyle='#ffdf8d';c.lineWidth=1.12;c.stroke();
  if(!quiet)for(let i=0;i<3;i++){
   const a=i*TAU/3+time*3;
   ringLight(c,x+r*Math.cos(a),y+r*Math.sin(a),3.3);
  }
 }else{
  const [sx,sy]=ropeGrip(s,h.home,design);
  c.globalAlpha=.96;
  for(const line of h.lines){
   const at=hookedPosition(line,s.clock),tip=waist(at,line.drone,s.clock,quiet);
   const dx=tip.x-sx,dy=tip.y-sy,arc=castProfile(dx,dy,extend,time-travel,Math.sign(dx)||1,quiet);
   const tx=sx+dx*extend+arc.x,ty=sy+dy*extend+arc.y;
   const sag=quiet?0:Math.min(4,Math.hypot(tx-sx,ty-sy)*.046)*(1-pull);
   if(line.lined||h.reel?.has(line.id))chaseCord(c,sx,sy,tx,ty,time,pull,line.lined,quiet,arc.bias);
   else braid(c,sx,sy,tx,ty,sag+arc.sag,arc.sway,arc.bias);
  }
 }
 c.restore();
}
export function lineInHand(c,s,p,quiet=false,design,palm){
 const hook=s.hook;
 if(hook){
  if(s.clock<hook.start+hook.castTime)return;
  c.save();
  for(const line of hook.lines){
   const {x,y}=waist(hookedPosition(line,s.clock),line.drone,s.clock,quiet);
   bindWaist(c,x,y,line.lined?'silk':hook.reel?.has(line.id)?'reel':'cord',s.clock-hook.start-hook.castTime,quiet);
  }
  c.restore();return;
 }
 if(s.lining)linedPalm(c,palm,s.face,s.clock-s.lining.start,s.lining.until-s.clock,quiet);
 const tied=s.events.findLast(e=>e.type==='relicRay'||e.type==='relicTied');
 if(tied&&s.clock-tied.t<tied.life){
  const age=s.clock-tied.t,[tx,y]=pos(tied.at),ty=y-10;
  if(age<.23){
   const [sx,sy]=palm??ropeGrip(s,p,design);
   // These locks engage on use, so the line reaches the ring on the
   // contact frame. Only the slack travels down it after the catch.
   c.save();c.globalAlpha*=clipUnit((.23-age)/.075);
   throwLine(c,p,sx,sy,tx,ty,1,quiet?2:1+4*(1-easePull(age/.19)),true,age,quiet);c.restore();
  }
  catchPull(c,tx,ty,age,quiet);
  return;
 }
 const cast=s.events.findLast(e=>e.type==='throwRope'||e.type==='shelfUnroll'&&e.to),age=cast?s.clock-cast.t:2;
 const pull=s.lootRope&&s.lootRope.scene===s.scene&&!s.lootRope.cancelled?s.lootRope:null;
 if(!s.tether&&!pull&&(age>.28||cast?.loot||cast?.hook||cast?.sweep))return;
 const [sx,sy]=palm??ropeGrip(s,p,design);
 let to,extension=1,slack=4;
 if(pull){
  to=ropeLootPosition(s,pull.id,pull.at,p);extension=Math.min(1,(s.clock-pull.start)/pull.castTime);slack=3;
 }else if(s.tether){
  const {id,end}=s.tether;to=ringPoint(s,DECKS[id],end);extension=Math.min(1,(s.clock-s.tether.t)/RING_TRAVEL);
 }else{
  to=cast.to;extension=Math.max(0,Math.sin(Math.min(1,age/.28)*Math.PI));slack=7;
 }
 const stairCast=!s.tether&&cast?.type==='shelfUnroll',lower=stairCast&&s.scene==='refuge';
 const [targetX,foot]=pos(to),tx=targetX+(lower?8:0);
 const ty=foot+(stairCast?lower?-8:4:pull?0:-1);
 const contact=s.tether?s.clock-s.tether.t-RING_TRAVEL:pull?s.clock-pull.start-pull.castTime:age-.14;
 const held=!!(s.tether||pull||stairCast),hit=held&&contact>=-1e-8;
 if(s.tether)slack=1;
 if(stairCast&&hit){
  // The stair unfolds on use. Keep the loop on the actual hinge until
  // the outgoing flick disappears, without dragging the lit catch back.
  extension=1;
  c.save();c.globalAlpha*=clipUnit((.28-age)/.076);
 }
 throwLine(c,p,sx,sy,tx,ty,extension,slack,hit,contact,quiet);
 if(stairCast&&hit)c.restore();
 if(!held&&cast&&!cast.hit)catchPull(c,tx,ty,age-.13,quiet,false);
 if(pull)catchPull(c,tx,ty,s.clock-pull.start-pull.castTime,quiet);
}
