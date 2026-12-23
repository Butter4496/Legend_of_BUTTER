import {rallyBoard,acornPin} from './worldtree-rally.js?v=rally393';
import {rallyCard,countClean,looks} from './worldtree-rally-card.js?v=cup394';
import {spiritBoard} from './worldtree-spirit-lesson.js?v=orchard397';
import {metSpirit} from './worldtree-spirits.js?v=spirits397';
import {chainBoard} from './worldtree-chain-lesson.js?v=hold396';
import {parryBoard} from './worldtree-parry.js?v=sling399';
import {replyBoard} from './worldtree-reply-lesson.js?v=timing398';
import {links,rallies,parries,replies,chains,spiritTrials,orchardTrials,cup,linkTrial,linkFor} from './worldtree-link-practice.js?v=links391';
import {windOpening} from './worldtree-treasure-links.js?v=links391';
import {canReel} from './worldtree-rope-combat.js?v=gather341';

function connected(s,id){
 if(id!=='light')return s.events.find(e=>e.combo===id);
 // A flash or a reflection alone is not a landed reply.
 return s.events.find(e=>e.type==='lightStrike'&&s.events.some(hit=>hit.t===e.t&&hit.type==='urosHit'));
}

// Ground contact hands a launch from motion to dashTargets and finally
// to the queued swing. Keep the same highlighted step through both handoffs.
function tiedRow(s,lined){
 if(s.motion?.tiedTargets)return !lined||!!s.motion.shade;
 if(!s.dashTargets?.size)return false;
 return s.foes.some(({hp,id,shove})=>hp&&shove?.tied&&shove===s.dashTargets.get(id)&&
  (!lined||shove.tied.lined)&&s.clock<shove.tied.until);
}
export function linkStage(s,id){
 if(id==='light')return s.gleam||s.melee?.light||s.buffer?.light?2:s.focus?1:0;
 const rushing=s.motion?.dash||s.buffer?.dash;
 const chase=!s.melee?.hit&&s.melee?.pursuit?.size;
 if(id==='wind')return rushing||chase||s.foes.some(e=>windOpening(s,e,s.face))?1:0;
 if(id==='silk')return s.hook?.shade||s.gathered?.shade||s.buffer?.lining||s.melee?.shade||tiedRow(s,true)?3:s.lining?2:s.worn?1:0;
 if(id==='shade')return s.veilRush||s.melee?.behind||s.buffer?.thenDash?2:s.worn?1:0;
 const pulled=s.hook??s.gathered;
 if(id==='reel')return pulled?.reel?.size||s.buffer?.reel||s.melee?.reel?.size?2:rushing||s.foes.some(canReel)?1:0;
 return s.buffer?.thenDash||s.buffer?.dash&&pulled||tiedRow(s,false)||chase&&s.melee.hookStrike?2:pulled?1:0;
}

const tools={rope:'밧줄',shroud:'수의',crown:'왕관'};
function hint(l,labels){
 if(l.id==='silk'&&labels?.Z==='공격')return '수의를 누른 뒤 교체에서 밧줄을 거쳐 공격까지 쓸어 보세요.';
 return l.hint;
}
function steps(l,labels){
 const touch=labels?.Z==='공격';
 if(l.reply)return [touch?'회피':labels?.Z==='A'?'RS':'Shift',labels?.Z??'Z'];
 if(l.interrupt){
  const pad=labels?.Z==='A',attack=labels?.Z??'Z';
  const inputs=[touch?'새총':pad?'RT':'Space',attack,attack];
  if(l.cross)inputs.splice(2,0,touch?'회피':pad?'RS':'Shift');
  return inputs;
 }
 if((l.move??l.id)==='silk'&&touch)return ['수의','교체','밧줄','공격'];
 const keys=[...l.keys].map(k=>k==='X'&&touch?tools[l.tool]:k==='C'?(labels?.V==='LT'?'RB':'Q'):labels?.[k]??k);
 if(l.id==='light')keys.splice(1,0,'금빛 반사');
 return keys;
}

