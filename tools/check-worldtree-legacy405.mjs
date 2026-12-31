// Compare unmodified V404 or V405 campaign replays against the current loader.
// The first argument is a trusted source tree for the corresponding build. Each JSON
// argument after it is an ordered G367_PROGRESS file, never a player slot.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {blocked,loadCampaign,progress} from '../worldtree-journey.js';
import {DIRECTIONS,shift} from '../worldtree-world.js';
import {changedFootprint} from './worldtree-offline/landings.js';

const [tree,...files]=process.argv.slice(2);
assert.ok(tree&&files.length,'provide a V404 or V405 source directory and at least one G367_PROGRESS file');
const fromTree=file=>import(pathToFileURL(resolve(tree,file)));
const legacy=await fromTree('worldtree-journey.js');
const {SCENES}=await fromTree('worldtree-journey-world.js');
const samePlace=(a,b)=>a.scene===b.scene&&a.p.x===b.p.x&&a.p.y===b.p.y;
const changedRoom=/^relic-(crown|rope|shroud)-(hall|west|practice)$/;
const tripKeys=['owned','upgrades','hp','purse','cleared','dungeons','secrets','root','quickPair'];
function check(raw,label){
 const state=loadCampaign(raw),next=progress(state);
 assert.ok(!blocked(state,state.p),label+' blocked after load');
 assert.ok(Object.values(DIRECTIONS).some(d=>!blocked(state,shift(state.p,...d))),label+' no adjacent step');
 assert.deepEqual(progress(loadCampaign(next)),next,label+' changed on the second load');
 if(samePlace(raw,next))return 0;
 assert.ok(changedFootprint(raw,next),label+' unrecognized former floor at '+raw.scene+' '+raw.p.x+','+raw.p.y);
 return 1;
}
for(const file of files){
 const saves=JSON.parse(readFileSync(file,'utf8'));
 assert.ok(saves.length&&saves.at(-1)[1].root.home,'supply a finished V404 or V405 campaign');
 let moved=0,tiles=0,relocated=0;
 for(const [label,raw] of saves){
  moved+=check(raw,label);
  const next=progress(loadCampaign(raw));
  for(const name of tripKeys)assert.deepEqual(next[name],raw[name],label+' lost '+name);
  if(!changedRoom.test(raw.scene)&&!['hub','rootLift','works','freightCut','foot'].includes(raw.scene))continue;
  // Only try cells where the old loader itself would keep the traveller.
  // A gate can change while the tile's visual appearance stays the same.
  const area=SCENES[raw.scene];
  for(const [y,row] of area.tiles.entries())for(let x=0;x<row.length;x++){
   if(row[x]!=='.'||area.exits.some(e=>e.x===x&&e.y===y))continue;
   const candidate={...raw,p:{x,y}},old=legacy.progress(legacy.loadCampaign(candidate));
   if(!samePlace(old,candidate))continue;
   tiles++;
   relocated+=check(old,label+' '+x+','+y);
  }
 }
 assert.ok(tiles>0&&relocated>0,'expected a journey through the former layouts');
 console.log(file,{records:saves.length,moved,tiles,relocated});
}
