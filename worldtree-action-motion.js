// G whole-body action tracks. These only read the simulation clock.
// Both tool tips and hand masks are registered to the same drawn wrists.
import {actionCell,counterStart,slipCount} from './worldtree-action-cels.js?v=foot386';
import {hands} from './worldtree-butter-model.js?v=bounce356';
import {swingMotion,alignedStroke,tracks} from './worldtree-swing-motion.js?v=swing369';
import {STAFF} from './worldtree-strikes.js?v=gale327';
import {DODGE} from './worldtree-dodge.js?v=tempo385';

const {wind,contactHold,duration,recovery}=STAFF;
const unit=t=>Math.max(0,Math.min(1,t)),ease=t=>t*t*(3-2*t);
const blend=(a,b,t)=>a+(b-a)*t;
const rest=(face,blade)=>blade?(face==='right'||face==='up'?1.54:-1.54):hands(face,0,'G').angle;
const paths=new Map();

function keys(move,sword,blade,end){
 if(move==='slip')return [[0,0],[.028,1],[.057,2],[.084,3],[.120,3],[.155,4],[.19,5],[.22,6],[end,6]];
 if(move==='counter'){
  // Wind the grip in against the outside hip. Punch through with a short
  // straight extension and leave the rear heel up until the check.
  return [[0,0],[.019,0],[.041,1],[.063,2],[.082,3],[.101,4],[wind,5],
   [.148,5],[.171,6],[.192,6],[.216,7],[.245,8],[.279,9],[sword?.313:.332,10],[end,10]]
   .map(([time,i])=>[time,counterStart+i]);
 }
 // Keep the forward shoulder from the braced rush. Reset low, cut
 // through the line, and follow the leading boot into the recovery.
 if(move==='haul')return [[0,counterStart+7],[.021,7],[.045,8],
  [.068,9],[.092,10],[wind,11],[.147,11],[.178,12],[.215,13],[.245,14],
  [.265,15],[.284,16],[sword?.302:.34,17],...sword?[[.319,7]]:[],[end,blade?7:18]];
 const relax=blade?7:18;
 return [[0,7],[.021,7],[.045,8],[.068,9],[.092,10],[wind,11],[.134,11],[.155,12],
  [.179,13],[.203,14],[.218,14],[.244,15],[.269,16],[.296,17],[sword?.32:.331,relax],[end,relax]];
}

function register(face,sword,cel,angle,x,y,load){
 const h=face==='up'?null:actionCell(face,cel);
 const m=alignedStroke(face,sword,cel,h,angle,x,y,load);
 m.cel=cel;
 return m;
}

// Tool spacing is continuous between whole drawings. Don't rotate or
// slide the body to interpolate between them, especially on a planted foot.
function poseTrack(face,sword,blade,move){
 const slip=move==='slip',counter=move==='counter';
 const end=slip?DODGE.landing:sword?duration:recovery;
 const timed=keys(move,sword,blade,end);
 const neutral=hands(face,0,'G'),carry=rest(face,blade);
 const knots=timed.map(([at,i])=>{
  if(at===0||at===end)return [at,carry,neutral.x,neutral.y];
  const h=actionCell(face,i);
  let a=h.angle;
  if(blade){
   if(slip)a=blend(carry,a,.46*Math.min(1,at/.06,(end-at)/.065));
   else if(i===7&&face==='up')a=at<wind?.97:1.38;
   else if(i===7||i===counterStart||i===counterStart+10)a=blend(carry,a,.22);
   else if(i===17&&(face!=='up'||move==='haul'))a=blend(a,carry,.50);
  }
  if(sword&&counter&&i>=counterStart+4&&i<=counterStart+7){
   // The diagonal treasure drawing has a slightly offset cutting edge.
   a+=(face==='right'||face==='up'?1:-1)*.13;
  }
  return [at,a,h.x,h.y];
 });
 const track=tracks(knots);
 const strike=counter?counterStart+5:11;
 return t=>{
  let i=0;
  while(i<timed.length-1&&t+1e-8>=(timed[i][0]+timed[i+1][0])/2)i++;
  let cel=timed[i][1];
  if(cel===strike&&t<wind-1e-8)cel=strike-1;
  const [a,x,y]=track(t);
  const load=slip?0:ease(unit(t/.065))*(1-ease(unit((t-.217)/(end-.217))));
  return register(face,sword,cel,a,x,y,load);
 };
}
function keyed(face,sword,blade,move){
 const k=face+Number(sword)+Number(blade)+move;
 if(!paths.has(k))paths.set(k,poseTrack(face,sword,blade,move));
 return paths.get(k);
}

