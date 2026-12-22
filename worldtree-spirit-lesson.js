// Read the actual effects, never input counts, to advance. Only the stone
// tutorial waits for a physical release. Both routes use normal patrols.
import {spirits} from './worldtree-spirits.js?v=spirits397';
import {maxHealth} from './worldtree-health.js?v=dungeons293';

const drills={
 ifrit:{action:'burn',steps:['베기','불씨','격파'],won:'불씨로 한 방 더!',result:'첫 도토리에 불씨가 붙어 받아칠 횟수가 한 번 줄었어요.'},
 naia:{action:'heal',steps:['베기','연사','회복'],won:'체력 한 칸!',result:'광전사를 연계로 잡아 샘물 한 모금을 받았어요.'},
 gabia:{action:'block',steps:['베기','떼기','방어'],won:'돌진을 막았다!',result:'돌방패가 한 번 막고 부서졌어요.'}
};
const orchard={
 naia:{action:'heal',steps:['첫 적','회복','두 칸'],won:'체력 두 칸!',result:'서로 다른 두 적을 이어 잡아 한 칸씩 회복했어요.'},
 gabia:{action:'block',steps:['첫 적','떼기','방어'],won:'동석을 막았다!',result:'동석의 한 방을 돌방패로 막았어요.'}
};
export function spiritBoard($,l,index,length){
 const id=l.spirit,drill=(l.bat?drills:orchard)[id],stone=id==='gabia',box=$('linkDrill');
 const opener=l.bat?'alder-drop':'fruit-fork',target=l.bat?'alder-axe':'fruit-pit';
 let stamp='',followup='',done=null,won=false,first=false,helped=false,guardAt=null,waiting=false,released=false;
 const name=spirits[id].name;
 box.setAttribute('aria-label','정령의 응원 · '+name);
 $('linkCount').setAttribute('aria-label','이번 정령');
 $('linkCount').textContent=(index+1)+' / '+length;
 $('linkSteps').replaceChildren(...drill.steps.map(word=>{
  const el=document.createElement('kbd');el.textContent=word;return el;
 }));
 return {
  get waiting(){return waiting;},get followup(){return followup;},get finished(){return done!=null;},
  start(){},
  show(s,keys,down){
   if(done==null){
    if(!first)first=s.events.some(e=>e.type==='foeDown'&&e.id===opener);
    if(stone&&guardAt===null)guardAt=s.events.find(e=>e.type==='spirit'&&e.action==='guard')?.t??null;
    if(guardAt!=null&&!down)released=true;
    waiting=stone&&!released&&guardAt!=null&&s.clock>=guardAt+.08;
    if(!helped)helped=s.events.some(e=>e.type==='spirit'&&e.id===id&&e.action===drill.action);
    const cleared=s.foes.some(e=>e.id===target&&!e.hp);
    won=helped&&(stone||cleared&&(l.bat||s.hp===maxHealth(s)));
    if(won||cleared||s.scene!==l.scene||s.events.some(e=>e.type==='hurt')||s.clock>6){
     waiting=false;done=s.clock;
    }
   }
   const settled=done!=null&&s.clock-done>=.68;
   if(settled)followup=won&&length>1?'다음':'다시';
   const title=won?drill.won:done!=null?'한 번 더!':waiting?'이제 손 떼기':released?(l.bat?'돌진을 기다려':'동석을 기다려'):first?name+' 응원':name+' · '+keys[0]+' 꾹';
   const count=won?3:released||helped?2:first?1:0;
   const state=[title,count,settled,s.clock>0,waiting].join('/');
   if(state===stamp)return;
   stamp=state;
   box.dataset.started=String(s.clock>0);
   box.dataset.won=String(won);box.dataset.settled=String(settled);
   box.dataset.rally=won?'won':done!=null?'miss':'live';
   box.dataset.guide=waiting?'attack':'';
   $('linkName').textContent=title;
   $('linkTip').textContent=won?drill.result:waiting&&l.bat?'공격에서 손을 떼면 광전사가 달려와요.':l.hint;
   [...$('linkSteps').children].forEach((el,i)=>el.dataset.step=i<count?'done':i===count?'now':'later');
  }
 };
}
