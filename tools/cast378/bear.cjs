'use strict'
const {plum,cream,honey}=require('./brush.cjs')
const {toes,paw,gaze}=require('./foes.cjs')
const fur='e5a278/cb7b5c',low='a35340',inner='ffc095',blue='8eadd9/607aa7'
function guard(g){
 g.dot(0,0,12.82,14.48,honey,plum,1.68)
 g.dot(0,0,9.43,11.13,blue,plum,1.42)
 g.paint('M-7.49 3.94Q.05 8.73 8.79 -1.81Q9.79 8.76 1.13 10.29Q-5.43 10.32 -7.49 3.94Z','4e5b8b')
 g.paint('M-8.18 -.72Q-6.73 -11.61 1.67 -9.68L5.64 -7.95Q-3.75 -8.49 -8.18 -.72Z','e8f4f6')
 g.line('M-8.41 -9.46Q-6.18 -12.64 -1.21 -13.11','fff4c7',1.21)
 g.dot(-1,-1.22,3.99,4.84,'cee7ec/91abd4','4c4b6c',1.12)
 g.dot(-2,-2.73,1.21,1.53,cream)
}
function treat(g){
 const {path,paint,line,dot}=g
 path('M-2 -28L-2 6Q0 9 2 6L2 -28Z','bf865a')
 path('M-14 -24C-15 -40 10 -40 13 -27Q17 -15 6 -10Q-1 -6 -8 -12Q-14 -16 -14 -24Z','ffa698/d35452',plum,1.67)
 line('M-10 -25Q-7 -31 0 -31',cream,2.1)
 paint('M-12.45 -19.42Q-6.13 -11.02 6.84 -16.44Q15.23 -22.12 9.64 -31.26Q16.68 -23.28 8.2 -13.76Q-5.04 -4.71 -12.45 -19.42Z','c3494e')
 line('M-7.83 -27.38C-2.36 -33.93 7.12 -31.37 7.37 -24.14C7.64 -16.41 -4.41 -16.5 -4.48 -22.08Q-4.9 -26.33 .68 -25.9','ffd5a5',1.6)
 dot(-6.23,-21.44,1.28,1.11,'fff3ce')
}
function head(g,s){
 const {dot,path,paint,at,both}=g
 function ear(){
  dot(0,0,8.6,8.31,fur,plum,1.68)
  if(!s.back){
   dot(.24,0,5.5,5.58,inner,low,1.1)
   paint('M-4.53 .23Q-1.6 -6.86 4.31 -1.95Q-.31 -4.16 -4.53 .23Z',low)
  }
 }
 if(s.side){at(-11,-13,ear);at(16,-12,ear)}
 else both(()=>at(-17,-13,ear))
 path('M-22 -5Q-17 -20 -6 -16L-2 -20L2 -16Q7 -21 10 -15C22 -13 25 0 22 7Q18 16 1 16Q-31 17 -22 -5Z',fur,plum,1.68)
 g.glint(-10.41,-11.04,-22,1.12,'ffe6beac')
 paint('M-5.43 -15.97L-2.07 -18.54L.22 -16.08Q-1.54 -16.89 -5.43 -15.97ZM4.02 -15.34Q7.71 -20.46 10.52 -14.02Q6.46 -16.95 4.02 -15.34Z','f8c799')
 if(s.back){paint('M-21 5Q1 16 22 4Q17 14 8 15Q-18 16 -21 5Z',low);return}
 at(s.side?-13:0,0,()=>{
  if(s.side)path('M-8 1Q-18 4 -12 10Q-8 13 0 11Q7 7 -1 2Z','ffe7bf')
  else{
   dot(0,5,10.47,7.79,'ffe7bf')
   paint('M-9.78 6.69Q-3 11.55 9.87 6.83Q4.61 16.66 -5.51 11.66Z','d5846959')
  }
  gaze(g,s,{span:9,cat:true,blush:true})
 })
}
module.exports=function bear(g,s){
 const {at,path,both,bead,line,dot}=g
 const {stride,back,wind,attack,hurt,side,tilt,slip,bob}=s
 toes(g,s,fur,low,12,1.23)
 at(slip,-25+bob,()=>{
  const x=side?attack?-23:wind?-19:-21:wind?-33:-26
  const y=attack?0:wind?-8:7-stride*3
  const angle=side?(attack?-78:wind?-12:-31):attack?-55:wind?4:-21
  function hand(){
   if(back)g.mirror(()=>at(x,y,()=>treat(g),angle,.88))
   else at(x,y,()=>treat(g),angle,.88)
   paw(g,back?16:-15,0,back?-x:x,y,fur,low,6.64)
  }
  if(back||side)hand()
  path('M-19 -10Q1 -19 16 -11Q26 -4 23 10Q20 19 1 19Q-29 20 -19 -10Z',blue)
  path('M-18 -8L-16 -12L15 -12L21 3L-21 3Z',cream)
  both(()=>{
   path('M-13 -11L-8 -11L-8 6L-13 6Z','7693bd')
   bead(-10,5,2.74)
  })
  g.paint('M-18.31 7.28C-11.92 20.93 11.39 16.91 19.39 7.16Q8.19 20.74 -4.58 17.96Q-17.77 15.54 -18.31 7.28Z','445982')
  if(!back&&!side){
   path('M-5.45 6.49L5.56 6.48L5.14 11.94Q.18 16.21 -5.09 12.06Z','82a0c8','51445b',1.03)
   line('M-3.24 8.09L3.81 8.1','c8dbdb',1.11)
  }
  if(back)at(-18,1,()=>guard(g))
  at(side?-3:0,-22,()=>head(g,s),tilt)
  if(!back){
   if(!side)hand()
   at(side?6:21,attack?8:wind?0:5+stride*2,()=>guard(g))
  }else dot(0,12,6.52,5.54,fur,plum)
 })
}
