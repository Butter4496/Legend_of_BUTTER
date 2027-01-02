// A single garment fitted to the complete 01 cells. Face, ears, palms,
// soles and the grip stay in the source sheet, at their original coordinates.
import {hands,model01,strokeBody,overhand,walkingPosture,stepFrames} from './worldtree-butter-model.js?v=bounce356';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {paintPath} from './worldtree-painted-path.js?v=cup394';
import {mantle} from './worldtree-tailoring.js?v=promise407';
import {STAFF} from './worldtree-strikes.js?v=gale327';

const lined='#3e263b',cloth='#71416a',shade='#4d2c50',light='#8e577e',trim='#d295c8';
const cache=new WeakMap();

function garment(c,face,pose,fold=0,design,sample){
 const side=face==='left'||face==='right',back=face==='up';
 const lift=pose===6,impact=pose===7,rest=pose===8;
 const swing=pose>=6;
 const body=strokeBody(pose);
 const gait=walkingPosture(side,pose,design,sample);
 const beat=gait?-gait.turn-3*Math.sin(gait.n*Math.PI/8)*gait.weight:body?-body.lean/2:[0,0,-1,-3,1,3,5,-3,0][pose];
 if(face==='right'){c.translate(168,0);c.scale(-1,1);}
 if(gait){
  c.translate(84+gait.x,150+gait.y);c.rotate(gait.tilt);c.translate(-84,-150);
 }
 const cx=gait?84:body?84+(side?body.lean:Math.round(body.lean*.38)):side?84+(lift?5:impact?-7:rest?-3:-1):84;
 const dy=gait?0:body?body.dip:impact?7:rest?2:lift?-4:(pose===3||pose===5)?-2:0;
 // Holes in the cloth leave the original ears, face and both hands visible.
 function shape(path,fill,edge=lined,width=3.5){
  paintPath(c,path,fill,edge,width);
 }
 function leaveOpen(path){
  const p=new Path2D(path);
  p.rect(0,0,168,256);c.clip(p,'evenodd');
 }
 // The front edge turns back from the brow. Clip only the garment, so
 // the exposed bow, ears and hair come from the same whole recovery cell.
 let hem;
 if(fold){
  // Open the hood from inside the face rim. The open ellipse clears
  // the eyes first, then the crown, and finally the back of the collar.
  hem=new Path2D();
  const rx=side?24+86*fold:22+69*fold,ry=16+(back?113:82)*fold;
  const lift=12*Math.sin(Math.PI*unit(fold/.65));
  hem.ellipse(side?(design?78:59):84,back?74:(design?125:133)-18*fold-lift,rx,ry+lift,side?-.35:0,0,Math.PI*2);
  const mask=new Path2D(hem);mask.rect(0,0,168,256);c.clip(mask,'evenodd');
 }else if(design!=='G'){
  c.save();c.globalCompositeOperation='destination-over';c.fillStyle=lined;
  c.beginPath();c.ellipse(cx,132+dy,51,39,0,0,2*Math.PI);c.fill();c.restore();
 }
 c.lineJoin=c.lineCap='round';
 if((design||body)&&swing&&!back){
  const {x,y,d,angle}=hands(side?'left':'down',pose,design);
  const mask=new Path2D();
  mask.arc(x,y,8,angle+Math.PI,angle+Math.PI*2);
  mask.arc(x-d*Math.sin(angle),y+d*Math.cos(angle),8,angle,angle+Math.PI);
  mask.closePath();
  mask.rect(0,0,168,256);c.clip(mask,'evenodd');
 }else if(swing&&!back){
  if(side)leaveOpen(lift?'M30 133 L46 133 L74 146 L73 162 L32 163Z':'M30 186 L35 169 L68 158 L74 177 L45 191Z');
  else leaveOpen(lift?'M38 141 L58 144 L73 163 L54 176 L42 164Z':'M64 199 L65 150 L94 150 L98 199Z');
 }
 c.translate(cx-84,dy);
 if(design==='G'){
  mantle(c,{profile:side,rear:back,swing,beat,fold,dx:cx-84,dy});
  if(fold){
   c.translate(84-cx,-dy);
   c.clip(new Path2D(side?'M62 111 C68 75 136 80 125 137 Q125 158 84 153 L68 143Z':'M47 117 C47 77 120 78 121 118 Q126 153 84 155 Q43 151 47 117Z'));
   c.strokeStyle=lined;c.lineWidth=10;c.stroke(hem);
   c.strokeStyle='#ffddbe';c.lineWidth=6;c.stroke(hem);
  }
  return;
 }
 const opening=design
  ? (side?'M49 128 Q49 105 79 105 Q102 105 102 125 Q102 147 76 147 Q49 147 49 128Z'
          :'M50 128 Q49 104 84 104 Q119 104 118 128 Q118 147 84 147 Q50 147 50 128Z')
  : side?'M34 133 Q34 110 57 110 C87 109 102 145 81 150 Q36 156 34 138Z':'M49 133 Q51 114 84 111 Q116 114 119 133 Q123 155 84 151 Q45 155 49 133Z';
 if(!back)leaveOpen(opening);
 c.save(); c.translate(84-cx,-dy);
 // The loose hem tucks up into the departing fold.
 if(fold){
  const tuck=ease(unit(fold/.74));
  c.translate(84,143);c.scale(1-.18*tuck,1-.76*tuck);c.translate(-84,-143);
  c.globalAlpha*=1-tuck*tuck;
 }
 // The trailing hem moves with opposite footfalls and settles on stop.
 const left=side?52:26+beat,right=(side?150:142)+beat;
 shape(`M46 149 Q45 158 ${left} 177 Q${left+7} 190 62 187 L85 181 Q113 197 ${right} 179 Q${right-6} 153 119 137 Z`,shade);
 shape(`M72 155 Q66 168 ${left} 177 Q${left+8} 185 52 181 Q67 191 76 182 L85 165 L96 184 Q116 192 ${right-22} 182 Q${right-7} 186 ${right} 175 Q129 159 117 143 Z`,cloth);
 shape(`M${left+3} 177 Q${left+12} 184 52 178 Q65 187 74 180 M98 182 Q115 188 ${right-22} 179 Q${right-7} 183 ${right-3} 175`,null,trim,4);
 c.restore();
 const ear=side?'M108 114 Q127 119 127 135 Q110 140 108 114Z':'M115 122 Q124 119 129 135 Q116 142 115 122Z';
 if(!design)leaveOpen(ear);
 const otherEar='M53 122 Q44 119 39 135 Q52 142 53 122Z';
 if(!design&&!side)leaveOpen(otherEar);
 shape('M30 142 C27 110 52 83 84 83 C117 83 139 110 138 142 Q139 164 120 173 Q100 183 84 175 Q58 185 40 168 Q30 159 30 142Z',shade);
 shape('M32 137 Q34 88 84 85 Q132 89 136 137 Q136 166 104 167 Q92 172 74 168 Q29 169 32 137Z',cloth,null);
 shape('M41 120 Q51 91 85 89 Q107 89 118 105 Q96 97 77 102 Q58 104 41 120Z',light,null);
 shape('M60 98 Q70 93 85 93',null,'#a86b91',3);
 if(back){
  shape('M44 146 Q80 177 125 145 Q110 164 84 166 Q59 165 44 146Z',shade,null);
  shape('M46 157 Q83 191 122 157',null,trim,3.5);
 }else{
  const rim=opening;
  shape(rim,null,lined,11);shape(rim,null,trim,6);
  if(!swing){
   const x=side?82:84;
   shape(`M${x-5} 168 l5 -5 5 5 -5 6Z`,'#ffce73',lined,2.5);
  }
 }
 if(!design)shape(ear,null,lined,2.5);
 if(!design&&!side)shape(otherEar,null,lined,2.5);
 if(fold){
  c.translate(84-cx,-dy);
  // Rolled lining, kept inside the silhouette and away from the palms.
  const edge=new Path2D('M32 142 C29 69 137 69 136 142 Q138 164 121 174 Q102 184 85 176 Q59 185 40 170 Q32 159 32 142Z');
  c.clip(edge);c.strokeStyle=lined;c.lineWidth=16;c.stroke(hem);
  c.strokeStyle=trim;c.lineWidth=10;c.stroke(hem);
 }
}

