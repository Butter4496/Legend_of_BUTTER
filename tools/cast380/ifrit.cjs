'use strict'
const {snow}=require('../cast378/brush.cjs')
const {arm,grip:hold}=require('../cast378/outfit.cjs')
const ink='733233',hot='ff7736/f15931',glow='ffdf70',gold='ffb647',ember='dc4230',dark='763242',skin='ed8349'
function curl(g){
 const {path,paint,line}=g
 path('M10 3Q5 -14 -2 -13Q-13 -12 -15 -3Q-14 -6 -12 -6Q-15 -1 -11 6Q-7 15 1 8Q-6 9 -5 4Q-3 -.12 4 8Z','ffbc42/e45f2b',ink,1.39)
 paint('M-13 -4Q-5 -16 .5 -6Q-7 -10 -9 -3Q-13 3 -5 9Q-12 8 -11 -6ZM4 5Q3 2 5 1L9 3Z','ffdc64')
 line('M-5 -12L-3 -9M-11 -7L-8 -6M-12 -1L-9 -1M-9 5L-7 4','ac4631',.94)
}
function duelist(g,s){
 const {at,path,paint,line,dot}=g
 const poses=s.side?[[-11,79,52],[3,63,38],[-20,82,-111],[-13,84,63]]:
 [[7,78,50],[21,64,32],[5,83,113],[4,82,64]]
 const [x,y,angle]=poses[s.walk?0:s.row]
 const grip=y+(s.walk?s.wind*2:0),rad=angle*Math.PI/180
 const ax=x-9*Math.sin(rad),ay=grip+9*Math.cos(rad)
 arm(g,s.side?-10:-13,65,ax,ay,ember,gold,skin)
 arm(g,s.side?0:13,64,x,grip,ember,gold,skin)
 at(x,grip,()=>{
  path('M-2 16L-2 -6L2 -6L2 16Z',dark,ink)
  path('M-4 -7L-5 -44L0 -54L5 -44L4 -7Z',glow,ink,1.45)
  paint('M0 -51L3.7 -43L3 -8L-.5 -9Z',hot)
  line('M-2 -40L-1.8 -12',snow,1.68)
  path('M-9 -12L0 -8L9 -12L8 -6L0 -4L-9 -6Z',gold,ink,1.41)
  path('M-3.86 -8L0 -12.14L3.63 -8.2L0 -4.56Z',ember,ink,1.01)
  paint('M-1.45 -8.28L0 -10.36L.87 -8.64Z',snow)
  hold(g,0,9,0,'d56b3e',.99)
  hold(g,0,.45,0,skin,1.03)
 },angle)
}
const {shoes,stage}=require('./stage.cjs')
const {cheeks,eye}=require('./portrait.cjs')
function flare(g,s){
 const {path,paint,line}=g
 path('M-30 30Q-32 19 -23 14Q-24 21 -19 24Q-20 15 -8 12Q-12 20 -2 12Q6 6 19 4Q14 11 25 15Q33 19 29 31Q35 33 36 26Q44 35 34 49Q30 55 40 54Q38 68 23 67Q26 74 16 81Q15 76 12 75C6 81 -3 81 -9 78Q-19 87 -28 78Q-21 79 -19 72Q-37 72 -40 59Q-32 63 -33 55Q-44 42 -35 29Q-34 33 -31 30Z',hot,ink,1.6)
 paint('M-37 60Q-24 71 -28 45L-19 57L-2 70L16 52Q29 57 35 48Q31 56 38 55Q37 65 21 65Q24 73 17 78L15 71Q1 81 -8 75Q-15 81 -23 79Q-16 75 -17 68Q-35 71 -37 60Z','ce3d38')
 paint('M-29 41Q-35 32 -25 19L-20 31Q-11 19 -3 20Q1 12 17 6Q12 15 20 17Q30 24 21 29Q28 33 31 26Q37 34 31 42Q24 61 8 57Q-8 70 -24 56Z','ffaf38')
 paint('M-18 34Q-15 27 -4 24L-8 28Q7 24 11 16Q12 22 17 24Q21 30 14 37L0 44Z',glow)
 line('M-31 50Q-26 54 -24 56M9 13Q2 16 1 20M30 37Q31 39 26 44','ffe57f',1.74)
 if(s.back){
  path('M-19 45Q-15 37 -5 45Q-8 33 4 27Q0 39 14 37L17 31Q25 45 13 52Q11 58 16 58Q3 71 -14 60Q-26 57 -19 45Z',gold,ink,1.04)
  paint('M-7 48Q-2 50 4 39Q9 47 4 52L12 49Q11 58 0 59Q-15 57 -7 48Z','fff175')
 }
}
function widow(g,s){
 const {path,line,paint}=g
 path('M-28 36Q-18 31 -19 23Q-14 27 -10 26Q-2 23 -2 16Q.77 20 1 22Q6 13 16 9Q12 18 16 22Q24 26 23 34Q17 28 13 32L9 31Q4 40 -4 39Q-9 32 -19 36Z','ffa835/ffcf46',ink,1.39)
 paint('M-18 33Q-12 29 -9 30Q0 28 4 21Q4 24 3 28Q10 26 12 20Q11 28 16 30L8 29Q4 35 -3 37Q-11 31 -18 33Z','fff07c')
 line('M-22 41Q-16 41 -11 42M3 41Q10 40 14 37',ink,1.72)
}
function bodice(g,s){
 const {path,paint,line}=g
 path('M-16 53L16 54L15 73L22 95L6 97L0 92L-6 98L-22 95L-14 74Z','ad4741/6a2734',ink)
 path('M-16 60L0 71L16 60L12 75L17 83L7 82L2 88L-3 85L-11 84L-18 83L-13 74Z','f37a36/b53332',ink)
 path('M-11.75 60L-5 63L11 60L15 62L4 78L0 84L-15 62Z',gold,ink,1.25)
 path('M-6 72L0 81L7 72L0 66Z',hot,ink,1.16)
 paint('M-4 72L0 67L-1 73Z',glow)
 line('M-18 92L-7 95L-2 90M3 89L9 94L18 92',gold,1.57)
 if(!s.carry)g.both(()=>{
  path('M-12 58Q-24 51 -28 65L-24 72L-13 69Z',hot,ink,1.37)
  line('M-25 68Q-19 63 -15 65',glow,1.16)
 })
}
module.exports=function ifrit(g,s){
 const {side,back,carry,attack,gesture,prep}=s
 const {at,line,path}=g
 const {head,cloth,torso}=stage(g,s,{tilt:attack?7:prep?-8:s.hurt?-5:s.mix(-4.4,6),lean:attack?3:prep?-2:s.mix(-.5,1.7),sink:2.55})
 shoes(g,s,{stocking:dark,shoe:'a73636',sole:'652837',trim:gold,boot:1,gap:10.23,offset:.61,buckle:true})
 if(!back)head(()=>at(side?4:0,0,()=>flare(g,s),0,side?.83:1,side?.94:1))
 if(back&&carry)at(0,s.lift,()=>g.mirror(()=>duelist(g,s)))
 cloth(()=>bodice(g,s))
 if(!carry)torso(()=>{
  if(!side){arm(g,16,62,24,84,ember,gold,skin);hold(g,24,84,-18,skin,.97)}
  arm(g,side?2:-15,63,side?-21:-27,s.mix(85,67),ember,gold,skin)
  hold(g,side?-21:-27,s.mix(85,67),21,skin,1.06)
 })
 head(()=>{
  if(back)flare(g,s)
  else{
   cheeks(g,s,{skin:'ce4f35/f89046',edge:ink,shade:'a3382a',rose:'ff9c51',x:-4.26,eyeY:45.18,space:11.05},(sign,look)=>{
    eye(g,s,{color:'ff9734/ffe458',glow:'fff68a',look,flat:true,h:s.attack?.93:1.05,scale:1.01,tilt:-11,edge:'78212a'})
    if(!s.blink)line('M-.88 -1.5L-.45 2.89','e58431',1.22)
   },()=>{
    if(s.hurt)line('M-3 1Q-.07 -2 3.12 .24',ink,1.37)
    else{
     path('M-4.32 -1.51Q.17 -.03 5 -2.13C4.11 5.7 -3.16 4.73 -4.32 -1.51Z','af3e3d',ink,1.15)
     path('M-3.86 -1.25L-2 1.96L-.04 -.66L2.17 1.62L4.59 -1.82Q.32 -.12 -3.86 -1.25Z','fff4d5',ink,.84)
    }
   })
   at(side?-11:0,0,()=>widow(g,s),0,side?.94:1,1)
   if(side)path('M-13 35Q-7 29 1 25L23 34L17 59L15 54Q12 63 3 64Q8 56 3 47Q3 57 -11 53Q-8 44 -13 35Z',hot,ink,1.26)
  }
  if(side)at(5,33,()=>curl(g),-9,-1.43,1.41)
  else g.both(()=>at(-28,33,()=>curl(g),16,1.15))
 })
 if(carry&&!back)at(0,s.lift,()=>duelist(g,s))
}
