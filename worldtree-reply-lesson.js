import {paintSignals} from './worldtree-control-guide.js?v=touch388';
import {DODGE,counterReady} from './worldtree-dodge.js?v=tempo385';

// Observe the same contacts that earned the field's counter mark. A tap,
// a clean dodge or even a normal kill alone cannot finish a rehearsal.
export function replyLesson(l){
 const pulse=l.reply==='pulse',book=l.reply==='book';
 let guided=0,waiting='',end=null,settled=false,bonus=false;
 function finish(s,outcome){
  end={outcome,t:s.clock};waiting='';
 }
 return {
  get waiting(){return !!waiting;},
  get finished(){return !!end&&(!pulse||end.outcome!=='hit'||bonus||settled);},
  start(){waiting='';},
  update(s,arrival,down=false){
   const d=s.dodge,hit=d?.answer?.t;
   const danger=arrival?.now,ready=counterReady(s);
   if(!end){
    const mark=hit!=null&&s.events.some(e=>e.t===hit&&
     (book?e.type==='cutBinding':pulse?e.type==='acornHit':e.type==='foeDown'||e.type==='foeHit'));
    if(mark)finish(s,'hit');
    else if(s.scene!==l.scene)finish(s,'away');
    else if(s.events.some(e=>e.type==='hurt'))finish(s,d&&s.clock>d.start+DODGE.window?'early':'late');
    else if(s.events.some(e=>e.type==='foeDown'||e.type==='cutBinding'))finish(s,'swing');
    else if(d?.hit!=null&&!ready&&(!d.spent||s.clock-d.hit>(pulse?1.1:.68)))finish(s,'miss');
    else if(s.clock>5)finish(s,'away');
    else if(l.guided){
     // Freeze only once per real opportunity. A swipe may already have
     // requested the swing when the dodge meets the charging enemy.
     if(!guided&&danger){waiting='evade';guided=1;}
     if(guided<2&&ready&&!down&&!s.buffer?.combat){waiting='attack';guided=2;}
    }
   }
   const won=end?.outcome==='hit';
   if(end){
    if(pulse&&won&&!bonus&&!settled){
     const last=s.events.find(e=>e.type==='acornHit'&&e.beat===3&&e.t>=end.t);
     if(last&&s.events.some(e=>e.type==='foeDown'&&e.t===last.t&&e.id===last.target&&e.cause==='acorn')){
      bonus=true;end.landed=last.t;
     }
    }
    // Attack becomes Next only when the return has actually ended. The
    // finger is up between manual catches and while the acorn is flying.
    const returning=pulse&&won&&!bonus&&s.acorn;
    const pose=bonus?Math.max(1.44,end.landed-end.t+.34):book&&won?1.12:.56;
    if(!returning&&s.clock-end.t>=pose)settled=true;
   }
   return {waiting,danger,ready,slipped:d?.hit!=null,outcome:end?.outcome,won,bonus,settled};
  }
 };
}

const misses={
 early:['조금 일찍 피했어요','발밑에 별이 뜰 때까지 조금만 기다려요.'],
 late:['한 박자 빨리!','파란 날개가 보이면 준비하고 별이 뜰 때 피하세요.'],
 swing:['이번엔 회피부터','먼저 공격을 피한 뒤 받아쳐 보세요.'],
 miss:['회피는 성공!','피하자마자 공격을 누르면 반격해요.'],
 away:['제자리에서 도전','움직이지 않고 발밑 별을 기다려 보세요.']
};

// The lead-in is earlier than the dodge window. Show the same two
// field signs together on the recap, never over a live hit.
function timingTip(tip,key){
 const step=(id,label)=>{
  const span=document.createElement('span'),icon=document.createElement('canvas');
  span.className='timingStep';
  icon.dataset.signal=id;
  icon.setAttribute('aria-hidden','true');
  span.append(icon,label);
  return span;
 };
 tip.replaceChildren(step('warm','날개가 보이면 준비'),step('evade','별이 뜨면 '+(key==='RS'?'RS 누르기':key)));
 paintSignals(tip);
}

export function replyBoard($,l,index,total){
 const lesson=replyLesson(l),box=$('linkDrill'),pips=$('linkSteps');
 const pulse=l.reply==='pulse',book=l.reply==='book';
 const next=total===1?'다시':index===total-1?'처음':'다음';
 let stamp='',followup='';
 box.setAttribute('aria-label','회피 반격 · '+l.title);
 $('linkCount').setAttribute('aria-label','연습 장면');
 $('linkCount').textContent=(index+1)+' / '+total;
 $('linkNext').textContent=next;
 return {
  get waiting(){return lesson.waiting;},get followup(){return followup;},
  get finished(){return lesson.finished;},
  start:lesson.start,
  show(s,keys,down,canHold,arrival){
   const {waiting,danger,ready,slipped,outcome,won,bonus,settled}=lesson.update(s,arrival,down);
   if(settled)followup=won?next:'다시';
   const live=!outcome,evade=live&&danger,reply=live&&ready;
   let title=l.guided?'발밑 별을 봐요':l.title,tip=l.hint;
   if(pulse&&!canHold)tip='탄을 피하고 공격해요. 도토리가 돌아오면 한 번 더!';
   if(won){
    title=book?'책끈이 싹둑!':bonus?'세 발 모두 명중!':pulse?'되치기 성공!':'반격 성공!';
    tip=book?'책이 닫히고 다음 방이 열렸어요.':pulse?
     bonus?'도토리 세 발로 드론을 쓰러뜨렸어요.':
     canHold?'공격을 꾹 누르거나 도토리가 올 때마다 눌러요.':'‘튕겨’와 ‘홈런’에 맞춰 공격을 한 번씩 눌러요.':
     '';
   }else if(outcome)[title,tip]=misses[outcome];
   else if(evade)title='지금 회피!';
   else if(reply)title=pulse&&canHold?'공격 꾹!':'지금 공격!';
   else if(slipped)title='받아치기!';
   const key=[title,tip,keys[0],waiting,settled,slipped].join('/');
   if(key===stamp)return;
   stamp=key;
   box.dataset.started='true';
   box.dataset.won=String(won);
   box.dataset.rally=live?'live':won?'won':'miss';
   box.dataset.settled=String(settled);
   box.dataset.guide=waiting;
   box.dataset.evade=evade?'now':'';
   $('linkName').textContent=title;
   if(settled&&(won&&l.guided||outcome==='early'||outcome==='late'))timingTip($('linkTip'),keys[0]);
   else $('linkTip').textContent=tip;
   pips.replaceChildren(...keys.map((label,i)=>{
    const b=document.createElement('kbd');b.textContent=label;
    b.dataset.step=won||!i&&slipped?'done':(i?reply:evade)?'now':'later';
    return b;
   }));
  }
 };
}
