// Small field drawings share Butter's warm shadow, upper-left light and fine
// edge. Coordinates are world pixels relative to the foot, on a 2x backing.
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
   const p=new Path2D(d);
   if(color){c.fillStyle=color;c.fill(p);}
   if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke(p);}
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
 for(const [x,y,r]of [[-7,-11,-.83],[6,-11,.89],[0,-13,0],[-7,-6,-1.1],[7,-6,1.12],[0,-6,.14]]){
  const high=y<-9;
  c.save();c.translate(x,y-(high?((i*5+x+9)%3):0));c.rotate(r+(i-1)*.12);
  b.path('M0 6 C-5 1 -5 -3 0 -7 C5 -3 5 3 0 6Z',high?'#4da655':'#3a9159','#316451',1);
  b.path('M0 2Q-5 -2 0 -6 Q4 -2 2 0Z',high?'#91d951':'#76cb54');
  b.path('M-2 -2L0 -5L1 -3',null,'#daf77d',1.2);c.restore();
 }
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
 for(const [x,y,r] of [[-8,-8,7],[8,-8,7],[4-n*3,-13-n,8],[-2,-7,7]]){
  b.oval(x,y,r+.55,r*.89,p[0],leafInk,.95);
  b.oval(x,y-1.9,r-.3,r*.73,p[1]);
  for(const [a,h]of [[-4,-2],[0,-4],[3,-3]])b.oval(x+a,y+h,3.4,2.4,p[2]);
  b.oval(x-2,y-5,2.1,.97,p[3],null,0,-.39);
  b.oval(x+1,y-3.3,1,.9,p[3]);
 }
 if(n===2&&p===shades.boxwood)blossom(b,-6,-14,3,true);
 if(p===shades.briar)b.path('M-8 -2Q-10 -7 -8 -14L-12 -17 M-9 -9L-3 -14',null,'#633752',1.6);
}
const shades={
 bramble:['#386451','#499653','#81bf50','#d6eb83'],
 boxwood:['#27595a','#3c8b78','#70b981','#b4e396'],
 briar:['#633352','#964468','#bf6490','#f69c99']
};
for(const [name,p]of Object.entries(shades))for(let i=0;i<3;i++)drawings[name+i]=c=>shrub(c,i,p);
