// Small field drawings share Butter's warm shadow, upper-left light and fine
// edge. Coordinates are world pixels relative to the foot, on a 2x backing.
import {paintPath} from './worldtree-painted-path.js?v=cup394';

const tau=Math.PI*2,ink='#654051',leafInk='#416657';
export function brush(c){
 c.lineCap=c.lineJoin='round';
 function finish(color,line,width){
  if(color){c.fillStyle=color;c.fill();}
  if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke();}
 }
 return {
  oval(x,y,w,h,color,line,width=.8,angle=0){
   c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);finish(color,line,width);
  },
  box(x,y,w,h,r,color,line,width=.8){
   c.beginPath();c.roundRect(x,y,w,h,r);finish(color,line,width);
  },
  path(d,color,line,width=.8){
   paintPath(c,d,color,line,width);
  }
 };
}
function heart(c){
 const {oval,path}=brush(c);
 path('M0 0 C-2 -1 -8 -5 -7 -9 C-6.5 -13.3 -2 -14 0 -10.7 C2 -14 7 -13.1 7 -9 C7.6 -5.7 3 -2 0 0Z','#bd395a','#7f394d',1);
 path('M-1 -2.4 Q-7 -6 -6.1 -9.4 Q-4 -14 0 -9.5 Q3.6 -13.7 5.8 -10 C7 -6.4 2 -2.4 -1 -2.4','#ff6572');
 oval(-3.5,-9,1.6,1,'#fff6cf',null,0,-.6);oval(3.2,-10.3,.8,.5,'#ffcdc0');
 path('M2 -3 Q4 -4 5 -6',null,'#ffad92',.9);
}
function coin(c,side){
 const {oval,path}=brush(c),r=side?2.1:7;
 oval(0,-7.5,r,7.6,'#cb7446','#80474b',1);
 oval(-.45,-8,r-.55,6.5,'#ffcb4a','#ffe48b',.85);
 if(!side){
  oval(-.35,-8,4.4,4.9,'#f49b38','#c46b38',.75);
  path('M0 -12 Q.6 -9 3 -8 Q.4 -7 0 -4 Q-.8 -7 -3 -8 Q-.7 -9 0 -12','#fff28f');
 }
 oval(-r*.57,-12,side?.5:1.7,.82,'#ffffd7',null,0,-.66);
}
function leaf(b,x,y,rx,ry,rot,lit=false){
 b.oval(x,y,rx,ry,lit?'#86c94f':'#60a956',leafInk,.66,rot);
 b.oval(x-.3,y-.5,rx*.49,ry*.64,lit?'#d4ed70':'#a8db63',null,0,rot);
}
function blossom(b,x,y,r,pink){
 for(let i=0;i<5;i++){
  const a=i*tau/5;
  b.oval(x+Math.sin(a)*r*.55,y-Math.cos(a)*r*.55,r*.4,r*.53,pink?'#ffb1b2':'#fff5d0',pink?'#bc6474':'#ba9668',.48,a);
 }
 b.oval(x,y,r*.45,r*.42,pink?'#ffdfc9':'#fffdf1');
 b.oval(x,y,r*.32,r*.3,'#ffbe3b','#c48137',.46);
}
function daisies(c,pink){
 const b=brush(c);
 b.oval(0,-1,9.5,2,'#4054333b');
 b.path('M-4 -2Q-4 -7 -7 -9M-1 -1Q2 -6 1 -13M3 -2Q7 -4 7 -8',null,leafInk,1);
 for(const [x,y,r]of [[-6,-3,-1.1],[5,-2,1.24],[2,-4,.7],[-2,-3,-.65]])leaf(b,x,y,1.7,3.65,r,x<0);
 for(const [x,y,r]of [[-6,-8,3.4],[6,-7,2.9],[.6,-12,4.2]])blossom(b,x,y,r,pink);
}
function lilies(c){
 const b=brush(c);
 b.oval(0,-1,12,2.8,'#28709575');
 b.path('M-2 -4 Q-13 -6 -11 -1 Q-7 2 0 -1 L-5 -2 Z','#84c563','#367668');
 b.path('M4 -2L10 -1 C7 2 -3 1 -4 -2 C-6 -7 8 -8 10 -3Z','#52ac66','#326e62');
 b.path('M-3 -3Q-2 -6 5 -5M-10 -2Q-9 -4 -6 -3M2 1Q8 2 11 0',null,'#c3efad');
 for(const [x,y,r] of [[-2,-8,-.85],[5,-8,.85],[1.4,-9,0]]){
  b.oval(x,y,2.05,4.25,'#ffccd5','#a65674',.75,r);
 }
 b.oval(1.3,-7,2,2,'#ffd268');
 b.path('M-5 -8 Q-1 -9 1 -6 Q4 -9 8 -8 Q5 0 0 -3 Q-4 -4 -5 -8','#fc8faa','#a5556b');
 b.path('M-3 -7 Q0 -7 2 -4M2 -5 L6 -7',null,'#ffdbdd',1.1);
}
function rush(c){
 const b=brush(c);
 b.oval(0,-1,10,2.3,'#254f504d');
 b.path('M-1 0 Q-2 -17 -5 -26 M1 -2 Q4 -9 4 -21',null,leafInk,1.35);
 for(const [x,y,a]of [[-5,-24,-.16],[4,-18,.09]]){
  b.oval(x,y,1.98,5.3,'#ab5b38','#6d463b',.82,a);
  b.oval(x-.55,y-1,.97,3.3,'#e8a449',null,0,a);
  b.oval(x-.6,y-3.6,.7,.9,'#ffe394');
 }
 for(const side of [-1,1]){
  c.save();c.scale(side,1);if(side<0)c.scale(.96,.81);
  b.path('M0 0 Q-1 -12 11 -17 Q6 -12 6 -7 Q5 -2 0 0','#468e5b',leafInk);
  b.path('M1 -1 Q4 -6 11 -7 Q9 -2 1 -1 M1 -2 Q-3 -10 1 -15 Q4 -6 1 -2','#80c953',leafInk);
  b.path('M2 -3L7 -6 M3 -6Q4 -11 8 -14 M1 -5L1 -11',null,'#c5e77b',.95);c.restore();
 }
}
function grass(c,i){
 const b=brush(c);
 b.oval(0,-1,10,2.4,'#32514342');
 if(i<0){
  b.oval(0,-2,9.2,2.2,'#619c4a');
  for(const [x,a] of [[-7,-.95],[-3,-.4],[0,.33],[4,.21],[7,1]]){
   b.oval(x,-3,1.45,2.7,'#74b553','#4f844f',.6,a);
   b.oval(x+Math.sin(a)*1.5,-4.6,1.3,.7,'#c7e884');
  }
  return;
 }

 // Three silhouettes for a patch of harvestable grass. Uncut plants
 // share the same folded tips so they still read apart from solid shrubs.
 const ink='#396653';
 b.oval(0,-1.3,13,2.8,'#46784e36');
 const tufts=[
  'M-10 -3Q-11 -8 -15 -12Q-9 -13 -5 -9Q-7 -15 -5 -20Q0 -18 1 -12Q4 -19 11 -20Q10 -13 8 -10Q12 -12 14 -11Q14 -4 7 -2Q-1 1 -10 -3Z',
  'M-9 -2Q-14 -5 -14 -14Q-8 -12 -6 -9Q-7 -14 -10 -18Q-4 -19 0 -13Q1 -21 6 -23Q8 -17 6 -10Q10 -15 14 -15Q15 -7 8 -3Q-1 0 -9 -2Z',
  'M-11 -3Q-14 -5 -14 -10Q-12 -12 -8 -9Q-12 -14 -11 -18Q-5 -17 -3 -13Q-3 -20 0 -21Q6 -18 5 -11Q7 -16 14 -16Q15 -9 10 -4Q5 0 -11 -3Z'
 ];
 b.path(tufts[i],i===1?'#468e5b':'#509959',ink,.94);
 b.path([
  'M-12 -11Q-7 -10 -5 -6L-9 -7ZM-4 -18Q1 -14 -1 -8Q-6 -12 -4 -18ZM2 -9Q3 -15 9 -18Q8 -10 2 -9',
  'M-13 -12Q-7 -10 -7 -6Q-12 -7 -13 -12ZM-8 -17Q0 -16 0 -9Q-4 -10 -8 -17ZM2 -10Q1 -17 5 -21Q7 -14 2 -10ZM7 -7Q8 -12 13 -13Q12 -8 7 -7',
  'M-10 -16Q-4 -14 -4 -8Q-8 -9 -10 -16ZM-2 -13Q-1 -17 0 -19Q4 -15 3 -10ZM6 -7Q7 -13 13 -14Q12 -8 6 -7'
 ][i],i===0?'#a9dc65':'#92d267');
 b.path(i===1?'M-12 -4Q-8 -8 -4 -6Q-4 -11 -1 -12Q4 -10 4 -6Q8 -10 13 -8Q10 0 0 -1Q-10 0 -12 -4Z':
  'M-13 -6Q-9 -9 -3 -6Q-4 -10 0 -13Q5 -10 5 -6Q7 -9 13 -8Q10 1 0 -1Q-11 0 -13 -6Z','#66ad57',ink,.77);
 b.path('M-11 -6Q-6 -7 -4 -4Q-9 -3 -11 -6ZM-2 -6Q-2 -9 0 -10Q4 -6 1 -4ZM5 -4Q6 -7 10 -7Q9 -4 5 -4','#b9e36c');
 b.path(['M-4 -17l1 2M6 -15l2 -1.5','M4 -17l1 -2M-7 -16l2 1','M-8 -14l2 1M0 -18l1 2'][i],null,'#f0f7a3',1.35);
}
// Only a fixed set of shapes may enter this cache. No per-frame or per-map keys.
const drawings={
 dropHeart:heart,coinFace:c=>coin(c,false),coinSide:c=>coin(c,true),
 daisy:c=>daisies(c,false),ashBloom:c=>daisies(c,true),lilies,bulrush:rush,
 grass0:c=>grass(c,0),grass1:c=>grass(c,1),grass2:c=>grass(c,2),stubble:c=>grass(c,-1)
};
// Static ground keeps its own finished copy, so only the current moving
// details and drops need to stay resident across frames.
const cache=new Map(),limit=12,width=64,height=72;
export const MINIATURE_BACKING_BYTES=limit*width*height*4;
export function miniature(c,name,x,feet,scale=1){
 if(!Object.hasOwn(drawings,name)||!globalThis.document?.createElement)return false;
 let sheet=cache.get(name);
 if(!sheet){
  sheet=document.createElement('canvas');sheet.width=width;sheet.height=height;
  const q=sheet.getContext('2d');if(!q)return false;
  q.scale(2,2);q.translate(16,32);drawings[name](q);
  if(cache.size===limit)cache.delete(cache.keys().next().value);
  cache.set(name,sheet);
 }
 c.save();c.imageSmoothingEnabled=true;
 c.drawImage(sheet,x-16*scale,feet-32*scale,32*scale,36*scale);c.restore();
 return true;
}

