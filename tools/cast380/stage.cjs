'use strict'
const {ink}=require('./portrait.cjs')
const {skin}=require('../cast378/brush.cjs')
// The head turns about the nape. The lower body stays on a fixed ground
// line. Paint the braids, sleeves, cape, etc. in their own depth order.
function stage(g,s,design){
 const {side,walk,wind,back}=s
 const {lean=0,tilt=0,size=1,sink=0,x=0}=design
 const bounce=s.lift
 const facing=side?-.65:back?-1:1
 const angle=tilt*facing+(walk?wind*(side?2:1.4):0)+(s.breath?.95:0)
 const dx=lean*facing+wind*(side?-1:.82)+x+(s.breath?.42:0)
 const head=draw=>g.at(dx,56+sink+bounce,()=>g.at(0,-56,draw),angle,size)
 const torso=draw=>g.at(dx*.54,91,()=>g.at(0,-91,draw),0,1,1-bounce/43)
 const cloth=draw=>g.at(wind*(side?-2:1),bounce*.38,draw)
 return {head,torso,cloth}
}
// Knees are close. Shoes open out, with one toe turned further than the
// other. The walking contacts retain a free foot and a planted heel.
function shoes(g,s,{stocking='fff8ef',shoe='835146',sole='482c33',trim='ffd08c',gap=7,offset=0,heel=0,boot=0,cuff=false,buckle=false}={}){
 const {at,path,paint,line}=g,{side,back}=s
 const moving=s.walk,phase=moving?s.row:-1
 for(const sign of (back?[1,-1]:[-1,1])){
  const near=side?sign>0:sign<0,step=moving?-s.wind*sign:0
  const lift=(phase===(sign<0?1:3))?6:0
  const stretch=s.attack?5:s.prep?3:s.hurt?2:0
  const split=side?(moving?phase%2?2:0:4+stretch):gap+stretch
  const dx=sign*split+(side?step*10+lift*.6:(moving?0:offset))
  const dy=119.45-lift-(moving?side?0:Math.max(0,step)*4:near?0:1.6+heel)
  const angle=side?(-step*19-lift*1.3-2*sign):(-sign*(moving?4:4+stretch*1.7)+(moving?step:offset)*2)
  at(dx,dy,()=>{
   path('M-5.43 -34C-6.34 -26 -6.28 -15 -4.4 -4H4.34Q6 -16 5.62 -34Z',stocking,ink,1.31)
   paint('M-5.38 -24Q1 -21 5 -24L4.8 -18Q-.08 -15 -5.12 -17Z','652d453b')
   if(cuff){
    path('M-6.14 -23Q0 -20 6.35 -23L6 -18Q3.9 -15.52 1 -17Q-1 -15.62 -3 -17Q-6.8 -16 -6.14 -23Z','fffbef',ink,1.12)
   }
   if(boot){
    path('M-5.7 -16Q-1 -14 5.74 -16L4.76 -4H-4.81Z',shoe,ink,1.22)
    path('M-6.38 -16.8Q-.67 -14.52 6.31 -16.8L5.8 -12.7Q.07 -10.81 -5.97 -12.75Z',trim||shoe,ink,1.02)
   }else if(trim)line('M-5 -12Q0 -10 5 -12',trim,1.9)
   const profile=side||(!back&&near&&!moving)
   const shoeShape=back?'M-4.47 -8.4Q-.2 -6 4.7 -8Q6.35 -2.75 4.2 -.53Q0 .4 -4.37 -.71Q-5.93 -3.52 -4.47 -8.4Z':
    profile?'M-4.53 -8.17Q-1.07 -6.33 4.68 -8.21Q6.12 -1.7 3.96 -.52Q-3.23 .35 -8.21 -.49Q-11.23 -4.39 -4.53 -8.17Z':
    'M-4.37 -7.88Q.04 -9.41 4.4 -7.81C9 -2.57 7.63 .34 1.49 -.05L-4.39 -.41Q-6.19 -1.19 -4.37 -7.88Z'
   path(shoeShape,shoe,ink,1.39)
   line(profile?'M-8.11 -1.7Q-3.08 -.45 4 -1.7':'M-4.1 -1.68Q.85 -.57 4.34 -1.62',sole,1.18)
   if(!back)line(profile?'M-6.51 -4.26Q-5.55 -5.83 -3.61 -5.83':'M-.12 -5.88Q1.11 -6.55 3.48 -5.35','fff5df91',1.29)
   if(!back&&buckle)g.bead(profile?-3.7:2,-8,1.73,trim||'ffd584')
   if(!near)paint('M-4.85 -24L4.6 -23L4.39 -8L4 -1Q0 0 -4 -1Z','57283e30')
  },angle,side?.96:1,1)
 }
}
function hand(g,x,y,angle=0,fill=skin,k=1){
 g.at(x,y,()=>{
  g.path('M-2.91 -3.87Q-5 -2.4 -4.57 .26C-4.32 4.66 1.78 5.19 3.6 2.75Q5.56 1.41 3.7 -2Q1.8 -4.88 -2.91 -3.87Z',fill,ink,1.29)
  g.paint('M-3.96 1.07Q-.84 3.56 3.36 2Q.9 6 -3.81 2Z','ae4a4938')
  g.line('M-3.72 -.61Q-1.81 -1.25 -.46 .49',ink,.95)
 },angle,k)
}
module.exports={stage,shoes,hand}
