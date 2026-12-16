'use strict'
const {gaze}=require('./foes.cjs')
const {cream,honey}=require('./brush.cjs')
const rim='813d45',jam='ed8191',frost='ffd6c8/ffabac',berry='dd4864'
function ribbon(g){
 g.path('M0 1C-6 10 -13 8 -12 0Q-10 -13 0 -3Q10 -12 11 0C12 9 6 8 0 1Z',berry,rim,1.47)
 g.line('M-8 -4L-5 -3M7 -3L4 -2','ffb8ae',1.57)
 g.bead(0,0,3.8,honey,rim)
}
module.exports=function fork(g,s){
 const {side,back,wind,attack,hurt,bob,stride}=s
 const {at,path,line,paint,dot}=g
 const x=side?(wind?7:attack?-18:s.slip):stride*5
 const y=wind?-40:attack?(side?-36:-42):hurt?-41:-48+bob
 path('M-5 -10Q'+(x*.2-6)+' -20 '+(x-5)+' '+(y+1)+'L'+(x+4)+' '+(y+2)+'Q'+(x*.2+4)+' -22 5 -10Z','ffc396',rim)
 const center=u=>x*(.4*u*(1-u)+u*u)-.38
 for(const d of [15,20]){
  const u=(d-10)/(-y-10)
  line('M'+(center(u)-3)+' -'+(d-1)+'L'+(center(u+.06)+2.8)+' -'+(d+1),cream,1.98)
 }
 path('M-13 -5Q-12 -10 -6 -10L-5 -13Q.5 -11 5 -13L6 -10Q13 -10 13 -5C13 1 -12 1 -13 -5Z',frost,rim)
 paint('M-12 -5Q-1 -.9 12 -5Q11 -.7 0 -.9Q-9 -.9 -12 -5Z',jam)
 at(x,y,()=>{
  path('M-23 5C-25 -20 22 -21 23 3Q25 15 17 16Q12 17 11 10Q8 6 7 12C6 20 -6 20 -7 12Q-8 5 -11 11Q-14 19 -19 15Q-24 14 -23 5Z',frost,rim,1.62)
  paint('M-21 6Q-18 17 -12 9Q-9 6 -7 10Q2 20 8 9Q10 6 14 11Q20 16 22 6Q22 15 17 15Q13 15 12 9Q9 6 6 12Q2 19 -4 16Q-7 14 -7 10Q-10 5 -12 10Q-17 20 -21 9Z',jam)
  dot(-9,-9,3.2,1.68,cream)
  at(side?-10:0,-2,()=>gaze(g,s,{cat:true,span:7,blush:false}),0,.81)
  at(back?-13:side?6:13,-12,()=>ribbon(g),back?-24:23)
 },s.tilt+stride*3,wind?1.12:attack?1.05:1,wind?.91:attack?1.12:1)
}
