'use strict'
const {stage,shoes,hand}=require('./stage.cjs')
const {cheeks,eye,lip}=require('./portrait.cjs')
const {arm}=require('../cast378/outfit.cjs')
const hair='fff9ed/efdbd2',shade='d5a6a4',ink='59313d',dark='583341',red='b94752/702637',gold='d18b68',skin='e1a58a'
function bat(g){
 g.path('M0 0Q-19 -12 -25 13Q-14 6 -14 13Q-5 7 -1 17Z',dark,ink,1.55)
 g.paint('M-7 -1Q-17 0 -20 9L-14 9Q-8 5 -5 11Z',red)
 g.paint('M-23.08 8.93Q-19.89 -1.3 -9.42 -1.61Q-17 .15 -18 4.74ZM-9.19 1.82L-3.76 1Q-4.09 4.17 -1.82 11.64Z','da705e91')
 g.line('M-10 1L-14 10',ink)
}
function horn(g){
 g.path('M0 8Q-16 11 -10 1Q-8 -1 1 -4Q11 -9 5 -20Q16 -13 13 -4Q12 0 6 4Z','82505d/572a3b',ink,1.68)
 g.paint('M-8.03 1.86Q11 -3 9 -13Q14 -2 -5 5Z','aa6866')
 g.paint('M-4.71 1.32L-2.26 .29L2.27 6.61Q-1.99 5.33 -4.71 1.32ZM2.71 -2.12L4.32 -3.39L7.51 1.71Q4.72 .79 2.71 -2.12Z','4c273fa6')
 g.paint('M6.74 -17.37Q12.92 -11.34 9.59 -5.12Q10.09 -10.49 6.74 -17.37Z','eaaf789d')
}
function crown(g){
 const {path,at}=g
 for(let i=-1;i<2;i++)at(i*7,0,()=>{
  path('M0 -5L3 0L0 5L-3 0Z',red,ink,1.09)
  g.paint('M0 -3.06L.36 -.39L-2.01 .07Z','ffa377')
 },i*7,i?.78:1)
}
function train(g,s){
 const {path,paint,line,at}=g
 at(s.side?12:0,0,()=>{
  path('M-31 36C-34 6 12 1 26 23C36 36 26 61 41 76Q49 84 37 102Q36 91 31 90C36 108 15 108 7 104Q-3 112 -16 107Q-31 110 -40 95C-46 79 -31 69 -33 57Q-39 58 -41 54Q-31 55 -31 36Z',s.back?hair:'f7e8d6/e1b2a8',ink,1.53)
  paint('M-30 26Q-22 49 -31 67Q-40 84 -33 95Q-37 86 -30 81Q-32 99 -16 102Q-23 74 -18 48L21 29Q31 43 26 62C34 78 43 82 38 94Q38 84 31 83Q30 64 26 67Q29 100 15 101L12 79L-9 102L-31 99Q-47 90 -34 69L-29 42Z',shade)
  line('M29 53Q27 70 34 76M-24 58Q-38 80 -34 86M19 85Q20 99 10 103','ba8684',1.32)
  if(s.back){
   path('M-32 37Q-30 5 .43 9Q31 9 31 40L27 70Q28 90 12 98L1 93Q-4 99 -11 102Q-10 98 -13 96Q-28 96 -24 69Z',hair,ink,1.26)
   paint('M-31 38Q-21 44 -14 39Q-6 49 12 40Q23 45 30 36Q31 45 24 46Q20 52 16 49Q12 57 3 52Q6 67 -2 90Q-12 74 -16 55Q-22 54 -31 38Z',shade)
   line('M-17 58Q-20 72 -12 85M14 64Q9 81 11 93','c48f89',1.27)
   for(let x=-24;x<=24;x+=7)g.at(x,42-Math.abs(x)*.16,()=>path('M-4 -6Q6 -4 7 2Q1 8 -4 5L-1 .73Z',hair,ink,1.06),x*1.5)
  }
 },s.wind*3.1,s.side?.8:1,1)
}
function fringe(g,s){
 const {path,paint,line,at}=g
 if(s.side){
  path('M-39 41Q-33 36 -33 30Q-32 13 -13 11Q15 5 29 28Q28 48 35 52Q28 52 23 49C28 65 10 70 3 63Q-11 76 -17 72C-9 69 -14 58 -10 51Q-6 41 -13 31Q-24 38 -39 42Z',hair,ink)
  paint('M-34 39Q-17 30 -16 22Q-3 30 -6 48Q-12 63 -8 67L-14 71Q-10 65 -11 59L-10 47Q-9 34 -14 30ZM6 36Q7 54 27 57Q15 61 10 59Q16 68 -1 62Z',shade)
  line('M-11 26Q-2 34 -9 46M1 23Q8 41 -7 61M12 55Q6 59 6 64','b38183',1.24)
  path('M-10 31Q-22 43 -13 54Q-9 58 -16 68Q-5 65 -8 56Q-15 47 -9 38',hair,ink,1.14)
  g.glint(-18,20,-25,1.11,'fff4dce0')
  g.at(11,31,()=>horn(g),-5,1.29)
  at(-19,23,()=>crown(g),-31,.77)
 }else{
  path('M-38 48Q-34 42 -31 27Q-22 4 6 10Q31 12 29 42Q33 54 28 61Q23 66 18 71Q19 63 15 59Q9 55 16 47Q21 41 15 29Q11 34 1 33Q4 31 4 28Q-10 36 -29 42Z',hair,ink)
  paint('M-34 44Q-28 31 -21 31Q-24 39 -11 31Q.12 28 6 20Q10 25 6 31Q15 30 17 25C15 34 22 41 17 46Q12 53 17 56Q14 54 18 47Q24 39 25 40Q20 49 21 53Q24 60 19 68Q21 63 16 59C9 51 21 44 16 30L14 29Q12 33 2 32L5 26Q-8 37 -34 44Z',shade)
  line('M-25 29Q-13 29 -8 22M18 28Q22 29 21 37M-30 37Q-12 32 -5 26','c38c87',1.12)
  at(-30,30,()=>horn(g),-9,-.94,.96)
  at(22,27.5,()=>horn(g),-7,1.15)
  at(-7.26,19,()=>crown(g),-8,1.12)
  path('M-28 36Q-37 50 -26 57Q-21 61 -29 67Q-18 65 -22 55Q-32 45 -24 35',hair,ink,1.25)
 }
 const x=s.side?8:23
 for(let i=0;i<3;i++)at(x+4*i,(s.side?37:32)+i,()=>{
  path('M-3 -4Q6 -3 7 3Q5 5 1 3L-3 5L-1 0Z',hair,ink,1.06)
 },i*11)
}
function coat(g,s){
 const {path,paint,line}=g
 path('M-15 54L13 53L13 72L22 93L8 96L0 92L-9 97L-22 92L-12 73Z','6b3846/482c38',ink)
 path('M-14 56L-6 63L1 72L8 61L13 55L12 73L6 84L2 82L-2 87L-5 83L-13 75Z',red,ink,1.24)
 path('M-13 59L-5 67L1 78L4 65L13 58L3 78L6 86L10 91L2 90L-2 83L-8 90L-11 89L-4 77L-13 66Z',dark,ink,1.03)
 line('M-16 89L-9 92L-2 82L6 91L14 89M-6 69L2 74M6 68L-3 74',gold,1.03)
 path('M-4 60L0 64L-4.35 69L-9 64Z','ff7e66/c52c42',ink,1.05)
 paint('M-7 64L-4 61L-5 64Z','ffe3bc')
}
module.exports=function belita(g,s){
 const {side,back,gesture,wind}=s,{at,line,path}=g
 const {head,cloth,torso}=stage(g,s,{tilt:s.mix(-3,5),lean:s.mix(.66,-1.36),sink:1.05})
 const wings=()=>{
  if(!side)at(-23,61,()=>bat(g),s.mix(10,25),1.16)
  at(side?16:24,61,()=>bat(g),s.mix(-12,-24),-1.18,1.18)
 }
 if(!back)head(()=>train(g,s))
 cloth(()=>{
  path('M-16 57Q-18 85 -32 99L-14 105L0 99L21 105L29 100Q17 78 17 57Z',red,ink)
  line('M-27 98L-16 102M9 98L20 102L26 99',gold,1.08)
 })
 shoes(g,s,{gap:9.27,stocking:'623742',shoe:'63313e',trim:'e39e6e',boot:true,offset:1.02})
 cloth(()=>coat(g,s))
 if(!back)torso(wings)
 torso(()=>{
  if(!side){
   arm(g,12,61,16+wind*3,82+wind*4,dark,red,skin)
   hand(g,16+wind*3,82+wind*4,35,skin)
  }
  const x=side?s.mix(-9+wind*14,-32):s.mix(-22,-31)
  const y=s.mix(84-wind*3,69)
  arm(g,side?0:-15,63,x,y,dark,red,skin)
  hand(g,x,y,s.mix(-8,-78),skin,1.05)
 })
 head(()=>{
  if(back){
   train(g,s)
   g.both(()=>at(-23,34,()=>horn(g),0,-1.19,1.19))
   return
  }
  cheeks(g,s,{x:-4.11,skin:'f0bc9e/db9581',edge:ink,rose:'e58270',shade:'ad564f',eyeY:44.28},(sign,look)=>{
   const redEye=sign<0||side
   eye(g,s,{flat:true,color:redEye?'a5223a/f75c48':'ce7528/ffd567',glow:redEye?'ffac70':'fff295',h:1.19,scale:1.07,look:look+.21*sign,tilt:-8.74})
   if(!s.blink)line('M0 -1L.2 2.38',redEye?'71253b':'a5533a',1.27)
  },()=>{
   if(gesture)path('M-2.67 .46Q-.81 -2.26 2.31 -.61Q2 1.61 -.15 1.61Z','9f3a40',lip,1.11)
   else line('M-1.8 .41Q-.8 -.51 1.69 -.27',ink,1.28)
  })
  if(!side)line('M-16 36L-11 39M1 39L8 37',ink,1.39)
  fringe(g,s)
 })
 if(back)torso(wings)
}