function bridge(face,sword,cel,a,b,t){
 const m=register(face,sword,cel,blend(a.angle,b.angle,t),blend(a.gripX,b.gripX,t),
  blend(a.gripY,b.gripY,t),blend(a.scale-1,b.scale-1,t)/.15);
 return sword?m:shiftGrip(m,m.grip-blend(a.grip,b.grip,t));
}
// A cancelled low sweep can leave the two hands nearly a half turn
// away from the evade. Pass through the matching whole-body drawings
// while the shaft folds in, rather than spinning it across open palms.
function foldCel(face,slip,angle){
 if(face==='up'||Math.abs(actionCell(face,slip).angle-angle)<.65)return slip;
 let selected=slip,delta=Infinity;
 for(let i=slipCount;i<counterStart;i++){
  const distance=Math.abs(actionCell(face,i).angle-angle);
  if(distance<delta){delta=distance;selected=i;}
 }
 return selected;
}
export function sidestep(face,weapon,age,dodge){
 const sword=weapon==='sword',m=keyed(face,sword,sword,'slip')(age);
 const cut=dodge?.cut;
 if(!cut||face!==cut.face||age>=.155)return m;
 const prev=actionStroke(cut,dodge.start,cut.held??weapon,null,cut.guardAt);
 // Cancel damage immediately, but keep the last shoulder for one drawing.
 if(age<.017){
  delete prev.trail;delete prev.thrust;
  return prev;
 }
 const turn=Math.abs(prev.angle-actionCell(face,3).angle);
 const span=Math.min(.143,Math.max(.076,turn*.039));
 const t=ease(unit((age-.012)/span));
 if(t===1)return m;
 const cel=foldCel(face,m.cel,blend(prev.angle,m.angle,t));
 return bridge(face,sword,cel,prev,m,t);
}

function rising(swing,age,blade,track='rise'){
 const sample=keyed(swing.face,swing.weapon==='sword',blade,track);
 const m=sample(age);
 if(age>=.083&&age<.218){
  const from=Math.max(.068,age-.073);
  m.trail=Array.from({length:8},(_,i)=>sample(blend(from,age,i/8)).tip);
  m.trail.push(m.tip);
  m.opacity=ease(unit((age-.083)/.037))*(1-ease(unit((age-.16)/.058)));
 }
 return m;
}

