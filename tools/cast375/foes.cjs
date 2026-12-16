'use strict'
const {pen}=require('./ink.cjs')
// Per pose the field renderer selects down / left / up, reflecting the
// complete second drawing on the rightward approach.
function creature(id,col,action){
 const g=pen(),side=col===1,back=col===2
 const stride=[0,-1,1,0,0,0][action],hit=action===5,prep=action===3,lunge=action===4
 const bob=stride?-1.7:hit?3:prep?3.4:lunge?1:0
 const tilt=side?(prep?7:lunge?-7:hit?15:stride*2.6):stride*3.7+(hit?7:0)
 const nudge=side?(lunge?-5:prep?4:0):stride*1.9
 const scale=id==='raider'?.938:1
 g.at(64,96,()=>{
  const paint=require('./'+id+'.cjs')
  paint(g,{id,col,action,side,back,stride,hit,prep,lunge,bob,tilt,nudge})
 },0,scale)
 return g.output()
}
module.exports={creature}
