import {lessons,watchCue} from './worldtree-bread-watch.js?v=watch390';
import {breadStamp} from './worldtree-watch-art.js?v=watch390';

const prompts=[
 ['버터를 누르고 아래로 민 뒤 손을 떼요.','버터를 아래로 드래그하거나 F와 ↓를 누른 뒤 F를 떼요.','오른쪽 스틱을 아래로 밀었다 놓아요.'],
 ['회피를 누르고 공격 쪽으로 밀어요.','Shift로 피하고 Z로 반격해요.','오른쪽 스틱을 누르고 A로 반격해요.'],
 ['왼손으로 방향을 바꾸고 싸워요.','방향키로 돌아서고 Z나 Space로 공격해요.','왼쪽 스틱으로 돌아서고 A나 RT로 공격해요.']
];
const retry={
 empty:'버터에서 시작해 적 쪽으로 밀어 보세요.',
 early:'조금 빨랐어요. 녀석이 튀어나올 때까지 기다려요.',
 late:'살짝 늦었어요. 회피가 빛날 때 눌러요.',
 swing:'먼저 피한 뒤에 반격해 봐요.',
 miss:'잘 피했어요! 이번엔 바로 공격까지.'
};
const descriptions=[
 '빵 냄새를 맡고 라쿤아치가 왔어요! 돗자리에서 아래쪽 녀석을 새총으로 맞혀요.',
 '녀석이 부딪히기 직전에 피하고 바로 반격해요. 연습하는 동안 이 순간만 느려져요.',
 '이젠 제 속도예요. 돗자리에서 방향을 바꿔 세 마리를 막아요. 맞을 때마다 빵 하나를 잃어요.',
 '녀석마다 달려오는 거리가 달라요. 빵 세 개와 짱돌 네 개로 아홉 마리에 도전해요.'
];
const coarse=matchMedia('(any-pointer:coarse)');
const device=()=>document.body.dataset.inputDevice==='gamepad'?2:
 document.body.dataset.inputDevice==='keyboard'||!coarse.matches?1:0;
