import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {rect,stroke,polygon} from './worldtree-fieldcraft-art.js?v=bloom337';
import {journeyEmblem,enamelNames} from './worldtree-waymarks.js?v=bounce356';
import {signpostLayout} from './worldtree-signposts.js?v=sign288';

// Painted destinations are shared with the notebook; the arrow belongs to the wooden arm.
const ink='#494f4a',milk='#f5dfa8',palette={cart:'#bc805c',falls:'#80b8b6',ridge:'#9da599',arch:'#a997ac',lantern:'#9abbb1',spool:'#bf8d9b',glass:'#91b9ad',root:'#a9b97e'};
const tiles=new Map();
function enamel(id){
 if(tiles.has(id))return tiles.get(id);
 const cv=document.createElement('canvas');cv.width=72;cv.height=63;const c=cv.getContext('2d'),paint=palette[id]??'#ae9477';
 c.scale(3,3);c.lineJoin=c.lineCap='round';
 const box=(x,y,w,h,col)=>rect(c,x,y,w,h,col),line=(points,col,w=1)=>stroke(c,points,col,w),shape=(points,col)=>polygon(c,points,col,ink);
 if(id==='cart'){
  shape([[4,8],[6,5],[9,5],[11,2],[14,3],[17,5],[20,6],[20,9]],'#898d84');box(11,4,3,2,'#d2cfb2');
  shape([[2,8],[22,8],[19,15],[6,15]],paint);box(3,8,18,2,milk);box(8,11,3,2,'#d6a578');
  for(const x of [6,16]){box(x,15,4,4,ink);box(x+1,16,2,1,'#d6b58a');}
  line([[3,19],[21,19]],'#6f6b60');
 }else if(id==='falls'){
  shape([[2,4],[9,4],[9,2],[19,2],[19,5],[16,6],[16,14],[19,16],[16,18],[13,16],[10,18],[6,17],[4,18],[2,16],[7,13],[7,7],[2,7]],paint);
  line([[11,4],[10,7],[10,13],[7,15]],'#eaf0d0',2);line([[15,5],[14,7],[14,14]],'#c7e4d4');
 }else if(id==='ridge'){
  shape([[2,17],[8,6],[12,11],[17,3],[23,17]],paint);
  line([[7,9],[9,12],[7,14]],'#cdd0b3');
  line([[3,19],[10,18],[13,14],[19,13]],milk,2);
 }else if(id==='arch'){
  shape([[2,18],[2,9],[6,4],[11,2],[16,3],[22,8],[22,18],[17,18],[17,9],[12,6],[7,9],[7,18]],paint);
  line([[4,9],[8,5],[12,4],[16,5]],'#e5d7b7',2);
  for(const [x,y] of [[6,13],[11,11],[13,15]])shape([[x-2,y+3],[x,y-1],[x+3,y-2],[x+5,y+2],[x+3,y+4]],'#907b73');
 }else if(id==='lantern'){
  line([[9,6],[9,3],[11,1],[14,1],[16,3],[16,6]],ink,2);
  shape([[5,6],[19,6],[17,9],[16,16],[12,19],[8,16],[7,9]],paint);box(6,6,13,2,'#debc8e');
  shape([[9,10],[15,10],[14,15],[12,17],[10,15]],'#edf1b9');box(9,17,7,2,ink);
 }else if(id==='spool'){
  shape([[6,3],[17,3],[16,6],[15,7],[15,13],[18,15],[18,17],[5,17],[5,15],[8,13],[8,7],[6,6]],paint);
  for(const y of [7,10,13])line([[8,y+1],[15,y-1]],milk,1);line([[17,14],[20,16],[21,19],[23,18]],ink);
 }else if(id==='palace'){
  shape([[3,10],[8,10],[8,6],[16,6],[16,10],[21,10],[21,18],[3,18]],'#f3d6aa');
  box(2,8,5,3,'#8ba592');box(17,8,5,3,'#8ba592');box(3,12,2,3,'#9f8175');box(19,12,2,3,'#9f8175');
  shape([[1,8],[4,3],[8,8]],'#748c78');shape([[16,8],[19,3],[23,8]],'#748c78');
  shape([[6,8],[12,2],[18,8]],'#668878');box(11,1,2,3,'#d8b477');
  shape([[9,18],[9,13],[11,10],[13,10],[15,13],[15,18]],'#665c54');box(1,18,22,2,'#b79a79');
 }else if(id==='thatched'){
  shape([[4,11],[12,6],[20,11],[20,19],[4,19]],'#ecdbb5');
  shape([[2,12],[4,6],[10,2],[13,1],[19,5],[22,11],[20,13],[12,7],[4,13]],'#ba9b69');
  line([[11,2],[11,6]],'#e1c486');line([[6,7],[4,10]],'#dfc18b');
  box(10,12,5,7,'#685b4e');box(3,19,18,1,'#b29a76');
 }else if(id==='plaza'){
  shape([[3,10],[12,4],[21,10],[19,12],[19,17],[5,17],[5,11]],'#dec39a');
  shape([[1,10],[11,3],[14,3],[23,10],[21,12],[12,7],[3,12]],'#8ea18a');
  box(8,12,3,3,'#8bb2a4');box(13,12,4,6,'#75685b');line([[2,18],[21,18]],'#9c8163',2);
 }else if(id==='book'){
  shape([[2,5],[10,4],[12,6],[15,4],[22,5],[22,16],[14,17],[12,19],[9,17],[2,16]],'#a97675');
  shape([[3,5],[9,5],[12,7],[15,5],[21,5],[20,14],[15,14],[12,16],[9,14],[4,14]],'#eed7a7');
  line([[12,7],[12,15]],'#967768');line([[5,8],[9,9]],'#bc9d7b');line([[16,8],[19,7]],'#bc9d7b');
 }else if(id==='spire'){
  shape([[6,17],[8,10],[6,10],[10,6],[14,1],[14,6],[19,9],[17,10],[18,17],[21,18],[21,19],[3,19],[4,17]],'#9c889d');
  box(11,12,3,6,'#675867');box(15,10,2,3,'#efca88');line([[8,9],[16,7]],'#d2b198');
 }else if(id==='bell'){
  shape([[3,14],[6,10],[7,5],[10,3],[14,3],[17,6],[18,11],[21,14],[21,16],[3,16]],'#d4ae76');
  box(9,16,5,3,'#8f6f56');box(8,7,2,5,'#f2d59c');line([[5,14],[19,14]],'#8c705d');
 }else if(id==='glass'){
  shape([[11,17],[5,15],[2,9],[3,4],[8,6],[12,11],[17,5],[22,4],[21,11],[17,15]],paint);
  line([[4,7],[12,16],[19,7]],milk,2);line([[12,16],[12,20]],ink,2);box(16,9,3,3,'#ceb0b7');
 }else{
  shape([[10,12],[5,10],[2,5],[6,4],[11,6],[13,9],[15,4],[21,2],[21,7],[16,11],[14,12],[14,15],[20,19],[16,19],[12,16],[10,19],[7,20],[8,16],[3,18],[6,15],[10,14]],paint);
  line([[5,6],[9,8]],milk);line([[15,8],[19,5]],milk);
 }
 tiles.set(id,cv);return cv;
}
export function seal(c,id,x,y,size){const im=enamel(id),w=Math.round(size),h=Math.round(w*im.height/im.width);c.drawImage(im,Math.round(x-w/2),Math.round(y-h/2),w,h);}
const arrowAngle={right:0,left:Math.PI,down:Math.PI/2,up:-Math.PI/2};
const postSprites=new WeakMap();
function signArm(c,arm,y,live,inside){
 const west=arm.face==='left',x=23,l=x-16,r=x+16;
 const pen=brush(c),wood=c.createLinearGradient(0,-7,0,7);
 wood.addColorStop(0,live?'#fff4bb':inside?'#ffe6be':'#ffda96');
 wood.addColorStop(.6,live?'#ffd679':inside?'#f6c397':'#f1b775');
 wood.addColorStop(1,live?'#edac62':inside?'#ecab80':'#e49b63');
 // Taper each plank towards the road. Only the wood mirrors.
 // The hand-painted emblems face the same way as the notebook.
 c.save();c.translate(x,y);c.scale(west?-1:1,1);
 const point=west||arm.face==='right';
 const shape=point?
  'M-15 -6Q-13 -7.3 -7 -7L11 -7Q13 -7 14 -5.5L18.5 -.8Q19.5 0 18.5 1L14 6Q13 7 11 7L-9 6.8Q-16 7.4 -16 5L-15 1L-16 -.5Z':
  'M-16 -5.5Q-15 -7.5 -8 -7L13 -7Q16 -7 16 -5L15.2 -.4L16 1L15.5 5Q15 7 12 7L-11 6.6Q-16 7 -16 5L-15 1L-16 -.5Z';
 c.translate(0,1.3);
 pen.path(shape,inside?'#965775':'#a66451','#654351',.95);
 c.translate(0,-1.6);
 pen.path(shape,wood,'#764656',.82);
 pen.path('M-14 -5.4Q-10 -6 -5 -5.8L9 -5.8M-12 5Q-7 4.3 -5 5',null,'#ffedae',.79);
 pen.path('M-15 1Q-12 -.2 -9 .3M-13 -3Q-10 -4 -7 -3.4M2 4Q7 5.2 11 4',null,'#bb704973',.73);
 pen.oval(-13.3,2.8,.94,.96,'#925545','#99504d',.35);pen.oval(-13.5,2.5,.5,.42,'#fff0ba');
 c.restore();
 const emblemX=west?x+5:x-4.5;
 c.save();c.translate(x+(west?-9:point?9:8),y-.1);c.rotate(arrowAngle[arm.face]);
 pen.path('M-4 -1H.1L-.2 -3.1Q0 -4 1 -3.3L4 .1L.9 3.1Q0 4 -.2 3L0 1H-4Z','#713f43','#784044',.46);
 c.restore();
 seal(c,arm.stamp,emblemX,y-.2,15);
 // The ribbon is nailed to the current arm. It never trails across the player's route.
 if(live){
  const pin=west?r-4:l+3;
  c.save();c.translate(pin+2,y+3);
  pen.path('M-2.2 0H2L2.5 9L0 7L-2.5 9Z','#df5362','#883b51',.62);
  pen.oval(0,0,1.4,1.4,'#fff1bc','#a9684b',.6);c.restore();
 }
}
function makePost(post,active,style){
 const layout=signpostLayout(post),extra=layout.extra;
 const cv=document.createElement('canvas');cv.width=layout.width*3;cv.height=layout.height*3;
 const c=cv.getContext('2d');c.scale(3,3);c.imageSmoothingEnabled=true;
 const top=post.arms.length===1?25:8;
 // Shadow, split footing and exposed length below the planks give the post a ground plane.
 c.fillStyle='rgba(72,64,54,.30)';c.beginPath();c.ellipse(25,50+extra,10,2.5,0,0,Math.PI*2);c.fill();
 if(style){
  const b=brush(c),book=style==='book',stand=style==='stand',floor=50+extra;
  b.box(12,floor-5,23,7,2,stand?'#99604d':'#856382',ink,.76);
  b.box(15,floor-6,17,3,1,'#ffda85',ink);
  b.box(20,top-3,7,floor-top,2,stand?'#b67750':'#e9b651','#693448',.74);
  if(book)b.path('M16 '+(floor-17)+'h15v16l-8 -5 -7 5Z','#ad385e','#673753',.72);
  else if(stand)b.path('M9 '+(floor-15)+'l4 -9 10 2 12 -2 4 9 -15 3Z','#ffeac3','#804343',.74);
  else b.oval(23,top-1,4,5,'#8fcad7','#774155',.73);
 }else{
  const base=50+extra,b=brush(c);
  c.save();c.translate(23,base);
  b.path('M-5 0L-3 -4L-3 '+(top-base)+'L3 '+(top-base)+'L2.5 -4L5 .1Q0 1 -5 0Z','#ac6048','#603c4b',.9);
  b.path('M-1.5 -10L-1.1 -2M1 -6L1 -3',null,'#f0ac67',1.12);
  b.path('M-10 -1Q-9 -3 -6 -3L-4 0M4 0Q4 -4 9 -4L7 0Z','#8eb75e','#617347',.72);
  b.path('M-7 -2Q-11 -3 -11 -7Q-6 -7 -5 -2M6 -2Q6 -7 10 -8Q11 -4 6 -2','#96c865','#4c7051',.71);
  b.oval(-5.6,-.3,2.7,1.25,'#bb946b','#8d655a',.59);
  c.translate(0,top-base);
  b.path('M-3 1Q-4 -2 -2.8 -4L1 -5Q4 -4 3 .8Z','#bc7755','#654052',.92);
  b.oval(0,-4.2,3.3,1.44,'#ffcb88','#724850',.75);
  b.path('M-1 -4Q-3 -8 -8 -7Q-7 -3 -1 -4M0 -4Q3 -9 7 -7Q6 -3 0 -4','#8ec05f','#52634d',.73);
  b.oval(3.8,-6,1.5,.53,'#def593',null,0,-.37);
  c.restore();
 }
 for(const [i,arm] of post.arms.entries()){
  c.save();c.translate(23,top+7+i*17);
  if(!style)c.rotate((i%2?1:-1)*.041);
  c.translate(-23,0);signArm(c,arm,0,i===active,style);c.restore();
 }
 return cv;
}
const indoor={throneHall:'court',sunPorch:'court',nave:'stand',witchCourt:'book',stackroom:'book',firstLeaf:'book',rainStacks:'book',letterpress:'book',archiveHall:'book',netiHut:'book',netiStore:'book',bakery:'stand',refuge:'stand',dispensary:'stand',loomhouse:'stand'};
export function drawSignpost(c,post,lead,x,feet,scene){
 const active=lead?post.arms.findIndex(arm=>arm.door===lead.door):-1;
 let variants=postSprites.get(post);if(!variants){variants=new Map();postSprites.set(post,variants);}
 let sprite=variants.get(active);if(!sprite){sprite=makePost(post,active,indoor[scene]);variants.set(active,sprite);}
 const layout=signpostLayout(post);
 const smooth=c.imageSmoothingEnabled;c.imageSmoothingEnabled=true;
 c.drawImage(sprite,Math.round(x-layout.center),Math.round(feet-layout.foot),layout.width,layout.height);c.imageSmoothingEnabled=smooth;
}
function thought(c,x,y,id){
 polygon(c,[[x-16,y-7],[x-12,y-11],[x+10,y-11],[x+16,y-6],[x+16,y+6],[x+11,y+10],[x-10,y+10],[x-16,y+6]],'#f6ecd0','#938877');
 rect(c,x-9,y+11,4,3,'#f5e8c8');rect(c,x-13,y+15,2,2,'#f5e8c8');seal(c,id,x,y,23);
}
export function destinationMemory(c,s,p,quiet){
 const e=s.events.findLast(a=>a.type==='roadMemory');if(!e)return;
 const age=s.clock-e.t,delay=e.delay??.12;if(age<delay||age>delay+2.8)return;
 c.save();c.globalAlpha=Math.min(1,(age-delay)*6,(delay+2.8-age)*4);
 thought(c,Math.round((p.x+.5)*32+22),Math.round((p.y+.82)*32-45+(quiet?0:Math.sin(age*3))),journeyEmblem(s));c.restore();
}
export function notebookSeal(canvas,s){
 const id=journeyEmblem(s),c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingEnabled=true;
 seal(c,id,canvas.width/2,canvas.height/2,canvas.width-4);canvas.setAttribute('aria-label',enamelNames[id]+' 길표');
}
