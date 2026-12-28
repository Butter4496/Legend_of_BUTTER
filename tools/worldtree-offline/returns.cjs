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
 return {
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
