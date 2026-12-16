'use strict'
const {pen}=require('./brush.cjs')
const residents=['gabia','naia','ifrit','belita','posher','maison','sari','veroo','mistletoe','eshur']
const team={maison:'sisters',sari:'sisters',veroo:'sisters'}
function scaleFor(sheet){
 return sheet==='npcs'?.963:sheet==='erpin'?1.16:sheet==='uros'?.99:1
}
function body(id,col,sheet,row){
 const walk=sheet.startsWith('walk-'),boss=sheet==='relic',queen=sheet==='erpin'
 const side=col===1||col===2,back=col===3
 const wind=walk?[-1,0,1,0][row]:0,blink=queen?[1,5,7].includes(row):sheet==='npcs'||boss?row===1:false
 const duel=sheet==='ifrit'||sheet==='uros'
 const cast=queen?row===8:boss?row===2:duel&&(row===1||row===2)
 const gesture=queen?[4,6].includes(row):sheet==='npcs'&&row===2
 const hurt=duel&&row===3
 const lift=walk&&row%2?-1.35:blink?.65:hurt?2:cast?-1:gesture?-.92:0
 const s={id,scale:scaleFor(sheet),row,side,back,walk,wind,blink:blink||hurt,hurt,cast,gesture,lift,talk:gesture,
  carry:sheet!=='npcs',prep:duel&&row===1,attack:duel&&row===2,
  crowned:queen?[0,1,4,8].includes(row):id==='erpin',offer:queen&&[3,7].includes(row)}
 const g=pen()
 const draw=()=>require('./'+(team[id]||id)+'.cjs')(g,s)
 if(col===2)g.mirror(draw);else draw()
 return g.result()
}
module.exports={body,residents,scaleFor}
