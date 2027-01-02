import {duelApostle} from './worldtree-apostles.js?v=cast396';
import {scoreFrame} from './worldtree-score.js?v=audio232';
// Short synthesized cues keep timing independent of downloaded audio.
let ctx,noise,standby,wakeUntil=-1;
// resume() is asynchronous. The gesture's first sound can be scheduled at
// the suspended clock's currentTime, without queuing later audio in a hidden tab.
function canPlay(){
 return ctx&&(ctx.state==='running'||ctx.state==='suspended'&&performance.now()<wakeUntil);
}
// Creating the output device can block the very first hit. Do it during scene
// loading, but leave the score and cues disconnected until the user acts.
export function prepareSound(){
 if(ctx||standby)return;
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return;
 try{
  standby=new Audio();
  if(standby.state==='running')standby.suspend().catch(()=>{});
 }catch{} // Some browsers only construct a context during a gesture.
}
export function unlockSound(){
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return;
 try{
  const prepared=!!standby;
  if(!ctx){
   ctx=standby??new Audio();standby=null;
   noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.15),ctx.sampleRate);
   const data=noise.getChannelData(0);
   let seed=7831;
   for(let i=0;i<data.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;
   }
  }
  if(prepared||ctx.state==='suspended'){
   wakeUntil=performance.now()+120;
   ctx.resume().catch(()=>{wakeUntil=-1;});
  }
 }catch{}
}
function note(source,filter,amp,length,delay=0){
 const t=ctx.currentTime+delay,gain=ctx.createGain();
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(amp,t+.005);
 gain.gain.exponentialRampToValueAtTime(.0001,t+length);
 source.connect(filter||gain);if(filter)filter.connect(gain);gain.connect(ctx.destination);
 source.onended=()=>{source.disconnect();filter?.disconnect();gain.disconnect();};
 source.start(t);source.stop(t+length);
}
function brush(from,to,amp,length,delay=0){
 const source=ctx.createBufferSource(),band=ctx.createBiquadFilter();source.buffer=noise;
 band.type='bandpass';band.Q.value=.8;
 const start=ctx.currentTime+delay;
 band.frequency.setValueAtTime(from,start);band.frequency.exponentialRampToValueAtTime(to,start+length);
 note(source,band,amp,length,delay);
}
function tone(from,to,amp,length,type,delay=0){
 const t=ctx.currentTime+delay,o=ctx.createOscillator();
 o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+length);
 note(o,null,amp,length,delay);
}
// Short attacks leave a quiet recovery beat. Use one cue per committed blow.
export function foeSound(kind){
 if(!canPlay())return;
 if(kind===0){tone(140,65,.14,.11,'triangle');tone(720,395,.065,.075,'sine',.012);}
 else if(kind===1){tone(1160,300,.065,.13,'triangle');tone(1600,850,.032,.085,'sine',.024);}
 else if(kind===2){tone(350,195,.10,.13,'sine');tone(935,855,.048,.18,'sine',.025);brush(1500,430,.12,.065);}
 else if(kind===3){brush(1150,360,.14,.14);tone(127,62,.08,.105,'sine');}
 else if(kind===4){brush(3300,660,.20,.12);tone(185,91,.10,.10,'triangle',.018);}
 else if(kind===5){tone(420,630,.065,.09,'triangle');tone(625,780,.035,.11,'sine',.045);}
 else if(kind==='uros'){brush(920,230,.28,.14);tone(115,42,.18,.14,'triangle');}
 else{
  const notes=[680,305,123,465,175,730],pitch=notes[kind-6];
  if(pitch)tone(pitch,pitch*.53,.067,.085,kind===7||kind===10?'triangle':'sine');
 }
}
// Keep the regular sword and acorn transients. The response is a quiet
// second voice, shaped around the sound of the material.
export function spiritSound(action){
 if(!canPlay())return;
 if(action==='heal'){
  tone(620,988,.056,.14,'sine',.035);tone(988,1319,.047,.21,'sine',.14);
 }else if(action==='burn'){
  brush(3200,620,.075,.15);tone(148,86,.055,.09,'triangle');
 }else if(action==='block'){
  brush(1630,375,.14,.105);tone(305,107,.112,.16,'triangle');tone(852,790,.04,.23,'sine',.022);
 }else if(action==='guard'){
  tone(392,392,.053,.074,'triangle',.026);tone(587,587,.052,.14,'sine',.072);
 }
}
// Material cues for the small shared actions at rest. No sting or
// repeating tune. Keep their transients below a strike or a low-health cue.
export function visitSound(part,n=0){
 if(!canPlay())return;
 switch(part){
  case 'slice':brush(4100,540,.085,.135);tone(530,170,.024,.09,'triangle',.019);break;
  case 'plate':tone(1620,1530,.038,.121,'sine');tone(2840,2710,.013,.088,'sine',.012);break;
  case 'bread':brush(920,375,.085,.085);brush(2300,1250,.022,.06,.03);break;
  case 'bite':brush(4650,1620,.092,.088);brush(2790,970,.047,.082,.063);break;
  case 'tear':brush(640,2160,.061,.14);brush(4100,650,.063,.108,.057);break;
  case 'water':brush(2510,510,.053,.143);tone(296,565,.049,.098,'sine',.031);break;
  case 'drop':tone(546,1140,.05,.09,'sine');tone(1460,1780,.014,.046,'sine',.023);break;
  case 'leaf':brush(2080,4600,.044,.104);brush(3180,1120,.03,.105,.046);break;
  case 'stone':{
   const f=[259,354,492][n]??259;
   brush(2610,660,.115-n*.017,.054);tone(f,f*.6,.064-n*.011,.092,'triangle');
   tone(f*2.8,f*2.57,.018,.067,'sine',.008);break;
  }
  case 'bell':tone(1408,1393,.038,.48,'sine');tone(2189,2170,.019,.19,'sine',.01);break;
  case 'coal':brush(670,190,.108,.145);brush(2400,1300,.051,.046,.038);break;
  case 'crackle':brush(990,2770,.069,.032);brush(2400,420,.057,.049,.042);break;
  case 'pin':tone(1960,1580,.023,.055,'sine');brush(3860,1350,.027,.03);break;
  case 'cloth':brush(1460,670,.059,.143);brush(690,1290,.033,.095,.052);break;
 }
}
export function chainSound(beat){
 if(!canPlay())return;
 // A low wooden tap and a rising fifth. The second note resolves on
 // the last blow. Neither the preview nor a miss plays a success cue.
 const pitch=beat===1?587:880;
 brush(1380,450,.16,.065);
 tone(beat===1?210:250,74,.13,.09,'triangle');
 tone(pitch*1.045,pitch,.078,.18,'sine',.012);
 if(beat===2)tone(1175,1175,.043,.21,'sine',.056);
}
export function acornSound(type,beat,crisp,cross=false){
 if(!canPlay())return;
 const pitch=[587,740,880][beat-1];
 if(type==='acornReady'){
  tone(pitch,pitch*1.002,.043,.121,'sine');
  tone(pitch*2,pitch*2,.014,.064,'sine');return;
 }
 // The counter already supplies the wooden impact. Let the airborne
 // response carry only the lighter, rising half of the pair.
 if(cross&&type==='acornBat'){
  tone(pitch,pitch*1.5,.069,.104,'sine',.024);
  if(crisp)tone(pitch*1.5,pitch*2,.032,.126,'sine',.043);
  return;
 }
 if(type==='acornHit'){
  tone(beat===3?182:217,60,.13,.094,'triangle');
  tone(pitch*1.5,pitch*1.38,.058,.108,'sine');
  if(beat===3)tone(1760,1760,.048,.25,'sine',.045);
  return;
 }
 // A hollow wooden pop at the bat. A shorter upward turn for the catch.
 brush(2500,640,.123,.054);
 tone(455,182,.135,.087,'triangle');
 tone(pitch,pitch*1.02,.086,.132,'sine',.008);
 if(crisp)tone(pitch*2,pitch*2.02,.056,.159,'sine',.012);
 if(type==='acornBank')tone(pitch*1.5,pitch*1.5,.056,.156,'sine',.058);
}
// One dry attack and one tail. The catch and the cut share the same
// material; the folded rush opens from the low cord into the two notes
// of the wind. A boss supplies its own impact underneath the lens.
export function linkSound(kind){
 if(!canPlay())return;
 if(kind==='link'||kind==='ambush')return combatSound(kind);
 if(kind==='prism'||kind==='light'){
  if(kind==='light')tone(183,64,.16,.092,'triangle');
  tone(1046,1039,.063,.16,'sine');tone(1568,1574,.043,.23,'sine',.029);
  tone(2093,2082,.023,.20,'sine',.061);return;
 }
 if(kind==='shade'){
  brush(2900,460,.18,.080);brush(1500,230,.135,.113,.033);
  tone(163,52,.176,.14,'triangle');tone(987,338,.041,.124,'sine',.017);return;
 }
 if(kind==='wind'||kind==='reel'){
  const back=kind==='reel';
  brush(back?1280:3020,back?3250:905,.18,.132);
  tone(204,60,.17,.108,'triangle');
  tone(back?440:932,back?1050:480,.065,.126,'sine',.009);
  if(back)tone(720,548,.038,.09,'triangle',.046);
  return;
 }
 const silk=kind==='silk'||kind==='windKnot';
 brush(silk?2120:2950,320,.216,.088);
 tone(kind==='silk'?155:133,50,.19,.146,'triangle');
 tone(493,246,.063,.081,'triangle',.009);
 if(silk)tone(1046,987,.056,.181,'sine',.024);
 if(kind==='windKnot'){
  brush(825,2530,.1,.149,.011);
  tone(1568,1570,.039,.177,'sine',.068);
 }
}

