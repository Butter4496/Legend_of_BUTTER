// A catch already commits the safe square. Only the drawing, ground shadow
// and camera travel from the point where the sight line met the moving hero.
const unit=t=>Math.min(1,Math.max(0,t));
const mix=(a,b,u)=>a+(b-a)*u;
const dip=.046,settle=.135;

export function eyeReturnTiming(s){
 const chapel=s.scene==='secretShroud';
 if(!chapel&&s.scene!=='watchmere'&&s.scene!=='dyeYard')return null;
 const e=s.events.findLast(e=>chapel?e.type==='secretCaught':e.type==='spotted'&&e.scene===s.scene);
 if(!e?.from)return null;
 const {from}=e,at=e.home??e.at,age=s.clock-e.t;
 if(age<0||age>=e.life)return null;
 const d=Math.hypot(at.x-from.x,at.y-from.y);
 const natural=Math.min(.605,.225+d*.052);
 // A fresh request shortens the remaining arc. In the marsh the tap
 // plays on landing. The chapel still accepts walking during the toss.
 const resume=Math.min(natural,Math.max(dip,(e.resume??Infinity)-e.t));
 const hurry=e.home?Math.min(.22,.092+d*.017):Math.min(.4,.105+d*.021);
 const land=Math.min(natural,resume+hurry);
 return {event:e,age,after:age-land,land,resume,natural};
}
export function eyeReturn(s,live,quiet=false){
 const timing=eyeReturnTiming(s);
 if(!timing)return null;
 const {event:e,age,after,land,resume,natural}=timing,{from}=e,at=e.home??e.at;
 // A step or action launched from planted feet owns the whole pose. It
 // should not inherit the time spent in the air as a lagging shadow.
 if(e.home&&after>=0&&Math.max(s.motion?.start??-1,s.melee?.start??-1,s.dodge?.start??-1,s.shotAt,s.castAt)>=e.t+land-1e-8)return null;
 const dx=at.x-from.x,d=Math.hypot(dx,at.y-from.y);
 // Restore the lead at a steady rate, avoiding a burst of extra speed in
 // the first walking frames after landing under a continuously held key.
 const debt=(land-resume)*(1-unit(after/Math.min(.31,e.life-land)));
 const catchUp=after<=0?0:1-debt/(age-resume);
 const start=unit((Math.min(age,resume)-dip)/(natural-dip));
 const u=land===resume?start:mix(start,1,unit((age-resume)/(land-resume)));
 const arc=4*u*(1-u),near=unit(d/.8),dir=Math.abs(dx)>.08?Math.sign(dx):e.face==='left'?-1:1;
 const press=Math.sin(Math.PI*unit(age/dip));
 const impact=Math.sin(Math.PI*unit(after/.085));
 const rebound=Math.sin(Math.PI*unit((after-.072)/.063));
 const tilt=dir*(.055*press+arc*(.39*u-.31)+.065*impact);
 const squash=.065*press-.03*arc+.09*impact-.018*rebound;
 return {
  event:e,age,after,phase:u,face:e.face,
  point:{x:mix(mix(from.x,at.x,u),live.x,catchUp),y:mix(mix(from.y,at.y,u),live.y,catchUp)},
  lift:arc*Math.min(28,6+near*4+d*4.3)*(quiet?.36:1),
  tilt:quiet?0:tilt*(.4+.6*near),squash:squash*(quiet?.32:1),
  braced:age<dip||after>=0&&after<.085,
  active:after<settle,unfold:e.worn&&age<dip
 };
}

// Pivot the lean near the waist, keeping compression planted at the soles.
// Both hands, clothing and the item share the uncut, original body pose.
export function tiltReturningHero(c,x,y,flight){
 c.translate(x,y);
 c.scale(1+flight.squash*.56,1-flight.squash);
 c.translate(0,-22);c.rotate(flight.tilt);c.translate(-x,22-y);
}
