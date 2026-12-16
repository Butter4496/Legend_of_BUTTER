'use strict'
const {plum}=require('./brush.cjs')
const {toes,gaze,paw}=require('./foes.cjs')
const fur='e4a779/b8755c',mask='9b604d/773c3b',belly='ffedcf/f6cba5',low='793f40',boot='99604f'
function sack(g){
 const {path,line,paint}=g
 path('M-6 -17Q-17 -27 -8 -26Q-1 -31 4 -26Q16 -28 7 -17C20 -8 33 17 14 24C-22 34 -31 9 -6 -17Z','ffe4a1/e6a15e')
 paint('M-19 16Q-4 30 20 13Q18 27 0 25Q-15 24 -19 16Z','de8754')
 path('M-8 -20Q0 -17 8 -21L9 -16Q0 -14 -8 -16Z',low,plum,1.32)
 line('M5 -16L10 -10M-2 -16L-5 -8',plum,1.4)
 path('M-14 3L-6 1L-3 8L-11 11Z','dd8c51','b97145',1.1)
 line('M-11 1.51L-10.33 4.18M-6.85 7.45L-5.9 10.06','ffe9a2',1.12)
 paint('M-6.27 -14.73Q-10.84 -11.09 -16.38 3.63Q-10.54 -3.45 -6.27 -14.73ZM-3.48 -23.09L-7.32 -24.5L-5.68 -21.08Z','fff5bea8')
 g.glint(-13.34,.05,-48,.84,'fff1b9bf')
}
function tail(g){
 const {path,paint}=g
 path('M-16 6Q-5 8 0 -5C8 -18 23.63 -16 25.31 -2.41Q27.66 5.42 21.74 8.91L20.34 7.98Q19.22 12.17 11.21 14.2Q1.36 18.97 -16 12Z',fur,plum,1.61)
 paint('M4.68 -9.93Q11.33 -14.8 19.22 -9.61Q24.43 -6.87 24.43 -.6Q17.17 -4.62 14.82 .26Q13.53 -8.11 4.68 -9.93ZM.08 -3.31Q8.4 -2.08 13.08 12.71L6.97 14.85Q3.36 5.71 -4.11 3.04Z',belly)
 paint('M-5.99 4C6.09 12.93 21.57 10.55 24.2 .23Q23.52 6.93 19.65 5.66Q18.6 17.92 -7.37 14.18Z','772d3647')
 g.glint(13.02,-9,-4,.79,'ffeed0bf')
}
function head(g,s){
 const {at,path,line,dot,paint,both}=g
 function ear(){
  path('M-9.04 1.64Q-12.34 -8.33 -6.19 -13.1Q-.28 -16.29 8.03 -2.49Z',fur)
  paint('M-6.39 -.57Q-8.12 -12.6 -3.66 -9.5L3.82 -3Z',s.back?low:'ffb99e')
  line('M-6.42 -6.7Q-5.62 -10.04 -2.81 -8.86',low,1.06)
 }
 if(s.side){
  at(-7,-12,ear,-3)
  at(12,-13,ear,33)
 }else both(()=>at(-14,-13,ear,s.hurt?-27:s.wind?-4:4))
 path('M-23 -6Q-17.1 -21.2 -4.79 -20.42L-5.99 -22.58Q-3.45 -22.93 -.46 -21.47L3.12 -23.11L3.89 -20.85Q18.44 -20.7 22 -7Q23 -4 27 1L25 2Q30 4 26 7C21 15 11 17 0 17C-15 17 -24 14 -27 6Q-30 4 -25 2Q-29 1 -25 -2Z',fur,plum,1.56)
 g.glint(-8,-16,-11,.95,'ffe7c996')
 paint('M-20.33 -10.1Q-17.16 -17.78 -10.2 -17.71L-14.86 -14.88L-14.12 -16.92Z','f2c398')
 if(s.back)both(()=>paint('M-24.82 .84Q-16 12.4 -5.55 8.92Q-8.56 13.85 -18.91 11.48L-17.44 12.97Q-24.26 10.11 -26.28 5.19L-22.46 6.74Z',belly))
 if(s.back){
  paint('M-26 5Q-13 15 5 13Q20 14 26 6Q19 16 1 16Q-20 16 -26 5Z',low)
  return
 }
 if(s.side){
  path('M-22 -3Q-35 5 -26 11Q-17 18 -2 16Q14 11 3 4Q-16 -5 -22 -3Z',belly,plum,1)
  paint('M-25 -1C-23 -13 -11 -12 -8 -8Q-1 -1 4 2Q-1 11 -13 8C-26 9 -26 2 -25 -1Z',mask)
  dot(-16,.5,3.99,4.08,'ffdfc0')
  paint('M-19 -7.63Q-12.77 -13.69 -9.63 -8.69Q-15 -10.15 -19 -7.63Z','ffd7a5')
  at(-16,.4,()=>gaze(g,s,{cat:true,light:true}))
 }else{
  paint('M-25 6Q-20 -5 -3 -5L3 -5Q18 -6 25 6C20 18 -19 20 -25 6Z',belly)
  path('M0 -5C-7 -14 -21 -11 -22 -1Q-22 12 -10 9C-3 8 -3 3 0 3C4 3 4 9 11 9Q23 11 22 -1Q20 -17 0 -5Z',mask,low,1.14)
  both(()=>{
   dot(-10,.48,4.22,4.12,'ffdfc0')
   paint('M-18.81 -7.71Q-13.63 -13.22 -6.29 -9.52Q-14.18 -10.68 -18.81 -7.71ZM-24.71 2.26Q-21.15 6.12 -18.81 6.01L-20.91 7.36L-15.14 10.75L-23.62 8.18L-20.39 7.69Z','ffe9bf')
  })
  gaze(g,s,{span:10,cat:true,light:true})
 }
}
module.exports=function raccoon(g,s){
 const {path,at,dot,both,mirror,paint}=g
 const {slip,bob,tilt,side,back,wind,hurt,attack,stride}=s
 const bag=()=>at(side?18:back?-4:16,-30+Math.min(0,bob),()=>sack(g),side?-19:back?-3:19,.99)
 const tailEnd=()=>at(side?17:back?6:13,-18+Math.min(0,bob),()=>tail(g),stride*9+(wind?-19:attack?6:-4))
 toes(g,s,boot,low)
 if(!back){bag();tailEnd()}
 at(slip,-22+bob,()=>{
  path('M-17 -14Q1 -27 16 -14C28 6 14 16 1 16Q-27 16 -17 -14Z',fur)
  if(!back){
   dot(side?-8:0,3,11.44,11.75,belly)
   if(!side)path('M-14 -10Q0 -.15 13 -9L9 -4Q-.92 1.18 -11 -3Z','bf644e',plum,1.12)
   g.bead(side?-16:0,-.96,2.91,'ffcf73',plum)
  }
  if(side){
   paw(g,-9,-7,attack?-32:-21,wind?-8:0,boot,low)
  }
  at(side?-7:0,-24,()=>head(g,s),tilt)
  if(side){
   paw(g,4,-3,attack?-19:wind?12:-8,attack?-5:wind?2:5,boot,low,7)
  }else both(i=>{
   const up=i*stride
   paw(g,-14,-3,attack?-24:wind?-18:-10,attack?-6:wind?-1:2+up*4,boot,low,7)
  })
 })
 if(back){bag();tailEnd()}
}