export function combatSound(kind){
 if(!canPlay())return;
 if(kind==='prepareDodge'){
  // The reverse of the escaping rustle, softer than the step itself.
  brush(810,2610,.068,.126);
  tone(492,656,.026,.089,'sine',.008);
  return;
 }
 if(kind==='dodge'){brush(2150,530,.095,.115);tone(260,440,.025,.068,'sine');return;}
 if(kind==='dodgeSlip'){
  tone(755,1070,.063,.083,'triangle');tone(1270,1440,.04,.115,'sine',.028);return;
 }
 if(kind==='replyHit'||kind==='replyDown'){
  // Answer the rising slip with the same falling fourth as a boss
  // riposte. Give it space in the impact, not a second strike.
  const down=kind==='replyDown';
  brush(2580,440,down?.22:.255,down?.12:.084);
  tone(down?168:188,down?65:56,down?.164:.205,down?.108:.124,'triangle');
  tone(1396,1046,.065,.121,'sine',.008);
  if(down)tone(610,840,.05,.13,'sine',.047);
  return;
 }
 if(kind==='drawSword'){brush(950,1650,.055,.055);tone(165,185,.018,.06,'triangle');return;}
 if(kind==='recover'){tone(720,460,.028,.045,'triangle');brush(2300,1400,.035,.035);return;}
 if(kind==='vault'){brush(1800,3200,.075,.09);tone(280,520,.035,.075,'sine');return;}
 if(kind==='ambush'){
  brush(2600,250,.24,.11);tone(155,56,.19,.15,'triangle');
  tone(1480,920,.07,.17,'sine');tone(930,720,.06,.15,'sine',.045);return;
 }
 if(kind==='link'){
  brush(3400,530,.20,.085);tone(195,58,.22,.10,'triangle');
  tone(730,950,.067,.11,'sine',.014);tone(1100,1460,.043,.11,'sine',.046);return;
 }
 if(kind==='finish'){
  brush(2400,260,.3,.14);tone(160,48,.20,.12,'triangle');
  tone(620,930,.065,.17,'sine',.055);return;
 }
 if(kind==='shield'){tone(1040,520,.09,.16,'triangle');brush(3700,920,.19,.10);return;}
 if(kind==='hurt'){brush(1350,440,.15,.08);tone(235,86,.10,.12,'triangle');return;}
 if(kind==='heal'||kind==='chest'){
  const third=kind==='heal'?660:785;
  tone(523,530,.055,.13,'sine');tone(third,third*1.01,.055,.15,'triangle',.075);tone(1046,1046,.042,.22,'sine',.15);return;
 }
 if(kind==='relic'){
  brush(3400,420,.26,.12);tone(180,49,.17,.21,'triangle');
  tone(988,784,.07,.22,'sine',.045);tone(1397,1175,.05,.28,'sine',.11);return;
 }
 if(kind==='swing'){
  // A light intake opens into the rush, leaving room at the contact frame.
  brush(850,2250,.088,.074);brush(2720,670,.122,.076,.042);return;
 }
 if(kind==='hit'||kind==='defeat'){
  // Dry wooden attack, followed by a short low body. The small upper
  // resonance survives a phone speaker even when the low end is inaudible.
  const final=kind==='defeat';
  brush(3650,980,.185,.046);tone(650,331,.069,.062,'triangle');
  tone(final?183:218,final?54:83,.19,final?.146:.105,'sine',.005);
  brush(860,340,.14,.097,.009);
  if(final){
   brush(2050,650,.084,.118,.04);
   tone(560,886,.052,.137,'sine',.063);
  }
  return;
 }
 if(kind==='grass'){brush(4000,1300,.19,.08);return;}
 if(kind==='foliage'){brush(2600,900,.10,.035);return;}
 if(kind==='coin'){
  brush(4600,2350,.066,.04);tone(1531,1512,.055,.151,'sine');
  tone(2458,2439,.026,.083,'sine',.006);
  tone(1743,1731,.036,.115,'sine',.044);return;
 }
 if(kind==='armor'){tone(1190,690,.105,.12,'triangle');brush(4500,2000,.22,.06);return;}
 if(kind==='thorn'){brush(2600,620,.32,.095);tone(240,105,.13,.065,'triangle');return;}
 brush(3000,400,.32,.095);tone(155,48,.25,.13,'triangle');
 if(kind==='boss')tone(870,320,.12,.15,'sine');
}

