import {SUMP,lightSpring} from './worldtree-roots.js?v=cycles308';
import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';

// On an old save, preserve a road already travelled. A new game's inventory
// is never evidence that the player has operated a mechanism.
export function restoreExpedition(data,owned,root,witch){
 const legacy=!data.expedition,staff=owned.includes('staff');
 const travelled=owned.length>1||data.scene&&data.scene!=='witch'||data.seen?.includes?.('hub')||
  data.scene==='witch'&&data.p?.x>=THICKET.x;
 const formerMill=legacy?owned.includes('sword')||data.scene==='lake'||data.seen?.includes?.('lake'):data.expedition.formerMill===true;
 return {bloom:staff&&(legacy?!!travelled:data.expedition.bloom===true),
  ...(data.expedition?.ash===true&&root.cooled&&witch.ties.has('rootspan')?{ash:true}:{}),
  ...(formerMill&&owned.includes('bow')&&!data.latches?.includes?.('main')?{formerMill:true}:{})};
}
export const THICKET={x:17,y:9,top:8,bottom:12};
export const BUD={x:12,y:9};
const stem=p=>p.x===THICKET.x&&p.y>=THICKET.top&&p.y<=THICKET.bottom;
export const briars=(s,p)=>s.scene==='witch'&&s.expedition&&!s.expedition.bloom&&stem(p);
export const behindThicket=(s,p)=>s.scene==='witch'&&s.expedition&&!s.expedition.bloom&&p.x>=THICKET.x;

export function fireflower(s,face=s.face){
 if(!s.expedition||!s.owned.includes('staff')||s.motion)return null;
 const front=shift(s.p,...DIRECTIONS[face]);
 if(s.scene==='rootCellar'&&!s.root.shown&&same(front,SUMP.source))return {...front,kind:'springBud',useTool:'staff',label:'꽃망울에 빛 비추기'};
 if(s.scene==='witch'){
  if(briars(s,front))return {...front,kind:'fireflower',useTool:'staff',label:'지팡이 불빛 건네기'};
  if((same(front,BUD)||same(s.p,BUD))&&!s.expedition.bloom&&!s.events.some(e=>e.type==='flowerTest'))return {...BUD,kind:'flowerTest',useTool:'staff',label:'꽃망울에 빛 비추기'};
 }
 return null;
}
export function bloom(s,face,notify){
 const flower=fireflower(s,face);
 if(!flower)return false;
 if(flower.kind==='springBud')return lightSpring(s,notify);
 const test=flower.kind==='flowerTest';
 s.events.push({type:flower.kind,t:s.clock,life:test?3.2:1.4,at:{x:flower.x,y:flower.y},from:{...s.p}});
 if(!test){s.expedition.bloom=true;s.revision++;}
 notify(s,test?'꽃이 고개를 들었다. 울타리 속에도 같은 꽃망울이 있다.':'꽃이 피자 길을 감싸던 가시가 풀렸다.',2.1);
 return true;
}

// The near bank is a place to explore. Only its far-side return can bypass
// the gap, and that latch has to be released from the bridge itself.
export const millOpen=s=>!s.expedition||s.latches.has('main')||!!s.expedition.formerMill;
export const wheelBarrier=(s,p)=>s.scene==='works'&&!millOpen(s)&&p.x===1&&(p.y===5||p.y===6);
export function equipmentLock(s,door){
 if(s.expedition){
  if(s.scene==='witch'&&door.to==='hub')return !s.expedition.bloom||!s.owned.includes('staff');
  if(s.scene==='works'&&door.to==='millRace')return !millOpen(s);
  if(door.to==='gallery'){
   if(s.scene==='entry')return !s.latches.has('practice');
   if(s.scene==='cache'||s.scene==='netiStore')return false;
  }
  if(s.scene==='gallery'&&door.to==='netiStore')return !s.rig.compass;
  if(s.scene==='witchCourt'&&door.to==='belfry'||s.scene==='throneHall'&&door.to==='sunPorch')return false;
 }
 if(door.bellStair)return !s.witch.ties.has('bell')&&!s.witch.ties.has('reeds');
 return !!door.needs&&!s.owned.includes(door.needs);
}
