'use strict'
const {ink,paper,peach,gold,shade}=require('./ink.cjs')
const {steps,sleeve,mitten,pleats,ribbon}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const hair='ffebb5',low='efb394',shine='fffde8',edge='76423e',red='ba384e',rose='ea6155'
function crown(g){
 const {p,line,flat,gem}=g
 p(gold,'M-24 -6Q-11 -6 0 -13Q9 -7 24 -5L20 2Q0 -4 -20 2Z',edge,1.5)
 flat('fff3bb','M-22 -5Q-10 -5 0 -12L13 -6L6 -7L-9 -5L-19 -.3Z')
 flat(shade,'M-18 1Q2 -5 20 1L22 -4L18 -2L2 -5L-15 -2Z')
 line('M-10 -4L-5 -7L-3 -4M10 -4L6 -7L4 -4',edge,1.05)
 gem(0,-8,4.8)
}
function staff(g,x,y,angle){
 const {line,p,flat,at,gem,oval,spot}=g
 at(x,y,()=>{
  p(gold,'M-2 -3L2 -3L1.4 56L-1.4 56Z');line('M-.6 10L-.6 51',shine,1.1)
  gem(0,57,4,gold,shade)
  p(gold,'M-8 1L-11 14L-4 10L0 13L4 10L11 14L8 1Z')
  flat('fff8da','M-8 4L-5 3L-5 9L-9 12Z')
  oval(0,0,11,12,gold,ink,1.6);oval(0,0,8.5,9.1,'815155',edge,1.18)
  line('M-9.5 -3Q-8 -9 -3 -10',shine,1.6)
  gem(0,0,7.7);gem(0,-13,2.9,gold,shade)
  spot(6.5,-7,1.6,shine)
 },angle)
}
function wing(g){
 const {p,line,flat}=g
 p(paper,'M-4 -2Q6 -5 12 -15Q15 -7 9 -4Q17 -8 10 2Q16 1 10 6Q-3 12 -4 -2Z')
 flat('eac4c4','M-2 0L4 3L9 1Q8 4 5 5L10 5Q0 10 -2 0Z')
 line('M10 -5L6 -2M10 2L5 4',edge,1)
 p(paper,'M8 -15L13 -22L13 -17Z',edge,1.15)
}
function downHair(g,s){
 const {at,both,p,flat,line,oval,train,gem}=g
 const {side,back,wind}=s
 // The bottom locks recoil in the passing pose.
 at(side?6:2,0,()=>{
  p(hair,'M-36 -8C-37 -28 -20 -39 -2 -38Q39 -40 39 -2C38 12 41 32 48 43Q41 52 23 51L-34 49Q-47 50 -47 43Q-36 30 -36 -8Z',edge,1.75)
  if(!back)flat(low,'M-37 21Q-38 38 -45 43Q-24 31 -29 -4L27 -8Q35 39 42 43Q32 38 26 28L28 50L-34 47Z')
  if(!back){
   p(red,'M-26 6Q-30 26 -41 47Q-20 54 0 49Q33 54 42 46Q29 25 25 8Z')
   both(()=>{for(let i=0;i<5;i++)oval(-37+i*6,46.5+i*.5,3.7,3.5,paper,edge,1)})
   flat('8e3548','M-24 10L26 11L32 36Q24 41 19 45L-19 48L-29 41Z')
  }else{
   flat(low,'M-35 5Q-30 22 -34 33Q-26 20 -24 11Q-11 37 -7 31Q11 37 28 -1Q38 6 36 27L42 41Q22 51 -5 49Q-32 50 -45 43Q-36 36 -35 5Z')
   p(hair,'M-28 -12C-22 19 -38 36 -46 34C-44 44 -31 44 -23 36Q-28 42 -30 45C-13 44 -6 30 -4 22Q-6 37 -12 40Q5 43 12 30L11 40Q32 34 29 -12',edge,1.36)
   flat(low,'M-28 12Q-29 33 -43 36Q-34 38 -25 27Q-28 35 -34 40Q-21 37 -16 23Q-16 34 -23 42Q-12 37 -8 23L-4 16Q0 28 -8 38Q3 33 7 16L11 21L12 27Q17 22 23 0L17 35Q31 28 28 -2Q7 16 -28 12Z')
   line('M-5 -14Q-10 -1 -6 14M7 -22Q13 -9 12 8',edge,.99)
   train(-18,-14,shine,null,.83,-16)
   train(-22,-27,shine,null,1.22)
   flat(low,'M-8 -34Q0 -26 1 -34Q7 -28 13 -29Q4 -26 .5 -24Q0 -26 -8 -26Q-4 -28 -8 -34Z')
  }
  at(27,1,()=>{
   for(let i=0;i<4;i++)at((i%2)*3+wind*i*.4,7+i*10,()=>{
    p(hair,'M-4 -9Q4 -7 6 -1Q7 4 3 6Q-5 4 -6 0Q-7 -5 -4 -9Z',edge,1.24)
    flat(low,'M-5 -4Q-3 0 4 2L3 5Q-4 3 -5 -4Z')
   },i%2?8:-12)
   gem(3,45,3.7,gold,shade)
  })
 })
}
function fringe(g,s){
 const {p,flat,at,train,line,oval,gem}=g
 const {side}=s
 if(side){
  p(hair,'M-32 -5C-39 -22 -17 -40 0 -37Q31 -38 37 -12L34 10Q26 23 16 20Q12 35 22 39Q-2 41 -4 23Q-6 13 3 -4Q-3 1 -15 -10Q-13 -6 -9 -5Q-21 -4 -25 -17Q-29 -15 -32 -5Z',edge,1.62)
  flat(low,'M-24 -20Q-18 -15 -6 -18Q-4 -10 8 -11Q2 3 2 9Q6 3 13 7L13 16Q11 24 5 26Q8 24 11 29L17 37Q-8 36 3 9L5 -7Q-2 -5 -13 -12L-15 -11Q-23 -12 -24 -20Z')
  p(peach,'M3 6Q5 -.5 10 1Q15 5 8 10Q5 11 4 10',edge,1.2)
  gem(13,-4,6);train(-15,-26,shine,null,1.07)
  line('M18 -25Q25 -8 21 12M0 14Q-2 26 -9 25',edge,1.1)
  p(hair,'M-21 -12Q-19 -8 -15 -10Q-17 -14 -21 -12Z',edge,1.13)
  return
 }
 p(hair,'M-35 1Q-40 -17 -28 -26Q-17 -38 0 -38Q27 -39 36 -20Q44 -2 32 12Q29 20 16 16Q28 14 27 -4Q12 0 1 -9Q2 -6 6 -5Q-9 -4 -12 -19Q-20 -22 -27 -10Q-29 -4 -35 1Z',edge,1.57)
 flat(low,'M-12 -23Q-5 -16 9 -18Q19 -20 21 -12Q24 -9 28 -10Q25 -6 20 -6Q32 -5 29 -11Q29 15 20 16Q29 16 32 10Q35 4 33 -1L29 -8Q18 -1 4 -8L0 -12Q-1 -8 2 -6Q-12 -10 -12 -23Z')
 flat(low,'M-34 -5Q-34 -21 -18 -24L-12 -20Q-22 -22 -29 -9L-34 -2Z')
 p(hair,'M31 -15Q37 -4 31 7C29 20 20 27 14 25Q21 27 26 22C25 34 33 37 41 32Q31 27 38 9Q42 -7 35 -20',edge,1.34)
 flat(low,'M33 -13Q37 -4 32 7Q28 20 20 25L28 20Q30 34 38 32Q28 27 37 4Z')
 line('M-12 -16Q-15 -25 -7 -29M5 -8Q22 -6 19 -18M27 -4Q31 -4 32 -7M33 -8Q36 -19 27 -25',edge,1.12)
 p(hair,'M-20 -13Q-15 -13 -13 -8Q-19 -8 -20 -13ZM7 -9Q11 -14 15 -11Q13 -7 7 -9Z',edge,1.16)
 train(-22,-26,shine,null,1.19);oval(-7,-31,1.72,1.5,shine)
 oval(17,-22,2.2,3.8,shine,null,1,-27)
 line('M34 -15L34 -4',shade,1.4);gem(34,-6,5.4)
 p(hair,'M-33 9Q-35 17 -41 17Q-35 22 -30 19Q-27 18 -26 16',edge,1.25)
}
function queen(g,s){
 const {p,line,flat,oval,at,both,gem}=g
 const {side,back,walk,wind,offer,crowned,act,gesture}=s
 const x=side?-4:0,lean=act?-1:0
 const dx=back?1:-1
 const handY=act?20:28+wind,staffX=dx*(side?42:44)
 const rod=()=>staff(g,staffX,handY-(act?34:39),dx*(act?12:7))
 const wings=()=>{
  if(side)at(43,22+wind,()=>wing(g),act?-22:0)
  else both(i=>at(-37,24+wind+(back&&offer&&i===-1?16:0),()=>wing(g),act?16:-5,-1,1))
 }
 if(back){
  rod()
  if(offer){
   sleeve(g,-13,23,-45,18,paper,'eca9aa',gold)
   at(-44,15,()=>crown(g),-12,.61)
   mitten(g,-44,18)
  }
 }
 if(!back)wings()
 if(!back)at(s.headX,s.headY,()=>downHair(g,s))
 steps(g,s,{boot:'fff2e6',shine:'ffd998',sock:'fffcef',trim:shade})
 at(x,s.rise,()=>{
  p(paper,'M-13 15L11 14L13 29L22 42L9 39L6 46L-6 42L-18 46L-10 30Z')
  flat('edbbbb','M-12 18L-7 30L-13 41L-8 40L-1 33L-6 17L11 21L10 17Z')
  line('M-11 32Q0 35 11 31M-15 43L-7 40L6 44',edge,1.4)
  p(gold,'M-11 28Q0 31 13 27L13 32L0 35L-11 32Z',edge,1.34)
  gem(side?-5:0,32,4.7)
  ribbon(g,side?-7:0,18,red,rose,gold,.97)
  const fist=gesture||act
  if(!side&&!fist)sleeve(g,11,20,13,30,paper,'efc4bd',gold)
 })
 if(!back){
  at(s.headX+lean,s.headY,()=>{
   cheeks(g,s);fringe(g,s)
   if(crowned)at(side?-9:-2,-35,()=>crown(g),side?-7:3,side?.87:1,1)
  },s.tilt)
  rod()
  const grip=staffX+(act?7.25:4.8)
  sleeve(g,x-11,21+s.rise,grip,handY,paper,'eac1be',gold)
  if(side)sleeve(g,4,21+s.rise,offer?-15:gesture?12:-5,offer?29:gesture?14:31,paper,'eac1be',gold)
  if(offer){
   const cx=side?-13:11
   if(!side)sleeve(g,12,21,cx-2,31,paper,'f4c7bb',gold)
   at(cx,31,()=>crown(g),-6,.83);mitten(g,cx-3,32)
  }else if((act||gesture)&&!side)sleeve(g,11,23+s.rise,act?31:25,(act?15:12)+s.rise,paper,'f4c7bb',gold)
 }else{
  at(-s.headX,s.headY,()=>downHair(g,s),0,-1,1)
  if(crowned)at(1,-36+s.headY,()=>crown(g),0,.97,.89)
  wings()
 }
}
module.exports=queen
