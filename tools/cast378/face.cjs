'use strict'
const {lip,skin:peach,mix}=require('./brush.cjs')
// Butter's eyes are about ten units across at y=42. The light comes back
// through the bottom of the iris. A sleepy lid shortens the whole eye,
// including the catchlight, so that it cannot cover the curls or fringe.
const looks={
 maison:[null,null,'laugh'],sari:[null,null,'cat'],veroo:[null,null,'shy'],
 gabia:['783d4b','edac8a','calm'],naia:['3a6b91','96f3e9','curious'],
 posher:['882f50','ff9b9d','dozy'],eshur:['aa3250','ffcd87','laugh'],
 shady:['51466d','a1def0','drowsy'],belita:['922740','ff9c86','laidBack'],
 neti:['3c596a','69e0e3','knowing'],uros:['8a2c4a','ff8199','stern'],
 ifrit:['a04226','fff599','smug'],
 erpin:['89354e','ffd776','sly'],mistletoe:['7e3236','ff8e73','droop']
}
function mouth(g,kind){
 const {path,line,paint}=g
 if(['happy','laugh','grin'].includes(kind)){
  path('M-3.65 -1.75Q-1.35 -1.33 .4 -1.6Q2.6 -1.72 3.64 -2C3.5 5.22 -3.33 5.26 -3.65 -1.75Z','a44a56/e27d79',lip,.97)
  paint('M-2.18 1.18Q-.83 -.45 2.45 .64C1.3 3.41 -1.2 3.57 -2.18 1.18Z','ff998e/ffb8ac')
  if(kind==='grin')paint('M.45 -1.2L2.7 -1.4Q2.6 -.65 1.86 .36Z','fff8e4')
 }else if(kind==='tease'){
  path('M-2.78 -.95Q-.51 -.24 2.66 -1.28Q2.05 2.91 -.04 2.65Q-2.24 2.51 -2.78 -.95Z','ab474c/ff9691',lip,.93)
  paint('M-1.65 1.14Q-.46 .19 1.52 .98Q.48 3 -1.65 1.14Z','ffad9d')
 }else if(kind==='fangs'){
  path('M-3.87 -1.05Q-.04 -.51 4.05 -1.77Q3.08 3.98 .03 3.52Q-2.91 3.51 -3.87 -1.05Z','9e3530/db5741','78332e',1.06)
  paint('M-2.97 -.52L-1.39 -.51L-2.06 1.01ZM1.05 -.72L3.21 -1.06L2 .96Z','fff8db')
  paint('M-1.49 1.74Q.06 .46 2.52 1.23Q.21 4.53 -1.49 1.74Z','ff9d73')
 }else if(kind==='pout')line('M-2.14 .9Q.3 -1.03 2.31 .65',lip,1.26)
 else if(kind==='shy')line('M-1.98 -.08Q-.19 1.59 2.1 -.16',lip,1.26)
 else if(kind==='o'){
  path('M-2.22 .2C-2.46 -2.99 2.19 -3.23 2.18 -.05C2.23 3.49 -2.14 3.18 -2.22 .2Z','bc565d/ffaba0',lip,1.04)
  paint('M-1.39 .89Q-.15 .06 1.36 .82Q.14 2.66 -1.39 .89Z','ffc2a9')
 }else if(kind==='smirk')line('M-2.89 .11Q-.55 1.96 2.83 -.89',lip,1.25)
 else line('M-3.02 -.24Q-1.59 2.37 -.11 .27Q1.37 2.3 3.1 -.29',lip,1.23)
}
const smiles={erpin:'grin',neti:'tease',belita:'smirk',shady:'tease',posher:'cat',mistletoe:'pout',ifrit:'fangs',uros:'pout',gabia:'shy',naia:'cat'}
// Height and curve of the upper lid change together. Keeping the lash on
// the iris keeps the expression legible without a separate eyebrow layer.
const lids={
 calm:[.85,.48,'M-7.13 -3.16Q-5.77 -2.5 -4.36 -3.23Q-.67 -4.93 5.33 -3.27L5.02 -1.83Q-2.81 -3.31 -4.64 -.41L-5.5 1.67Q-6.78 .9 -7.13 -3.16Z'],
 curious:[.79,.64,'M-7.08 -2.58C-3.58 -1.02 -1.77 -5.07 5.44 -3.13L5.09 -1.83Q1.82 -3.16 -4.5 -.4L-5.21 1.48Q-6.53 .52 -7.08 -2.58Z'],
 dozy:[.74,.81,'M-7.04 -3.3C-3.71 -2.29 .61 -2.62 5.33 -2.9L5.14 -1.32Q-.12 -.66 -4.57 -.82L-5.68 1.43Q-6.5 .68 -7.04 -3.3Z'],
 drowsy:[.7,1.06,'M-7.17 -2.46Q-5.69 -1.87 -3.58 -2.12Q.47 -2.27 5.29 -2.54L5.1 -.98Q.3 -.56 -4.48 -.37L-5.57 1.65Q-6.72 .14 -7.17 -2.46Z'],
 droop:[.69,1.08,'M-7.23 -1.9Q-6.51 -1.44 -5.01 -1.62Q-2.76 -2.46 1.73 -3.01L5.47 -3.28L5.26 -1.6Q.7 -1.52 -4.52 .32L-5.84 1.8Q-6.86 .88 -7.23 -1.9Z'],
 knowing:[.71,1.07,'M-7.19 -2.94Q-4.21 -2.03 -2.47 -2.66Q2.02 -3.45 5.39 -2.11L5.18 -.63Q-1.01 -1.77 -4.38 -.39L-5.43 1.42Q-7.11 .13 -7.19 -2.94Z'],
 laidBack:[.79,.64,'M-7.31 -3.86L-4.84 -3.51Q-.36 -3.84 5.44 -2.71L5.03 -1.3Q1.15 -2.33 -4.12 -1.21L-5.54 1.51Q-6.83 .26 -7.31 -3.86Z'],
 smug:[.75,.82,'M-7.15 -3.33Q-2.83 -2.16 .12 -2.72L5.46 -3.43L5.06 -1.85Q.35 -.61 -4.66 -.75L-5.46 1.26Q-6.73 -.13 -7.15 -3.33Z'],
 sly:[.85,.37,'M-7.18 -4.58Q-6.41 -4 -4.35 -4.22Q-.84 -4.81 5.58 -2.69L5.06 -1.18Q-.45 -2.7 -3.48 -1.56Q-5.1 -.98 -5.34 1.35Q-7.04 .05 -7.18 -4.58Z'],
 stern:[.81,.65,'M-7.16 -5.14Q-5.57 -4.4 -3.74 -4.68Q-1.86 -5.02 .85 -4.04L5.65 -2.09L5.16 -.66Q-.4 -2.94 -3.41 -2.16Q-5.19 -1.6 -5.23 1.43Q-7.28 -.89 -7.16 -5.14Z'],
 wide:[1,0,'M-7.36 -3.42Q-6.52 -3.11 -5.26 -4.31C-2.4 -6.87 2.65 -6.43 5.54 -3.14L5.3 -1.61C2.14 -4.97 -4.61 -4.43 -5.41 1.58Q-6.86 .28 -7.36 -3.42Z']
}
function eye(g,s,upper,lower,kind) {
 const {paint,dot,at,line}=g
 const side=s.side
 const ink=s.id==='ifrit'?'6d302b':'61363c'
 const joy=['laugh','happy'].includes(kind)||s.id==='erpin'&&!s.cast
 if(s.blink){
  if(s.hurt)line('M-4.7 -2.75Q-.35 -.36 3.49 .1Q-.37 .68 -4.3 2.6',ink,1.65)
  else paint(joy?'M-5.8 .78C-4.28 -5.22 1.96 -4.26 4.67 .14Q.18 -3.11 -3.65 1.22Q-5.23 1.98 -5.8 .78Z':'M-5.97 -1.75C-3.87 .44 .1 1.62 4.82 -.9C2.1 3.76 -4.65 2.7 -5.97 -1.75Z',ink)
  return
 }
 const [height,y,lash]=(s.cast?lids.stern:lids[kind])||lids.wide
 const sleepy=height<.8
 const gaze=side?1.06:s.id==='neti'?.03:s.id==='naia'?.84:.51
 at(0,y,()=>{
  paint('M-6.2 1.64C-6.67 -3.94 -3.62 -5.27 .45 -5.03Q6.3 -4.68 5.45 1.61C4.98 5.4 -.61 6.03 -3.02 4.58Q-4.99 3.91 -6.2 1.64Z','ead0cc/fffdf4')
  at(gaze,-.06,()=>{
   paint('M-4.14 .52C-4.21 -7.21 4.23 -7.19 4.23 .08C4.52 7.42 -4 7.48 -4.14 .52Z',upper+'/'+mix(upper,lower,.86))
   paint('M-3.52 2.37C-2.19 .84 1.31 .33 3.61 2.08Q3.46 4.91 .25 5.16Q-2.49 5.32 -3.52 2.37Z',mix(lower,upper,.35)+'/'+lower)
   paint('M-2.64 3.32Q-.87 4.3 2.43 3.29Q.7 5.66 -2.64 3.32Z',mix(lower,'fffae5',.42))
   paint('M-3.97 -.87Q-3.84 3.41 -.9 4.73Q-4.75 3.49 -3.97 -.87ZM3.94 -1Q4.72 3.01 .85 4.96Q3.89 2.33 3.94 -1Z',upper+'99')
   if(kind==='laugh'||(s.id==='erpin'&&!s.cast)){
    paint('M-.74 -2.88Q-.44 -.21 2.32 .03Q-.35 .48 -.68 3.32Q-1.12 .38 -3.62 .14Q-1.04 -.17 -.74 -2.88Z','fff5bccf')
   }else{
    dot(-1.85,sleepy?-.1:-1.24,sleepy?.69:.86,sleepy?.72:.87,'fff7e5bf')
   }
  })
 },0,side?.9:1,height)
 paint(lash,ink)
 if(!sleepy)paint('M-6.1 -1.31Q-7.24 -.43 -7.65 -2.33Q-6.34 -1.96 -5.5 -2.96Z',ink)
}
function cheek(g,s){
 const warm=s.id==='ifrit',dark=s.id==='belita'
 g.paint('M-6.11 -1.38C-5.98 -6.78 4.33 -7.16 5.86 -2.41Q7.05 1.41 3.17 4.94Q-6.09 5.88 -6.11 -1.38Z',warm?'ff6848/f9784b':dark?'ef8a84/f6a18b':'ff9e9b/ffc0ae')
 g.paint('M-3.94 -.05L-2.64 -2Q-2.51 -.75 -3.5 .42ZM-.97 1L.19 -1.3Q.67 -.55 -.52 1.44Z','fff1daba')
}
function face(g,s){
 const [upper,lower,kind]=looks[s.id]
 const skin=s.id==='belita'?'f2b197/ffdec5':s.id==='ifrit'?'fa9c58/ed8348':peach+'/fff8ee'
 const second=s.id==='belita'?['a85437','ffde73']: [upper,lower]
 const {at,path,paint,mirror}=g
 const lips=s.hurt?'pout':s.talk?(s.id==='eshur'?'grin':'o'):s.cast?(s.attack&&s.id==='ifrit'?'fangs':'o'):smiles[s.id]||kind
 const skinInk=s.id==='ifrit'?'893f34':'75403c'
 if(s.side){
  path('M-18 22C-22 27 -20 33 -22 41C-22 43 -27.1 44 -25.38 50C-23.82 55.46 -17.7 57.52 -6.4 57.38C7 57 19 48 19 35L18 20Z',skin,skinInk,1.42)
  paint('M-20.92 34Q-16 38 -9 36Q-6 42 -8 52L3 49L4 28L-18 26Z','b95b513a')
  at(-8.23,49.56,()=>cheek(g,s),8,-1.08,.94)
  if(upper)at(-15.56,42.02,()=>eye(g,s,upper,lower,kind),0,-.966,1)
  at(-19.78,50.55,()=>mouth(g,lips),0,.77,1)
 }else{
  path('M-20 24C-24 37 -18.1 39.69 -21.22 44.1C-25.1 54.41 -15.64 57.21 .15 57.42C14.88 57.41 25.45 55.01 21.58 44.39C18.3 40.4 24.3 33 19 24Z',skin,skinInk,1.46)
  paint('M-21 39Q-16 39 -10 33C-4 38 7 37.5 15 33Q20 42 20 43L21 25L-19 25Z','b95b5135')
  at(-15.38,49.4,()=>cheek(g,s),15)
  mirror(()=>at(-15.46,49.4,()=>cheek(g,s),14))
  if(upper){
   at(-9.48,41.96,()=>eye(g,s,upper,lower,kind))
   at(9.49,41.96,()=>eye(g,s,...second,kind),0,-1,1)
  }
  at(.14,50.14,()=>mouth(g,lips))
 }
}
module.exports={face,looks}