// Each switch has its own material. The final, quieter note follows the
// moving hardware. Chest and treasure jingles are reserved for actual loot.
export function deviceSound(tool){
 if(!canPlay())return;
 if(tool==='rope'){
  brush(2100,690,.12,.125);tone(1030,743,.055,.093,'sine');
  for(const [i,p] of [325,256,190].entries())tone(p,p*.48,.068,.08,'triangle',.045+i*.076);
 }else if(tool==='sword'){
  brush(1700,280,.16,.115);tone(220,96,.105,.14,'triangle');tone(421,346,.04,.106,'sine',.082);
 }else if(tool==='bow'){
  tone(357,138,.065,.064,'triangle');tone(698,683,.04,.145,'sine',.053);
 }else if(tool==='shroud'){
  brush(1450,420,.116,.14);tone(555,415,.044,.23,'sine');tone(415,311,.036,.21,'sine',.092);
 }else if(tool==='crown'){
  tone(1046,1046,.048,.29,'sine');tone(1568,1563,.034,.25,'sine',.065);
 }else{
  tone(522,585,.05,.16,'sine');tone(784,779,.045,.22,'sine',.069);
 }
}

// A dry contact, then a low body thump. Guard break and defeat add a short tail
// rather than repeating the same metallic cue for every kind of boss contact.
export function bossSound(kind){
 if(!canPlay())return;
 if(kind==='wind'){
  brush(720,2150,.10,.14);tone(175,257,.069,.24,'triangle');
  tone(349,466,.044,.22,'sine',.077);return;
 }
 if(kind==='reply'){
  brush(2540,520,.105,.083);tone(207,67,.135,.12,'triangle');
  tone(1396,1046,.045,.106,'sine',.008);return;
 }
 if(kind==='chip'){
  brush(2350,730,.09,.06);tone(235,92,.085,.085,'triangle');
  tone(1100,860,.048,.09,'sine',.008);return;
 }
 if(kind==='open'){
  brush(2800,700,.18,.075);tone(310,155,.11,.12,'triangle');
  tone(785,1046,.055,.18,'sine',.035);return;
 }
 const strong=kind==='segment'||kind==='down';
 brush(3200,480,strong?.30:.24,strong?.13:.085);
 tone(strong?118:145,kind==='down'?36:52,strong?.24:.19,strong?.22:.15,'triangle',.008);
 tone(710,310,.065,.075,'sine');
 if(strong){brush(850,210,.13,.17,.035);tone(95,48,.09,.22,'sine',.035);}
 if(kind==='down'){tone(523,784,.045,.21,'sine',.12);tone(1046,1046,.035,.23,'sine',.19);}
}

