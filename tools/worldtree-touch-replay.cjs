// Replay the recorded controls on a phone in either orientation. No keyboard
// shortcuts, game state injection or synthetic clicks on hidden buttons.
const assert=require('node:assert/strict');
const controls={
 ArrowUp:'[data-face=up]',ArrowDown:'[data-face=down]',ArrowLeft:'[data-face=left]',ArrowRight:'[data-face=right]',
 z:'#thumbAttack',v:'#thumbDash',Space:'#thumbRanged',x:'#thumbUse',e:'#inspect'
};
module.exports=async function touchReplay(page,reference,gear,ready){
 const {explorationScale,CAMERA_SPEED}=await import('../worldtree-camera.js');
 // Keyboard playback shares the timing code, including on WebKit.
 // Only a touch press needs Chromium's low-level input channel.
 let cdp;
 const rate=explorationScale(reference.width,reference.height)*CAMERA_SPEED;
 const stats={touches:0,noPrompt:0,screenMs:0};
 const send=(type,point)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:[point]});
 async function contact(selector,id=1){
  const point=await page.evaluate(({selector,id})=>{
   let b=document.querySelector(selector);
   // Uros hides the general inspect button. At his stump the on-screen
   // rope does the tying, including when the crown is still equipped.
   if(selector==='#inspect'&&b.hidden&&document.querySelector('#bossStatus').offsetWidth){
    const tool=document.querySelector('#thumbUse');
    if(tool.querySelector('span').textContent==='밧줄')b=tool;
   }
   if(!b?.offsetWidth||b.hidden)return;
   const r=b.getBoundingClientRect();
   return {x:r.left+r.width/2,y:r.top+r.height/2,id};
  },{selector,id});
  // A recorded E press with no contextual action has no button on a phone.
  if(!point&&selector==='#inspect'){stats.noPrompt++;return;}
  assert.ok(point,'no visible control '+selector);
  await send('touchStart',point);stats.touches++;return point;
 }
 async function tap(selector){
  const point=await contact(selector);
  if(point)await send('touchEnd',point);
 }
 async function press(keys,ms,advance){
  cdp??=await page.context().newCDPSession(page);
  const held=[];
  for(const key of keys){
   if(gear[key-1]){
    await tap('#swap');
    // Gear tiles commit on click. A low-level pointer pair alone does
    // not generate the tap's click in all WebKit configurations.
    await page.locator('#quickChoices [data-relic='+gear[key-1]+']').tap();
    // Closing the picker resets the animation clock. Allow the zero-time
    // resume frame before counting the duration of the desktop shortcut.
    await frame(50);
   }else if(key==='Enter'){
    await tap(await page.evaluate(()=>document.querySelector('#intro').open?'#advance':document.querySelector('#book').open?'#closeBook':'#journal'));
   }else if(key==='x'||key==='e')await tap(controls[key]);
   else held.push(await contact(controls[key],held.length+1));
  }
  await advance(ms);
  for(const point of held.reverse())await send('touchEnd',point);
 }
 async function frame(step){
  await page.clock.fastForward(step);stats.screenMs+=step;
  const status=await page.evaluate(()=>{
   const stage=document.querySelector('main');
   return stage.getAttribute('aria-busy')==='true'?'loading':stage.dataset.screenTravel;
  });
  if(status!=='loading')return status;
  await ready();
  return page.evaluate(()=>document.querySelector('main').dataset.screenTravel);
 }
 // A road scroll freezes play. Wait for the actual mobile scroll instead of
 // spending the desktop's leftover transition time walking in the next room.
 // On arrival the first frame primes the clock and advances no animation.
 let road=null;
 async function step(ms){
  if(!road){
   const visible=await frame(ms);
   if(visible?.startsWith('slide-')){
    const span=/left|right/.test(visible)?reference.width:reference.height;
    road={visible,remaining:ms+1000*span/rate};
   }
   return;
  }
  if(road.visible)road.visible=await frame(ms);
  road.remaining-=ms;
  if(road.remaining>1e-8)return;
  for(let i=0;road.visible&&i<30;i++)road.visible=await frame(ms);
  assert.ok(!road.visible,'the road transition must finish');
  road=null;
 }
 return {press,step,stats};
};
// Touch the middle of Butter's coat on the west bank, before the first
// step. Same portrait and landscape gestures in the installed PlayCheck.
module.exports.bankPoint=function bankPoint(width,height){
 const upright=width<height,wide=width>height*1.25;
 const x=upright?.36:wide&&width<=640?.42:.49;
 const y=upright?Math.max(.30,Math.min(.46,1-1.32*width/height)):wide?.26:.47;
 return {x:Math.round(width*x),y:Math.round(height*y)};
};
