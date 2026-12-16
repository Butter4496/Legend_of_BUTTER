'use strict'
const {ink,paper,gold,peach}=require('./ink.cjs')
const {steps,mitten,sleeve}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const red='c23b41',dark='812335',hot='f27662',tip='3c416b',edge='44283b',jet='32394e',light='73d1ee'
function horn(g){
 const {p,flat,oval}=g
 p('243452','M-5 9Q-14 -3 4 -18Q1 -2 8 1Q15 5 18 3Q14 16 -5 9Z',edge,1.8)
 flat('425980','M-6 6Q-9 -2 2 -14Q-2 -3 1 1L-2 -1Q-2 6 2 9Z')
 oval(-3,-3,1.45,2.9,'8cb5d5',null,1,28)
}
function goggles(g,s){
 const {at,p,flat,line,oval,spot,both}=g
 p(jet,'M-36 -17Q5 -35 38 -18L37 -12Q0 -24 -36 -11Z',edge,1.6)
 line('M-35 -16Q0 -30 35 -17','75627a',1.5)
 if(!s.back)at(s.side?-23:-2,-29,()=>{
  p(gold,'M-12 -3Q0 2 1 -6Q2 1 10 -2L11 5L-10 5Z')
  both(i=>at(-12,0,()=>{
   oval(0,0,11,10,'d98a51',edge,1.45)
   oval(0,-1,10.4,9.65,'ffdf92',edge,1.34)
   oval(.5,-1.1,7.8,7.3,'28537c',edge,1.45)
   flat('57abd6','M-6 2Q0 -4 8 -3Q8 1 4 4Q-2 1 -5 4Z')
   line('M-4 3L5 -5M-.6 4L6 -1','baf0fd',1.32)
   spot(-5,-5,1.7)
  },i*-11,1,1))
 },s.side?-6:2,s.side?.58:1,1)
 else p(gold,'M-7 -22L4 -23L5 -16L-7 -16ZM-4 -21L-3 -18L2 -18L2 -21Z')
 if(s.side)at(1,-12,()=>horn(g),-8,1.17)
 else both(()=>at(-32,-13,()=>horn(g),-21,-1,1))
}
function wing(g,s){
 const {p,flat,line}=g
 p('283251','M1 0L8 -7L8 -11L13 -6Q24 -3 28 15Q20 5 15 12Q12 5 4 8Z',edge,1.65)
 flat('f8cfbd','M12 -4Q23 3 24 9Q20 6 16 9ZM10 -3L13 7Q10 4 6 6Z')
 line('M7 -6Q20 -5 26 11','65759b',1.32)
}
function locks(g,s){
 const {p,flat,line,both,at}=g
 const {side,back,wind}=s
 p(red,'M-36 -2Q-40 -29 -6 -33Q29 -37 37 -11Q45 11 39 34C27 56 -11 53 -33 38Q-46 20 -36 -2Z',edge,1.74)
 flat(dark,'M-35 21Q-23 13 -19 0L37 -7Q32 23 38 31Q22 48 -6 48Q-32 41 -35 21Z')
 both(i=>at(-24,13,()=>{
  p(red,'M-12 -28C-15 -16 -10 -4 -22 -10Q-21 0 -13 1C-5 2 -21 18 -22 14Q-21 23 -10 22Q-15 35 -23 33Q-8 42 0 24Q5 23 5 9L7 -27',edge)
  flat(dark,'M-15 -4Q-9 -8 -10 -22L-5 -2Q-6 6 -3 12Q-12 29 -8 26C-9 35 -15 36 -20 34Q-11 34 -7 19Q-13 23 -18 19Q-10 18 -10 0Z')
  flat(tip,'M-3 -5Q2 15 -9 25Q-2 23 2 16Z')
 },wind*2,1,1))
 if(back){
  p(red,'M-25 -16C-39 16 -15 12 -24 34Q-16 35 -12 28Q-11 45 3 50Q0 43 5 38Q6 49 21 48Q15 42 19 35Q32 27 26 -19',edge,1.4)
  flat(dark,'M-27 -6Q-20 1 -11 -1Q0 7 7 0Q13 5 25 -4L24 11Q23 32 11 36L17 46Q6 43 8 32L5 32Q-3 35 0 46Q-15 34 -7 15L-13 22Q-20 33 -22 31Q-19 29 -27 -6Z')
  flat(tip,'M-6 -6Q-4 5 0 7Q-3 19 4 28Q2 3 9 -6Z')
 }
}
function forelock(g,s){
 const {p,line,flat,train,at}=g
 if(s.side){
  p(red,'M-34 -3Q-39 -19 -18 -28Q6 -42 32 -20Q43 -10 36 13Q40 20 44 17Q34 27 22 16Q14 28 1 21Q9 21 5 16L1 9Q6 1 -4 -3L-11 -12Q-15 -10 -14 -6Q-21 -9 -22 -16Q-28 -8 -34 -3Z',edge)
  flat(dark,'M-32 -10Q-22 -17 -15 -20Q-14 -9 -7 -6L-9 -15L8 -9Q19 4 9 19Q3 23 6 22L6 10L-7 -6L-11 -13L-15 -10L-20 -17Z')
  p(peach,'M5 3Q8 0 18 1L9 8Q6 10 4 9',edge)
  p(red,'M-2 -5Q-1 10 -9 14Q1 16 5 11Q4 21 0 22Q14 21 12 4L9 -5',edge)
  flat(tip,'M4 -1Q9 9 4 17Q12 14 11 4Z')
  line('M22 1Q25 14 32 15',dark,1.34)
 }else{
  p(red,'M-33 6C-39 -2 -40 -25 -19 -31Q14 -44 34 -17C39 -9 37 9 25 11Q29 8 25 .3Q28 -6 12 -12L16 -7Q9 -7 4 -12L7 -7Q-2 -8 -6 -18Q-21 -16 -27 -6L-29 1Q-33 -1 -33 6Z',edge,1.48)
  flat(tip,'M-6 -24Q-4 -12 4 -8L3 -15L0 -25Z')
  flat(dark,'M2 -21Q11 -10 26 -12L28 -7L25 -4L15 -11L13 -9L8 -12ZM-28 -10Q-21 -17 -10 -17L-12 -22L-23 -20Z')
  p(red,'M31 -6Q36 16 14 18Q20 18 23 14L20 14Q29 9 27 2',edge,1.4)
  line('M-20 -9Q-17 -8 -12 -12M8 -10Q15 -8 18 -10',dark,1.64)
  train(-25,-16,hot,null,.57)
 }
}
function neti(g,s){
 const {p,line,at,both,oval,gem,flat}=g
 const {back,side,act,walk,rise,wind}=s
 const wings=()=>{
  const y=24+(act?-6:1)-wind*1.5
  if(side)at(27,y,()=>wing(g,s),act?-18:5)
  else both(()=>at(-29,y,()=>wing(g,s),act?16:-3,-1,1))
 }
 steps(g,s,{boot:jet,shine:'727393',trim:'cbb19f',sock:'ffe5d7',dark:edge})
 at(s.headX+(side?5:0),s.headY,()=>locks(g,s))
 if(!back){
  flat(dark,'M-28 33Q-6 49 27 31L22 43Q0 53 -22 43Z')
  at(side?-5:0,rise,()=>{
   p(jet,'M-13 15L11 14L10 28L18 41L8 42L8 46L-9 46L-9 42L-18 41L-11 28Z',edge)
   flat('6c7187','M-11 18L-5 17L1 38L-7 35ZM7 30L15 39L10 40Z')
   p(paper,'M-8 18L-3 16L11 31L8 35Z',edge,1.14)
   p('bb8d7c','M10 20L13 24L-12 38L-14 34Z',edge)
   oval(-2,30,5,5,gold,edge);oval(-2,30,3.3,3.3,'4579ae',edge,.95);gem(-2,30,2.55,light,'96a4db')
   line('M-11 40L9 41','cfb099',1.1)
  })
  at(s.headX,s.headY,()=>{
   cheeks(g,s);forelock(g,s);goggles(g,s)
  },s.tilt)
  const hand=(i,tx,ty)=>{
   const ax=(side?-4:0)+i*10,ay=22+rise
   sleeve(g,ax,ay,tx,ty,jet,'525e77','b99673',peach,true)
   mitten(g,tx,ty,'575876',i)
   oval(tx,ty-1,2.4,1.07,light,edge,.79)
  }
  if(side){
   if(act)hand(-1,-39,16)
   hand(1,act?-29:walk?wind*13:-13,act?20:walk?32+rise:26)
  }else both(()=>hand(-1,act?-10:walk?-19+wind*3:-7,act?20:walk?32+rise:30))
 }else goggles(g,s)
 wings()
}
module.exports=neti
