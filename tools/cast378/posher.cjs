'use strict'
const {plum,cream,skin,snow}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,dress,arm,pendant,grip}=require('./outfit.cjs')
const {wave}=require('./locks.cjs')
const hair='ffdddc/f39eb5',rose='df7e96',hat='965967/613d50',trim='ac7281',fabric='805367/583448',wine='603347',ink='633744'
function locks(g,s){
 const {path,paint,line}=g
 if(s.side){
  path('M-18 30C-12 6 21 13 28 31Q31 63 36 81C44 95 33 102 25 100Q23 108 10 102Q4 99 5 84L-10 90Z',hair)
  paint('M3 46L21 51Q25 66 20 74Q16 89 24 96Q28 105 15 103Q22 99 12 94L-2 87Z',rose)
  wave(g,24.43,41,-5,11,61.21,'dc7488','b84a6c')
  wave(g,16.66,57,0,8,43,rose,'ac5770','ffe2c574')
  line('M26 49Q23 69 32 84Q34 98 25 100',wine,1.01)
 }else{
  path('M-27 39Q-22 10 0 14Q28 13 28 37Q30 64 36 80Q43 97 29 100Q21 107 18 100Q14 107 6 102L0 102Q-14 107 -20 100Q-23 106 -31 101Q-41 96 -35 75Q-27 56 -27 39Z',s.back?hair:'ed95a6')
  if(s.back){
   paint('M-28 44Q-21.42 49.71 -14.75 49.32Q-.86 57.24 4.54 53.06Q12.12 47.2 28 43Q25.86 48.1 21.63 52.71Q17.3 63.18 6.73 69.78Q10.98 57.48 -3.78 63.02Q-13.56 64.67 -18.11 71.9Q-17.63 51.9 -28 44Z','eb96aa')
   g.both(()=>{wave(g,-16.73,27,.32,8,70,'e88b9d','c96277')
    wave(g,-23,61,7,8,39,'ea8292','bc5e6b')
    paint('M-27.53 33.84Q-19.64 24.13 -11.14 28.36Q-21.76 28.8 -26.51 51.81Z','ffedecd5')
   })
   wave(g,3.08,37,-3.71,10,64,rose,'b66070')
   g.glint(-12.22,35,-11,1.3,'fff4e699')
   line('M-19 60Q-24 71 -21 79Q-18 92 -20 100M23 69Q26 77 19 90L18 100M6 88L6 102',rose,1.05)
  }else{
   paint('M-26 43Q-22 67 -34 84Q-38 91 -29 99Q-25 91 -27 88L24 89Q21 96 28 99L30 95Q36 86 24 52Z','c87586')
   g.both(()=>{
    paint('M-24.64 64.03C-24.93 71.51 -32.45 87.61 -31.73 92.94Q-34.56 87.6 -28.34 66.26Q-27.14 85.98 -25.36 89.99Q-23.97 72.38 -24.64 64.03Z','ffaebe')
    wave(g,-23.96,68,-1.26,6,32,'af5c70','924154','ffc0b271')
    paint('M-31.74 71.77Q-31.84 76.06 -33.16 81.31Q-33.08 88.39 -33.78 90.88Q-36.77 84.73 -31.74 71.77Z','ffdabacf')
   })
  }
 }
}
function bangs(g,s){
 const {path,paint,line,dot}=g
 if(s.side){
  path('M-22 37Q-28 41 -30 37Q-24 37 -24 27Q-22 13 -5 16Q23 11 29 34Q32 57 19 70L14 65Q16 78 -4 77Q5 70 1 59Q-1 65 -10 61Q-3 59 -6 46L-9 34Q-17 38 -22 37Z',hair)
  paint('M-24 32L-11 30Q-14 24 -12 22Q2 32 1 50Q0 56 -5 59Q-2 41 -9 32Q-21 38 -25 36Z',rose)
  line('M-10 26Q-3 37 -8 39M7 29Q14 52 1 59',ink,1.1)
  wave(g,16.8,24,6,9.61,51,rose,'b75067')
  wave(g,24.71,35,5,5.7,34,rose,'ba5f70')
 }else{
  path('M-24 54Q-32 57 -35 51Q-29 52 -29 37C-25 9 22 7 28 30Q29 50 35 51Q35 57 25 55Q28 74 18 79Q24 64 15 58Q25 53 19 35Q6 39 -5 35Q-11 38 -19 35Q-19 43 -22 49Q-24 63 -13 59Q-13 63 -18 66Q-13 74 -21 79Q-19 71 -25 66Q-27 62 -24 54Z',hair)
  paint('M-19 27Q-16 34 -8 33L-8 25Q3 33 21 32Q19 47 25 53Q30 56 33 52Q23 52 23 41Q26 53 18 58Q23 49 20 34Q8 38 -5 34Q-17 36 -19 34Q-19 47 -26 50Z',rose)
  line('M-8 25Q-8 33 -5 35M2 21Q-5 26 2 29M-26 48L-23 52',ink,1.04)
  paint('M-25.67 40Q-26.4 53.05 -30.76 52.63Q-26.54 54.78 -24.18 48.82Q-24.89 60.21 -16.69 61.31Q-24.83 64.82 -25.67 54.86Z',rose)
  wave(g,22.33,36,2,6.34,36,'e48698','b85e6b')
 }
 g.glint(-11,26,-8,1.18,snow)
}
function bonnet(g,s){
 const {at,path,paint,line,bead}=g
 at(s.side?0:2,0,()=>{
  path('M-36 26Q-35 8 -11 10Q-4 9 8 6Q30 1 35 13Q36 21 32 27Q31 40 43 45Q38 56 24 49Q20 32 9 24Q-5 14 -21 22Q-27 27 -30 41Q-37 40 -36 26Z',hat,ink,1.72)
  paint('M-34 26Q-31 11 -10 11Q-2 12 10 23Q1 19 -6 18Q-28 16 -30 38Q-34 36 -34 26Z',wine)
  line('M3 10Q14 10 20 25M20 25Q22 33 31 38M29 20L30 27','bc7f86',1.1)
  paint('M-35 26Q-35 12 -18 10.8Q-30.88 15.72 -32.97 30.05ZM10.56 6.7Q31 1.61 33.03 11.95Q26.04 4.24 15.15 8.21Z','fccbca60')
  paint('M25.64 24.62Q25.18 43.97 41.39 45.71Q34.16 54.15 24.39 48.69Q33.54 50.19 33.52 46.34Q22.17 37.04 25.64 24.62Z','47243a89')
  at(s.side?11:24,15,()=>{
   path('M-8.31 -4.83Q-4.66 -5.57 -.91 -.74L3 -5.51Q7.4 -7.47 7.36 -.73L6.23 3.29Q2.1 3.64 .05 1.31Q-2.82 5.02 -7.99 5.07Q-10.56 1.33 -8.31 -4.83Z','8c4557/55283e',ink,1.14)
   line('M-6.47 -.98L-2.1 .71M2.11 -.44L5.86 -2.11','cb8293',1.12)
   bead(.2,.4,3.6,'fc887f')
  })
 },s.walk?s.wind*-1.5:0,s.back?-1:1,1)
}
// In the rescue walk the forward handle is drawn by reliefCart. The
// contact pixels on the 160 square are (53,85/80/86/80) facing left.
function push(g,s){
 const {at,path,paint,line,dot}=g
 if(s.side){
  const y=[71,66,72,66][s.row]-s.lift
  at(0,y,()=>{
   path('M-22 -4Q-15.08 -1.31 -5 -6.14Q4.32 -11.38 6.39 -3.17Q10 8 -5 7Q-12.49 8.4 -22 5Z',fabric)
   paint('M-21 2.39Q-6.12 6.3 6.2 .06Q6.51 9 -21 4.54Z','472538')
   line('M-15 -2.23Q-12.43 1.34 -14.83 5.43M-8.02 -4.59Q-5.5 -1.61 -4.36 -1.54',trim,1.08)
   path('M-26 -5Q-29 1 -26 5L-20 5L-20 -5Z',cream)
   grip(g,-27,0,78,'fff1de',1.05)
  })
 }else if(!s.back){
  g.both(()=>at(-14,68-s.lift,()=>{
   path('M-6 -4Q-4 -11 5 -6Q10 .4 4 6Q-8 9 -6 -4Z',fabric)
   grip(g,0,0,90,'fff5eb',1.02)
  }))
 }
}
module.exports=function posher(g,s){
 const {path,at,line,dot}=g,{side,back,gesture,walk}=s
 boots(g,s,wine,'a76466',trim)
 at(0,s.lift,()=>{
  if(!back)locks(g,s)
  dress(g,s,fabric,trim,wine,'long')
  if(!back){
   path('M-16 59Q-11 54 11 56L17 65L10 68L0 62L-10 69L-17 64Z',cream)
   line('M-3 75L-10 101',wine,1.33)
   if(!side)for(let i=0;i<2;i++)g.bead(-2-i*1.34,84+i*6.73,1.37,'f8ba93',ink)
   pendant(g,side?-9:0,63,3.5,'f2b967')
   face(g,s)
   bangs(g,s)
   if(walk)push(g,s)
   else{
    if(!side)arm(g,-12,66,gesture?-19:4,gesture?80:73,fabric,trim)
    arm(g,side?1:12,66,side?-20:gesture?1:-4,gesture?63:75,fabric,trim)
   }
  }else locks(g,s)
  bonnet(g,s)
 })
}