// A soft heel then a short sole sound. Adjacent steps vary in weight
// and texture without using the simulation's random number stream.
let lastStep=-1;
export function stepSound({material,side,at}){
 if(!canPlay()||ctx.currentTime-lastStep<.105)return;
 lastStep=ctx.currentTime;
 const weight=side===1?1:.81,k=1+side*.046+((at.x*3+at.y*7)%5-2)*.026;
 if(material==='board'||material==='iron'){
  const pitch=material==='board'?230:367;
  tone(pitch*k,pitch*.68*k,.036*weight,.071,'triangle');
  brush(1420*k,470,.045*weight,.048);
  if(material==='iron')tone(952*k,879*k,.008*weight,.067,'sine',.012);
 }else if(material==='stone'){
  brush(2060*k,640,.055*weight,.042);
  tone(340*k,165,.026*weight,.044,'triangle');
 }else{
  const soft=material==='grass';
  tone(soft?147:172,90,.021*weight,.059,'sine');
  brush(soft?2750*k:1410*k,soft?840:410,.047*weight,.066);
  brush(soft?1640*k:910*k,soft?3050:670,.029*weight,.059,.021);
 }
}

// The corner lifts before the wide sheet settles. Short key repeats
// can move through tabs faster than a page can sound.
let lastLeaf=-1;
export function paperSound(cover=false){
 if(!canPlay()||ctx.currentTime-lastLeaf<.09)return;
 lastLeaf=ctx.currentTime;
 if(cover){
  tone(252,154,.032,.058,'triangle');
  brush(1450,420,.086,.092,.01);
 }
 brush(1620,3220,.044,.052,cover?.025:0);
 brush(2560,780,.068,.111,cover?.052:.029);
 brush(1010,640,.055,.05,cover?.091:.075);
}

