'use strict'
const {ink,paper,gold}=require('./ink.cjs')
const rim='4c3648',body='bbc9cf',white='e7eff0',steel='7b899b',shadow='655468',dark='443b4c',ice='89f2ed',red='e56869'
function fan(g,side=false){
 const {p,line,flat,oval}=g
 p(steel,'M-20 -1L-19 7C-14 17 15 16 20 6L20 -1Z',rim,1.71)
 flat(body,'M-17 5L-2 7L9 7L13 10Q1 15 -14 10Z')
 oval(0,0,20.3,9.84,body,rim,1.68)
 oval(0,-.6,16.2,6.98,shadow,rim,1.64)
 oval(0,1,13.58,4.97,dark)
 line('M-17 -4Q-8 -10 4 -8M9 -7L14 -6',white,1.61)
 line('M-11 9L-10 12M10 9L10 12M-5 9L-5 12M5 10L5 12',shadow,1.32)
 oval(0,1,3.52,2.28,steel,rim,1.2)
}
function lamp(g,charge){
 const {p,line,oval,flat}=g
 p(steel,'M-7 -8L3 -8L6 4L-3 6Z',rim,1.42)
 flat(body,'M-5 -7L-1 -6L1 3L-1 4Z')
 oval(1,4,5.42,4.75,steel,rim,1.36)
 oval(1,4,3.22,2.84,charge?'ffa36a':dark,rim,1.12)
}
function drone(g,s){
 const {side,back,lunge,prep,stride,hit}=s
 const {p,line,flat,at,oval,both,spot}=g
 const q=stride
 at(0,-32,()=>{
  if(!side)both(i=>at(-26,-4+i*q*8,()=>fan(g),q*17.76,-i,1))
  else at(-19,-9-3*q,()=>fan(g),q*18,.88,.79)
  at(side?12:4,-16,()=>{
   p(steel,'M-5 6L-5 -12L-3 -15L4 -15L6 -9L6 4Z',rim,1.45)
   p(body,'M-5 -11H5V-6H-5Z',rim,1.15)
   line('M-2 -12V-7',white,1.93)
  },hit?-8:side?42:28)
  if(side)at(-10,12,()=>lamp(g,prep),27)
  else both(()=>at(-11,back?7:13,()=>lamp(g,prep),8))
  at(side?-5:0,0,()=>{
   p(body,'M-22 -3Q-21 -15 -5 -20L11 -18Q23 -12 23 3L17 11L13 15Q0 20 -16 13L-23 9Z',rim,1.84)
   flat(steel,'M-21 1L18 -7L22 -3L22 3L12 14Q0 19 -15 12L-22 7Z')
   flat(white,'M-18 -7L-13 -14L-5 -17L9 -16L-1 -12L3 -11Z')
   p('bd666c','M-7 -20L-6 -26L-2 -24L-1 -19Z',rim,1.31)
   line('M-3 -17L-6 -11M8 -14L4 -11',rim,1.18)
   if(back){
    p(steel,'M-15 -8L13 -8L17 4L10 12L-12 10L-18 1Z',rim,1.51)
    for(let y=-3;y<=6;y+=4)line('M-9 '+y+'H9',dark,2.47)
    both(()=>oval(-14,-1,1.74,3.42,hit?white:prep?'ffdc74':lunge?red:ice,rim,1.09))
    if(hit)line('M-9 -4L-1 3L4 -1L9 5',ice,1.62)
    if(prep||lunge)line('M-7 1L0 -3L7 1',prep?'ffd477':red,1.97)
    return
   }
   at(side?-10:0,2,()=>{
    p(body,'M-15 -8Q-3 -12 12 -9Q19 -7 17 4L12 10L-12 9Q-18 8 -18 -1Z',rim,1.63)
    p(dark,'M-13 -5Q0 -9 13 -5L14 3L10 7L-12 6L-15 2Z',rim,1.26)
    const optic=()=>{
     if(hit)line('M-9 -3L-4 2L-10 4',ice,1.74)
     else if(prep||lunge)flat(prep?'ffe788':'ff936b','M-12 -3L-2 1Q-9 6 -12 -3Z')
     else{
      oval(-7,.28,3.82,4.03,ice);oval(-7,.3,1.9,2.47,'448299');spot(-8,-.82,1.28,paper)
     }
    }
    if(!side)both(optic)
    else at(5,0,optic,0,1.26,1)
    both(()=>line('M-12 6L-10 4.7',red,1.5))
    spot(-12,-6,1.47);line('M7 -7L11 -7',white,1.48)
   },0,side?.78:1,1)
  })
  if(side){
   at(-19,13,()=>lamp(g,prep),26)
   at(14,q*3,()=>fan(g),q*17.76,.99,1)
  }
 })
}
module.exports=drone
