'use strict'
const {gaze}=require('./foes.cjs')
const {plum,honey}=require('./brush.cjs')
const rim='804453',soft='ffc1b6/ee8796',aqua='dbfbff/94cae8',light='fff1d4'
function flower(g,s){
 const {path,at,dot,line}=g
 for(let i=0;i<6;i++)at(0,0,()=>{
  path('M-3 -5Q-16 -16 -10 -26Q0 -33 8 -26Q15 -18 7 -6Z',soft,rim,1.51)
  g.paint('M-8.54 -15.87Q2.11 -11.26 7.11 -19.63L6.84 -6.8L-2.73 -5.71Z','d97486')
  g.paint('M-9.22 -22.81Q-4.67 -30.67 2.73 -27.62Q-4.67 -26.6 -7.62 -20.44Z','fff2d7b4')
  g.glint(-.35,-23.6,-7,.79,'ffe8dce7')
 },60*i+23)
 if(s.back){
  dot(0,0,12.4,13.2,'ffac8b/ce6864',plum)
  g.paint('M-10.51 -3.47Q-.36 -2.62 1.26 -7.29Q-.36 1.07 8.83 -1.03Q2.82 1.44 4.17 7.96Q-1.23 2.74 -7.73 7.29Q-3.34 1.35 -10.51 -3.47Z','f98b7d')
  g.bead(-.44,1.25,3.8,honey,rim)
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
  paint('M-16.64 -19.38Q-17.37 -8.91 -7.9 -6.8Q-12.89 -11.73 -12.32 -22.96ZM14.6 -19.88Q16.84 -12.65 11.43 -8.69Q19.68 -12.39 16.41 -21.68Z','f6ffffbf')
  paint('M-14.28 -26.09Q-5.28 -14.37 15.66 -23.11Q14.84 -15.71 -5.06 -16.77Q-17.22 -19.22 -14.28 -26.09Z','71669b6f')
  if(!back)at(side?-10:0,-14,()=>{
   path('M-3 -4Q0 -11 4 -4Q12 -3 6 2Q7 8 1 5Q-6 9 -5 2Q-11 -.3 -3 -4Z','ffad9c',rim,1.09)
   bead(0,0,2.36,honey)
  })
 },0,wind?1.09:1,wind?.86:1)
 const x=side?attack?-19:wind?-2:-7:stride*3
 at(x,-45+bob+(attack?5:0),()=>flower(g,s),s.tilt+stride*5,side?.91:1,1)
 if(!back){
  function paw(x,y){
   at(x,y,()=>{
    path('M-5.92 -.41Q-6.59 -6.84 -.21 -5.67Q5.93 -5.28 5.82 1.19C5.39 7.94 -5.97 6.32 -5.92 -.41Z',light,rim,1.25)
    paint('M-4.41 .8Q-.88 3.14 4.77 .51C4.25 5.95 -3.77 5.59 -4.41 .8Z','ffb39d')
   },s.tilt)
  }
  if(side)paw(attack?-22:-7,-29+bob)
  else g.both(()=>paw(attack?-19:-11,wind?-27:-28+bob))
 }
}
