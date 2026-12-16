'use strict'
const {plum,snow,skin,honey}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,arm,dress}=require('./outfit.cjs')
const hair='eff9ff/bedff5',low='a0b9db',dressBlue='fffafa/9ed7f3',trim='80a8cd',ink='664452'
function plait(g){
 const {path,paint,at,bead}=g
 path('M-3 27L3 27L6 36Q2 39 -5 35Z',hair,ink)
 for(let j=2;j>=0;j--)at(j%2?-1:0,j*8,()=>{
  path('M-7 0Q2 -4 7 -1Q8 8 1 11Q-10 8 -7 0Z',hair,ink,1.26)
  paint('M-5 2Q-2 4 0 3L5 1Q5 6 1 8Z',low)
 },j%2?-16:13,1-j*.1)
 bead(0,27,3.85,honey)
}
function blossom(g){
 const {path,bead,at}=g
 path('M4 0Q4 -15 16 -11Q15 -2 4 0ZM4 2Q13 -5 17 3Q12 8 4 2Z','b0bf77',plum,1.25)
 path('M-3 -4Q-2 -11 3 -7L5 -3Q12 -4 9 2L5 4Q5 11 0 8L-4 6Q-11 9 -9 1Q-12 -5 -3 -4Z',honey,plum,1.44)
 bead(0,.8,3.34,'ffa66b')
}
function brim(g,s){
 const {path,at,line,paint}=g
 path('M-21 25Q-20 -2 5 3Q27 5 24 28Z','fff0cc/f6c29d')
 line('M-20 17Q0 8 21 16','8bc9df',4)
 path('M-47 24C-36 14 -18 16 -5 15Q13 12 38 19Q50 18 50 24C46 44 1 46 -24 41Q-56 34 -47 24Z','ffdcb4')
 path('M-46 26C-36 21 -12 24 -3 21Q13 17 38 24L48 24C43 41 -1 43 -26 40Q-48 34 -46 26Z','c88f85',plum,1.24)
}
function fringe(g,s){
 const {path,paint,at,line,dot}=g
 if(s.back){
  path('M-30 39C-30 12 22 10 28 33Q35 51 18 58Q0 70 -18 59Q-32 54 -30 39Z',hair,ink,1.65)
  paint('M-27 37Q-22 59 0 53Q25 57 29 38Q28 61 0 62Q-25 59 -27 37Z',low)
  line('M-20 35Q-18 54 -2 59Q20 52 19 33',trim)
 }else if(s.side){
  path('M-22 37Q-30 29 -18 19C-7 10 8 12 20 19Q38 44 24 54Q21 63 8 58Q-4 64 -8 53Q1 52 -8 38L-11 32Q-15 36 -22 37Z',hair,ink,1.64)
  paint('M-22 30Q-13 31 -10 24Q7 50 -6 54Q1 60 8 51Q21 64 28 43Q29 61 8 57Q-3 61 -6 54Q2 53 -10 30Q-13 37 -21 36Z',low)
  line('M-11 32L-10 23M10 35Q13 47 8 51',ink,1.08)
  path('M-7 29L2 34L.4 37L-9 33Z',honey,ink,1.05)
 }else{
  path('M-27 28C-18 6 26 8 29 32Q36 46 27 54Q20 62 15 57Q23 53 21 46Q19 43 20 38L8 30Q3 35 -9 37Q-6 35 -6 32Q-11 36 -20 38Q-24 45 -21 52L-16 56Q-23 62 -29 53Q-34 42 -27 28Z',hair,ink,1.53)
  paint('M-26 35Q-17 35 -12 28L-13 33Q-6 31 0 24Q1 30 -2 33Q6 29 9 22Q14 34 22 34L23 42Q31 50 19 57Q26 59 29 50Q23 63 16 57Q24 54 20 40Q16 35 8 29Q2 34 -7 36L-4 31Q-11 35 -20 37Q-23 43 -26 35Z',low)
  line('M-5 32L0 26M8 30L10 24M-27 46Q-24 53 -21 52',ink,1)
  path('M16 23L19 25L14 32L11 30Z',honey,ink,1.14)
 }
 dot(-15,25,2.85,1.59,snow)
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
  line('M-13 89L-10 83M0 91L.2 84M11 89L10 82',trim)
  if(back){fringe(g,s);return}
  if(!side)arm(g,13,64,gesture?27:19,gesture?70:79,snow,trim)
  face(g,s)
  fringe(g,s)
  at(side?-12:0,64,()=>blossom(g),23,.52)
  if(side)arm(g,0,65,-21,gesture?58:65,snow,trim)
  else{
   path('M-17 63Q-12 59 -9 64L-11 75Q-22 77 -17 63Z',snow)
   at(0,gesture?-3:0,()=>path('M-13 77Q-16 74 -12 64Q-14 59 -8 58Q-3 59 -6 66Q-5 78 -13 77Z',skin))
  }
  if(side)at(12,53,()=>plait(g),gesture?-29:-21)
  at(side?6:18,18,()=>blossom(g),-13,.86)
 })
}
