// These are consequences in the room, not more items or collision tiles.
// Attach each detail to the furniture itself, below the actor layer.
// Reading an old memory or coming back cannot restart its animation.
import {trips} from './worldtree-promises.js?v=promise407';
import {unit,out,oval} from './worldtree-effect-ink.js?v=ink368';
import {pebble,souvenir} from './worldtree-souvenirs.js?v=promise407';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {stoneInterval,stoneFall,toastOpen,toastLand} from './worldtree-visit-beats.js?v=promise407';

const edge='#76524c',gold='#ffe5a0',teal='#42666b',aqua='#ccf8eb';
const anchors={ // from the foot of the relevant piece of furniture
 ripple:[-12,-17],lily:[-15,-12],pebble:[-19,-3],
 hush:[-9,-10],toast:[.5,-39],ember:[-15,-18],cake:[-2,-23]
};
export const placeAnchor=key=>anchors[key];
const forProp=Object.fromEntries(Object.keys(anchors).filter(k=>k!=='cake').map(k=>[trips[k].prop,k]));
const bounce=(age,duration)=>Math.sin(Math.PI*unit(age/duration));
function cairn(c,t){
 oval(c,0,.4,9,2.2,'#653d473f');
 for(const [i,col] of ['#ad725b','#e1ac74','#ffdc98'].entries()){
  const age=t-i*stoneInterval,fall=unit(age/stoneFall);
  if(!fall)continue;
  // Accelerate into the exact clack, then let the smaller stones settle.
  const size=out(fall*4),land=age-stoneFall;
  const tap=bounce(land,.082),hop=bounce(land-.054,.13)*(.6+i*.22);
  const y=-2-i*5.2-14*(1-fall*fall)+.4*tap-hop;
  pebble(c,i===1?-1:1,y,(8-1.9*i)*size*(1+.045*tap),3.2*size*(1-.1*tap),col);
 }
 const bloom=out((t-stoneInterval*2-stoneFall-.04)/.37);
 if(!bloom)return;
 c.save();c.translate(-2,-13);c.scale(bloom,bloom);
 const b=brush(c);
 b.path('M-1 0 Q-5 1 -6 -4 Q-2 -4 -1 0Z','#a7bd6f','#56694d',.83);
 b.path('M-1 0Q-1 -5 3 -4Q4 -1 -1 0Z','#8bb071','#56694d',.83);
 b.oval(-1,-4,1.8,1.85,'#ffeec2',edge,.79);c.restore();
}
function lily(c,t){
 const n=out((t-.35)/.48);if(!n)return;
 c.save();c.scale(n,n);
 const b=brush(c);
 b.oval(.4,1,9.5,3.5,'#2d544c65');
 b.path('M0 0 L-5 3 C-14 0 -6 -5 2 -4 C12 -3 10 4 -2 3Z','#89c16f','#446b5b',.95);
 b.path('M-7 -1 Q-5 -3 2 -3 M1 0L5 1',null,'#cee890',.92);
 b.path('M1 0Q-6 -1 -5 -5Q-1 -6 1 -2Q4 -7 7 -5Q7 -1 1 0Z','#f798a9','#9a5165',.82);
 b.path('M1 0Q-4 -4 1 -8Q5 -5 1 0Z','#ffe1cb','#bd6375',.8);
 b.path('M-3 -4L0 -1M3 -2L5 -4',null,'#fffad4',1.1);
 b.oval(1,-1,1.6,.9,gold);
 c.restore();
}
function basin(c,t){
 const n=out((t-.21)/.48);if(!n)return;
 // Two glass beads hang from the spout, over the side of the basin.
 c.save();c.translate(-.5,-3);c.rotate(.18*bounce(t-.42,.67));c.scale(n,n);
 const b=brush(c);
 b.path('M-1 0Q-6 2 -5 11 M0 0Q-4 1 -2 6',null,teal,1.2);
 b.oval(-2,6,1.7,2.15,gold,edge,.88);
 b.oval(-5,11,3.6,4,'#71c4de',teal,1);
 b.oval(-5.4,11.6,2.5,2.25,'#a9f5e3');
 b.oval(-6,10,.95,1.25,'#fff7da');c.restore();
}
function chapel(c,t){
 const n=unit(t/.16);if(!n)return;
 // The first contact is the source of the reply. Let both stones rest
 // together on a short cord after the echo.
 const gap=(1-n)*9+1.4*bounce(t-.16,.46);
 const k=out((t-.54)/.64);
 c.save();c.translate(-5+4*k,-14+14*k);
 c.globalAlpha*=unit(t/.065);
 for(const side of [-1,1]){
  const x=side*(3.62+gap),y=side*.45;
  pebble(c,x,y,3.76,3.1,side<0?'#e3aa74':gold);
 }
 if(k){
  c.globalAlpha*=k;
  const b=brush(c);
  b.path('M-5 2Q-2 7 2 2 Q1 7 -4 8',null,'#a04545',1.24);
  b.oval(.5,4,1.45,1.5,gold,edge,.8);
 }
 c.restore();
}
function oven(c,t){
 const k=out((t-toastOpen)/.2);if(!k)return;
 const b=brush(c);
 // The old hearth ledge is behind the up-facing hair. Two chestnuts
 // pop from the fire and cool on a small enamel pan on the oven dome.
 const u=unit((t-toastOpen)/(toastLand-toastOpen)),air=Math.sin(Math.PI*u);
 const rest=out((t-toastLand)/.28);
 const shelf=out((t-toastOpen)/.34);
 c.save();c.translate(0,3*(1-shelf));c.scale(shelf,shelf);
 b.oval(0,4.7,9,1.65,'#683b4552');
 b.path('M-14 0 Q-13 5 -9 5 L9 5 Q13 5 14 0Z','#c8684b',edge,1.1);
 b.oval(0,.3,14.4,2.15,'#ffe6b6',edge,1);
 b.path('M-6 3 L2 3 M4 3 L6 3',null,'#ffbd76',.86);
 c.restore();
 for(const side of [-1,1]){
  const x=side*(5.1+1.3*u+.9*rest),y=-1+19*(1-u)-13*air-1.5*bounce(t-toastLand,.24);
  c.save();c.translate(x,y);c.rotate(side*(.17+air*.43+.31*rest));c.scale(k,k);
  if(side===1){
   b.path('M-1 -6Q7 -1 5 3 C4 7 -5 5 -5 2Q-5 -2 -1 -6Z','#774342','#543542',1);
   b.path('M-3 2L3 3M-1 -3L2 -1',null,'#dd9256',1.15);
   b.oval(-1,-1,.86,.7,'#edb070');
  }else souvenir(c,'toast',0,0,.6);
  c.restore();
 }
}
function pillow(c,t){
 const n=out((t-.27)/.63);if(!n)return;
 c.save();c.translate(-.5,-.4);c.scale(n,n);
 const b=brush(c);
 b.path('M-5 4Q-7 -3 -2 -7L-1 -3Q3 -6 3 -9 Q9 -3 5 3Q1 7 -5 4Z','#f38b54','#a15846',.95);
 b.oval(0,1,3.6,2.75,gold);
 b.path('M-2 0Q0 2 2 0',null,'#a15846',1);
 c.restore();
}
const ornaments={ripple:basin,lily,pebble:cairn,hush:chapel,toast:oven,ember:pillow};
export function placeMemory(c,s,o,quiet){
 const key=forProp[o.kind];if(!key)return;
 const trip=trips[key];
 if(!trip||s.scene!==trip.room||!s.promises?.[trip.id]?.kept?.includes(key))return;
 const v=!quiet&&s.events.findLast(e=>e.type==='visit'&&e.scene===s.scene&&e.what==='kept'&&e.key===key);
 const [x,y]=anchors[key];
 c.save();c.translate(o.x*32+16+x,o.y*32+27+y);
 ornaments[key](c,v?s.clock-v.t:5);
 c.restore();
}
// One leaf opens over Butter, with its curved stem on Naia's side. The
// lower rim sits just above the ears. No bobbing in reduced motion.
function shelter(c,p,a,t){
 const side=a.x<p.x?-1:1;
 const open=out((t-.16)/.55)*(1-out((t-2.9)/.49));
 if(open<=0)return;
 c.save();
 const high=a.y<p.y-.57;
 const dx=(high?-2:5)+8*(1-open),dy=-26+10*(1-open);
 c.translate(p.x*32+16+side*dx,p.y*32+dy);
 c.scale(side,1);
 // In a narrow aisle Naia can be behind Butter. In that case Butter
 // supports the leaf herself rather than crossing either character's eyes.
 const beside=Math.abs(a.x-p.x)>1.03&&Math.abs(a.y-p.y)<1.17;
 const u=(beside?Math.abs(a.x-p.x)*32-(high?9:6):13)-dx;
 const v=(beside?(a.y-p.y)*32+(high?15:13):12)-dy;
 const b=brush(c);
 c.beginPath();c.moveTo(0,-6);
 c.bezierCurveTo(18,-4,Math.min(u+5,22),v*.88,u,v);
 c.strokeStyle='#47624a';c.lineWidth=2.7*open;c.stroke();
 c.strokeStyle='#bcd57f';c.lineWidth=1.08*open;c.stroke();
 b.oval(u,v,1.5*open,1.75*open,'#e9ca9b','#776249',.86*open);
 c.scale(open*(high?.81:1),.68+.32*open);
 b.path('M-23 1 Q-21 -12 -3 -14 Q17 -17 27 -1 Q21 -2 17 3 Q8 0 3 5 Q-5 0 -11 4 Q-16 0 -23 1Z','#73af78','#42684e',1.2);
 b.path('M-21 -1 Q-14 -15 3 -13 Q10 -12 14 -4 Q2 -7 -13 -1Z','#a8d875');
 b.path('M-11 2 Q-8 -9 1 -13 Q-4 -6 3 3 M1 -13 Q11 -12 17 1 M-12 -6 L-7 -8',null,'#dff09e',1.17);
 b.oval(-9,-11,2.8,2.68,'#86d5db',teal,.9);
 b.oval(-10,-11.6,.95,1.12,aqua);
 if(t<1.2){
  const k=unit((t-.58)/.61);
  b.oval(17,3+16*k*k,1.4*(1-k),2.3*(1-k),aqua,teal,.55);
 }
 c.restore();
}
function blanket(c,a,t){
 const fold=out((t-.59)/.67);
 if(fold<=0)return;
 c.save();
 c.translate(a.x*32+16,a.y*32+16-2*bounce(t-.61,.65));
 c.scale(.65+.35*fold,fold);
 const b=brush(c);
 b.path('M-10 -3Q1 2 10 -3 Q14 0 12 6 Q12 10 5 9 Q-1 12 -6 9 Q-13 10 -12 5 Q-14 0 -10 -3Z','#488780','#563e4b',1);
 b.path('M-9 2Q-6 5 6 4L3 8 Q-9 7 -9 2Z','#69a294');
 b.path('M-11 3 Q1 10 10 5 M-7 8L-8 10 M6 8L7 10',null,'#d5edac',.98);
 b.path('M-10 -4 Q-2 0 10 -4 Q14 -1 10 1 Q2 5 -10 1 Q-14 0 -10 -4Z','#85bca0','#47605a',.88);
 b.path('M-8 -2Q-2 1 9 -2',null,'#c6e597',.85);
 b.path('M0 0L2.6 2.5L0 5L-2.6 2.5Z',gold,edge,.75);
 c.restore();
}
export function linger(s,v){
 return !s.motion&&!s.melee&&!s.leap&&!s.glide&&!s.hook&&!s.worn&&
  s.walkEnded<=v.t&&Math.hypot(s.p.x-v.at.x,s.p.y-v.at.y)<1.5;
}
export function sharedCover(c,s,v,p,a,quiet){
 if(!a||!linger(s,v)||a.solid<.4||a.speed>.13)return;
 const t=s.clock-v.t;
 if(t>=4.2)return;
 c.save();c.globalAlpha*=a.solid*unit((4.2-t)/.5);
 if(v.key==='lily')shelter(c,p,a,quiet?1.7:t);
 if(v.key==='ember')blanket(c,a,quiet?1.7:t);
 c.restore();
}