// Only a deliberate preview can cycle through undiscovered equipment.
// Starting from a backpack never mounts a second campaign or writes a save.
export function linkPanel($,launch,labels,preview=false,art={}){
 const box=$('linkDrill'),page=$('linkLesson'),pips=$('linkSteps');
 const back=$('linkBack'),title=preview&&$('restartPractice')&&$('toTitle');
 let l=null,drill=null,choices=[],waiting=false,success=false,combined=false,stamp='',prompt='';
 const mastered=new Set(),card=rallyCard(),course=rallyBoard($,card);
 art.rallyLook=card.look;
 function select(chapter,campaign){
  l=linkTrial(chapter);waiting=!!l;success=combined=false;stamp=prompt='';
  box.hidden=!l;
  if(!course.reset(l)){launch('link-'+cup[0].id);return;}
  delete box.dataset.guide;delete box.dataset.combined;delete box.dataset.evade;
  delete box.dataset.focus;delete box.dataset.returns;
  drill=null;
  if(!l){preview=false;mastered.clear();return;}
  const group=l.reply?replies:l.spirit?(l.bat?spiritTrials:orchardTrials):l.chain?chains:l.interrupt?parries:l.pitch?cup:l.move?rallies:links;
  choices=group
   .filter(a=>preview||campaign.owned.includes(a.tool)&&(!a.previous||campaign.owned.includes(a.previous))&&
    (!a.spirit||metSpirit(campaign,a.spirit)));
  $('linkNext').hidden=choices.length<2;
  // Exercises entered from the pack resume the same campaign. A standalone
  // demo returns to the launcher and never opens its seed as a real save.
  back.hidden=preview&&!title;
  back.textContent=title?'나가기':'복귀';
  back.title=(title?'연습을 끝내고 첫 화면으로':'연습을 끝내고 모험으로')+' · Esc / B';
  box.dataset.link=l.id;
  box.dataset.won='false';
  $('linkName').textContent=l.title;
  $('linkTip').textContent=hint(l,labels());
  $('linkNext').title=l.pitch?'일반 랠리로 · N':(choices[(choices.indexOf(l)+1)%choices.length]?.title??'다음')+' · N';
  if(l.reply){waiting=false;drill=replyBoard($,l,choices.indexOf(l),choices.length);}
  if(l.interrupt){waiting=false;drill=parryBoard($,l,art);}
  if(l.spirit)drill=spiritBoard($,l,choices.indexOf(l),choices.length);
  else if(l.chain){
   const next=choices[(choices.indexOf(l)+1)%choices.length];
   drill=chainBoard($,l,next.guided?'연습':next.bat?'늪으로':'실전');
  }
 }
 function render(s,down=false,canHold=false,arrival,receiving=false){
  if(!l)return;
  if(drill){drill.show(s,steps(l,labels()),down,canHold,l.interrupt?receiving:arrival);return;}
  if(l.move){
   const line=labels();
   course.show(s,l,choices,waiting,steps(l,line),linkStage(s,l.move),line?.Z??'Z',down);
   art.rallyLook=card.look;
   return;
  }
  if(!success){
   const hit=connected(s,l.id);
   if(hit){
    success=true;mastered.add(l.id);
    combined=l.id==='silk'&&!!hit.linked;
   }
  }
  const line=labels(),key=(line?.Z??'Z')+(combined?'+':'');
  if(prompt!==key){
   prompt=key;
   const inputs=steps(l,line);
   // A confirmed combination can include an optional rush. Show it in
   // the recap only, so no touch target shifts during the swipe.
   if(combined)inputs.splice(3,0,line?.V??'V');
   box.dataset.combined=String(combined);
   pips.replaceChildren(...inputs.map(label=>{
    const el=document.createElement('kbd');el.textContent=label;return el;
   }));
  }
  const n=success?pips.children.length:linkStage(s,l.id),away=s.scene!==l.scene;
  const read=away?'연습장 밖':combined?'매듭 + 몰아베기':success?l.title+' 성공':l.title;
  const state=[read,n,waiting,key,success].join('/');
  if(stamp===state)return;
  stamp=state;
  box.dataset.won=String(success);
  box.dataset.started=String(!waiting);
  $('linkName').textContent=read;
  $('linkCount').textContent=mastered.size+' / '+choices.length;
  $('linkTip').textContent=!success?hint(l,line):combined?'한 줄로 밀고 매듭이 달린 적에게 두 배 피해를 줬어요.':
   l.id==='silk'?'매듭에 두 배 피해! 이번엔 밧줄과 공격 사이에 돌진을 넣어 보세요.':l.result;
  [...pips.children].forEach((p,i)=>p.dataset.step=i<n?'done':i===n?'now':'later');
 }
 function describe(id,enabled,owned,holdSling=false){
  const target=linkFor(id);
  page.hidden=!enabled||!owned.includes(id)||id!=='staff'&&!owned.includes('bow');
  if(page.hidden)return;
  const options=id==='staff'?[parries[0],chains[0],replies[0]]:id==='sword'?[chains[2],spiritTrials[0],replies[2]]:links.filter(a=>a.id===target||id==='rope'&&a.id==='reel'||
   a.id==='silk'&&['rope','shroud'].includes(id)&&owned.includes('rope')&&owned.includes('shroud'));
  if(id==='bow'){
   options.push(rallies[0],replies[1]);
   if(owned.includes('shroud')&&owned.includes('rope'))options.push(cup[0]);
  }
  page.replaceChildren(...options.map(a=>{
   const b=document.createElement('button'),name=document.createElement('strong'),hint=document.createElement('span'),play=document.createElement('span');
   b.type='button';b.dataset.lesson=a.id;
   name.textContent=a.title+'　'+steps(a,labels()).join(' → ');
   hint.textContent=a.hint;play.textContent=a.move?'도전':'연습';
   if(a.interrupt&&holdSling){
    name.textContent=a.title+'　'+steps(a,labels())[0]+' 꾹';
    hint.textContent='느낌표 옆에 금빛이 보이면 새총을 꾹 눌러요. 도토리를 두 번 다 받아칠 때까지 놓지 마세요.';
   }
   if(a.chain)name.textContent=a.bat?'이어치기와 도토리':'이어치기';
   if(a.spirit){
    name.textContent=a.title;
    hint.textContent='공격을 꾹 누르고 같은 늪에서 정령마다 다른 응원을 느껴 보세요.';
   }
   if(a.pitch){
    name.textContent='황금 랠리';
    hint.textContent=(card.trail?'최고 '+card.trail.length+'연타 · 정타 '+countClean(card.trail)+'개. ':'')+
     '세 판 연속 홈런으로 꽃잎 돌진, 9정타로 별꽃 돌진!';
   }else if(a.move){
    const scores=rallies.map((l,i)=>owned.includes(l.tool)?card.best(i):null).filter(n=>n!==null);
    const best=scores.reduce((n,i)=>n+Math.max(0,i),0);
    name.textContent=a.title+'　정타 '+best+' / '+scores.length*3;
    hint.textContent='도토리를 세 번 받아쳐요. 한 판 모두 정타면 새잎 돌진!';
   }
   b.append(name,hint,play);b.onclick=()=>launch('link-'+a.id);
   return b;
  }));
  if(id==='bow'&&card.level){
   const b=document.createElement('button'),name=document.createElement('strong'),caption=document.createElement('span'),switcher=document.createElement('span');
   const paint=()=>{
    name.replaceChildren(acornPin(card.look),'돌진과 도토리　'+looks[card.look]);
    caption.textContent='모양만 바뀌어요. '+(card.local?'이 기기의 모든 모험에 적용돼요.':'이번 접속에만 적용돼요.');
    switcher.textContent=looks[(card.look+1)%(card.level+1)]+'으로';
   };
   b.type='button';b.id='rallyLook';b.append(name,caption,switcher);paint();
   b.onclick=()=>{card.wear((card.look+1)%(card.level+1));art.rallyLook=card.look;paint();};
   page.prepend(b);
  }
 }
 $('linkRetry').onclick=()=>{if(l)launch('link-'+(l.pitch?cup[0].id:l.id));};
 $('linkNext').onclick=()=>{
  if(!l||choices.length<2)return;
  if(l===rallies[2]&&course.followup==='처음'){launch('link-'+cup[0].id);return;}
  if(l.pitch&&course.followup!=='다음'){launch('link-'+rallies[0].id);return;}
  launch('link-'+choices[(choices.indexOf(l)+1)%choices.length].id);
 };
 back.onclick=()=>title?title.click():launch(null);
 return {
  select,render,describe,start(s,command){
   waiting=false;
   drill?.start(s,command);
   if(l?.move&&command)course.input(s,command,linkStage(s,l.move));
  },
  get waiting(){return waiting||!!drill?.waiting||!!(drill??course).followup;},get lesson(){return l;},
  get canLeave(){return !!l&&!back.hidden;},
  get followup(){return (drill??course).followup;},
  get finished(){return !!drill?.finished;},
  replay(){
   if(drill?.followup)$(drill.followup==='다시'?'linkRetry':'linkNext').click();
   else if(course.followup==='처음')launch('link-'+rallies[0].id);
   else if(course.followup)$(course.followup==='다시'?'linkRetry':'linkNext').click();
  },
  keyboard(e){
   if(e.code==='Escape'&&this.canLeave){
    e.preventDefault();if(!e.repeat)back.click();return true;
   }
   if(!l||!['KeyR','KeyN'].includes(e.code))return false;
   e.preventDefault();if(!e.repeat)$(e.code==='KeyR'?'linkRetry':'linkNext').click();return true;
  }
 };
}