const promptFor=i=>prompts[Math.min(2,i)][device()];
const $=id=>document.getElementById(id);
const text=(el,label)=>{if(el.textContent!==label)el.textContent=label;};
export function watchPanel({state,story,art,launch,leave}){
 const book=$('book'),page=$('watchPage'),field=$('watchHUD'),trigger=$('startWatch');
 const main=$('watchGo'),exit=$('watchBack'),again=$('watchAgain'),tabs=[...$('watchSteps').children];
 let index=0,mode='';
 function notebook(allow){
  trigger.hidden=!allow;
  if(!allow)return;
  const r=story().watchRecord;
  breadStamp(trigger.querySelector('canvas'),art());
  text(trigger.querySelector('span'),r.completed<3?'새총 · 반격   '+r.completed+' / 3':r.best?'최고 '+r.best+'마리':'아홉 마리 도전');
 }
 function show(what,step){
  const s=state(),w=s.watch,r=story().watchRecord;
  mode=what;index=step;
  page.hidden=false;book.dataset.watch=mode;book.setAttribute('aria-labelledby','watchTitle');
  breadStamp($('watchSketch'),art(),mode==='result'&&w.result==='win'?'bun':'breadCart');
  text($('watchEyebrow'),mode==='pause'?'잠시 쉬는 중':mode==='result'?lessons[step]:'에슈르의 부탁');
  const title=step===3?'아홉 마리 전부 막았어요!':step===2?'빵수레를 지켰어요!':'성공! '+lessons[step];
  text($('watchTitle'),mode==='result'?(w.result==='win'?title:'빵을 다 빼앗겼어요'):'빵수레 지킴이');
  $('watchSteps').hidden=mode!=='choose';
  tabs.forEach((b,i)=>{
   b.disabled=i>r.completed;b.setAttribute('aria-pressed',String(i===step));
   b.dataset.done=String(i<r.completed||i===3&&r.best===9);
  });
  text($('watchLesson'),mode==='result'?w.tip?'처음 성공한 보상 · 1골드':step>=2?'지킨 빵 '+Math.max(0,s.hp-2)+' / 3   ·   막은 적 '+w.score+' / '+w.goal:'한 번 더 성공했어요':lessons[step]);
  const finish=w?.result==='win';
  const comment=step===3?(r.perfect?'빵을 하나도 빼앗기지 않은 달인이에요.':'최고 기록은 '+r.best+'마리예요.'):
   finish?['마음을 정한 방향으로 쏙! 이번에는 돌진을 피해 볼까요?','빈틈을 잘 봤어요. 빵수레를 맡겨도 되겠어요.','고마워요, 버터! 오늘은 빵을 다 팔 수 있겠어요.'][step]:'세 방향에서 달려들어요. 잘 피하면 한 번에 잡을 수 있어요.';
  text($('watchIntro'),mode==='result'?comment:descriptions[step]);
  $('watchControl').hidden=mode==='result';
  text($('watchControl'),promptFor(step));
  const record=step===3?r.best?'최고 '+r.best+' / 9'+(r.perfect?' · 무피격':''):'도전은 몇 번이고 할 수 있어요.':
   step<r.completed?'이미 보상을 받았어요.':'각 판 첫 성공에 1골드';
  text($('watchReward'),mode==='result'?'모험 중 체력과 짱돌은 그대로예요.':record+' · 모험 중 체력과 짱돌은 그대로');
  const next=mode==='result'&&finish&&step<3;
  text(main,mode==='pause'?'계속하기':next?step===2?'아홉 마리 도전':'다음 판':mode==='choose'?'시작하기':'다시 도전');
  again.hidden=!next&&mode!=='pause';text(again,'이 판 다시');
  text(exit,mode==='choose'?'수첩으로':'모험으로');
  if(!book.open)book.showModal();
  if(mode!=='choose'||!tabs.includes(document.activeElement))main.focus({preventScroll:true});
  page.scrollTop=0;
 }
 function close(){
  delete book.dataset.watch;book.setAttribute('aria-labelledby','location');
  mode='';page.hidden=true;
 }
 function play(step){
  close();book.close();launch(step);
 }
 function back(){
  const status=mode;
  close();
  if(status==='choose'){trigger.focus();return;}
  book.close();if(status==='result')leave();
 }
 function end(){
  if(mode==='choose'){back();return;}
  close();book.close();leave();
 }
 main.onclick=()=>{
  if(mode==='pause'){back();return;}
  play(mode==='result'&&index<3&&state().watch.result==='win'?index+1:index);
 };
 again.onclick=()=>play(index);
 exit.onclick=end;
 trigger.onclick=()=>show('choose',story().watchRecord.completed);
 tabs.forEach((b,i)=>b.onclick=()=>show('choose',i));
 book.addEventListener('cancel',e=>{if(mode){e.preventDefault();back();}});
 function move(delta){
  const all=[...tabs,main,again,exit].filter(b=>!b.disabled&&b.offsetWidth);
  all[(all.indexOf(document.activeElement)+delta+all.length)%all.length]?.focus();
 }
 function keyboard(e){
  if(!mode)return false;
  const key=e.code;
  if(key==='Tab'||e.altKey||e.ctrlKey||e.metaKey)return true;
  e.preventDefault();
  if(e.repeat)return true;
  if(['Escape','KeyM'].includes(key))back();
  else if(['Enter','NumpadEnter','Space','KeyZ'].includes(key))confirm();
  else if(key.startsWith('Arrow'))move(key==='ArrowLeft'||key==='ArrowUp'?-1:1);
  return true;
 }
 function confirm(){
  if(page.contains(document.activeElement)&&document.activeElement instanceof HTMLButtonElement)document.activeElement.click();
  else main.click();
 }
 function fieldNote(){
  const s=state(),w=s.watch;
  if(!w){field.hidden=true;delete $('field').parentElement.dataset.watch;return;}
  const cue=watchCue(s),i=w.lesson,mode=String(i),stage=$('field').parentElement;
  if(stage.dataset.watch!==mode){
   stage.dataset.watch=mode;
   for(const b of $('watchBuns').children)breadStamp(b,art(),'bun');
  }
  field.hidden=false;
  const wave=i>=2;
  $('watchBuns').hidden=!wave;
  if(wave)for(const [j,b] of [...$('watchBuns').children].entries()){
   const lost=String(j>=s.hp-2);
   if(b.dataset.lost!==lost)b.dataset.lost=lost;
  }
  text($('watchProgress'),wave?'막은 적 '+w.score+' / '+w.goal:(i+1)+' / 3   '+lessons[i]);
  const note=w.result==='win'?'성공!':w.result==='lost'?'빵을 모두 빼앗겼어요.':w.result?retry[w.result]:
   cue==='dodge'?['지금 회피!','지금 Shift!','지금 R3!'][device()]:
   cue==='attack'?['바로 공격!','바로 Z!','바로 A!'][device()]:
   i===0&&s.aimFace?s.aimFace==='down'?'좋아요. 이제 놓아요!':'아래쪽 적을 겨눠요.':
   wave&&w.next?'잘 막았어요!':i===1&&s.dodge?.spent?'반격!':promptFor(i);
  text($('watchPrompt'),note);
  // Let the approaching animal have the full lower lane after the opening.
  const quiet=wave&&w.score>0&&!w.next&&!w.result;
  if($('watchPrompt').hidden!==quiet)$('watchPrompt').hidden=quiet;
  if(stage.dataset.coach!==cue)stage.dataset.coach=cue;
 }
 return {notebook,fieldNote,keyboard,move,back,confirm,get open(){return !!mode;},
  hide:close,pause:()=>show(['win','lost'].includes(state().watch.result)?'result':'pause',state().watch.lesson)};
}