// A quiet buckle click belongs to changing hands. It must neither take
// the tool's audio cooldown nor mask a cast in the very same frame.
export function swapSound(){
 if(!canPlay())return;
 brush(1650,490,.052,.063);
 tone(440,275,.037,.037,'triangle',.012);
 tone(790,570,.014,.035,'sine',.025);
}

let lastTool=-1;
export function toolSound(kind,connected){
 if(!canPlay()||ctx.currentTime-lastTool<.12)return;
 lastTool=ctx.currentTime;
 const gain=connected?1:.58;
 if(kind===1){tone(510,170,.09*gain,.065,'triangle');}
 if(kind===2){brush(1500,3100,.11*gain,.10);if(connected)tone(810,560,.07,.11,'triangle',.09);}
 if(kind===3){brush(1300,310,.16*gain,.10);tone(124,59,.11*gain,.10,'triangle');}
 if(kind===4){brush(920,2200,.10*gain,.11);tone(830,1120,.045*gain,.11,'sine',.05);}
 if(kind===5){brush(650,2100,.20*gain,.14);}
 if(kind===6){tone(784,779,.075*gain,.35,'sine');tone(1568,1550,.032*gain,.27,'sine',.028);}
}

export function slingSound(surface){
 if(!canPlay())return;
 if(surface==='ready'){
  tone(810,1040,.028,.065,'sine');
 }else if(surface==='skip'){
  // A loose pebble skips twice after the real surface contact. Only
  // a patrol that turned to investigate earns this softer, delayed tail.
  brush(2410,1040,.086,.042,.067);tone(852,450,.049,.052,'triangle',.069);
  brush(1970,1260,.057,.031,.154);tone(965,550,.028,.04,'triangle',.155);
 }else if(surface==='rebound'){
  brush(1320,360,.11,.075);tone(242,96,.1,.12,'triangle');tone(920,1140,.055,.08,'sine',.02);
 }else if(surface==='release'){
  brush(2300,950,.08,.042);tone(560,165,.080,.07,'triangle');tone(1030,450,.029,.05,'sine',.009);
 }else if(surface==='metal'){
  brush(4200,1800,.09,.035);tone(1150,890,.064,.12,'triangle');tone(1675,1460,.030,.16,'sine',.012);
 }else if(surface==='cloth'){
  brush(1350,290,.12,.075);tone(228,100,.045,.083,'triangle');
 }else if(surface==='water'){
  brush(2200,650,.13,.085);tone(380,710,.050,.052,'sine');tone(680,970,.027,.055,'sine',.055);
 }else if(surface==='wood'){
  brush(1500,550,.13,.050);tone(305,127,.095,.085,'triangle');
 }else if(surface==='stone'){
  brush(2400,850,.11,.052);tone(519,270,.062,.063,'triangle');tone(760,520,.027,.051,'sine',.028);
 }else if(surface==='foe'){
  brush(1950,620,.15,.065);tone(235,82,.13,.112,'triangle');tone(720,420,.037,.075,'sine',.014);
 }else if(surface==='fork'){
  brush(2050,1200,.10,.045);tone(950,560,.048,.11,'triangle');
 }else if(surface==='skewer'){
  brush(920,2500,.14,.11);tone(195,96,.065,.075,'triangle',.08);
 }else if(surface==='earth')brush(980,360,.055,.052);
}

