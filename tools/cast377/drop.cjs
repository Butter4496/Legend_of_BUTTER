'use strict'
const {gaze}=require('./foes.cjs')
const {plum,honey}=require('./brush.cjs')
const rim='804453',soft='ffc1b6/ee8796',aqua='dbfbff/94cae8',light='fff1d4'
function flower(g,s){
 const {path,at,dot,line}=g
 for(let i=0;i<6;i++)at(0,0,()=>{
  path('M-3 -5Q-16 -16 -10 -26Q0 -33 8 -26Q15 -18 7 -6Z',soft,rim,1.51)
  dot(-2,-24,2.99,1.45,'ffded2')
 },60*i+23)
 if(s.back){
  dot(0,0,12.4,13.2,'e5827e',plum)
 }else{
  at(s.side?-12:0,.2,()=>{
   path('M-15 -1C-15 -19 15 -19 16 .5C17 18 -17 18 -15 -1Z',light,plum,1.47)
   at(s.side?-3.8:0,-1,()=>gaze(g,s,{span:6,blush:true}),0,.86)
  })
 }
}
module.exports=function drop(g,s){
 const {dot,at,path,paint,bead}=g
 const {stride,side,bob,wind,attack,back,hurt}=s
 at(0,0,()=>{
  path('M-2 -41C-28 -31 -26 -1 0 -.8C28 -.3 25 -33 -2 -41Z',aqua)
  paint('M-18 -17Q-15 -7 -1 -8Q10 -7 18 -18Q14 -1 1 -2Q-17 -2 -18 -17Z','86a2cf')
  if(!back)at(side?-10:0,-14,()=>{
   path('M-3 -4Q0 -11 4 -4Q12 -3 6 2Q7 8 1 5Q-6 9 -5 2Q-11 -.3 -3 -4Z','ffad9c',rim,1.09)
   bead(0,0,2.36,honey)
  })
 },0,wind?1.09:1,wind?.86:1)
 const x=side?attack?-19:wind?-2:-7:stride*3
 at(x,-45+bob+(attack?5:0),()=>flower(g,s),s.tilt+stride*5,side?.91:1,1)
 if(side)dot(attack?-23:-7,-29+bob,6.4,5.2,light,rim)
 else if(!back)g.both(()=>dot(attack?-21:-11,wind?-27:-28+bob,6.2,5.33,light,rim))
}
