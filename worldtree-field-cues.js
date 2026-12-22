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
// Only the body under the gold reply mark resolves the sound of the
// preceding slip. A miss, a second body and a later hit keep their own cues.
export function blowCue(s,e){
 const mark=s.dodge?.answer,down=e.type==='foeDown';
 if((e.cause==='staff'||e.cause==='sword')&&mark&&mark.t===e.t&&
    mark.from.x===e.at.x&&mark.from.y===e.at.y)return down?'replyDown':'replyHit';
 return down?e.cause==='finisher'?'finish':'defeat':'hit';
}
export function fieldCues({combat,boss,device,rope}){
 const heard=new WeakSet();
 return (s,room,enabled)=>{
  // A pull may be released or interrupted before the line reaches
  // its target. Wait for the first frame of tension, even on a retry.
  const pull=s.hook??s.lootRope;
  if(pull&&!pull.cancelled&&s.clock+1e-8>=pull.start+pull.castTime&&!heard.has(pull)){
   heard.add(pull);
   if(enabled)rope?.('tension');
  }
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
