'use strict'
const {ink,paper,peach,gold,shade}=require('./ink.cjs')
// Contact / passing / opposite contact / passing. The planted foot always
// lands on y=59, including through the two changes of support.
function steps(g,s,palette={}){
 const {key,side,back,stride,walk,act}=s
 const {p,line,flat,at,oval}=g
 const {sock='fff2ea',boot='8e4d54',shine='da8670',trim=gold,dark=ink}=palette
 const travel=walk?[1,0,-1,0][stride]:0
 const spread=act?10:6.5
 const height=walk?[0,4,0,4][stride]:0
 for(const sign of side?[1,-1]:[-1,1]){
  const leg=sign*(back?-1:1)
  const swing=travel*leg,passing=leg===(stride===1?-1:1)
  const lead=side?swing*9+(walk?0:leg*(act?8:3.65)):sign*spread+(act?sign:0)
  const lift=passing?height:0
  const toe=side?1:sign===-1?1:-1
  const dx=((side?leg*3.2:sign*5.5)-lead)*toe
  at(lead,59-lift,()=>{
   p(sock,'M'+(dx-4.6)+' -17L'+(dx+4.6)+' -17L4 -5L-4.1 -4.5Z',dark,1.48)
   flat('c2707a','M3.4 -6L'+(dx+3.85)+' -16L'+(dx+1)+' -15L1 -4Z')
   if(key==='shady'||key==='maison'||key==='sari'||key==='veroo')line('M-3.9 -11L3.9 -9.5M-4 -8L4 -9',dark,1.02)
   p(boot,'M-4.5 -8.3Q-.3 -7.3 4.1 -8.6L4.7 -2Q4.2 -.4 -2 -.7Q-7.5 -.1 -7 -2.7Q-7 -4.8 -4 -5.4Z',dark,1.48)
   flat(shine,'M-5.9 -3.4Q-5.2 -5 -1.2 -4.5L-1 -2.7L-5.9 -2.6Z')
   line('M-4.1 -7.5Q-.9 -6 3.7 -7.3',trim,1.35)
   if(!back&&key==='erpin')oval(-2,-5.4,1.4,1.4,gold,dark,.8)
  },side&&lift?-19:0,toe,1)
 }
}
function sleeve(g,x,y,tx,ty,fabric,shade,trim,skin=peach,glove=false){
 const {p,line,flat,at,oval}=g
 const length=Math.hypot(ty-y,tx-x),r=length-3,angle=Math.atan2(x-tx,ty-y)*180/Math.PI
 at(x,y,()=>{
  p(fabric,'M-4 -2Q0 -6 4 -2L5.7 '+(r-1)+'Q2 '+(r+2)+' -5.5 '+r+'Z')
  flat(shade,'M-3.5 -2Q-2 0 -.5 .7L-1.5 '+(r-.6)+'L-4.8 '+(r-1)+'Z')
  line('M-4.9 '+(r-2)+'Q1 '+(r-.5)+' 5 '+(r-2.7),trim,1.55)
 },angle)
 if(!glove)mitten(g,tx,ty,skin,tx<x?-1:1)
}
function mitten(g,x,y,fill=peach,dir=-1,angle=0){
 g.at(x,y,()=>{
  g.p(fill,'M-3 -2.4Q-1.1 -4.4 2.5 -3Q5 -1 3.2 1.1Q3.8 4.2 0 4.2Q-4 4.3 -4 1Q-5 -.6 -3 -2.4Z',ink,1.34)
  g.line('M3.1 1Q2.7 -.3 .8 .2',ink,.89)
 },angle,-dir,1)
}
function pleats(g,fabric,shade,trim,pixel=ink){
 const {p,line,flat}=g
 p(fabric,'M-10 30Q-11 36 -19 44Q-12 48 0 47.5Q13 48 19 44Q12 37 10 30Z',pixel,1.55)
 flat(shade,'M-15 44L-8 35L-10 44L-6 46L-13 45ZM4 46L5 34L9 45ZM-2 45L-1 36L.8 45Z')
 line('M-6 35L-9 44M5 35L8 45M11 37L14 43',pixel,.9)
 line('M-17 43Q0 48 17 43',trim,1.4)
}
function ribbon(g,x,y,cloth,light,button=gold,size=1){
 const {p,line,flat,oval,at}=g
 at(x,y,()=>{
  p(cloth,'M-1 -1Q-9 -7 -9 -2L-9 3Q-9 6 -1 2L-4 9L0 6L4 9L2 2Q11 6 9 1L8 -3Q8 -6 1 -1Z')
  line('M-7 -1.1L-2 .1M2 0L6 -1.3',light,1.3);oval(0,.5,2.8,2.6,button,ink)
 },0,size)
}
module.exports={steps,sleeve,mitten,pleats,ribbon}
