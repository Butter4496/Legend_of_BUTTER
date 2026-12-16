'use strict'
const {gaze}=require('./foes.cjs')
const {cream,honey}=require('./brush.cjs')
const rim='813d45',jam='ed8191',frost='ffd6c8/ffabac',berry='dd4864'
function ribbon(g){
 g.path('M0 1C-6 10 -13 8 -12 0Q-10 -13 0 -3Q10 -12 11 0C12 9 6 8 0 1Z',berry,rim,1.47)
 g.paint('M-10.01 -3.26Q-8.5 -7.57 -4.58 -5.64L-3.08 -3.11Q-7.66 -4.47 -10.01 -3.26ZM4.54 -3Q6.26 -6.67 8.43 -3.37L8.77 -1.49Z','ffb8ae')
 g.paint('M-10.96 -.75Q-9.21 3.26 -2.66 -.97L-1.75 1.05Q-7.9 8.8 -10.96 -.75ZM4.57 1.08L10.07 .47Q10.82 8.34 4.57 1.08Z','a82c52')
 g.bead(0,0,3.8,honey,rim)
}
module.exports=function fork(g,s){
 const {side,back,wind,attack,hurt,bob,stride}=s
 const {at,path,line,paint,dot}=g
 const x=side?(wind?7:attack?-18:s.slip):stride*5
 const y=wind?-40:attack?(side?-36:-42):hurt?-41:-48+bob
 path('M-5 -10Q'+(x*.2-6)+' -20 '+(x-5)+' '+(y+1)+'L'+(x+4)+' '+(y+2)+'Q'+(x*.2+4)+' -22 5 -10Z','ffc396',rim)
 paint('M-3 -12Q'+(x*.2-4)+' -20 '+(x-3)+' '+(y+6)+'L'+(x-1)+' '+(y+8)+'Q'+(x*.2-2)+' -22 -1.64 -12Z','fff0bbae')
 const center=u=>x*(.4*u*(1-u)+u*u)-.38
 for(const d of [15,20]){
  const u=(d-10)/(-y-10)
  line('M'+(center(u)-3)+' -'+(d-1)+'L'+(center(u+.06)+2.8)+' -'+(d+1),cream,1.98)
 }
 path('M-13 -5Q-12 -10 -6 -10L-5 -13Q.5 -11 5 -13L6 -10Q13 -10 13 -5C13 1 -12 1 -13 -5Z',frost,rim)
 paint('M-12 -5Q-1 -.9 12 -5Q11 -.7 0 -.9Q-9 -.9 -12 -5Z',jam)
 line('M-9.61 -6.47Q-8.87 -8.28 -5.28 -8.18','fff3d7',1.11)
 at(x,y,()=>{
  path('M-23 5C-25 -20 22 -21 23 3Q25 15 17 16Q12 17 11 10Q8 6 7 12C6 20 -6 20 -7 12Q-8 5 -11 11Q-14 19 -19 15Q-24 14 -23 5Z',frost,rim,1.62)
  paint('M-21 6Q-18 17 -12 9Q-9 6 -7 10Q2 20 8 9Q10 6 14 11Q20 16 22 6Q22 15 17 15Q13 15 12 9Q9 6 6 12Q2 19 -4 16Q-7 14 -7 10Q-10 5 -12 10Q-17 20 -21 9Z',jam)
  paint('M-19.93 -3.21C-18.9 -10.54 -7.09 -14.38 .87 -13.69C-4.53 -13.52 -10.32 -12.33 -13.69 -8.93Q-16.56 -6.11 -19.93 -3.21ZM-18.42 11.77Q-22.5 7.3 -20.3 1.67L-18.1 8.73ZM-3.49 12.02Q.84 16.31 4.17 12.01Q2.29 16.8 -3.49 12.02Z','ffefcda5')
  g.glint(-7.93,-9,-14,1.05,cream)
  if(!back&&!side)dot(-15,3,2.82,1.88,'f6918d')
  if(!back)dot(side?-3.06:14,3,2.56,1.72,'f4928f')
  at(side?-10:0,-2,()=>gaze(g,s,{cat:true,span:7.72,blush:false,light:true}),0,.87)
  at(back?-13:side?6:13,-12,()=>ribbon(g),back?-24:23)
 },s.tilt+stride*3,wind?1.12:attack?1.05:1,wind?.91:attack?1.12:1)
}
