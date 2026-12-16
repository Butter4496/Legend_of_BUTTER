'use strict'

const {toes}=require('./foes.cjs')
const rock='a38979/735a58',low='795b53',ink='5c3838',moss='c5cf6a/9fa653',leaf='8c953e',light='f7ffd2'
function hand(g){
 const {path,paint,line}=g
 path('M-13 -4C-14 -18 11 -16 14 -5L16 4Q16 15 2 14Q-17 16 -14 1Z',rock,ink,1.84)
 paint('M-13 6Q-7 12 0 9Q5 12 15 5Q12 14 1 13Q-12 14 -13 6Z',low)
 path('M-15 -4Q-16 -12 -9 -12Q-1 -18 7 -14Q15 -12 16 -5L11 -1L6 -3L3 0L-5 -3L-10 -1Z',moss,ink,1.32)
 line('M-3 3L-2 8L-3 12M6 3L8 10',ink,1.15)
}
function head(g,s){
 const {path,paint,line,both,at,dot}=g
 path('M-23 -4Q-21 -17 -1 -17Q21 -18 23 -2L21 15L14 20Q1 23 -13 21L-22 16Z',rock,ink,1.64)
 if(!s.back){
  at(s.side?-10:0,-1,()=>{
   path('M-17 -5Q-13 -13 6 -11Q18 -9 18 3Q15 13 0 13Q-18 14 -17 -5Z','513640',ink,1.47)
   const eye=()=>{
    if(s.hurt)line('M-5 -2L1 0L-4 2',light,2.29)
    else{
     dot(-.2,0,2.91,s.wind?2.3:3.86,'cee86c')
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
 dot(-11,-16,3.3,1.59,'e2e49a')
}
module.exports=function stone(g,s){
 const {path,at,line,both}=g
 const {side,back,hurt,wind,attack,bob,slip,stride}=s
 toes(g,s,rock,low,12,1.27)
 at(slip,-27+bob,()=>{
  path('M-23 -8L18 -6Q31 1 20 18L-1 22L-20 17Q-28 12 -23 -8Z',rock,ink,1.73)
  if(side)at(attack?-35:-14,10,()=>hand(g),-9)
  at(0,-7,()=>head(g,s),s.tilt)
  if(side)at(attack?5:10,wind?-2:attack?8:hurt?6:10+stride*2,()=>hand(g),wind?18:attack?-19:stride*7,1.09)
  else both(i=>at(attack?-28:wind?-30:-27,attack?7:wind?-2:11+stride*i*3,()=>hand(g),wind?-17:attack?8:6,attack?1.1:.96))
 })
}
