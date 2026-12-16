'use strict'
const {gold,ink,paper}=require('./ink.cjs')
const {toe,blush}=require('./critter.cjs')
const shell='e3a836',low='b66335',stem='917031',rim='683642',ink2='753a2b',heart='ffdc56',leaf='a9c269'
function daffodil(g,s){
 const {p,at,line,flat,oval,both}=g
 p(leaf,'M-6 -1Q-18 -.6 -12 -14Q-20 -4 -18 -19Q-8 -18 -10 -7Q-3 -16 6 -15C21 -15 15 0 8 -5Q7 -7 11 -9Q7 -12 -4 -1Z',ink,1.53)
 flat('799343','M-5 -6L-1 -11Q11 -19 13 -8Q8 -13 3 -7L0 -3Z')
 both(()=>{
  p('f48d32','M1 1Q-10 19 -23 10Q-19 -.7 -6 -1Z',ink,1.63)
  p(heart,'M-.5 -1Q-6 -15 -23 -8Q-16 3 0 1Z',ink,1.62)
  flat('fff8af','M-20 -8Q-14 -11 -5 -5L-15 -6Z')
  line('M-9 4L-18 9','ffbd38',2.57)
 })
 p('ffbc41','M-.3 -1C-10 -2 -15 9 -.5 13Q13 6 -.3 -1 -.3 -1Z',ink,1.44)
 line('M-3 1L-4 7',heart,2.8)
 oval(0,-3,4.97,3.69,heart,rim,1.45)
}
function pumpkin(g,s){
 const {p,flat,at,oval,line,both}=g
 const {side,back,stride,lunge,prep,hit,bob,nudge,tilt}=s
 toe(g,s,[stem,low,ink],9,5,.83)
 at(nudge,-25+bob,()=>{
  p(shell,'M-24 -9Q-19 -25 -2 -21Q15 -25 23 -10Q33 11 15 17Q.3 23 -15 17Q-31 13 -24 -9Z',ink,1.78)
  flat(low,'M-24 -7Q-18 6 -13 8Q-12 14 -1 13Q14 14 14 7Q21 10 25 -6Q27 15 11 17Q-1 20 -19 15Q-27 11 -24 -7Z')
  if(back){
   line('M-12 -18Q-22 -.3 -12 17M0 -16Q-6 1 -.2 17M12 -17Q22 -4 13 17',low,1.66)
   flat(heart,'M-14 -13L-8 -14L-13 -5Z')
  }else{
   if(side)line('M6 -13Q15 1 5 17M17 -13Q25 0 19 13',low,1.69)
   else both(()=>line('M-19 -8Q-24 -.5 -19 7',low,1.19))
   const eyes=()=>{
    if(hit)flat(rim,'M-4 -3L5 0L-5 5L-.4 .7Z')
    else{
     p('783832',lunge||prep?'M-5 -5L4 .6Q-3 9 -5 -5Z':'M-1 -5C-8 2 -4 8 1 5Q5 3 -1 -5Z',rim,1.38)
     oval(-1,1,1.59,1.73,heart)
    }
   }
   if(side){at(-12,0,eyes,0,-1,1);blush(g,-5,6,4)}
   else both(()=>{at(-11,-1,eyes);blush(g,-15,6,4.2)})
   at(side?-19:0,6,()=>{
    p(heart,lunge||hit?'M-7 -2L-4 -.5L.7 -2L4 .1L7 -3L5 4L1 3L-3 6L-7 0Z':'M-7 -1L-3 1L0 -2L3 1L7 -2L5 3L1 4L0 2L-4 5Z',ink2,1.48)
   },0,side?.72:1,1)
  }
  at(side?2:0,-21,()=>daffodil(g,s),s.hit?22:side?-19:stride*8)
  for(const d of [-1,1]){
   if(side&&d<0)continue
   const x=side?lunge?-18:15+stride*3:d*(prep?21:25)
   oval(x,lunge?12:prep?-5:7,6.52,7,stem,rim,1.52)
   oval(x-2,lunge?10:prep?-7:5,2,1.93,shell)
  }
 },tilt,prep?1.08:1,prep?.89:1)
}
module.exports=pumpkin
