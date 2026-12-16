'use strict'
const {plum,skin}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots}=require('./outfit.cjs')
const leaf='b9cda2/8fa987',moss='7e936d',edge='5f4038',middle='6f744f',bark='976a59'
const cape='514044',hem='74525a',lining='946969'
function branch(g){
 const {path,paint}=g
 path('M-23 36Q-32 25 -36 24Q-37 21 -34 22L-30 24Q-32 19 -32 13Q-31 11 -30 14L-27 20Q-27 14 -22 9Q-19 8 -20 11Q-26 20 -23 25L-20 31Z',bark,edge)
 paint('M-31 16L-27 25L-24 24L-22 32L-29 25Z','69413e')
}
function sprout(g){
 const {path,line}=g
 path('M0 .6Q1 -6 7 -7Q7 -1 1 1Q9 -3 16 2Q9 8 1 2Z','b6c58a',edge,1.28)
 line('M4 1L10 2',middle,.92)
}
function braid(g){
 const {path,paint,at}=g
 for(let i=2;i>=0;i--)at(i&1?-.8:0,i*8,()=>{
  path('M-4 1Q-8 9 1 13Q8 10 5 1Z',leaf,edge,1.22)
  paint('M-5 3L0 7L5 3Q4 9 1 11Q-5 9 -5 3Z',moss)
 },i&1?7:-4,1-i*.06)
 path('M-1 28Q-3 31 -2 35L3 32L2 28Z',leaf,edge,1.2)
 path('M-3 26L3 25L3 28L-2 29Z',bark,edge,1.15)
}
function hood(g,s){
 const {path,paint,line,at,both}=g
 const flip=s.side
 if(s.back){
  path('M-30 38C-28 1 22 4 30 31Q32 43 36 48Q33 50 30 49Q28 60 22 60Q26 72 2 77Q-23 72 -22 61Q-29 60 -31 48Q-37 50 -38 46Q-32 45 -30 38Z',leaf,edge,1.55)
  paint('M-29 40Q-21 60 -9 51Q-14 64 3 72Q17 66 15 55Q26 57 30 44Q28 58 22 59Q24 69 2 76Q-21 71 -21 60Q-29 58 -29 40Z',moss)
  line('M-15 43Q-15 56 -22 60M15 41Q17 55 22 60',middle)
  both(()=>branch(g))
 }else if(flip){
  path('M-21 41C-26 45 -31 43 -32 39Q-27 41 -25 31C-20 9 9 9 21 20Q29 26 29 41Q30 51 35 51Q31 55 27 54Q26 59 21 59Q30 63 25 71Q16 70 11 64Q4 69 -4 63Q-11 61 -10 55L-6 48Q-12 43 -12 35Q-20 35 -21 32Z',leaf,edge,1.57)
  paint('M-24 32Q-23 39 -28 41Q-22 44 -21 31Q-15 34 -12 32Q-7 46 -1 44L-4 48Q11 58 15 43Q22 52 27 45Q30 52 32 51Q25 57 22 52Q21 59 13 60Q7 65 0 63Q-13 61 -7 50L-4 48Q-10 45 -12 34Q-17 35 -21 31Z',moss)
  line('M-16 24L-12 34M18 33Q21 56 10 60M3 45Q6 50 -5 50',middle)
  at(30,-4,()=>branch(g),-5,.96)
  at(16,7,()=>g.mirror(()=>branch(g)),8,.78)
  at(-9,15,()=>sprout(g),-8,.85)
 }else{
  path('M-30 36C-29 21 -14 11 1 14C20 12 29 23 30 38Q31 46 36 46Q31 51 25 47Q26 60 16 64Q12 60 12 56Q23 53 21 45L18 39Q7 41 .4 29Q-6 35 -17 36L-21 44Q-24 52 -12 55Q-12 62 -17 64Q-27 62 -26 48Q-31 50 -35 46Q-30 44 -30 36Z',leaf,edge,1.65)
  paint('M-24 37Q-19 43 -24 49Q-22 57 -14 56L-17 63Q-29 57 -24 37ZM6 23Q10 39 21 35Q21 43 32 46Q20 49 19 38Q8 39 6 23Z',moss)
  line('M-18 36Q-10 32 -7 23M.2 29Q-1 25 1 21M19 39Q22 38 22 34M-29 41Q-27 48 -24 48',middle,1.03)
  path('M-23 27Q-34 38 -24 54Q-17 61 -13 54Q-21 55 -19 46Q-15 49 -11 46Q-19 43 -16 30',leaf,edge,1.39)
  paint('M-25 37Q-27 53 -15 55Q-21 62 -26 48Z',moss)
  line('M-11 34L-7 32M5 33L8 34',plum,1.2)
 }
 if(!flip)at(1,14,()=>sprout(g),-2)
 g.dot(flip?-18:-14,24,2.35,1.58,'d5e0b5')
}
module.exports=function mistletoe(g,s){
 const {path,paint,line,at,both}=g
 const {side,back,gesture}=s,x=side?-4:0,dy=s.lift
 boots(g,s,'89645a','c78d70','d8a578')
 at(x,dy,()=>{
  if(!back){
   if(side)at(0,6,()=>g.mirror(()=>branch(g)),6)
   else both(()=>branch(g))
   path('M-25 38L-28 54Q-32 75 -18 76L25 75Q33 66 26 54L24 35Z',moss)
  }
  path('M-19 56Q-14 60 16 57Q18 80 25 96Q6 103 -23 97Q-21 82 -19 56Z',cape)
  paint('M-20 89Q6 94 22 89L24 95Q10 101 -22 96Z',hem)
  line('M-22 94Q0 100 23 94','cd9567',1.44)
  if(!back){
   path('M-19 54Q0 48 19 54Q23 62 16 68L-7 62Q-19 65 -19 54Z',hem)
   path('M-17 62Q-2 63 12 74L20 82L-11 79Z',cape)
   const raise=gesture?-5:0
   at(side?-6:0,raise,()=>{
    path('M-11 65Q-2 78 14 68L14 79L-14 77Z',hem)
    path('M2 66Q-4 64 -4 72Q-3 76 2 75L9 70Z',skin)
    path('M11 65Q18 65 20 73Q22 78 16 83Q9 82 0 74Q-2 70 2 65Z',cape)
    path('M-17 68Q-21 77 -16 82Q-8 84 5 76Q4 69 0 69Z',cape)
    line('M-1 70L1 77',lining,1.08)
   })
  }
  if(!side)both(()=>at(-19,51,()=>braid(g),back?4:gesture?-5:2))
  if(!back)face(g,s)
  hood(g,s)
  if(side)at(5,52,()=>braid(g),gesture?7:-3)
 })
}
