import test from 'node:test';
import assert from 'node:assert/strict';
import {drawArmedButter} from '../worldtree-held-staff.js';
import {NATIVE_BUTTER} from '../worldtree-actor-density.js';

// Observed leading fists in the source sheet, independent of world coordinates.
const fists={
 down:[[64,167],[64,167],[67,167],[66,167],[64,167],[65,166]],
 left:[[51,167],[52,167],[54,167],[55,167],[59,169],[56,167]],
 right:[[117,167],[117,166],[116,167],[118,168],[113,168],[115,166]],
 up:[[107,174],[106,174],[106,173],[107,172],[106,174],[106,174]]
};

function render(face,clock,options){
 const art={butter:{naturalWidth:1512},butterLayout:NATIVE_BUTTER,treasures:{}};
 const calls=[],stack=[];
 let origin=[0,0],x=[1,0],y=[0,1],hand=null;
 const point=(u,v)=>origin.map((n,i)=>n+u*x[i]+v*y[i]);
 const c={
  save(){stack.push({origin,x,y,hand});},restore(){({origin,x,y,hand}=stack.pop());},
  translate(u,v){origin=point(u,v);},scale(u,v){x=x.map(n=>n*u);y=y.map(n=>n*v);},
  rotate(a){
   const co=Math.cos(a),si=Math.sin(a);
   [x,y]=[x.map((n,i)=>co*n+si*y[i]),y.map((n,i)=>co*n-si*x[i])];
  },
  beginPath(){},rect(){},moveTo(){},ellipse(u,v){hand=point(u,v);},clip(rule){assert.equal(rule,'evenodd');},
  drawImage(image,sx,sy,sw,sh,u,v,w,h){
   if(image===art.butter)calls.push({kind:'body',pose:sx/sw,origin:point(u,v),w,h});
   else{
    assert.equal(image,art.treasures);
    const at=(a,b)=>point(u+a*w/sw,v+b*h/sh);
    calls.push({kind:'blade',grip:at(7.5,46),tip:at(49,2),hand});
   }
  }
 };
 drawArmedButter(c,art,109.5,164.25,face,clock,{...options,quiet:true},'sword');
 assert.equal(stack.length,0);
 return calls;
}

test('idle, blink, breathing and both steps keep the blade in the leading hand and outside the face',()=>{
 for(const [face,poses] of Object.entries(fists))for(const [pose,[x,y]] of poses.entries()){
  for(const size of [52,128])for(const clock of pose===1?[3.7]:[.1,1.6]){
   const calls=render(face,clock,{size,moving:pose>=2,walkPhase:pose-2});
   assert.deepEqual(calls.map(d=>d.kind),(face==='down'||face==='up')?['body','blade']:['blade','body']);
   const body=calls.find(d=>d.kind==='body'),blade=calls.find(d=>d.kind==='blade');
   assert.equal(body.pose,pose);
   const px=body.origin[0]+body.w*x/168,py=body.origin[1]+body.h*y/256;
   assert.ok(Math.hypot(px-blade.grip[0],py-blade.grip[1])<.01);
   if(face==='down'||face==='up')assert.ok(Math.hypot(px-blade.hand[0],py-blade.hand[1])<.01);
   const outward=face==='left'||face==='down'?-1:1;
   assert.ok((blade.tip[0]-px)*outward>size*.45);
   assert.ok(blade.tip[1]<py-size*.08);
  }
 }
});