// One clipping rule for the resident sheet and individual decoded cels.
function coverHair(c,face,design){
 if(design==='G'){
  // Keep the face, the dress, and both planted feet. The opening follows
  // the cheek in profile, so its front has no dark backing or ring.
  const profile=face==='left'||face==='right';
  const path=new Path2D();
  path.ellipse(84,126,profile?39:35,32,0,0,Math.PI*2);
  path.rect(43,144,82,36);path.rect(0,180,168,76);c.clip(path);
  return;
 }
 c.beginPath();c.ellipse(84,135,46,40,0,0,Math.PI*2);
 c.rect(0,143,168,113);c.clip();
}
function dressStep(c,face,pose,paint){
 c.save();coverHair(c,face,'G');paint();c.restore();
 c.save();garment(c,face,pose,0,'G');c.restore();
}
// First use can land inside a dash. Compose only the visible 168 x 256
// whole drawing instead of painting 185 cels before the first frame.
// The curves at the rim depend on subpixel rounding at the original
// sheet coordinates. Reuse one scratch page for all four sheets and
// retain only a walk cycle plus a strike in the ready-to-draw pool.
function wardrobe(design){
 const {cell,height}=model01,tiles=new Map();
 const page=document.createElement('canvas');
 page.width=cell*stepFrames.length;page.height=5*height;
 const c=page.getContext('2d');
 if(!c)return null;
 return function dress(sheet,col,row,face,frame,layout){
  const {sample}=frame;
  const base=layout.frames===null?layout.poseBase??model01.columns:0;
  const pose=layout.sourceRow===4?overhand[frame.pose][0]:sample?.pose??base+frame.pose;
  const x=(sample?.index??frame.pose)*cell,y=(layout.sourceRow??facingColumn[face])*height;
  const key=x+':'+y+':'+pose;
  const entry=tiles.get(key);
  if(entry){
   tiles.delete(key);
   if(entry.sheet===sheet&&entry.tile.width===cell&&entry.tile.height===height){
    tiles.set(key,entry);return entry.tile;
   }
  }
  const tile=document.createElement('canvas');tile.width=cell;tile.height=height;
  const out=tile.getContext('2d');if(!out)return null;
  c.save();c.clearRect(x,y,cell,height);c.translate(x,y);
  c.save();if(design)coverHair(c,face,design);
  c.drawImage(sheet,col*cell,row*height,cell,height,0,0,cell,height);c.restore();
  garment(c,face,pose,0,design,sample);c.restore();
  out.drawImage(page,x,y,cell,height,0,0,cell,height);
  if(tiles.size>=32){
   const [old,{tile:expired}]=tiles.entries().next().value;
   tiles.delete(old);expired.width=expired.height=0;
  }
  tiles.set(key,{tile,sheet});
  return tile;
 };
}

