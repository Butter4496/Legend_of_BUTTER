import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {model01,hands,extraCount} from '../worldtree-butter-model.js';
import {drawEquipped,strokePose} from '../worldtree-butter-equipment.js';
import {STAFF} from '../worldtree-strikes.js';

const faces=['down','left','right','up'];
const {cell,height,foot,columns}=model01;
test('swing winds, commits once at impact, then settles without skipping the draw or the original contact',()=>{
 const swing={start:2};
 const at=(age,ready=true)=>strokePose(swing,2+age,ready);
 const cycle=hz=>[...new Set(Array.from({length:Math.ceil(hz*STAFF.duration)},(_,i)=>at(i/hz)))];
 assert.deepEqual(cycle(60),[23,6,24,25,26,7,27,8,28,29,30]);
 for(const hz of [30,60,120])assert.ok(cycle(hz).includes(26)&&cycle(hz).includes(7));
 assert.equal(at(STAFF.wind-.001),26);
 assert.equal(at(STAFF.wind),7);
 assert.equal(strokePose({...swing,continued:true},2.01,true),8);
 assert.deepEqual([.03,.14,.24].map(t=>at(t,false)),[6,7,8]);
});
for(const design of [undefined,'G','K'])test((design??'default')+' whole swing poses preserve ground and cover both hand anchors',()=>{
 const file=design?'grip352/swing/'+design:'arc351/butter';
 const url=new URL('../assets/worldtree-plush/'+file+'.png',import.meta.url);
 const alpha=execFileSync('convert',[fileURLToPath(url),'-alpha','extract','-depth','8','gray:-'],{maxBuffer:2e6});
 assert.equal(alpha.length,extraCount*cell*height*4);
 for(const [row,face] of faces.entries())for(let i=0;i<extraCount;i++){
  const at=(x,y)=>alpha[(row*height+Math.round(y))*cell*extraCount+i*cell+Math.round(x)];
  const {x,y,d,angle}=hands(face,columns+i,design);
  assert.ok(at(x,y)>220&&at(x-d*Math.sin(angle),y+d*Math.cos(angle))>220);
  let bottom=0,gutter=cell;
  for(let j=0;j<height;j++)for(let k=0;k<cell;k++)if(at(k,j)>127){
   bottom=j;gutter=Math.min(gutter,k,cell-1-k);
  }
  assert.ok(gutter>6&&Math.abs(bottom-foot)<=2,face+' '+i);
 }
});
test('blade arc meets its mirrored tip, fades after impact and never leaks onto the staff',()=>{
 const art={butterLayout:model01,butter:{naturalWidth:cell*columns},stroke:{naturalWidth:cell*extraCount},treasures:{}};
 function render(face,age,weapon,quiet){
  const noop=()=>{},path=[],draws=[];
  const c={globalAlpha:1,save:noop,restore:noop,beginPath:noop,clip:noop,moveTo:noop,lineTo:noop,
   fill:noop,closePath:noop,ellipse:noop,rect:noop,translate:noop,scale:noop,rotate:noop,
   bezierCurveTo(...p){path.push(p.slice(-2))},drawImage(sheet,x){draws.push([sheet,x])}};
  const pose=strokePose({start:0},age,true);
  drawEquipped(c,art,40,100,face,age,{size:52,strokeAge:age,quiet},weapon,pose);
  assert.equal(draws.length,2);
  const [sheet,x]=draws.find(([sheet])=>sheet!==art.treasures);
  assert.equal(sheet,pose>=columns?art.stroke:art.butter);
  assert.equal(x,(pose%columns)*cell);
  return path;
 }
 for(const age of [.085,.11,.13,.17]){
  const l=render('left',age,'sword',false),r=render('right',age,'sword',true);
  assert.ok(l.length>0&&l.length===r.length);
  for(let i=0;i<r.length;i++)assert.ok(Math.abs(l[i][0]+r[i][0]-cell)<1e-6&&l[i][1]===r[i][1]);
  assert.deepEqual(render('left',age,'staff',false),[]);
 }
 for(const t of [.01,.065,.20,.31])assert.deepEqual(render('down',t,'sword',false),[]);
});
