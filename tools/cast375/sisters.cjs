'use strict'
const {ink,paper,gold,peach}=require('./ink.cjs')
const {steps,sleeve,mitten}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const {skull}=require('./spirit.cjs')
const cloaks={
 maison:['4f3941','332531','903747','c9525b','e7cfb4','4a3038'],
 sari:['5f796d','3f5050','81b5a5','cce7da','e7daae','fff5f0'],
 veroo:['3e374e','29263b','58507b','8877a4','7e718f','30304b']
}
const edge='412737'
function fringe(g,s){
 const {p,flat,at,line,train,oval}=g
 const [velvet,under,ends,hem,shine]=cloaks[s.key]
 const {side,back}=s
 const shade=side?-7:0
 if(!back){
  p(velvet,side?
   'M-33 6C-40 -31 -12 -37 4 -35Q34 -34 36 -11Q34 16 20 27Q8 36 -2 32Q1 30 -.2 24Q-4 14 -1 6L-21 3L-27 6Z':
   'M-32 28C-42 23 -41 4 -40 -6Q-39 -37 -2 -36Q36 -36 38 -1Q40 19 24 31Q26 19 23 0L-33 -3Q-36 15 -32 28Z',edge,1.58)
  at(shade,0,()=>{
   p(under,side?
    'M-28 -5Q-22 -23 -1 -19Q4 -23 16 -15Q23 -4 13 4Q8 5 4 3Q9 10 -4 6L-12 3L-9 6Q-21 9 -28 4Z':
    'M-33 2Q-30 -14 -19 -15Q-7 -19 6 -18Q28 -20 30 -1Q30 4 21 3Q17 6 8 1Q8 5 12 5Q6 8 -3 4Q-14 6 -19 1L-17 5Q-24 3 -26 5Q-31 5 -33 2Z',edge,1.24)
   flat(velvet,side?'M-25 -9L13 -18L12 -10L6 -5Q0 -5 -4 -10L-3 -6L-9 -9L-14 -5L-21 -8Z':
    'M-29 -7Q-23 -24 8 -22L17 -23L28 -10Q24 -8 17 -13L20 -8L10 -11Q3 -8 -3 -10L-2 -6L-11 -10L-16 -8L-19 -10Z')
   line('M-4 -23Q-5 -1 4 3M-17 -10Q-19 -3 -13 2M12 -14Q10 -5 18 0',edge,1.22)
   if(!s.blink){
    if(!side)line('M-25 4Q-20 6 -11 4',s.key==='sari'?'3f4140':edge,2)
    line(side?'M-19 4Q-13 7 -7 4':'M8 4Q13 6 22 3',edge,2.1)
    flat(ends,side?'M-17 5L-10 5Q-12 6 -17 5Z':'M-23 5L-15 4L-17 5ZM11 4L19 4L14 5Z')
   }else line(side?'M-17 5Q-14 8 -7 4':'M-24 4Q-18 8 -11 5M8 5Q15 7 22 4',edge,1.13)
  },s.gesture?3:0)
  if(side)p(velvet,'M5 0Q12 23 -2 32Q17 30 19 5',edge,1.4)
  else p(velvet,'M26 0Q31 24 20 31Q36 29 36 5',edge,1.18)
  train(side?-22:-28,-20,shine,null,1.1,-46)
  oval(side?-10:-14,-22,1.34,1.62,shine)
  train(side?-5:14,-20,shine,null,.61,30)
 }
 const n=s.key==='maison'?0:s.key==='sari'?1:2
 at(side?-3:1,-34,()=>{
  p(velvet,[
   'M-3 0C-12 -9 -2 -17 8 -12Q-3 -12 1 -2Z',
   'M-4 0Q-5 -17 14 -11Q-1 -10 2 0Z',
   'M-3 0Q-8 -14 6 -13Q0 -12 0 -7Q4 -8 5 -4L2 0Z'][n],edge,1.54)
  flat(shine,'M-4 -7Q-3 -10 .5 -10L-3 -6Z')
 },s.gesture?13:0)
 at(back?-30:side?13:29,side?-20:-18,()=>skull(g,s.key),[0,19,12][n],back?-.87:1.1,1.1)
}
function veil(g,s){
 const {p,flat,train,line,at}=g
 const {key,back,side}=s
 const [velvet,under,ends,tip,shine]=cloaks[key]
 at(side?5:0,0,()=>{
  p(velvet,'M-39 -3C-38 -27 -21 -37 -1 -36Q40 -37 39 5C39 31 39 48 25 51L27 46Q11 54 -10 48L-21 51Q-34 51 -36 36L-38 43Q-44 22 -39 -3Z',edge,1.75)
  flat(under,'M-38 0Q-35 11 -24 8Q-9 13 8 9Q25 17 37 1L37 31L32 44L12 45L-12 42L-29 45L-37 32Z')
  flat(ends,'M-37 16Q-34 32 -28 31Q-18 30 -12 21Q-11 32 9 30L16 20Q18 32 30 31Q35 30 37 21L35 37Q32 47 27 49L28 42Q13 53 -11 47L-21 50Q-34 50 -34 29L-38 39Z')
  flat(tip,'M-32 38Q-28 48 -20 46L-16 40Q-13 45 3 47L-12 46L-22 49Q-29 49 -32 38ZM7 47Q23 43 27 38Q25 44 16 47Z')
  if(back||side){
   line('M-13 21Q-12 39 -21 47M23 -7Q18 21 27 40',edge,1.13)
   train(side?26:-14,-15,shine,null,.86,side?44:-7)
  }
 })
}
function sisters(g,s){
 const {key,back,side,gesture,rise}=s
 const [,under,ends,tip,shine,dress]=cloaks[key]
 const {p,line,at,flat,oval}=g
 const first=key==='maison',second=key==='sari'
 const x=side?-9:0
 if(!back)at(0,s.headY,()=>veil(g,s))
 steps(g,s,{boot:under,shine:ends,sock:paper,trim:tip})
 at(x,rise,()=>{
  p(dress,'M-8 13L9 13Q10 30 20 45Q12 51 -9 48L-19 45Q-8 27 -8 13Z',edge,1.62)
  flat(second?'c0deda':ends,'M-11 33Q-7 42 -2 37L0 42L6 38L13 44L6 47L-6 46L-16 44Z')
  line('M-14 43Q-4 47 15 44',tip,1.28)
  oval(-1,25,4.36,2.83,second?'c597a2':under)
  if(!back&&(!second||side)){
   const hand=first?{x:16,y:38}:{x:19,y:32}
   sleeve(g,10,20,hand.x,hand.y,paper,'ddcbc9',under)
   line('M8 21L15 23M10 25L16 22M11 28L19 28',edge,1.1)
   if(!first&&!second)for(let i=0;i<3;i++)oval(18+(i%2),37+i*3.5,1.56,2.49,null,'b79daa',1.13)
  }
 })
 if(back)at(0,s.headY,()=>veil(g,s))
 at(0,s.headY,()=>{if(!back)cheeks(g,s);fringe(g,s)},s.tilt)
 if(!back){
  if(second&&!side){
   at(gesture?27:21,gesture?17:32,()=>{
    line('M-4 9L6 -8',edge,3.5);line('M-4 9L6 -8','cfeddb',1.5)
    p(under,'M3 -6Q6 -20 15 -16L20 -18Q18 -8 3 -6Z',edge,1.36)
    line('M4 -6L15 -14',ends,1.69)
    mitten(g,0,0)
    sleeve(g,gesture?-17:-11,gesture?6:-9,-2,.2,paper,'c8e3db',under,peach,true)
   },gesture?12:7)
  }
  const tx=side?-22:-12
  if(first)sleeve(g,x-7,29+rise,tx,gesture?12:15,peach,'ffd9ca',peach)
  else if(second)sleeve(g,x-10,21+rise,gesture?tx-6:tx-5,gesture?14:36,paper,'c8e3db',under)
  else sleeve(g,x-10,21+rise,gesture?tx-9:tx,gesture?17:29,paper,'dcc9ca',under)
 }
}
module.exports=sisters