function shrub(c,n,p){
 const b=brush(c);
 b.oval(0,-2,15,3,'#42513f4d');
 c.save();
 if(n===1)c.scale(-1,1);
 b.path('M-15 -6Q-15 -13 -9 -14Q-10 -18 -5 -20Q-1 -25 5 -21Q10 -21 11 -13Q16 -11 14 -6Q15 0 8 -2Q4 1 -2 -2Q-10 1 -11 -4Q-14 -2 -15 -6Z',p[0],p===shades.briar?'#4c324b':leafInk,.86);
 b.path('M-14 -7Q-14 -12 -8 -13Q-9 -20 -2 -20Q6 -25 10 -14Q15 -10 12 -6Q7 -3 4 -7Q1 -4 -4 -7Q-10 -4 -14 -7Z',p[1]);
 b.path('M-8 -14Q-7 -20 -3 -19Q3 -24 8 -16Q9 -11 6 -12Q3 -9 -1 -12Q-4 -10 -8 -14Z M-12 -10Q-8 -13 -6 -9Q-10 -7 -12 -10 M2 -6Q-1 -5 -2 -9Q1 -10 2 -6',p[2]);
 b.path('M-6 -15Q-4 -18 -2 -17 M1 -19L4 -18',null,p[3],1.85);
 b.oval(10,-10.4,2.2,1.1,p[2],null,0,.67);
 if(n!==0)b.path('M-5 -21Q-9 -21 -10 -25Q-5 -25 -5 -21M-5 -21Q-4 -27 1 -26Q0 -23 -5 -21',p[2],p[0],.68);
 c.restore();
 if(n===2&&p===shades.boxwood)blossom(b,-6,-14,3,true);
 if(p===shades.briar)b.path('M-8 -2Q-10 -7 -8 -14L-12 -17 M-9 -9L-3 -14',null,'#633752',1.6);
}
const shades={
 bramble:['#386451','#499653','#81bf50','#d6eb83'],
 boxwood:['#27595a','#3c8b78','#70b981','#b4e396'],
 briar:['#633352','#964468','#bf6490','#f69c99']
};
for(const [name,p]of Object.entries(shades))for(let i=0;i<3;i++)drawings[name+i]=c=>shrub(c,i,p);

