'use strict'
const {snow}=require('./brush.cjs')
const {boots,arm,dress}=require('./outfit.cjs')
const {face}=require('./face.cjs')
const ink='733233',hot='ff7736/f15931',glow='ffdf70',gold='ffb647',ember='dc4230',dark='763242',skin='ed8349'
function curl(g){
 const {path,paint,line}=g
 path('M8 2C12 -12 -3 -16 -10 -6Q-16 4 -6 8Q4 10 3 1Q2 -4 -3 -2L-3 2Q0 5 -5 5Q-11 4 -8 -3Q-3 -9 2 0Z','ffdf76/f7a149',ink,1.44)
 paint('M-9 -6Q-1 -14 6 -5Q-2 -10 -9 -6Z','fff2bf')
}
function blaze(g,s){
 const {path,paint,line}=g
 path('M-26 24Q-16 16 -17 10Q-13 14 -14 18C-8 7 6 12 3 1Q20 7 15 20Q23 21 23 12Q30 19 27 28Q35 36 32 44Q31 48 37 46Q36 57 27 58Q28 65 21 64Q9 70 -7 66Q-21 65 -25 58Q-36 57 -34 49Q-29 53 -30 44Q-34 34 -26 24Z',hot,ink,1.63)
 paint('M-24 32Q-30 40 -21 52Q-16 62 -5 58L6 54Q31 51 30 33Q35 48 27 50Q29 55 35 48Q29 60 18 53Q22 65 26 57Q21 66 8 64L-9 64Q-16 63 -22 54Q-31 54 -29 41Z',ember)
 paint('M-23 34Q-19 22 -14 21L-13 25Q-4 9 6 12Q12 11 8 7Q16 12 10 24Q22 26 22 20Q25 32 15 40L-12 45Z','ffac38')
 paint('M-14 35Q-5 30 -4 21L0 26Q7 20 6 14Q14 23 8 29Q15 28 16 25Q15 38 6 41L-16 41Z',glow)
 if(s.back){
  paint('M-18 48Q-26 40 -17 35Q-18 43 -6 37C2 34 3 26 2 23Q14 29 9 38Q21 36 25 28Q29 46 14 48Q3 62 -18 48Z',ember)
  line('M-24 52Q-15 59 -7 57M23 40Q24 45 17 48',ink,1.12)
 }
}
function brow(g,s){
 const {side}=s,{at,path,paint,both}=g
 if(side){
  path('M-22 38Q-28 38 -26 28Q-16 23 -14 25Q-2 14 5 19Q13 20 12 28Q22 36 20 48Q19 55 10 58Q11 49 7 46Q8 57 -3 58Q-9 58 -9 53Q-4 52 -7 46Q-10 41 -9 34Z',hot,ink)
  paint('M-22 28Q-8 20 -2 21Q-5 27 -2 32L6 27Q3 39 -7 34L-21 36Z',gold)
  at(8,35,()=>curl(g),-1,1.24)
 }else{
  path('M-24 40Q-27 41 -27 31Q-21 21 -16 27Q-14 14 -5 21Q5 12 14 24Q29 17 25 39L21 43L17 33L6 36L0 33L-10 37L-17 33L-20 40Z',hot,ink)
  paint('M-17 30Q-8 29 -10 21Q-3 23 -5 30Q6 24 6 19Q11 24 8 31L17 28Q7 36 2 32L-8 35Z',glow)
  both(()=>at(-24,34,()=>curl(g),5,1.03))
 }
}
// The sword and both wrists use one local axis for each complete drawing.
function duelist(g,s){
 const {at,path,paint,line,dot}=g
 const poses=s.side?[[-11,79,52],[3,63,38],[-20,82,-111],[-13,84,63]]:
 [[7,78,50],[21,64,32],[5,83,113],[4,82,64]]
 const [x,y,angle]=poses[s.walk?0:s.row]
 const grip=y+(s.walk?s.wind*2:0),rad=angle*Math.PI/180
 const ax=x-9*Math.sin(rad),ay=grip+9*Math.cos(rad)
 arm(g,s.side?-10:-13,65,ax,ay,ember,gold,skin)
 arm(g,s.side?0:13,64,x,grip,ember,gold,skin)
 at(x,grip,()=>{
  path('M-2 16L-2 -6L2 -6L2 16Z',dark,ink)
  path('M-4 -7L-5 -44L0 -54L5 -44L4 -7Z',glow,ink,1.45)
  paint('M0 -51L3.7 -43L3 -8L-.5 -9Z',hot)
  line('M-2 -40L-1.8 -12',snow,1.68)
  path('M-9 -12L0 -8L9 -12L8 -6L0 -4L-9 -6Z',gold,ink,1.41)
  dot(0,9,4.8,4.31,'c95d3a',ink,1.46)
  dot(0,.8,5.02,4.93,skin,ink,1.42)
  line('M-3 2H-.6',ink,1.02)
 },angle)
}
module.exports=function ifrit(g,s){
 const {at,path,paint,line,both}=g
 const {side,back,carry,attack}=s
 boots(g,s,dark,'bb6144',gold)
 at(0,s.lift,()=>{
  const x=side?(attack?-6:s.prep?3:-2):s.prep?-3:attack?3:0
  if(back&&carry)g.mirror(()=>duelist(g,s))
  if(!back)at(x,4,()=>blaze(g,s),s.wind*2)
  dress(g,s,dark,ember,gold)
  path('M-14 58L1 63L13 58L14 66L-1 75L-15 65Z',ember,ink)
  path('M-6 73L0 85L7 73L0 65Z',gold,ink)
  if(!back){
   at(x,0,()=>{face(g,s);brow(g,s)})
   if(carry)duelist(g,s)
   else{
    if(!side)arm(g,14,64,16,79,ember,gold,dark)
    arm(g,side?0:-13,65,side?-21:-18,s.gesture?58:77,ember,gold,dark)
   }
  }else{
   at(x,4,()=>blaze(g,s),s.wind*2)
   both(()=>at(-25,35,()=>curl(g),6,.86))
  }
 })
}
