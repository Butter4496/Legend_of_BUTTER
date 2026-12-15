import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {erpin} from '../worldtree-journey-scenery.js';
import {nearbyToolMark,toolRubbing} from '../worldtree-landmark-art.js';

for(const [name,cell,rows,foot] of [['npcs',128,30,118],['erpin',160,8,146]]){
 test(name+' has a planted, unclipped pose in every cell',()=>{
  const path=new URL('../assets/worldtree-plush/residents363/'+name+'.webp',import.meta.url);
  const file=readFileSync(path);
  assert.equal(file.toString('ascii',12,16),'VP8L');
  const size=file.readUInt32LE(21),w=(size&16383)+1,h=((size>>>14)&16383)+1;
  assert.deepEqual([w,h],[4*cell,rows*cell]);
  const alpha=execFileSync('convert',['webp:-','-alpha','extract','-depth','8','gray:-'],{input:file,maxBuffer:w*h+1024});
  for(let r=0;r<rows;r++)for(let col=0;col<4;col++){
   let bottom=-1,top=cell;
   for(let y=0;y<cell;y++)for(let x=0;x<cell;x++){
    if(alpha[(r*cell+y)*w+col*cell+x]<128)continue;
    if(x===0||x===cell-1)assert.fail('clipped at '+[r,col]);
    top=Math.min(top,y);bottom=y;
   }
   assert.ok(top>0&&top<cell*.2&&Math.abs(bottom+1-foot)<=1,JSON.stringify({r,col,top,bottom}));
  }
 });
}

test('Erpin keeps the crown in the correct place through all directions and expressions',()=>{
 const c={save(){},restore(){},beginPath(){},ellipse(){},fill(){},imageSmoothingEnabled:false,
  drawImage(sheet,x,y,w,h,dx,dy,dw,dh){
   assert.equal(this.imageSmoothingEnabled,true);
   assert.deepEqual([w,h],[160,160]);assert.equal(Math.round(dy+146*dh/h),120);
   this.pose=[x/w,y/h];
  }};
 for(const [col,face] of ['down','left','right','up'].entries()){
  for(const [role,calm,rows] of [['worn',0,[0,1,4]],['offer',.59,[0,1,4]],['offer',.9,[3,7,3]],['home',1,[2,5,6]]]){
   for(const [i,t] of [0,4.3,2.5].entries()){
    erpin(c,{queenHome:{}},80,120,47,face,t,role,calm);
    assert.deepEqual(c.pose,[col,rows[i]]);assert.equal(c.imageSmoothingEnabled,false);
   }
  }
 }
});

test('the shroud prompt clears both wings on the side away from Butter',()=>{
 const c={beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){},stroke(){}};
 for(const x of [11,12,13]){
  const s={scene:'throneHall',owned:['shroud'],p:{x,y:5}};
  const mark=nearbyToolMark(s);
  assert.equal(mark.id,'shroud');
  toolRubbing(c,{},mark,(_c,_art,_id,sx)=>assert.ok((sx-400)*(x>12?-1:1)>=38));
  assert.equal(nearbyToolMark({...s,worn:true}),null);
  assert.equal(nearbyToolMark({...s,owned:['shroud','crown']}),null);
 }
});
