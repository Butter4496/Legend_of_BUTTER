'use strict'
const {plum,cream,snow,honey}=require('../cast378/brush.cjs')
const {arm,grip}=require('../cast378/outfit.cjs')
const hair='fff5eb/d9c5d1',low='c4abbc',ink='614052',ribbon='a77084',cloak='865e70/664859',frost='bfe5e7'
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
const {stage,shoes,hand}=require('./stage.cjs')
const {cheeks,eye,smile,lip}=require('./portrait.cjs')
function ivory(g,x,y){
 const {at,path,paint,line}=g
 at(x,y,()=>{
  path('M-10 -2Q-10 -11 -1 -12Q10 -12 10 -3Q9 2 13 5Q12 12 5 9Q-1 13 -3 10Q-8 9 -8 4Z',snow,ink)
  paint('M-7 -.05Q-3 7 10 5Q9 9 7 8Q4 11 1 9Q-7 10 -7 -.05Z','dcb9bd')
  path('M-3 -5L4 -6Q7 -4 3 1Q0 3 -4 0Q-7 -5 -3 -5Z','452434',ink,1.07)
  line('M7 9L4 6M1 9L-1 6',ink,1.09)
 },8,1.14)
}
function waves(g,s){
 const {path,paint,line,at,glint}=g
 at(s.side?10:0,0,()=>{
  path('M-30 42C-36 14 -9 8 4 10C28 11 30 28 30 47Q30 67 44 61Q42 70 34 69Q33 82 44 77Q49 91 32 93Q29 102 21 98Q18 107 8 102Q-11 108 -27 99Q-49 101 -43 81Q-33 83 -30 63Q-45 69 -43 53Q-37 60 -30 42Z','fff1e1/d5bed1',ink,1.47)
  paint('M-35 87Q-33 74 -26 68Q-20 61 -19 44Q-4 55 19 36Q25 67 32 73Q32 87 42 83Q40 86 36 88Q27 99 5 95Q-19 104 -35 87Z',s.back?low+'cb':'b58ca5')
  paint('M-42 83Q-37 96 -25 93Q-14 103 0 96Q11 101 28 91Q39 93 44 79Q47 89 31 92Q26 100 20 97Q17 106 7 101Q-13 106 -27 98Q-47 101 -42 83Z',frost)
  line('M27 52Q27 74 40 67M-34 78Q-36 88 -28 88M18 90Q32 84 28 78',ribbon,1.16)
  if(s.back){
   path('M-31 35Q-32 13 -9 10Q12 2 28 22Q36 43 27 54Q17 68 25 78Q28 85 18 92Q9 98 2 95Q-4 102 -23 92Q-22 82 -26 72Q-33 51 -31 35Z',hair,ink,1.21)
   paint('M-30 33Q-24 52 -15 47Q-11 50 -13 70L-6 64Q-11 79 -10 89Q-2 87 -2 72Q10 79 10 67Q20 60 20 54Q29 47 26 76Q18 85 19 94L6 91L-11 95L-21 91L-23 67Z',low)
   for(let i=0;i<7;i++)at(-22+i*7.3,44-.045*(i-2)**2,()=>{
    path('M-5 -4Q0 -3 4 2L2 5L-5 2Z',hair,ink,1.07)
   },i*7-10,1.06)
   glint(-16,21,-32,1.76,'fff')
   line('M-21 29Q-23 35 -22 42M5 19Q14 35 10 43M-16 55Q-14 62 -18 71',ribbon,1.16)
  }
 },s.cast?-4.4:s.wind*1.65,s.side?.82:1,1)
}
function fringe(g,s){
 const {path,line,paint,at,glint}=g
 if(s.side){
  path('M-41 37Q-34 34 -28 21Q-14 6 3 9Q25 12 28 39L24 55Q13 55 8 61Q12 55 8 48Q7 59 -14 66Q-4 58 -12 42L-15 31Q-24 39 -41 37Z',hair,ink)
  paint('M-38 36Q-23 35 -18 22Q-19 30 -16 28Q-9 28 -8 39Q-4 56 -10 62Q-9 56 -13 37L-15 30Q-28 40 -38 36Z',low)
  line('M-9 24Q.64 39 -1 47M8 37Q6 55 2 55',ribbon,1.23)
  glint(-21,23,-31,1.39,'fff')
 }else{
  path('M-30 42Q-29 36 -39 34Q-33 33 -31 26Q-24 12 -6 10C12 4 33 18 29 40Q25 47 16 61Q15 74 27 74Q9 84 10 65Q17 45 15 37Q9 35 8 29Q5 36 -12 34L-10 32Q-20 38 -26 38Q-29 57 -36 60L-39 59Q-32 57 -30 42Z',hair,ink,1.46)
  paint('M-36 34Q-20 33 -11 22L-13 29Q3 25 3 17L9 26Q15 35 22 31Q22 41 17 55Q18 41 15 36Q8 34 8 28Q2 35 -10 33L-7 31Q-22 37 -28 37Q-31 45 -32 52Q-30 36 -36 34Z',low)
  line('M-1 17Q-3 27 -14 32M9 23Q8 33 17 35M15 62Q9 72 17 73',ribbon,1.12)
  glint(-15,19,-23,1.86,'fff')
 }
 const x=s.side?8:27
 for(let i=3;i>=0;i--)at(x+i*1.38,28+6*i,()=>{
  path('M-6 -6Q5 -7 6 -1Q7 3 0 6Q-6 3 -6 -6Z',hair,ink,1.11)
  paint('M-2 -4Q-2 1 4 2L0 5Q-5 2 -2 -4Z',low)
 },i*11,1-.12*i)
 ivory(g,x-3,20)
}
function wrap(g,s){
 const {path,line,paint}=g
 path('M-12 52Q-1 58 14 55L14 72Q14 81 24 90Q18 101 -6 97Q-24 96 -25 90L-13 70Z',cloak,ink)
 path('M-12 55L15 56L13 65L-3 71L-14 64Z',cream,ink)
 path('M-13 65L13 63L13 67L-11 72Z',pale,ink,1.17)
 path('M-20 84Q7 93 18 83L23 90Q11 98 -4 95L-23 90Z','fff9f0/e6c4c0',ink,1.22)
 paint('M-9 70Q-6 79 6 86L0 86L-11 79Z','532d466b')
 line('M-14 75Q1 78 13 74M-19 90Q-6 94 12 91',ribbon,1.27)
 const x=s.side?-9:-2
 g.bead(x,62.7,3.28,frost)
}
const pale='ffebdb'
module.exports=function shady(g,s){
 const {side,back,cast,wind}=s,{line,at,path}=g
 const x=side?cast?-31:-24:back?34:-25,y=(cast?68:80)+wind*2+s.lift
 const {head,cloth,torso}=stage(g,s,{tilt:cast?7.63:-3.44,lean:cast?-3.29:.13,sink:1.29})
 shoes(g,s,{stocking:'654250',shoe:'704756',trim:'f4d7cd',boot:1,heel:1,gap:7.71,offset:1.53})
 if(!back)head(()=>waves(g,s))
 cloth(()=>wrap(g,s))
 if(!side&&!back)torso(()=>{
  arm(g,13,62,cast?1:19,cast?78:84,snow,low,snow)
  hand(g,cast?1:19,cast?78:84,-21,snow)
 })
 head(()=>{
  if(back){waves(g,s);return}
  cheeks(g,s,{x:-3.8,space:11.91,eyeY:43.76,rose:'ffa19c'},(sign,look)=>{
   eye(g,s,{flat:true,color:'66859c/9be6f1',glow:'d2ffff',look:look+sign*.88,h:cast?1.23:1.09,scale:1.13,tilt:cast?-7:2.18})
   if(!s.blink){
    line('M4.3 -2L6 -5.57M6 -1L8 -4',ink,1.31)
    line('M1.46 -1L1 2.62','52758c',1)
   }
  },()=>{
   if(s.blink)line('M-3 .45Q-.17 1.15 2.04 -.61',lip,1.38)
   else smile(g,cast?1.24:.81,true)
  })
  if(!side)line('M-19 39Q-16 39 -12 37M1 37L10 39',ink,1.43)
  fringe(g,s)
 })
 arm(g,side?-1:back?15:-14,65+s.lift,x,y,snow,low,snow)
 crescent(g,s,x,y)
 grip(g,x,y,cast?-18:17,snow,1.08)
}
