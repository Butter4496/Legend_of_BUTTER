'use strict'
const {cream,skin,pink}=require('./brush.cjs')
const {toes,paw}=require('./foes.cjs')
const {grip}=require('./outfit.cjs')
const hair='956680/472d4b',ink='4c2b37',edge='692f49',violet='633958',trim='cc96a2'
function bobcut(g,s){
 const {at,path,line,paint,dot}=g
 if(s.back){
  path('M-20 4Q-26 -8 -11 -14Q2 -22 15 -12Q25 -.5 22 8L26 12L19 11L17 15Q9 13 5 17Q-1 13 -8 16L-15 12L-20 13L-18 9Q-25 13 -26 10Z',hair,ink,1.58)
  g.both(()=>{
   paint('M-14.34 -10.11Q-21.17 -.27 -16.21 9.09L-18.68 9.03Q-16.3 12.04 -14.04 11.37L-7.69 14.52L-9.69 11.87Q-4.31 14.34 0 13.81Q-9.37 10.2 -10.41 1.42Q-11.78 6.14 -9.27 9.21Q-17.61 5.01 -14.34 -10.11Z','35233782')
   paint('M-16.24 -12.12Q-3.04 -14.63 -10.91 -9.28Q-16.07 -8.79 -18.66 -4.31Z','ba819074')
  })
  line('M-14 3Q-13.65 10 -9 12M8 2Q7.34 5 12 9',ink)
 }else{
  at(s.side?-5:0,1,()=>{
   path('M-17 -4Q-20 15 -.2 15Q20 15 17 -5Z',skin)
   if(s.side)dot(-6,8,4.6,2.91,pink)
   else g.both(()=>dot(-10,8,4.72,2.94,pink))
   at(s.side?-12:0,8,()=>line(s.hurt?'M-2 1Q0 -2 2 .6':s.wind?'M-2 .2H2':'M-3 0Q-2 2 0 0Q2 2 3 0',edge,1.25))
  })
  path(s.side?'M-22 6Q-28 3 -21 -9Q-17 -17 -1 -16Q13 -21 21 -10Q26 3 20 8Q22 13 25 12Q23 16 18 13L17 18L9 13Q5 19 -3 13Q2 11 -4 6L-10 5L-8 3Q-12 7 -22 6Z':'M-19 12Q-26 5 -22 -5Q-28 -2 -28 -7Q-21 -6 -18 -12Q-10 -21 2 -17Q18 -21 23 -6Q24 -3 27 -5Q26 1 23 0Q25 11 17 16L15 10L11 14Q13 11 13 6L3 6L5 4Q-1 8 -13 5L-14 13Q-16 14 -19 10Z',hair,ink,1.47)
  paint('M-16 -1Q-9 2 -4 -.5L3 -1L1 4L-13 4Z',ink)
  line('M-13 -6Q-12.87 .04 -8.94 3.65M1 -7Q2.1 1.71 5.17 4.02M10 -4Q10.25 1.39 13 4',ink,1.1)
  paint('M-20.26 -4.22Q-15.57 1.71 -10.76 2.19Q-3.62 4.25 4.11 1.81Q8.29 2.8 13.07 .52Q19.24 .28 22.61 -5.81L19.97 7.23L19.26 3.89Q17.27 7.51 16.71 11.96Q12.87 9.36 12.12 5.82L-2.45 4.17L-15.71 5.41Q-17.92 2.3 -20.26 -4.22Z','2d1a367f')
  paint('M-22.72 .43Q-18.32 4.02 -15.03 4.64Q-16.64 5.86 -18.42 8.73Q-21.02 6.1 -22.72 .43Z','b6738889')
 }
 path('M-3 -16Q-3 -26 6 -24Q1 -22 1 -16',hair,ink)
 g.glint(-10.93,-10.22,-16,1.12,'e1a6a7a6')
 g.glint(3.69,-10.63,8,.67,'e5b6ac7c')
}
module.exports=function raider(g,s){
 const {at,path,dot,line,paint}=g,{side,back,attack,wind,slip,bob,tilt}=s
 toes(g,s,violet,trim,7.04,.84)
 at(slip,-21+bob,()=>{
  const h=side?(attack?-21:wind?-28:-16):wind?-20:-12,k=wind?(side?-3:-6):attack?0:3
  function tool(){
   at(h,k,()=>{
    path('M-1.8 -19L-1.8 14L1.8 14L1.8 -19Z','c28062',ink,1.13)
    path('M1 -17L-9 -19L-13 -23Q-22 -13 -13 -4L-8 -8L1 -10Z','f2e0ce/b9abbd',ink,1.34)
    line('M-12 -20Q-16 -14 -12 -8',cream,2)
    path('M-4 -18L4 -18L4 -9L-3 -9Z',violet,ink,1.07)
    g.bead(-.52,-13.37,1.89,'f6b67c',ink)
    line('M-.62 8L-.62 11.74','f6c78a',1.26)
   },attack?-97:wind?(side?-38:-20):-46,.87,.87)
  }
  if(back)g.mirror(tool)
  path('M-11 -10L11 -10Q10 2 18 11Q0 17 -18 11Q-11 0 -11 -10Z',violet,ink)
  path('M-14.56 6.97Q-10.6 9.33 -7.74 7.12Q-3.13 10.12 .4 7.49Q5.32 9.83 8.33 6.71Q11.51 8.93 14.16 6.67L16.07 10.11Q2.14 15.24 -16.07 10.69Z','ffdfcc/bf8b9b',ink,1)
  path('M-11.9 -2.28Q-.08 1.22 12.01 -2.09L12.71 2.34Q.13 5.03 -13.04 2.15Z','986582',ink,1.04)
  if(!side)g.bead(0,1.22,2.84,'f3a878',ink)
  at(side?-3:0,-24,()=>bobcut(g,s),tilt)
  if(back){
   paw(g,11,-4,-h,k,cream,trim,4.58)
   grip(g,-h,k,attack?72:34,skin,.9)
  }else{
   if(!side)paw(g,11,-5,14,3,cream,trim,4.61)
   tool()
   paw(g,side?-2:-10,-4,h,k,cream,trim,4.89)
   grip(g,h,k,attack?-76:-39,skin,.91)
  }
 })
}
