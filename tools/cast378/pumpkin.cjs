'use strict'
const {toes,gaze,paw}=require('./foes.cjs')
const {plum}=require('./brush.cjs')
const squash='f5d382/b98648',seed='8c5e41',warm='ee9841',petal='fff2a4/ffbf4e'
function leaves(g,s){
 const {at,path,paint,line,dot}=g
 line('M-3 -3C-5 -25 14 -21 9 -12Q6 -9 4 -14',plum,4.7)
 line('M-3 -3C-5 -25 14 -21 9 -12Q6 -9 4 -14','c77e47',1.85)
 at(0,0,()=>{
  g.both(()=>{
   path('M0 0Q-15 -16 -25 -7Q-16 -1 -9 2Q-18 6 -30 6Q-17 21 1 5Z',petal,plum,1.41)
   paint('M-4 0Q-13 -7 -21 -7Q-13 -6 -8 1L-19 7L-6 5Z',warm)
   paint('M-25.67 7.53Q-17.6 12.13 -5.22 4.32Q-10.61 17.14 -25.67 7.53Z','dd732863')
   paint('M-22.91 -7.04Q-12.41 -11.53 -4.85 -3.16Q-12.41 -7.89 -22.91 -7.04ZM-21.56 8.06L-10.28 5.64Q-14.69 8.97 -21.56 8.06Z','fff7db')
  })
  path('M0 -2Q-17 8 -1 18Q16 9 0 -2Z',petal)
  paint('M.44 3.51Q-.34 10.84 -4.59 13.31L-1.26 16.84Q9.38 10.65 .44 3.51Z','fcb049')
  g.glint(-4.72,6.91,-11,.98,'fff9deec')
  g.bead(0,-2,5.1,warm)
 },s.stride*1.99)
}
module.exports=function pumpkin(g,s){
 const {path,line,paint,at,both}=g
 const {side,back,stride,slip,attack,bob,wind}=s
 toes(g,s,seed,'714536',11)
 at(slip,-27+bob,()=>{
  if(side&&attack)paw(g,-12,6,-34,7,seed,'704338',5.6)
  path('M-24 0C-26 -29 24 -29 25 -1Q30 20 11 20Q0 26 -12 20Q-27 21 -24 0Z',squash,plum,1.63)
  paint('M-23 9Q-21 15 -11 14Q-2 22 10 15Q19 16 24 9Q21 21 10 19Q0 24 -12 19Q-20 19 -23 9Z','976843')
  both(()=>{
   paint('M-22.23 .48Q-14.95 -14.65 -10.86 -14.01Q-17.77 -1.51 -13.56 12.32L-9.45 19.11Q-16.4 12.28 -17.43 3.49Q-19.62 6.77 -19.36 12.1Z','91512e59')
   paint('M-19.27 2.03Q-20.43 -7.41 -14.77 -8.22L-17.94 -4.62ZM-11.31 14.39Q-7.61 17.81 -3.36 16.37L-5.11 20.18Q-8.88 18.81 -11.31 14.39Z','ffe198a4')
  })
  if(side||back)line('M5 -16Q17 0 11 19M15 -14Q25 1 20 12','aa7044',1.22)
  if(back)line('M-6.04 -4.69Q-13.35 5.83 -6.44 19.78','95513e9a',1.1)
  if(!back)at(side?-12:0,3,()=>gaze(g,s,{span:8,light:true}))
  if(side)paw(g,9,5,attack?0:wind?12:5,attack?12:11,seed,'704338',5.6)
  else both(i=>paw(g,-21,3,attack?-30:-24,wind?1:attack?-5:10+stride*i,seed,'704338'))
  at(side?-5:0,-19,()=>leaves(g,s),s.tilt)
 })
}
