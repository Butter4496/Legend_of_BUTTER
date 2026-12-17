import {DODGE} from './worldtree-dodge.js?v=tempo385';
import {STAFF} from './worldtree-strikes.js?v=gale327';
import {glint,honey,wash,unit} from './worldtree-effect-ink.js?v=ink368';

const cool=['#425875','#8ac6de','#eeffff'];
const ease=u=>u*u*(3-2*u);

// Displace the complete drawing and held item together. The shadow stays
// at the feet, and even an immediate counter is planted by real contact.
export function dodgePose(s,quiet){
 const d=s.dodge;
 if(!d||s.finisher||s.hook||s.motion?.dash||s.worn||s.leap||s.glide||s.clock<s.secretCaughtUntil)return null;
 const age=s.clock-d.start,hit=d.hit==null?Infinity:s.clock-d.hit;
 if(age<0||age>=DODGE.landing&&hit>=.32)return null;
 const side=d.face==='left'||d.face==='down'?1:-1;
 const apex=.09;
 const spring=age<apex?1-(1-age/apex)**2:1-ease(unit((age-apex)/(DODGE.landing-apex)));
 const hand=s.melee?unit((s.clock-s.melee.start)/STAFF.wind):0;
 const strength=spring*(1-ease(hand));
 const x=side*strength*(quiet?1.2:5.3),lift=strength*(quiet?1.8:6.1);
 return {age,hit,x,lift,side,airborne:age<DODGE.landing,angle:quiet?0:side*.086*strength};
}

export function dodgeWake(c,x,y,pose,quiet){
 const {age,hit,side}=pose,u=unit(age/DODGE.landing);
 if(u>=1)return;
 const ink=hit<Infinity?honey:cool;
 c.save();c.translate(x,y);c.scale(side,1);
 c.globalAlpha*=.95*(1-ease(unit((u-.53)/.47)));
 // One thin crescent curls away from the planted foot, low enough to
 // keep the face, attack marks and incoming silhouettes clear.
 const spread=quiet?1:.64+.46*(1-(1-u)**3);
 c.scale(spread,spread);
 c.beginPath();c.moveTo(12,2);
 c.bezierCurveTo(-15,8,-26,-3,-10,-18);
 c.bezierCurveTo(-19,-4,-10,3,12,2);
 wash(c,ink[1],ink[0],.8);
 c.beginPath();c.moveTo(-15,-11);c.quadraticCurveTo(-21,1,1,3);
 wash(c,null,ink[2],.95);
 c.restore();
}

export function dodgeGlint(c,x,y,pose,quiet){
 const {hit,side}=pose;
 if(hit>=.32)return;
 const u=unit(hit/.32);
 c.save();c.translate(x+side*(quiet?25:24+5*u),y-(quiet?31:27+7*u));
 c.globalAlpha*=1-ease(unit((u-.36)/.64));
 glint(c,0,0,quiet?5.6:6.4+.95*Math.sin(Math.PI*2*u),honey,.11);
 glint(c,-5*side,5,2.6,honey,-.18);
 c.restore();
}
