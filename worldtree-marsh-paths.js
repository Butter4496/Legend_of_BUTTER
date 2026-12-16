import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {sample} from './worldtree-fieldcraft-art.js?v=bloom337';
import {materialPattern} from './worldtree-environment-tiles.js?v=petal334';

// Round a bend locally, keeping the authored straight stretches where
// the track crosses a narrow neck of land. The fen uses midpoint curves.
export function marshLine(points,midpoints=false){
 const path=new Path2D();
 path.moveTo(...points[0]);
 for(let i=1;i<points.length-1;i++){
  const [x,y]=points[i],[a,b]=points[i-1],[u,v]=points[i+1];
  if(midpoints){path.quadraticCurveTo(x,y,(x+u)/2,(y+v)/2);continue;}
  const inLen=Math.hypot(x-a,y-b),outLen=Math.hypot(u-x,v-y);
  if(!inLen||!outLen)continue;
  const r=Math.min(inLen*.4,outLen*.4,15);
  path.lineTo(x+(a-x)*r/inLen,y+(b-y)*r/inLen);
  path.quadraticCurveTo(x,y,x+(u-x)*r/outLen,y+(v-y)*r/outLen);
 }
 path.lineTo(...points.at(-1));
 return path;
}

// Let short strips of earth protrude into the grass and clumps of
// sedge lean back over the path. Keep the centre of each fork clear.
function shoulder(b,seed){
 const light=seed%2?'#9fce86':'#89bc79';
 b.path('M-9 1.5 Q-6 -.2 -3 .7 Q0 1.5 4 .3 Q8 -.2 11 1.4 Q9 3 5 2.7 Q-.7 4.2 -9 1.5Z','#69a377b0');
 b.path('M-8 0 Q-3 1 2 -.9 L8 .6 Q2 2.1 -1 1.5 Q-6 2.3 -8 0Z','#cb955e');
 b.path('M-8 -.7Q-2 -1.6 2 -1Q6 .1 8 -.3Q2 1.4 -8 -.7','#f5d093');
 b.oval(-2.7,1,2.1,.89,'#ab7659');
 if(seed%3){
  b.path('M-2 2Q1 -.6 4 .7Q3.2 3 1 3.4Q-4 5 -6 2Z',light);
  b.path('M0 3Q-3 2 -4 -2Q-.4 -1 0 3Q.4 -.8 5 -2.2Q4 1 0 3Z',light,'#5b8d68',.68);
  b.oval(.5,2.2,1,.54,'#e8eb9d');
 }else b.oval(4,1.5,2.7,1,'#a7bb70');
}
function wornEdge(c,roads,midpoints){
 const b=brush(c);
 for(const [width,pts] of roads)for(let i=1;i<pts.length;i++){
  const [x,y]=pts[i-1],[u,v]=pts[i],len=Math.hypot(u-x,v-y);
  if(!len)continue;
  const dx=(u-x)/len,dy=(v-y)/len;
  for(let d=14;d<len-9;d+=23){
   const seed=sample(Math.floor(x+d),Math.floor(y-d)),side=(seed>>4)&1?1:-1;
   const a=x+dx*d,p=y+dy*d;
   c.save();c.translate(a,p);c.rotate(Math.atan2(dy,dx));c.scale(1,side);
   // Only lay finishing marks well inside the track on broad bends.
   if(seed%3){
    const t=seed%13-6,r=1+(seed>>4&3)*.42;
    b.oval(0,t+.56,r+.4,1.02,'#c3845e91');
    b.oval(-.19,t,r,.85,'#fff1b5bf');
    b.oval(r+1.8,t-1.64,1.01,.62,'#c891619c');
   }else{
    b.path('M-9 -1Q-1 -4 8 -2L4 1L-1 2Z','#b5784954');
    b.path('M-9 -2Q-1 -5 8 -3L4 0L-1 .8Z','#fce3abc4');
    b.oval(7,1,2,.92,'#bc8757');
   }
   if(!midpoints&&d>16&&len-d>17){
    c.translate(0,width/2);c.scale(.65+seed%5*.12,.75+seed%4*.17);
    shoulder(b,seed);
   }
   c.restore();
  }
 }
}

// Each layer covers every branch before adding the next one. Longitudinal
// wear and a narrow undercut replace the stamped round ends at junctions.
export function marshPaths(c,art,roads,{midpoints=false,details=true}={}){
 const dirt=materialPattern(c,art,'dirt')??'#e7bc78';
 c.save();c.lineJoin=c.lineCap='round';c.imageSmoothingEnabled=true;
 const paths=roads.map(([w,points])=>[w,marshLine(points,midpoints)]);
 for(const [tone,d,dy] of [['#65aa7b',5.5,.95],['#a2b86e',3.95,.35],['#99674f',2.56,.94],['#cf995e',1.3,0],['#ffdda2',-.57,-.29],[dirt,-2.76,0]]){
  c.save();c.translate(0,dy);c.strokeStyle=tone;
  for(const [w,path] of paths){c.lineWidth=w+d;c.stroke(path);}
  c.restore();
 }
 if(details)wornEdge(c,roads,midpoints);
 c.restore();
}
