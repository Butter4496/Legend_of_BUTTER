// Short, isolated starts. The same loader and gates run here as in the
// campaign. Each mechanism still needs the corresponding player action.
module.exports=first=>{
 const tools=['staff','bow','sword','rope','shroud','crown'];
 const at=(n,scene,x,y,face='right')=>({
  v:1,expedition:{bloom:true},intro:3,scene,p:{x,y},face,
  owned:tools.slice(0,n),equipped:tools[n-1],previous:tools[n-2]
 });
 function chamber(id,part,x,y,seals,face){
  const n=tools.indexOf(id)+1,earned=tools.slice(1,n),cleared=earned.slice(0,-1);
  return {
   ...at(n,'relic-'+id+'-'+part,x,y,face),
   dungeons:{cleared,keys:earned,master:cleared,earned,seals:seals.map(key=>id+'-'+key)},
   cleared:['relic-'+id+'-inner-guard-0','relic-'+id+'-inner-guard-1']
  };
 }
 // Start in front of a real prop with one invitation still unanswered.
 // No letter, pin or completion state is earned just by launching the room.
 function visit(scene,x,y,spirit,cleared){
  return {...at(3,scene,x,y,'up'),spirit,water:{spring:true,rubble:true},earth:{met:true},
   dungeons:{cleared:['bow','sword']},cleared,patrolDown:cleared};
 }
 return {
  // The bakery meeting already has two forks laid out. The proposal
  // itself remains playable from the earlier audience in the plaza.
  // Keep the two-person visit if playing straight away. Choosing a
  // helper in the notebook before cutting changes who shares this cake.
  cake407:{...visit('bakery',10,9,null,[]),equipped:'staff',court:{met:true},seen:['hub'],promises:{erpin:{plan:'cake'}}},
  toast407:visit('bakery',8,6,'ifrit',[]),
  lily407:{...visit('palaceGarden',7,9,'naia',[]),seen:['millRace'],court:{inside:true},promises:{naia:{kept:['ripple']}}},
  hush407:{...visit('nave',16,7,'gabia',[]),seen:['basaltRun'],promises:{gabia:{kept:['pebble']}}},
  share407:{...visit('refuge',8,7,'ifrit',[]),hp:1,purse:{bun:true},seen:['bakery'],promises:{ifrit:{kept:['toast','ember']}}},
  ripple407:visit('millRace',6,9,'naia',['mill-drop','bank-bear','white-fork']),
  pebble407:visit('basaltRun',10,3,'gabia',['cave-pebble','cave-skewer','cave-bead']),
  ember407:{...visit('refuge',8,7,'ifrit',[]),seen:['bakery'],promises:{ifrit:{kept:['toast']}}},
  lure407:{...at(2,'falls',5,7,'down'),dungeons:{cleared:['bow']},purse:{stones:24}},
  rails405:chamber('bow','east',6,10,['west','practice','passage']),
  bell405:chamber('rope','practice',8,10,['west']),
  veil405:chamber('shroud','hall',10,9,['west','practice']),
  mirror405:chamber('crown','hall',12,9,['practice'],'up'),
  breeze405:{...at(2,'southwall',18,6,'up'),cleared:['orchard-lookout'],patrolDown:['orchard-lookout']},
  bump405:{...first,p:{x:4,y:8},face:'right',cleared:['orchard-lookout'],patrolDown:['orchard-lookout'],
   purse:{...first.purse,paid:['orchard-lookout'],gold:1,stones:8}},
  ore405:{...at(1,'works',7,7),purse:{stones:10},hp:3},
  loft405:{...at(6,'rootLift',5,7,'up'),equipped:'shroud',previous:'rope',quickPair:['shroud','rope'],
   dungeons:{cleared:tools.slice(1)},hp:6,witch:{ties:['bell','reeds'],ring:true},
   court:{glass:true,east:true,north:true},root:{altar:true,shown:true,cooled:true}}
 };
};
