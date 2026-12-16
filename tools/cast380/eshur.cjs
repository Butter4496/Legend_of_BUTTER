'use strict'
const {stage,shoes,hand}=require('./stage.cjs')
const {ink,lip,cheeks,eye,smile}=require('./portrait.cjs')
const {skin}=require('../cast378/brush.cjs')
const hair='ffacac/e97984',wine='8f4650',dark='b74e63',navy='8688a1/54536f',cream='fffaee/ffecd8',gold='ffe598/efa341'
function hat(g,side){
 const {at,path,line,paint}=g
 at(side?1:4,16,()=>{
  path('M-28 5C-29 -11 -11 -13.9 3 -12.6C21 -12 31 -6.5 31 7Q29 16 15 10Q-5 5 -28 5Z',navy,ink,1.57)
  paint('M-24 -1Q-16 -11 1 -10Q-17 -8 -24 -1Z','ccd5eb')
  path('M-28 5Q-9 -8 24 9L21 16Q-6 2 -26 11Z','fff3e1',ink,1.25)
  line('M4 -10Q11 -9 13 -7','ffe9cb99',1.28)
 },side?12:5)
}
function tresses(g,s){
 const {path,paint,line,at,glint}=g
 const {side,back}=s
 at(side?9:1,0,()=>{
  path('M-27 31Q-26 10 4 14C38 15 26 37 34 70Q42 94 46 90Q43 99 32 95C27 106 19 97 12 98C3 102 -2 102 -10 99Q-21 100 -23 94Q-37 98 -42 89Q-35 90 -34 72Q-31 52 -27 31Z',back||side?hair:'ec858b/b74f5f',ink,1.56)
  paint('M-27 40Q-19 47 -15 64L-.34 56L9 71Q24 50 23 37C31 61 21 78 38 91Q28 91 20 74Q16 91 24 97Q11 90 8 80Q8 94 -2 100C4 89 -3 80 -11 81Q-11 96 -31 94Q-19 90 -20 80L-31 90Q-22 54 -27 40Z','b64d6281')
  line('M20 27Q24 38 23 63Q22 88 32 95M-14 44Q-14 75 -25 93M31 71Q34 85 38 87',wine,1.17)
  line('M39 92Q32 90 31 82M-32 77Q-32 87 -36 90M22 96Q30 97 30 94','ffc591',1.92)
  if(back){
   glint(-13,25,-23,1.76)
   glint(14,27,24,1.05)
   path('M-22 24Q-26 67 0 67Q25 66 21 44Q23 71 15 91Q6 97 -5 95Q-11 97 -26 88C-13 86 -23 47 -22 24Z',hair,wine,1.03)
   paint('M-19 39Q-14 70 -21 86L-11 83L-4 91Q-12 73 -1 64Z','c75165a2')
   line('M5 45Q10 77 0 90M13 59Q17 74 10 85','ac505b',1.16)
  }
 },s.mix(1,-2),side?.86:1,1)
}
function wing(g,x,y,r,k=1){
 g.at(x,y,()=>{
  g.path('M0 0Q2 -11 12 -17C23 -21 24 -9 10 -6C23 -8 24 7 9 2Q3 6 0 0Z','fffdfa/ffe0d6',ink,1.32)
  g.paint('M2 -.65Q10 -4 17 -11Q15 -6 7 -4Q13 -3 18 1Q11 .25 8 .44Q1 3 2 -.65Z','f3a49e82')
 },r,k,Math.abs(k))
}
function bangs(g,s){
 const {paint,path,line,glint}=g
 if(s.side){
  path('M-35 32Q-35 11 -5 14Q24 15 24 37Q27 59 17 64Q-2 74 -4 60Q7 67 7 50Q.63 58 -13 55Q-9 51 -11 37C-23 36 -25 31 -25 28Q-26 36 -37 36Z',hair,ink,1.44)
  paint('M-29 22Q-30 34 -35 34Q-25 35 -27 24Q-23 36 -9 33Q.31 42 -7 54Q5 51 10 43Q11 66 -1 63Q22 67 16 33L9 24L2 39L-2 29L-12 24Z','b94762a8')
  line('M-20 24Q-10 38 -8.54 22M-8 28Q-10 33 -18 31M10 30Q16 39 9 54',wine,1.06)
  glint(-27,23,-32,1.17)
  glint(14,31,61,1.59)
 }else{
  path('M-29 48Q-26 39 -24 32Q-34 48 -25 58Q-35 55 -33 46Q-39 26 -22 17Q-9 9 7 14Q30 15 30 35C32 53 19 60 22 70Q12 70 16 57Q28 46 19 34Q11 36 6 32Q-1 37 -10 33Q-17 30 -16 24Q-26 30 -29 48Z',hair,ink,1.5)
  paint('M-31 38Q-31 24 -16 22Q-13 32 -5 31Q5.52 22 14.38 31L20.6 28Q18.5 33 13 33L6 31Q-6 40 -17 26Q-29 31 -31 38ZM28 30Q30 43 25 44L26 39Q28 50 20 58Q16 67 21 69Q15 68 17 58Q28 45 19 36Z','b64d65cb')
  line('M-6.51 19Q-10 26 -5 29Q-2 31 5 32M3 30Q16 40 24 31Q18 33 16 29M-25 40Q-25 37 -21 32',wine,1.23)
  line('M-31 47Q-33 33 -24 25M21.56 58Q20 63 20 65','ffe3b9cc',1.24)
  glint(-23,20,-32,1.7)
  glint(9.45,18,12,1.08,'ffe597a6')
 }
}
function uniform(g,s){
 const {path,line,paint,at}=g
 path('M-12 55Q0 48 13 55Q14 67 11 75Q19 89 21 91Q9 97 -17 95L-24 91Q-11 74 -12 55Z',cream,ink)
 path('M-13.89 75Q0 78 13 75L24.4 92.04Q17 95 11 94.13L8 96Q-2 97 -7 96Q-12 97 -16 94Q-22 94 -25.34 91Z','d68d87/b36568',ink)
 paint('M8 77L16.08 94.27L12 92.76ZM-7 77L-12 94L-17.14 93Z','8d4355a4')
 line('M-6.41 78L-10.6 95M2.45 79L3.14 94M11 78L18 92M-14 78L-20.63 91',ink,1.05)
 path('M-12.71 72L-.38 74L13 72L14 76L1.74 78L-2.55 76.86L-12.82 76Z',cream,wine,1.05)
 if(s.back)return
 at(s.side?-9:-1,61,()=>{
  path('M-7 0L1 8L10 -1Z','78869b',ink,1.12)
  path('M-2 6L-2 14L2 12L5 14L4 6Z',gold,ink,1.13)
  path('M-3 6Q-5 .6 -1 4L3 4Q8 0 5 6Q6 11 .42 10Q-4 10 -3 6Z',gold,ink,1)
 })
}
function bag(g,s){
 g.at(s.side?5:11,81,()=>{
  g.path('M-21 -20L-15.22 -23L1 -1L-1 2Z','a5685d',ink,1.06)
  g.path('M-8 -4L7 -7L11 5L-5 9Z','894e48',ink,1.23)
  g.path('M-6 -3L9 -6L11 4L-3 7Z','ffe6d3',ink,1.03)
  g.path('M-4 -3L9 -6L12 4L-1 7Z','b05a59',ink,1.12)
  g.path('M-4 -3L9 -6L10 -1L5 2L-3 1Z','d18274',ink,1.07)
  g.bead(5,1,1.72)
 },s.mix(0,-9))
}
function point(g,s){
 const {at,path,paint,line}=g
 at(s.side?-7:-9,65,()=>{
  path('M4 -4Q-4 -9 -6 -3L-10 5L-18 1L-22 9Q-10 18 -6 16Q0 14 4 2Z',cream,ink)
  paint('M-18 9Q-10 14 -7 13L1 4Q-2 16 -8 15Q-13 15 -18 9Z','cb877d65')
  path('M-16 -.06L-20 -1L-24 9L-20 11Z','ffebd7',ink,1.1)
  line('M-18 2L-20 6','c6776e',1.07)
  at(-24,3,()=>{
   path('M1 -1L-24.52 -6.18Q-26.14 -5.35 -25 -4.48L1.32 2L8.2 3L8.92 1.32Z','a36a59',ink,1.1)
   path('M-4 -2Q-1 -5 3 -3L5 0L2.61 4Q-1 6 -3.11 3.51L-3.82 1.15Q-7 -1.25 -4 -2Z',skin,ink,1.17)
   line('M-3.44 .19Q-.97 -.61 -.18 1.01M-1.08 3.84L-.64 2.55',ink,.97)
  },s.mix(-16,1),.94)
 },s.mix(-8,12))
}
module.exports=function(g,s){
 const {path,paint,line,at}=g
 const {side,back,gesture,blink}=s
 const {head,cloth,torso}=stage(g,s,{tilt:s.mix(-3.7,7),lean:s.mix(-.62,-2.05),sink:1})
 shoes(g,s,{shoe:'74413f',sole:'512d34',stocking:'574151',gap:8.3,offset:-.47,trim:'f4cf9d',buckle:true})
 if(!back)head(()=>tresses(g,s))
 if(!side&&!back)wing(g,-25,60,s.mix(-4,45),-.88)
 if(!back)wing(g,side?23:29,64,s.mix(2,-26),1.08)
 cloth(()=>uniform(g,s))
 if(!back){
  torso(()=>{
   if(!side)bag(g,s)
   point(g,s)
   at(side?2:15,62,()=>{
    path('M-4 -7Q3 -7 5 -2L13 15L4 19L-4 5Z',cream,ink)
    paint('M-3 4L1 3L7 16L4 18Z','bf76704a')
    path('M3 16L13 12L15 16L5 20Z',cream,ink,1.07)
    line('M6 16L12 13.7','d58874',1.12)
    hand(g,11,20,-8)
   },s.mix(7,-10))
   if(side)bag(g,s)
  })
 }
 head(()=>{
  if(back){
   tresses(g,s)
   wing(g,-27,69,s.mix(2,23),-1.1)
   wing(g,27,68,s.mix(-1,-21),1.1)
   hat(g,false)
   return
  }
  cheeks(g,s,{space:11.65,x:-4.32,eyeY:44.57,rose:'ff9f99'},(sign,look)=>{
   eye(g,s,{color:'9f2e4c/e15150',tilt:-8,glow:'fff185',wide:true,star:true,scale:1,h:.96,look,up:true})
  },()=>{
   if(blink)line('M-3.19 -.57Q-.14 2.76 3.8 -.84',lip,1.4)
   else smile(g,s.mix(.95,1.21),true)
  })
  if(!side)line('M-20.7 34.59Q-17.32 37.8 -13.78 37.3M2.05 37.33Q5.2 37.68 8.44 34.81',wine,1.58)
  hat(g,side)
  bangs(g,s)
  at(side?-3:2,0,()=>line('M-26 15.2C-19.1 10 2 9 16 14.19','ffe7cf',1.78))
  at(side?-8:21,24,()=>{
   path('M-4 3L-6 15L0 12L5 16L5 3Z','62657e',ink,1.21)
   line('M-4.54 13.45L-.11 10.61L4.46 14.15','ffdb7b',1.26)
   path('M-5 -3Q-7 -12 -4 -12Q-1 -12 .36 -6Q5 -14 7 -11Q9 -9 5 -4C10 6 -8 9 -5 -3Z',gold,ink,1.37)
   g.dot(-1.67,-1.35,.73,1,ink)
   g.dot(1.46,-1.88,.75,1.1,ink)
   line('M-.79 .3Q.09 1.33 .88 .34',ink,.8)
  },26,.98)
 })
}
