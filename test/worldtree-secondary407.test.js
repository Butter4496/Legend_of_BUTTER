import test from 'node:test';
import assert from 'node:assert/strict';
import {secondaryButtons,standaloneClick} from '../worldtree-secondary-press.js';

// Dispatch each phase in browser order. Count a late native click only
// when both touchstart and the capturing click handler let it through.
function buttons(check){
 const previous=globalThis.document,listen=globalThis.addEventListener;
 const target=()=>({addEventListener(type,fn){this[type]=fn;}});
 const root=target(),surface=target(),win=target();
 let clicks=0;
 const book={closest:()=>book,matches:()=>false,focus(){},click(){clicks++;}};
 root.contains=surface.contains=b=>b===book;
 const emit=(where,type,params={})=>{
  const e={target:book,button:0,pointerType:'touch',pointerId:2,isPrimary:true,cancelable:true,
   clientX:12,clientY:9,preventDefault(){this.defaultPrevented=true;},stopImmediatePropagation(){},...params};
  where[type](e);
  return !!e.defaultPrevented;
 };
 try{
  globalThis.addEventListener=win.addEventListener.bind(win);
  globalThis.document={...target(),elementFromPoint:()=>book};
  secondaryButtons(root,'.touch button',[surface]);
  check({
   down:params=>emit(root,'pointerdown',params),
   start:()=>emit(surface,'touchstart'),
   move:()=>emit(win,'pointermove',{clientY:27}),
   cancel:()=>emit(win,'pointercancel'),
   up:()=>emit(win,'pointerup'),
   native:()=>{if(!emit(root,'click',{detail:1}))book.click();},
   clicks:()=>clicks
  });
 }finally{
  if(previous===undefined)delete globalThis.document;else globalThis.document=previous;
  if(listen===undefined)delete globalThis.addEventListener;else globalThis.addEventListener=listen;
 }
}

test('WebView touchstart keeps the native click if no pointer handler took the tap',()=>{
 buttons(({down,start,up,native,clicks})=>{
  assert.equal(start(),false,'touch with no preceding pointer event');
  for(const pointerType of ['','pen']){
   down({pointerType});
   assert.equal(start(),false);
   up();native();
  }
  assert.equal(clicks(),2);
 });
});
test('one journal tap survives a missing native click without eating the next untyped tap',()=>{
 buttons(({down,start,up,native,clicks})=>{
  down();assert.equal(start(),true);up();assert.equal(clicks(),1);
  native();assert.equal(clicks(),1,'duplicate from the original press');
  assert.equal(start(),false,'the late-click guard is not a live contact');
  down({pointerType:''});assert.equal(start(),false);up();native();
  assert.equal(clicks(),2);
 });
});
test('scrolling or cancelling a touch still suppresses the release and delayed click',()=>{
 buttons(({down,start,move,cancel,up,native,clicks})=>{
  down();assert.equal(start(),true);move();up();native();
  down();assert.equal(start(),true);cancel();up();native();
  assert.equal(clicks(),0);
 });
});
test('a zero-detail touch click cannot use the newly equipped treasure a second time',()=>{
 for(const pointerType of ['touch','mouse','pen']){
  assert.equal(standaloneClick({detail:0,pointerType}),false);
 }
 assert.equal(standaloneClick({detail:0,sourceCapabilities:{firesTouchEvents:true}}),false);
 assert.equal(standaloneClick({detail:1}),false);
 assert.equal(standaloneClick({detail:0,pointerType:'',sourceCapabilities:null}),true);
 assert.equal(standaloneClick({detail:0}),true);
});
