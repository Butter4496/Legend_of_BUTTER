'use strict'
const {honey}=require('./brush.cjs')
const porcelain='fdf4e6/c4d4d6',ink='5a414b',glass='49435b',edge='879da9',lamp='acf9f3'
// The inner rings follow rotorGlints in worldtree-monster-frame.js.
// Stroke positions are in its 96-unit reference rectangle, origin at (48,80).
function rotors(g,s){
 const {at,dot,path,line}=g
 const tilt=s.stride
 const rim=()=>{
  dot(0,3,15,8.46,porcelain,ink,1.55)
  dot(0,0,15.2,7.39,porcelain,ink,1.55)
  dot(0,0,11.5,4.97,glass,ink,1.1)
  dot(0,-.35,2.55,1.98,honey)
  line('M-8 0L7 .2',edge,1.24)
 }
 if(s.side){
  at(14,-32+tilt*3,rim,tilt*17.76)
 }else for(const d of [-1,1])at(26*d,-36+d*tilt*8,rim,tilt*17.76)
}
module.exports=function drone(g,s){
 const {side,wind,attack,stride,back,hurt,tilt}=s
 const {path,paint,dot,line,at,both,bead}=g
 const cy=-34+(hurt?8:wind?2:attack?-1:0)
 if(side){
  at(-14,cy-4,()=>{
   dot(0,2,14,6.91,porcelain,ink)
   dot(0,0,11,4,glass,ink)
  })
 }else rotors(g,s)
 at(side?-4:0,cy,()=>{
  both(()=>{
   path('M-14 8L-13 16Q-8 22 -5 16L-5 11Z',porcelain,ink)
   line('M-13 14L-6 15',edge,1.62)
  })
  path('M-20 0C-20 -28 21 -28 21 0Q22 15 0 15Q-21 15 -20 0Z',porcelain,ink,1.65)
  paint('M-19 2Q-8 19 19 5Q17 15 -1 14Q-15 13 -19 2Z',edge)
  if(!back){
   at(side?-10:0,0,()=>{
    path('M-16 -2Q-16 -8 -9 -7L9 -7Q18 -7 16 1Q16 11 0 9Q-16 10 -16 -2Z',glass,ink)
    const eye=()=>{
     if(hurt)line('M-3 -2L2 2M-3 2L2 -2',lamp,1.54)
     else if(wind||attack)line('M-4 -2L2 2','ffbb67',2.87)
     else dot(0,.6,2.7,4.02,lamp)
    }
    if(side)at(-4,0,eye,0,-1,1)
    else both(()=>at(-7,.4,eye))
   },0,side?.72:1,1)
  }else{
   line('M-8 -1L7 -1M-6 3L6 3',edge,2.1)
   bead(0,8,2.23)
  }
  at(0,-20,()=>{
   path('M-3 2Q-1 -18 12 -19C29 -20 21 -4 12 -5Q4 -5 3 3Z',porcelain,ink,1.47)
   line('M1 -5Q4 -10 9 -9',edge)
   bead(0,1,4.18,wind||attack?'ec8172':honey)
  },wind?-15:attack?21:stride*10)
 },s.side?tilt:stride*9+(hurt?9:0))
 if(side)rotors(g,s)
}