export function ropeSound(action,contact=.065){
 if(!canPlay())return;
 if(action==='tension'){tone(750,520,.065,.12,'triangle');return;}
 if(action==='land'){
  brush(920,245,.075,.071);tone(226,101,.088,.089,'triangle');return;
 }
 if(action==='knot'){brush(1700,540,.12,.09);tone(240,165,.12,.12,'triangle');tone(680,790,.055,.19,'sine',.05);}
 else if(action==='chime'){tone(1100,1085,.09,.39,'sine');tone(1650,1635,.025,.44,'sine');}
 else{brush(1600,660,.13,.115);if(action==='catch')tone(750,520,.065,.12,'triangle',contact);}
}

export function clothSound(action,index=0){
 if(!canPlay())return;
 if(action==='stitch'||action==='hem'){
  const pitch=[440,523,659][index]||784;brush(1900,700,.075,.09);
  tone(pitch,pitch*.99,.058,.21,'sine');if(action==='hem')tone(880,880,.045,.32,'sine',.085);
 }else if(action==='turnLine'){brush(1150,620,.07,.13);tone(242,310,.038,.11,'triangle');}
 else if(action==='clothStop'){tone(210,113,.063,.10,'triangle');brush(750,330,.08,.095);}
 else if(action==='watchWarn'){tone(355,460,.045,.13,'sine');}
 else if(action==='spotted'){tone(370,246,.07,.22,'triangle');brush(970,270,.15,.2);}
 else if(action==='unbar'){brush(950,360,.16,.14);tone(250,117,.1,.14,'triangle',.035);}
 else if(action==='snag'){tone(170,115,.075,.09,'triangle');}
 else{brush(2300,880,.095,.16);if(action==='threadTake')tone(540,490,.032,.085,'sine',.035);}
}
export function glassSound(action){
 if(!canPlay())return;
 if(action==='glassRoll'){brush(760,335,.04,.29);tone(229,197,.055,.29,'triangle');return;}
 if(action==='glassSeat'){tone(283,242,.045,.08,'triangle');tone(636,620,.030,.09,'sine',.035);return;}
 if(action==='splitGlass'){tone(698,694,.034,.14,'sine');tone(880,888,.032,.17,'sine',.04);return;}
 if(action==='leafGlow'){tone(784,790,.046,.28,'sine');tone(988,987,.030,.22,'sine',.08);return;}
 if(action==='sunReady'){tone(740,765,.033,.15,'sine');return;}
 if(action==='litWindow'){for(const [i,p] of [523,659,784,1046].entries())tone(p,p*.995,.044,.28,'sine',i*.065);return;}
 if(action==='quietCrown'){tone(440,438,.044,.36,'sine');tone(660,660,.032,.4,'sine',.09);return;}
 if(action==='returnLight'){tone(900,1175,.068,.12,'triangle');tone(1568,1580,.036,.19,'sine',.06);return;}
 tone(660,680,.034,.11,'sine');
}

