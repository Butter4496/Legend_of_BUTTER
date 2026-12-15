import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {loadCampaign,progress,walk,tick,interact,blocked,use,attack,exitLocked,nextIntro} from '../worldtree-journey.js';

function wait(s,frames=12){for(let i=0;i<frames;i++)tick(s,1/60);}
function steps(s,face,n=1){
 for(let i=0;i<n;i++){assert.ok(walk(s,face),s.scene+' '+face+' '+JSON.stringify(s.p));wait(s);}
}
const resume=s=>loadCampaign(progress(s));

test('a fresh campaign sees the thicket, borrows the light and can try it without opening the path',()=>{
 let s=loadCampaign();
 nextIntro(s,true);steps(s,'right',2);assert.equal(walk(s,'right'),false);
 steps(s,'left',5);steps(s,'up');interact(s);
 assert.deepEqual(s.owned,['staff']);
 steps(s,'down');steps(s,'right');use(s);
 assert.ok(s.events.some(e=>e.type==='flowerTest'));
 steps(s,'right',4);s=resume(s);
 assert.equal(s.expedition.bloom,false);
 for(let y=0;y<17;y++)assert.ok(blocked(s,{x:17,y}),'thicket row '+y);
 const door=SCENES.witch.exits.find(d=>d.to==='hub');
 assert.ok(exitLocked(s,door));assert.equal(walk(s,'right'),false);
 for(const key of [use,attack]){
  let t=resume(s);assert.ok(key(t));wait(t,44);
  assert.ok(t.expedition.bloom);assert.ok(!exitLocked(t,door));
  assert.ok(t.events.some(e=>e.type==='fireflower'));t=resume(t);
  steps(t,'right',7);assert.equal(t.scene,'hub');
  assert.ok(resume(t).expedition.bloom);
 }
});
test('v1 travellers can turn around on the old road and do not lose a treasure on reload',()=>{
 const old={v:1,scene:'witch',p:{x:20,y:9},owned:['staff'],intro:99,seen:['witch','hub']};
 const road=loadCampaign(old);
 assert.deepEqual(road.p,old.p);assert.deepEqual(road.owned,old.owned);assert.ok(road.expedition.bloom);
 assert.deepEqual(progress(resume(road)),progress(road));
 const early=loadCampaign({...old,p:{x:11,y:8},seen:['witch']});
 assert.equal(early.expedition.bloom,false);
});
