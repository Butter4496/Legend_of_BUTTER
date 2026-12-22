import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';
import {BOSS_HP,bossLevel,OPAL_GEMS,NETI_COILS,BELITA_HOOKS,opalNodes,netiNodes} from './worldtree-boss-cycles.js?v=weave339';

export const RELIC_BOSS_HP=Object.fromEntries(Object.entries(BOSS_HP).filter(([id])=>id!=='uros'));
export const RELIC_BOSS_HOME={x:12,y:7};
export {OPAL_GEMS,NETI_COILS,BELITA_HOOKS};
export const RELIC_ARENA={left:8,right:16,top:5,bottom:12};
export const SHOT_STEP=.08,RUSH_DURATION=.45,RUSH_RADIUS=.7,GROUND_PAD=.18,SHOT_RADIUS=.52;
export const relicLow=b=>bossLevel(b)>1;
export const FIRE_GROW=.16;
export const relicHazardRadius=(h,clock)=>h.kind==='campfire'?h.radius*(.45+.55*Math.max(0,Math.min(1,(clock-h.start)/FIRE_GROW))):h.radius;
const hyp=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const floor=(map,p)=>map.tiles[Math.round(p.y)]?.[Math.round(p.x)]==='.';
export function relicWarningBounds(plan){
 const box=(a,z,r)=>({left:Math.min(a.x,z.x)+.5-r,right:Math.max(a.x,z.x)+.5+r,
  top:Math.min(a.y,z.y)+.5-r,bottom:Math.max(a.y,z.y)+.5+r});
 return plan.dash?[box(plan.dash.from,plan.dash.to,plan.dash.radius)]:plan.hazards.map(h=>box(h.at,h.at,h.radius+GROUND_PAD));
}

export function relicArenaObstacle(map,p,b){
 const a=RELIC_ARENA;
 if(p.x<a.left||p.x>a.right||p.y<a.top||p.y>a.bottom||!floor(map,p))return true;
 const tile={x:Math.round(p.x),y:Math.round(p.y)};
 if(map.props.some(o=>same(o,tile)))return true;
 const fixtures={staff:opalNodes(b),bow:netiNodes(b),rope:BELITA_HOOKS}[b.id];
 return !!fixtures?.some((at,i)=>same(at,tile)&&(b.id==='rope'||!(b.broken&(1<<i))));
}
function rushEnd(map,b,target){
 const span=Math.min(b.id==='sword'?5:4.8,hyp(b.p,target)),length=hyp(b.p,target)||1;
 const dx=(target.x-b.p.x)/length,dy=(target.y-b.p.y)/length;
 let to={...b.p};
 for(let distance=.2;distance<=span+.01;distance+=.2){
  const next={x:b.p.x+dx*distance,y:b.p.y+dy*distance};
  if(relicArenaObstacle(map,next,b))break;
  to=next;
 }
 return to;
}
function leapEnd(map,b,target){
 const candidates=[];
 for(let y=RELIC_ARENA.top;y<=RELIC_ARENA.bottom;y++)for(let x=RELIC_ARENA.left;x<=RELIC_ARENA.right;x++){
  const p={x,y};if(!relicArenaObstacle(map,p,b))candidates.push(p);
 }
 candidates.sort((a,z)=>hyp(a,target)-hyp(z,target)||hyp(a,b.p)-hyp(z,b.p));
 return candidates[0]??{...b.p};
}
export function relicShot(from,target,{speed=4.6,gold=false,angle=0}={}){
 const length=hyp(from,target)||1,x=(target.x-from.x)/length,y=(target.y-from.y)/length;
 const cos=Math.cos(angle),sin=Math.sin(angle);
 return {x:from.x,y:from.y,vx:(x*cos-y*sin)*speed,vy:(x*sin+y*cos)*speed,
  gold,turned:false,age:0,origin:{...from}};
}
// This committed plan is shared by the warning and the actual release. Neither
// the floor decal nor an attack's aim follows the player during the wind-up.
export function relicAttackPlan(map,b){
 const at={...b.p},target={...b.attackAt},low=relicLow(b);
 const plan={id:b.id,attack:b.attack,face:b.face,at,target,hazards:[],shots:[],dash:null,leap:null,followDelay:null};
 const hazard=(p,wait,radius,duration)=>{
  if(floor(map,p))plan.hazards.push({at:{...p},wait,radius,duration,kind:b.attack});
 };
 const shot=(from,to,options)=>plan.shots.push(relicShot(from,to,options));
 if(b.attack==='rush'||b.attack==='pounce'){
  plan.dash={from:at,to:rushEnd(map,b,target),radius:RUSH_RADIUS};
 }else if(b.attack==='rain'){
  hazard(target,.15,.85,.28);
  if(low)for(const d of [[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]])hazard(shift(target,...d),.48,.65,.22);
  if(bossLevel(b)===3)for(const d of [[1.3,1.3],[-1.3,-1.3]])hazard(shift(target,...d),.82,.65,.22);
 }else if(b.attack==='rail'){
  const coils=netiNodes(b).filter((_,i)=>!(b.broken&(1<<i)));
  for(const from of coils.length?coils:[at]){
   shot(from,target,{speed:5.4});
   if(low)shot(from,target,{speed:4.7,angle:.22});
  }
 }else if(b.attack==='cleave'){
  const [dx,dy]=DIRECTIONS[b.face];
  for(const n of [.8,1.45])for(const side of [-.55,0,.55])
   hazard(shift(shift(at,dx,dy,n),-dy*side,dx*side),0,.5,.18);
 }else if(b.attack==='scorch'){
  hazard(target,.08,1.05,1.8);
 }else if(b.attack==='campfire'){
  const to=leapEnd(map,b,target);
  plan.leap={from:at,to,duration:.8};
  hazard(to,0,1.5,.32);
 }else if(b.attack==='pendulum'){
  const right=b.round%4===1;
  for(let x=7;x<=17;x++)hazard({x,y:9},(right?x-7:17-x)*.075,.66,.13);
  if(bossLevel(b)===3)for(let x=7;x<=17;x++)hazard({x,y:9},1.05+(right?17-x:x-7)*.075,.66,.13);
  if(bossLevel(b)===3)for(const angle of [-.3,.3])shot(at,target,{angle,speed:3.5});
 }else if(b.attack==='chain'){
  for(const angle of low?[-.44,-.22,0,.22,.44]:[-.22,0,.22])shot(at,target,{angle,speed:4.2});
 }else if(b.attack==='gold'){
  shot(at,target,{gold:true,speed:4.5});
  // Leave the centre of a locked gold shot clear even at sword range.
  // The pink flanks still hit a sidestep. The delayed aimed shot and
  // the fan are separate attacks and still need their own avoidance.
  const angle=Math.max(.30,Math.asin(Math.min(.9,(SHOT_RADIUS+.10)/hyp(at,target))));
  if(low)shot(at,target,{angle,speed:3.9});
  if(bossLevel(b)===3)shot(at,target,{angle:-angle,speed:3.9});
  if(low)plan.followDelay=bossLevel(b)===3?.48:.62;
 }else if(b.attack==='fan'){
  const heading=Math.atan2(target.y-at.y,target.x-at.x);
  for(let i=0;i<8;i++){
   const angle=heading+i*Math.PI/4;
   shot(at,{x:at.x+Math.cos(angle),y:at.y+Math.sin(angle)},{speed:3.3});
  }
 }
 return plan;
}
