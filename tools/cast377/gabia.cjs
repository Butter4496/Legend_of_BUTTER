'use strict'
const {plum,honey}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,arm,pendant,dress}=require('./outfit.cjs')
const hair='c88e80/9a6865',low='875451',shine='ffe1ba',edge='603839',coat='fff0d1',gold='e4a668'
function backHair(g,s){
 const {path,paint,line,at,dot}=g
 if(s.side){
  path('M-16 37Q-10 11 13 14C28 18 30 39 27 47Q36 64 28 66Q36 79 26 81Q26 93 14 90Q0 89 1 69L-9 65Z',low,edge)
  return
 }
 path('M-28 41Q-27 14 3 14Q30 14 29 41Q29 50 27 55Q36 61 30 67Q36 75 26 80Q29 89 19 90Q9 94 0 89Q-23 95 -27 84Q-31 81 -27 77Q-36 68 -28 64Q-34 52 -28 41Z',s.back?hair:low,edge)
 if(s.back){
  paint('M-28 41Q-22 62 1 58Q26 58 28 39Q28 56 20 58Q34 64 24 71Q20 64 16 65Q7 70 3 87Q0 86 -1 78Q-10 62 -21 68Q-35 65 -27 57Z',low)
  line('M-13 32Q-11 46 0 51Q12 45 14 31M-28 64Q-20 69 -17 75M19 69Q25 70 29 67',edge)
  at(-21,37,()=>pin(g))
 }
}
function pin(g){
 g.path('M-4 -11L3 -6L2 -3L9 0L9 6L4 9L3 3L-4 1L-3 -4Z',gold,plum,1.23)
}
function fringe(g,s){
 const {at,path,paint,line,dot}=g
 if(!s.back&&s.side){
  path('M-23 38Q-30 41 -32 35Q-27 35 -25 25Q-23 13 -4 12Q11 9 22 22Q36 40 25 63Q18 71 7 65Q13 64 11 52Q6 64 -6 61Q0 58 -4 49Q-6 40 -6 34Q-13 39 -23 38Z',hair,edge,1.59)
  paint('M-23 31Q-12 31 -7 21Q-4 34 -1 39Q7 50 7 37Q13 52 4 58Q-4 63 -1 58Q-7 40 -5 34Q-19 41 -27 35Z',low)
  line('M-5 21Q-4 28 -6 34M10 31Q17 45 11 52',edge)
  at(11,36,()=>pin(g),-13)
 }else if(!s.back){
  path('M-28 42Q-33 46 -36 42Q-30 40 -29 32C-28 15 -11 10 3 11Q28 10 29 39Q31 51 24 57Q27 67 14 67Q17 61 15 57Q23 54 21 45Q17 38 19 31Q11 37 -3 36L1 32Q-8 38 -21 36Q-16 44 -23 48Q-20 49 -23 56Q-23 63 -17 64Q-31 69 -29 52Z',hair,edge,1.54)
  paint('M-25 33Q-4 33 3 23Q8 26 4 30Q12 31 20 23Q24 32 23 41Q19 39 20 30Q15 35 -1 35L5 31Q-5 36 -20 35Q-23 41 -24 43Z',low)
  line('M-13 20Q-12 28 -24 35M6 19Q10 27 1 32M18 27L19 31M-28 48Q-24 47 -23 45',edge,1.02)
  at(24,36,()=>pin(g),4)
 }
 path('M-8 14Q-13 12 -11 5Q-10 11 0 12',hair,edge,1.42)
 dot(s.side?-19:-13,22,3.3,1.87,shine)
}
function staff(g){
 const {path,paint,line}=g
 path('M-1 -8L-2 37L2 37L2 -8Z',low,plum,1.36)
 g.at(0,-11,()=>{
 path('M0 -14Q-4 -7 -9 -6L-5 5L1 8L8 1L6 -2L0 2L-4 -3Z',gold)
 path('M2 -11L6 -5L2 -1L-1 -5Z','ffa983',plum,1.1)
 })
}
module.exports=function gabia(g,s){
 const {at,path,line,dot}=g
 const {back,side,gesture}=s
 boots(g,s,'916056','6a413a',honey)
 at(0,s.lift,()=>{
  if(!back)backHair(g,s)
  dress(g,s,coat,gold,low,'long')
  if(!back){
   path('M-13 59L8 84L11 76L-5 56Z',hair)
   line('M-16 96L-5 79L11 95M-9 96L-4 89L3 97',gold,2.16)
   pendant(g,side?-10:-2,62,3.6)
   if(!side)arm(g,-13,65,gesture?-5:-17,gesture?72:81,coat,gold)
   face(g,s)
   fringe(g,s)
  }
  const x=side?-27:back?-30:30,y=gesture?69:77
  at(x,y,()=>staff(g),side?-13:back?-16:16,1.02)
  arm(g,side?0:back?-13:13,64,x,y,coat,gold)
  if(back){backHair(g,s);fringe(g,s)}
 })
}
