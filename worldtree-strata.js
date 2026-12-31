// Behind the playable silhouette only. Stagger short seams, then light the
// exposed ore nearest the floor. Never paint stand-alone rocks on a path.
import {environmentProp} from './worldtree-environment-art.js?v=petal334';
const bases={amethyst:'#211836',shale:'#28203d',magma:'#2e152a',moss:'#18323d',clay:'#583650'};
export function strata(c,art,map,kind,view){
 // Remember the material with the cached room, including rooms whose
 // rock changes with the story. Overscan never changes the source.
 if(!view&&c.canvas?.worldDensity)c.canvas.stratum=kind;
 const bounds=view??{x:0,y:0,w:800,h:544};
 c.fillStyle=bases[kind];c.fillRect(bounds.x,bounds.y,bounds.w,bounds.h);
 if(!art?.eliasAtlas?.naturalWidth)return;
 c.save();
 // World-space indices keep the stone seams aligned through a camera
 // pullback. Skip the covered centre on the overscan pass.
 const i0=Math.floor(bounds.x/70)-1,i1=Math.ceil((bounds.x+bounds.w)/70);
 const j0=Math.floor(bounds.y/42)-1,j1=Math.ceil((bounds.y+bounds.h)/42)+1;
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
  const n=Math.imul(i+39*j+313,0x9e3779b1)>>>0;
  const x=2*(i*35+(j&1)*17+(n>>>18)%8),y=2*(j*21+6+(n>>>11)%6);
  if(view&&x>96&&x<704&&y>96&&y<448)continue;
  const u=Math.floor(x/32),v=Math.floor(y/32);
  const cliff=[-1,0,1].some(dx=>map.tiles[v+1]?.[u+dx]==='.'||map.tiles[v]?.[u+dx]==='.');
  c.globalAlpha=cliff ? .74 : .34+(n%3)*.05;
  environmentProp(c,art,kind+((n>>>16)%4),x,y);
 }
 c.restore();
}
export function ledges(c,map,art,kind){
 for(let y=1;y<map.tiles.length;y++)for(let x=0;x<map.tiles[y].length;x++){
  if(map.tiles[y][x]!=='.'||map.tiles[y-1][x]==='.')continue;
  const n=Math.imul(x+7*y+1,0x9e3779b1)>>>0;
  environmentProp(c,art,kind+'Ledge'+((n>>>14)%3),x*32+16,y*32);
 }
}
// Two mountain ranges separated by mist. Snow lines use the same two-unit
// steps as distant clouds and the rocky shelf.
export function peaks(c){
 const bar=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
 bar(0,0,800,544,'#87cada');bar(0,0,800,64,'#65bbde');
 for(const [y,col,shade,phase] of [[24,'#b6e7eb','#90d4e1',16],[64,'#6bafcf','#5897be',100]]){
  for(let x=0;x<800;x+=2){
   const a=x+phase,h=Math.abs(Math.sin(a/91))*32+Math.abs(Math.cos(a/34))*24+Math.sin(a/7)*3;
   const v=y+Math.floor(h/2)*2,b=8+2*Math.floor(Math.cos(a/13)*4)-Math.floor(h/6)*2;
   bar(x,v,2,y+80-v,Math.sin(a/34)>0?col:shade);
   if(b>0)bar(x,v,2,b,'#e5fbeb');
  }
 }
 for(const [x,y,r] of [[30,124,93],[432,138,151],[728,154,123],[145,304,115],[618,304,86],[436,469,172],[756,488,80],[39,502,106]]){
  for(let i=-r;i<r;i+=2){
   const a=i/r,h=Math.floor((1-a*a)*(8+3*Math.cos(i/12)+2*Math.sin(i/25)));
   bar(x+i,y-h*2,2,h*2+4,'#abdfdf');
   if(h>1)bar(x+i,y-h*2,2,4,'#ddfae9');
  }
  bar(x-r+26,y+8,r,2,'#b9ebdf');bar(x+16,y+6,r/2,2,'#d5f8e8');
 }
}
