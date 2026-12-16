'use strict'
const {pen}=require('./ink.cjs')
const {UROS_GRIP}=require('../../worldtree-cast-grips.js')
const uros=require('./uros.cjs')
const neti=require('./neti.cjs')
const shady=require('./shady.cjs')
const mistletoe=require('./mistletoe.cjs')
const posher=require('./posher.cjs')
const sisters=require('./sisters.cjs')
const gabia=require('./gabia.cjs')
const naia=require('./naia.cjs')
const eshur=require('./eshur.cjs')
const belita=require('./belita.cjs')
const ifrit=require('./ifrit.cjs')
const queen=require('./erpin.cjs')
const artists={neti,shady,mistletoe,posher,gabia,naia,eshur,belita,ifrit,uros,erpin:queen,maison:sisters,sari:sisters,veroo:sisters}
const residents=['gabia','naia','ifrit','belita','posher','maison','sari','veroo','mistletoe','eshur']
function person(key,face,sheet,row){
 const g=pen()
 const walk=sheet.startsWith('walk'),npc=sheet==='npcs',throne=sheet==='erpin'
 const side=face===1||face===2,back=face===3
 const wind=walk?[-1,0,1,0][row]:0
 const offer=throne&&[3,7].includes(row),crowned=throne&&[0,1,4,8].includes(row)||key==='erpin'&&walk
 const stun=key==='uros'&&row===3,blink=throne?[1,5,7].includes(row):!walk&&(npc||sheet==='relic')&&row===1
 const gesture=throne?[4,6].includes(row):npc&&row===2
 const act=throne?row===8:!npc&&!walk&&((sheet==='ifrit'&&row!==0)||row===2||key==='uros'&&row===1)
 const rise=walk&&row%2?-1.65:stun?2:gesture?-1:0
 const headX=walk?side?0:wind*.95:act&&side?-1.5:0
 const headY=rise+(blink?.62:0)
 const tilt=back?0:walk?wind*.96:gesture?3.6:act?-4.1:stun?6:-1.25
 const state={key,face,side,back,walk,stride:row,wind,row,offer,crowned,stun,blink,gesture,act,rise,headX,headY,tilt}
 if(key==='ifrit')Object.assign(state,{carry:!npc,stoke:!walk&&!npc&&row===1,slash:!walk&&!npc&&row===2,recover:!walk&&!npc&&row===3})
 const scale=npc?1:throne?1.28:key==='erpin'?1.15:1.11
 const x=npc?64:80,foot=npc?118:throne?146:134
 g.at(x,foot-59*scale,()=>{
  artists[key](g,key==='uros'?{...state,hands:UROS_GRIP,scale}:state)
 },0,face===2?-scale:scale,scale)
 return g.output()
}
module.exports={person,residents}
