// Presentation only. Use simulation time so pause, travel and slow frames
// never advance a reaction independently or consume a random number.
import {model01,strokeBody,walkingPosture} from './worldtree-butter-model.js?v=bounce356';

const reactions={
 hurt:[.73,'ouch'],eatApple:[.8,'chew'],eatBread:[.8,'chew'],candyHeal:[.8,'chew'],
 coin:[.46,'happy'],cacheOpen:[1.05,'sparkle'],flaskGift:[1.1,'sparkle'],
 spring:[.82,'happy'],wardRest:[.82,'happy'],ovenWarm:[.82,'happy'],flaskSave:[.9,'happy']
};
export function butterExpression(s,{offered,action,moving}={}){
 const {clock,events}=s;
 let reaction=null;
 for(let i=events.length-1;i>=0;i--){
  const {type,t}=events[i],spec=reactions[type],age=clock-t;
  if(!spec||age<0||age>=spec[0])continue;
  if(spec[1]==='ouch')return age<.46?'ouch':'worried';
  if(spec[1]==='chew'){
   reaction=age<.6?(Math.floor(age/.15)%2?'nibble':'chew'):'happy';
  }else reaction??=spec[1];
 }
 if(offered)return clock-offered.t<.28?'wow':'sparkle';
 if(action||s.finisher||s.motion?.dash||s.focus||s.hook)return 'focus';
 if(reaction)return reaction;
 if(s.hp===1)return 'worried';
 if(moving)return null;
 const beat=clock%15.9;
 if(clock<s.messageUntil&&s.message?.includes('“'))return beat%2.4<.65?'wow':'smile';
 // Leave the original open-mouth smile and the ordinary blink most of the time.
 if(beat>=2.06&&beat<3.32||beat>=10.32&&beat<11.45)return 'smile';
 if(beat>=4.85&&beat<5.42)return 'happy';
 if(beat>=8.03&&beat<8.65)return 'wow';
 if(beat>=12.1&&beat<12.62)return 'wink';
 return null;
}

// Same registration as tools/look348/poses.mjs and tools/butter343/paint.mjs.
// Each row gives the dip, profile lean and profile rotation for a whole cel.
const looks=[
 [0,0,0],[0,0,0],null,null,null,null,
 [-4,3,.085],[6,-7,-.15],[2,-3,-.06],
 [-2,2,.04],[2,-7,-.13],[3,-4,-.07],[0,3,.06],
 [0,0,0],[4,4,.04],[-3,5,.13],[1,1,.06],
 [4,-7,-.18],[1,-7,-.18],[5,-7,-.18],
 [0,0,0],[-2,3,.055],[1,1,.015]
];
const classic=[
 [0,-1,0],[0,-1,0],[0,-1,.02],[-2,-1,0],[0,-1,-.02],[-2,-1,0],
 [-4,5,.10],[7,-7,-.11],[2,-3,0],
 [-2,5,0],[2,-6,0],[3,-3,0],[-1,6,0],
 [0,0,0],[4,5,0],[-3,8,0],[1,3,0],
 [5,-8,-.08],[3,-8,-.08],[6,-8,-.08],
 [0,0,0],[-2,4,0],[1,2,0]
];
export function headTransform(layout,frame,side){
 const {design}=layout;
 // The two strike pages share column numbers, but have different postures.
 const i=frame.pose+(layout.frames===null?layout.poseBase??model01.columns:0);
 const body=strokeBody(i),walk=walkingPosture(side,i,design,frame.sample);
 if(walk)return walk;
 if(body)return {x:side?body.lean:Math.round(body.lean*.38),y:body.dip,tilt:body.tilt*(side?1:design ? .42 : .3)};
 const [y,lean,dip]=(design?looks:classic)[i];
 const x=side?lean:!design&&i===2?1.5:!design&&i===4?-1.5:0;
 return {x,y,tilt:side?dip:design?0:dip*.3};
}

