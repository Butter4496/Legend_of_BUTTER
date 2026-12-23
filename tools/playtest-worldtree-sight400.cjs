// Play from a disposable campaign. Rotate through narrow split screens
// while the lesson is waiting for a real input, including the exit button.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');

const sizes={
 phone:'1228x467 860x326 915x350 640x300 720x330 820x340 360x780 393x852 375x667 432x960 800x1280 1280x720',
 short:'320x315 320x380 320x480 320x568 360x640 390x844 412x915 430x922 393x365 412x297 480x320 501x307 511x300 534x320 568x320 640x360 667x375 724x348 740x360 812x375 844x390 854x380 915x412 1024x768 1280x800',
 keyboard:'568x320 640x480 800x600 915x490 921x500 952x652 1024x720 1280x800 1512x982'
};

function inspect({mobile,phase,before}){
 const q=id=>document.querySelector(id),rect=id=>q(id).getBoundingClientRect();
 const visible=id=>q(id)&&rect(id).width&&getComputedStyle(q(id)).visibility==='visible';
 const overlaps=(a,b)=>a.left<b.right-.2&&a.right>b.left+.2&&a.top<b.bottom-.2&&a.bottom>b.top+.2;
 const issues=[],board=q('#linkDrill'),sling=mobile?'#thumbRanged':'#ranged';
 const buttons=mobile?['#thumbDodge','#thumbAttack','#thumbUse','.pad']:['#dodge','#attack','#use','#lanternToggle'];
 const blocks=['#linkName','#linkCount','#linkSteps','#linkRetry','#linkNext','#linkBack','#journal','.condition',sling,...buttons].filter(visible);
 if(board.dataset.focus!==phase)issues.push('wrong action '+board.dataset.focus);
 if(!visible(sling+' canvas')||!visible(sling+' small'))issues.push('lost sling or ammunition');
 if(mobile&&rect(sling).width<44)issues.push('small touch target');
 if(phase==='evade'&&q(buttons[0]).dataset.approach!=='now')issues.push('dodge wings still folded');
 if(phase==='counter'&&q(buttons[1]).dataset.counter!=='ready')issues.push('counter not ready');
 if(phase==='catch'&&board.dataset.returns!=null)issues.push('hidden manual keys');
 for(const [i,id] of blocks.entries()){
  const r=rect(id);
  if(r.left<-.5||r.top<-.5||r.right>innerWidth+.5||r.bottom>innerHeight+.5)issues.push(id+' outside');
  for(const other of blocks.slice(i+1))if(overlaps(r,rect(other)))issues.push(id+' over '+other);
 }
 if(phase==='shoot'){
  const screen=q('#field'),r=rect('#field'),{width:w,height:h}=screen;
  const rgba=screen.getContext('2d').getImageData(0,0,w,h).data,xs=[],ys=[];
  // V401 puts the two gold accents around a red stem and separate dot.
  // Inspect the final canvas, not just the button or a renderer flag.
  const stem=[],rows=new Set();
  for(let i=0;i<rgba.length;i+=4){
   const gold=rgba[i]===255&&rgba[i+1]===191&&rgba[i+2]===57;
   const red=!before&&rgba[i]===244&&rgba[i+1]===72&&rgba[i+2]===63;
   if(!gold&&!red)continue;
   const x=r.x+(i/4%w)*r.width/w,row=Math.floor(i/4/w);
   (gold?xs:stem).push(x);ys.push(r.y+row*r.height/h);
   if(red)rows.add(row);
  }
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys)-4,bottom=Math.max(...ys)+4;
  if(before){
   if(!xs.length||right-left<36)issues.push('missing pair of brackets');
  }else{
   const groups=[...rows].filter(y=>!rows.has(y-1)).length;
   if(groups!==2||rows.size*r.height/h<10||Math.max(...stem)-Math.min(...stem)>16)issues.push('missing or doubled !');
   if(!xs.length||left+6>=Math.min(...stem)||right-6<=Math.max(...stem)||right-left>55)issues.push('gold must flank the warning');
  }
  for(const id of ['#linkDrill',...blocks]){
   if(overlaps({left,right,top,bottom},rect(id)))issues.push('covered by '+id);
  }
 }
 return issues;
}

async function play(browser,device){
 await fromBackpack(browser,device,async({page,read,mobile,board,pass,wait,tap,move,expectMark,snapshot})=>{
  async function sweep(phase){
   for(const size of sizes[device].split(' ')){
    const [width,height]=size.split('x').map(Number);
    await page.setViewportSize({width,height});await pass(180);
    assert.deepEqual(await page.evaluate(inspect,{mobile,phase,before:process.argv.includes('--v400')}),[],device+' '+phase+' '+size);
   }
  }
  await tap('[data-lesson=parry]');await wait();await pass(1500);
  await sweep('shoot');
  assert.equal(await board.getAttribute('data-returns'),'0');
  await move('Space');await pass(1100);await sweep('catch');
  await move('z');await pass(1200);await move('z');await expectMark('실전');
  await tap('#linkNext');await wait();await tap('#linkNext');await wait();await pass(970);
  if(mobile){
   const cdp=await page.context().newCDPSession(page);
   const {x,y,width,height}=await page.locator('#thumbRanged').boundingBox();
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x+width/2,y:y+height/2,id:17}]});
   await pass(1760);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{
   await page.keyboard.down('Space');await pass(1760);await page.keyboard.up('Space');
  }
  await pass(180);await sweep('evade');
  await move('Shift');await pass(900);await sweep('counter');
  await move('z');await expectMark('다시');
  assert.equal(await board.getAttribute('data-won'),'true');
  await tap('#linkBack');await wait();assert.deepEqual(await read(),snapshot);
  console.log(device,sizes[device].split(' ').length,'sizes, shoot / catch / evade / counter, original save');
 },{save:first,tool:'staff'});
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{for(const device of Object.keys(sizes))await play(browser,device);}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
