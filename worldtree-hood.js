// A single garment fitted to the complete native187 cells. Face, ears, palms,
// soles and the grip stay in the source sheet, at their original coordinates.
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {STAFF} from './worldtree-strikes.js?v=gale327';

const lined='#3e263b',cloth='#71416a',shade='#4d2c50',light='#8e577e',trim='#d295c8';
const cache=new WeakMap();

function garment(c,face,pose,sword=false,fold=0){
 const side=face==='left'||face==='right',back=face==='up';
 const lift=pose===6,impact=pose===7,rest=pose===8;
 const swing=pose>=6;
 const beat=[0,0,-1,-3,1,3,5,-3,0][pose];
 if(face==='right'){c.translate(168,0);c.scale(-1,1);}
 const cx=side&&impact?86:lift&&!side&&!back?90:84;
 const dy=impact?9:rest?2:lift?-4:0;
 // Holes in the cloth leave the original ears, face and both hands visible.
 function shape(path,fill,edge=lined,width=3.5){
  const p=new Path2D(path);
  if(fill){c.fillStyle=fill;c.fill(p);}
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(p);}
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
  hem.ellipse(side?57:84,back?74:143-23*fold-lift,rx,ry+lift,side?-.35:0,0,Math.PI*2);
  const mask=new Path2D(hem);mask.rect(0,0,168,256);c.clip(mask,'evenodd');
 }else{
  c.save();c.globalCompositeOperation='destination-over';c.fillStyle=lined;
  c.beginPath();c.ellipse(cx,132+dy,51,39,0,0,2*Math.PI);c.fill();c.restore();
 }
 c.lineJoin=c.lineCap='round';
 if(swing&&!back){
  if(side){
   if(lift){
    if(!sword)leaveOpen(face==='right'?'M57 93 L70 82 L84 78 L45 139 L34 130 Z':'M47 88 L69 94 L44 145 L33 137 Z');
    leaveOpen('M25 150 Q24 118 48 129 L53 143 L81 157 L77 171 L40 157 Z');
   }
   else leaveOpen('M36 183 Q37 166 62 167 L77 170 L74 183 L57 187 L52 203 L25 201 Z');
  }else if(lift){
   if(!sword)leaveOpen('M23 81 L80 75 L83 152 L66 155 L57 103 L29 99 Z');
   leaveOpen('M61 142 L83 144 Q99 152 98 165 L70 171 L60 158 Z');
  }
  else leaveOpen('M68 167 Q82 159 98 170 L101 186 L92 197 H64 Z');
 }
 c.translate(cx-84,dy);
 if(!back){
  if(side){
   leaveOpen(lift?'M38 137 Q68 102 96 137 Q95 159 78 158 L57 149 Z':'M37 145 Q57 110 84 137 Q100 149 81 160 Q47 175 37 145Z');
  }else leaveOpen('M51 145 Q84 104 117 145 C118 173 51 173 51 145Z');
 }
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
 leaveOpen(ear);
 const otherEar='M53 122 Q44 119 39 135 Q52 142 53 122Z';
 if(!side)leaveOpen(otherEar);
 shape('M30 142 C27 110 52 83 84 83 C117 83 139 110 138 142 Q139 164 120 173 Q100 183 84 175 Q58 185 40 168 Q30 159 30 142Z',shade);
 shape('M32 137 Q34 88 84 85 Q132 89 136 137 Q136 166 104 167 Q92 172 74 168 Q29 169 32 137Z',cloth,null);
 shape('M41 120 Q51 91 85 89 Q107 89 118 105 Q96 97 77 102 Q58 104 41 120Z',light,null);
 shape('M60 98 Q70 93 85 93',null,'#a86b91',3);
 if(back){
  shape('M44 146 Q80 177 125 145 Q110 164 84 166 Q59 165 44 146Z',shade,null);
  shape('M46 157 Q83 191 122 157',null,trim,3.5);
 }else{
  const rim=side?(lift?'M33 140 Q49 115 68 115 Q103 125 97 153 L85 164':'M36 153 Q36 137 55 125 Q66 116 82 129 Q104 146 84 164'):'M54 160 Q41 147 68 126 Q83 114 100 126 Q128 148 113 160';
  shape(rim,null,lined,11);shape(rim,null,trim,6);
  if(!swing){
   const x=side?82:84;
   shape(`M${x-5} 168 l5 -5 5 5 -5 6Z`,'#ffce73',lined,2.5);
  }
 }
 shape(ear,null,lined,2.5);
 if(!side)shape(otherEar,null,lined,2.5);
 if(fold){
  c.translate(84-cx,-dy);
  // Rolled lining, kept inside the silhouette and away from the palms.
  const edge=new Path2D('M32 142 C29 69 137 69 136 142 Q138 164 121 174 Q102 184 85 176 Q59 185 40 170 Q32 159 32 142Z');
  c.clip(edge);c.strokeStyle=lined;c.lineWidth=16;c.stroke(hem);
  c.strokeStyle=trim;c.lineWidth=10;c.stroke(hem);
 }
}

export function hoodedArt(art){
 const sheet=art.butter;
 if(!sheet||sheet.naturalWidth!==1512||sheet.naturalHeight!==1024||!globalThis.document?.createElement||!globalThis.Path2D)return art;
 let result=cache.get(art);
 if(result?.garment.base===sheet&&result.butter.width&&result.butter.height)return result;
 const page=document.createElement('canvas');page.width=sheet.naturalWidth;page.height=sheet.naturalHeight;
 const c=page.getContext('2d');if(!c)return art;
 c.drawImage(sheet,0,0);
 for(const [face,row] of Object.entries(facingColumn)){
  for(let pose=0;pose<9;pose++){
   c.save();c.translate(pose*168,row*256);garment(c,face,pose);c.restore();
  }
 }
 result=Object.assign(Object.create(art),{butter:page,garment:{base:sheet,paint:garment}});cache.set(art,result);
 return result;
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
export function rollHood(c,art,x,feet,options,swing,fold){
 const layout=art.butterLayout;
 if(layout?.cell!==168||!layout.staffFrames||fold>=1||!globalThis.Path2D)return;
 const k=options.size/layout.unit;
 c.save();c.translate(Math.round(x-layout.center*k),Math.round(feet-layout.foot*k));c.scale(k,k);
 garment(c,swing.face,layout.staffFrames[2],swing.weapon==='sword',fold);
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
