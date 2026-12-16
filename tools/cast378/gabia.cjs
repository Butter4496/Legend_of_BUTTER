'use strict'
const {plum,honey}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,arm,pendant,dress,grip}=require('./outfit.cjs')
const {wave}=require('./locks.cjs')
const hair='d29686/a46d68',low='804e51',shine='ffe1c0b5',edge='603839',coat='fff0d1',gold='e4a668'
function curl(g,x,y,r,k){
 g.at(x,y,()=>{
  g.paint('M-7.14 -4.28C-14.11 3.42 -2.24 11.2 4.86 8.37Q9.64 7.58 9 3.62Q7.19 6.17 .67 5.12C-5.43 3.43 -7.41 .39 -7.14 -4.28Z','733d4099')
  g.paint('M-7.55 -3.2Q-.14 -5.2 4.28 2.53Q.14 -.95 -5.84 -.44Z','f4b38e66')
  g.paint('M-8.64 -2.04Q-6.95 5.04 .65 6.25Q-7.39 5.77 -8.64 -2.04Z','623b4199')
 },r,k,Math.abs(k))
}
function backHair(g,s){
 const {path,paint,line,at,dot}=g
 if(s.side){
  path('M-16 37Q-10 11 13 14C28 18 30 39 27 47Q36 64 28 66Q36 79 26 81Q26 93 14 90Q0 89 1 69L-9 65Z','b27266/79454a',edge)
  curl(g,21,60,18,-.93)
  curl(g,23,72,-4,-.86)
  curl(g,15,81,-32,-.81)
  return
 }
 path('M-28 41Q-27 14 3 14Q30 14 29 41Q29 50 27 55Q36 61 30 67Q36 75 26 80Q29 89 19 90Q9 94 0 89Q-23 95 -27 84Q-31 81 -27 77Q-36 68 -28 64Q-34 52 -28 41Z',s.back?hair:low,edge)
 if(!s.back)g.both(()=>{
  curl(g,-22.65,59.9,-23,.89)
  curl(g,-22.81,72.16,12,1.02)
  curl(g,-18.41,82.51,27,.81)
 })
 if(s.back){
  paint('M-28 41Q-22 62 1 58Q26 58 28 39Q28 56 20 58Q34 64 24 71Q20 64 16 65Q7 70 3 87Q0 86 -1 78Q-10 62 -21 68Q-35 65 -27 57Z',low)
  paint('M-11.91 25.6C-10.24 42.2 -1.45 43.88 .53 49.16Q12.16 39.18 13.85 27.62Q14.22 43.36 2.02 53.82Q-.77 50.28 -7.49 48.52Q-11.93 44.73 -11.91 25.6Z','8a484c8a')
  paint('M-25.56 47C-26.37 56.77 -16.18 64.24 -5.74 65Q-13.15 72.93 -.61 84.75Q-12.59 79.52 -11.58 69.75Q-28.58 63.63 -25.56 47Z','c08873a4')
  line('M-28 64Q-20 69 -17 75M19 69Q25 70 29 67',edge)
  g.both(()=>{
   wave(g,-18.27,23,2,9,38,'9b5e58','713f40')
   curl(g,-21.75,59.24,-29,.81)
   curl(g,-21.81,73.26,13,1.03)
   curl(g,-16.41,82.51,25,.76)
   curl(g,-6.12,78.41,16,.67)
  })
  wave(g,2.23,20,-2,9,38,'af6c63','93524b')
  at(-21,37,()=>pin(g),-8,-1,1)
 }
}
function pin(g){
 g.path('M-4 -11L3 -6L2 -3L9 0L9 6L4 9L3 3L-4 1L-3 -4Z','ffe09b/dd8745',plum,1.23)
 g.paint('M-2.38 -8.53L1.72 -5.43L-1.71 -6.71L-1.15 -.5Z','fff4c8')
}
function fringe(g,s){
 const {at,path,paint,line,dot}=g
 if(!s.back&&s.side){
  path('M-23 38Q-30 41 -32 35Q-27 35 -25 25Q-23 13 -4 12Q11 9 22 22Q36 40 25 63Q18 71 7 65Q13 64 11 52Q6 64 -6 61Q0 58 -4 49Q-6 40 -6 34Q-13 39 -23 38Z',hair,edge,1.59)
  paint('M-23 31Q-12 31 -7 21Q-4 34 -1 39Q7 50 7 37Q13 52 4 58Q-4 63 -1 58Q-7 40 -5 34Q-19 41 -27 35Z',low)
  line('M-5 21Q-4 28 -6 34M10 31Q17 45 11 52',edge)
  wave(g,17.7,23,-3,8,43,low,'643b43')
  paint('M-25 30Q-17.7 11.8 -6.04 13.68C-18.73 18.48 -17.23 24.23 -25 30Z','f2ae9875')
  at(11,36,()=>pin(g),-13)
 }else if(!s.back){
  path('M-28 42Q-33 46 -36 42Q-30 40 -29 32C-28 15 -11 10 3 11Q28 10 29 39Q31 51 24 57Q27 67 14 67Q17 61 15 57Q23 54 21 45Q17 38 19 31Q11 37 -3 36L1 32Q-8 38 -21 36Q-16 44 -23 48Q-20 49 -23 56Q-23 63 -17 64Q-31 69 -29 52Z',hair,edge,1.54)
  paint('M-25 33Q-4 33 3 23Q8 26 4 30Q12 31 20 23Q24 32 23 41Q19 39 20 30Q15 35 -1 35L5 31Q-5 36 -20 35Q-23 41 -24 43Z',low)
  line('M-13 20Q-12 28 -24 35M6 19Q10 27 1 32M18 27L19 31M-28 48Q-24 47 -23 45',edge,1.02)
  paint('M-23.55 25.34C-16.43 13.19 -2.67 10.79 3.45 13.04Q-10.53 14.97 -15.03 22L-16.22 20Q-20 23.08 -23.55 25.34ZM10 23Q9.25 32.05 2.84 33.62Q12.73 34.12 16.04 24Q12.6 26.84 10 23Z','f6ab8f77')
  wave(g,-24.44,34,8,6.4,29.45,'9d635c','754146')
  paint('M-3.14 35.29Q-9.31 37.26 -16.43 34.39C-8.93 35.44 -1.24 31.45 1.89 26.36Q.59 30.58 -3.14 35.29Z','753e4270')
  at(24,36,()=>pin(g),4)
 }
 path('M-8 14Q-13 12 -11 5Q-10 11 0 12',hair,edge,1.42)
 g.glint(s.side?-16:-13,22,-21,1.11,shine)
 if(!s.side)g.glint(10,21,8,.73,'fff0c578')
}
function staff(g){
 const {path,paint,line}=g
 path('M-1.48 -8L-2.07 31.32L.11 36L1.97 31.32L2 -8Z',low,plum,1.28)
 line('M-.43 -4L-.85 29.72','d18a6d',.99)
 path('M-3.32 -9L3.09 -9L2.37 -4.5L-2.52 -4.43Z',gold,edge,1.04)
 path('M-2.15 28L2.41 28L2.03 32L0 35L-2.11 31.87Z',gold,edge,1.08)
 g.at(0,-11,()=>{
 path('M0 -14Q-4 -7 -9 -6L-5 5L1 8L8 1L6 -2L0 2L-4 -3Z',gold)
 path('M2 -11L6 -5L2 -1L-1 -5Z','ffdd88/e76359',plum,1.1)
 paint('M1.82 -9L2.45 -5.47L-.05 -5ZM-2.84 -7.31L-6.55 -5.87L-4.29 1.42L-4.6 -4.93Z','fff0c5')
 })
}
module.exports=function gabia(g,s){
 const {at,path,line,dot}=g
 const {back,side,gesture}=s
 boots(g,s,'916056','6a413a',honey)
 at(0,s.lift,()=>{
  if(!back)backHair(g,s)
  dress(g,s,coat,gold,low,'long')
  if(!back){
   path('M-13 59L8 84L11 76L-5 56Z',hair)
   at(side?-7:0,0,()=>{
    path('M-15.31 96.36L-5.26 79.61L9.04 95.73L4.8 96.64L-4.56 85.51L-11.23 96.73Z','f6ca75/d58551','9d5947',.74)
    path('M-8.28 97L-4.2 90.12L2 97.42Z',gold,'ad684b',.9)
   },0,side?.69:1,1)
   line('M-10.55 59.39L7.89 80.36','f1bb7c',1.24)
   pendant(g,side?-10:-2,62,3.6)
   if(!side)arm(g,-13,65,gesture?-5:-17,gesture?72:81,coat,gold)
   face(g,s)
   fringe(g,s)
  }
  const x=side?-27:back?-30:30,y=gesture?69:77
  at(x,y,()=>staff(g),side?-13:back?-16:16,1.02)
  arm(g,side?-3:back?-13:13,64,x,y,coat,gold)
  grip(g,x,y,side?-13:back?-16:16,'fff1dd',.94)
  if(back){backHair(g,s);fringe(g,s)}
 })
}
