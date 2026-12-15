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
