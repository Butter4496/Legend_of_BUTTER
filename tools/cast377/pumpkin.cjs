'use strict'
const {toes,gaze,paw}=require('./foes.cjs')
const {plum}=require('./brush.cjs')
const squash='ddbf6a/b68c4c',seed='8c5e41',warm='ee9841',petal='fff2a4/ffbf4e'
function leaves(g,s){
 const {at,path,paint,line,dot}=g
 line('M-3 -3C-5 -25 14 -21 9 -12Q6 -9 4 -14',plum,4.7)
 line('M-3 -3C-5 -25 14 -21 9 -12Q6 -9 4 -14','c77e47',1.85)
 at(0,0,()=>{
  g.both(()=>{
   path('M0 0Q-15 -16 -25 -7Q-16 -1 -9 2Q-18 6 -30 6Q-17 21 1 5Z',petal,plum,1.41)
   paint('M-4 0Q-13 -7 -21 -7Q-13 -6 -8 1L-19 7L-6 5Z',warm)
  })
  path('M0 -2Q-17 8 -1 18Q16 9 0 -2Z',petal)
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
  if(side||back)line('M5 -16Q17 0 11 19M15 -14Q25 1 20 12','aa7044',1.22)
  if(!back)at(side?-12:0,3,()=>gaze(g,s,{span:8,light:true}))
  if(side)paw(g,9,5,attack?0:wind?12:5,attack?12:11,seed,'704338',5.6)
  else both(i=>paw(g,-21,3,attack?-30:-24,wind?1:attack?-5:10+stride*i,seed,'704338'))
  at(side?-5:0,-19,()=>leaves(g,s),s.tilt)
 })
}
