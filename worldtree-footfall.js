// The planted foot owns the sound and the mark. No timers or extra events
// in the simulation, and no reads from the random stream used by enemies.
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {distanceToCourse} from './worldtree-openfield-layout.js?v=purpose316';
import {orchardBridge,millDeck,yardCrossing} from './worldtree-journey-trails.js?v=gather341';
import {tracks} from './worldtree-journey-scenery.js?v=gather341';
import {routes} from './worldtree-trail-art.js?v=gather341';

export function underfoot(scene,p){
 const {x,y}=p;
 if(scene==='lake'){
  if((y===8||y===9)&&x>=18&&x<=20||y===7&&(x===19||x===20))return 'board';
  return null;
 }
 if(scene==='southwall'&&orchardBridge(p))return 'stone';
 if(scene==='millRace'&&millDeck(p))return 'board';
 if(scene==='freightCut'&&yardCrossing(p))return 'iron';
 const paths=tracks[scene]??routes[scene];
 if(!paths)return null;
 // Sample at the shoe, slightly south of the actor's tile centre.
 const road=paths.some(([width,line])=>distanceToCourse(line,x,y+.32)<=width/64);
 if(scene==='hub')return road||y===8&&Math.abs(x-12)<=1?'stone':'grass';
 if(scene==='witch')return road?'ash':'stone';
 if(scene==='works'||scene==='freightCut')return 'dirt';
 return road?'dirt':'grass';
}

export function footfall(s,step){
 // An impact bounces back to the same tile. A switch of rooms, a
 // teleport, or a suspended stride cannot leave a step on the new floor.
 if(!step||step.to!==s.p||step.dash||step.exit||step.impact||step.recoil||
    s.watch||s.glide||s.leap||s.hook||s.gathered||s.melee||s.finisher||s.cart||
    s.relicBoss?.hp||s.uros?.hp||s.clock-s.shotAt<.25||s.clock-s.castAt<.23||
    s.foes.some(e=>e.hp>0&&Math.hypot(e.p.x-s.p.x,e.p.y-s.p.y)<3.5))return null;
 const material=underfoot(s.scene,s.p);
 if(!material)return null;
 return {at:s.p,face:step.face,t:s.walkEnded,side:s.strides?1:-1,material};
}

export function stepMark(c,s,foot){
 if(!foot||s.p!==foot.at||s.walkEnded!==foot.t||s.motion?.dash||s.melee)return;
 const u=(s.clock-foot.t)/.19;
 if(u<0||u>=1)return;
 const {material,side}=foot;
 if(material!=='grass'&&material!=='dirt'&&material!=='ash')return;
 const [dx,dy]=DIRECTIONS[foot.face],{x,y}=groundPixel(foot.at);
 c.save();
 c.translate(x-3*dx+side*dy*3.4,y-1.35*dy-side*dx*1.25);
 c.globalAlpha*=.8*(1-u*u);
 if(material==='grass'){
  // Two blades bend aside, then uncurl in place, below the heel.
  c.scale(dy?dy*side:-dx,1);
  const h=1.3+3.4*Math.sin(Math.min(1,1.5*u)*Math.PI*.5);
  c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(1,-h,5,-h);
  c.quadraticCurveTo(4,-.6,1,.3);c.fillStyle='#709456';c.fill();
  c.beginPath();c.moveTo(1,.4);c.quadraticCurveTo(3.6,-h*.76,7,-h*.56);
  c.quadraticCurveTo(5,-.2,1,.4);c.fillStyle='#d9e697';c.fill();
 }else{
  const ash=material==='ash',drift=3*u*(2-u);
  c.translate(-dx*drift,-dy*drift*.55);
  c.scale(dx?-dx:dy*side,1);
  c.lineCap='round';c.lineWidth=1.1;
  c.strokeStyle=ash?'#b9737e':'#b28d67';
  c.beginPath();c.moveTo(-2,0);c.quadraticCurveTo(1,1.4,4,.1);c.stroke();
  c.strokeStyle=ash?'#ffe1ba':'#ffebbf';c.lineWidth=1.4;
  c.beginPath();c.moveTo(1,-1);c.quadraticCurveTo(4,-.3,5+u*2,-1.8);c.stroke();
 }
 c.restore();
}
