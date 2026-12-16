'use strict'
const {gold,ink,paper}=require('./ink.cjs')
const {face}=require('./critter.cjs')
const rim='803945',milk='ffe3d1',pink='ffada7',jam='ec7180',red='cb3158',shine='ff8b88'
function bow(g){
 const {p,flat,oval,line}=g
 p(red,'M0 1Q-15 13 -13 -1Q-13 -11 -6 -8L-1 -4Q8 -11 11 -6Q15 -2 10 6Q8 9 2 3L1 9L-3 5L-6 8Z',rim,1.6)
 flat(shine,'M-12 1Q-12 -11 -3 -5L-5 -.1Q-8 -2 -12 1ZM2 -2Q9 -9 11 -4L10 1L7 -2Z')
 line('M-10 -6L-7 -6',milk,1.44);oval(0,0,4,4.5,red,rim,1.32);oval(-1,-1,1.55,2,milk)
}
function top(g,s){
 const {at,p,flat,line,train,oval}=g
 const {back,side,hit,lunge,prep}=s
 p(pink,'M-25 5C-23 -24 21 -24 26 3Q29 20 18 19Q12 18 11 9Q10 6 8 11Q6 21 -2 20Q-10 20 -9 9Q-12 6 -13 13Q-14 21 -21 18Q-29 15 -25 5Z',rim,1.87)
 flat(jam,'M-25 12Q-18 19 -15 10Q-10 2 -8 9Q-3 18 2 15Q5 15 8 9Q12 4 13 10Q24 18 25 .3Q30 18 19 18Q14 17 12 9Q9 6 8 13Q6 20 -3 19Q-9 18 -10 9Q-11 6 -14 11Q-13 18 -21 17Z')
 flat('ffceba','M-22 1Q-19 -11 -6 -14Q3 -17 14 -12Q0 -13 -6 -8L-4 -9L-13 -1Z')
 train(-13,-9,paper,null,1.04,-37)
 if(!back)at(side?-7:-2,-1,()=>face(g,s,{smile:'cat',span:9,cheek:17,tint:'7d2940'}),0,.94)
 at(back?-15:side?10:16,-11,()=>bow(g),back?-21:18,.96)
}
function fork(g,s){
 const {side,back,stride,lunge,prep,hit,bob}=s
 const {p,line,at,flat,oval}=g
 const x=side?(lunge?-27:prep?10:stride*5):stride*6
 const y=prep?-32:lunge?-35:-46+bob
 if(hit){
  at(0,-21,()=>{
   p(pink,'M-5 -4L-4 -30Q-6 -34 -10 -37C-17 -47 19 -50 10 -38L5 -33L6 2Z',rim,1.82)
   line('M0 -13L0 -32',milk,2.5);line('M-3 -26L3 -25',gold,2)
   at(0,1,()=>top(g,s),180,1.07,.92)
  },side?-12:5)
  return
 }
 const root=side&&lunge?14:-stride*3
 at(root,-6,()=>{
  oval(0,0,15,6.1,jam,rim,1.77);oval(-.5,-2,13.3,4.16,pink)
  line('M-10 -2L-7 -4',milk,1.83)
 },side?4:0,1,1)
 const tx=x-root,h=y+6
 at(root,-6,()=>{
  const mid=tx*.55
  const shaft='M-8 1Q-4 -2 -6 -5Q'+(mid-6)+' '+(h*.46)+' '+(tx-5)+' '+(h+7)+'h11Q'+(mid+6)+' '+(h*.46)+' 6 -5Q5 -2 9 0Q-.5 4 -8 1Z'
  p(pink,shaft,rim,1.64)
  if(side&&lunge){
   line('M0 -3Q-12 -10 -30 -16',milk,2.22)
   line('M-10 -6L-7 -11',jam,4);line('M-10 -6L-7 -11',gold,1.84)
  }else{
   line('M0 -2Q-.4 -9 '+tx+' '+(h+13),milk,2)
   line('M-6 -10L5 -10',jam,3.26);line('M-6 -10L5 -10',gold,1.66)
  }
 })
 at(x,y,()=>top(g,s),side?(lunge?-17:prep?16:stride*9):stride*8,side?.93:prep?1.09:1,prep?.92:1)
}
module.exports=fork
