// Link feedback is a read-only projection of the contacts the simulation
// committed. Never infer a hit from the buttons, equipment or aiming line.
export function returnedHit(events,ray){
 return events.find(hit=>hit.t===ray.t&&(ray.boss?
  hit.type==='urosHit'||hit.type==='relicHit':
  hit.combo==='light'&&(hit.type==='foeHit'||hit.type==='foeDown')));
}

// A sweep can hit the unmarked body first. Choose one sound for the
// entire contact irrespective of enemy order. A lined rush has both tags
// on its marked victim even when the rest of the row has already fallen.
export function linkCue(events,contact){
 let cue=contact.ambush?'ambush':'link';
 for(const hit of events){
  if(hit.t!==contact.t||!hit.combo)continue;
  if(hit.combo==='silk')return hit.linked?'windKnot':'silk';
  if(hit.combo==='shade')return 'shade';
  cue=hit.combo;
 }
 return cue;
}
