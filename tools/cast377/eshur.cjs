'use strict'
const {plum,cream,honey}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,dress,arm,pendant}=require('./outfit.cjs')
const hair='ffadac/e68484',low='c6656f',navy='5f607e',coat='fff3d9',rose='ce8581'
function paper(g){
 const {path,paint}=g
 path('M0 0C0 -10 -13 -16 -16 -13Q-21 -10 -9 -4C-21 -4 -17 5 -7 2Q-3 5 0 0Z',cream)
 paint('M-14 -10Q-9 -5 -4 -5L-1 0Q-13 -4 -14 -10Z','ffdabf')
}
function sweep(g,s){
 const {path,paint,line}=g
 if(s.side){
  path('M-13 29Q-4 9 14 18Q30 22 29 44Q29 79 37 91Q44 99 39 101L33 101Q30 108 21 104L12 104Q4 104 4 95L-8 83Z',hair)
  paint('M11 47Q27 64 20 79L16 88Q21 101 26 101Q6 106 7 90Z',low)
  line('M27 71Q25 84 33 95L33 101',low)
 }else{
  path('M-28 30Q-18 8 6 16Q29 14 29 42Q29 85 36 93L41 97Q41 101 35 101Q28 110 16 102Q5 106 -13 101Q-23 109 -31 101Q-40 103 -38 95Q-28 83 -28 30Z',s.back?hair:low)
  if(s.back){
   paint('M-25 55Q-15 45 1 63Q17 45 26 50Q22 64 10 66Q1 73 -5 90Q-16 64 -24 66Z',low)
   line('M-23 76Q-21 97 -30 100M11 66Q9 83 16 102M-11 53Q-3 59 4 56',low,1.23)
  }
 }
}
function bangs(g,s){
 const {path,paint,line,dot}=g
 if(s.side){
  path('M-22 35Q-28 36 -28 32Q-25 34 -24 27Q-20 11 6 15Q25 16 26 40Q28 59 14 68Q5 74 -6 67Q5 63 3 52Q1 58 -6 57Q-2 49 -6 36Q-19 37 -20 31Z',hair)
  paint('M-19 20Q-21 31 -9 32L-6 27Q8 33 -4 56Q-1 46 -6 35Q-16 37 -20 30Z',low)
  line('M-8 21L-6 36M18 42Q19 58 10 60',low)
 }else{
  path('M-28 35C-26 15 -6 12 3 14Q27 13 29 36Q32 59 17 70Q11 71 10 65Q22 65 19 55Q24 44 17 35Q4 39 0 33Q-11 39 -19 35Q-24 42 -20 53L-18 62Q-13 65 -10 65Q-14 73 -23 67Q-31 58 -28 35Z',hair)
  paint('M-24 32Q-12 37 -6 25Q-7 32 4 30Q15 35 19 28Q23 35 23 44L18 33Q10 39 1 32Q-9 37 -19 34Q-24 43 -24 32Z',low)
  line('M-5 21Q-7 28 0 33M12 30Q19 33 22 30M-21 50Q-25 59 -21 62',plum,1.13)
 }
 dot(-14,24,2.92,1.6,'ffe1c0')
}
function hat(g,s){
 const {at,path,line,paint}=g
 at(s.side?6:2,8,()=>{
  path('M-26 13Q-24 -3 0 -2C18 -3 31 4 28 21Q20 20 17 15Q5 3 -26 13Z',navy)
  line('M-23 8Q-5 -4 22 9','ffdac0',1.57)
  if(!s.back)at(s.side?3:20,13,()=>{
   path('M-5 -1Q-8 -11 -4 -10L-1 -5Q5 -12 7 -8L4 -4Q8 -2 4 2Q-4 6 -5 -1Z',honey)
   g.dot(-.45,-.6,1.7,1.7,plum)
  },6)
 },-1,s.back?-1:1,1)
}
module.exports=function eshur(g,s){
 const {at,path,line,both,dot}=g,{back,side,gesture}=s
 boots(g,s,'664a5c','985d59','fbd79a')
 at(side?-2:0,s.lift,()=>{
  if(!back)sweep(g,s)
  if(!side&&!back)both(()=>at(-26,65,()=>paper(g),gesture?7:0))
  dress(g,s,rose,'b86c64',plum,'pleat')
  path('M-14 58L-8 54L12 58L14 75L1 76L-1 73L-4 76L-14 75Z',coat)
  path('M-10 56L0 66L10 56Z',navy)
  pendant(g,side?-9:0,64,3.8)
  if(!side&&!back){
   arm(g,13,64,23,81,coat,rose)
   line('M-7 59L17 80','a45851',2.1)
   path('M11 80L23 77L24 87L13 89Z','aa635c')
   dot(18,83,2,2,honey)
  }
  if(back)sweep(g,s)
  else{face(g,s);bangs(g,s)}
  hat(g,s)
  if(side)at(18,66,()=>paper(g),0,-1,1)
  if(back)both(()=>at(-21,66,()=>paper(g)))
  else{
   const x=side?-22:-25,y=gesture?64:76
   at(x,y,()=>{
    path('M-24 -5L0 -1L4 -1L4 2L-23 -2Z','9f6850',plum,1.21)
   },gesture?18:-6)
   arm(g,side?0:-14,64,x,y,coat,rose)
  }
 })
}
