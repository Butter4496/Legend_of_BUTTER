'use strict'
const {cream,skin,honey}=require('../cast378/brush.cjs')
const {NETI_ARC,NETI_GLOVES}=require('../../worldtree-cast-grips.js')
const {arm,pendant}=require('../cast378/outfit.cjs')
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
const {cheeks,eye,lip}=require('./portrait.cjs')
const {shoes,stage}=require('./stage.cjs')
function mane(g,s){
 const {path,paint,line,at,glint}=g
 at(s.side?9:0,0,()=>{
  path('M-31 37Q-17 8 4 13Q35 13 31 49Q31 58 40 53Q39 61 29 63Q43 65 39 74Q34 70 31 71Q36 77 35 87Q25 80 14 86Q2 90 -4 83Q-10 89 -24 84Q-30 84 -37 91Q-38 81 -33 76Q-39 79 -45 78Q-42 68 -30 64Q-43 64 -44 54Q-32 61 -31 37Z',s.back?hair:'d04451/982e46',ink)
  paint('M-37 60Q-30 61 -27 51Q-18 61 -19 72L-30 76Q-26 68 -34 73Q-30 68 -24 64ZM-16 77Q-9 72 -13 62Q0 75 9 57Q11 69 27 66Q22 73 28 78Q22 74 16 81L7 77Q5 83 -6 83Z',shade)
  line('M27 38Q28 68 36 53M30 71Q24 64 28 61M-30 66Q-20 66 -20 49',shade,1.37)
  if(s.back){
   path('M-32 34Q-25 11 -1 12Q32 11 31 42Q33 57 26 62C25 71 19 73 12 75Q13 61 3 59Q3 64 -9 71L-13 64Q-19 73 -22 69Q-21 59 -32 49Z',hair,ink)
   paint('M-30 39Q-24 52 -16 50L-14 44L-9 53Q-4 53 -6 29Q-1 42 5 47L16 40Q16 56 29 49L26 60Q16 54 15 70Q9 54 3 57Q4 62 -8 68L-11 61L-18 65Q-17 56 -30 49Z',red)
   line('M-24 40Q-20 48 -24 54M-3 40Q-5 52 1 57M19 39Q15 48 22 55',shade,1.27)
   glint(-16,35,-14,1.46)
  }
 },s.wind*2+(s.cast?-3:0),s.side?.85:1,1)
}
function lens(g,x,y,r,k=1){
 g.at(x,y,()=>{
  const {dot,path,paint}=g
  dot(0,0,11.15,10.38,'fff0bc/dca063',ink,1.6)
  dot(0,-.28,8.19,7.61,'405370/5c95b8',ink,1.28)
  paint('M-7 -2Q-3 -9 3 -6L-7 .09ZM-6 4L5 -5L7 -3L-2 6Z','c6edfa')
  path('M-5 7Q1 9 5 7','ffe6ac',null)
 },r,k)
}
function pilot(g,s){
 const {path,paint,line,at,glint}=g
 if(s.side){
  path('M-24 20Q-16 8 5 13Q20 11 29 38Q32 51 26 57Q26 51 21 50Q19 62 11 61Q16 57 7 48Q7 57 -16 61C-9 55 -14 40 -17 37Q-25 39 -38 34Q-32 33 -24 20Z',hair,ink)
  paint('M-34 34Q-22 33 -22 24Q-14 35 -8 34Q-4 52 -13 59Q-10 48 -17 36L-28 36Z',red)
  line('M-9 26Q-11 43 -6 47M13 38Q14 49 20 53',shade,1.22)
  glint(-26,29,-28,1.41)
 }else if(!s.back){
  path('M-32 45Q-35 10 1 13C24 11 35 23 32 42Q34 55 27 59Q19 61 16 57Q25 54 21 43Q22 37 17 35Q3 35 -.01 32Q-10 36 -20 35Q-30 39 -27 53L-33 56Z',hair,ink)
  paint('M-30 33Q-19 36 -5 27Q6 32 17 29Q21 33 27 34L25 37L29 39Q31 53 19 57Q24 54 21 42Q22 36 16 34L-.07 32L-21 35L-27 41Z',red)
  line('M-22 34Q-9 34 -5 23M1 25Q7 34 18 33.9M24 43Q25 48 24 50',shade,1.2)
  glint(-18,28,-17,1.36)
  glint(13,29,12,.93)
  path('M-2 23Q.84 31 7 35Q0 35 -3 31L-5 22Z',navy,ink,1.04)
 }
 if(s.side){
  path('M-30 18Q-3 15 29 29L31 35Q9 28 -30 25Z',navy,ink)
  lens(g,-25,15,-11,.91)
  lens(g,-10,17,8,1)
  at(9,35,()=>horn(g),7,-1.31,1.31)
 }else{
  path('M-33 23Q-1 12 32 23L35 30Q1 19 -34 31Z',navy,ink)
  if(!s.back){
   lens(g,-14,16,-12)
   lens(g,8,15,4)
  }
  g.both(()=>at(-30,36,()=>horn(g),-14,1.27,1.25))
 }
}
module.exports=function neti(g,s){
 const {at,path,line}=g,{walk,cast,back,side}=s
 const {head,cloth,torso}=stage(g,s,{tilt:cast?5.32:-3.1,lean:cast?-1.41:1.05,sink:.6})
 shoes(g,s,{gap:10.59,offset:-1.8,trim:'fdc172',boot:1,stocking:'efe7df',shoe:navy,sole:'a65855',buckle:true})
 if(!back)head(()=>mane(g,s))
 const wings=()=>{
  if(!side)at(-22,67,()=>flight(g),cast?24:7,1.07)
  at(side?20:22,69,()=>flight(g),cast?-33:-9,-1.18,1.18)
 }
 if(!back)torso(wings)
 cloth(()=>{
  path('M-16 61L-5 52L15 59L13 71L20 92L2 96L.31 92L-3 96L-20 93L-14 76Z',navy,ink)
  path('M-11 60L8 58L13 77L-13 77Z',cream,ink)
  path('M-12 55L-6 55L11 74L9 76L-15 61Z',navy,ink,1.12)
  path('M6 58L12 60L-10 79L-14 73Z',slate,ink,1.06)
  path('M-15 76Q1 78 14 75L15 80Q1 84 -16 81Z','734c54',ink,1.11)
  line('M-18 91L-5 93M5 93L17 90','7495b0',1.62)
  if(walk)pendant(g,side?-9:-1,72,4.41,light)
 })
 if(walk)torso(()=>{
  if(!side)arm(g,-15,60,-21,83+s.wind*4,navy,slate,navy)
  arm(g,side?5:13,62,side?-1+s.wind*13:19,84-s.wind*3,navy,slate,navy)
 })
 head(()=>{
  if(back)mane(g,s)
  else{
   cheeks(g,s,{x:-4.1,space:11.95,eyeY:44.17,rose:'ff9d9d'},(sign,look)=>{
    eye(g,s,{flat:true,color:'26637b/6adacf',glow:'d4fff8',h:cast?1.08:.85,tilt:cast?-8:3.2,scale:1.08,look:look+sign*.66})
   },()=>{
    if(s.blink)line('M-3 .05Q-.43 1.71 3 -.67',lip,1.16)
    else path('M-4.8 -1.31L3.07 -2.07L2 2.72Z','fffef1',lip,1.2)
   })
   if(!side)line('M-22 37.6L-15 35.4M2 37Q5 38 10 37.56',ink,1.39)
  }
  pilot(g,s)
 })
 if(back)torso(wings)
 if(!walk)at(0,s.lift,()=>charge(g,s))
}