// [mouth x/y, eye line, eye centres and widths, cheek centres]. G has a
// true side view. K's far eye is narrower in the three-quarter view.
const features={
 G:[[84.8,130,122,[[75,7],[94,7]],[68,100]],[71.5,131,123,[[78,5.3]],[86]]],
 K:[[84,135.4,127,[[74,7.2],[94,7.2]],[67,101]],[78,136,127,[[71.5,4.4],[87,7]],[66,97]]],
 base:[[84,139.6,130,[[71,6],[97,6]],[67,101]],[59,139.6,130,[[50,5],[73,6]],[47,77]]]
};
function oval(c,x,y,rx,ry,color){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();
}
function line(c,d,color,w){
 c.strokeStyle=color;c.lineWidth=w;c.stroke(new Path2D(d));
}
function fill(c,d,color){
 c.fillStyle=color;c.fill(new Path2D(d));
}
// G's little hollow brows are part of the painted bangs. Keep the hair
// partings on either side, and seat one soft tapered mark in each lock.
function browsG(c,side,mood){
 const hair=c.createLinearGradient(0,105,0,112);
 hair.addColorStop(0,'#e7bba9');hair.addColorStop(.52,'#dfaf9e');hair.addColorStop(1,'#e4b5a5');
 if(side){
  fill(c,'M74.3 108 Q76 104 81.6 106.9 L82.8 111.8 Q79 111 77.6 110.4 Q74 110.4 74.3 108',hair);
 }else{
  fill(c,'M71.5 105.8 Q75 104.4 78.8 106.4 L78.6 112.3 Q73.4 112.3 71.4 109.5Z',hair);
  fill(c,'M92.2 105.5 Q98.7 104.4 99.2 110.4 Q96.6 111.7 92.3 108.4Z',hair);
 }
 function brow(x,sign){
  c.save();c.translate(x,mood==='wow'?107.6:109);c.scale(sign,1);
  if(mood==='focus'||mood==='impact')c.rotate(.26);
  if(mood==='worried'||mood==='ouch')c.rotate(-.27);
  fill(c,'M-3 1.2 Q-.8 -1.6 2.5 -.55 Q3.3 .2 2.1 .65 Q-.5 -.2 -3 1.2Z','#915546');
  c.restore();
 }
 if(side)brow(78.7,-1);
 else{brow(75,1);brow(95.6,-1);}
}
// The open lash extends beyond the iris, especially in profile. The upper
// edge of the lid follows the fringe, the lower edge follows the cheek.
function lidG(c,side){
 const shade=c.createLinearGradient(0,-8,0,5);
 shade.addColorStop(0,'#f4dad2');shade.addColorStop(.32,'#fff4ef');shade.addColorStop(1,'#fff4ed');
 fill(c,side?
  'M-11.1 1 Q-11.2 -2 -10 -5.5 Q-5.1 -6 -1 -8.4 L5.2 -8.4 Q8.6 -5.5 8 2.9 L5.6 4 Q3.1 6.6 -1.9 5.1 L-5 3 Q-10 3.3 -11.1 1':
  'M-8.7 -.3 Q-8.3 -5.5 -4.5 -8.8 Q.2 -7.2 4.8 -7.4 Q8.8 -6.8 8.2 3.1 Q6 6.3 .3 6.2 Q-2.2 6.2 -4.4 3.2 L-7.1 2.5Z',shade);
}
function eye(c,mood,ink,skin,design,inner,side){
 const thick=design==='K'?2.45:design?1.65:2.3;
 if(mood==='sparkle'){
  oval(c,0,0,5.1,5.6,design?'#966091':'#684747');
  oval(c,0,2.4,4,2.8,design?'#8bd9e9':'#ac7d6d');
  fill(c,'M0 -5 L1.5 -1.5 L4.5 0 L1.5 1.3 L0 4.3 L-1.4 1.3 L-4.5 0 L-1.4 -1.5Z','#fffbc4');
  oval(c,-3.1,-3.8,1.1,1.1,'#fff');
  return;
 }
 if(mood==='smile'||mood==='wow'||mood==='wink'&&!inner)return;
 if(design==='G'){
  lidG(c,side);
  // The outer lash carries most of the weight, fading towards the nose.
  if(mood==='chew'||mood==='nibble'||mood==='blink'){
   fill(c,'M-6.7 -.5 Q-5.7 -.2 -5.5 -1.1 C-2.5 1.45 1 2.1 5.4 -.55 Q5.9 -.55 5.35 .2 C2.4 3.8 -2.7 3.7 -5.65 .53Z','#78413d');
   return;
  }
  if(mood==='happy'||mood==='wink'){
   fill(c,'M-6.7 .3 L-5.6 .35 C-3.6 -4.3 3.2 -4.8 5.2 1.2 Q5.5 2.3 4.6 1.67 C1.5 -2.5 -2 -1.6 -4.6 1.8 Q-5.6 2.5 -6.7 .3Z','#78413d');
   return;
  }
 }else{
  const cover=c.createRadialGradient(0,0,5.4,0,0,8.35);
  cover.addColorStop(0,skin);cover.addColorStop(.55,skin+'f8');cover.addColorStop(1,skin+'00');
  oval(c,0,0,8.4,8.4,cover);
 }
 if(mood==='impact'){
  line(c,'M-5.4 1 Q-2 -1.8 4.8 .3',ink,thick);
 }else if(mood==='ouch'){
  line(c,'M-4.8 -3.4 L4.2 .5 L-4.5 3.1',ink,thick);
  oval(c,-4.4,4.3,2.1,1.45,'#8dcedd');oval(c,-4.7,3.9,1,.6,'#fff');
 }else if(mood==='focus'||mood==='worried'){
  const worry=mood==='worried';
  const iris=c.createLinearGradient(0,-4,0,5);
  iris.addColorStop(0,design?'#784566':'#4b3033');
  if(design)iris.addColorStop(.54,'#b776a2');
  iris.addColorStop(1,design?'#8ee3ef':'#977580');
  oval(c,.3,worry ? .85 : .7,4.1,worry?4.9:4.8,iris);
  oval(c,-.8,worry?-.9:.9,1.1,1,'#fff6ec');
  if(worry){
   if(design==='G')fill(c,'M-6.6 -.8 Q-2.7 -3.3 4.4 -4.9 Q5.4 -4.8 4.4 -3.8 Q-1.5 -2.8 -5 .6Z',ink);
   else line(c,'M-5.7 .2 Q-2 -3.1 4.1 -4.2',ink,thick);
   oval(c,-2.3,5.1,2.8,1.35,'#b5eff6');oval(c,-3.3,4.8,1.2,.55,'white');
  }else{
   fill(c,'M-5 -5 L5 -5 L5 -1 Q0 -1.6 -5 -4Z',skin);
   if(design==='G')fill(c,'M-6.7 -4.6 Q-2.5 -4.6 5.1 -1.8 Q6 -.65 4.6 -.55 Q-2.9 -2.8 -5.6 -2.5Z',ink);
   else line(c,'M-5.8 -3.6 Q-2 -3.3 5.2 -1.1',ink,thick);
  }
 }else if(mood==='chew'||mood==='nibble'){
  line(c,'M-5.1 -.6 Q0 4.5 5.1 -.7',ink,thick);
 }else line(c,'M-5.5 1.7 C-3.5 -4.2 3.5 -4.2 5.4 1.7',ink,thick);
}
function mouth(c,mood,skin){
 const lip='#8c4847';
 oval(c,0,0,5,4.25,skin);
 if(mood==='wow'||mood==='nibble'){
  oval(c,0,0,2.8,3.5,lip);oval(c,0,1.1,1.75,1.6,'#f7958c');
 }else if(mood==='happy'||mood==='wink'||mood==='sparkle'||mood==='ouch'){
  const shape=mood==='ouch'?'M-4 2 Q0 -7 4 2 Q0 4 -4 2Z':'M-4.7 -2.6 Q0 -1.3 4.7 -2.6 Q4 4.4 0 4.1 Q-4 4.1 -4.7 -2.6Z';
  fill(c,shape,lip);oval(c,0,1.5,2.4,1.65,'#ff9585');line(c,shape,lip,1.25);
 }else{
  const d=mood==='impact'?'M-4 1.2 Q-1 -1.8 4 1.2':mood==='focus'?'M-3.4 .5 Q0 -.7 3.4 .5':mood==='worried'?'M-4 1.2 Q0 -2.4 4 1.2':
   mood==='chew'?'M-4.5 -.7 Q-2.3 2.8 0 -.8 Q2.3 2.8 4.5 -.7':'M-3.8 -.7 Q0 3.2 3.8 -.7';
  line(c,d,lip,1.8);
 }
}
function paint(c,mood,design,side,lids){
 const [mx,my,ey,eyes,cheeks]=features[design??'base'][Number(side)];
 const skin=design==='G'?'#fff2eb':design==='K'?'#ffeae4':'#ffecdf';
 const ink=design==='K'?'#50272e':design?'#673639':'#583c39';
 c.lineCap=c.lineJoin='round';
 if(design==='G')browsG(c,side,mood);
 const puff=mood==='chew',pink=puff||mood==='happy'||mood==='wink'||mood==='nibble';
 if(pink)for(const cx of cheeks){
  const r=side&&cx<mx?3.2:puff?6.1:5;
  const blush=c.createRadialGradient(cx,my-1,0,cx,my-1,r+1);
  blush.addColorStop(0,puff?'#ff7769d0':'#ff706893');blush.addColorStop(1,'#ff726700');
  oval(c,cx,my-1,r+1,puff?4.65:3.75,blush);
  c.save();c.translate(cx,my-1);line(c,'M-1 -.9 L-2 1 M1.9 -.9 L1 1','#ffe2d9',1.05);c.restore();
 }
 if(lids)for(const [cx,r] of eyes){
  c.save();c.translate(cx,ey);c.scale((cx<mx?1:-1)*r/7,design?1:.9);
  eye(c,lids,ink,skin,design,cx>mx,side);c.restore();
 }
 if(!mood)return;
 c.translate(mx,my);if(side&&design==='G')c.scale(.79,.92);
 mouth(c,mood,skin);
}
// Draw on the same pixel grid as the G sheet. Otherwise the expression
// stays razor sharp while the underlying hair softens with camera zoom.
const details=new Map();
function detailG(side,mood,lids){
 if(!globalThis.document?.createElement)return null;
 const key=[side,mood,lids].join('/');
 if(details.has(key))return details.get(key);
 const tile=document.createElement('canvas');
 tile.width=52;tile.height=40;
 const g=tile.getContext('2d');
 if(!g)return null;
 g.translate(-58,-100);paint(g,mood,'G',side,lids);
 details.set(key,tile);
 return tile;
}
export function drawExpression(c,mood,layout,frame,row,blink=false,idle=null){
 // A renderer without vector paths can still use the complete baked cel.
 if(row===3||layout?.cell!==168||layout.height!==256||typeof Path2D!=='function')return;
 const side=row!==0,{design}=layout,pivot=design?150:130;
 if(!mood&&design!=='G')return;
 const contact=layout.frames===null?!layout.poseBase&&frame.pose===4:[7,14,21].includes(frame.pose);
 if(mood==='focus'&&contact)mood='impact';
 const {x,y,tilt,weight}=headTransform(layout,frame,side);
 c.save();c.translate(frame.left,frame.top);c.scale(frame.width/layout.cell,frame.height/layout.height);
 if(row===2){c.translate(layout.cell,0);c.scale(-1,1);}
 c.translate(84+x,pivot+y);c.rotate(tilt);c.translate(-84,-pivot);
 if(design==='G'){
  const rest=blink?'blink':contact?'impact':null;
  const lids=!mood||mood==='smile'||mood==='wow'||(blink&&mood==='worried')?rest:mood;
  c.imageSmoothingEnabled=true;
  // The original skipping cels smile with closed eyes. Keep that smile
  // for happy reactions, and look ahead using G's own open idle eyes.
  // At this point the pose already supplies the lean, lift and mirror.
  if(weight!=null&&idle&&!lids){
   const [sx,sy,w,h]=side?[71,115,14,16]:[67,114,35,16];
   c.drawImage(idle,sx,sy+(side?layout.height:0),w,h,sx,sy,w,h);
  }
  const detail=detailG(side,mood,lids);
  if(detail)c.drawImage(detail,58,100);
  else paint(c,mood,design,side,lids);
 }else paint(c,mood,design,side,blink&&mood==='worried'?null:mood);
 c.restore();
}
