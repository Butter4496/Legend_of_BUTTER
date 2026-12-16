'use strict'
const {plum}=require('./brush.cjs')
const {toes,gaze,paw}=require('./foes.cjs')
const fur='d79569/b47258',mask='90584b',belly='ffe5c1',low='8d524a',boot='99604f'
function sack(g){
 const {path,line,paint}=g
 path('M-6 -17Q-17 -27 -8 -26Q-1 -31 4 -26Q16 -28 7 -17C20 -8 33 17 14 24C-22 34 -31 9 -6 -17Z','ffe4a1/e6a15e')
 paint('M-19 16Q-4 30 20 13Q18 27 0 25Q-15 24 -19 16Z','de8754')
 path('M-8 -20Q0 -17 8 -21L9 -16Q0 -14 -8 -16Z',low,plum,1.32)
 line('M5 -16L10 -10M-2 -16L-5 -8',plum,1.4)
 path('M6 4L14 2L17 9L9 12Z','dd8c51','b97145',1.1)
}
function tail(g){
 const {path,paint}=g
 path('M-16 6Q-5 8 0 -5C5 -17 24 -16 24 -1C24 15 0 22 -16 12Z',fur)
 paint('M7 -11Q14 -11 20 8L14 12Q8 -4 1 -4Q2 -9 7 -11ZM-3 1Q5 2 8 14L1 15Q1 8 -7 5Z',belly)
}
function head(g,s){
 const {at,path,line,dot,paint,both}=g
 function ear(){
  path('M-9 2Q-10 -10 -6 -12Q1 -16 8 -1Z',fur)
  paint('M-6 -2Q-6 -12 -1 -8L4 -3Z',s.back?low:'ffb99e')
 }
 if(s.side){
  at(-7,-12,ear,-3)
  at(12,-13,ear,33)
 }else both(()=>at(-14,-13,ear,s.hurt?-27:s.wind?-4:4))
 path('M-23 -6C-17 -27 15 -26 22 -7Q23 -4 27 1L25 2Q30 4 26 7C21 15 11 17 0 17C-15 17 -24 14 -27 6Q-30 4 -25 2Q-29 1 -25 -2Z',fur,plum,1.56)
 if(s.back){
  paint('M-26 5Q-13 15 5 13Q20 14 26 6Q19 16 1 16Q-20 16 -26 5Z',low)
  return
 }
 if(s.side){
  path('M-22 -3Q-35 5 -26 11Q-17 18 -2 16Q14 11 3 4Q-16 -5 -22 -3Z',belly,plum,1)
  paint('M-25 -1C-23 -13 -11 -12 -8 -8Q-1 -1 4 2Q-1 11 -13 8C-26 9 -26 2 -25 -1Z',mask)
  dot(-16,.5,4.72,4.5,belly)
  at(-16,.4,()=>gaze(g,s,{cat:true,light:true}))
 }else{
  paint('M-25 6Q-20 -5 -3 -5L3 -5Q18 -6 25 6C20 18 -19 20 -25 6Z',belly)
  path('M0 -5C-7 -14 -21 -11 -22 -1Q-22 12 -10 9C-3 8 -3 3 0 3C4 3 4 9 11 9Q23 11 22 -1Q20 -17 0 -5Z',mask,low,1.14)
  both(()=>dot(-10,.4,4.82,4.59,belly))
  gaze(g,s,{span:10,cat:true,light:true})
 }
}
module.exports=function raccoon(g,s){
 const {path,at,dot,both,mirror,paint}=g
 const {slip,bob,tilt,side,back,wind,hurt,attack,stride}=s
 const bag=()=>at(side?17:back?-3:16,-30+Math.min(0,bob),()=>sack(g),side?-19:back?-3:19,.99)
 const tailEnd=()=>at(side?17:back?6:13,-18+Math.min(0,bob),()=>tail(g),stride*9+(wind?-19:attack?6:-4))
 toes(g,s,boot,low)
 if(!back){bag();tailEnd()}
 at(slip,-22+bob,()=>{
  path('M-17 -14Q1 -27 16 -14C28 6 14 16 1 16Q-27 16 -17 -14Z',fur)
  if(!back)dot(side?-8:0,3,11.4,11.75,belly)
  if(side){
   paw(g,-9,-7,attack?-32:-21,wind?-8:0,boot,low)
  }
  at(side?-7:0,-24,()=>head(g,s),tilt)
  if(side){
   paw(g,4,-3,attack?-19:wind?12:-8,attack?-5:wind?2:5,boot,low,7)
  }else both(i=>{
   const up=i*stride
   paw(g,-14,-3,attack?-24:wind?-18:-10,attack?-6:wind?-1:3+up*4,boot,low,7)
  })
 })
 if(back){bag();tailEnd()}
}
