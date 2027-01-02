// Compare unmodified V404 or V405 campaign replays against the current loader.
// --same-layout also checks ALL rooms of V406 and rejects any save change.
// The first argument is a trusted source tree for the corresponding build. Each JSON
// argument after it is an ordered G367_PROGRESS file, never a player slot.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {blocked,loadCampaign,progress} from '../worldtree-journey.js';
import {DIRECTIONS,shift} from '../worldtree-world.js';
import {changedFootprint} from './worldtree-offline/landings.js';

const sameLayout=process.argv[2]==='--same-layout';
const [tree,...files]=process.argv.slice(sameLayout?3:2);
assert.ok(tree&&files.length,'provide the source directory and at least one G367_PROGRESS file');
const fromTree=file=>import(pathToFileURL(resolve(tree,file)));
const legacy=await fromTree('worldtree-journey.js');
const {SCENES}=await fromTree('worldtree-journey-world.js');
const samePlace=(a,b)=>a.scene===b.scene&&a.p.x===b.p.x&&a.p.y===b.p.y;
const changedRoom=/^relic-(crown|rope|shroud)-(hall|west|practice)$/;
const tripKeys=['owned','upgrades','hp','purse','cleared','dungeons','secrets','root','quickPair'];
const exits=(state,solid)=>Object.values(DIRECTIONS).map(d=>!solid(state,shift(state.p,...d)));
function check(raw,label,footing){
 const state=loadCampaign(raw),next=progress(state);
 if(sameLayout)assert.deepEqual(next,raw,label+' changed save');
 assert.ok(!blocked(state,state.p),label+' blocked after load');
 // An artificial point at a decorative isolated cell need not have a
 // neighbour. Compare all four exits with its former simulation. A real
 // checkpoint must always be walkable in at least one direction.
 if(footing)assert.deepEqual(exits(state,blocked),footing,label+' changed access');
 else assert.ok(exits(state,blocked).some(Boolean),label+' no adjacent step');
 assert.deepEqual(progress(loadCampaign(next)),next,label+' changed on the second load');
 if(samePlace(raw,next))return 0;
 assert.ok(changedFootprint(raw,next),label+' unrecognized former floor at '+raw.scene+' '+raw.p.x+','+raw.p.y);
 return 1;
}
for(const file of files){
 const saves=JSON.parse(readFileSync(file,'utf8'));
 assert.ok(saves.length&&saves.at(-1)[1].root.home,'supply a finished campaign');
 let moved=0,tiles=0,relocated=0,isolated=0;
 for(const [label,raw] of saves){
  moved+=check(raw,label);
  const next=progress(loadCampaign(raw));
  for(const name of tripKeys)assert.deepEqual(next[name],raw[name],label+' lost '+name);
  if(!sameLayout&&!changedRoom.test(raw.scene)&&!['hub','rootLift','works','freightCut','foot'].includes(raw.scene))continue;
  // Only try cells where the old loader itself would keep the traveller.
  // A gate can change while the tile's visual appearance stays the same.
  const area=SCENES[raw.scene];
  for(const [y,row] of area.tiles.entries())for(let x=0;x<row.length;x++){
   if(row[x]!=='.'||area.exits.some(e=>e.x===x&&e.y===y))continue;
   const candidate={...raw,p:{x,y}},prior=legacy.loadCampaign(candidate),old=legacy.progress(prior);
   if(!samePlace(old,candidate))continue;
   tiles++;
   const footing=sameLayout?exits(prior,legacy.blocked):null;
   if(footing&&!footing.some(Boolean))isolated++;
   relocated+=check(old,label+' '+x+','+y,footing);
  }
 }
 if(sameLayout)assert.ok(tiles>0&&moved===0&&relocated===0,'current layout should preserve every tile');
 else assert.ok(tiles>0&&relocated>0,'expected a journey through the former layouts');
 console.log(file,{records:saves.length,moved,tiles,relocated,isolated});
}
