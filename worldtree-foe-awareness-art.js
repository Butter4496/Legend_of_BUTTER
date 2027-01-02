// Field punctuation belongs to the actor, never to an NPC speech bubble.
import {BUTTER_WORLD_SIZE} from './worldtree-actor-density.js?v=focus187';
// A look is not yet an attack. Reserve the exclamation mark for a wind-up.
const question=[[-3,2],[-2,.6],[0,0],[2,.45],[3,1.9],[2.6,3.6],[.5,5],[0,6.4]];
const eye=[[-6.6,5],[-4.1,2.5],[-2,1.25],[0,1],[2,1.25],[4.1,2.5],[6.6,5],[4.1,7.5],[2,8.75],[0,9],[-2,8.75],[-4.1,7.5]];
export function signal(c,x,y,search,listening=false){
 c.save();c.lineJoin='round';c.lineCap='round';
 if(!search){
  c.beginPath();for(const [dx,dy]of eye)c.lineTo(x+dx,y+dy);
  c.closePath();c.fillStyle='#fff5d7';c.fill();
  c.strokeStyle='#60394d';c.lineWidth=1.3;c.stroke();
  c.lineWidth=4.7;c.beginPath();c.moveTo(x,y+4.6);c.lineTo(x,y+5.4);c.stroke();
  c.lineWidth=1.45;c.strokeStyle='#fff';c.beginPath();c.moveTo(x-.8,y+4);c.lineTo(x-.8,y+4.1);c.stroke();
  c.restore();return;
 }
 for(const [color,width]of [[listening?'#365864':'#60394d',4.2],[listening?'#b3f6e7':'#fff2d5',2.36]]){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();
  for(const [i,[dx,dy]]of question.entries()){
   if(i)c.lineTo(x+dx,y+dy);else c.moveTo(x+dx,y+dy);
  }
  c.moveTo(x,y+10.8);c.lineTo(x,y+11);c.stroke();
 }
 c.restore();
}
export const stunActive=(e,clock)=>e.hp>0&&e.phase==='stun'&&Number.isFinite(e.since)&&Number.isFinite(e.until)&&clock>=e.since&&clock<e.until;
export function awarenessMark(c,s,e,p,top,quiet=false,hero=null){
 const a=e.awareness;if(!e.hp||!a||stunActive(e,s.clock))return;
 const listening=a.mode==='listen',search=a.searchAt!=null,age=s.clock-(search?a.searchAt:a.noticedAt);
 // Once this body has been struck it cannot announce the old sighting
 // again, even after the recoil or the attack alert clears.
 if(e.hitAt>=(search?a.searchAt:a.noticedAt))return;
 if(age<0||age>(search ? .75 : .55)||['strike','tumble','gone'].includes(e.phase))return;
 const feet=(p.y+.85)*32,head=Number.isFinite(top)?top:feet-43;
 const clearance=e.kind==='guard'||e.kind==='raider'?9:6;
 const y=Math.round(head-clearance-(quiet?0:1.4*Math.sin(Math.min(1,age/.22)*Math.PI)));
 let x=Math.round((p.x+.5)*32);
 if(hero){
  const hx=(hero.x+.5)*32,hy=(hero.y+.88)*32;
  if(Math.abs(x-hx)<24&&y+14>hy-52&&y-3<hy)x=hx+(x<hx?-1:1)*26;
 }
 signal(c,x,y,search||listening,listening);
}

// Status follows the real stagger window, including a shield break that dealt
// no HP damage. Keep it above whole source bodies; do not invent a hurt pose,
// health display, target lane, bonus damage or additional stun duration.
export function stunMark(c,s,e,p,bodyTop,quiet=false,hero=null){
 if(!stunActive(e,s.clock)||!Number.isFinite(bodyTop))return false;
 const x=(p.x+.5)*32,y=bodyTop-7,angle=quiet?0:(s.clock-e.since)*7;
 c.save();c.lineWidth=1;c.strokeStyle='#756052';c.fillStyle='#f6db94';
 for(let i=0;i<2;i++){
  const turn=angle+i*Math.PI;let xx=Math.round(x+Math.cos(turn)*9),yy=Math.round(y+Math.sin(turn)*2);
  if(hero){
   // In close vertical melee the enemy's head sits behind Butter's face.
   // Move only the small status star outside her whole-body reservation.
   const hx=(hero.x+.5)*32,hy=(hero.y+.88)*32,half=BUTTER_WORLD_SIZE/2,left=hx-half,right=hx+half;
   if(yy+4>hy-BUTTER_WORLD_SIZE&&yy-4<hy+3&&xx+4>left&&xx-4<right){
    yy=Math.round(bodyTop+7+Math.sin(turn)*2);
    if(yy+4>hy-BUTTER_WORLD_SIZE&&yy-4<hy+3)xx=x<=left?left-4:x>=right?right+4:xx<hx?left-4:right+4;
   }
  }
  c.beginPath();
  for(let point=0;point<10;point++){
   const a=point*Math.PI/5-Math.PI/2,r=point%2?1.3:3.1,px=xx+Math.cos(a)*r,py=yy+Math.sin(a)*r;
   if(point)c.lineTo(px,py);else c.moveTo(px,py);
  }
  c.closePath();c.fill();c.stroke();
 }
 c.restore();return true;
}
