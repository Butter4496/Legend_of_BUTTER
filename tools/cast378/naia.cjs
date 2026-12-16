'use strict'
const {plum,snow,skin,honey}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,arm,dress}=require('./outfit.cjs')
const {wave,plait:braid}=require('./locks.cjs')
const hair='eff9ff/bedff5',low='a0b9db',dressBlue='fffafa/9ed7f3',trim='80a8cd',ink='664452'
function plait(g){
 g.at(0,0,()=>braid(g,3,hair,low,ink,honey),0,1.12,1.08)
 g.bead(0,27,3.9,honey)
}
function blossom(g){
 const {path,bead,at}=g
 path('M4 0Q4 -15 16 -11Q15 -2 4 0ZM4 2Q13 -5 17 3Q12 8 4 2Z','b0bf77',plum,1.25)
 path('M-3 -4Q-2 -11 3 -7L5 -3Q12 -4 9 2L5 4Q5 11 0 8L-4 6Q-11 9 -9 1Q-12 -5 -3 -4Z',honey,plum,1.44)
 g.paint('M5.46 -1.36L12.77 -8.09Q9.59 -2.1 5.46 -1.36ZM-8.4 -2.3Q-6.51 -5.01 -3.3 -2.61Q-6.32 -2.81 -8.4 -2.3ZM-7.2 5.29L-2.68 .33L-4.45 5.85Z','fff1c9')
 bead(0,.8,3.34,'ffa66b')
}
function brim(g,s){
 const {path,at,line,paint}=g
 path('M-21 25Q-20 -2 5 3Q27 5 24 28Z','fff0cc/f6c29d')
 paint('M-16.7 13.3Q-11.5 1.69 .87 4.14Q-10.2 7.04 -12.36 13.42Z','fffbe0')
 line('M-20 17Q0 8 21 16','8bc9df',4)
 path('M-47 24C-36 14 -18 16 -5 15Q13 12 38 19Q50 18 50 24C46 44 1 46 -24 41Q-56 34 -47 24Z','ffdcb4')
 path('M-46 26C-36 21 -12 24 -3 21Q13 17 38 24L48 24C43 41 -1 43 -26 40Q-48 34 -46 26Z','b87173/eeb795',plum,1.24)
 paint('M-45.65 24.54Q-42.32 17.88 -24.24 17.47L-32.47 20.35ZM29.81 18.59Q38.44 20.48 45.16 19.88Q49.02 21.56 48.44 22.8Q39.31 22.38 29.81 18.59Z','fff5d2')
 paint('M-40.96 27.62Q-36.12 34.03 -19.94 32.29L24.07 29.75L42.77 26.87Q38.04 36.97 15.17 40.65L-27.4 39Q-36.06 36.27 -40.96 27.62Z','73323a39')
}
function fringe(g,s){
 const {path,paint,at,line,dot}=g
 if(s.back){
  path('M-30 39C-30 12 22 10 28 33Q35 51 18 58Q0 70 -18 59Q-32 54 -30 39Z',hair,ink,1.65)
  paint('M-27 37Q-22 59 0 53Q25 57 29 38Q28 61 0 62Q-25 59 -27 37Z',low)
  g.both(()=>{
   wave(g,-19.63,27,-15,7,30,'9cbdda','819cc4')
   paint('M-23.73 31.55C-26 45.93 -15.48 54.12 -4.02 56.35Q-21.16 55.78 -26.2 43.51Z','edfaffab')
  })
  paint('M1.08 33Q.42 49.28 -9.46 53Q-1.31 52.07 .2 48.14L5.29 52.55Q1.1 46.64 1.08 33Z','8faaccac')
 }else if(s.side){
  path('M-22 37Q-30 29 -18 19C-7 10 8 12 20 19Q38 44 24 54Q21 63 8 58Q-4 64 -8 53Q1 52 -8 38L-11 32Q-15 36 -22 37Z',hair,ink,1.64)
  paint('M-22 30Q-13 31 -10 24Q7 50 -6 54Q1 60 8 51Q21 64 28 43Q29 61 8 57Q-3 61 -6 54Q2 53 -10 30Q-13 37 -21 36Z',low)
  line('M-11 32L-10 23M10 35Q13 47 8 51',ink,1.08)
  wave(g,17.31,20,-3,10,38,'9ab4d0','808eb9')
  path('M-7 29L2 34L.4 37L-9 33Z',honey,ink,1.05)
 }else{
  path('M-27 28C-18 6 26 8 29 32Q36 46 27 54Q20 62 15 57Q23 53 21 46Q19 43 20 38L8 30Q3 35 -9 37Q-6 35 -6 32Q-11 36 -20 38Q-24 45 -21 52L-16 56Q-23 62 -29 53Q-34 42 -27 28Z',hair,ink,1.53)
  paint('M-26 35Q-17 35 -12 28L-13 33Q-6 31 0 24Q1 30 -2 33Q6 29 9 22Q14 34 22 34L23 42Q31 50 19 57Q26 59 29 50Q23 63 16 57Q24 54 20 40Q16 35 8 29Q2 34 -7 36L-4 31Q-11 35 -20 37Q-23 43 -26 35Z',low)
  line('M-5 32L0 26M8 30L10 24M-27 46Q-24 53 -21 52',ink,1)
  g.both(()=>paint('M-23.37 24.24Q-30.14 38.9 -21.74 50.77Q-28.09 45.26 -29.18 38.92Q-28.75 46.62 -23.45 54.38Q-33.5 49.1 -29.58 33.28Z','8ca8c895'))
  paint('M-14.29 29.58Q-11.02 21.99 -3.23 19.98Q-9.46 20.31 -14.29 29.58Z','ffffffcd')
  path('M16 23L19 25L14 32L11 30Z',honey,ink,1.14)
 }
 g.glint(-14,24,-16,1.25,'ffffffeb')
 if(!s.side)g.glint(4,21,7,.84,'ffffffea')
}
module.exports=function naia(g,s){
 const {side,back,gesture}=s
 const {at,both,path,paint,line}=g
 boots(g,s,snow,low,'a9d3ea')
 at(side?-2:0,s.lift,()=>{
  at(0,2.5,()=>brim(g,s),back?-5:4)
  if(!side)both(()=>at(-21,53,()=>plait(g),gesture?17:12))
  dress(g,s,dressBlue,snow,honey)
  path('M-13 72Q0 76 12 72Q23 77 22 88Q17 94 11 89Q7 97 0 91Q-9 98 -13 89Q-19 94 -22 87Q-21 79 -13 72Z',dressBlue)
  paint('M-20.67 85.24Q-19.14 91.32 -12.49 86.36Q-7.06 91.42 -.31 88.18Q7 90.38 10.93 86.17Q16.87 91.12 21.01 85.78Q17.34 92.48 11 88.12Q7.52 95.51 0 90.05Q-8.17 97.05 -12.33 88.19Q-19.69 93.91 -20.67 85.24Z','f5faffdb')
  paint('M-13 89L-9.49 79.51Q-9.31 86.85 -13 89ZM-.04 91L.4 80.22L1.91 89.97ZM10.6 88.76L9.14 80.42Q13.02 83.17 10.6 88.76Z',trim)
  path('M-12.63 71Q-.45 72.63 12.13 70.69L12.87 74.36Q.31 76.49 -12.54 74.21Z','d6f1f3/aed1e8',ink,1.16)
  if(back){fringe(g,s);return}
  if(!side)arm(g,13,64,gesture?27:19,gesture?70:79,snow,trim)
  face(g,s)
  fringe(g,s)
  at(side?-12:0,64,()=>blossom(g),23,.52)
  if(side)arm(g,0,65,-21,gesture?58:65,snow,trim)
  else{
   path('M-17 63Q-12 59 -9 64L-11 75Q-22 77 -17 63Z',snow)
   at(0,gesture?-2.7:0,()=>{
    path('M-12.27 76.72Q-16.54 75.47 -12 65.12Q-13.12 61.66 -10.14 59.91Q-6.44 56.97 -5.31 60.34Q-3.05 62.24 -6.32 65.93Q-5.33 77.01 -12.27 76.72Z',skin)
    line('M-11.15 62.52L-9.37 61.94M-11.54 66.28L-6.16 67.01','d48b79',1.1)
   })
  }
  if(side)at(12,53,()=>plait(g),gesture?-29:-21)
  at(side?6:18,18,()=>blossom(g),-13,.86)
 })
}
