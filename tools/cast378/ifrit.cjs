'use strict'
const {snow}=require('./brush.cjs')
const {boots,arm,dress,grip:hold}=require('./outfit.cjs')
const {face}=require('./face.cjs')
const ink='733233',hot='ff7736/f15931',glow='ffdf70',gold='ffb647',ember='dc4230',dark='763242',skin='ed8349'
function curl(g){
 const {path,paint,line}=g
 path('M8 2C12 -12 -3 -16 -10 -6Q-16 4 -6 8Q4 10 3 1Q2 -4 -3 -2L-3 2Q0 5 -5 5Q-11 4 -8 -3Q-3 -9 2 0Z','ffdf76/f7a149',ink,1.44)
 paint('M-9 -6Q-1 -14 6 -5Q-2 -10 -9 -6Z','fff2bf')
 paint('M-10.74 1.83Q-6.77 8.05 .46 4.74Q-3.28 10.46 -10.74 1.83ZM5.49 -4.39Q7.27 -3.25 7.38 -.08L2 -.4Z','de702b')
 line('M-7.01 -7.56L-5.64 -5.83M-1.66 -10.18L-.86 -6.89','c57840',.93)
}
function blaze(g,s){
 const {path,paint,line}=g
 path('M-26 24Q-16 16 -17 10Q-13 14 -14 18C-8 7 6 12 3 1Q20 7 15 20Q23 21 23 12Q30 19 27 28Q35 36 32 44Q31 48 37 46Q36 57 27 58Q28 65 21 64Q9 70 -7 66Q-21 65 -25 58Q-36 57 -34 49Q-29 53 -30 44Q-34 34 -26 24Z',hot,ink,1.63)
 paint('M-24 32Q-30 40 -21 52Q-16 62 -5 58L6 54Q31 51 30 33Q35 48 27 50Q29 55 35 48Q29 60 18 53Q22 65 26 57Q21 66 8 64L-9 64Q-16 63 -22 54Q-31 54 -29 41Z',ember)
 paint('M-23 34Q-19 22 -14 21L-13 25Q-4 9 6 12Q12 11 8 7Q16 12 10 24Q22 26 22 20Q25 32 15 40L-12 45Z','ffac38')
 paint('M-14 35Q-5 30 -4 21L0 26Q7 20 6 14Q14 23 8 29Q15 28 16 25Q15 38 6 41L-16 41Z',glow)
 if(s.back){
  paint('M-18 48Q-26 40 -17 35Q-18 43 -6 37C2 34 3 26 2 23Q14 29 9 38Q21 36 25 28Q29 46 14 48Q3 62 -18 48Z',ember)
  paint('M-21.18 32.03Q-18.16 37.3 -8.52 32.32Q-4.28 28.93 -5.23 23.02Q-10.47 31.32 -11.33 26.83C-10.12 37.73 -22.33 32.29 -21.18 32.03ZM8.13 14.51Q16.21 26.37 10.37 33.32Q18.46 31.79 23.42 24.96C21 35.58 9.61 35.01 6.03 41.1Q9.31 29.62 4.06 24.52Z','ffec92')
  paint('M-25.05 39.36C-26.05 50.29 -13.18 55.89 -3.14 48.06Q-13.89 47.17 -13.68 42.02C-5.11 46.31 1.84 34.3 .03 29.62Q8.78 38.01 5.54 44.11Q14.13 46.86 20.38 38.16Q15.29 52.41 2.18 52.44Q4.51 47.93 -3.48 51.02Q-18.17 59.61 -25.05 39.36Z','ff7c38')
  paint('M-18.78 58.46Q-3 57.04 2.8 53.31Q11.47 48.39 18.57 54.49Q10.77 52.21 6.87 56.59Q9.04 60.44 16.27 58.44Q-1.74 67.67 -18.78 58.46Z','a6323c8b')
  line('M-24 52Q-15 59 -7 57M23 40Q24 45 17 48',ink,1.12)
 }
}
function brow(g,s){
 const {side}=s,{at,path,paint,both}=g
 if(side){
  path('M-22 38Q-28 38 -26 28Q-16 23 -14 25Q-2 14 5 19Q13 20 12 28Q22 36 20 48Q19 55 10 58Q11 49 7 46Q8 57 -3 58Q-9 58 -9 53Q-4 52 -7 46Q-10 41 -9 34Z',hot,ink)
  paint('M-22 28Q-8 20 -2 21Q-5 27 -2 32L6 27Q3 39 -7 34L-21 36Z',gold)
  paint('M-22.91 28.26Q-17.53 28.01 -12.04 24.6L-10.11 28.2Q-13.4 31.67 -21.35 32.43Z','fff192ae')
  paint('M-3.99 36.79C4.26 40.81 1.46 50.85 -3.2 51.07Q1.04 56.1 4.79 47.16Q5.4 42.52 1.89 41.36Z','ffad36')
  at(8,35,()=>curl(g),-1,1.24)
 }else{
  path('M-24 40Q-27 41 -27 31Q-21 21 -16 27Q-14 14 -5 21Q5 12 14 24Q29 17 25 39L21 43L17 33L6 36L0 33L-10 37L-17 33L-20 40Z',hot,ink)
  paint('M-17 30Q-8 29 -10 21Q-3 23 -5 30Q6 24 6 19Q11 24 8 31L17 28Q7 36 2 32L-8 35Z',glow)
  paint('M-9.65 30.05Q-4.26 29.07 -6.31 23.61L-3.51 26.49Q-.07 23.68 2.33 20.24Q2.27 23.96 .06 27.53L4.65 26.35Q1.34 31.46 -9.65 30.05Z','fff4a0')
  paint('M-13.2 34.16L-7.55 32.47Q.69 28.71 3.81 31.51L-.46 32.32L-6.46 34.84ZM9.2 34.33L15.57 29.96Q16.09 32.68 9.2 34.33Z','d7522d')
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
  path('M-3.86 -8L0 -12.14L3.63 -8.2L0 -4.56Z',ember,ink,1.01)
  paint('M-1.45 -8.28L0 -10.36L.87 -8.64Z',snow)
  hold(g,0,9,0,'d56b3e',.99)
  hold(g,0,.45,0,skin,1.03)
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
  both(()=>{
   path('M-10 62L-19.71 85.36Q-10.76 83.72 -5.45 76.15L-3.73 66.03Z','bd3c31/84303b',ink,1.2)
   line('M-12.43 84.24L-14.76 89.68',gold,1.08)
  })
  path('M-6 73L0 82L7 73L0 65Z',gold,ink)
  path('M-3.23 72.89L0 77.12L3.42 73.04L.08 69.18Z',ember,ink,1.07)
  paint('M-2.21 72.57L0 70.46L-.35 73.29Z',glow)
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
