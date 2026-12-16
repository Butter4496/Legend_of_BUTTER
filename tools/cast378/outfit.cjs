'use strict'
const {plum,snow,honey,skin}=require('./brush.cjs')
const lace=new Set(['erpin','naia','shady'])
const strapped=new Set(['ifrit','neti','gabia','mistletoe','belita'])
// Individual stances at rest. The angle opens out at the ankles, not
// at the seam of the skirt. Walking uses the same four contacts for all.
const stance={
 erpin:[.55,3],eshur:[.93,2.4],gabia:[.25,1.67],naia:[-.3,-1.49],posher:[0,1.2],
 mistletoe:[-.21,-1.2],maison:[-.22,-1.16],sari:[.65,2],veroo:[.1,.45],
 neti:[1.9,5.13],belita:[1.2,3.02],shady:[.16,1.78],ifrit:[2.32,6.28]
}
// Keep the supporting sole down while the other foot passes. Draw the
// far shoe first in profile, even when the nearer foot steps behind it.
function boots(g,s,col=snow,sole='dfaaa0',band=honey){
 const {at,paint,line,path}=g
 const {id,side,back}=s,phase=s.walk?s.row:-1
 const cuffs=lace.has(id),leather=strapped.has(id)
 const [space,angle]=s.walk||s.attack||s.hurt||s.prep?[0,0]:stance[id]
 for(const sign of (back?[1,-1]:[-1,1])){
  const lead=phase<0?0:sign*[1,0,-1,0][phase]
  const lift=phase===(sign<0?1:3)?5.5:0
  const step=lead*(side?9.45:3.75)
  const spread=s.walk?0:s.attack?side?9:5.5:s.prep?side?6:4:s.hurt?3:0
  const offset=side?(phase<0?4.25+.76*space:phase%2?2.4:.4):6.54+space
  const turn=(side?-step*1.98-lift*1.36:lead*2.18)-sign*(spread*2.15+angle)
  const behind=!s.walk&&(side?sign<0:sign>0)
  const ankle=119.31-(side?0:Math.max(0,step))-lift-(behind?.71:0)
  at(sign*(offset+spread)+(side?step+lift*.56:0),ankle,()=>{
   const edge=leather?'593537':plum
   path('M-5.58 -30C-6.13 -20.14 -5.78 -12.32 -4.44 -4.1Q.1 -2.75 4.51 -4.25Q6.09 -18.24 5.4 -29Z',col,edge,1.32)
   paint('M-5.42 -23Q0 -20.53 5.4 -22.57L5.14 -16.45Q-.34 -15.39 -5.25 -17.42Z','76313a3c')
   if(cuffs){
    path('M-6.53 -22Q.17 -20.22 6.36 -22L6 -18Q3.67 -15.88 .84 -17.42Q-2 -15.85 -4 -17.47Q-6.43 -16.46 -6.53 -22Z',snow,plum,1.1)
    if(band)path('M-5.5 -14.14Q0 -12.73 5.43 -14.2L5.18 -11Q.6 -9.59 -5.15 -10.99Z',band,edge,.96)
   }else if(leather){
    path('M-6.37 -17.31Q-.45 -15.7 6.27 -17.29L5.89 -12.84Q.1 -10.99 -5.9 -12.57Z',id==='mistletoe'?'d5aa82':band,edge,1.13)
    if(!back)paint('M-4.89 -16.05Q-2.55 -15.36 .04 -15.29L-.6 -14.39L-4.9 -14.9Z','fff0cfc7')
   }else if(band){
    line('M-5.16 -11.58Q.48 -10.4 5.18 -11.63',band,1.71)
   }
   if(side){
    path('M-4.6 -8.1Q-.33 -6.59 4.37 -8.3Q6.34 -4.53 4.42 -1.11C1.69 .04 -5.33 .28 -7.24 -.29Q-10.73 -1.18 -8.41 -4.69Q-7.62 -6.22 -4.6 -8.1Z',col,edge,1.26)
    paint('M-8.39 -3Q-4.18 -1.42 4.5 -3.01L4.04 -1.71Q-1.1 -.31 -7.15 -.89Q-8.38 -.98 -8.39 -3Z',sole)
    if(sign<0)paint('M-5 -25L5 -25L4 -8L4 -2L-7 -1Q-8.9 -5 -4.56 -7Z','54223349')
    else line('M-5.72 -5Q-4.2 -5.98 -2.76 -5.97','fff0da92',1.06)
   }else{
    if(back){
     path('M-4.78 -7.2Q.04 -5.11 4.53 -7.28Q6.07 -.65 3.7 -.32Q-.22 .18 -3.57 -.4Q-6.38 -.78 -4.78 -7.2Z',col,edge,1.3)
     paint('M-4.45 -3Q-.44 -1.78 4.49 -2.96L4.09 -1.58Q.23 .23 -3.89 -1.46Z',sole)
    }else{
     at(0,0,()=>{
      path('M-4.46 -7.02Q-.13 -9.09 4.33 -7.28Q6.61 -1.92 3.66 -.47C.27 .47 -5.73 -.26 -6 -.97C-7.28 -3.68 -5.87 -5.3 -4.46 -7.02Z',col,edge,1.29)
      paint('M-5.86 -3.47Q-.44 -1.91 4.58 -3.14L3.85 -1.65Q.26 .04 -4.93 -1.51Z',sole)
     },0,-sign,1)
     line('M-3.95 -5.03Q-2.32 -6.22 -.36 -5.85','fff3d593',1.04)
    }
   }
  },turn,side?.92:1,1)
 }
}
// The forearm bows towards an elbow under the shoulder. End the sleeve
// at the wrist. Keep the palm centred at (a,b), including when holding
// a separately drawn object with its own hand in front.
function arm(g,x,y,a,b,shade=snow,trim='f3cbc5',glove=skin){
 const {at,path,paint,line}=g
 const len=Math.hypot(a-x,b-y),angle=Math.atan2(x-a,b-y)*180/Math.PI
 const bend=(x-a)/Math.max(1,len)*Math.min(6,len*.29)
 const elbow=len*.59,armStart=Math.min(5,len*.43)
 const hand=glove===skin?'fff5ed/ffdfd3':glove
 at(x,y,()=>{
  path('M-4.62 '+armStart+
   ' Q'+(bend-4.52)+' '+elbow+' -3.3 '+(len-2.2)+
   ' C-5.51 '+(len+2.81)+' -1.59 '+(len+4.84)+' 1.28 '+(len+3.86)+
   ' Q4.98 '+(len+3.01)+' 3.19 '+(len-2.73)+
   ' Q'+(bend+3.64)+' '+elbow+' 4.28 '+armStart+'Z',hand,plum,1.41)
  at(0,len,()=>{
   paint('M-3.4 -.58Q-1.48 2.69 3 .63Q2.44 3.03 .2 3.42Q-2.36 3.7 -3.4 -.58Z','b14e4545')
   line('M1.28 -1.38Q1.84 -.06 3.23 .51','90424968',.93)
  })
  at(0,-.25,()=>{
   path('M-5.31 -.78C-3.48 -4.43 3.93 -5.08 5.97 -.48Q7.65 3.62 7.97 6.35Q5.12 9.16 1.99 8.87Q-.4 10.8 -3.26 9.01Q-6.06 9.23 -7.68 7.53Q-8.04 2.84 -5.31 -.78Z',shade,plum,1.36)
   paint('M-6.65 3.72Q-3.09 7.83 1.6 6.48Q4.31 6.97 6.49 3.51L7.32 6.3Q4.6 8.54 1.83 8.21Q-.06 10.16 -3.24 8.39Q-5.52 8.69 -6.99 7.21Z',trim)
   paint('M-5.61 2.16Q-5.14 -1.2 -1.67 -1.25Q-4.4 -.08 -5.61 2.16Z','ffefd997')
   line('M1.84 6.69L2.05 8.21','7e424b85',.92)
  },-bend*2.23,1,Math.min(1,len/13))
 },angle)
}
// A palm curving around a staff. Draw after the shaft.
function grip(g,x,y,angle=0,c='fff0e5',size=1){
 g.at(x,y,()=>{
  g.path('M-4.5 -1.66Q-4.07 -4.68 -.53 -4.14L1.14 -4.09Q5.51 -3.97 4.16 .15C5.55 4.66 1.83 5.56 -1.82 4.19Q-4.79 3.65 -4.5 -1.66Z',c,plum,1.35)
  g.paint('M-3.84 1Q-.68 3.77 3.9 1.82Q3.61 4.85 -.38 3.72Q-3.82 3.32 -3.84 1Z','c5746570')
  g.line('M-4.08 -.58Q-3 -1.4 -1.4 -1.09M-4.04 1.1L-2.69 .97','944947a6',.95)
 },angle,size)
}
function pendant(g,x,y,r=4,c=honey){
 g.bead(x,y,r,c);g.line('M'+x+' '+(y-.9)+'v2.4',plum,1.02)
}
function dress(g,s,fabric,hem,belt,shape='bell'){
 const {path,paint,line,at}=g
 const narrow=shape==='long',profile=s.side&&!narrow
 at(profile?-2:0,0,()=>{
  if(narrow){
   path('M-12.14 59.7Q-.54 53.6 12.02 59.73Q12 78.14 21.72 102.34Q20.04 107.34 5.89 107.5Q.65 108.29 -3.7 107.4Q-14.75 107.32 -21.43 103.42Q-12.72 78.2 -12.14 59.7Z',fabric)
   paint('M-17.63 96.09Q2.02 100.09 17.88 95.76L20.79 102.36Q16.51 106.74 5.54 106.61L-3.5 106.53Q-14.87 106.25 -20.7 103Z',hem)
   line('M-18.36 99.25Q-2.42 104.92 18.86 99.19',plum,.98)
   paint('M-9.1 83Q-8.3 100 -13.09 104.6L-17.37 103.2Q-13.08 96.46 -9.1 83ZM5.13 90Q5.79 102.5 8.58 106L4.12 106.3Z','71304329')
  }else{
   path('M-14 88L-14.27 94.58C-13.33 97.62 -8 98.49 -5.72 96.88Q-1.66 98.9 1.44 96.79Q4.69 98.2 8.14 97.27Q12.01 97.86 14.25 94.41L14 88Z',hem)
   path('M-12 59Q1 55 12 59Q8.73 76.09 20.01 90.54Q16.63 94.22 10.47 93.03Q.65 96.33 -9.85 93.69Q-15.51 94.34 -20.41 90.91Q-10 75 -12 59Z',fabric)
   paint('M-17.22 87.21Q-5.25 91.08 17.53 87.35L19 90.24Q12.31 95.22 -2.59 93.85Q-14.7 93.96 -19.26 90.53Z',hem)
   paint('M-6.6 75.1L-9.5 92.7L-14 92.51ZM7.24 78Q8 86.17 8.26 93.09L13 92.7Z','73374536')
   if(shape==='pleat')line('M-7 77L-10 92M2 76L2 93M10 78L12 91',plum,1.1)
  }
  paint('M-11.53 60.38Q.12 66.79 11.39 61.27L10.82 69.11Q.19 71.63 -11.38 68.43Z','5a243736')
  if(belt)path('M-12 71Q1 73 12 71L12.4 75Q0 78 -12.6 75Z',belt,plum,1.14)
 })
}
function skull(g,x,y,scale=1){
 g.at(x,y,()=>{
  g.path('M-5 5C-15 .5 -10 -12 0 -11Q13 -11 10 2Q9 6 6 6Q5 12 .3 10Q-6 12 -4 5Z',snow)
  g.paint('M-9 .4Q-2 6 9 1L5 6Q4 12 1 9Q-6 12 -4 5Z','e4beb7')
  g.path('M-6 -1Q-4 -6 0 -3Q4 .4 1 2Q-6 6 -6 -1Z','653d43',plum,1.1)
  g.line('M0 10V7M6 6L5 8',plum,1.15)
 },19,scale)
}
module.exports={boots,arm,grip,pendant,dress,skull}
