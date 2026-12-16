'use strict'
const {plum,cream,snow,honey}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,dress,arm,pendant,skull,grip}=require('./outfit.cjs')
const {wave}=require('./locks.cjs')
const hair='fff5eb/d9c5d1',low='c4abbc',ink='614052',ribbon='a77084',cloak='865e70/664859',frost='bfe5e7'
function lock(g,s){
 const {path,paint,line}=g
 if(s.side){
  path('M-16 26Q19 -8 29 33Q26 51 36 54Q42 55 40 51Q45 56 39 61Q36 63 33 62Q35 72 45 72Q43 78 39 78Q48 87 41 92Q42 86 35 85Q37 93 30 97Q19 104 14 98L3 102L-12 84Z',hair,ink)
  paint('M6 55Q24 49 35 61Q25 63 35 76Q22 74 30 93Q22 99 14 94Q24 94 18 83Z',low)
  paint('M28 81Q34 87 31 94Q29 98 22 99Q32 96 28 81Z',frost)
  wave(g,22.31,36,-7.26,12.2,62.61,low,'b58193')
  paint('M26.88 40.94Q28.66 56.48 39.28 55.39Q32.55 60.88 26.78 54.68Q29.68 66.76 39.41 71.86Q25.04 68.65 26.88 40.94Z','fffff4e4')
  line('M31 69Q31 74 39 78M31 79L35 85',ribbon,1)
 }else{
  const rightBack='M-29 35Q-25 10 1 13Q24 12 29 35Q28 48 31 54Q34 58 35 54Q36 61 29 62Q26 68 29 72Q28 76 25.43 75.68C28.73 85.47 37.6 81.48 38 89.08Q35.59 86.68 31.68 89.13Q35 100 23 98Q18 103 0 101Q-25 105 -31 96Q-37 93 -34 87Q-41 90 -39 95Q-45 92 -42 80L-36 76Q-44 76 -43 69Q-30 71 -34 58Q-44 57 -39 51Q-31 55 -29 35Z'
  path(s.back?rightBack:'M-29 35Q-25 10 1 13Q24 12 29 35Q27 47 34 55Q38 58 41 52Q43 61 35 62Q32 69 44 73Q42 78 38 77Q48 90 39 95Q39 89 34 88Q35 100 23 98Q18 103 0 101Q-25 105 -31 96Q-37 93 -34 87Q-41 90 -39 95Q-45 92 -42 80L-36 76Q-44 76 -43 69Q-30 71 -34 58Q-44 57 -39 51Q-31 55 -29 35Z',s.back?hair:'cdb3c3',ink,1.63)
  paint('M-41 80Q-35 92 -31 80Q-34 98 -26 96L23 95Q27.1 90.23 23.46 84.17Q25.15 85.59 27.87 89.29Q31.64 94.95 31.92 90.66Q33 99 21 97Q-23 105 -31 95L-33 86L-38 88L-42 84Z',frost)
  g.both(()=>{
   wave(g,-22.87,44,4.39,7.1,53.8,low,'a57486','fff3ea94')
   paint('M-20.19 63.59C-26.8 74.17 -15.57 88.99 -27.61 96.37Q-21.33 92.26 -23.27 79.53Q-24.41 68.95 -20.19 63.59Z','fff6eeee')
  })
  if(!s.back)g.both(()=>{
   paint('M-30.11 66.28Q-28.49 71.41 -37.01 74.31Q-31.16 76.87 -27.9 74Q-35.38 79.71 -35 84.59C-27.45 78.26 -22.42 71.04 -30.11 66.28Z','f6e6e2')
  })
  if(s.back){
   line('M-17 38Q-19 57 1 76Q20 60 22 38M-24 64Q-14 76 -24 91M22 70Q16 86 23 98',ribbon,1.08)
   paint('M-19 48Q-6 64 -2 57L11 51Q10 61 0 75Q-18 61 -19 48Z','c7a4b498')
   wave(g,4.63,30,-1.18,12.37,70,low,'b37a91')
   wave(g,-12.39,29,-2,10.11,71,'c8acbe','a77288')
   g.glint(-9.91,25,-9,1.53,snow)
  }
 }
}
function fringe(g,s){
 const {path,line,paint,at,dot}=g
 if(s.side){
  path('M-22 36Q-30 44 -31 34Q-28 36 -25 30C-15 9 15 4 25 28Q30 42 22 59Q20 65 11 67Q18 56 11 50Q15 68 -5 62Q1 62 -5 49L-7 38L-12 34Q-17 37 -22 36Z',hair,ink)
  paint('M-23 33Q-12 33 -9 24Q-7 42 10 40Q2 42 -3 37Q3 45 7 53L1 61L-2 45L-9 35Q-20 40 -23 33Z',low)
  wave(g,13.14,29,-4.2,7.67,35,low,'945e75')
  line('M-12 34L-9 24M5 31Q11 41 11 50',ink,1)
 }else if(!s.back){
  path('M-25 41Q-31 42 -34 38L-39 35Q-34 36 -30 33Q-19 14 -2 12Q23 7 28 33Q32 49 21 59Q13 68 11 57Q21 52 19 43Q17 38 11 33Q2 37 -9 36L-6 32Q-15 40 -21 39Q-16 45 -28 53L-23 53Q-32 67 -38 54Q-32 55 -25 41Z',hair,ink,1.64)
  paint('M-32 35C-17 35 -8 28 -6 23Q-5 31 -11 34Q-16 39 -25 38Q-31 41 -32 35ZM5 25Q6 33 -5 34Q9 38 12 29Q23 49 26 41Q25 55 14 58Q25 47 12 32Q10 35 -5 35Z',low)
  paint('M-28.08 34.05Q-15.28 29.71 -13.21 23.1Q-21.42 26.28 -28.08 34.05ZM4.31 23.91Q6.22 31.18 -2.81 32Q6.23 33.22 9.89 26.82Z','ffffffcf')
  line('M-6 32L0 24M11 33L13 28M-24 40Q-21 48 -30 50',ribbon)
 }
 path('M-10 17Q-4 4 8 11Q0 11 -2 15',hair,ink,1.15)
 g.glint(-12.18,24.14,-9,1.09,'ffffff')
 at(s.side?10:s.back?-24:21,22,()=>{
  for(let i=3;i>0;i--)at(i*2,i*7,()=>{path('M-3 0Q-4 5 1 8Q7 4 4 0Z',hair,ink,1.06);paint('M-2.39 2.17Q1.59 5.67 3.89 2.45L1.08 7.14Z',low)})
  skull(g,0,0,.93)
 },0,s.back?-1:1,1)
}
function crescent(g,s,x,y){
 const {path,paint,at,bead}=g
 const a=s.cast?156:24+s.wind*3
 at(x,y,()=>{
  at(0,0,()=>{
   path('M-1.8 -20L-1.7 28L1.7 28L1.7 -20Z','885f6a',ink)
   g.line('M-.95 -17L-.88 25','e0a894',.83)
   path('M-4 -20L0 -26L4 -20L1 -17L-2 -17Z',honey,ink,1.19)
   if(s.cast)at(0,29,()=>{
    path('M5 -4C-10 -13 -26 -3 -29 15Q-17 2 -1 5L5 3Z','f6ebfa/9a89b0',ink)
    paint('M-23 8Q-14 -1 -1 .6L1 3Q-15 1 -23 8Z',frost)
   },-a)
   else{
    path('M1 25Q-20 24 -22 49Q-17 36 1 35L6 34L5 26Z','f6ebfa/9a89b0',ink)
    paint('M-17 39Q-10 29 2 30L1 33Q-10 34 -17 39Z',frost)
   }
   bead(0,29,3.75,frost)
  },a)
 },0,s.back?-1:1,1)
}
module.exports=function shady(g,s){
 const {side,back,cast,wind}=s
 const {path,at,line}=g
 const x=side?cast?-28:-21:back?34:-22,y=(cast?69:78)+wind*2
 boots(g,s,'674954','a5747d','eed2c5')
 at(0,s.lift,()=>{
  if(!back)lock(g,s)
  dress(g,s,cloak,'ffddd3',cream)
  if(!back){
   if(!side)arm(g,13,65,cast?-3:17,cast?72:82,snow,low,snow)
   path('M-11 60L-2 68L11 60L8 57L-9 56Z',snow)
   pendant(g,side?-8:0,62,3.43,'95e0e4')
   line('M-12 75Q1 79 12 75',ribbon,1.65)
   face(g,s)
   fringe(g,s)
  }
  arm(g,side?-1:back?13:-13,65,x,y,snow,low,snow)
  crescent(g,s,x,y)
  grip(g,x,y,cast?-18:17,snow,.99)
  if(back){lock(g,s);fringe(g,s)}
 })
}
