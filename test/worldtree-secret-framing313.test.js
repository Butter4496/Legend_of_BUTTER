import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress} from '../worldtree-journey.js';
import {secretComposition} from '../worldtree-secret-art.js';
import {fitComposition,unobstructedFrame} from '../worldtree-framing.js';
import {drawArmedButter} from '../worldtree-held-staff.js';
import {NATIVE_BUTTER,BUTTER_WORLD_SIZE} from '../worldtree-actor-density.js';

function heldQuad(p,face,weapon){
 let m=[1,0,0,1,0,0];const stack=[],points=[],treasures={},staff={};
 const mul=n=>{const[a,b,c,d,e,f]=m,[g,h,i,j,k,l]=n;m=[a*g+c*h,b*g+d*h,a*i+c*j,b*i+d*j,a*k+c*l+e,b*k+d*l+f];};
 const ctx={globalAlpha:1,imageSmoothingEnabled:false,save(){stack.push([...m]);},restore(){m=stack.pop();},translate(x,y){mul([1,0,0,1,x,y]);},rotate(a){mul([Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0]);},scale(x,y){mul([x,0,0,y,0,0]);},drawImage(image,...args){
  if(image!==treasures&&image!==staff)return;const [x,y,w,h]=args.length===8?args.slice(4):args;
  for(const [a,b]of [[x,y],[x+w,y],[x+w,y+h],[x,y+h]])points.push({x:(m[0]*a+m[2]*b+m[4])/32,y:(m[1]*a+m[3]*b+m[5])/32});
 }};
 drawArmedButter(ctx,{butter:{naturalWidth:1512},butterLayout:NATIVE_BUTTER,treasures,staff},(p.x+.5)*32,(p.y+.88)*32,face,0,{size:BUTTER_WORLD_SIZE,quiet:true},weapon);
 assert.equal(points.length,4);return points;
}
const source={v:1,intro:3,scene:'secretCrown',p:{x:14,y:4},owned:['staff','bow','sword','rope','shroud','crown'],equipped:'staff',secrets:{found:['crown'],gems:7}};

test('the reward return camera keeps the real held Staff/Sword crop inside the viewport in four directions',()=>{
 const s=game({...source,upgrades:['crown']}),before=progress(s),shot=secretComposition(s,s.p);
 for(const [width,height]of [[360,640],[568,320]]){
  const controls=width<height?{hud:{left:9,right:219,top:16,bottom:118,width:210},start:{left:275,right:351,top:16,bottom:64,width:76},pad:{left:9,right:153,top:483,bottom:627,width:144},thumb:{left:193,right:351,top:487,bottom:631,width:158}}:{hud:{left:16,right:226,top:16,bottom:118,width:210},start:{left:477,right:553,top:16,bottom:64,width:76},pad:{left:16,right:160,top:163,bottom:307,width:144},thumb:{left:400,right:558,top:167,bottom:311,width:158}};
  const tile=Math.min(width/7.7,height/7.9),base={tile,left:s.p.x+.5-width/tile/2,top:0},view=fitComposition(base,unobstructedFrame(width,height,controls),shot);
  assert.ok(view.tile>=base.tile*.7,'separate landmarks should avoid a needless distant overview');
  for(const face of ['up','down','left','right'])for(const weapon of ['staff','sword'])for(const p of heldQuad(s.p,face,weapon)){
   const x=(p.x-view.left)*view.tile,y=(p.y-view.top)*view.tile;assert.ok(x>=0&&x<=width&&y>=0&&y<=height,JSON.stringify({width,face,weapon,x,y}));
   assert.ok(!Object.values(controls).some(c=>x>c.left&&x<c.right&&y>c.top&&y<c.bottom),JSON.stringify({width,face,weapon,x,y}));
  }
 }
 assert.deepEqual(progress(s),before);
});

test('a solved crown puzzle stops reserving the old reflection inlay while the actual reward and earned stair remain visible',()=>{
 const s=game(source),before=progress(s),shot=secretComposition(s,s.p);
 assert.ok(shot.landmarks.every(b=>b.bottom<7),'the completed reflection setup is no longer a camera target');assert.deepEqual(progress(s),before);
 const earned=game({...source,upgrades:['crown']}),after=secretComposition(earned,earned.p);assert.ok(after.landmarks.some(b=>b.id==='secret-return'));
});
