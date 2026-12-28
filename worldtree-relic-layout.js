// Authored room footprints and the learn/return loop. Coordinates remain on the
// existing25×17 grid; original room IDs and durable reward flags remain valid.
const floors={
 staff:{
  entry:[[10,11,14,14],[6,7,18,11],[6,5,9,8],[14,5,18,7],[11,4,13,7],[8,6,16,8]],
  hall:[[9,11,15,14],[9,6,15,12],[4,8,10,10],[14,8,20,10],[11,4,13,7]],
  boss:[[9,11,15,14],[7,5,17,12],[10,4,14,6],[6,7,7,10],[17,7,18,10]],
  ante:[[10,10,14,14],[7,6,17,11],[11,4,13,7],[15,5,18,8]]
 },
 bow:{
  entry:[[10,11,14,14],[7,10,18,12],[6,6,9,10],[8,6,18,8],[15,5,18,10],[11,4,13,7]],
  hall:[[9,11,15,14],[6,8,18,11],[4,8,7,10],[17,8,20,10],[10,4,14,8]],
  boss:[[9,11,15,14],[7,5,17,12],[10,4,14,6],[6,9,7,11],[17,5,18,7]],
  guard:[[6,10,10,13],[6,6,17,10],[14,4,18,7],[8,9,15,11]],
  treasure:[[14,10,18,13],[10,6,17,11],[11,5,14,8],[16,7,20,9]],
  practice:[[4,9,8,11],[9,10,11,10],[12,8,18,12],[15,5,17,9]],
  ante:[[10,10,14,14],[9,5,17,11],[11,4,13,7],[15,6,19,8]]
 },
 sword:{
  entry:[[10,11,14,14],[6,6,10,10],[9,7,16,12],[15,5,18,10],[6,5,9,7],[11,4,13,8]],
  hall:[[9,10,15,14],[7,6,17,11],[4,8,8,10],[16,8,20,10],[11,4,13,7]],
  boss:[[9,11,15,14],[7,5,17,12],[10,4,14,6],[8,4,9,5],[15,4,16,5],[8,12,9,13],[15,12,16,13]],
  guard:[[6,10,10,13],[8,6,12,11],[10,6,18,9],[15,4,17,7],[14,9,18,11]],
  treasure:[[14,10,18,13],[8,6,16,10],[10,5,14,8],[15,7,20,9]],
  practice:[[4,8,8,12],[9,10,9,10],[10,7,18,12],[15,5,17,8]],
  ante:[[10,10,14,14],[7,7,18,11],[9,5,17,8],[11,4,13,6]]
 },
 rope:{
  entry:[[10,11,14,14],[6,7,9,12],[8,10,18,12],[15,5,18,11],[6,5,18,7],[11,4,13,6]],
  hall:[[9,11,15,14],[4,8,20,10],[7,5,10,9],[10,4,14,7],[13,6,17,9]],
  boss:[[9,11,15,14],[7,5,17,12],[10,4,14,6],[6,6,7,8],[17,10,18,12]],
  guard:[[6,10,10,13],[6,6,12,11],[11,6,18,9],[15,4,17,7],[13,9,16,11]],
  treasure:[[14,10,18,13],[9,8,17,11],[10,5,14,9],[15,7,20,9]],
  practice:[[4,9,8,11],[5,8,8,12],[6,13,6,13],[9,12,9,12],[9,10,13,10],[10,8,12,11],[11,11,12,12]],
  ante:[[10,10,14,14],[7,8,18,11],[7,5,11,9],[10,4,14,6],[14,5,18,8]]
 },
 shroud:{
  entry:[[10,10,14,14],[6,5,9,9],[8,7,12,11],[11,6,16,10],[15,8,18,12],[13,5,18,7],[11,4,13,6]],
  hall:[[10,11,14,14],[6,11,12,12],[4,8,8,10],[8,9,20,9],[12,4,12,11],[10,5,14,7],[17,8,20,10]],
  boss:[[9,11,15,14],[7,5,17,12],[10,4,14,6],[6,5,7,7],[17,10,18,11],[8,12,9,13]],
  guard:[[6,10,10,13],[7,7,12,11],[9,6,17,9],[14,4,18,7],[14,8,17,11]],
  treasure:[[14,10,18,13],[11,6,16,11],[9,6,13,8],[15,7,20,9]],
  practice:[[4,9,8,11],[8,10,12,10],[12,9,18,11],[15,5,18,11]],
  ante:[[10,10,14,14],[8,8,16,11],[11,4,14,9],[14,6,18,9],[8,5,10,8]]
 },
 crown:{
  entry:[[10,11,14,14],[6,5,10,9],[8,8,18,12],[15,5,18,9],[8,5,16,7],[11,4,13,6]],
  hall:[[11,11,14,14],[9,6,15,12],[9,5,10,7],[11,4,13,7],[14,5,15,7],[4,8,7,10],[8,9,16,9],[17,8,20,10],[9,13,9,13]],
  boss:[[9,11,15,14],[7,5,17,12],[10,4,14,6],[6,6,7,9],[17,6,18,9],[10,12,14,13]],
  guard:[[6,10,10,13],[6,7,17,11],[9,5,13,8],[14,4,18,8]],
  treasure:[[14,10,18,13],[9,6,17,10],[10,5,14,8],[17,7,20,9]],
  practice:[[4,9,9,12],[7,5,9,10],[10,9,17,11],[15,5,18,10]],
  ante:[[10,10,14,14],[6,7,18,10],[8,5,11,8],[11,4,13,8],[14,5,18,8]]
 }
};
export const RELIC_ROOM_SLOTS={
 crown:[['entry',50,91],['hall',50,64],['guard',17,38],['treasure',17,13],['practice',50,13],['west',17,64],['east',83,64],['ante',83,38],['boss',83,13]],
 shroud:[['entry',50,91],['hall',50,66],['guard',17,66],['west',17,39],['treasure',17,13],['practice',50,13],['east',83,66],['ante',83,39],['boss',83,13]],
 rope:[['entry',50,90],['hall',50,64],['practice',17,38],['west',50,38],['guard',50,12],['treasure',17,12],['east',83,64],['ante',83,38],['boss',83,12]],
 staff:[['entry',50,88],['hall',50,65],['west',18,56],['east',82,56],['ante',50,35],['boss',50,12]],
 expanded:[['entry',50,90],['hall',50,70],['west',17,70],['guard',17,45],['treasure',17,18],['practice',50,18],['east',83,70],['ante',50,45],['boss',83,18]]
};
export const RELIC_PRACTICE={
 bow:{from:[8,10],target:[12,10]},sword:{from:[8,10],target:[9,10]},
 rope:{from:[8,10],target:[10,10],lift:true},
 shroud:{from:[8,10],target:[12,10]},crown:{from:[8,10],target:[12,10]}
};
// The east wing is visible from the first landing. One opening across
// the entire spine, so even the side aisles lead to the same obstacle.
// The device uses the same geometry and timing as its safe counterpart.
function hallPassage(tool){
 if(tool==='crown'){
  const west={x:9,y:9},target={x:15,y:9};
  return {tool,from:{x:12,y:9},target,west,frame:{from:west,target},hazard:[]};
 }
 const from={x:tool==='shroud'?10:['sword','rope'].includes(tool)?15:14,y:9};
 const target={x:tool==='bow'?18:tool==='rope'?17:16,y:9};
 const hazard=[];
 for(let x=from.x+1;x<target.x;x++)hazard.push({x,y:9});
 return {tool,from,target,hazard,bridge:tool==='rope'};
}
const shape=(map,rects)=>{
 for(const row of map.tiles)row.fill('#');
 for(const [l,t,r,b]of rects)for(let y=t;y<=b;y++)for(let x=l;x<=r;x++)map.tiles[y][x]='.';
};
const carve=(map,l,t,r,b)=>{for(let y=t;y<=b;y++)for(let x=l;x<=r;x++)map.tiles[y][x]='.';};

