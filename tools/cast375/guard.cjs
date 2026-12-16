'use strict'
const {ink,gold,paper}=require('./ink.cjs')
const {blush}=require('./critter.cjs')
const cream='fff0e7',slate='948398',berry='793575',light='ab5399',low='55214c',rim='5d2f3a',orange='fca952',red='ce6841',teal='397393'
function crest(g){
 const {p,flat,line,oval}=g
 p('9e7164','M-8 -6L8 -6L8 5L0 10L-8 5Z',rim,1.61)
 p('787481','M-6 -4L6 -4L6 4L0 7L-6 4Z',rim,1.03)
 flat('aba1a4','M-5 -3L2 -3L-2 0L-1 2L-5 1Z')
 oval(2.4,2,1.2,1.3,'58546b')
}
function guard(g,s){
 const {p,flat,line,oval,at,both,train}=g
 const {side,back,prep,lunge,hit,stride,nudge,bob,tilt}=s
 const width=side?.8:1
 for(const i of [-1,1]){
  at(i*(side?9:18),-.75-(i*stride>0?3:0),()=>{
   line('M0 0L2 -7L1 -14',rim,2.94)
   p('7a4642','M-4 -.5L-1 -4L2 -4L3 .1Z',rim,1.4)
  },stride*-12,side||i<0?1:-1,1)
 }
 at(nudge,-34+bob,()=>{
  p(cream,'M-27 -13Q-27 -18 -21 -18L23 -17Q28 -17 28 -13L28 19Q28 23 24 24Q-1 26 -23 25Q-28 25 -27 19Z',rim,1.82)
  flat('d6bdc6',side?'M-12 -16L27 -16L27 20L-12 24Z':'M12 -16L27 -14L27 19L13 19Z')
  line(side?'M-12 -14L-12 10M12 -12L12 10':'M12 -14L12 16',slate,1.18)
  p(orange,'M-28 3L11 4L28 1L28 21L12 25L-27 25Z',rim,1.79)
  flat(red,'M13 5L27 2L27 20L13 24Z')
  for(let i=0;i<3;i++)at(-27+18*i,i===2?-1:0,()=>{
   p('cf5c3e','M0 19L8 5L18 19L18 24L0 24Z',rim,1.26)
   p(teal,'M2 24L8.6 13L16 24Z',rim,1.22)
   line('M1 20L8 9L16 20','ffce6e',1.17)
  })
  p(berry,'M-28 -14Q-28 -18 -22 -21L-11 -29Q-8 -32 4 -32L14 -30L29 -18L29 -13L12 -12L-10 -13L-27 -12Z',rim,1.84)
  flat(low,'M5 -31Q13 -28 14 -18L27 -19L29 -14L12 -13L-26 -13L-26 -15L11 -18Z')
  flat(light,'M-22 -20L-10 -28L-4 -29L-11 -19L-15 -20L-21 -17Z')
  line('M-4 -31L-10 -22L-11 -16M6 -30Q10 -26 13 -14',low,1.1)
  train(-15,-23,'db82af',null,.72,-30)
  if(!back){
   at(side?-14:-5,-4,()=>{
    if(hit){
     line('M-14 -3L-7 0L-14 4M12 -3L6 0L12 4M-3 5L2 5',rim,1.95)
    }else{
     const eye=()=>{
      oval(-9,0,2.8,3,paper,rim,1.53)
      if(prep||lunge)oval(-8,.35,1.46,1.59,rim)
      line(prep||lunge?'M-16 -6L-5 -2':'M-12 -5L-9 -4',rim,1.38)
     }
     if(side)at(-10,0,eye,1,-1,1)
     else both(eye)
     line(side?'M-11 3L-8 1L-6 3L-4 1L-2 3':'M-5 3L-2 1L0 3L2 1L4 3',rim,1.28)
    }
    if(side)blush(g,4,2.3,3.4,1.9)
    else both(()=>blush(g,-15,3,3.58,1.86))
   })
   at(side?-24:-5,lunge?3:prep?7:10,()=>crest(g),lunge?-20:0,lunge?1.33:1,1)
  }else line('M-23 -7L19 -7M-21 -3H8','b48987',1.25)
  for(const i of [-1,1])at(28*i,12,()=>{
   for(let j=0;j<4;j++)line('M-4 '+(j*3-5)+'L-1 '+(j*3-6),rim,1.94)
  },4,-i,1)
 },tilt,width*(prep?1.05:1),prep?.89:1)
}
module.exports=guard
