'use strict'
const {UROS_GRIP}=require('../../worldtree-cast-grips.js')
const {snow}=require('./brush.cjs')
const {face}=require('./face.cjs')
const ink='744057',soft='bc869c',milk='fff9f5/f5dce1',shadow='dcbfd1',berry='b4385f',wine='832f53'
function braid(g){
 const {at,path,paint,bead}=g
 path('M-32 -1Q-46 2 -39 17Q-38 11 -33 9Q-29 6 -32 -1Z',milk,ink)
 for(let i=3;i>=0;i--)at(-i*7.4,i%2?-.45:.6,()=>{
  path('M4 -4Q-4 -7 -9 0Q-4 8 4 4Q1 1 4 -4Z',milk,ink,1.29)
  paint('M-8 .3Q-4 3.4 2 .9L3 3Q-3 7 -8 .3Z',shadow)
 },i%2?14:-9,1-i*.04)
 bead(-32,1,3.86,berry,ink)
}
function fall(g,s){
 const {path,line,paint}=g
 path(s.side?'M-5 16Q13 9 27 33Q30 47 27 54Q29 59 37 61Q44 62 46 56Q48 64 37 67Q45 71 50 72Q49 81 34 77Q54 87 52 100Q39 94 32 96L4 88Z':
 'M-29 40Q-24 7 0 14Q31 10 30 43Q27 53 36 58Q37 64 30 64Q38 75 44 71Q39 83 29 77Q27 89 18 92Q-1 99 -16 90Q-28 90 -30 76Q-39 78 -43 72Q-37 73 -31 60Q-35 60 -36 54Q-30 56 -29 40Z',s.back?milk:shadow,ink,1.58)
 if(s.back){
  paint('M-26 38Q-20 60 -6 55Q7 46 25 43Q17 66 28 74Q8 70 11 89Q0 84 -3 74Q-19 76 -26 38Z',shadow)
  line('M-14 34Q-20 58 -6 68M9 57Q17 49 13 29M16 60Q13 73 27 79',soft)
 }
}
function crown(g,s){
 const {path,at,line,paint,dot}=g
 if(s.side){
  path('M-22 40Q-29 36 -24 26Q-16 12 2 14C19 14 27 24 27 44Q31 57 35 54Q27 66 14 57Q15 62 6 65Q-7 62 -8 54Q-5 49 -7 40Q-17 40 -22 37Z',milk,ink)
  paint('M-22 34Q-19 37 -9 36Q-1 35 3 29Q2 41 5 51L-3 47Q-5 56 9 61Q-9 62 -6 39Q-21 41 -22 34Z',shadow)
  line('M-16 28L-16 38M-7 25L-7 39M16 36Q14 53 23 54',soft)
 }else if(!s.back){
  path('M-29 43Q-30 13 1 13Q32 11 29 39Q31 50 35 46Q34 54 28 53Q30 60 22 61Q12 64 13 57Q23 53 20 41L17 38Q9 40 5 38Q-5 40 -10 38L-19 38Q-24 51 -14 57Q-16 65 -24 61Q-31 57 -28 52Q-37 52 -34 45Q-31 50 -29 43Z',milk,ink,1.52)
  paint('M-18 33Q-5 36 11 34L20 30L23 39Q24 55 32 51Q24 55 21 42L19 37L6 38L-7 38L-18 37Z',shadow)
  line('M-10 25L-10 38M4 29L5 38M15 26L17 38M-20 44Q-21 51 -28 52',soft)
 }
 at(s.side?-9:0,15,()=>{
  path('M-11 2L-15 -10L-6 -5L0 -17L6 -5L15 -10L11 2Q0 -1 -11 2Z',milk,ink,1.5)
  path('M0 -12L3 -6L0 -2L-3 -6Z',berry,ink,1.12)
  dot(-.4,-7,1,1,snow)
 },s.side?-9:0,s.side?.82:1,1)
 dot(-12,23,2.65,1.5,snow)
}
function skirt(g,s){
 const {path,both,paint,at,line}=g
 const wave=[0,-6,7,2,5,-4][s.row]
 at(0,78,()=>{
  both(()=>path('M-6 -9Q-26 2 -34 30Q-24 23 -14 29L-15 37Q6 23 4 4Z',shadow,ink))
  path('M-1 -9Q-27 8 -1 41Q27 9 -1 -9Z',milk,ink,1.56)
  paint('M-12 17Q-10 23 -1 32Q10 18 10 12Q9 29 -1 40Q-10 29 -12 17Z',shadow)
 },wave*.42)
 at(0,69,()=>{
  path('M-10 -9L10 -9Q11 5 26 30Q12 25 .1 13Q-9 30 -26 31Q-13 15 -10 -9Z',milk,ink)
  path('M-13 2L0 7L13 2L13 6L0 12L-13 6Z','e3a4a8',ink,1.22)
  path('M0 5L3 9L0 16L-3 9Z',berry,ink)
 },wave)
}
function sleeve(g,x,y,hx,hy,open=false){
 const {at,path,paint,dot}=g
 const l=Math.hypot(hx-x,hy-y)
 at(x,y,()=>{
  at(0,l,()=>{
   path(open?'M-4 -5Q-11 -4 -6 0Q-8 9 -3 4Q-1 12 2 4Q9 9 6 -1L4 -5Z':'M-4 -6Q-7 5 0 5Q6 5 4 -6Z',wine,ink,1.3)
   dot(0,.3,2.54,2.4,berry)
  })
  path('M-5 0Q0 -7 5 0L10 '+(l-4)+'Q0 '+(l-1)+' -10 '+(l-4)+'Z',milk,ink)
  paint('M-5 3Q-3 '+(l-5)+' 5 '+(l-4)+'H-9Z',shadow)
 },Math.atan2(x-hx,hy-y)*180/Math.PI)
}
module.exports=function uros(g,s){
 const {side,back,attack,hurt,row}=s,{at,path,both,line}=g
 const [x,y]=UROS_GRIP[row][back?2:side?1:0]
 const hx=(x-80)/s.scale,hy=120+(y-134)/s.scale
 const lean=side?(attack?-5:hurt?2:-2):s.prep?1:attack?-2:0
 const rise=[0,-1,-2,3,-.8,.7][row],a=[-16,-5,4,-30,-9,-19][row]
 if(!back)at(0,rise,()=>fall(g,s))
 skirt(g,s)
 if(!side&&!back)sleeve(g,12,64+rise,s.cast?24:20,s.cast?84:88)
 if(back)sleeve(g,hx<0?-12:12,64+rise,hx,hy,attack)
 at(lean,rise,()=>{
  if(!back)path('M-13 58L0 68L12 57L0 61Z',berry,ink)
  if(!side)both(()=>at(-21,51,()=>braid(g),a,.95))
  if(back)fall(g,s)
  else face(g,s)
  crown(g,s)
  if(side)at(12,48,()=>braid(g),-a,-1.08,1)
 })
 if(!back)sleeve(g,side?-2:-12,64+rise,hx,hy,attack)
}
