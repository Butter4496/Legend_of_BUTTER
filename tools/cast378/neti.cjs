'use strict'
const {cream,skin,honey}=require('./brush.cjs')
const {NETI_ARC,NETI_GLOVES}=require('../../worldtree-cast-grips.js')
const {face}=require('./face.cjs')
const {boots,arm,pendant}=require('./outfit.cjs')
const {wave}=require('./locks.cjs')
const hair='ed7463/c7424b',red='ad3c48',shade='853246',navy='394666',slate='5b7895',light='9ce3ef',ink='503347'
function horn(g){
 g.path('M8 5Q-5 11 -8 1Q-11 -8 2 -17Q-1 -4 7 -2Z',navy,ink,1.6)
 g.paint('M-7 1Q-10 -6 1 -15Q-6 -5 0 4Q-5 4 -7 1Z',slate)
 g.paint('M-6.92 -5.28Q-6.57 -8.75 -1.36 -13.86Q-4.84 -9.91 -6.92 -5.28ZM-4.86 .4Q-2.69 2.15 -1.81 1.29Q-2.86 2.99 -4.86 .4Z','a8c7e5')
}
function flight(g){
 g.path('M1 -1Q-20 -15 -24 13Q-16 4 -12 12Q-7 5 -2 11Z',navy,ink,1.64)
 g.paint('M-4 .2Q-16 -7 -20 8L-12 7Q-9 6 -4 7Z','ffdabb')
 g.line('M-11 0L-12 8',navy,1.3)
 g.paint('M-18.86 5.29Q-14.06 -8.35 -3.14 -2.38L-4.64 .59Q-12.68 -4.7 -18.86 5.29Z',slate)
 g.paint('M-11.6 6.19Q-8.72 2.64 -6.43 1.7L-10.26 .06Z','efa38b')
}
function fall(g,s){
 const {path,paint,line}=g
 if(s.side){
  path('M-16 32Q-2 3 22 21Q31 27 30 51Q28 63 36 69Q34 75 28 72Q38 79 32 89Q30 84 25 84L16 82Q5 91 -1 84Q5 81 -3 66L-16 63Z',hair)
  paint('M3 34Q23 42 19 54Q9 68 26 80Q23 77 16 81Q7 87 1 85Z',red)
  wave(g,24.89,29,-5,9.5,53,'af3744',shade,'ffa79180')
  paint('M24.88 67.41Q29.14 76.44 33.86 77.26Q24.16 74.56 17.13 81.33Q22.82 72.88 24.88 67.41Z',shade+'7e')
 }else{
  path('M-29 33C-26 3 29 4 29 38Q26 63 34 67Q41 69 39 64Q46 74 30 77Q37 84 30 89Q32 81 18 84Q7 90 0 85Q-10 91 -22 83Q-31 83 -30 89Q-37 86 -30 76Q-41 76 -38 64Q-35 71 -31 64Q-27 55 -29 33Z',s.back?hair:red)
  if(s.back){
   paint('M-25.63 37.31Q-10.11 56.81 2.19 50.31Q23.46 56.4 27 41.48Q24.55 58.81 29 67.86Q17.36 65.38 17.12 75.27Q11.37 71.15 2.71 79Q-5.97 68 -15.58 74.35Z','ae3c49bc')
   wave(g,-2.89,33,.41,10,51.91,'b43143',shade,'ff9a835f')
   g.glint(-12.41,17.29,-12,.9,'fff5c993')
   g.glint(2.92,16.63,7,.7,'fff4ca75')
  }
  g.both(()=>{
   wave(g,-20.28,35,-2,10,49.32,s.back?'b92f40':'8a3042',shade,'f4917958')
   paint('M-27.19 54.03C-25.14 72.64 -34.04 75.26 -37.6 69.95Q-32.51 71.02 -31.09 67.68Q-28.47 60.55 -27.19 54.03ZM-27.49 72.61C-24.01 78.85 -33 79.56 -29.11 83.47Q-23.03 80.75 -15.46 82.93Q-23.47 76.74 -27.49 72.61Z','fd846c96')
  })
 }
}
function cap(g,s){
 const {at,path,line,paint,dot,both}=g
 const {side,back}=s
 if(side){
  path('M-23 36Q-31 31 -21 21Q-14 8 8 14Q26 18 26 42Q24 57 13 59Q18 56 14 47Q17 63 3 64Q-8 64 -9 57Q-3 60 -3 50Q-2 43 -8 37L-9 33Q-17 36 -23 36Z',hair)
  paint('M-23 30Q-15 34 -10 28Q.2 34 .3 49Q1 58 -5 60Q6 65 12 56Q11 61 4 63Q-6 63 -7 59Q-2 60 -3 47Q-4 36 -10 32Q-14 36 -23 35Z',shade)
  line('M-9 22L-8 35M10 32L14 47',shade,1.18)
  wave(g,3.29,31,-2.17,7.87,32.23,'cf4547',shade,'ff987d92')
 }else if(!back){
  path('M-22 55Q-33 57 -33 49Q-29 51 -29 37Q-28 8 0 12Q30 10 29 38Q29 55 33 52Q32 60 18 55Q22 67 32 59Q30 69 19 67Q14 67 11 57Q25 55 19 37Q8 38 0 32Q-6 38 -17 36Q-21 40 -20 47Q-22 55 -12 57Q-13 66 -23 66Q-31 65 -31 59Q-28 64 -22 55Z',hair)
  paint('M-19 27Q-13 35 -2 27Q12 35 20 29Q22 31 22 40L18 35Q8 38 0 31Q-7 36 -18 35L-22 43Z',red)
  line('M1 24L0 32M-13 31Q-8 33 -3 30',shade)
  both(()=>{
   paint('M-24.06 32.19C-21.76 39.03 -24.23 52.74 -31.12 50.32Q-29.39 54.29 -21.26 53.48Q-24.53 56.11 -22.32 58.32Q-15.63 56.17 -17.18 61.06Q-14.21 60.63 -13.63 57.52Q-22.38 54.94 -20.95 45.84Z',shade+'97')
   paint('M-15.66 28.74Q-11.68 24.75 -4.26 26.19Q-11.39 26.23 -14.73 31.45Z','ffb488a2')
   line('M-25.12 42.59Q-24.86 48.47 -27.58 50.12','ff967a',1.24)
  })
  g.glint(-10.44,27.56,-11,.67,'fff3bd91')
 }
 const lens=()=>{
  dot(0,0,8.1,7.43,honey,ink,1.38)
  dot(0,0,5.94,5.46,'242843/467697',ink,1.08)
  paint('M-5.13 -.65Q-4.76 -4.56 .84 -4.79L2.68 -4.05L-4.16 1.03Z','8ad9ec')
  paint('M-2.78 3.11L3.64 -3.04L4.38 -1.48Z','b1e8e9')
  paint('M-6.7 -.64Q-5.32 -6.44 1.27 -6.79L4.31 -5.6Q-4.2 -6.81 -6.7 -.64Z',cream)
 }
 if(side){
  path('M-16 17Q3 10 28 31L28 36Q3 21 -16 25Z',navy,ink)
  at(-23,20,lens,-14,.57,1)
  at(-12,16,lens)
  at(9,34,()=>horn(g),-14,1.15)
 }else{
  path(back?'M-28 22Q1 31 28 22L29 29Q0 39 -29 29Z':'M-30 24Q0 7 30 24L29 28Q-1 18 -30 30Z',navy,ink)
  if(!back)both(()=>at(-9,17,lens))
  else path('M-4 27Q-.32 27.48 4 27L4.1 33.32L-4.12 33.27Z',honey,ink,1.03)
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
  at(x,y,()=>path('M6 -3.84Q10.78 -4.85 13 -4.32L15 4.24Q12.34 7.84 7.09 7.15Z',slate,ink,1.24),0,-sign,1)
 }else g.both(()=>{
  arm(g,-15,64,-15,y+1,navy,slate,skin)
  at(-12,y,()=>{
   path('M-6 -3Q-10 4 -4 7Q6 10 7 3L5 -3Q2 -9 -1 -7Z',navy,ink,1.36)
   g.paint('M-6.21 -2.5L-3.61 -5.73Q2.66 -7.83 5.74 -2.9L3.95 .02Q.07 -2.6 -5.21 -.42Z',slate)
   line('M-5 .9L-1 .21M-4.8 3.86L-1.15 3.42','7998b6',1.02)
  })
 })
 at(x,y,()=>{
  if(side||back){
   path('M-7 0L-5 -5L6 -7L8 -2L6 6L-6 5Z',navy,ink)
  }else path('M-9 -2Q0 -7 9 -2L9 3L-9 3Z',navy,ink)
  dot(0,0,4.6,4.85,honey,ink)
  g.bead(0,0,3.17,'c3f3ee/6fb0cc',ink)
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
  path('M-10.92 58.16L-5.21 57.81L11.77 73.08L10.15 76.34Q.64 69.6 -10.92 58.16Z',navy,ink,.95)
  path('M6.7 58.33L10.79 60.03Q1.51 70.75 -10.97 76.6L-12.01 72.06Z',slate,ink,1.03)
  path('M-12.81 75.03Q-.14 78.63 12.17 74.88L13.11 79.52Q.41 82.08 -13.13 79.62Z','734c54',ink,1.14)
  g.paint('M-14.07 88.67Q-8.46 90.59 -4.01 90.42L.28 87.01L3.32 90.72L14.15 88.41L15.21 90.55L3.55 93.24L.43 88.98L-3.23 93.34L-14.02 90.66Z','7594b6')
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
