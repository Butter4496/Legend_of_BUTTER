// Device-local challenge results. No campaign inventory, HP, positions or
// checkpoint data are ever read here. A blocked store still permits play.
export const RALLY_KEY='worldtree-rally.v1';
export const looks=['기본','새잎','꽃잎','별꽃'];
export const countClean=run=>run.split('1').length-1;
export const betterRun=(a,b)=>a.length!==b.length?a.length>b.length:countClean(a)>countClean(b);

export function readCard(raw){
 let data;
 try{data=JSON.parse(raw);}catch{}
 const best=[0,1,2].map(i=>{
  const n=Array.isArray(data?.best)?data.best[i]:null;
  return Number.isInteger(n)&&n>=0&&n<=3?n:-1;
 });
 const trail=typeof data?.trail==='string'&&/^[01]{0,9}$/.test(data.trail)?data.trail:'';
 const level=trail.length===9?countClean(trail)===9?3:2:best.includes(3)?1:0;
 const selected=data?.selected;
 return {best,trail,level,selected:Number.isInteger(selected)&&selected>=0&&selected<=level?selected:null};
}

function merge(a,b){
 return readCard(JSON.stringify({
  best:a.best.map((n,i)=>Math.max(n,b.best[i])),
  trail:betterRun(a.trail,b.trail)?a.trail:b.trail,selected:b.selected
 }));
}
// A backup contains only earned results, never the current round, a
// claimed rank or a second adventure. Keep the receiving player's choice.
export function portableCard(raw,existing=null){
 const has=card=>card.trail.length>0||card.best.some(n=>n>=0);
 const from=readCard(raw);
 if(!has(from))return null;
 const current=readCard(existing);
 const {best,trail,selected}=has(current)?merge(from,current):from;
 return {best,trail,selected};
}
const webStore={
 getItem:key=>localStorage.getItem(key),
 setItem:(key,val)=>localStorage.setItem(key,val)
};
export function rallyCard(store=webStore){
 let local=true;
 function load(){
  try{return readCard(store.getItem(RALLY_KEY));}
  catch{local=false;return readCard(null);}
 }
 let card=load();
 const active=()=>card.selected??card.level;
 function update(change){
  // Merge a newer score from another tab before a local improvement. A
  // failed write must not discard this session's best or its selected look.
  let before=card;
  if(local){
   const recent=load();
   if(local)before=merge(card,recent);
  }
  const next=change({...before,best:before.best.slice()});
  card=readCard(JSON.stringify(next));
  const improved=betterRun(card.trail,before.trail)||card.best.some((n,i)=>n>before.best[i]);
  if(local&&(improved||before.selected!==card.selected)){
   const {best,trail,selected}=card;
   try{store.setItem(RALLY_KEY,JSON.stringify({best,trail,selected}));}
   catch{local=false;}
  }
  return {improved,prize:card.level>before.level?card.level:0};
 }
 return {
  get local(){return local;},get level(){return card.level;},get look(){return active();},
  get trail(){return card.trail;},best:i=>card.best[i]??-1,
  home(i,clean){
   return update(next=>{
    if(Number.isInteger(i)&&i>=0&&i<3&&Number.isInteger(clean)&&clean>=0&&clean<=3)
     next.best[i]=Math.max(clean,next.best[i]);
    return next;
   });
  },
  score(trail){
   return update(next=>{
    if(typeof trail==='string'&&/^[01]{1,9}$/.test(trail)&&betterRun(trail,next.trail))next.trail=trail;
    return next;
   });
  },
  wear(id){
   return update(next=>{
    if(Number.isInteger(id)&&id>=0&&id<=next.level)next.selected=id===next.level?null:id;
    return next;
   });
  }
 };
}

// An unbroken score is never assembled from the shelf or individual bests.
// Only a completed lane can start the next one. The current run is volatile.
export function streak(){
 let trace='',index=-1,done=false;
 return {
  get trace(){return trace;},
  enter(lane){
   if(lane===0)trace='';
   else if(lane!==index+1||!done||trace.length!==lane*3||lane>2)return false;
   done=false;index=lane;
   return true;
  },
  settle(hits){
   if(done||index<0||hits.length>3)return false;
   trace+=hits.map(hit=>hit?'1':'0').join('');done=true;
   return true;
  }
 };
}
