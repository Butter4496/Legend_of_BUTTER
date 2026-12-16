'use strict'
// Chin at 61, eye line at 44. Draw the far and near eye separately so
// the lashes can turn away from the nose on a three-quarter head.
const ink='60383a', lash='542e35', lip='893b43'
function cheeks(g,s,paintFace={},eyes,mouth){
 if(s.back)return
 const {path,paint,dot,at,line}=g
 const {skin='fff6ee/ffe9df',rose='ffa89e',shade='cf696a',edge='733d3e',x=-3,eyeY=44,space=11.2,look=0}=paintFace
 if(s.side){
  path('M-30.6 31Q-36 37 -33 45C-39.2 51 -34 57.9 -26 59.6Q-16 62.8 -5 59.4Q10 56 10 40L10 24L-24 20Z',skin,edge)
  paint('M-34.7 52Q-31 61 -9 58L-5 59Q-25 65 -33 55Z',shade+'61')
 }else{
  path('M-27 26Q-29 34 -28.5 44C-34.3 51 -27.7 59.1 -15.4 59.9Q-4.6 61.6 8.6 60.1C23 60.2 30.5 52.2 25 43.3L23 26Q-2 10 -27 26Z',skin,edge)
  paint('M-29.7 50.8C-25.4 62.2 15.9 60.6 22.7 54.6Q18 59.2 8.5 59.5Q-26.5 62.6 -29.7 50.8Z',shade+'68')
 }
 function blush(cx,cy,width){
  at(cx,cy,()=>{
   dot(0,0,width,5.25,rose+'6b')
   dot(.04,.13,width*.82,4.5,rose+'bd')
   line('M-2.2 1.15L-.94 -1.67M.83 1.41L2 -.94',shade+'c7',.91)
  },-6)
 }
 if(s.side){
  blush(-15.8,51.7,8.4)
  if(eyes)at(-24.3,eyeY,()=>eyes(1,look-.94),0,.92,1.08)
  if(mouth)at(-30.72,52.52,mouth,0,.59,.86)
 }else{
  blush(x-18.8,51.9,7.05)
  blush(x+19.7,52.1,8.35)
  if(eyes){
   at(x-space,eyeY+.25,()=>eyes(-1,-look-.25),0,-.94,1)
   at(x+space,eyeY,()=>eyes(1,look-.05))
  }
  if(mouth)at(x-.55,53.1,mouth)
 }
}
// White fleck and a coloured lower rim are kept well apart, even at 1x.
function eye(g,s,options={}){
 const {at,paint,line,path,dot}=g
 const {color='9f3e49/ed7260',glow='ffcc85',flat=false,wide=false,star=false,
  close=s.blink,up=false,tilt=0,scale=1,h=1,look=0,edge=lash,lashTip=true}=options
 at(0,0,()=>{
  if(close){
   path(up?'M-5.8 2.2Q.2 -4.8 6.35 .76Q7.3 1.82 6 2.24Q-.23 -.4 -5.8 2.2Z':
    'M-6 0Q1.4 2.56 6.29 -.54Q7.18 .4 6 1.64C2.6 4 -3.6 3.3 -6 0Z',edge,edge,.66)
   if(lashTip)paint(up?'M4 0L8.2 -.6L5.6 1.5Z':'M3.6 1L8.5 -.54L5.8 1.72Z',edge)
   return
  }
  const lid=flat?-2.15:wide?-5.1:-4
  path(flat?'M-6.51 -1.38Q-3 8 5.42 4.48L6.27 -2Z':'M-6.37 1.4Q-3.6 7 3.6 5.02Q7 3 6 -1Q.6 -8 -5.1 -2Z','fffefa',null)
  at(look,0,()=>{
   const d=flat?'M-4.75 -2.12Q-5.02 4.89 -2.38 5.15Q1.1 6.07 3.8 4.88Q5.52 2.67 4.6 -2.27Z':
    'M-4.85 -2.5Q-5.53 5.12 -1.66 5.39Q.72 6 3 5Q5.55 3.27 4.85 -2.95Q2 -6.53 -4.85 -2.5Z'
   path(d,color,edge,1.02)
   paint(flat?'M-4.18 -1.68L4.39 -1.86L4.39 .75Q.46 -.04 -4.23 1Z':
    'M-4.31 -2.5Q-.33 -6.03 4.33 -2.6L4.06 .05Q1.7 -1.31 -4.45 .56Z','551c345e')
   paint('M-3.73 3.25Q.5 4.44 3.92 2.75Q1.9 6.65 -2.54 4.68Z',glow)
   if(star){
    paint('M.1 -3.68Q.74 -.24 3.99 .43Q.6 1.22 .2 4.22Q-.67 1.32 -3.66 .7Q-.67 -.25 .1 -3.68Z',glow)
    dot(3.29,2.76,.8,.77,'fffadb')
    dot(-3.5,-1.8,1.28,1.12,'fffaf0')
   }else{
    dot(-2.86,flat?1:-1.16,flat?1.08:1.51,flat?.84:1.35,'fffdf8')
    dot(2.91,flat?3:2.28,.75,.68,'fff3e1')
   }
  },0,flat?.98:1.025,1)
  at(0,lid,()=>{
   path(flat?'M-7.05 .24Q-3.72 -1.56 6.53 -1.49L8 -.74Q6.9 1.91 5.55 2.78L5.16 .73Q-.55 .49 -7.05 .24Z':
    'M-6.57 4.6C-6.19 -2.17 1.68 -2.54 6.11 -.19L7.75 .9Q7 3.18 5.58 4.1Q5.03 -1.82 -3.01 1.1Q-4.99 2.03 -6.57 4.6Z',edge,edge,.69)
   if(lashTip)paint(flat?'M4 .4L8.48 -2.93L7.18 .63Z':'M4.5 .74Q7.02 1.2 8.67 -1.69Q8.53 2.86 5.15 3.54Z',edge)
  })
 },tilt,scale,h)
}
function smile(g,k=1,fang=false){
 g.at(0,0,()=>{
  g.path('M-4.48 -1.81Q.12 -.49 4.18 -2.32C4.41 4.85 -3.31 4.68 -3.72 -.65Z','a33642/d35c57','753135',1.15)
  g.paint('M-2.5 1.04Q-.25 -.76 3 -.46Q1.63 3.06 -1.25 2.06Z','ff9580')
  if(fang)g.path('M1.17 -1.53L2.93 .64L3.69 -1.69Z','fff9e4',lip,.55)
 },-3,k)
}
module.exports={ink,lip,lash,cheeks,eye,smile}
