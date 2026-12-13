// These are optional branches off existing routes, never main-story locks.
// Closed entrances carry material clues. Only a found entrance belongs on a map.
export const SECRET_PORTS={
 staff:{parent:'netiCave',x:6,y:6,approach:[6,10],name:'묻힌 등불방'},
 bow:{parent:'southwall',x:18,y:3,approach:[18,6],name:'바람의 시험길'},
 sword:{parent:'highpass',x:13,y:3,approach:[13,6],name:'불꽃의 돌추방'},
 rope:{parent:'belfry',x:18,y:3,approach:[15,5],name:'두 매듭의 방'},
 shroud:{parent:'hedgepath',x:8,y:3,approach:[8,7],name:'고요한 안감방'},
 crown:{parent:'sunPorch',x:6,y:4,approach:[6,6],name:'세 빛의 보석방'}
};
export const SECRET_CLUES={
 staff:{action:'틈새에 빛 비추기',observation:'돌 틈에서 가느다란 빛이 새어 나온다. 가까이 가면 더 따뜻하다.',opened:'빛이 틈으로 스며들자 돌문이 안쪽으로 밀렸다.'},
 bow:{action:'비틀린 경첩 밀어내기',observation:'낡은 경첩이 비틀렸다. 틈새 바람에 주변 풀이 한쪽으로 눕는다.',opened:'비틀린 경첩이 툭 빠졌다. 널판 뒤에 계단이 드러났다.'},
 sword:{action:'금 간 돌 부수기',observation:'돌 한가운데 금이 길게 이어진다. 발밑에는 깨진 돌 조각이 쌓였다.',opened:'금 간 돌이 무너졌다. 파편 뒤로 좁은 계단이 보인다.'},
 rope:{action:'늘어진 고리 당기기',observation:'해진 끈 끝에 놋쇠 고리가 달렸다. 안쪽에서 빗장이 덜컹거린다.',opened:'낡은 고리가 당겨지며 벽 안쪽 빗장이 풀렸다.'},
 shroud:{action:'낡은 장막 안으로 스며들기',observation:'담쟁이 사이에 낡은 천이 걸렸다. 바람이 없는데도 안쪽 옷자락이 움직인다.',opened:'낡은 장막이 젖혀졌다. 뒤쪽에 발이 들어갈 틈이 있다.'},
 crown:{action:'흐린 유리에 빛 돌리기',observation:'먼지 낀 유리 한 조각이 볕을 되비춘다. 벽 아래에도 가느다란 홈이 있다.',opened:'유리에 돌아온 빛이 벽 속 잠금쇠를 비췄다.'}
};
// These small alcoves are beyond the original puzzle, beside its reward.
// The grate opens only after claiming the existing utility refinement.
export const SECRET_RETURNS={
 bow:{x:19,y:3,alcove:[18,2,20,4]},sword:{x:8,y:4,alcove:[7,3,10,4]},
 rope:{x:15,y:3,alcove:[14,2,16,3]},shroud:{x:7,y:2,alcove:[7,1,9,2]},
 crown:{x:9,y:4,alcove:[8,3,11,4]}
};
export const secretRoom=id=>'secret'+id[0].toUpperCase()+id.slice(1);
export const secretId=scene=>Object.keys(SECRET_PORTS).find(id=>secretRoom(id)===scene)??null;
export const STAFF_LAMPS=[{x:7,y:10},{x:17,y:7},{x:7,y:4}];
export const BOW_TRIAL=Object.freeze({plate:{x:12,y:12},launch:{x:12,y:11},corner:{x:12,y:7},bank:{x:16,y:7},gate:{x:16,y:5},reward:{x:17,y:3},seconds:2.65});
export const STAFF_BRIDGES=[[[8,11],[9,11],[10,11]],[[9,9],[10,9],[11,9],[12,9],[13,9],[14,9],[15,9],[16,9],[16,8]],[[8,6],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[15,6],[16,6],[8,5]],[[9,4],[10,4]]];
export const SWORD_START=[{x:9,y:10},{x:15,y:10}],SWORD_SOCKETS=[{x:9,y:6},{x:15,y:6}];
export const SHROUD_ALCOVES=[{x:10,y:10},{x:14,y:7},{x:10,y:4}];
export const SECRET_EYES=[{x:8,y:10,period:5,phase:0},{x:16,y:7,period:5.8,phase:.45},{x:8,y:4,period:6.6,phase:.3}];
export const CROWN_PRISM={left:14,right:16,y:8,start:14,leaf:{x:15,y:4}};
export const CROWN_TRIAL={source:{x:12,y:12},inlay:{x:12,y:8},sockets:[{x:18,y:8},CROWN_PRISM.leaf,{x:6,y:8}]};
const addLine=(m,x,y,tx,ty)=>{m.tiles[y][x]='.';while(x!==tx||y!==ty){if(x!==tx)x+=Math.sign(tx-x);else y+=Math.sign(ty-y);m.tiles[y][x]='.';}};
export function addSecretFields(scenes,scene,exit,prop){
 const definitions={
  staff:{rooms:[[9,11,15,14],[5,9,8,11],[16,6,19,8],[5,3,8,5],[11,3,14,5]],reward:[12,4],props:STAFF_LAMPS.map((p,i)=>({...prop('secretLamp',p.x,p.y,'꺼진 등불'),index:i}))},
  bow:{rooms:[[10,11,14,14],[12,7,16,7],[16,3,16,7],[16,3,18,4],[12,8,12,10]],reward:[BOW_TRIAL.reward.x,BOW_TRIAL.reward.y],props:[],gate:{id:'secretBow',p:BOW_TRIAL.gate,plate:BOW_TRIAL.plate,seconds:BOW_TRIAL.seconds}},
  sword:{rooms:[[6,6,18,14],[10,3,14,4],[12,5,12,5]],reward:[12,3],props:[prop('secretReset',12,12,'돌추 되돌리기'),prop('secretBollard',9,8,'돌추를 가로막는 기둥')]},
  rope:{rooms:[[5,9,8,14],[8,12,13,14],[8,9,12,9],[13,8,19,11],[17,4,17,7],[16,2,19,3]],reward:[18,2],props:[]},
  shroud:{rooms:[[10,11,14,14],[9,10,12,10],[11,8,12,9],[12,7,15,7],[14,5,14,6],[9,4,14,4],[10,3,10,3],[9,1,12,2]],reward:[10,1],props:[]},
  crown:{rooms:[[5,6,19,14],[11,3,15,4],[14,5,14,5],[12,5,12,5],[15,5,15,5]],reward:[14,3],props:[prop('secretLightFont',12,12,'빛이 맺히는 물받이'),...CROWN_TRIAL.sockets.map((p,i)=>({...prop('secretSocket',p.x,p.y,'흐린 보석 홈'),index:i}))]}
 };
 for(const [id,port]of Object.entries(SECRET_PORTS)){
  const d=definitions[id],key=secretRoom(id),parent=scenes[port.parent];
  const back=exit(12,14,port.parent,[port.x,port.y+1],'down',parent.name,{road:false});
  const m=scene(key,port.name,parent.region,d.rooms,[back],[...d.props,prop('secretReward',...d.reward,'보물의 문양 살피기')],{secret:id,spawn:{x:12,y:13},...(d.gate?{gate:d.gate}:{} )});
  if(id==='staff')for(const bridge of STAFF_BRIDGES)for(const [x,y]of bridge)m.tiles[y][x]='.';
  if(id==='staff')for(let y=5;y<=11;y++)m.tiles[y][12]='.';
  if(id==='shroud')for(const [i,p]of SHROUD_ALCOVES.entries())m.props.push({...prop('secretQuiet',p.x,p.y,'고요한 천의 문양'),index:i,ground:true});
  const returning=SECRET_RETURNS[id];
  if(returning){
   const [l,t,r,b]=returning.alcove;for(let y=t;y<=b;y++)for(let x=l;x<=r;x++)m.tiles[y][x]='.';
   m.exits.push(exit(returning.x,returning.y,port.parent,[port.x,port.y+1],'down','밖으로 이어지는 귀환 계단',{secretReturn:id,transfer:'secretStairs',arriveFace:'down',groundEntry:true,road:false}));
  }
  scenes[key]=m;
  // Keep old paving and save positions; extend only this short side branch.
  addLine(parent,port.x,port.y,port.x,port.approach[1]);
  addLine(parent,port.x,port.approach[1],...port.approach);
  if(id==='sword'){addLine(parent,13,5,12,5);addLine(parent,12,5,12,7);}
  const door=exit(port.x,port.y,key,[12,13],'up',port.name,{secret:id,needs:id,road:false});
  parent.exits.push(door);parent.props.push({...prop('secretSeal',port.x,port.y,'낡은 벽 살피기'),secret:id},...[1,2].map(n=>({...prop('secretTrace',port.x,port.y+n),secret:id,ground:true,trace:n})));
 }
}
