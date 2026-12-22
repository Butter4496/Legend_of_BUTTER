import test from 'node:test';
import assert from 'node:assert/strict';
import {thumbLayout,slideTarget} from '../worldtree-thumb.js';
import {bindTouchControls} from '../worldtree-touch.js';

// Real touch layout relative to Attack on a 390x844 or 568x320 screen.
const box=(x,y,r)=>({left:x-r,top:y-r,width:r*2,height:r*2});
const button=(command,...args)=>({dataset:{command},getBoundingClientRect:()=>box(...args)});
function buttons(){
 const attack=button('attack',0,0,36),dodge=button('dodge',-44,-68,24);
 const shoot=button('shoot',-96,-68,24),use=button('use',10,-70,26),dash=button('dash',-88,4,32);
 const list=[dash,use,shoot,dodge,attack];
 const rect={left:-120,top:-96,right:36,bottom:36,width:156,height:132};
 return {list,rect,attack,dodge,shoot,use,dash};
}
function stroke(tray=false){
 const {list,rect,dodge,use,dash,shoot}=buttons(),events=[];
 const pad=Object.assign(new EventTarget(),{dataset:{}});
 const thumb=Object.assign(new EventTarget(),{
  querySelectorAll:()=>list,getBoundingClientRect:()=>rect,setPointerCapture(){}
 });
 bindTouchControls(pad,thumb,{
  attack:()=>events.push('attack'),action:cmd=>{events.push(cmd);if(cmd==='dodge')dodge.disabled=true;},
  canChooseTools:()=>tray,chooseTools:()=>events.push('drawer'),capture(){},release(){}
 });
 function send(type,x,y){
  thumb.dispatchEvent(Object.assign(new Event('pointer'+type),{pointerId:1,pointerType:'touch',button:0,clientX:x,clientY:y}));
 }
 return {send,dodge,use,dash,shoot,events};
}

test('a rising arc to Sling clears the Dodge rim and fires once even on a lift-only sample',()=>{
 for(const points of [
  [[0,0]],
  [[0,0],[-14,-15],[-28,-28],[-43,-41],[-60,-51],[-78,-60],[-96,-68]],
  [[-5,-11],[-18,-25],[-31,-37],[-45,-48],[-61,-56],[-78,-63],[-96,-68]]
 ]){
  const {send,events}=stroke();
  send('down',...points[0]);
  for(const p of points.slice(1))send('move',...p);
  send('up',-96,-68);
  assert.deepEqual(events,['attack','shoot']);
 }
 for(const kind of ['cancel','hidden','disabled']){
  const {send,events,shoot}=stroke();
  send('down',0,0);
  if(kind!=='cancel')shoot[kind]=true;
  send(kind==='cancel'?'cancel':'up',-96,-68);
  assert.deepEqual(events,['attack']);
 }
});

test('a short curve through the middle of Dodge still slips before the lift',()=>{
 const {send,events}=stroke();
 send('down',0,0);send('move',-8,-17);send('move',-23,-36);
 assert.deepEqual(events,['attack','dodge']);
 send('up',-23,-36);
 assert.deepEqual(events,['attack','dodge']);
});

test('short lateral strokes dash and return to attack even when only the lift reaches the gap',()=>{
 for(const n of [0,1,3,7,12])for(const span of [43,88]){
  const {send,events}=stroke();
  send('down',0,0);
  for(let i=1;i<=n;i++)send('move',-span*i/n,2*i/n);
  send('up',-span,2);
  assert.deepEqual(events,['attack','dash']);
  const back=stroke();
  back.send('down',-88,4);
  for(let i=1;i<=n;i++)back.send('move',-88+span*i/n,4-2*i/n);
  back.send('up',-88+span,2);
  assert.deepEqual(back.events,['dash','attack']);
 }
 for(const n of [1,2,6,14]){
  const {send,events}=stroke();
  send('down',0,0);
  for(const span of [43,88,43]){
   for(let i=1;i<=n;i++)send('move',-span*i/n,2*i/n);
   for(let i=n-1;i>=0;i--)send('move',-span*i/n,2*i/n);
  }
  send('up',0,0);
  assert.deepEqual(events,['attack','dash','attack','dash','attack','dash','attack']);
 }
});

