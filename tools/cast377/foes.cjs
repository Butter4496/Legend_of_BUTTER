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
   g.path('M-6 -10Q0 -13 6 -10L7 -4Q8 -.3 3 -.5L-5 -.5Q-11 -.9 -6 -10Z',f,plum,1.54)
   g.paint('M-6.4 -3.8Q-.5 -2 6.4 -4L6 -2Q5 -.8 -4 -1Q-7 -1 -6.4 -3.8Z',shade)
  },side&&up?13:0,side||i===-1?scale:-scale,scale)
 }
}
// A single lash can change a round eye to a wind-up. No large brows.
function gaze(g,s,{span=9,ink='522f36',light=false,cat=false,blush=true}={}){
 const {dot,line,at,both}=g
 if(s.back)return
 function eye(){
  if(blush)dot(-5,4,4.6,2.85,pink)
  if(s.hurt)line('M-3 -2.4L2 0L-3 2.1',ink,1.65)
  else{
   dot(0,0,2.29,s.wind||s.attack?2.85:3.47,ink)
   if(light)dot(-.5,-1.3,.8,.78,snow)
   if(s.wind||s.attack)line('M-4 -4L2.6 -1',ink,1.82)
  }
 }
 function snout(){
  if(cat){
   g.path('M-1.7 -1Q0 -2 1.7 -1Q-.2 2 -1.7 -1Z',ink,ink,.9)
   line('M-3 1.6Q-1.8 3.8 0 .5Q1.4 3.5 3.2 1.3',ink,1.12)
  }else line(s.wind?'M-2 .6Q0 -1.3 2 .6':'M-2 0Q-.2 2.2 2 0',ink,1.31)
 }
 if(s.side)at(0,0,()=>eye(),0,-1,1)
 else both(()=>at(-span,0,eye))
 at(s.side?-8:0,3.4,snout)
}
function paw(g,x,y,tx,ty,c,shade,w=6){
 g.at(x,y,()=>{
  const d=Math.hypot(tx-x,ty-y)
  g.path('M-5 -2C-8 2 -7 '+(d+6)+' 0 '+(d+6)+'Q9 '+(d+6)+' 5 -2',c,plum,1.53)
  g.paint('M-5 '+d+'q5 4 10 -1q0 6 -5 6q-4 0 -5 -5Z',shade)
 },Math.atan2(x-tx,ty-y)*180/Math.PI,w/6,1)
}
module.exports={foe,field,toes,gaze,paw}
