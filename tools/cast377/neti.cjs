'use strict'
const {cream,skin,honey}=require('./brush.cjs')
const {NETI_ARC,NETI_GLOVES}=require('../../worldtree-cast-grips.js')
const {face}=require('./face.cjs')
const {boots,arm,pendant}=require('./outfit.cjs')
const hair='ed7463/c7424b',red='ad3c48',shade='853246',navy='394666',slate='5b7895',light='a9e5ec',ink='503347'
function horn(g){
 g.path('M8 5Q-5 11 -8 1Q-11 -8 2 -17Q-1 -4 7 -2Z',navy,ink,1.6)
 g.paint('M-7 1Q-10 -6 1 -15Q-6 -5 0 4Q-5 4 -7 1Z',slate)
}
function flight(g){
 g.path('M1 -1Q-20 -15 -24 13Q-16 4 -12 12Q-7 5 -2 11Z',navy,ink,1.64)
 g.paint('M-4 .2Q-16 -7 -20 8L-12 7Q-9 6 -4 7Z','ffdabb')
 g.line('M-11 0L-12 8',navy,1.3)
}
function fall(g,s){
 const {path,paint,line}=g
 if(s.side){
  path('M-16 32Q-2 3 22 21Q31 27 30 51Q28 63 36 69Q34 75 28 72Q38 79 32 89Q30 84 25 84L16 82Q5 91 -1 84Q5 81 -3 66L-16 63Z',hair)
  paint('M3 34Q23 42 19 54Q9 68 26 80Q23 77 16 81Q7 87 1 85Z',red)
 }else{
  path('M-29 33C-26 3 29 4 29 38Q26 63 34 67Q41 69 39 64Q46 74 30 77Q37 84 30 89Q32 81 18 84Q7 90 0 85Q-10 91 -22 83Q-31 83 -30 89Q-37 86 -30 76Q-41 76 -38 64Q-35 71 -31 64Q-27 55 -29 33Z',s.back?hair:red)
  if(s.back)paint('M-26 45Q-12 59 -3 53Q10 61 27 44Q22 61 30 72Q19 69 19 74Q7 69 3 78Q-10 65 -20 76Z',red)
 }
}
function cap(g,s){
 const {at,path,line,paint,dot,both}=g
 const {side,back}=s
 if(side){
  path('M-23 36Q-31 31 -21 21Q-14 8 8 14Q26 18 26 42Q24 57 13 59Q18 56 14 47Q17 63 3 64Q-8 64 -9 57Q-3 60 -3 50Q-2 43 -8 37L-9 33Q-17 36 -23 36Z',hair)
  paint('M-23 30Q-15 34 -10 28Q.2 34 .3 49Q1 58 -5 60Q6 65 12 56Q11 61 4 63Q-6 63 -7 59Q-2 60 -3 47Q-4 36 -10 32Q-14 36 -23 35Z',shade)
  line('M-9 22L-8 35M10 32L14 47',shade,1.18)
 }else if(!back){
  path('M-22 55Q-33 57 -33 49Q-29 51 -29 37Q-28 8 0 12Q30 10 29 38Q29 55 33 52Q32 60 18 55Q22 67 32 59Q30 69 19 67Q14 67 11 57Q25 55 19 37Q8 38 0 32Q-6 38 -17 36Q-21 40 -20 47Q-22 55 -12 57Q-13 66 -23 66Q-31 65 -31 59Q-28 64 -22 55Z',hair)
  paint('M-19 27Q-13 35 -2 27Q12 35 20 29Q22 31 22 40L18 35Q8 38 0 31Q-7 36 -18 35L-22 43Z',red)
  line('M1 24L0 32M-13 31Q-8 33 -3 30',shade)
 }
 const lens=()=>{
  dot(0,0,8.1,7.43,honey,ink,1.38)
  dot(0,0,5.76,5.32,navy,ink,1.12)
  line('M-4 .1L2 -4',light,1.89)
 }
 if(side){
  path('M-16 17Q3 10 28 31L28 36Q3 21 -16 25Z',navy,ink)
  at(-23,20,lens,-14,.57,1)
  at(-12,16,lens)
  at(9,34,()=>horn(g),-14,1.15)
 }else{
  path(back?'M-28 22Q1 31 28 22L29 29Q0 39 -29 29Z':'M-30 24Q0 7 30 24L29 28Q-1 18 -30 30Z',navy,ink)
  if(!back)both(()=>at(-9,17,lens))
  both(()=>at(-27,32,()=>horn(g),-11,1.1))
 }
}
function charge(g,s){
 const {path,dot,at,line}=g
 const {back,side,cast}=s
 const [cx,cy]=(cast?NETI_ARC:NETI_GLOVES)[back?'up':side?'left':'down']
 const x=cx-80,y=cy-14-s.lift
 if(side||back){
  const sign=back?1:-1
  const armX=side?1:14
  arm(g,armX,66,x-sign*5,y+3,navy,slate,navy)
 }else g.both(()=>{
  arm(g,-15,64,-15,y+1,navy,slate,skin)
  at(-12,y,()=>{
   path('M-6 -3Q-10 4 -4 7Q6 10 7 3L5 -3Q2 -9 -1 -7Z',navy,ink,1.36)
   line('M-5 -2L1 -3',slate,2.2)
  })
 })
 at(x,y,()=>{
  if(side||back){
   path('M-7 0L-5 -5L6 -7L8 -2L6 6L-6 5Z',navy,ink)
  }else path('M-9 -2Q0 -7 9 -2L9 3L-9 3Z',navy,ink)
  dot(0,0,4.6,4.85,honey,ink)
  dot(0,0,2.97,3.04,light,ink,1)
 })
}
module.exports=function neti(g,s){
 const {path,at,line,both}=g,{side,back,walk}=s
 boots(g,s,navy,'bb8580',honey)
 at(0,s.lift,()=>{
  if(!back)fall(g,s)
  if(!side&&!back)both(()=>at(-18,68,()=>flight(g),s.cast?21:0))
  path('M-13 60L12 59L12 72L16 91L3 94L0 90L-3 94L-15 91L-12 75Z',navy)
  path('M-11 60L8 58L13 77L-13 77Z',cream)
  line('M-10 58L9 75M7 58L-11 75',navy,3.12)
  if(walk)pendant(g,side?-9:0,72,4.25,light)
  if(back){
   if(!walk)charge(g,s)
   fall(g,s)
  }else face(g,s)
  cap(g,s)
  if(back)both(()=>at(-14,64,()=>flight(g),9,.82))
  else if(side)at(15,69,()=>flight(g),0,-1,1)
  if(!back&&!walk)charge(g,s)
  if(!back&&walk){
   if(!side)arm(g,-12,65,-16,81+s.wind*4,navy,slate,navy)
   arm(g,side?3:12,65,side?-2+s.wind*11:18,81-s.wind*3,navy,slate,navy)
  }
 })
}