test('only a horizontal stroke into a live lower button can bridge the dash gap',()=>{
 for(const [dx,dy,kind] of [[-42,1],[-43,-20],[-44,18],[-43,0,'disabled'],[-43,0,'hidden'],[-43,0,'cancel']]){
  const {send,dash,events}=stroke();
  send('down',0,0);
  if(kind==='hidden'||kind==='disabled')dash[kind]=true;
  if(kind!=='cancel')send('move',dx,dy);
  dash.disabled=dash.hidden=false;
  send(kind==='cancel'?'cancel':'up',dx,dy);
  assert.deepEqual(events,['attack']);
 }
 const fromTool=stroke(true);
 fromTool.send('down',10,-70);fromTool.send('move',0,0);
 fromTool.send('move',-43,2);fromTool.send('up',-43,2);
 assert.deepEqual(fromTool.events,['attack']);
});

test('attack can slide out and back repeatedly without another press, even with coalesced moves',()=>{
 for(const frames of [1,2,3,5,9,14])for(const full of [false,true]){
  const {send,dodge,events}=stroke();
  send('down',0,0);
  for(let n=0;n<3;n++){
   dodge.disabled=false;
   const move=k=>send('move',(full?-44:-23)*k,(full?-68:-36)*k);
   for(let i=1;i<=frames;i++)move(i/frames);
   for(let i=1;i<=frames;i++)move(1-i/frames);
  }
  send('up',0,0);
  assert.deepEqual(events,['attack','dodge','attack','dodge','attack','dodge','attack']);
 }
});

test('reversal comes from the far end, a stationary lift never retries a cooling dodge',()=>{
 const f=stroke();f.send('down',0,0);
 for(let i=1;i<=8;i++)f.send('move',-44*i/8,-68*i/8);
 f.send('up',-27,-40);
 assert.deepEqual(f.events,['attack','dodge','attack']);
 const late=stroke();late.dodge.disabled=true;late.send('down',0,0);late.send('move',-24,-37);
 late.dodge.disabled=false;late.send('up',-24,-37);
 assert.deepEqual(late.events,['attack']);
});

test('a lift-only dodge works once, cancellation, drift and stopping on Dodge cannot return a hit',()=>{
 for(const how of ['cancel','up','drift','stay','hold']){
  const {send,events}=stroke();
  send('down',0,0);
  if(how==='drift')send('move',-13,-21);
  if(how==='stay'||how==='hold')send('move',-23,-36);
  if(how==='hold')send('move',-27,-40);
  send(how==='cancel'?'cancel':'up',...how==='drift'?[-13,-21]:[-23,-36]);
  assert.deepEqual(events,['drift','cancel'].includes(how)?['attack']:['attack','dodge'],how);
 }
});

test('short flicks belong to Attack alone, full strokes to a neighbouring button pass the Dodge rim',()=>{
 const {list,rect,attack,dodge,shoot,use,dash}=buttons();
 const layout=thumbLayout({getBoundingClientRect:()=>rect},list),contact={layout,x:0,y:0,button:attack};
 assert.equal(slideTarget({...contact,origin:use},-23,-36),attack);
 assert.equal(slideTarget({...contact,origin:attack},-23,-36),dodge);
 for(const t of layout.targets.filter(t=>[shoot,use,dash].includes(t.button))){
  for(const x of [-12,0,12])for(const y of [-12,0,12])for(const a of [-12,0,12])for(const b of [-12,0,12]){
   const c={...contact,x,y,origin:attack};
   let next;
   for(let i=1;i<=12;i++){
    next=slideTarget(c,x+(t.x+a-x)*i/12,y+(t.y+b-y)*i/12);
    if(next!==attack)break;
   }
   assert.equal(next,t.button,[t.button.dataset.command,x,y,a,b].join(' '));
  }
 }
});

test('rising from Attack uses one treasure even when only the lift reaches it',()=>{
 for(const frames of [0,1,2,4,6,8,12,18]){
  const {send,events,use}=stroke(true);
  send('down',0,0);
  for(let i=1;i<=frames;i++)send('move',10*i/frames,-70*i/frames);
  if(frames)assert.deepEqual(events,['attack','use']);
  assert.equal(use.dataset.toolHold,undefined);
  send('up',10,-70);
  assert.deepEqual(events,['attack','use']);
 }
});

test('sliding back from the tool keeps the thumb live for a deliberate reply',()=>{
 for(const lift of [true,false]){
  const {send,events}=stroke(true);
  send('down',0,0);send('move',7,-52);send('move',10,-70);
  send('move',13,-72);send('move',11,-67);
  if(!lift)send('move',0,0);
  send('up',0,0);
  assert.deepEqual(events,['attack','use','attack']);
 }
 for(const kind of ['cancel','cooling','drift']){
  const {send,use,events}=stroke(true);
  send('down',0,0);send('move',4,-35);
  if(kind==='cooling')use.disabled=true;
  send(kind==='cancel'?'cancel':'up',7,kind==='drift'?-42:-70);
  assert.deepEqual(events,['attack']);
 }
});
