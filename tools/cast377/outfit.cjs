'use strict'
const {plum,snow,honey,skin}=require('./brush.cjs')
// Four full drawings of each step. A passing foot lifts, while the other
// sole stays on the common baseline. Legs meet under the skirt in profile.
function boots(g,s,col=snow,sole='dfaaa0',band=honey){
 const {at,paint,line,path}=g
 const side=s.side,phase=s.walk?s.row:-1
 for(let sign of (s.back?[1,-1]:[-1,1])){
  const lead=phase<0?0:sign*[1,0,-1,0][phase]
  const lift=phase===(sign<0?1:3)?5.5:0
  const step=side?lead*10:lead*4
  const spread=s.walk?0:s.attack?side?10:6:s.prep?side?6:4:s.hurt?3:0
  const base=sign*(side?(phase<0?4.8:phase%2?2.4:.65):7)+sign*spread
  const draw=()=>{
   path('M-6 -28Q-7 -14 -4.8 -2Q-4.4 .1 .6 -.2Q5.3 -.1 5.2 -2Q7.2 -16 5.4 -28Z',col)
   paint('M-5 -4Q.6 -5 4.7 -3L4.3 -1Q-2 0 -4 -1Z',sole)
   if(band)path('M-6 -17Q0 -16 6 -17L5.8 -13Q0 -11 -6 -13Z',band,plum,1.04)
   if(side&&sign<0)paint('M-5 -24L5 -24L3 -6L-4 -5Z','53273133')
   if(side&&sign>0){
    path('M-5 -7Q-9 -6 -8 -1.8Q-6 .1 -1 0L4.7 -.4L5.2 -7Q.8 -9.4 -5 -7Z',col)
    line('M-6 -1.7H4',sole,1)
   }else line('M-5 -6Q0 -7.7 5 -6.2',plum,1.04)
  }
  at(base+(side?step+lift*.55:0),119.3-(side?0:Math.max(0,step))-lift,draw,(side?-step*2.1-lift*1.3:lead*2.2)-sign*spread*2.21,side?.95:1,1)
 }
}
function arm(g,x,y,a,b,shade=snow,trim='f3cbc5',glove=skin){
 const {at,path,paint}=g
 const len=Math.hypot(a-x,b-y)
 at(x,y,()=>{
  at(0,len,()=>{
   path('M-3.8 '+(7-len)+'L-3 -4C-6.1 2 -3.6 4.3 .2 4C4.1 4 5 1.5 3.3 -3L3.8 '+(7-len)+'Z',glove)
   paint('M-3.3 0Q-1.8 2.8 3 1Q2.2 3.1 .1 3.3Q-2.6 3.3 -3.3 0Z','edae976e')
  },0,.97,1)
  path('M-5 -1Q0 -5 4.5 -2Q8 2 7 7Q7 9.5 4 9Q1 12 -2 10Q-5 11 -7 8Q-8 2 -5 -1Z',shade)
  paint('M-6.5 2Q-4.7 8 6.2 7L6.1 8.6Q0 11 -6.6 8.6Z',trim)
 },Math.atan2(x-a,b-y)*180/Math.PI)
}
function pendant(g,x,y,r=4,c=honey){
 g.bead(x,y,r,c);g.line('M'+x+' '+(y-.9)+'v2.4',plum,1.02)
}
module.exports={boots,arm,pendant}

// A simple tunic with a visible hem over the knee. At y=97 the cuffs
// still cover the tops of both boots, including the two passing frames.
function dress(g,s,fabric,hem,belt,shape='bell'){
 const {path,paint,line,at}=g
 const narrow=shape==='long',profile=s.side&&!narrow
 at(profile?-2:0,0,()=>{
  if(narrow){
   path('M-12 60Q-1 54 12 60Q11 78 21 104Q5 110 -21 104Q-12 78 -12 60Z',fabric)
   paint('M-17 96Q-1 100 17 96L20 103Q0 109 -20 103Z',hem)
   line('M-18 99Q-2 104 18 99',plum,1)
  }else{
   path('M-14 90L-14 95Q-6 100 -.4 96Q10 99 14 95L14 89Z',hem)
   path('M-12 59Q1 55 12 59Q9 77 20 91Q-.2 98 -20 91Q-10 75 -12 59Z',fabric)
   paint('M-17 88Q-5 91 17 88L19 90Q4 97 -19 90Z',hem)
   if(shape==='pleat')line('M-7 77L-10 92M2 76L2 93M10 78L12 91',plum,1.1)
  }
  if(belt)path('M-12 71Q1 73 12 71L12.4 75Q0 78 -12.6 75Z',belt,plum,1.14)
 })
}
function skull(g,x,y,scale=1){
 g.at(x,y,()=>{
  g.path('M-5 5C-15 .5 -10 -12 0 -11Q13 -11 10 2Q9 6 6 6Q5 12 .3 10Q-6 12 -5 5Z',snow)
  g.paint('M-9 .4Q-2 6 9 1L5 6Q4 12 1 9Q-5 12 -4 5Z','eed0c6')
  g.path('M-6 -1Q-4 -6 0 -3Q4 .4 1 2Q-6 6 -6 -1Z','653d43',plum,1.1)
  g.line('M0 10V7M6 6L5 8',plum,1.15)
 },19,scale)
}
Object.assign(module.exports,{dress,skull})
