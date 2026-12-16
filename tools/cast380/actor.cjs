'use strict'
const {pen}=require('../cast378/brush.cjs')
const {residents,scaleFor}=require('../cast378/actor.cjs')
const team={maison:'sisters',sari:'sisters',veroo:'sisters'}
// First four columns preserve the three canonical poses and directions.
// The second four add a breath and two passes between rest and gesture.
// Only the compiler interpolates pen positions. The game plays whole cels.
function body(id,col,sheet,row,staff=false){
 const home=sheet==='npcs',walk=sheet.startsWith('walk-'),boss=sheet==='relic',queen=sheet==='erpin'
 const dir=col%4,side=dir===1||dir===2,back=dir===3
 const pass=!staff&&home&&col>=4,breath=pass&&row===0
 const reach=staff?(row===2?1:row===3?.5:0):home?(pass?[0,.29,.72][row]:row===2?1:0):queen&&[4,6].includes(row)?1:0
 const gesture=reach>.5
 const blink=queen?[1,5,7].includes(row):(home&&!pass||boss)&&row===1
 const duel=sheet==='ifrit'||sheet==='uros'
 const cast=queen?row===8:boss?row===2:duel&&(row===1||row===2)
 const hurt=duel&&row===3
 const lift=walk&&row%2?-1.35:blink?.65:hurt?2:cast?-1:breath?-.94:-.92*reach
 const s={
  id,scale:scaleFor(sheet),row,side,back,walk,wind:walk?[-1,0,1,0][row]:0,
  blink:blink||hurt,hurt,cast,gesture,lift,breath,reach,staff,pushing:sheet==='walk-posher'&&col>=4,
  mix:(rest,extended)=>rest+(extended-rest)*reach,
  carry:!home,prep:duel&&row===1,attack:duel&&row===2,
  crowned:queen?[0,1,4,8].includes(row):id==='erpin',offer:queen&&[3,7].includes(row)
 }
 const g=pen()
 const draw=()=>require('./'+(team[id]||id)+'.cjs')(g,s)
 if(dir===2)g.mirror(draw);else draw()
 return g.result()
}
module.exports={body,residents,scaleFor}
