'use strict'
const {toes,gaze,paw}=require('./foes.cjs')
const {honey}=require('./brush.cjs')
const gold='ffc369',ink='64394a',cap='a76287/703a68',low='c78169',rim='925979',body='fff1d6/ffcea1'
function shield(g){
 const {dot,bead}=g
 dot(0,0,13.2,15.2,gold,ink,1.65)
 dot(0,0,10.18,12.3,'d5c4e2/927eab',ink,1.21)
 g.paint('M-9 -.6Q-6.4 -11.72 1.7 -11.06Q-6.96 -8.43 -9 -.6ZM2.96 -10.66L5.95 -8.59L3.02 -6.15L.29 -8.11Z','fff6d8dd')
 g.paint('M-7.58 5.79Q3.57 10.52 9.51 -2.08Q8.48 8.36 2.23 11.13Q-4.7 11.55 -7.58 5.79Z','755279ad')
 bead(-1,0,4.84,honey,ink)
}
function hat(g){
 const {path,paint,line,dot}=g
 path('M-29 .01Q-24.17 -10.87 -14.61 -11.92Q-10.54 -18.72 1.08 -17.72Q12.81 -17.93 15.42 -11.66Q24.26 -10.76 29 -1Q32 5 22 7Q4 10 -24 6Q-32 5 -29 0Z',cap,ink,1.68)
 paint('M-28 1Q-5 8 28 0Q29 6 9 6Q-24 7 -28 1Z','63325a')
 paint('M-10.66 -14.06Q-6.01 -16.14 -2.28 -16.44L-3.62 -12.76Q-12.71 -9.88 -14.02 -1.11Q-13.55 -11.5 -10.66 -14.06ZM-24.63 -.01Q-24.11 -5.54 -16.74 -8.94L-18.31 -3.07Z','e493a3')
 paint('M6.74 -16.24L13.31 -12.71Q18.96 -6.15 16.51 1.55Q26.43 .72 28.04 -.95Q19.48 4.74 -5.7 3.54Q18.6 .08 6.74 -16.24Z','5d2f57ac')
 line('M-14.32 -11.56Q-18.82 -5.31 -17.38 -.06M15.27 -11.29Q20.26 -6.51 19.37 .02','663252',1.07)
 g.glint(-7.89,-11.52,-19,.93,'ffd7c4c8')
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
  paint('M-24.81 -17.32Q-.23 -11 24.61 -16.35L24.31 -10.14Q-.08 -6.2 -24.11 -10.38Z','80485943')
  line('M-25.64 2.15L-15.51 10.27L-8.16 4.13L1.02 12.31L9.81 4.64L18.62 10.61L25.65 2.62','c47848',1.01)
  if(!back){
   at(side?-13.28:0,-5.83,()=>gaze(g,s,{span:9,ink,blush:true,light:true}),0,1.08,.99)
   at(side?-11:0,8.12,()=>{
    path('M-5.08 -4.21Q-.17 -5.01 4.88 -4L4.68 2.29L-.52 5.64L-4.41 2.47Z','b4c4d7/77809f',ink,1.13)
    paint('M-3.35 -2.82L2.18 -2.89L-3.18 .87Z','e1eaf0')
   })
  }else{
   path('M-4 1.88L-7.46 -15.81L-3.11 -15.18L.6 2.41Z',low,ink,1.07)
   path('M.44 1.08L4.27 -15.22L8.51 -15.82L4.56 2.25Z',low,ink,1.07)
   bead(.34,4.62,2.53,honey,ink)
  }
  at(0,-20,()=>hat(g),s.tilt*.7)
  if(!side&&!back)paw(g,-22,4,attack?-38:-30,wind?-1:9+stride*4,body,low,7.3)
  at(side?attack?-8:wind?7:4:back?-23:wind?24:22,wind?5:attack&&side?14.5:12-stride*1.3,()=>shield(g))
 })
}