// One short cue at the actual release. No timers, background loops or
// simulated impact in advance of a projectile that might miss.
export function duelRelease(id,attack){
 if(!canPlay())return;
 const a=duelApostle(id);
 if(a?.role==='tank'){
  brush(1350,380,.088,.074);
  tone(430,96,.097,.12,'triangle');tone(830,420,.038,.085,'sine',.026);
 }else if(a?.attackType==='physical'){
  brush(3450,625,.12,.147);tone(365,128,.057,.145,'triangle');
 }else if(a?.race==='elemental'){
  brush(680,1800,.12,.112);brush(1510,265,.116,.16,.067);
  tone(258,98,.066,.14,'triangle');
 }else if(a?.race==='witch'){
  const f=attack==='pendulum'?392:523;
  brush(1630,410,.053,.13);tone(f,f*.988,.064,.24,'sine');
  tone(f*2.13,f*2.1,.032,.16,'sine',.008);
 }else if(a?.race==='sprite'){
  const gold=attack==='gold',f=gold?740:554;
  tone(f*.8,f,.051,.123,'sine');tone(f*1.5,f*(gold?1.52:1.2),.043,.17,'sine',.032);
 }else combatSound('vault');
}
export function rootSound(kind){
 if(!canPlay())return;
 if(kind==='urosRoot'){brush(410,240,.10,.4);tone(82,115,.08,.37,'triangle');}
 else if(kind==='urosSign'){tone(405,480,.05,.12,'sine');tone(510,420,.042,.19,'sine',.13);}
 else if(kind==='coolArch'){brush(1600,720,.095,.28);tone(405,392,.04,.29,'sine',.12);}
 else if(kind==='urosDown'){
  brush(650,190,.16,.52);
  for(const [i,p] of [294,440,587,740].entries())tone(p,p*.995,.048,.49,'sine',i*.13);
 }
}

export function attuneSound(id){
 if(!canPlay())return;
 const pitches={staff:482,bow:584,sword:329,rope:392,shroud:523,crown:659};
 const pitch=pitches[id];if(!pitch)return;
 if(id==='rope'||id==='shroud')brush(id==='rope'?1300:2200,720,.071,.14);
 tone(pitch,pitch*.986,.046,.22,id==='sword'?'triangle':'sine');
 tone(pitch*1.49,pitch*1.5,.041,.31,'sine',.19);
 if(id!=='staff')tone(pitch*2,pitch*2.005,.038,.39,'sine',.52);
 if(id==='crown')tone(pitches.staff*2,pitches.staff*2,.033,.43,'sine',1.21);
}

export function mineSound(event){
 if(!canPlay())return;
 if(event==='boards'){
  brush(2100,330,.11,.09);tone(205,68,.11,.105,'triangle');
  tone(410,155,.045,.06,'triangle',.055);tone(258,137,.032,.08,'triangle',.13);return;
 }
 if(event==='contact'||event==='bridgeJoin'){
  tone(392,385,.055,.14,'sine');tone(590,584,.04,.21,'sine',.10);
  if(event==='bridgeJoin'){brush(905,390,.067,.23);tone(204,97,.07,.12,'triangle',.36);tone(784,780,.033,.25,'sine',.46);}
  return;
 }
 if(event==='rail'){tone(250,180,.025,.038,'triangle');tone(480,330,.022,.035,'sine',.07);return;}
 if(event==='switch'){tone(435,195,.065,.053,'triangle');tone(680,470,.04,.07,'sine',.05);return;}
 if(event==='roll'){brush(1350,450,.064,.13);tone(220,130,.06,.13,'triangle');return;}
 if(event==='dock'){
  tone(195,113,.06,.12,'triangle');
  tone(160,66,.078,.11,'triangle',.50);tone(470,303,.043,.19,'sine',.52);
  tone(245,122,.046,.11,'triangle',.90);return;
 }
 if(event==='oreFall'){
  for(const [i,p] of [170,285,205,315].entries())tone(p,p*.6,.053,.09,'triangle',i*.073);
  brush(1700,340,.09,.14);return;
 }
 if(event==='oreSpill'){tone(135,64,.08,.12,'triangle');brush(2700,420,.08,.14);return;}
 if(event==='weigh'){
  tone(185,82,.075,.13,'triangle');tone(659,655,.045,.24,'sine',.17);tone(880,876,.04,.32,'sine',.28);return;
 }
 tone(230,91,.075,.095,'triangle');tone(770,590,.042,.13,'sine',.04);
}

export function keepsakeSound(kind){
 if(!canPlay())return;
 if(kind==='bow'){
  tone(572,642,.030,.32,'sine');
  tone(740,174,.07,.11,'triangle',.47);tone(313,197,.035,.09,'sine',.83);
 }else if(kind==='cups'){
  tone(946,929,.032,.25,'sine');tone(1180,1157,.026,.29,'sine',.16);
 }else if(kind==='needles'){
  for(const delay of [0,.09,.16])tone(395,280,.032,.041,'triangle',delay);
 }
}

