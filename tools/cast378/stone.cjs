'use strict'

const {toes}=require('./foes.cjs')
const rock='ad927d/71545a',low='6a4d4b',ink='5c3838',moss='c5cf6a/9fa653',leaf='8c953e',light='f7ffd2'
function hand(g){
 const {path,paint,line}=g
 path('M-13 -4C-14 -18 11 -16 14 -5L16 4Q16 15 2 14Q-17 16 -14 1Z',rock,ink,1.84)
 paint('M-13 6Q-7 12 0 9Q5 12 15 5Q12 14 1 13Q-12 14 -13 6Z',low)
 path('M-15 -4Q-16 -12 -9 -12Q-1 -18 7 -14Q15 -12 16 -5L11 -1L6 -3L3 0L-5 -3L-10 -1Z',moss,ink,1.32)
 paint('M-12.99 -2Q-9.57 -.75 -6.43 -3.22Q-2.46 1.77 3.62 .64Q8.35 -2.08 13.7 -3.25L13.69 .83L8.7 3.45L3.91 2.58Q.38 5.29 -4.81 1.18L-11.98 2.3Z','66463c97')
 paint('M-11.93 -10.86Q.4 -18.64 12.55 -9.03L7.79 -9.48L3.49 -7.59Q-2.56 -12.51 -11.93 -10.86Z','eef5959c')
 line('M-3 3L-2 8L-3 12M6 3L8 10',ink,1.15)
 paint('M-11.62 2.55L-6.05 1.52L-10.58 3.55L-10.92 7.19ZM-.65 4.27L3.12 4.06L-.1 6.23ZM8.32 2.04L11.81 1L8.99 4.39Z','dba884')
 g.glint(-6.64,-8.17,2,.77,'fcf8b9c5')
}
function head(g,s){
 const {path,paint,line,both,at,dot}=g
 path('M-23 -4Q-21 -17 -1 -17Q21 -18 23 -2L21 15L14 20Q1 23 -13 21L-22 16Z',rock,ink,1.64)
 if(!s.back){
  at(s.side?-10:0,-1,()=>{
   path('M-17 -5Q-13 -13 6 -11Q18 -9 18 3Q15 13 0 13Q-18 14 -17 -5Z','513640',ink,1.47)
   paint('M-14.87 -3.41Q-.67 .91 13.84 -4.06L16.61 3.44Q17.06 7.05 10.5 10.19Q.75 1.41 -13.61 9.04Z','412e39')
   const eye=()=>{
    if(s.hurt)line('M-5 -2L1 0L-4 2',light,2.29)
    else{
     dot(-.2,.12,3.29,s.wind?2.31:4.08,'b7dd60/edff94')
     dot(-1.08,1.46,.99,.69,light)
     if(s.wind||s.attack)line('M-5 -4L3 -1','dbf480',2.26)
    }
   }
   if(s.side)at(-5,3,eye,0,-1,1)
   else both(()=>at(-8,2,eye))
  },0,s.side?.71:1,1)
 }else line('M-11 3L-8 11L-11 17M16 5L9 11L13 17',ink)
 path('M-26 -5Q-25 -14 -16 -16Q-15 -25 0 -23Q14 -23 18 -16Q28 -14 27 -4Q23 1 16 -4Q9 2 3 -3Q-4 0 -12 -3Q-23 4 -26 -5Z',moss,ink,1.61)
 paint('M-24 -5Q-21 -1 -14 -9Q-4 -3 3 -9Q10 -3 16 -8L25 -7Q25 -1 17 -4Q10 0 3 -4Q-7 -1 -12 -5Q-21 2 -24 -5Z',leaf)
 line('M3 -21Q0 -24 -1 -31',ink,1.7)
 path('M-1 -29Q-9 -25 -11 -34Q-5 -36 -1 -29Q1 -38 10 -36Q8 -27 -1 -29Z','b7c858',ink,1.36)
 paint('M-22 -12.31Q-16.9 -12.98 -14.49 -16.04L-10.23 -19.79Q-.62 -21.05 4.97 -17.87Q10.9 -19.53 16.19 -14.45Q5.03 -12.1 -.61 -15.94Q-8.05 -10.79 -13.88 -13.23Z','e1e978')
 paint('M-21 -5.38Q-13.01 -3.81 -8.52 -10.51Q-4.14 -7.41 -2.16 -7.64Q-6.22 -6.02 -8.69 -7.47Q-15.2 -1 -21 -5.38Z','99a643')
 g.glint(-10.42,-17.57,-11,1.12,'f3f5b0')
 g.glint(11.51,-15.12,13,.86,'eae996')
 dot(-19.45,-9.3,1.4,1.09,'e4e987')
}
module.exports=function stone(g,s){
 const {path,at,line,both}=g
 const {side,back,hurt,wind,attack,bob,slip,stride}=s
 toes(g,s,rock,low,12,1.27)
 at(slip,-27+bob,()=>{
  path('M-23 -8L18 -6Q31 1 20 18L-1 22L-20 17Q-28 12 -23 -8Z',rock,ink,1.73)
  paintCore(g)
  if(side)at(attack?-35:-14,10,()=>hand(g),-9)
  at(0,-7,()=>head(g,s),s.tilt)
  if(side)at(attack?5:10,wind?-2:attack?8:hurt?6:10+stride*2,()=>hand(g),wind?18:attack?-19:stride*7,1.09)
  else both(i=>at(attack?-28:wind?-30:-27,attack?7:wind?-2:11+stride*i*3,()=>hand(g),wind?-17:attack?8:6,attack?1.1:.96))
 })
}

function paintCore(g){
 g.paint('M-18 4Q.34 14.13 19.57 4.54L23.01 12.15Q9.4 22.65 -3.83 20.22L-18.57 16.63Z','624445')
 g.line('M-12.56 14.79Q-4.69 17.99 4.28 16.72','bb8b72',1)
}
