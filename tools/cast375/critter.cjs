'use strict'
const {paper,ink}=require('./ink.cjs')
const {mouth}=require('./faces.cjs')
function blush(g,x,y,rx=5,ry=3.1,col='ff9d92'){
 const {oval,at,line}=g
 at(x,y,()=>{
  oval(0,0,rx,ry,col)
  line('M-1.2 -1.5L-2 1.1M1.6 -1.5L.8 1.1','e55960',.96)
 })
}
function toe(g,s,colors,spread=9,howFar=7,size=1){
 const {oval,at,flat,p,line}=g
 const {stride,side,back,lunge,hit}=s
 for(const i of side?[1,-1]:[-1,1]){
  const xx=side?(stride?stride*(howFar+3):lunge?10:5)*i:spread*i
  const up=side?(stride&&i===1?3:0):(back?-1:1)*i*stride===1?3.4:0
  at(xx,-up,()=>{
   p(colors[0],'M-6 -8Q-3 -11 5 -10L7 -4Q8 0 2 -.6L-6 -.7C-11 -.6 -10 -6 -6 -8Z',colors[2]||ink,1.57)
   flat(colors[1],'M-8 -4Q-5 -8 .7 -7L2 -4L-3 -3L-4 -5L-5 -3Z')
  },up&&side?-14:0,i>0&&!side?-size:size,size)
 }
}
function face(g,s,options={}){
 const {at,flat,spot,oval,p,line}=g
 const {side,hit,lunge,prep}=s
 const {tint=ink,span=10,cheek=16,smile='cat',fur=false,paw=false,heavy=false,cheeks=true}=options
 if(cheeks){
  if(side)blush(g,1.4,5.1)
  else{blush(g,-cheek,5.1);blush(g,cheek,5.1)}
 }
 function eye(){
  if(hit)flat(tint,'M-5 -4Q1 -3 5 .9L-5 4L-.6 .2Z')
  else{
   if(paw||prep||lunge){
    flat(tint,'M-7 -6Q-2 -5 4 -.3L.4 1L-6 -3Z')
    oval(-1,.5,2.25,3.16,tint)
    spot(-1.7,-.6,.9,paper)
   }else if(heavy){
    p(paper,'M-5 -1L5 -1Q5 4 0 4Q-5 3 -5 -1Z',tint,1.13)
    oval(0,.3,2.1,2.93,tint)
    flat(tint,'M-7 -2L5 -3L6 -.8L-5 -.1Z')
   }else{
    oval(0,-.2,2.23,3.8,tint)
    spot(-.59,-1.65,1.06,paper)
   }
  }
 }
 if(side)at(-5.4,0,eye,0,-1,1)
 else{at(-span,0,eye);at(span,.4,eye,1,-1,1)}
 const x=side?-15:-1
 if(fur){
  oval(x,2,3.03,2.08,tint);line('M'+x+' 3v2',tint,1.37)
 }
 at(x,fur?6.3:5.6,()=>mouth(g,hit?'oh':lunge?'roar':prep?'pout':smile),0,side?.73:.87,.89)
}
module.exports={toe,blush,face}
