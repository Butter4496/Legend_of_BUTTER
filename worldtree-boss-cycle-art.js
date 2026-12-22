import {bossOpen,OPEN_SECONDS} from './worldtree-boss-cycles.js?v=weave339';
import {foeInvulnerable,FOE_HURT_SECONDS} from './worldtree-foe-hurt.js?v=combat201';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {unit,wash,glint} from './worldtree-effect-ink.js?v=ink368';

// Feet to crown in world units, including each fighter's horns or headdress.
const crest={bow:76,sword:81,rope:90,shroud:76,crown:86,uros:105};
const ink='#713845',bud='#ffc052',light='#fff9d5',glow=[light,bud,light];
const fill=closed=>closed?'#af765f':bud;

// The two petals fold as the opening closes. The centre dims on contact
// and only fills again when a new strike can wound the exposed body.
export function bossOpening(c,b,time,hero,quiet=false,tile=32){
 if(!bossOpen(b,time))return;
 const foot=groundPixel(b.p),left=b.duel.openUntil-time,age=OPEN_SECONDS-left;
 const size=Math.max(1,Math.min(1.45,23/tile));
 const x=foot.x,y=foot.y-(crest[b.id]??90)-(size-1)*10;
 const lift=quiet?0:Math.sin(Math.PI*unit(age/.26))*3;
 const closed=foeInvulnerable(b,time),colour=fill(closed);
 const ready=closed ? .64*unit(1-(b.hurtUntil-time)/FOE_HURT_SECONDS) : 1,remaining=unit(left/OPEN_SECONDS);
 // Butter can pass behind the boss. Fade into two small edge glints
 // on the horns instead of moving the signal across her face.
 const clear=(xx,yy,w,h)=>hero?unit(Math.max(Math.abs(hero.x-xx)-18-w*size,
  hero.y-47-yy-h*size,yy-hero.y-2-h*size)/8):1;
 const main=clear(x,y-lift,16,9);
 if(main<1){
  for(const side of [-1,1]){
   const xx=x+side*(27+6*size),yy=y+10-lift;
   const strength=(1-main)*clear(xx,yy,5,7);
   if(!strength)continue;
   c.save();c.globalAlpha*=strength*(.65+.35*unit(left/.26));
   glint(c,xx,yy,size*(4.2+ready*3),[ink,bud,colour],side*.15);
   if(!closed)glint(c,xx,yy,size*3.2,glow,side*.15);
   c.restore();
  }
 }
 if(!main)return;
 c.save();c.globalAlpha*=main*(.65+.35*unit(left/.26));
 c.translate(x,y-lift);c.scale(size,size);
 openingStar(c,remaining,ready,closed,quiet?0:Math.sin(age*5)*.072);
 c.restore();
}

// The notebook shows the same unfurled mark without a running encounter.
export function openingStar(c,remaining=.84,ready=1,closed=false,flutter=0){
 for(const side of [-1,1]){
  c.save();c.scale(side,1);c.translate(4,2);
  c.rotate(.4-.56*remaining+flutter);
  c.scale(.35+.65*remaining,.95);
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(2,-4,13,-6);
  c.quadraticCurveTo(10,4,0,2);c.closePath();wash(c,bud,ink,1.14);
  c.beginPath();c.moveTo(2,0);c.quadraticCurveTo(6,-2,9,-3);wash(c,null,light,1.13);c.restore();
 }
 const k=.74+ready*.26;c.save();c.scale(k,k);
 c.beginPath();c.moveTo(0,-9);
 for(let i=0;i<4;i++){
  c.quadraticCurveTo(1.8,-2.1,9,0);c.rotate(Math.PI/2);
 }
 wash(c,fill(closed),ink,1.2);
 if(!closed)glint(c,0,0,5.6,glow);
 c.restore();
}
