'use strict'
const {honey}=require('./brush.cjs')
const porcelain='fdf4e6/c4d4d6',ink='5a414b',glass='383649/50546c',edge='879da9',lamp='acf9f3'
// The inner rings follow rotorGlints in worldtree-monster-frame.js.
// Stroke positions are in its 96-unit reference rectangle, origin at (48,80).
function rotors(g,s){
 const {at,dot,path,line}=g
 const tilt=s.stride
 const rim=()=>{
  dot(0,3,15,8.46,porcelain,ink,1.55)
  g.paint('M-14.27 4.03Q-3.1 10.2 14.48 3.37Q10.66 12.84 -5.82 10.34Q-11.57 8.95 -14.27 4.03Z',edge)
  dot(0,0,15.2,7.39,porcelain,ink,1.55)
  dot(0,0,11.5,4.97,glass,ink,1.1)
  g.paint('M-12.47 -2.37Q-9 -7.11 -2.78 -6.59L-2.51 -5.13Z','ffffffdd')
  line('M-8.8 1.59L7.44 -1.31',edge,1.31)
  dot(0,-.27,2.61,1.89,honey)
  line('M9.64 5.62L9.65 7.98',ink,1.06)
  line('M-9.84 5.62L-9.97 7.92',ink,1.06)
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
  paint('M-18 -6.23Q-14.09 -20.34 1.79 -19.9Q-6.42 -16.45 -11.94 -11.46Q-14.36 -8.92 -18 -6.23Z','fff9ef')
  paint('M-18.6 -5.6Q-5.85 -14.69 13.39 -10.39Q15.32 -14.53 10.79 -17Q20.04 -11.54 19.32 -2.53L16.87 -1.43Q12.12 -11.93 -18.6 -5.6Z','8eabb980')
  g.glint(-7.54,-14.13,-15,.94,'fffdf5')
  if(!back){
   at(side?-10:0,0,()=>{
    path('M-16 -2Q-16 -8 -9 -7L9 -7Q18 -7 16 1Q16 11 0 9Q-16 10 -16 -2Z',glass,ink)
    paint('M-14.37 -2.46Q-14.05 -6.67 -9.02 -6.01L6.86 -6Q-2.68 -5.26 -9.77 -.83L-14.04 3.24Z','a8cdd564')
    paint('M13.84 -4.39Q15.49 .46 13.24 5.37Q8.74 8.95 .59 8.12Q12.08 4 13.84 -4.39Z','8485ada3')
    const eye=()=>{
     if(hurt)line('M-3 -2L2 2M-3 2L2 -2',lamp,1.54)
     else if(wind||attack)line('M-4 -2L2 2','ffbb67',2.87)
     else{
      dot(0,.6,2.7,4.02,'d6ffff/74e0dc');dot(-.64,-.69,.88,1,'ffffff')
     }
    }
    if(side)at(-4,0,eye,0,-1,1)
    else both(()=>at(-7,.4,eye))
   },0,side?.72:1,1)
  }else{
   path('M-10.61 -5.22Q-1.31 -7.31 11.27 -5.08L9.16 4.97Q0 7.48 -8.97 4.87Z','a8c3cd/889da8','6e6268',1.16)
   line('M-7 -1L6 -1M-6 2L5 2','595369',1.46)
   bead(0,8,2.23)
  }
  at(0,-20,()=>{
   path('M-3 2Q-1 -18 12 -19C29 -20 21 -4 12 -5Q4 -5 3 3Z',porcelain,ink,1.47)
   paint('M.95 -6.98Q.62 -18.29 14.28 -17.78Q5.15 -15.18 .95 -6.98Z','fffcf4')
   line('M1 -5Q4 -10 9 -9',edge)
   path('M6.5 -6.85Q5.02 -9.36 4.44 -13.17L7.14 -15.19Q7.19 -10.72 10.32 -6.14Z','82d2d7/6994a8','73505b',1.03)
   bead(0,1,4.18,wind||attack?'ec8172':honey)
  },wind?-15:attack?21:stride*10)
 },s.side?tilt:stride*9+(hurt?9:0))
 if(side)rotors(g,s)
}
