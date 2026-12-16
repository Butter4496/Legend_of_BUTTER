'use strict'
const {stage,shoes,hand}=require('./stage.cjs')
const {ink,lip,cheeks,eye}=require('./portrait.cjs')
const {grip}=require('../cast378/outfit.cjs')
const hair='ba8577/79464c',edge='583439',gilt='ffd88c/bd784e',shade='713f48'
function stream(g,s){
 const {at,path,paint,line,glint}=g
 at(s.side?9:0,0,()=>{
  path('M-27 33Q-22 10 -5 10Q27 6 31 35Q40 53 32 60Q23 70 33 80Q40 77 40 72Q43 84 34 90Q43 100 49 92Q47 105 30 100Q7 110 -11 102C-25 111 -47 93 -39 74Q-47 80 -49 87C-48 70 -46 63 -33 54Q-41 56 -45 51Q-32 52 -27 33Z',s.back?hair:'995862/5e3843',edge,1.66)
  paint('M-32 59Q-46 69 -46 78L-31 64Q-42 96 -20 96Q-29 90 -21 76Q-17 88 -4 92Q-29 57 -21 38ZM23 41Q18 60 31 62Q17 85 36 84Q23 93 22 80Q21 98 34 97Q9 106 10 85Z','4a2c3e96')
  line('M-29 68Q-35 74 -32 82M27 79Q33 85 30 91Q40 101 44 97','d888788f',1.49)
  if(s.back){
   path('M-30 40C-33 12 -11 8 3 10Q32 12 32 45Q29 65 22 70C24 81 15 100 2 98Q7 92 4 87Q-2 96 -14 91Q-6 88 -12 81Q-20 74 -18 66Q-37 60 -30 40Z',hair,edge,1.27)
   paint('M-25 27Q-25 47 -16 50Q-17 40 -10 31Q-12 46 -.02 55Q-5 58 -3 68Q-4 75 0 83Q0 87 -8 90Q3 91 7 82Q12 87 6 96Q27 84 18 56Q12 50 16 40Q.13 42 5 20Z','6934408a')
   line('M-11 24Q-21 38 -17 47M1 58Q7 62 6 74M21 26Q28 37 24 45',shade,1.09)
   glint(-19,22,-26,1.43)
   glint(-8,17,-7,.87)
  }
 },s.mix(-1,2),s.side?.82:1,1)
}
function headpiece(g,x,y,r,k){
 g.at(x,y,()=>{
  g.path('M-5 -8L-4 0L4 7L5 1Z','bf8a72/63404c',edge,1.4)
  g.paint('M-3.4 -5L-2.5 -.7L3 4Z','ffc391')
 },r,k)
}
function fringe(g,s){
 const {path,line,paint,glint}=g
 if(s.side){
  path('M-25 28Q-34 38 -44 32Q-34 32 -29 21Q-23 10 -12 10L-19 6Q-2 4 1 10Q22 11 27 28Q28 43 31 49Q25 50 22 49Q26 53 27 53Q21 54 17 51Q18 63 -2 66Q-13 66 -21 62Q-7 54 -12 33Q-19 37 -27 37Z',hair,edge)
  paint('M-37 32Q-27 32 -16 19Q-20 31 -8 24Q-4 45 -14 60Q1 57 4 40Q6 53 15 49Q10 63 -13 63L-18 62Q-7 51 -12 32Q-22 36 -25 36L-22 28Q-33 34 -37 32Z',shade)
  line('M-5 22Q4 34 -5 51M-22 27Q-15 26 -15 20M9 43Q7 51 14 52',edge,1.11)
  glint(-22,19,-32,1.26)
  glint(16,24,47,1.22)
 }else{
  path('M-29 46Q-33 47 -39 42Q-33 40 -29 35Q-37 38 -42 32Q-39 34 -26 19Q-21 12 -10 10L-19 6Q-12 4 -4 8L-7 4Q-2 4 4 9Q30 11 30 34Q34 47 40 49Q34 52 28 49C35 56 38 56 39 56Q30 59 24 54Q18 67 3 65Q13 63 16 55Q22 44 16 31Q8 36 .15 36L3 31Q-4 37 -25 37Z',hair,edge,1.58)
  paint('M-35 33Q-23 28 -20 21Q-19 30 -6 29L0 23Q-1 28 -6 32Q5 30 10 22L9 31Q18 30 19 23Q24 35 22 40Q29 29 30 42C31 48 32 54 36 55L25 52Q21 61 11 63Q24 54 16 30Q9 35 2 35L5 30Q-8 37 -24 36Q-30 47 -36 42Q-31 41 -25 32Z',shade+'bf')
  line('M-6 13Q-12 16 -14 27M8 19Q1 29 -9 32M17 28Q22 36 18 48M25 45Q25 58 16 61',edge,1.14)
  paint('M-23 22Q-28 29 -35 30Q-28 28 -20 16L-15 14Z','f5ceab')
  glint(-15,17,-33,1.86)
  glint(-.8,14,2,.72)
  glint(21,23,48,1.15)
 }
 const dx=s.side?-14:0
 headpiece(g,22+dx,29,-4,1.05)
 headpiece(g,24+dx,41,-8,1)
 headpiece(g,30+dx,37,4,.84)
}
function stave(g,x,y,a){
 g.at(x,y,()=>{
  g.path('M-2 30L-1 11L-4 8L-1 -6L-6 -10L-6 -17L0 -11L5 -18L4 -24L9 -27L10 -16L3 -7L2 10L0 29L-2 33Z','9f6961/623c41',edge,1.43)
  g.path('M-4 -10L4 -7L7 -3L-3 -5Z',gilt,edge,1.09)
  g.path('M-3 -24L2 -21L1 -15L-4 -19Z','ffb86b',ink,1.22)
  g.line('M-1.73 -21L.09 -19','fff9d8',1)
 },a)
}
function tunic(g){
 const {path,line,paint}=g
 path('M-17 57L14 52L19 70L29 99Q11 108 -18 102L-26 101Q-23 76 -17 57Z','875356/4b3040',edge)
 path('M-14 56L13 56L12 75L22 94L4 96L-14 94L-19 97L-24 94L-11 73Z','fff7df/f5e0c6',ink)
 paint('M-10 67L-7 70L-14 87L-13 71L-21 91ZM10 72L20 93L12 91L7 85Z','d395756e')
 path('M-6 61L-2 63L-4 73L10 92L6 93L-7 77L-17 90L-8 71Z',gilt,ink,1.08)
 path('M-17 94L-7 82L4 95Z',gilt,ink,1.28)
 path('M-13 93L-7 88L-3 94Z','ffefdc',ink,1)
 line('M.4 63L1 72L15 89M6 60L4 73L16 86','b37c5e',1.23)
 path('M-15 55L18 54L14 63L0 69L-14 63Z','6c424d',ink)
 path('M-15 56L0 62L16 55L13 61L-1 66L-14 61Z',gilt,ink,1.25)
 path('M7 62L19 57L25 62L20 69L7 67Z',gilt,ink)
 line('M11 63L12 67M15 62L17 67M20 61L21 65',ink,1.03)
}
module.exports=function gabia(g,s){
 const {at,path,line}=g,{gesture,side,back}=s
 const {cloth,head,torso}=stage(g,s,{tilt:s.mix(-4,2),lean:s.mix(-2,1.57),sink:2})
 shoes(g,s,{stocking:'926455',trim:'d89564',shoe:'84514a',gap:7.7,heel:.4,offset:-.9,boot:1})
 const px=side?-34:back?-29:32,py=s.mix(80,71),a=side?-43:back?-14:s.mix(33,27)
 if(!back)head(()=>stream(g,s))
 cloth(()=>tunic(g))
 if(!back){
  torso(()=>{
   if(!side){
    path('M-13 58Q-22 62 -19 87L-13 89Q-11 75 -8 64Z','593b47',ink)
    hand(g,-17,88,40,'745355')
   }
   at(side?1:14,63,()=>{
    path(gesture?'M-6 0Q1 -4 5 -1L8 6L16 3L18 10Q7 16 2 15Z':'M-4 0Q-1 -4 5 -2L8 8L18 13L17 20Q4 19 2 16Z','7b4b50/54323e',edge)
    at(s.mix(12,11),s.mix(15,8),()=>{
     path('M-1 -4L4 -5L4 5L-2 6Z',gilt,edge,1.23)
    },s.mix(15,-24))
   },0,side?-1.94:1,1)
  })
 }
 head(()=>{
  if(back){stream(g,s);return}
  cheeks(g,s,{skin:'ffe8da/fbdbd0',x:-4.25,space:11.2,eyeY:44.2,rose:'da877b'},(sign,look)=>{
   eye(g,s,{flat:true,tilt:-4.2,color:'643d45/ab635a',glow:'ffce94',look:look-.42*sign,h:1.08})
   if(!s.blink)line('M-5 -5L5 -6','734041',1.26)
  },()=>{
   if(gesture)path('M-2.25 .07Q0 -2.32 2.47 -.37Q-.27 2.18 -2.25 .07Z','aa5752',lip,.94)
   else line('M-1.87 -.37Q-.43 .5 1.31 -.07',ink,1.29)
  })
  fringe(g,s)
 })
 stave(g,px,py,a)
 grip(g,px,py,a,'956459',1.14)
}
