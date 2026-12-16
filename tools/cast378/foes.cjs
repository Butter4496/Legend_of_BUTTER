'use strict'
const {pen,plum,snow,pink}=require('./brush.cjs')
const field=['fork','raccoon','stone','pumpkin','bear','drop','drone','guard','wizard','raider']
// Work at a common drawing size, then match each encounter's standing
// height. Scale at the feet so the ground shadow and its hit stay put.
const scaleByKind={fork:.84,raccoon:.81,stone:.79,pumpkin:.82,bear:.86,drop:.77,wizard:.93,raider:.97}
// All field poses pivot at the supporting foot. The game mirrors left to go
// right. Keep the three views aligned before adding the next action.
function foe(id,col,action){
 const g=pen(),side=col===1,back=col===2
 const stride=[0,-1,1,0,0,0][action],hurt=action===5,wind=action===3,attack=action===4
 const slip=side?(attack?-5:wind?3:hurt?4:0):stride*1.75
 const bob=[0,-1.6,-1.6,3,1,4][action]
 const tilt=side?[0,-3,3,7,-9,10][action]:stride*3+(hurt?6:0)
 const scale=scaleByKind[id]??1
 const s={id,col,action,side,back,stride,hurt,wind,attack,slip,bob,tilt,scale}
 g.at(0,0,()=>require('./'+id+'.cjs')(g,s),0,scale)
 return g.result()
}
function toes(g,s,f,shade,w=9,scale=1){
 const {side,stride,attack,back}=s
 for(const i of [-1,1]){
  const up=side?i*stride>0?3.2:0:i*stride===(back?1:-1)?3.8:0
  const x=side?i*(stride?-stride*9:attack?11:5):i*w
  g.at(x,-up,()=>{
   g.path('M-5.38 -10.51Q-.27 -12.73 5.55 -10.31L6.78 -4.98Q8.17 -1.04 3.11 -.48L-2.91 -.49Q-8.51 -.42 -7.53 -5.55Q-7.31 -8.54 -5.38 -10.51Z',f,plum,1.5)
   g.paint('M-6.73 -3.7Q.07 -2.02 6.17 -4.15Q6 -1.14 2.34 -1.19L-3.27 -1.09Q-6.54 -1.55 -6.73 -3.7Z',shade)
   if(!back)g.line('M-5.8 -5.32Q-4.74 -7.06 -2.92 -6.79','ffe5c882',.98)
  },side&&up?13:0,side||i===-1?scale:-scale,scale)
 }
}
// A single lash can change a round eye to a wind-up. No large brows.
function gaze(g,s,{span=9,ink='522f36',light=false,cat=false,blush=true}={}){
 const {dot,line,at,both}=g
 if(s.back)return
 function eye(){
  if(blush){
   dot(-5,4,4.31,2.68,'f99f95/ffbcaa')
   g.paint('M-7 4.23L-6.13 2.91L-6.01 4.12ZM-4.8 4.9L-3.61 3.16L-4.27 4.86Z','ffe1ce')
  }
  if(s.hurt)line('M-3 -2.4L2 0L-3 2.1',ink,1.65)
  else{
   dot(0,0,s.wind?2.22:2.35,s.wind||s.attack?2.85:3.34,ink+'/884e4d')
   if(light||s.id==='bear')dot(-.66,s.wind?-.48:-1.31,.8,.75,snow)
   if(s.wind||s.attack)g.paint('M-4.47 -4.46Q-4.36 -2.14 3.41 -.68L3.27 -1.84Q-.29 -2.68 -4.47 -4.46Z',ink)
  }
 }
 function snout(){
  if(cat){
   g.path('M-1.87 -1.1Q-.13 -2.04 1.83 -.96Q.29 1.96 -1.87 -1.1Z',ink,ink,.95)
   line('M-3 1.6Q-1.8 3.8 0 .5Q1.4 3.5 3.2 1.3',ink,1.12)
  }else if(s.attack){
   g.path('M-1.99 -.22Q-.21 -1.47 2.21 -.19Q1.11 4.18 -1.92 -.01Z','e88278',ink,1.06)
  }else line(s.wind?'M-2 .6Q0 -1.3 2 .6':'M-2 0Q-.2 2.2 2 0',ink,1.31)
 }
 if(s.side)at(0,0,()=>eye(),0,-1,1)
 else both(()=>at(-span,0,eye))
 at(s.side?-8:0,3.4,snout)
}
function paw(g,x,y,tx,ty,c,shade,w=6){
 g.at(x,y,()=>{
  const d=Math.hypot(tx-x,ty-y)
  g.path('M-5 -2Q-8.13 '+(d*.45)+' -5.87 '+(d+2.75)+'C-4 '+(d+7.69)+' 5.13 '+(d+7.56)+' 6.07 '+(d+1.41)+'Q7.44 '+(d*.12)+' 5 -2Q2.51 -5.5 -3 -.67',c,plum,1.4)
  g.paint('M-4.36 -.52Q-6.29 '+(d*.14+2)+' -4.34 '+(d*.74+1.88)+'Q-4.1 '+(d*.17+1)+' -.83 1.08Z','ffe7bf61')
  g.paint('M-5.07 '+(d-1)+'q5 4 10 0q0 6.24 -4.81 6.21q-4.1 -.03 -5.19 -6.21Z',shade)
  g.at(0,d,()=>g.line('M.62 1.42L.45 3.26','64273470',1.01))
 },Math.atan2(x-tx,ty-y)*180/Math.PI,w/6,1)
}
module.exports={foe,field,toes,gaze,paw}
