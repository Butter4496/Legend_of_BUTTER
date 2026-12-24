// Read only the plan committed by the caster or the live collision objects.
// Coordinates stay in tiles until the ground painter and notice layout use them.
import {relicHazardRadius,GROUND_PAD} from './worldtree-relic-attack-plan.js?v=weave339';
import {nearestPoint} from './worldtree-contact-geometry.js?v=encounters301';
const lead=.81;
export function relicDanger(b,clock,position=b.p){
 const zones=[];
 if(!b.hp)return zones;
 const plan=b.plan,wind=b.phase==='wind',leap=b.phase==='leap',rush=b.phase==='rush';
 if(plan&&(wind||leap||rush)){
  const left=Math.max(0,b.until-clock);
  if(plan.dash){
   const {from,to,radius}=plan.dash;
   zones.push({at:rush?position:from,to,radius,left:rush?0:left,active:rush});
  }else for(const h of plan.hazards){
   const wait=left+h.wait+(wind&&plan.leap?plan.leap.duration:0);
   // Only the approaching part of a travelling strike casts a shadow.
   if(wait<=lead)zones.push({at:h.at,radius:h.radius+GROUND_PAD,left:wait,active:false});
  }
 }
 for(const h of b.hazards){
  if(clock>h.end)continue;
  const start=h.hit&&h.kind==='scorch'?h.nextHit:h.start;
  // A cleave resolves its six lobes together. Keep the whole contact
  // imprint during that one slash, even after one lobe registered a hit.
  if(h.hit&&h.kind!=='cleave'&&(h.kind!=='scorch'||!(start<=h.end)))continue;
  const left=Math.max(0,start-clock);
  if(left>lead)continue;
  // Release appends a hazard *after* this tick's collision pass. The first
  // impact event (flashed) is the point at which it has actually fired.
  const active=!!h.flashed&&clock>=start;
  zones.push({at:h.at,radius:(active?relicHazardRadius(h,clock):h.radius)+GROUND_PAD,left,active});
 }
 return zones;
}
export function warningBox({at,to=at,radius}){
 return {x:Math.min(at.x,to.x)+.5-radius,y:Math.min(at.y,to.y)+.88-radius,
  w:Math.abs(at.x-to.x)+radius*2,h:Math.abs(at.y-to.y)+radius*2,gap:5};
}

// Use the union of the drawn discs and capsules, including the rounded
// ends of a short or diagonal charge. Damage and invulnerability stay separate.
export function inWarning(p,zones){
 return zones.some(({at,to,radius})=>{
  const near=to?nearestPoint(at,to,p):at;
  return (near.x-p.x)**2+(near.y-p.y)**2<=radius*radius;
 });
}

// A wide cleave is six overlapping hit circles. Trim every covered interval
// from the perimeter, including overlaps across angle zero. Filling the disks
// in one nonzero path and inking these arcs avoids seams and stacked opacity.
const tau=2*Math.PI;
export function exposedArcs(discs,index){
 const {at:a,radius:r}=discs[index];
 let spans=[[0,tau]];
 for(let j=0;j<discs.length&&spans.length;j++){
  if(j===index)continue;
  const {at:b,radius:s}=discs[j],x=b.x-a.x,y=b.y-a.y,d=Math.hypot(x,y);
  if(d+r<=s){
   if(d>0||s>r||j<index)return [];
   continue;
  }
  if(d>=r+s||d+s<=r)continue;
  const angle=(Math.atan2(y,x)+tau)%tau;
  const arc=Math.acos(Math.max(-1,Math.min(1,(d*d+r*r-s*s)/(2*d*r))));
  const cut=(start,end)=>{
   const keep=[];
   for(const [p,q] of spans){
    if(end<=p||start>=q)keep.push([p,q]);
    else{
     if(start>p)keep.push([p,start]);
     if(end<q)keep.push([end,q]);
    }
   }
   spans=keep;
  };
  cut(angle-arc,angle+arc);
  if(angle<arc)cut(angle-arc+tau,tau);
  if(angle+arc>tau)cut(0,angle+arc-tau);
 }
 return spans;
}