export function stoneSound(action){
 if(!canPlay())return;
 if(action==='push'||action==='seat'){
  brush(980,410,.10,.14);tone(138,84,.065,.17,'triangle');
  if(action==='seat'){tone(512,288,.065,.12,'triangle',.18);brush(1580,690,.065,.27,.23);}
 }
 else{tone(150,70,.085,.12,'triangle');brush(1450,570,.08,.11);tone(480,405,.038,.18,'sine',.065);}
}

export function patrolSound(phase){
 if(!canPlay())return;
 if(phase==='seek'){tone(325,420,.055,.10,'sine');tone(385,460,.043,.09,'sine',.13);}
 else if(phase==='lock'){tone(760,760,.045,.074,'triangle');tone(905,905,.035,.10,'sine',.085);}
 else if(phase==='pulse'){tone(365,145,.062,.09,'triangle');brush(1200,470,.065,.07);}
 else if(phase==='earth'){brush(1150,280,.055,.09);tone(160,95,.036,.08,'triangle');}
 else if(phase==='brace'){tone(205,178,.05,.09,'triangle');brush(860,560,.04,.06);}
 else if(phase==='block'){tone(665,390,.07,.12,'triangle');tone(935,620,.04,.07,'sine',.018);}
}

export function phialSound(arrival=false){
 if(!canPlay())return;
 tone(1110,1065,.040,.12,'sine');tone(1480,1420,.030,.14,'sine',.065);
 if(arrival){tone(1760,1690,.035,.19,'sine',.18);brush(1050,450,.16,.06);}
}

export function passSound(kind){
 if(!canPlay())return;
 if(kind==='cragRoll'){brush(650,140,.62,.09);tone(120,82,.22,.10,'triangle');return;}
 if(kind==='axeWall'||kind==='splitScree'||kind==='cragCrash'){brush(1100,260,.21,.16);tone(155,74,.10,.14,'triangle');return;}
 if(kind==='readyAxe'){brush(960,480,.10,.08);tone(220,150,.06,.14,'triangle',.07);return;}
 const notes={raiseBead:[430,590],looseBead:[690,820],bindBead:[640,730],stealBead:[780,1030],cutBead:[650,360]};
 const p=notes[kind];if(p){tone(p[0],p[1],.045,.14,'sine');tone(p[1],p[1]*.99,.022,.13,'triangle',.075);}
}

export function thornSound(kind){
 if(!canPlay())return;
 if(kind==='forkRaise'){tone(140,245,.077,.30,'triangle');tone(515,635,.031,.28,'sine',.06);}
 else if(kind==='forkHurl'){brush(820,2450,.16,.16);tone(407,176,.046,.18,'triangle');}
 else if(kind==='forkLands'){brush(1250,260,.19,.17);tone(125,58,.13,.13,'triangle');tone(741,695,.044,.21,'sine',.025);}
 else{brush(770,1770,.11,.12);tone(340,530,.035,.11,'sine');}
}

export function musicFrame(key,duck=false){scoreFrame(ctx,key,duck);}
export function binderySound(kind){
 if(!canPlay())return;
 if(kind==='bookTap'){brush(1400,290,.075,.055);tone(184,102,.055,.09,'triangle');return;}
 if(kind==='pressTap'){tone(864,743,.06,.13,'sine');tone(1320,1180,.024,.085,'sine');return;}
 if(kind==='shelfBell'||kind==='shelfMoor'){
  tone(kind==='shelfBell'?675:312,kind==='shelfBell'?650:240,.10,.23,'sine');tone(960,895,.043,.29,'sine',.02);return;
 }
 if(kind==='pressFall'){brush(690,145,.105,.08);tone(146,60,.15,.17,'triangle');return;}
 if(kind==='bookShut'||kind==='cutBinding'){
  brush(1800,420,.085,.08);for(const [i,n] of (kind==='bookShut'?[311,392,466,622]:[349,466]).entries())tone(n,n,.066,.30,'sine',i*.085);return;
 }
 if(kind==='pageFan'||kind==='unspool'||kind==='shelfUnroll'){brush(1350,410,.067,.15);tone(290,220,.058,.19,'triangle');return;}
 if(kind==='bookSnag'||kind==='runoff'){tone(498,392,.07,.14,'triangle');tone(590,570,.055,.18,'sine',.065);}
}
