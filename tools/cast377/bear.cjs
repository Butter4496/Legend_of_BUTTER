'use strict'
const {plum,cream,honey}=require('./brush.cjs')
const {toes,paw,gaze}=require('./foes.cjs')
const fur='e5a278/cb7b5c',low='a35340',inner='ffc095',blue='8eadd9/607aa7'
function guard(g){
 g.dot(0,0,12.82,14.48,honey,plum,1.68)
 g.dot(0,0,9.43,11.13,blue,plum,1.42)
 g.dot(-1,-3,3,4,'cedaec')
}
function treat(g){
 const {path,paint,line,dot}=g
 path('M-2 -28L-2 6Q0 9 2 6L2 -28Z','bf865a')
 path('M-14 -24C-15 -40 10 -40 13 -27Q17 -15 6 -10Q-1 -6 -8 -12Q-14 -16 -14 -24Z','ffa698/d35452',plum,1.67)
 line('M-10 -25Q-7 -31 0 -31',cream,2.1)
 dot(3,-20,2.3,2.23,'ffbc80')
}
function head(g,s){
 const {dot,path,paint,at,both}=g
 function ear(){
  dot(0,0,8.6,8.31,fur,plum,1.68)
  if(!s.back)dot(.24,0,5.5,5.58,inner,low,1.1)
 }
 if(s.side){at(-11,-13,ear);at(16,-12,ear)}
 else both(()=>at(-17,-13,ear))
 path('M-22 -5Q-17 -20 -6 -16L-2 -20L2 -16Q7 -21 10 -15C22 -13 25 0 22 7Q18 16 1 16Q-31 17 -22 -5Z',fur,plum,1.68)
 if(s.back){paint('M-21 5Q1 16 22 4Q17 14 8 15Q-18 16 -21 5Z',low);return}
 at(s.side?-13:0,0,()=>{
  if(s.side)path('M-8 1Q-18 4 -12 10Q-8 13 0 11Q7 7 -1 2Z','ffe7bf')
  else dot(0,5,10.47,7.79,'ffe7bf')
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
  if(back)at(-18,1,()=>guard(g))
  at(side?-3:0,-22,()=>head(g,s),tilt)
  if(!back){
   if(!side)hand()
   at(side?6:21,attack?8:wind?0:5+stride*2,()=>guard(g))
  }else dot(0,12,6.52,5.54,fur,plum)
 })
}
