'use strict'
const {ink,paper}=require('./ink.cjs')
const {toe}=require('./critter.cjs')
const moss='b0d357',low='6b9649',dirt='887263',light='c3b193',shadow='695565',rim='4a3540',sun='ffefa3',jade='cfff84'
function turf(g){
 const {p,flat,oval,line}=g
 p(moss,'M-17 4Q-21 -.5 -16 -4L-12 -5Q-9 -12 -2 -9Q3 -11 7 -8Q14 -9 15 -4Q22 0 17 5Q14 8 6 4Q3 8 -1 5Q-6 7 -10 4Q-16 7 -17 4Z',rim,1.62)
 flat(low,'M-17 -.1L-11 1Q-6 5 -4 .6Q1 3 5 -.4Q12 3 16 -1Q20 3 16 5L7 3Q4 6 -2 4L-11 3Q-17 6 -17 -.1Z')
 line('M-13 -2L-11 -2L-9 -5M-.7 -6L1 -6',sun,1.9)
}
function fist(g,s){
 const {p,flat,at,line}=g
 p(dirt,'M-12 2L-10 -10L-1 -14L11 -10L13 1L11 9L-3 12Z',rim,1.81)
 at(0,-11,()=>turf(g),6,.59,.54)
 p('ac9179','M-13 -3Q-11 -8 -1 -8L10 -4Q15 5 9 11Q-3 16 -12 9Q-16 5 -13 -3Z',rim,1.8)
 flat(dirt,'M-11 2Q-7 4 -2 3L-.5 7L9 1Q14 7 7 11L-3 12L-11 9Z')
 line('M-7 2L-5 9M0 3L2 11M7 -2L9 3',rim,1.34)
 line('M-10 -2L-6 -5L-1 -5','f7d7a2',1.64)
}
function stone(g,s){
 const {side,back,prep,lunge,stride,hit,nudge,bob,tilt}=s
 const {at,p,flat,line,oval,star,both}=g
 toe(g,s,[shadow,dirt,rim],13,8,1.25)
 const x=nudge+(side?-3:0),y=-31+bob
 at(x,y,()=>{
  p(dirt,'M-21 -1L17 -4Q25 7 18 19Q2 28 -18 19Z',rim,1.9)
  p(light,'M-11 7L8 4L14 14L4 20L-6 19L-14 14Z',rim,1.56)
  flat('e2d4ab','M-11 13L-8 9L6 6L9 9Z')
  if(!back)star(0,13,4.83,'87b570',rim)
  p(light,'M-25 -6Q-23 -24 -8 -23L12 -21Q26 -19 24 -5L18 6Q1 15 -19 6Z',rim,1.81)
  flat(dirt,'M-23 -6L-12 -9L19 -15L23 -10L20 4Q10 11 -14 6Z')
  if(!back){
   at(side?-9:0,-3,()=>{
    p('493d4a','M-16 -7Q-10 -11 6 -9L16 -6L13 5Q9 10 -8 7L-16 3Z',rim,1.6)
    const gaze=()=>{
     if(hit)flat(jade,'M-5 -5L4 .6L-6 4L-2 .2Z')
     else if(prep||lunge)flat('ffdc77','M-5 -4Q-4 4 4 2L5 1Z')
     else{oval(0,0,3.4,3.88,jade);oval(-.4,-1,1.8,1.7,paper)}
    }
    if(!side)both(()=>at(-7,0,gaze))
    else at(-5,0,gaze,1,-1.22,1)
    line('M-11 5L-9 3.6M-8 5L-6 4M7 5L9 3.5M10 5L12 3.2','ed9a86',.93)
   },0,side?.91:1,1)
  }else{
   line('M-12 1L-9 -6L0 -9L3 -3L9 -4',rim,1.53)
   flat(dirt,'M-19 -8L-7 -7L-14 -.5L-19 -2Z')
  }
  at(0,-21,()=>{
   p('83b345','M0 -2Q-2 -18 -10 -16Q-10 -8 -2 -9Q-5 -17 8 -18Q9 -11 .4 -10Z',rim,1.44)
   at(0,0,()=>turf(g),0,1.12,.88)
  },tilt*.6)
 },tilt*.55)
 for(const i of [-1,1]){
  const dominant=side?i===1:i===-1
  const punch=lunge&&dominant,up=prep&&dominant
  const hx=punch?(side?-40:-30):side?(dominant?(prep?23:8):-15):i*(hit?31:up?31:24)
  const hy=punch?-26:up?-40:hit?-12:-16+stride*i*4
  if(side&&!dominant)continue
  if(side&&punch)p(shadow,'M-22 -24L-37 -26L-34 -15L-20 -14Z',rim,1.67)
  at(hx,hy,()=>fist(g,s),up?-18:punch?-23:stride*8,i===1?-1:1,punch?1.19:1)
 }
}
module.exports=stone
