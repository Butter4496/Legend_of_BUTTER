'use strict'
const {ink,paper,gold,shade,peach}=require('./ink.cjs')
const {steps,sleeve,mitten,pleats}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const rose='f0888c',blush='ffbc86',sun='ffefad',red='bb536a',border='6e3039'
const frost='fff4dc',dough='f1bf84',navy='525373',sky='989abe',leather='9c5d62'
function spriteWing(g){
 const {p,flat}=g
 p(paper,'M0 1C-2 -14 16 -14 15 -18Q19 -10 9 -4C20 -4 18 5 10 4Q7 3 3 4Z',border,1.41)
 flat('ecc5d1','M1 -2Q10 -4 14 -12Q10 -4 4 -3L9 -3L15 1Q10 .3 7 2L2 1Z')
}
function bunny(g){
 const {p,flat,oval}=g
 p(gold,'M-6 -1Q-10 -9 -7 -10Q-4 -11 -3 -5L-1 -5Q.3 -11 3 -11Q6 -10 3 -4Q9 -1 6 4Q4 7 -3 6Q-10 4 -6 -1Z',ink,1.36)
 flat('e58b48','M-6 2Q1 4 6 1Q4 7 -3 5Z')
 oval(-2,.4,.91,1.32,border);oval(2.2,0,.91,1.32,border)
}
function cap(g,s){
 const {p,flat,line,at}=g
 const {side,back}=s
 at(side?19:back?-12:11,-26,()=>{
  p(navy,'M-25 -1C-27 -17 -6 -25 12 -20Q31 -16 28 -3L32 1Q36 11 13 12Z',ink,1.62)
  flat(sky,'M-24 -3C-21 -19 -1 -22 14 -18Q-4 -18 -17 -6Z')
  line('M-18 -4Q0 -14 21 -6',paper,2.57)
  line('M-20 -2Q3 -12 21 -4',ink,.89)
 },back?-14:10)
}
function locks(g,s){
 const {p,flat,at,line,train}=g
 at(s.side?8:1,0,()=>{
  p(rose,'M-35 -8Q-32 -36 -2 -36Q38 -36 36 2C30 20 49 29 39 43Q38 39 32 40Q34 47 19 46C0 52 -16 43 -28 48L-26 42Q-32 48 -43 43C-33 37 -43 23 -37 12Z',border,1.68)
  flat(red,'M-33 1L-23 -5L32 -7Q31 18 37 26Q39 36 32 38L27 35L21 42L5 44L-21 36L-32 42Q-37 31 -33 1Z')
  flat(blush,'M-37 32Q-34 43 -28 35Q-26 40 -5 40Q9 45 20 38Q24 41 26 39L26 34L32 39L28 43Q17 47 13 46L-8 44L-26 47L-23 40Q-30 47 -41 43Z')
  if(s.back||s.side){
   p(rose,'M-28 -14C-33 17 -19 23 -30 37Q-19 35 -15 27Q-21 39 -11 41Q0 46 10 36L11 40Q32 37 25 17Q22 6 28 -8',border,1.17)
   flat('d36272','M-29 -2Q-14 10 -5 -.2Q6 11 12 5Q18 11 24 .5Q20 13 26 25Q26 36 13 38L12 32Q7 39 -12 37Q-19 33 -13 20L-19 23L-25 34Q-23 23 -29 -2Z')
   train(-18,-15,sun,null,.96,-19)
   line('M4 5Q-2 18 5 28',border,1)
  }
 })
}
function fringe(g,s){
 const {p,flat,line,at,train,oval}=g
 if(s.side){
  p(rose,'M-34 -1C-39 -29 -8 -41 14 -29Q38 -20 31 -1L22 14Q26 30 21 32Q12 35 7 27C3 19 13 1 0 -2L-10 -5Q-11 -11 -19 -10Q-25 -12 -24 -19Q-32 -14 -34 -1Z',border,1.47)
  flat(red,'M-24 -20Q-17 -14 4 -21L10 -8L12 -17L10 3Q7 -3 -4 -5L-10 -7L-18 -13Z')
  line('M-24 -15Q-17 -9 -10 -12M-2 -8Q4 -7 5 -14M-24 -12L-19 -9',border,1.33)
  train(-23,-22,sun,null,.85,-46)
 }else{
  p(rose,'M-35 1C-41 -15 -23 -35 -8 -34Q24 -37 34 -17Q39 -5 35 11C29 20 39 28 30 34Q32 28 23 24Q18 18 26 6L23 -4L13 -9Q-8 -5 -10 -15Q-21 -16 -27 -10L-34 4Z',border,1.61)
  flat(red,'M-17 -22Q-13 -15 1 -19Q12 -20 16 -10L20 -17Q25 -12 27 -4L23 -6L12 -11Q-10 -4 -17 -22ZM26 0Q33 4 26 14Q24 17 29 21Q33 24 32 29L24 24Q18 18 27 6Z')
  p(rose,'M-21 -14L-14 -10Q-21 -9 -21 -14ZM6 -10L12 -14Q13 -10 6 -10Z',ink,1.09)
  line('M-12 -24Q-13 -12 -1 -10M20 -17L21 -9L25 -6',border,1.08)
  train(-23,-23,sun,null,.95);oval(29,-9,1.65,2.55,sun)
 }
 at(s.side?6:26,-24,()=>{
  p(navy,'M-6 -2L-6 14L-2 11L2 14L3 -1Z',ink)
  at(-2,0,()=>bunny(g),9,.9)
 })
}
function eshur(g,s){
 const {side,back,rise,gesture}=s
 const {at,p,flat,line,both,oval}=g
 if(!back)at(0,s.headY,()=>{cap(g,s);locks(g,s)},s.tilt)
 steps(g,s,{sock:'ffeade',boot:leather,shine:dough,trim:paper})
 at(side?-5:0,rise,()=>{
  pleats(g,'c1807b','a25f63','efbc91')
  p(frost,'M-13 15L8 13L14 33L-12 34Z')
  line('M-9 16L10 33',leather,3.8)
  line('M-9 16L10 33',dough,1.55)
  at(4,22,()=>bunny(g),4,.58)
  at(14,36,()=>{
   p(leather,'M-8 -5L6 -6L9 5L-7 7Z')
   p('ffe3c9','M-6 -4L4 -5L5 2L-5 3Z',border,.97)
   flat(red,'M-4 -3L3 -4L3 .5L-3 1Z')
  },-11)
  if(!back)sleeve(g,10,20,side?10:18,34,frost,dough,leather)
 })
 if(back)at(0,s.headY,()=>{locks(g,s);cap(g,s)},0,-1,1)
 if(side)at(36,15,()=>spriteWing(g),-8)
 else both(()=>at(-37,15,()=>spriteWing(g),gesture?14:0,-1,1))
 if(!back){
  at(0,s.headY,()=>{cheeks(g,s);fringe(g,s)},s.tilt)
  const x=side?-30:-23,y=gesture?13:26
  sleeve(g,side?-6:-10,23+rise,x,y,frost,dough,leather)
  at(x,y-3,()=>{
   p(leather,'M-17 -1Q-13 -6 -8 -2L4 0L4 2L-10 .3Q-16 1 -17 -1Z',ink,1.1)
   flat(dough,'M-13 -2Q-11 -4 -8 -2L-9 -1Z')
   if(gesture){
    p('ffc566','M-16 -3Q-16 -14 -10 -11Q-4 -11 -4 -3Z',border,1.28)
    line('M-13 -9L-11 -6M-9 -10L-7 -7',paper,1.35)
   }
  },gesture?-4:7)
  mitten(g,x,y)
 }
}
module.exports=eshur
