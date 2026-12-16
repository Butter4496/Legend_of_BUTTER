'use strict'
const {plum,snow,cream,honey,toast}=require('../cast378/brush.cjs')
const {ERPIN_GEM}=require('../../worldtree-cast-grips.js')
const {grip}=require('../cast378/outfit.cjs')
const hair='ffebc3/f6c8a8',low='e5a78e',edge='75433b',soft='a35b4c',red='cd5667/9a394c'
const gold='ffe399/e79b58',blue='8caed2/d0ffff'
function gem(g,x,y,r){
 g.at(x,y,()=>{
  g.path('M0 -4.12L3.32 .42L0 3.99L-3.54 .42Z',blue,'714752',1.04)
  g.paint('M.13 -3L.84 .7L-2.55 .42Z',snow)
  g.paint('M1.04 -.51L2.59 .45L.18 3Z','6884ab')
 },0,r)
}
function diadem(g,side){
 const {path,line,paint}=g
 if(side){
  path('M-19 6L-21 -2L-17 -1Q-10 -2 -7 -7L-2 -3L5 -4L3 3Q-9 2 -19 6Z',gold)
  paint('M-19 -1Q-14 .45 -7 -5L-9 -2L-18 1Z',cream)
  gem(g,-10.6,-.5,.82)
 }else{
  path('M-15 5L-18.37 -2.82L-14.34 -1.62Q-7.23 -2.62 -.55 -8.26Q5.49 -2.52 13.7 -1.73L17.9 -3.29L15 5Q-.7 .16 -15 5Z',gold,edge,1.34)
  line('M-12 1.2Q0 -2 12 1.2',toast,1)
  paint('M-15.06 -.94Q-10.83 -.18 -3.02 -5.15L-6.62 -2Q-12.24 .6 -15.06 -.94Z',snow)
  gem(g,-.34,-1.9,1.08)
 }
}
function wing(g,x,y,scale){
 const {path,at,paint}=g
 at(x,y,()=>{
  path('M3 .36C-2.77 2.64 -11.2 1.31 -12.59 -2.34Q-13.05 -4.87 -9.36 -4.28C-14.72 -5.66 -17.81 -11.09 -13.04 -10.55C-17.87 -15.38 -16.59 -22.43 -13.14 -19.87Q-11.06 -17.31 -4.37 -13.62Q1.37 -10.19 3 -6Z','fffef6/f8dfd5',edge,1.4)
  paint('M-14.59 -16.62Q-11.21 -11.1 -5.18 -10.51L-1.88 -5.99Q-3.36 -4.34 -9.43 -5.31Q-13.75 -6.97 -14.57 -9.81Q-11.89 -7.9 -6.88 -7.69Q-13.28 -10.2 -14.59 -16.62ZM-10.97 -2.74Q-6.92 -1.11 -2.36 -3.1L1.6 -.54Q-5.65 1.73 -10.97 -2.74Z','e9beba')
  paint('M-13.43 -11.68L-7.27 -8.7Q-11.97 -9.05 -13.43 -11.68ZM-9.99 -5.26L-4.69 -4.29Q-9.06 -3.47 -9.99 -5.26Z',soft)
 },0,scale,1)
}
function wand(g,x,y,a){
 g.at(x,y,()=>{
  const {path,line,paint,dot}=g
  path('M-1.51 10.63L-1.35 63Q0 66 1.32 63L1.55 10.3Z',gold,plum,1.16)
  line('M-.48 14L-.47 60','fff7c2',.83)
  path('M-3.21 8.68Q.36 7.93 3.42 8.71L2.45 12.55Q.07 14.41 -2.87 12.68Z',gold,edge,1.27)
  dot(0,0,10.7,10.97,gold,edge,1.42)
  dot(0,.06,7.79,7.91,'79505b/aa7770',edge,.99)
  paint('M-9.02 -2.52Q-7.84 -8.95 -.98 -9.81Q-7.41 -7.69 -9.02 -2.52Z',snow)
  gem(g,0,-.12,1.57)
  path('M0 61L2.76 65.17L.02 69.45L-2.81 65Z',gold,edge,1.15)
  paint('M-.26 62.44L.1 65.88L-1.45 65Z',snow)
 },a)
}
const {stage,shoes,hand}=require('./stage.cjs')
const {cheeks,eye,smile,lip}=require('./portrait.cjs')
const white='fffffb/ffede4'
function plait(g,x,y,r,k){
 const {path,paint,at}=g
 at(x,y,()=>{
  for(let i=5;i>=0;i--){
   at((i-2)*(i-2)*.39,i*7.1,()=>{
    path('M-5 -3Q.46 -8 4.8 -4Q6.52 1 .15 8Q-7.75 2 -5 -3Z',hair,edge,1.1)
    paint('M-4 -1Q-.8 .09 .85 5L4 -1C4 2 2 4 0 7Q-4 3 -4 -1Z',low)
   },-8+i*4,1.12-.066*i)
  }
  path('M4 41Q10 47 5 52Q2 54 -2 50Q2 48 .77 42Z',hair,edge,1.05)
  g.bead(3,42,2.59)
 },r,k,Math.abs(k))
}
function mantle(g,s){
 const {path,paint,line,at}=g,{back,side}=s
 at(side?9:0,0,()=>{
  path('M-30 31C-24 0 28 4 31 36Q32 54 41 61Q36 63 31.59 61C32.8 79 44 79 48 95Q49 102 55 101Q47 111 31 104C18 112 6 105 3 107Q-16 110 -21 102Q-34 106 -44 97Q-35 97 -34 89Q-39 90 -42 87C-35 88 -33 74 -28 61Q-40 65 -41 57Q-30 58 -30 31Z',back||side?hair:'f9d1a5/e49c86',edge,1.55)
  paint('M-29 42Q-23 58 -31 60C-33 87 -22 95 -38 97Q-16 103 -19 83L-14 95Q-7 89 -10 76C-1 74 2 88 0 96Q12 88 10 72Q25 83 20 99C31 91 26 80 26 68Q32 89 42 100Q32 98 26 102Q17 108 4 105Q-15 109 -20 100Q-35 104 -41 98Q-32 97 -33 87L-38 88Q-30 82 -27 60L-37 61Z','d87d6e8b')
  line('M24 45Q27 59 33 63M27 59C24 79 39 79 39 96M-22 72Q-21 98 -33 95M11 71Q18 91 17 103',soft,1.14)
  line('M37 81Q44 87 44 95M-27 74Q-30 81 -28 86','fff6cebf',1.65)
  if(back){
   path('M-30 41C-37 -2 27 -1 30 32Q32 48 24 54Q14 58 13 64Q-2 69 -15 63Q-19 51 -30 41Z',hair,edge,1.37)
   paint('M-28 27Q-23 54 -14 49Q-4 52 -7 31Q-1 45 3 47Q11 46 14 27Q17 42 11 49Q22 47 27 34Q29 54 15 54Q-4 71 -24 49Z','e59f82b7')
   line('M-21 26Q-21 40 -17 43M-9 25Q-12 40 -9 46M20 27Q20 38 15 42',soft,1.1)
   g.glint(-17,20,-11,1.8)
   g.glint(9,20,7,.94)
   plait(g,1,52,5,1.08)
  }else{
   if(!side)plait(g,-25,48,16,-.86)
   plait(g,side?9:23,48,s.gesture?-13:-8,.93)
  }
 },-s.wind*1.46+(s.cast?-1:0),side?.87:1,1)
}
function curls(g,s){
 const {path,line,paint,glint}=g
 if(s.side){
  path('M-35 38C-43 25 -22 9 -11 10Q32 7 30 41Q26 68 3 63Q8 60 7 55Q-2 65 -17 53Q-8 52 -11 42Q-6 37 -9 30Q-16 38 -23 32Q-33 34 -35 38Z',hair,edge)
  paint('M-35 34Q-30 25 -25 27Q-28 23 -24 19Q-24 30 -20 31Q-14 34 -9 27Q-2 34 -8.64 43Q-6.91 51 -14 53Q-7 58 -.45 50Q2 56 14 43Q15 51 8 55Q4.6 53 2.61 57Q-10 61 -16 53Q-9 52 -11 41Q-7 36 -9 31Q-18 36 -23 32Q-31 32 -35 36Z',low)
  line('M-24 20Q-24 33 -17 31Q-13 29 -16 26M0 27Q12 40 1 52M13 45Q11 60 5 62M22 27Q27 42 18 49',soft,1.21)
  glint(-29,22,-37,1.33)
  glint(18,24,35,1.4)
 }else{
  path('M-29 44Q-36.72 34 -27 20C-16 5 9 4 22 17Q34 26 30 44Q33 56 40 51C35 64 22 63 20 60Q24 56 24 49Q19 42 19 33Q14 37 6 35Q-6 38 -12 30Q-24 32 -29 44Z',hair,edge)
  path('M-16 18Q-15 30 -23 36Q-29 40 -29.13 47Q-36 26 -16 18Z',hair,edge,1.18)
  paint('M-31 39Q-32 27 -18 20Q-24 26 -19 28L-26 36ZM-15 21Q-11 31 -4 31Q3 30 10 27Q15 32 18 29L23 20C19 29 22 37 25 39Q23 32 25 29Q31 41 27 48Q30 58 38 53Q35 61 22 59Q23 56 25 47L20 32Q11 37 6 34Q-10 38 -15 21Z',low)
  line('M-15 21C-13 35 5 37 6.21 29Q5.77 25 2.2 27M14.15 18Q20 27 11 32Q19.1 31 20 28',soft,1.19)
  path('M25 28Q31 48 20 53L24 54Q19 60 11 57C19 56 17 49 22 46Q24 40 18 34',hair,edge,1.21)
  paint('M24 34Q28 47 20 50L23 48Q20 55 15 56Q22 56 25 48Q28 42 24 34Z',low)
  glint(-22,23,-37,1.72)
  glint(-5,18,-9,.88)
  glint(19,19,37,1.24)
 }
 g.at(s.side?4:26,29,()=>{
  path('M0 -8L5.27 0L0 8L-5.06 0Z',gold,edge,1.26)
  gem(g,0,0,1)
 },s.side?-7:-11)
}
function cape(g){
 const {path}=g
 path('M-16 54Q0 47 17 56Q19 78 33 100Q18 106 -28 103Q-15 82 -16 54Z',red,edge)
 path('M-17 63L-24 99Q4 103 26 97L16 68Z','86374a',edge,1.22)
 path('M-30 99Q-31 95 -25 98Q-23 95 -18 99L19 98Q23 94 26 96C28 93 35 94 35 99Q34 105 28 103Q24 106 21 104L-21 105Q-30 106 -30 100Z',white,edge,1.29)
}
function petticoat(g){
 g.path('M-16 82L-16 95Q-12 99 -6 96Q-1 100 4 97Q9 100 16 95L15 81Z','fff2e5',edge,1.38)
}
function regalia(g,s){
 const {path,paint,line,at}=g
 path('M-13 54L13 54L11.42 74Q14 81 25 87Q21 89 18 88Q22 90 24 93Q11 97 -4 91Q-12 93 -23 89Q-14 82 -13 72Z',white,edge)
 paint('M-9 75L-6 74Q-12 80 -15 89L-20 88Q-13 84 -9 74ZM8 75Q10 85 21 91Q10 91 8 75ZM-5 78Q-1 87 5 89L-3 87Z','edc4bd')
 path('M-13 58Q1 52 15 56Q11 64 3 64L-4 67L-12 63Z',red,edge,1.28)
 path('M-12 71Q-4 70 12 72L13 75L-13 74Z','736076',edge,1.07)
 path('M-12.9 83Q-8 85 8 84L12 89L-16 88Z',gold,edge,1.07)
 at(s.side?-8:-3,72,()=>{
  path('M-11 1L-4 -1L0 -4L6 -1L12 -2L7 6L-2 9L-9 6Z','fff9f1',edge,1.13)
  path('M-7 1L-2 0L1 -3L6 -1L5 5L0 8Z',gold,edge,1.09)
  gem(g,.38,2,1)
 })
 g.bead(s.side?-9:-3,63,3.31)
 line('M-10 64L-11 69M7 64L8 70',toast,1.21)
}
function reachArm(g,x,y,px,py){
 const length=Math.hypot(px-x,py-y),a=Math.atan2(y-py,x-px)*180/Math.PI
 g.at(x,y,()=>{
  g.path('M2 -6.12Q-5 -9 -9 -4L-18 -5L-20 6Q-7 7.83 -1.4 6Q4.2 4.21 2 -6.12Z',white,edge)
  g.paint('M-3 1L-7 2Q-10 6 -18 2L-18 5Q0 8 1 4Z','e5bcbd')
  g.path('M-15 -5.36L-17.38 -6.47L-18 6L-15 6.32Z',gold,edge,.96)
 },a,length/22,1)
}
module.exports=function queen(g,s){
 const {at,path,line,paint}=g,{back,side,gesture,cast,wind,blink,offer}=s
 const {head,torso,cloth}=stage(g,s,{tilt:cast?3.5:offer?4:gesture?-6:-2.45,lean:cast?-2:offer?2:gesture?-1:0})
 const [jx,jy]=ERPIN_GEM[side?'left':'down']
 const wx=cast?(jx-80)/s.scale:side?-48+wind:-43+wind*1.8
 const wy=cast?120+(jy-146)/s.scale:(gesture?31:40)+s.lift
 const a=cast?-25:gesture?-15:side?-13:-11
 const gripY=cast?28:gesture?35:31
 const px=wx-gripY*Math.sin(a*Math.PI/180),py=wy+gripY*Math.cos(a*Math.PI/180)
 if(!back)head(()=>mantle(g,s))
 cloth(()=>cape(g))
 shoes(g,s,{stocking:'fff8ea',shoe:white,sole:'d78977',gap:8.75,offset:1.22,trim:honey,buckle:true,cuff:true})
 cloth(()=>petticoat(g))
 const wings=()=>{
  if(!side)at(-28,70,()=>wing(g,0,0,1.06),gesture||cast?19:3,1.08)
  at(side?23:30,69,()=>wing(g,0,0,-1.09),cast||gesture?-25:-4,1.21)
 }
 if(!back){
  torso(()=>{
   wings()
   at(side?-3:0,0,()=>regalia(g,s))
   if(!side&&!offer)at(15,62,()=>{
    path('M-4 -5Q7 -6 11 5Q16 10 3 19L-4 10L2 7Q-4 4 -4 -5Z',white,edge)
    paint('M6 4Q13 5 7 12L1 7Z','edc4bf')
    path('M-4 10L0 8L7 16L4 19Z',gold,edge,1.11)
    hand(g,-.8,17,21,white)
    line('M1 8Q6 7 7 8',edge,.98)
   },gesture?-11:wind*4)
   if(offer)reachArm(g,side?-4:14,64,side?-21:35,79)
  })
  reachArm(g,side?-4:-13,64+s.lift,px,py)
 }else{
  reachArm(g,13,64+s.lift,-px,py)
  if(offer)reachArm(g,-14,63,-33,75)
 }
 head(()=>{
  if(back)mantle(g,s)
  else{
   cheeks(g,s,{space:11.45,x:-3.83,eyeY:44.92,rose:'ff9a9a'},(sign,look)=>{
    const sweet=offer||!s.crowned&&!s.walk
    eye(g,s,{color:sweet?'ae4b55/f08764':'ae2c44/f26250',glow:'fff68d',star:!sweet,
     tilt:cast?-13:sweet?1:-5,h:sweet?.99:.87,scale:1.04,look:look+.23*sign,up:!s.crowned})
   },()=>{
    if(blink||cast)line(cast?'M-3 1Q-1 -1.6 2 .72':'M-4 -.71Q-1 1.95 .64 .39Q2.5 .87 3.46 -.92',lip,1.42)
    else if(offer||!s.crowned&&!gesture)line('M-3.8 -.45Q.34 3.91 4.26 -1.24',lip,1.58)
    else smile(g,gesture?1.4:1.05,true)
   })
   curls(g,s)
   if(!side)line(!s.crowned?'M-20 36Q-17 34 -14 36M3 36Q6 34 9 36':
    'M-22.5 34.51Q-19 37.69 -15.65 36.77M2 37.29Q6.1 37 9.57 33',edge,1.56)
  }
  if(s.crowned)at(side?0:-1.2,11.1,()=>diadem(g,side),side?4:8,1.1)
 })
 if(back)torso(wings)
 if(back)wand(g,-wx,wy,-a)
 else wand(g,wx,wy,a)
 grip(g,back?-px:px,py,back?-a:a,'fff6ef',1.27)
 if(offer)at(side?-22:back?-36:35,73+s.lift,()=>{
  diadem(g,false)
  g.dot(0,5,5.1,3.56,'fff4e5',edge,1.34)
 },side||back?-11:11,.91)
}
