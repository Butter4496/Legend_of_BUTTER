import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,exitLocked,quickBow,use,tick} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {SECRET_PORTS} from '../worldtree-secret-fields.js';
import {sealResponseAt,ripple} from '../worldtree-secret-art.js';

const owned=Object.keys(SECRET_PORTS);
for(const [id,port] of Object.entries(SECRET_PORTS))test(id+' reacts within sight, only the actual tool discovers a passage',()=>{
 const map=SCENES[port.parent],seal=map.props.find(o=>o.kind==='secretSeal'),door=map.exits.find(d=>d.secret===id);
 const s=game({v:1,scene:map.id,p:{x:port.x,y:port.y+1},face:'up',owned,equipped:id,rig:{docked:true},water:{spring:true,rubble:true},court:{glass:true},archive:{water:true,print:true,clasps:3}});
 const before=progress(s);
 assert.ok(exitLocked(s,door));
 assert.equal(sealResponseAt({...s,owned:owned.filter(k=>k!==id)},map,seal),0);
 assert.equal(sealResponseAt({...s,p:{x:port.x,y:port.y+6}},map,seal),0);
 const wall={...map,tiles:map.tiles.map(row=>[...row])};wall.tiles[port.y+1][port.x]='#';
 assert.equal(sealResponseAt({...s,p:{x:port.x,y:port.y+2}},wall,seal),0);
 for(const quiet of [false,true]){
  const strength=sealResponseAt({...s,lanternOn:false,equipped:'staff'},map,seal,quiet);
  assert.ok(strength>0);
  assert.equal(ripple(0,strength,quiet)===ripple(.5,strength,quiet),quiet);
 }
 assert.deepEqual(progress(s),before);
 const loaded=game(before);
 assert.ok(exitLocked(loaded,door));
 assert.ok(id==='bow'?quickBow(loaded):use(loaded));
 for(let i=0;i<30;i++)tick(loaded,.02);
 const opened=game(progress(loaded));
 assert.ok(opened.secrets.found.has(id));
 assert.equal(sealResponseAt(opened,map,seal),0);
 assert.equal(exitLocked(opened,door),false);
});
test('the gust reaches the grass first, then the hinge, and falls quiet',()=>{
 assert.ok(ripple(.17,1,false,2)>ripple(.17,1,false,1));
 assert.ok(ripple(.17,1,false,1)>ripple(.17,1,false));
 for(let i=0;i<=2;i++)assert.equal(ripple(1.6,1,false,i),0);
});
