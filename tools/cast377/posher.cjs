'use strict'
const {plum,cream,skin,snow}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,dress,arm,pendant}=require('./outfit.cjs')
const hair='ffdddc/f39eb5',rose='df7e96',hat='965967/613d50',trim='ac7281',fabric='724859',wine='603347',ink='633744'
function locks(g,s){
 const {path,paint,line}=g
 if(s.side){
  path('M-18 30C-12 6 21 13 28 31Q31 63 36 81C44 95 33 102 25 100Q23 108 10 102Q4 99 5 84L-10 90Z',hair)
  paint('M3 46L21 51Q25 66 20 74Q16 89 24 96Q28 105 15 103Q22 99 12 94L-2 87Z',rose)
  line('M26 49Q23 69 32 84Q34 98 25 100',wine,1.01)
 }else{
  path('M-27 39Q-22 10 0 14Q28 13 28 37Q30 64 36 80Q43 97 29 100Q21 107 18 100Q14 107 6 102L0 102Q-14 107 -20 100Q-23 106 -31 101Q-41 96 -35 75Q-27 56 -27 39Z',s.back?hair:'ed95a6')
  if(s.back){
   paint('M-28 50Q-12 46 1 55Q4 50 28 48Q15 54 15 69Q-2 56 -20 68Z',rose)
   line('M-19 60Q-24 71 -21 79Q-18 92 -20 100M23 69Q26 77 19 90L18 100M6 88L6 102',rose,1.05)
  }else paint('M-26 43Q-22 67 -34 84Q-38 91 -29 99Q-25 91 -27 88L24 89Q21 96 28 99L30 95Q36 86 24 52Z','cb7887')
 }
}
function bangs(g,s){
 const {path,paint,line,dot}=g
 if(s.side){
  path('M-22 37Q-28 41 -30 37Q-24 37 -24 27Q-22 13 -5 16Q23 11 29 34Q32 57 19 70L14 65Q16 78 -4 77Q5 70 1 59Q-1 65 -10 61Q-3 59 -6 46L-9 34Q-17 38 -22 37Z',hair)
  paint('M-24 32L-11 30Q-14 24 -12 22Q2 32 1 50Q0 56 -5 59Q-2 41 -9 32Q-21 38 -25 36Z',rose)
  line('M-10 26Q-3 37 -8 39M7 29Q14 52 1 59',ink,1.1)
 }else{
  path('M-24 54Q-32 57 -35 51Q-29 52 -29 37C-25 9 22 7 28 30Q29 50 35 51Q35 57 25 55Q28 74 18 79Q24 64 15 58Q25 53 19 35Q6 39 -5 35Q-11 38 -19 35Q-19 43 -22 49Q-24 63 -13 59Q-13 63 -18 66Q-13 74 -21 79Q-19 71 -25 66Q-27 62 -24 54Z',hair)
  paint('M-19 27Q-16 34 -8 33L-8 25Q3 33 21 32Q19 47 25 53Q30 56 33 52Q23 52 23 41Q26 53 18 58Q23 49 20 34Q8 38 -5 34Q-17 36 -19 34Q-19 47 -26 50Z',rose)
  line('M-8 25Q-8 33 -5 35M1 21Q-6 25 0 30M13 46L16 39M-26 48L-23 52',ink,1.04)
 }
 dot(-10,26,2.7,1.42,snow)
}
function bonnet(g,s){
 const {at,path,paint,line,bead}=g
 at(s.side?0:2,0,()=>{
  path('M-36 26Q-35 8 -11 10Q-4 9 8 6Q30 1 35 13Q36 21 32 27Q31 40 43 45Q38 56 24 49Q20 32 9 24Q-5 14 -21 22Q-27 27 -30 41Q-37 40 -36 26Z',hat,ink,1.72)
  paint('M-34 26Q-31 11 -10 11Q-2 12 10 23Q1 19 -6 18Q-28 16 -30 38Q-34 36 -34 26Z',wine)
  line('M3 10Q14 10 20 25M20 25Q22 33 31 38M29 20L30 27','bc7f86',1.1)
  at(s.side?11:24,15,()=>{
   path('M-9 -4L-1 -1L4 -6L6 3L0 1L-7 5Z',wine)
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
   path('M-22 -4Q-16 -5 -6 -6L4 -5Q10 8 -5 7L-22 5Z',fabric)
   path('M-26 -5Q-29 1 -26 5L-20 5L-20 -5Z',cream)
   dot(-27,0,4.6,4.6,skin,plum,1.33)
  })
 }else if(!s.back){
  g.both(()=>at(-14,68-s.lift,()=>{
   path('M-6 -4Q-4 -11 5 -6Q10 .4 4 6Q-8 9 -6 -4Z',fabric)
   dot(0,0,4.6,4.8,skin,plum,1.38)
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
