'use strict'
const {cream,skin,pink}=require('./brush.cjs')
const {toes,paw}=require('./foes.cjs')
const hair='78516a/472c47',ink='4c2b37',edge='692f49',violet='633958',trim='cc96a2'
function bobcut(g,s){
 const {at,path,line,paint,dot}=g
 if(s.back){
  path('M-20 4Q-26 -8 -11 -14Q2 -22 15 -12Q25 -.5 22 8L26 12L19 11L17 15Q9 13 5 17Q-1 13 -8 16L-15 12L-20 13L-18 9Q-25 13 -26 10Z',hair,ink,1.58)
  line('M-13 4L-9 12M8 2L12 9',ink)
 }else{
  at(s.side?-5:0,1,()=>{
   path('M-17 -4Q-20 15 -.2 15Q20 15 17 -5Z',skin)
   if(s.side)dot(-6,8,4.6,2.91,pink)
   else g.both(()=>dot(-10,8,4.72,2.94,pink))
   at(s.side?-12:0,8,()=>line(s.hurt?'M-2 1Q0 -2 2 .6':s.wind?'M-2 .2H2':'M-3 0Q-2 2 0 0Q2 2 3 0',edge,1.25))
  })
  path(s.side?'M-22 6Q-28 3 -21 -9Q-17 -17 -1 -16Q13 -21 21 -10Q26 3 20 8Q22 13 25 12Q23 16 18 13L17 18L9 13Q5 19 -3 13Q2 11 -4 6L-10 5L-8 3Q-12 7 -22 6Z':'M-19 12Q-26 5 -22 -5Q-28 -2 -28 -7Q-21 -6 -18 -12Q-10 -21 2 -17Q18 -21 23 -6Q24 -3 27 -5Q26 1 23 0Q25 11 17 16L15 10L11 14Q13 11 13 6L3 6L5 4Q-1 8 -13 5L-14 13Q-16 14 -19 10Z',hair,ink,1.47)
  paint('M-16 -1Q-9 2 -4 -.5L3 -1L1 4L-13 4Z',ink)
  line('M-13 -6L-10 3M1 -7L4 4M10 -4L13 4',ink,1.1)
 }
 path('M-3 -16Q-3 -26 6 -24Q1 -22 1 -16',hair,ink)
 dot(-12,-11,2.72,1.24,'b47d8e')
}
module.exports=function raider(g,s){
 const {at,path,dot,line,paint}=g,{side,back,attack,wind,slip,bob,tilt}=s
 toes(g,s,violet,trim,7.04,.84)
 at(slip,-21+bob,()=>{
  const h=side?(attack?-21:wind?-19:-14):wind?-20:-12,k=wind?-6:attack?0:3
  function tool(){
   at(h,k,()=>{
    path('M-1.8 -19L-1.8 14L1.8 14L1.8 -19Z','c28062',ink,1.13)
    path('M1 -17L-9 -19L-13 -23Q-22 -13 -13 -4L-8 -8L1 -10Z','f2e0ce/b9abbd',ink,1.34)
    line('M-12 -20Q-16 -14 -12 -8',cream,2)
    path('M-4 -18L4 -18L4 -9L-3 -9Z',violet,ink,1.07)
   },attack?-97:wind?-20:-46,.87,.87)
  }
  if(back)g.mirror(tool)
  path('M-11 -10L11 -10Q10 2 18 11Q0 17 -18 11Q-11 0 -11 -10Z',violet,ink)
  line('M-14 9Q0 13 14 9M-11 0H11',trim,2)
  at(side?-3:0,-24,()=>bobcut(g,s),tilt)
  if(back){
   paw(g,11,-4,-h,k,cream,trim,4.58)
   dot(-h,k,4.24,4.13,skin,ink)
  }else{
   if(!side)paw(g,11,-5,14,3,cream,trim,4.61)
   tool()
   paw(g,side?-2:-10,-4,h,k,cream,trim,4.89)
   dot(h,k,4.44,4.19,skin,ink)
  }
 })
}
