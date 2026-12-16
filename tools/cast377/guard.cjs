'use strict'
const {toes,gaze,paw}=require('./foes.cjs')
const {honey}=require('./brush.cjs')
const gold='ffc369',ink='64394a',cap='a76287/703a68',low='c78169',rim='925979',body='fff1d6/ffcea1'
function shield(g){
 const {dot,bead}=g
 dot(0,0,13.2,15.2,gold,ink,1.65)
 dot(0,0,10.18,12.3,'d5c4e2/927eab',ink,1.21)
 bead(-1,0,4.84,honey,ink)
}
function hat(g){
 const {path,paint,line,dot}=g
 path('M-29 0Q-19 -17 -2 -17Q15 -17 29 -1Q32 5 22 7Q4 11 -24 6Q-32 5 -29 0Z',cap,ink,1.68)
 paint('M-28 1Q-5 8 28 0Q29 6 9 6Q-24 7 -28 1Z','63325a')
 line('M-4 -15Q-10 -12 -14 -6M3 -15Q11 -12 15 -6','ca87a2',1.22)
 dot(-10,-12,4,1.69,'e19ca9')
}
module.exports=function guard(g,s){
 const {at,path,paint,line,both,bead,dot}=g
 const {side,back,bob,slip,attack,wind,stride}=s
 toes(g,s,'854c46','733537',12,1.18)
 at(slip,-32+bob,()=>{
  if(side)paw(g,-21,4,attack?-41:-26,wind?0:10,body,low)
  path('M-25 -12Q-21 -24 1 -24Q23 -24 25 -13L26 12Q24 24 0 24Q-24 24 -26 14Z',body,ink,1.6)
  path('M-26 4Q0 9 26 4L27 17Q23 24 0 24Q-22 24 -27 17Z','6487a7',ink)
  path('M-27 -1Q2 5 27 -1L27 5L18 14L10 7L1 17L-8 7L-15 14L-27 4Z',gold,ink,1.32)
  if(!back)at(side?-13:0,-5.7,()=>gaze(g,s,{span:9,ink,blush:false}),0,1.08,.97)
  else line('M-11 5Q-4 -3 0 3Q8 -3 12 5M0 4L6 13',low,1.22)
  at(0,-20,()=>hat(g),s.tilt*.7)
  if(!side&&!back)paw(g,-22,4,attack?-38:-30,wind?-1:9+stride*4,body,low,7.3)
  at(side?attack?-8:wind?7:4:back?-23:wind?24:22,wind?5:attack&&side?14.5:12-stride*1.3,()=>shield(g))
 })
}