export function hoodedArt(art){
 const sheet=art.butter;
 if(!sheet||sheet.naturalWidth!==art.butterLayout.cell*art.butterLayout.columns||sheet.naturalHeight!==1024||!globalThis.document?.createElement||!globalThis.Path2D)return art;
 let result=cache.get(art);
 if(result?.garment.base===sheet)return result;
 const {design}=art.butterLayout;
 const dress=wardrobe(design);if(!dress)return art;
 const butterLayout={...art.butterLayout,dress};
 result=Object.assign(Object.create(art),{butterLayout,garment:{base:sheet,source:art,dressStep}});
 cache.set(art,result);
 return result;
}

// Pay for the scratch surface once, while entering the loom or resuming
// with the shroud. All other poses wait until they are actually visible.
export function prepareHood(art,face){
 if(cache.get(art)?.garment.base===art.butter)return;
 const {butter,butterLayout:layout}=hoodedArt(art);
 layout.dress?.(butter,0,facingColumn[face],face,{pose:0},layout);
}

// Stealth ends on input. The full hood stays through the contact pose.
export const wearingHood=s=>!!(s.worn||s.melee?.fromShroud);

const unit=t=>Math.max(0,Math.min(t,1));
const ease=t=>t*t*(3-2*t);
export function hoodRelease(s){
 if(s.worn)return null;
 const e=s.events.findLast(e=>e.type==='shedHood'||e.type==='veil');
 if(e?.type!=='shedHood'||e.scene!==s.scene)return null;
 const t=s.clock-e.t-STAFF.contactHold;
 if(t<0||t>=.36)return null;
 return {face:e.face,at:e.at,fold:ease(unit(t/.17)),flow:t/.36};
}

