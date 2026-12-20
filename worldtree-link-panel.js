import {links,linkTrial,linkFor} from './worldtree-link-practice.js?v=links391';

function connected(s,id){
 if(id!=='light')return s.events.some(e=>e.combo===id);
 // A flash or a reflection alone is not a landed reply.
 return s.events.some(e=>e.type==='lightStrike'&&s.events.some(hit=>hit.t===e.t&&hit.type==='urosHit'));
}

function stage(s,id){
 if(id==='light')return s.gleam||s.melee?.light||s.buffer?.light?2:s.focus?1:0;
 const rushing=s.motion?.dash||s.buffer?.dash||s.dashTargets?.size;
 if(id==='wind')return rushing?1:0;
 if(id==='silk')return s.hook?.shade||s.gathered?.shade||s.buffer?.lining||s.melee?.shade?3:s.lining?2:s.worn?1:0;
 if(id==='shade')return s.veilRush||s.melee?.behind||s.buffer?.thenDash?2:s.worn?1:0;
 const pulled=s.hook||s.gathered;
 if(id==='reel')return pulled||s.buffer?.reel||s.melee?.reel?2:rushing?1:0;
 return s.motion?.tiedTargets||s.buffer?.dash||s.buffer?.thenDash||s.dashTargets?.size||s.melee?.hookStrike?2:pulled?1:0;
}

const tools={rope:'밧줄',shroud:'수의',crown:'왕관'};
function hint(l,labels){
 if(l.id==='silk'&&labels?.Z==='공격')return '수의를 누른 뒤 교체에서 밧줄을 거쳐 공격까지 쓸어 보세요.';
 return l.hint;
}
function steps(l,labels){
 const touch=labels?.Z==='공격';
 if(l.id==='silk'&&touch)return ['수의','교체','밧줄','공격'];
 const keys=[...l.keys].map(k=>k==='X'&&touch?tools[l.tool]:k==='C'?(labels?.V==='LT'?'RB':'Q'):labels?.[k]??k);
 if(l.id==='light')keys.splice(1,0,'금빛 반사');
 return keys;
}

// Only a deliberate preview can cycle through undiscovered equipment.
// Starting from a backpack never mounts a second campaign or writes a save.
export function linkPanel($,launch,labels,preview=false){
 const box=$('linkDrill'),page=$('linkLesson'),pips=$('linkSteps');
 let l=null,choices=[],waiting=false,success=false,stamp='',prompt='';
 const mastered=new Set();
 function select(chapter,campaign){
  l=linkTrial(chapter);waiting=!!l;success=false;stamp=prompt='';
  box.hidden=!l;
  if(!l){preview=false;mastered.clear();return;}
  choices=links.filter(a=>preview||campaign.owned.includes(a.tool)&&(!a.previous||campaign.owned.includes(a.previous)));
  $('linkNext').hidden=choices.length<2;
  $('linkBack').hidden=preview;
  box.dataset.link=l.id;
  box.dataset.won='false';
  $('linkName').textContent=l.title;
  $('linkTip').textContent=hint(l,labels());
  $('linkNext').title=(choices[(choices.indexOf(l)+1)%choices.length]?.title??'다음')+' · N';
 }
 function render(s){
  if(!l)return;
  if(!success&&connected(s,l.id)){success=true;mastered.add(l.id);}
  const line=labels(),key=line?.Z??'Z';
  if(prompt!==key){
   prompt=key;
   pips.replaceChildren(...steps(l,line).map(label=>{
    const el=document.createElement('kbd');el.textContent=label;return el;
   }));
  }
  const n=success?pips.children.length:stage(s,l.id),away=s.scene!==l.scene;
  const read=away?'연습장 밖':success?l.title+' 성공':l.title;
  const state=[read,n,waiting,key,success].join('/');
  if(stamp===state)return;
  stamp=state;
  box.dataset.won=String(success);
  box.dataset.started=String(!waiting);
  $('linkName').textContent=read;
  $('linkCount').textContent=mastered.size+' / '+choices.length;
  $('linkTip').textContent=success?l.result:hint(l,line);
  [...pips.children].forEach((p,i)=>p.dataset.step=i<n?'done':i===n?'now':'later');
 }
 function describe(id,enabled,owned){
  const target=linkFor(id);
  page.hidden=!enabled||!owned.includes(id)||!owned.includes('bow');
  if(page.hidden)return;
  const options=links.filter(a=>a.id===target||id==='rope'&&a.id==='reel'||
   a.id==='silk'&&['rope','shroud'].includes(id)&&owned.includes('rope')&&owned.includes('shroud'));
  page.replaceChildren(...options.map(a=>{
   const b=document.createElement('button'),name=document.createElement('strong'),hint=document.createElement('span'),play=document.createElement('span');
   b.type='button';b.dataset.lesson=a.id;
   name.textContent=a.title+'　'+steps(a,labels()).join(' → ');
   hint.textContent=a.hint;play.textContent='연습';
   b.append(name,hint,play);b.onclick=()=>launch('link-'+a.id);
   return b;
  }));
 }
 $('linkRetry').onclick=()=>{if(l)launch('link-'+l.id);};
 $('linkNext').onclick=()=>{if(l&&choices.length>1)launch('link-'+choices[(choices.indexOf(l)+1)%choices.length].id);};
 $('linkBack').onclick=()=>launch(null);
 return {
  select,render,describe,start(){waiting=false;},
  get waiting(){return waiting;},get lesson(){return l;},
  keyboard(e){
   if(!l||!['KeyR','KeyN'].includes(e.code))return false;
   e.preventDefault();if(!e.repeat)$(e.code==='KeyR'?'linkRetry':'linkNext').click();return true;
  }
 };
}
