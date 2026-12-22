import {bossAudioCue} from './worldtree-boss-feedback.js?v=weave339';

// A command can run between frames, on its own input frame, or while
// advancing a held action. All three routes keep the same event object.
function mechanism(room,at){
 if(!room||!at||at.kind)return null;
 for(const part of [room.relay,room.device,room.passage]){
  if(part?.target?.x===at.x&&part.target.y===at.y)return part.tool;
 }
 return room.trial?room.id:null;
}
export function fieldCues({combat,boss,device}){
 const heard=new WeakSet();
 return (s,room,enabled)=>{
  const b=s.relicBoss;
  if(b?.hp>0&&b.phase==='wind'&&b.plan&&!heard.has(b.plan)){
   heard.add(b.plan);
   if(enabled)boss('wind');
  }
  let latched;
  for(const e of s.events){
   if(heard.has(e))continue;
   heard.add(e);
   if(!enabled)continue;
   if(e.type==='staffWind'||e.type==='swordWind')combat(e.type==='staffWind'?'swing':'drawSword');
   else if(e.type==='relicSpark'){
    const tool=mechanism(room,e.at);
    if(!tool)combat('chest');
    // A final trial step can light a receiver and its seal together.
    else if(latched!==e.t){latched=e.t;device(tool);}
   }else{
    const cue=bossAudioCue(e);
    if(cue)boss(cue);
   }
  }
 };
}

// Let the same breath precede a book, a charge or a projectile. The
// bright star means the window is already open, so a late first view
// must not play a preparation cue. A rapid pair shares a single cue.
export function dodgeBreath(play){
 let run,room,shown=false,previous=-Infinity;
 return (s,arrival,enabled)=>{
  if(run!==s||room!==s.scene){
   run=s;room=s.scene;previous=-Infinity;shown=false;
  }
  if(!arrival){shown=false;return;}
  if(shown)return;
  shown=true;
  if(s.clock-previous<.48)return;
  previous=s.clock;
  if(enabled&&!arrival.now&&arrival.phase<.58)play('prepareDodge');
 };
}
