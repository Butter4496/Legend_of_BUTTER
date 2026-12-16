'use strict'
const {stage,shoes,hand}=require('./stage.cjs')
const {cheeks,lip,eye,smile}=require('./portrait.cjs')
const edge='604050',hair='f2fbff/bbd9f5',wash='93b6d9',cloud='fffbf3/d1e5ff',honey='ffeb97/eaa04d'
function plait(g,x,y,r,k=1){
 const {path,paint,line,at}=g
 at(x,y,()=>{
  path('M-2 26Q5 24 5 34Q7 40 10 37Q3 44 0 37L-2 39Q-6 32 -2 26Z',hair,edge,1.28)
  for(let i=3;i>=0;i--)at(i*i*.37,7.2*i,()=>{
   path('M-6 -3Q-2 -8 5 -4Q11 2 2 9Q-8 5 -6 -3Z',hair,edge,1.25)
   paint('M-5 -2Q-2 2 4 3Q6 4 5 5L2 8Q-5 5 -5 -2Z',wash)
   line('M-1.44 -3.3Q-1 -1 4 1.76','ffffff',1.6)
  },-7+7*i,1.17-i*.12)
  g.bead(3.21,30,3.19,honey)
 },r,k,Math.abs(k))
}
function brim(g,s){
 const {path,paint,line}=g
 path('M-26 27Q-28 2 -4 4C14 3 22 8 28 21C36 23 47 21 57 24Q52 49 17 41Q0 34 -25 40Q-39 39 -43 16Q-39 3 -26 27Z','edd1a8/ca8d7f',edge,1.48)
 paint('M-39 28Q-20 17 7 21Q37 27 53 26Q44 37 17 39L-10 32Z','995e628c')
 path('M-23.7 16Q-6 8 27 17L30 23Q8 16 -25 22Z','917779',edge,1.17)
 line('M32 33Q48 33 52 26M1 8Q16 8 19 13','ffedce',1.42)
}
function flower(g,side){
 g.at(side?1:23,18,()=>{
  const {path,paint,line,at}=g
  path('M-3 1L-6 15L-1 14L3 1Z',honey,edge,1.18)
  path('M0 1Q9 0 17 -6Q8 -9 6 -6Q8 -8 8 -14Q-1 -11 0 1Z','b7cb70',edge,1.18)
  line('M.4 1L6 -9M4 -3L11 -5','76864a',.96)
  for(let i=4;i>=0;i--)at(0,0,()=>{
   path('M-.3 1C-12 -3 -3 -15 .6 -5Q2 -3 -.3 1Z','fff592/f5b341',edge,1.05)
   paint('M-2 -6L-2 -3Q-5 -8 -2 -6Z','ffffcb')
  },i*72+6)
  g.bead(0,0,2.89,'ffa34f')
 },side?-9:11)
}
function fringe(g,s){
 const {path,paint,line,glint,at}=g
 at(s.side?-3:0,0,()=>{
  path('M-29 46Q-34 50 -37 44Q-34 46 -33 39Q-36 15 -12 12C10 8 30 15 31 36Q31 49 36 53Q31 54 29 52Q29 66 13 63Q25 59 18 52Q20 45 16 36Q9 33 10 29Q7 34 1 36L3 31Q-8 37 -22 36Z',hair,edge,1.49)
  paint('M-32 41Q-30 31 -22 31Q-7 32 4 21Q2 28 -5 32Q6 31 10 25Q16 34 22 32Q26 43 22 51Q29 56 34 53Q23 54 23 62Q26 54 18 52L17 36Q11 34 10 29L4 35L3 31Q-9 38 -22 36L-31 46Z',wash)
  line('M-23 23Q-21 32 -34 42M-2 25Q-10 33 -21 34M11 23Q8 33 21 36M25 40Q23 56 28 56','7896be',1.12)
  if(s.side){
   path('M-19 34Q-7 29 -5 20C5 24 10 42 6 50Q3 67 -16 63Q-10 59 -16 53Q-7 51 -14 34',hair,edge,1.24)
   paint('M-8 35Q-4 46 -13 52Q-10 55 -10 60Q3 56 3 42Q4 54 -7 61Q-13 64 -15 62Q-10 59 -15 53Q-10 47 -12 36Z',wash)
  }else path('M-30 37Q-36 55 -30 61Q-25 65 -19 63Q-29 59 -25 54Q-31 50 -26 39',hair,edge,1.27)
  glint(-19,21,-35,1.79,'fff')
  glint(9,18,16,1.08,'fff')
 })
}
function dress(g,s){
 const {path,line,paint,at}=g
 path('M-11 55Q-1 49 15 57L11 73L22 90Q14 101 7 94Q-3 100 -9 94Q-19 97 -23 89L-11 69Z','fff8f3',edge)
 path('M-11 68Q-.54 64 12 68Q17 76 27 86Q23 94 11 92Q5 88 1 94Q-5 96 -9 90Q-14 86 -24 96Q-26 91 -22 83Q-16 75 -11 68Z','e1f6ff/8ac9f0',edge)
 paint('M-6 73Q-12 79 -11 88Q-17 85 -23 92Q-21 82 -6 73ZM3 74Q7 79 10 90L5 90ZM10 71Q19 88 24 87L20 90Z','7694cda5')
 line('M-15 80Q-22 86 -22 90M.51 81Q-.92 83 -.34 88M13 78L17 84','f2fdff',1.53)
 path('M-13 70L-11 74Q-2 77 12 74L14 71Q-1 73 -13 70Z',honey,edge,1.13)
 at(s.side?-10:-2,64,()=>{
  path('M-12 -6L-1 -1L12 -5Q11 4 0 6Q-10 5 -12 -6Z',cloud,edge,1.13)
  for(let i=0;i<5;i++)at(0,0,()=>g.dot(0,-3,2.36,2.55,honey,edge,.98),i*72)
  g.bead(0,0,2.21,'f29b56')
 })
}
module.exports=function naia(g,s){
 const {side,back,gesture}=s,{at,path,paint,line}=g
 const {head,cloth,torso}=stage(g,s,{tilt:s.mix(2.75,-7),lean:s.mix(-2.02,1.53),sink:3.2})
 shoes(g,s,{stocking:'fff4ec',shoe:cloud,trim:'8bbada',gap:6.67,heel:1.6,offset:1.6,buckle:true,cuff:true})
 head(()=>{
  brim(g,s)
  path('M-31 38Q-29 10 0 12Q32 12 32 39Q40 69 11 65Q0 72 -18 64Q-33 65 -31 38Z',hair,edge)
  if(!side)plait(g,-28,52,s.mix(19,4),-.94)
  plait(g,side?14:26,52,s.mix(-13,-27),.99)
 })
 cloth(()=>dress(g,s))
 torso(()=>{
  at(side?-2:11,64,()=>{
   path('M-2 -6Q1 -11 7 -4L10 1L16 -2L19 4Q12 10 6 8L-2 4Z',cloud,edge)
   path('M14 -2L17 -5L21 4L18 6Z',honey,edge,1.13)
   hand(g,21,-1,-22,undefined,side?.83:1)
  },s.mix(side?-38:35,-11),side?-1.43:1,1)
  if(side)return
  if(gesture)at(-13,63,()=>{
   path('M1 -6Q-6 -9 -9 4L-14 -3L-20 0Q-15 17 -8 14Q-1 14 4 5Z',cloud,edge)
   path('M-20 3L-21 -1L-15 -4L-12 -.11Z',honey,edge,1.2)
  },-40)
  else path('M-14 60Q-21 55 -24 66Q-25 76 -15 73L-5 61L-11 58L-17 65Z',cloud,edge)
 })
 head(()=>{
  if(back){
   path('M-30 27Q-21 6 3 12Q32 12 33 41Q33 63 17 62Q-2 76 -19 62Q-33 61 -30 27Z',hair,edge)
   paint('M-24 39Q-24 56 -16 57Q-13 56 -11 42Q-8 60 7 61Q15 60 17 38Q18 57 14 61Q4 68 -9 65L-17 60Q-31 58 -24 39Z',wash)
   g.glint(-19,29,-11,1.68,'fff')
   g.glint(9,27,14,1.14,'fff')
  }else{
   cheeks(g,s,{x:-4,space:11.47,eyeY:44.6,rose:'ffa499'},(sign,look)=>{
    eye(g,s,{color:'6c96bb/6bdde3',glow:'c3ffff',scale:1.06,h:.97,tilt:3,close:s.blink||gesture&&sign>0&&!side,up:gesture,look})
   },()=>{
    if(gesture)smile(g,.95)
    else line('M-4 -.48Q-1.95 2.23 -.1 .01Q1.76 2.3 3.54 -.72',lip,1.36)
   })
   fringe(g,s)
  }
  path('M-32 31C-46 27 -50 4 -35 3Q-22 2 -9 9Q10 17 28 18Q43 24 57 23Q35 28 14 20Q-20 8 -32 31Z','f2d5be/dfa88a',edge,1.37)
  line('M-40 9Q-33 2 -17 8M-4 11Q16 19 26 20','fff1d5',1.61)
  if(!back)flower(g,side)
  if(!back&&side)line('M-14 32L-17 38','d69944',1.54)
 })
 if(!side&&!back){
  if(s.reach>0){
   const x=s.mix(-8,-26),y=s.mix(54,72)
   g.at(-17,68,()=>{
    path('M-4 1L-3 -11Q0 -14 3 -11L4 .66Q0 6 -4 1Z','fff1e6',edge,1.1)
   },Math.atan2(x+17,68-y)*180/Math.PI,1,Math.hypot(x+17,68-y)/12)
   hand(g,x,y,s.mix(79,18))
  }
  else{
   path('M-18 67L-11 55L-5 57L-11 69Z','fff6ed',edge,1.12)
   line('M-18 65L-11 68','efb05c',1.67)
   hand(g,-7.36,55,79,'fff2e7',.96)
  }
 }
}
