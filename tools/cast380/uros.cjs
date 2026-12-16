'use strict'
const {UROS_GRIP}=require('../../worldtree-cast-grips.js')
const {snow}=require('../cast378/brush.cjs')
const ink='744057',soft='bc869c',milk='fffcf2/f0d9e0',shadow='d9b7cd',berry='b4385f',wine='832f53'
function skirt(g,s){
 const {path,both,paint,at,line}=g
 const sway=[0,-6,7,2,5,-4][s.row]
 // The side view shows the shortened far petals, trailing behind the
 // crown. An unrotated point at the base keeps the same floating height.
 at(s.side?2:0,78,()=>{
  both(()=>{
   path('M-2 -11C-20 -1 -29.57 5.72 -35.32 26.49Q-26.61 19.68 -21.46 20.4Q-21.83 28.35 -17.77 36.01C-7.75 29.02 .87 21.06 3.61 10.53Z','d5b8ce/b494b2',ink,1.49)
   paint('M-8.34 -4.3Q-25.27 5 -31.46 22.44Q-25.27 16.12 -20.96 15.21Q-17.94 5.1 -8.34 -4.3Z','f6e7e6')
   line('M-21.46 20.41Q-18.42 11 -10.31 3.42','85536c',1.03)
   paint('M-13.71 8.62Q-20.81 22.5 -17.17 33.1Q-12.97 30.17 -11.09 27.44Z','e3c7d9')
  })
  path('M-.38 -9.39C-21.71 7.45 -13.21 29.04 -.29 41.13C13.34 28.99 20.32 7.18 -.38 -9.39Z',milk,ink,1.51)
  paint('M-12.06 10.95C-10.85 23.95 -4.06 30.7 -.41 35.03Q9.55 24.08 11.86 12.49Q11.84 26.93 -.27 40.12Q-13.19 25.01 -12.06 10.95Z',shadow)
  paint('M-.29 4.92Q2.09 16.86 -.36 30.21Q-.73 13.18 -4.07 9.59Z','dabacc')
 },sway*.38-(s.side?6:0),s.side?.8:1,1)
 at(s.side?-2:0,69,()=>{
  path('M-10.18 -10.11Q-.76 -14.45 10.78 -9.45C10.53 6.93 14.02 14.49 26.51 28.27C14.17 25.94 6.21 22.08 .21 11.46C-6.4 22.55 -14.79 27.03 -26.71 29.89Q-11.69 9.12 -10.18 -10.11Z',milk,ink,1.37)
  both(()=>paint('M-10 5.11Q-8.19 9.88 -4.44 11.35Q-9.05 19.54 -22.13 26.27Q-15.47 24.2 -8.48 15.89Q-11.86 17.28 -17.03 19.71Z','d0a9bc'))
  path('M-12.68 1.74Q-3.41 6.85 0 6.36L13 1.38L13 5.03Q7.89 7.9 0 11.07Q-7.21 8.37 -12.79 5.83Z','f7bdac/e19499',ink,1.08)
  path('M0 4.11L3.55 8.41L0 15.51L-3.45 8.43Z',berry,ink,1.11)
  paint('M0 6.09L.35 9.38L-2.04 8.71Z',snow)
 },sway-(s.side?4:0),s.side?.68:1,1)
}
function sleeve(g,x,y,hx,hy,open=false){
 const {at,path,paint,dot,line}=g
 const l=Math.hypot(hx-x,hy-y)
 at(x,y,()=>{
  at(0,l,()=>{
   path(open?'M-4 -5Q-11 -4 -6 0Q-8 9 -3 4Q-1 12 2 4Q9 9 6 -1L4 -5Z':'M-4.08 -6.3Q-7.16 5.53 -.54 4.36Q5.38 6.64 4.53 -6.59Z',wine,ink,1.26)
   paint('M-3.77 -.77Q-1.09 -2.78 3.9 -.89Q3.72 1.07 1.44 2.36Z',berry)
   line('M-.08 2.39L-.19 4.27',ink,.99)
  })
  path('M-4.51 0Q0 -6.5 4.9 0Q5.82 '+l*.42+' 11 '+(l-3.31)+'Q1.14 '+(l-7.51)+' -10.59 '+(l-3.41)+'Q-5.48 '+l*.47+' -4.51 0Z',milk,ink,1.36)
  paint('M-5.04 4Q-1.24 '+l*.46+' 3.82 '+(l-6.43)+'Q-.42 '+(l-7.47)+' -9.09 '+(l-4.84)+'Z',shadow)
  at(0,l,()=>line('M-8.78 -6.78Q.16 -10.24 8.81 -6.88',soft,1))
  path('M-6.35 1.26C-6.19 -6.42 5.9 -6.92 6.34 1.07L6.41 4.32Q2.67 8.27 -.83 5.42Q-5.18 6.97 -6.35 4.34Z',milk,ink,1.21)
  paint('M-5.39 1.55Q.2 5.02 5.7 2.61Q4.72 6.18 -.81 4.67Q-4.21 6.24 -5.39 3.79Z',shadow)
 },Math.atan2(x-hx,hy-y)*180/Math.PI)
}
const {cheeks,eye,lip}=require('./portrait.cjs')
const {stage}=require('./stage.cjs')
function plait(g,r){
 const {path,paint,line,at}=g
 at(-22,49,()=>{
  path('M-29 -2Q-43 1 -42 15Q-39 12 -34 14Q-25 10 -29 -2Z',milk,ink)
  paint('M-30 4Q-39 5 -41 14Q-36 9 -34 12Z',shadow)
  for(let i=3;i>=0;i--)at(-i*7.24,.42*i*i-.96*i,()=>{
   path('M4 -4Q-5 -8 -10 1Q-6 8 5 4Q2 .4 4 -4Z',milk,ink,1.29)
   paint('M-9 .8L-4 .02Q-1 2 2 -.47L4 3Q-6 7 -9 .8Z',shadow)
   line('M-4 -2L.64 -3',snow,1.19)
  },i%2?-13:11,1.2-.088*i)
  g.bead(-31.8,2,4.87,berry,ink)
 },r)
}
function fall(g,s){
 const {path,paint,line,at}=g
 at(s.side?11:0,0,()=>{
  path('M-30 41C-34 8 19 4 31 28Q38 58 43 52C42 59 35 65 29 62Q36 71 49 72Q43 83 32 79Q39 88 44 87Q43 93 32 93Q40 97 44 106Q27 99 16 104Q-12 109 -27 96L-42 99L-34 79Q-44 77 -45 73C-27 73 -40 56 -30 41Z',s.back?milk:shadow,ink,1.51)
  paint('M-28 49Q-23 59 -27 69Q-30 79 -40 75Q-36 78 -31 78Q-35 85 -35 92L-27 84Q-26 99 -11 99L16 91Q21 101 42 104L34 95Q28 92 29 86Q35 93 41 88Q29 81 24 65Q31 75 42 76Q23 65 30 38Z',s.back?'d3a9c0':'b888a8')
  line('M28 57Q32 66 38 67M-25 55Q-28 73 -35 76M18 71Q17 90 34 96',soft,1.31)
  if(s.back){
   path('M-32 39Q-31 14 -4 12Q25 10 31 31Q27 62 15 69Q3 79 11 90Q6 97 1 91Q-8 73 -13 65Q-21 80 -30 80Q-13 60 -32 39Z',milk,ink,1.27)
   paint('M-24 46Q-18 57 -18 71Q-11 50 -2 67Q5 80 2 86Q-1 71 14 52Q4 68 -24 46Z',shadow)
   line('M-11 28Q-16 42 -10 51M4 35Q9 51 1 67M20 30Q24 39 18 46',soft,1.11)
   g.glint(-16,23,-22,1.96,'fff')
  }
 },s.attack?-5:0,s.side?.91:.96,1)
}
function fringe(g,s){
 const {path,line,paint,glint}=g
 if(s.side){
  path('M-36 39Q-36 11 -7 12Q24 10 30 34Q31 53 38 54Q28 61 21 57Q20 64 6 64Q13 55 10 48Q7 67 -17 59Q-4 58 -12 37L-22 36L-24 32L-25 38Z',milk,ink)
  paint('M-35 37L-28 34L-24 26L-21 33L-14 33Q-17 29 -11 27Q-7 39 -4 43L-2 53L1.4 51L-7 59Q-10 59 -13 59Q-4 55 -12 37L-23 35L-24 32L-26 37ZM17 30Q16 53 31 56L15 58Z',shadow)
  line('M-11 27L-11 37M-3 34Q4 52 -7 56M13 30Q18 37 16 45',soft,1.21)
  glint(-22,23,-31,1.37,'fff')
 }else{
  path('M-32 41Q-31 20 -19 17Q-9 9 13 14Q34 17 32 45Q33 55 39 54Q29 63 20 50Q16 45 16 36L4 38L2 32L1 38L-13 39L-16 34L-16 39L-26 39Q-29 54 -18 55Q-27 61 -33 54Q-39 52 -35 46Q-34 50 -32 41Z',milk,ink,1.51)
  paint('M-31 40Q-30 25 -23 22L-27 36L-19 36L-16 29L-12 36L-2 36L2 27L6 35L19 33Q18 51 35 55Q21 60 16 36L4 38L2 32L1 38L-13 39L-16 34L-16 39L-26 39Q-29 54 -20 55Q-31 59 -31 40Z',shadow)
  line('M-17 27L-16 36M1.7 25L1.91 34M16 31L16 36M25 31Q25 49 31 50',soft,1.13)
  glint(-21,24,-29,1.78,'fff')
  glint(10,24,16,.91,'fff')
 }
}
function coronet(g,s){
 g.at(s.side?-8:0,14,()=>{
  g.path('M-16 -5L-6 -1L0 -10L6 -1L16 -6L12 6Q.1 3 -12 6Z',milk,ink,1.61)
  g.paint('M-13 -2L-5 1L.12 -6L5 .02L14 -4L12 2L8 4L0 2L-10 4Z',shadow)
  g.path('M-3.28 -.88L0 -6.1L3.41 -.71L0 3.18Z',berry,ink,1.01)
  g.paint('M-2 -1L0 -4L-.32 0Z',snow)
 },s.side?4:-5,s.side?.82:1,1)
}
module.exports=function uros(g,s){
 const {side,back,attack,hurt,row}=s,{at,path,line}=g
 const [x,y]=UROS_GRIP[row][back?2:side?1:0]
 const hx=(x-80)/s.scale,hy=120+(y-134)/s.scale
 const rise=[0,-1,-2,3,-.8,.7][row],a=[-18,-5,5,-31,-9,-23][row]
 const {head}=stage(g,{...s,lift:rise},{tilt:[-4,-1,6,7,-1,2][row],lean:side?attack?5:2:s.prep?1:attack?-2:0})
 if(!back)head(()=>fall(g,s))
 skirt(g,s)
 if(!side&&!back)sleeve(g,12,64+rise,s.cast?28:22,s.cast?83:88)
 if(!back){
  path('M-16 59L-4 71L1 68L4 70L16 58L1 60Z',wine,ink)
  g.bead(side?-9:-2,63.41,3.71,berry,ink)
 }
 head(()=>{
  if(back)fall(g,s)
  if(!side){
   plait(g,a)
   g.mirror(()=>plait(g,a+(s.cast?-5:6)))
  }
  if(!back){
   cheeks(g,s,{skin:'fff6f5/ffe8ed',x:-3.07,eyeY:45.36,rose:'ff9caf',edge:ink,space:11.44},(sign,look)=>{
    eye(g,s,{color:'831a47/e9416d',flat:!attack,h:attack?1.17:.94,tilt:s.cast?-9:-2.82,scale:1.11,look,glow:'ffbd9d'})
   },()=>{
    if(s.cast||hurt)path('M-2.81 .27Q0 -3.5 2.87 -.08L2 1.27L-.86 .85Z','c15470',lip,1.19)
    else line('M-2.67 .24Q-.84 -1.21 2.42 .32',lip,1.47)
   })
   fringe(g,s)
  }
  if(side)at(0,2,()=>plait(g,a-4),0,-1,1)
  coronet(g,s)
 })
 sleeve(g,side?-2:back&&hx>=0?12:-12,64+rise,hx,hy,attack)
}
