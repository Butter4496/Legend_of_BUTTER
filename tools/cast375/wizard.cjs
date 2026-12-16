'use strict'
const {paper,gold,ink}=require('./ink.cjs')
const {CROOK_BEAD}=require('../../worldtree-cast-grips.js')
const {blush}=require('./critter.cjs')
const plum='793678',rim='612f3b',grape='583053',berry='af4894',linen='fbddce',band='4f7981',orange='e57141',yellow='ffca44'
function crook(g,s){
 const {line,p,oval,at}=g
 const [cx,cy]=CROOK_BEAD[s.col+s.action*3]
 const x=cx-64,y=cy-96,direction=s.back?1:-1
 const angle=s.lunge?direction*61:direction*(s.prep?2:9)
 const len=s.lunge?18:s.prep?26:18
 const x2=x-Math.sin(angle*Math.PI/180)*len,y2=y+Math.cos(angle*Math.PI/180)*len
 const handX=direction*12+s.nudge,handY=-31+s.bob
 line('M'+handX+' '+handY+'L'+x2+' '+y2,rim,4.43)
 at(x,y,()=>{
  p('a66d59','M4 41L2 2C2 -6 -7 -7 -6 1L-4 3L-8 5C-17 -10 4 -16 6 0L8 40Z',rim,1.52)
  line('M3 12L5 32','f9b783',1.62)
  oval(4,14,3.89,2.28,gold,rim,1.19)
  oval(6,36,3.45,3.12,'76537c',rim,1.41)
  oval(3.7,len,4.7,4.46,'944947',rim,1.36)
  line('M-8 -5L-4 -7','ffc482',1.33)
 },angle,s.back?-1:1,1)
}
function hat(g,s){
 const {p,flat,line,oval,at,gem}=g
 p(plum,'M-13 3L-11 -12L-3 -20L8 -18L14 2Z',rim,1.77)
 flat(berry,'M-9 -2L-9 -10L-3 -18L.1 -17L2 -2Z')
 for(let i=-3;i<=3;i++)at(i*4,-1,()=>{
  p(i%2?'dc5a53':orange,'M-2 2Q-6 -3 -2 -12L2 -10Q6 -4 2 3Z',rim,1.03)
  line('M-1 -6L0 1',gold,1.07)
 },i*22)
 p(band,'M-18 0Q0 -4 17 0L16 5Q-2 3 -17 5Z',rim,1.55)
 line('M-16 2Q0 -.4 15 2','7dd7c5',1.24)
 if(!s.back){
  for(let i=0;i<3;i++)gem((s.side?-10:-4)+i*5,6,3.21,yellow,'bd682e')
 }
}
function wizard(g,s){
 const {p,flat,at,line,oval,both}=g
 const {side,back,bob,nudge,stride,prep,lunge,hit,tilt}=s
 for(const d of [-1,1])at((side?5:10)*d,-1,()=>{
  line('M0 -.5L-2 -6L-.2 -12',rim,2.74)
  line('M2 0L-1 0',rim,3.11)
 },stride*-25,side||d<0?1:-1,1)
 at(nudge,-32+bob*.66,()=>{
  p('af98b5','M-14 -4L13 -12L16 26Q10 30 -15 28Z',rim,1.76)
  flat('8d779c','M6 -2L13 2L15 26L8 27Z')
  line('M-13 24L14 23',rim,4.48);line('M-13 24L14 23',orange,1.7)
  p(plum,'M-17 -9L15 -9L18 5L-17 4Z',rim,1.6)
  for(let i=-15;i<12;i+=8)p(orange,'M'+i+' 4l4-6l4 7Z',rim,1.14)
  line('M-16 -4H14',gold,1.55)
  p(linen,'M-14 -10L-15 -28Q-12 -32 9 -32L16 -30L15 -8Z',rim,1.64)
  flat('c89188',side?'M-4 -29L14 -29L14 -9H-4Z':'M8 -29L14 -29L14 -9L8 -8Z')
  if(!back)at(side?-7:-2,-16,()=>{
   if(hit)line('M-9 -2L-3 .6L-9 3M8 -2L3 1L8 3',rim,1.57)
   else line('M-10 -2L-4 -1M3 -1L9 -3',rim,1.96)
   p(paper,'M-1 1Q-7 0 -8 3L-12 5Q-9 10 -1 5Q2 9 10 6L7 3Q1 0 -1 1Z',rim,1.49)
   p(paper,'M-4 6L-.7 10L3 7L.2 5Z',rim,1.08)
   line('M-5 3L-8 5M2 3L4 5','d69a9c',1.06)
  },0,side?.8:1,1)
  at(0,-31,()=>hat(g,s),hit?-12:stride*3,side?.88:1,1)
  if(!back){
   p('ecbe8c','M-14 13L-3 9L4 11L5 31L-12 33Z',rim,1.36)
   line('M-12 22L3 19M-12 26L2 23M-11 30L2 27',rim,1.07)
  }
  const ex=back?-22:22
  line('M'+(ex<0?-11:11)+' -8L'+ex+' '+(prep?-16:-2),rim,2.45)
  oval(ex,prep?-16:-2,3.86,3.97,'934548',rim,1.21)
 },tilt*.81,.94,.88)
 crook(g,s)
}
module.exports=wizard
