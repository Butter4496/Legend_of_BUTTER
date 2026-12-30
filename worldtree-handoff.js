// The presentation clock is local to an acquisition event. It never delays a
// step, changes the saved equipment, or shortens the giver's dialogue.
const rest=1.72,end=2;
const unit=n=>Math.max(0,Math.min(1,n));
export function gatherGift(s){
 const gift=s.events.findLast(e=>e.type==='acquire');
 if(!gift||gift.stowed||gift.gather||gift.id!==s.equipped)return;
 const age=s.clock-gift.t;
 if(age<0||age>=rest)return;
 gift.gather={age,x:s.p.x,y:s.p.y};
}
export function handoffMotion(e,age){
 if(age<0||age>=end||e.stowed)return null;
 const start=e.gather?.age??rest;
 const duration=e.gather?Math.min(end-start,start<.2 ? .29 : .24):end-rest;
 // Standing exchanges linger for the answering treasure. Walking brings
 // the gift straight from its screen position into the moving grip.
 const u=unit((age-start)/duration);
 if(u===1)return null;
 return {u,t:u*u*(3-2*u),display:Math.min(start,age)};
}