export function authorRelicLayout({id,data,scenes,scene,door,source,returnPoint}){
 const key=part=>`relic-${id}-${part}`,d=floors[id],hall=scenes[key('hall')],west=scenes[key('west')],east=scenes[key('east')],boss=scenes[key('boss')];
 for(const part of ['entry','hall','boss'])shape(scenes[key(part)],d[part]);
 // A small key and a familiar west/east junction are visible before the
 // optional loop opens. The tool gift itself is no longer in this junction.
 hall.exits.find(e=>e.to===key('west')).relicKey=true;
 hall.exits.find(e=>e.to===key('boss')).to=key('ante');
 Object.assign(hall.exits.find(e=>e.to===key('ante')),{label:'두 문양이 이어지는 북쪽 전실',relicSeal:false,relicAntechamber:true});
 const build=(part,title,doors,props,spawn)=>{
  const name=key(part);scenes[name]=scene(name,data.title+' · '+title,scenes[source].region,d[part],doors,props,{spawn:{x:spawn[0],y:spawn[1]},relicDungeon:{id,part}});return scenes[name];
 };
 const ante=build('ante','파수꾼의 전실',[
  door(12,14,key('hall'),[12,5],'down','갈림방'),
  door(12,4,key('boss'),[12,13],'up',data.boss+' · '+data.trial,{relicSeal:true})
 ],[{x:16,y:7,kind:'relicMasterChest',label:'큰 열쇠 상자 열기'},
     {x:8,y:9,kind:'relicSupplies',label:'파수꾼 앞 보급품 챙기기'}],[12,13]);
 for(const e of boss.exits)if(e.to===key('hall')){e.to=key('ante');e.label='파수꾼의 전실';}
 east.props=east.props.filter(p=>p.kind!=='relicMasterChest');
 // Every approach has a resting landing; the master key does not sit beyond
 // an untested new-tool jump or behind an enemy's collision body.
 carve(ante,15,7,16,9);carve(ante,8,9,11,10);
 // Recess the return stairs one tile into the perimeter. Keep the
 // landing level with the side aisle, away from the central approach.
 const landing=x=>{
  carve(hall,x-1,10,x+1,12);
  hall.tiles[13][x]='.';
 };
 landing(17);
 if(id==='staff')return;
 for(let y=0;y<hall.tiles.length;y++)if(y!==9)hall.tiles[y][16]='#';
 hall.relicDungeon.passage=hallPassage(id);
 hall.props=hall.props.filter(p=>p.kind!=='relicPedestal');
 west.exits.push(door(8,5,key('guard'),[8,12],'up','문양 너머의 파수실',{relicWing:'west'}));
 carve(west,7,5,9,7);
 const guard=build('guard','보물을 지키는 파수실',[
  door(8,13,key('west'),[8,6],'down','서쪽 회랑'),
  door(16,4,key('treasure'),[16,12],'up','안쪽 보물방',{relicGuard:true})
 ],[],[8,12]);
 // Two pieces of cover make a choice of approach, leaving two-tile aisles.
 for(const [x,y]of [[11,8],[14,8]])guard.tiles[y][x]='#';
 build('treasure','잠든 보물방',[
  door(16,13,key('guard'),[16,5],'down','파수실',{relicBack:true}),
  door(20,8,key('practice'),[5,10],'right','보물방 뒤 귀환로')
 ],[{x:12,y:7,kind:'relicPedestal',label:'보물 받기'}],[16,12]);
 const practice=build('practice','처음 쓰는 귀환로',[
  door(4,10,key('treasure'),[19,8],'left','보물방'),
  door(16,5,key('hall'),[7,12],'up','갈림방으로 통하는 빗장',{relicPractice:true})
 ],[],[5,10]);
 const spec=RELIC_PRACTICE[id],from={x:spec.from[0],y:spec.from[1]},target={x:spec.target[0],y:spec.target[1]},dx=Math.sign(target.x-from.x),dy=Math.sign(target.y-from.y);
 const hazard=spec.hazard?.map(([x,y])=>({x,y}))??Array.from({length:Math.abs(target.x-from.x)+Math.abs(target.y-from.y)-1},(_,i)=>({x:from.x+dx*(i+1),y:from.y+dy*(i+1)}));
 practice.relicDungeon.device={tool:id,from,target,hazard,...(spec.lift?{lift:true}:{})};
 if(id==='rope'){
  // Both levels of the tower share one room. On the way in, the winch
  // and the upper balcony are visible beyond the gap on the lower bank.
  practice.name=data.title+' · 종탑 아래층';
  scenes[key('treasure')].exits.find(e=>e.to===practice.id).needs=id;
  practice.spawn={x:8,y:12};
  hall.exits=hall.exits.filter(e=>e.to!==west.id);
  hall.exits.push(door(4,9,practice.id,[8,12],'left','종탑 아래층',{relicKey:true}),
   door(7,5,practice.id,[12,10],'left','종탑 위층 발판',{relicPractice:true,needs:id}));
  practice.exits=[
   door(9,12,hall.id,[5,9],'right','갈림방 아래층'),
   door(6,13,west.id,[17,9],'down','옆 종루'),
   door(4,10,key('treasure'),[19,8],'left','보물방',{needs:id}),
   door(13,10,hall.id,[8,5],'right','갈림방 위층',{relicPractice:true,needs:id})
  ];
  west.exits=west.exits.filter(e=>e.to!==hall.id);
  west.exits.push(door(17,8,practice.id,[6,12],'up','종탑 아래층'));
  west.tiles[8][17]='.';
  west.props.find(p=>p.kind==='relicSign').x=18;
  return;
 }
 if(id==='crown'){
  // The guarded central gallery leads to the gift. Both side collectors
  // are now independent return trips from the working mirror.
  hall.name=data.title+' · 쌍거울 홀';
  hall.exits=hall.exits.filter(e=>e.to!==west.id);
  hall.exits.find(e=>e.to===east.id&&!e.relicShortcut).collector='east';
  hall.exits.push(
   door(9,5,guard.id,[8,12],'up','거울 파수실',{relicKey:true}),
   door(9,13,practice.id,[16,6],'down','왕관의 채광실',{relicPractice:true,needs:id}),
   door(4,9,west.id,[18,10],'left','서쪽 채광기',{relicKey:true,needs:id,collector:'west'}),
   door(6,13,west.id,[8,6],'down','서쪽 채광기 샛길',{relicWing:'west',needs:id})
  );
  landing(6);
  Object.assign(guard.exits[0],{to:hall.id,arrive:{x:9,y:6},label:'쌍거울 홀'});
  Object.assign(west.exits.find(e=>e.relicWing),{to:hall.id,arrive:{x:6,y:12},label:'쌍거울 홀 샛길'});
  practice.name=data.title+' · 왕관의 채광실';
  Object.assign(practice.exits.find(e=>e.relicPractice),{arrive:{x:9,y:12},label:'쌍거울 홀'});
  return;
 }
 hall.exits.push(door(7,13,key('practice'),[16,6],'down','보물방 뒤 귀환로',{relicPractice:true,needs:id}));
 landing(7);
 if(id==='shroud'){
  // The same exposed corridor spans the approach from the south and
  // the return from the west. Only its far catch releases the crossbars.
  hall.name=data.title+' · 눈길 회랑';
  hall.exits=hall.exits.filter(e=>e.to!==west.id);
  hall.exits.push(door(5,8,guard.id,[8,12],'up','갈대 파수실',{relicKey:true}));
  guard.exits=[
   door(8,13,hall.id,[5,9],'down','눈길 회랑'),
   door(16,4,west.id,[16,12],'up','갈대 감시초소',{relicGuard:true})
  ];
  west.exits=[
   door(16,13,guard.id,[16,5],'down','갈대 파수실'),
   door(8,5,key('treasure'),[16,12],'up','안쪽 보물방',{relicWing:'west'})
  ];
  west.spawn={x:16,y:12};
  const back=scenes[key('treasure')].exits.find(e=>e.relicBack);
  Object.assign(back,{to:west.id,arrive:{x:8,y:6},label:'갈대 감시초소'});
 }
}