// With a body in the next tile Butter chokes up, keeping the same shaft
// length. The far end slides under the elbow instead of through the guard.
function shortGrip(m,t,amount){
 const weight=ease(unit((t-.014)/.057))*(1-ease(unit((t-.183)/.13)));
 return shiftGrip(m,amount*weight);
}
function shiftGrip(m,distance){
 m.grip-=distance;
 const reach=(m.grip-10)*1.94;
 const dx=Math.sin(m.angle)*reach,dy=-Math.cos(m.angle)*reach;
 m.tip={x:m.gripX+dx,y:m.gripY+dy,dx,dy};
 return m;
}
function riposte(swing,age,blade,dodge,armourAt,close){
 const {face,weapon,start}=swing,sword=weapon==='sword';
 const sample=keyed(face,sword,blade,'counter');
 const dt=dodge&&start-dodge.start;
 if(dodge?.face===face&&dt>=0&&dt<DODGE.landing&&age<.091){
  // A buffered attack can arrive on any evasion cel. Carry that exact
  // planted stance through the turn instead of resetting to the idle pose.
  const from=sidestep(face,dodge.cut?.weapon??(blade?'sword':'staff'),dt,dodge);
  if(age<.012)return from;
  // A parry can interrupt the opposite shoulder mid-sweep. Take a
  // shorter route to the drive rather than making a second backswing.
  const wide=Math.abs(from.angle-actionCell(face,counterStart+1).angle)>.90;
  const join=wide?.091:.046;
  if(age<join){
   const to=sample(join),u=ease(unit((age-.012)/(join-.012)));
   const outside=from.cel>=2&&from.cel<=4;
   const pose=wide?sample(age).cel:age<.028&&!outside?counterStart:to.cel;
   const cel=foldCel(face,pose,blend(from.angle,to.angle,u));
   const m=bridge(face,sword,cel,from,to,u);
   return close&&!sword?shortGrip(m,age,close):m;
  }
 }
 const rebound=armourAt!=null&&start+age>=armourAt;
 let t=age;
 if(rebound){
  // A blocked jab checks at the shield, then folds the elbows early.
  const hit=armourAt-start,end=sword?duration:recovery;
  const release=hit+.024,catchAt=release+(end-release)*.46;
  t=age<release?hit:age<catchAt?
   blend(hit,.249,ease((age-release)/(catchAt-release))):
   blend(.249,end,unit((age-catchAt)/(end-catchAt)));
 }
 const at=close&&!sword?time=>shortGrip(sample(time),time,close):sample;
 const m=at(t);
 if(rebound)m.blocked=true;
 if(age>=.082&&age<.176&&!rebound){
  m.thrust=at(.082).tip;
  m.opacity=ease(unit((age-.082)/.038))*(1-ease(unit((age-wind)/.056)));
 }
 return m;
}

export function actionStroke(swing,clock,tool,dodge,armourAt,close=0,focused=false){
 const {weapon,face,start}=swing,age=clock-start;
 const {beat,counter}=swing.sequence??{};
 const blade=(tool==='sword'||tool==='staff'?tool:weapon)==='sword';
 if(counter)return riposte(swing,age,blade,dodge,armourAt,close);
 // A reflected ray goes straight through the lens. Plant both hands at
 // shoulder height rather than swinging back down across the crown.
 if(focused)return riposte(swing,age,blade,null,armourAt,close);
 const reverse=beat===1&&!swing.linkTargets;
 const end=weapon==='sword'?duration:recovery;
 // Proximity alone must never announce a block. Only react to the shield
 // collision actually reported for this swing, and return before handoff.
 if(armourAt!=null&&clock>=armourAt){
  const recoil=clock-armourAt,contact=armourAt-start;
  const left=Math.max(.01,end-contact);
  const stay=Math.min(.022,left*.1),apex=Math.min(.125,left*.6);
  const t=recoil<stay?contact:recoil<apex?
   blend(contact,.047,ease((recoil-stay)/(apex-stay))):
   blend(.047,0,ease(unit((recoil-apex)/(left-apex))));
  const m=reverse?rising(swing,t,blade):swingMotion(swing,start+t,tool);
  if(m.trail)m.opacity*=1-ease(unit(recoil/.064));
  m.blocked=true;
  return m;
 }
 if(swing.hookStrike&&swing.pursuit)return rising(swing,age,blade,'haul');
 if(reverse||swing.reel?.size)return rising(swing,age,blade);
 let t=age;
 if(beat===2&&age>wind&&age<end){
  const hold=wind+contactHold;
  t=age<hold?blend(wind,wind+.032,(age-wind)/contactHold):
    blend(wind+.032,end,(age-hold)/(end-hold));
 }
 return swingMotion(swing,start+t,tool);
}
