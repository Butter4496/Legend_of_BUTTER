'use strict'
const {paper}=require('./ink.cjs')
const {STAFF_ROW}=require('../../worldtree-resident-hands.js')
const residents=['gabia','naia','ifrit','belita','posher','maison','sari','veroo','mistletoe','eshur']
const repertory={
 npcs:[residents,3,118,.963],
 erpin:[['erpin'],9,146,1.16],
 relic:[['neti','shady'],3,134,1],
 ifrit:[['ifrit'],4,134,1],
 ...Object.fromEntries(['neti','shady','belita','erpin','posher','ifrit'].map(n=>['walk-'+n,[[n],4,134,1]])),
 uros:[['uros'],6,134,.99]
}
// Decode only the event, the view and the beat. Each illustrator decides
// what motion, stance, face, camera angle and timing belong to that event.
function beat(sheet,col,row){
 const [cast,count,foot,scale]=repertory[sheet]
 const bank=col>=4,dir=col%4,town=sheet==='npcs',queen=sheet==='erpin'
 const staff=town&&row>=STAFF_ROW,id=staff?'mistletoe':cast[Math.floor(row/count)]
 const frame=staff?row-STAFF_ROW+(bank?2:0):row%count
 const walk=sheet.startsWith('walk-'),duel=sheet==='uros'||sheet==='ifrit'
 const speak=staff?[0,0,1,.51][frame]:town?bank?[0,.3,.74][frame]:+(frame===2):queen?+([4,6].includes(frame)):0
 const blink=queen?[1,5,7].includes(frame):(town?staff||!bank:sheet==='relic')&&frame===1
 return {sheet,foot,scale,id,frame,side:dir===1||dir===2,reversed:dir===2,back:dir===3,
  walk,step:walk?[-1,0,1,0][frame]:0,pushing:sheet==='walk-posher'&&bank,
  staff,speak,blink,breath:town&&bank&&!staff&&frame===0,
  crown:!queen||[0,1,4,8].includes(frame),offer:queen&&(frame===3||frame===7),
  prepare:duel&&frame===1,hurt:duel&&frame===3,
  cast:queen?frame===8:duel||sheet==='relic'?frame===2:false}
}
function actor(sheet,col,row){
 const s=beat(sheet,col,row)
 const p=paper()
 const draw=require('./ink/'+s.id+'.cjs')
 if(s.reversed)p.on(0,0,()=>draw(p,s),0,true)
 else draw(p,s)
 return {...s,paths:p.art()}
}
module.exports={actor,repertory,beat}
