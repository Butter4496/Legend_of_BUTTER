'use strict'
const {ink,paper,peach,gold}=require('./ink.cjs')
const {face,toe}=require('./critter.cjs')
const ginger='eaa36a',brown='b86944',honey='ffd995',dark='5c3031',pink='ef7c72',denim='587494',jean='8bafd3',cream='fff0d2'
function candy(g,s){
 const {p,flat,at,oval,line,star}=g
 p(brown,'M-2 -1L-3 -15L2 -14L2 4L-2 5Z',dark,1.5)
 line('M0 -10L0 -1',honey,1.31)
 oval(0,-18,10.15,10.14,'d54c51',dark,1.77)
 flat(pink,'M-9 -17Q-7 -28 .4 -27Q9 -27 9 -19Q8 -12 1 -13Q-7 -12 -9 -17Z')
 p(cream,'M-9 -21Q-2 -16 8 -22L9 -18Q-.4 -11 -9 -17Z',dark,1.2)
 oval(-2,-23,3,1.74,paper,null,1,-25)
}
function shield(g){
 const {oval,star,flat,p}=g
 oval(0,0,11.8,13.27,'e9a056',dark,1.88)
 flat('ffed9f','M-11 -.5Q-10 -11 -1 -12L6 -8L-8 8Z')
 oval(.2,0,8.5,9.4,denim,dark,1.45)
 p(jean,'M-7 1Q-7 -10 4 -7Q8 -5 8 -2L1 -2L-7 4Z',null)
 star(0,0,5.9,gold,dark,10)
}
function head(g,s){
 const {at,p,flat,line,oval,both}=g
 const {side,back,hit,lunge}=s
 both(i=>at(side?-15:-18,-11,()=>{
  oval(0,0,9.24,9.22,ginger,dark,1.74)
  if(!back)oval(0,1,5.4,5.6,'f98377',brown,1.41)
  line('M-6 -.5Q-4 -5 1 -6',honey,1.5)
 }))
 p(ginger,side?
  'M-23 -4Q-20 -20 1 -17Q18 -17 22 -4Q27 13 12 15Q-27 23 -30 8Q-30 4 -24 3Z':
  'M-24 -3Q-21 -19 0 -18Q23 -18 24 -2Q33 16 6 17Q-19 19 -25 11Q-29 5 -24 -3Z',dark,1.73)
 flat(brown,'M-22 7Q-14 14 -3 11Q17 14 22 3Q25 10 11 14L-8 16Q-19 15 -22 7Z')
 if(back){
  p(ginger,'M-24 -4L-29 1L-25 2L-28 6L-19 6',dark,1.24)
  return
 }
 oval(side?-20:-1,7,side?9.22:11.8,7.29,cream)
 flat(honey,side?'M-16 -12Q-7 -17 1 -14L-3 -11L-8 -12L-9 -9Z':
  'M-11 -12Q-3 -17 7 -13L3 -10L1 -12L-3 -10Z')
 at(side?-5:.65,.2,()=>face(g,s,{paw:true,fur:true,tint:dark,cheek:17.6,span:11}))
 if(s.prep)line('M9 -13L7 -8M6 -12L10 -10','9d3046',1.52)
}
function bear(g,s){
 const {p,line,at,flat,oval,both}=g
 const {side,back,bob,stride,nudge,tilt,lunge,hit,prep}=s
 const y=-18+bob*.3
 toe(g,s,[ginger,honey,dark],12,9,1.14)
 at(nudge,y,()=>{
  p(ginger,'M-17 -11Q-24 13 -7 14L14 14Q25 5 16 -12Z',dark,1.59)
  p(cream,'M-17 -12L17 -12L19 -3L-19 -2Z',dark,1.25)
  p(denim,'M-20 -4L19 -4Q25 12 9 13L-9 13Q-25 12 -20 -4Z',dark,1.81)
  flat(jean,'M-19 -3H19L17 4Q10 12 -10 8L-19 4Z')
  both(i=>{
   p(jean,back?'M-14 -11H-9L9 -1L9 3L1 0Z':'M-13 -11L-8 -11L-6 .6L-10 1Z',dark,1.22)
   oval(-10,1.4,2.13,2.26,gold,dark,1.05)
  })
  if(back)oval(0,5,5.23,4.17,honey,dark,1.34)
  else line('M-5 5H3M-5 5Q-.7 11 3 5',denim,1.13)
 })
 const x=(side?-5:0)+nudge
 at(x,-42+bob,()=>head(g,s),tilt*.65)
 const punch=()=>{
  const x=side?lunge?-27:prep?-2:-26:lunge?-23:prep?-23:-22
  const y=prep?-31:lunge?-22:-19+stride*2
  at(x,y,()=>{
   at(0,0,()=>candy(g,s),lunge?-96:prep?(side?27:-28):side?-64+stride*5:-48+stride*9,lunge?1.06:1)
   oval(0,0,6.96,6.7,ginger,dark,1.66);line('M-5 0L-3 1M-1 -2L1 .7',brown,1.06)
  })
 }
 if(!back){
  if(side&&prep)at(20,-25,()=>{candy(g,s);oval(0,0,5.76,5.52,ginger,dark,1.45)},35)
  else punch()
  at(side?lunge?2:-1+stride*7:hit?3:prep?21:19,hit?-17:prep?-24:-20-stride*3,()=>shield(g),tilt,side?.88:1.03,1)
 }else{
  at(0,0,punch,0,-1,1)
  at(-21,-19,()=>shield(g),tilt,.73,.86)
 }
}
module.exports=bear