// The cloth is separate from the source body only while rolling off. The
// previous normal/hooded walking and weapon caches remain immutable.
export function rollHood(c,art,x,feet,options,swing,fold,pose=art.butterLayout.staffFrames[2]){
 const layout=art.butterLayout;
 if(layout?.cell!==168||!layout.staffFrames||fold>=1||!globalThis.Path2D)return;
 const k=options.size/layout.unit;
 c.save();c.translate(Math.round(x-layout.center*k),Math.round(feet-layout.foot*k));c.scale(k,k);
 garment(c,swing.face,pose,fold,layout.design);
 c.restore();
}

// Let the two ends unfurl behind the shoulder and curl up under their own
// momentum. Anchor them at contact once free, even if the next action moves.
export function looseCloth(c,release,x,feet,size,quiet){
 const {face,flow:t}=release,profile=face==='left'||face==='right';
 const span=quiet ? .62 : 1;
 c.save();c.translate(x,feet);c.scale(size/52,size/52);
 c.lineCap=c.lineJoin='round';
 for(const flip of profile?[face==='left'?1:-1]:[-1,1]){
  const lag=!profile&&flip<0 ? .11 : 0;
  const u=unit((t-lag)/.89);
  if(!u||u===1)continue;
  const pull=ease(unit(u/.52)),free=ease(unit((u-.42)/.58));
  const reach=(profile?22:16)*span,arch=Math.sin(Math.PI*u);
  const tip=15+reach*pull+free*7*span,root=8+free*(tip-8);
  const lift=(profile?22:flip<0?17:12)*span,peak=lift*pull;
  const drift=free*span;
  const base=-8-3*arch-free*lift-9*drift;
  const tail=-6-peak+4*Math.sin(2*Math.PI*u)-19*drift;
  const dx=tip-root,thick=arch*(profile?15:12);
  c.save();c.scale(flip,1);
  c.globalAlpha*=1-free*free;
  c.beginPath();c.moveTo(root,base);
  c.bezierCurveTo(root+dx*.64,base+7*arch,tip-10*arch,tail+thick*.45,tip,tail);
  c.quadraticCurveTo(tip-2*arch,tail-thick*.56,tip-5*arch,tail-thick*.22);
  c.quadraticCurveTo(tip-9*arch,tail-thick*.73,tip-12*arch,tail-thick*.12);
  c.bezierCurveTo(tip-17*arch,tail+2*arch,root+dx*.39,base-thick*.8,root,base-thick);
  c.closePath();c.fillStyle=cloth;c.fill();c.strokeStyle=lined;c.lineWidth=1.5;c.stroke();
  c.beginPath();c.moveTo(root,base-2*arch);
  c.bezierCurveTo(root+dx*.57,base+4*arch,tip-12*arch,tail+thick*.33,tip-3*arch,tail);
  c.strokeStyle=trim;c.lineWidth=1.5;c.stroke();
  if(!quiet&&u>.34){
   const d=2.4*Math.sin(Math.PI*(u-.34)/.66);
   c.translate(tip+3,tail-2);c.beginPath();c.moveTo(0,-1.5*d);c.lineTo(d,0);
   c.lineTo(0,1.5*d);c.lineTo(-d,0);c.closePath();c.fillStyle='#ffe4a3';c.fill();
  }
  c.restore();
 }
 c.restore();
}
