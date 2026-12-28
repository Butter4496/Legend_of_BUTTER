import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,tick,pressDirection,pressAttack,previousTreasure,interact,use} from '../worldtree-journey.js';
import {pairWith} from '../worldtree-quick-pair.js';

const base={v:1,scene:'rootLift',intro:3,p:{x:4,y:13},face:'up',owned:['staff','bow','sword','rope','shroud','crown'],
 witch:{ties:['bell','reeds']},court:{glass:true,east:true,north:true},root:{altar:true,shown:true,cooled:true}};
const run=(s,n,dir=null,held=false)=>{
 for(;n>1e-8;n-=.025)tick(s,Math.min(.025,n),dir,held,held);
};
const step=(s,d,t)=>{pressDirection(s,d,1);run(s,t,d);run(s,.1);};
const approach=equipped=>{
 const s=loadCampaign({...base,equipped});
 if(equipped==='shroud')assert.ok(pairWith(s,'rope'));
 step(s,'up',.5);step(s,'right',.05);step(s,'up',.35);run(s,.14);
 assert.deepEqual(s.p,{x:5,y:6});
 assert.equal(s.foes.find(e=>e.id==='loft-shield').phase,'wind');return s;
};
for(const linked of [true,false])test('root ledge from the entrance, '+(linked?'lined swap turns the shield':'plain rope catches only the scout'),()=>{
 const s=approach(linked?'shroud':'rope'),hp=s.hp;
 if(linked){assert.ok(use(s));run(s,.13);assert.ok(previousTreasure(s));run(s,.21);}
 else run(s,.34);
 assert.ok(use(s));assert.equal(s.hook.lines.length,linked?2:1);
 assert.equal(s.hook.shade,linked?'loft-shield':undefined);
 run(s,.225);pressAttack(s,true);run(s,.5,null,true);
 assert.equal(s.hp,hp-(linked?0:1));
 assert.equal(s.cleared.has('loft-shield'),linked);
 run(s,1.9,null,true);
 for(const id of ['loft-shield','loft-scout'])assert.ok(s.cleared.has(id));
 assert.equal(s.purse.gold,4);
 step(s,'up',.35);step(s,'left',.05);interact(s);
 assert.equal(s.purse.gold,7);
 const save=progress(s),again=loadCampaign(save);interact(again);
 assert.equal(again.purse.gold,7);assert.deepEqual(progress(again),save);
 assert.ok(!s.witch.ties.has('rootspan'));
});
test('walking the west bank to the winch never wakes either of the optional patrols',()=>{
 const s=loadCampaign({...base,equipped:'rope'}),hp=s.hp;
 step(s,'up',.5);step(s,'right',.05);step(s,'up',.05);
 run(s,5);step(s,'right',.65);run(s,6);
 assert.deepEqual(s.p,{x:10,y:8});assert.equal(s.hp,hp);
 assert.ok(s.foes.filter(e=>e.id.startsWith('loft-')).every(e=>e.phase==='rest'&&!e.awareness));
});