// Shared physical light timing: the renderer shows the same pulse that the
// mirror stand receives. Holding the crown works; no invisible clock recipe.
export function relicCrownPulse(clock,device){
 const phase=((clock%2)+2)%2,vertical=device.from.x===device.target.x;
 const origin={x:device.from.x+(vertical?-3:0),y:device.from.y+(vertical?0:-3)};
 const u=Math.max(0,Math.min(1,(phase-.24)/.88));
 return {origin,at:{x:origin.x+(device.from.x-origin.x)*u,y:origin.y+(device.from.y-origin.y)*u},traveling:phase>=.24&&phase<1.12,arrived:phase>=1.12&&phase<1.32};
}

const conduitCache=new WeakMap();
export function relicConduit(map){
 if(conduitCache.has(map))return conduitCache.get(map);
 const device=map.relicDungeon?.device,door=map.exits.find(e=>e.relicWing||e.relicPractice||e.relicShortcut);
 if(!device||!door)return [];
 const path=relicFloorPath(map,device.target,door);
 conduitCache.set(map,path);return path;
}
// Door light and floor wiring both follow the physical walkable floor.
export function relicFloorPath(map,start,door,blocks=()=>false){
 const key=p=>p.x+','+p.y,queue=[start],previous=new Map([[key(start),null]]);
 for(const p of queue){
  if(p.x===door.x&&p.y===door.y){
   const path=[];for(let q=p;q;q=previous.get(key(q)))path.push(q);return path.reverse();
  }
  for(const [dx,dy]of [[0,-1],[1,0],[0,1],[-1,0]]){
   const q={x:p.x+dx,y:p.y+dy},name=key(q);
   if(previous.has(name)||blocks(q)||map.tiles[q.y]?.[q.x]!=='.'||map.props.some(o=>o.x===q.x&&o.y===q.y))continue;
   previous.set(name,p);queue.push(q);
  }
 }
 return [];
}
