import {roster,gauntletReady,fightTime} from './worldtree-gauntlet.js?v=duels390';
import {chapterIllustration} from './worldtree-notebook.js?v=vault360';
import {activityInput} from './worldtree-activity-input.js?v=duels390';
import {maxHealth} from './worldtree-health.js?v=dungeons293';

const $=id=>document.getElementById(id);
const stars=mask=>roster.filter((_,i)=>mask&(1<<i)).length;
export function gauntletPanel({state,story,art,launch,leave}){
 const book=$('book'),page=$('gauntletPage'),open=$('openGauntlet');
 const go=$('nextFight'),exit=$('restFight');
 let mode=null;
 const medals=roster.map(({name})=>{
  const tile=document.createElement('div'),canvas=document.createElement('canvas'),caption=document.createElement('span');
  canvas.width=canvas.height=96;caption.textContent=name;canvas.setAttribute('aria-hidden','true');
  tile.append(canvas,caption);$('fightMedals').append(tile);
  return {tile,canvas};
 });
 function notebook(allowed){
  const s=story(),r=s.gauntletRecord;
  open.hidden=!allowed||!gauntletReady(s);
  if(!open.hidden)open.querySelector('span').textContent=r.camp?roster[r.camp.next].name+'부터 이어서':
    r.best?'최고 '+fightTime(r.best):r.won?'최고 '+r.won+'연승':'네티부터 우로스까지';
 }
 function board(){
  const c=story(),r=c.gauntletRecord,s=state(),run=s.gauntlet;
  const step=run?.index??r.camp?.next??0,now=roster[step].name;
  mode=run?run.done??'pause':'choose';
  const paused=mode==='pause',win=mode==='finish',loss=mode==='loss',next=mode==='next';
  const first=mode==='choose'&&!r.camp;
  const count=next?step+1:win?roster.length:step;
  const time=run?.ms??(paused?run.prior+Math.round(s.clock*1000):r.camp?.ms??0);
  book.dataset.gauntlet=mode;page.hidden=false;book.setAttribute('aria-labelledby','gauntletTitle');
  $('fightLabel').textContent=win?run.newBest?'최고 기록 경신':'여섯 번의 승리':loss?'이번 도전은 여기까지':paused?'연전 잠시 멈춤':next?'다음 대결 전 휴식':'겨우살이의 초대';
  $('gauntletTitle').textContent=first?'여섯 보물 연전':win?'여섯 보물 연전 완주':loss?count+'승 · '+now+'에게 패배':
   next?now+' 격파'+(run.hit?'':' · 무피격'):now+(now==='에르핀'?'과':'와')+'의 대결';
  $('fightTime').textContent=time?fightTime(time):'';
  $('fightTime').hidden=!time;
  for(const [i,{tile,canvas}] of medals.entries()){
   const v=roster[i],clean=!!(r.stars&(1<<i));
   tile.dataset.star=String(clean);
   tile.dataset.state=i<count?'won':i===count&&!loss?'next':loss&&i===step?'lost':'later';
   tile.setAttribute('aria-label',v.name+(i<count?' 승리':'')+(clean?' 무피격 기록':''));
   if(!canvas.dataset.emblem)chapterIllustration(canvas,art(),v.id);
  }
  const pack=paused?{hp:s.hp,bun:s.purse.bun,stones:s.purse.stones}:r.camp;
  const supply='체력 '+(pack?.hp??maxHealth(c)-2)+'  ·  짱돌 '+(pack?.stones??12)+'  ·  '+((pack?.bun??true)?'우유빵 1개':'남은 빵 없음');
  $('fightStats').textContent=win||loss?count+'승  ·  이번 도전에서 얻은 별 '+stars(run.stars)+'개':supply;
  $('fightNote').textContent=first?'강화한 장비로 여섯 상대와 싸워요. 이기면 체력 한 칸, 맞지 않고 이기면 별도 받아요. 빵과 짱돌은 아껴 써요.':
   loss?'쓰러지면 연승은 끝나요. 얻은 별은 남고, 원래 모험의 체력과 아이템은 그대로예요.':
   win?'끝까지 해냈구나, 버터. 다음에 또 찾아와. 네가 어디까지 잘하게 될지 궁금해.':
   paused?'지금 나가면 이 대결의 시작 지점부터 다시 도전할 수 있어요.':
   '다음 상대는 '+roster[count].name+'. 여기까지 저장했어요. 쉬었다 와도 모험수첩에서 이어갈 수 있어요.';
  $('fightRecord').textContent=(r.best?'최고 '+fightTime(r.best):'최고 '+r.won+'연승')+'  ·  무피격 별 '+stars(r.stars)+' / 6';
  go.textContent=first?'연전 시작':paused?'계속하기':next?'다음 대결':loss||win?'처음부터 도전':'연전 이어하기';
  exit.textContent=mode==='choose'?'수첩으로':'모험으로';
  if(!book.open)book.showModal();
  go.focus({preventScroll:true});page.scrollTop=0;
 }
 function hide(){
  mode=null;page.hidden=true;delete book.dataset.gauntlet;
  book.setAttribute('aria-labelledby','location');
 }
 function close(){
  const field=mode!=='choose';hide();
  if(field){book.close();leave();}else open.focus();
 }
 function back(){
  if(mode==='pause'){hide();book.close();}else close();
 }
 open.onclick=board;exit.onclick=close;
 go.onclick=()=>{
  if(mode==='pause'){back();return;}
  hide();book.close();launch();
 };
 const input=activityInput({page,primary:go,back,active:()=>!!mode});
 return {notebook,board,hide,...input,get open(){return !!mode;}};
}