function shale(c,n,warm){
 const b=brush(c);
 b.oval(0,-1.2,15,2.6,'#2f254853');
 const [rim,floor,face,light]=warm?['#50354f','#6b3e61','#98567a','#cf8593']:['#635269','#917378','#bd9d86','#efd19b'];
 c.save();c.scale(n===1?-1:1,n===0?.87:1);
 b.path('M-14 -4L-11 -11Q-9 -12 -6 -13L-2 -20Q1 -23 7 -21L11 -17L12 -10L15 -5Q14 -2 11 -2L2 -.8L-5 -2Q-13 0 -14 -4Z',floor,rim,1.1);
 b.path('M-11 -10L-5 -12L-1 -19Q1 -22 6 -20L9 -17L8 -10L4 -6L0 -9L-3 -6L-11 -5Z',face);
 b.path('M-1 -18Q1 -22 5 -20L8 -17L3 -17L0 -14L-3 -15ZM-10 -10L-5 -12L-4 -9L-9 -8Z',light);
 b.path('M-6 -12L-1 -10L1 -4M8 -13L10 -15',null,floor,.93);
 b.oval(-10,-2,4,2.4,face,rim,.83);b.oval(-11,-3,1.78,.7,light);
 c.restore();
}
for(let n=0;n<3;n++){
 drawings['slag'+n]=c=>shale(c,n,true);
 drawings['scree'+n]=c=>shale(c,n,false);
}
