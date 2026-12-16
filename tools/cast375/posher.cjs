'use strict'
const {ink,paper,peach,gold}=require('./ink.cjs')
const {steps,mitten,sleeve,ribbon}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const hair='ffb9c8',low='df879e',shine='fff3df',edge='623040',hat='704054',dark='482538',silk='976070',trim='f2bf86'
function cauldron(g){
 const {p,flat,line,oval}=g
 p('b6b8e6','M-1.8 -6H1.8L1.9 -3L5 3Q4 6 0 6Q-5 6 -5 3L-1.8 -3Z',edge)
 flat('91579e','M-4 1Q0 0 4 1L4 4Q0 6 -4 4Z')
 line('M-1.4 -4L1.4 -4',trim,1.52);oval(-2,1,1.22,1.37,shine)
}
function hatBack(g,s){
 const {p,line,flat,at,oval}=g
 const {side,back}=s
 at(side?6:0,0,()=>{
  p(hat,'M-47 -14Q-52 -35 -27 -36L1 -36C17 -40 35 -40 42 -38L50 -17L34 -22Q39 -1 47 8Q33 18 5 12L-19 10Q-43 4 -47 -14Z',edge,1.74)
  flat(dark,'M-46 -17Q-48 -33 -24 -34Q-8 -32 14 -14Q27 -6 45 8Q44 15 0 11L-24 6Q-41 -2 -46 -17Z')
  line('M36 -33Q40 -30 42 -24L45 -23','c98a92',1.57)
 })
}
function cap(g,s){
 const {p,flat,line,at,oval,gem,train}=g
 const {side,back}=s
 at(side?3:0,0,()=>{
  p(hat,back?'M-44 5Q-38 -4 -35 -19Q-30 -36 -13 -38Q0 -41 25 -33Q32 -26 35 -10Q38 -4 48 5Q31 18 -2 13C-26 16 -39 9 -44 5Z':
   side?'M-48 -23Q-41 -46 -11 -38L24 -31Q29 -22 36 -11Q41 -1 51 3Q41 8 25 2Q14 -2 -4 -25Q-15 -39 -35 -35Q-45 -31 -48 -23Z':
   'M-43 -29Q-35 -41 -7 -37L22 -35Q31 -29 34 -14Q37 -5 49 4Q36 7 25 -4L6 -24Q-16 -48 -43 -29Z',edge,1.63)
  if(back){
   flat(silk,'M-41 5Q-17 9 -2 3Q17 11 40 4Q27 12 8 11L-17 13Q-36 10 -41 5Z')
   line('M-34 -12Q-11 -6 34 -12',dark,5)
   line('M-34 -11Q-4 -4 34 -11',trim,1.16)
  }else{
   flat(silk,'M-16 -36L5 -35Q16 -31 25 -28L28 -24L21 -27L9 -28L-4 -33Z')
   line('M10 -34L16 -34L16 -31L22 -31L22 -28L29 -26L29 -22L35 -21L33 -17',dark,2.17)
   train(29,-34,'bb7c88',null,.7,-7)
  }
  at(back?-15:27,back?-10:-24,()=>{
   oval(0,0,5.22,5.9,trim,edge,1.44,26);gem(0,0,3.5,'ed7084','aa344f')
  })
 })
}
function tresses(g,s){
 const {p,flat,line,at,train}=g
 const {side,back,wind}=s
 at(side?8:2,0,()=>{
  p(hair,'M-37 -6Q-31 -39 -6 -34Q27 -39 36 -9Q35 4 42 7Q50 15 34 19C42 33 35 39 42 45Q25 47 15 41Q8 52 -2 50Q-15 49 -20 39Q-28 48 -39 43C-29 34 -46 26 -36 8Z',edge,1.66)
  flat(low,'M-35 5L21 0Q38 15 40 13Q34 16 30 15Q32 26 35 31Q30 29 27 22Q29 42 36 44Q19 46 15 35Q4 49 -5 46L-18 35Q-25 46 -36 42C-24 37 -41 29 -30 10Z')
  if(back||side){
   p(hair,'M-24 -4Q-32 15 -25 21Q-19 26 -25 33Q-12 30 -17 22C-14 33 -6 31 -13 43Q1 41 5 32Q8 42 3 46Q23 43 23 30L25 5',edge,1.23)
   flat(low,'M-27 10Q-13 16 21 11L20 28Q14 32 6 19L4 25Q-11 33 -17 22L-18 29L-22 31Q-22 26 -27 10Z')
   line('M-1 13Q-3 20 1 23M18 23Q22 31 15 35',edge,.88)
  }
 })
}
function fringe(g,s){
 const {p,flat,line,oval,at,train}=g
 if(s.side){
  p(hair,'M-37 -5Q-36 -27 -22 -33Q3 -40 29 -16Q29 2 36 4Q26 9 19 5C14 18 24 25 12 33Q3 35 -1 29Q8 26 2 20Q-4 16 3 -4Q-8 -2 -14 -8Q-20 -5 -33 -7L-32 2Z',edge)
  flat(low,'M-33 -11Q-18 -7 -13 -15Q-7 -7 5 -10Q4 18 12 17Q8 7 10 -1L18 3Q12 10 17 19Q21 29 8 33L2 30Q10 27 4 21L2 12L4 -6Q-6 -3 -15 -10Q-17 -6 -33 -8Z')
  line('M-21 -22Q-24 -13 -14 -8M9 -11Q5 -2 9 7',edge,1.06)
  p('997485','M-19 -12Q-29 -19 -28 -28Q-35 -14 -27 -10Z',edge,1.38)
  train(-12,-23,shine,null,.79)
 }else{
  p(hair,'M-36 -6Q-32 -27 -16 -29Q-10 -39 -1 -31Q21 -35 31 -8C39 0 38 13 25 16Q21 21 24 25Q31 33 20 37Q23 27 17 25Q11 18 19 12Q29 7 23 -7Q10 -5 -1 -9L-10 -6L-26 -7Q-26 4 -35 8C-39 12 -46 6 -45 2Q-37 5 -36 -6Z',edge,1.52)
  flat(low,'M-42 6Q-29 4 -27 -18L-24 -11L-10 -11L-6 -22Q-6 -12 2 -11Q14 -12 22 -21L28 -13Q25 -7 20 -8L9 -8L-1 -10L-10 -7L-27 -8Q-31 10 -42 6ZM20 13Q32 11 31 -3Q36 6 29 12Q19 16 23 26L18 23Q13 20 20 13Z')
  line('M-16 -29C-15 -34 -8 -35 -8 -29Q-11 -26 -8 -24M-7 -18Q-8 -12 -2 -9M1 -16Q4 -9 14 -9M-22 -10L-16 -12M26 1Q28 5 25 9',edge,1.17)
  p('91667b','M-16 -11Q-24 -17 -24 -27Q-31 -14 -23 -9Z',edge,1.51)
  flat('dba4aa','M-25 -21L-24 -13L-21 -12Z')
  train(-13,-20,shine,null,.76,2)
 }
}
function posher(g,s){
 const {p,flat,at,line,oval,gem}=g
 const {back,side,walk,gesture,rise,wind}=s
 steps(g,s,{boot:dark,shine:silk,trim,sock:'ebced2'})
 if(!back)at(s.headX,s.headY,()=>{hatBack(g,s);tresses(g,s)},s.tilt)
 at(side?-4:0,rise,()=>{
  p(hat,'M-15 13L13 13L10 31L16 45L5 41L0 48L-18 46L-10 28Z')
  flat(dark,'M-13 18L4 32L-12 44L-16 45L-9 28ZM10 35L15 44L4 39Z')
  line('M-11 34L10 29',trim,2)
  at(12,38,()=>cauldron(g),9);gem(-2,20,4,gold,'e56e65')
  if(!walk&&!back){
   sleeve(g,10,21,-8,30,hat,dark,trim)
  }
 })
 if(back)at(s.headX,s.headY,()=>{hatBack(g,s);tresses(g,s);cap(g,s)},0,-1,1)
 else{
  at(s.headX,s.headY,()=>{cheeks(g,s);fringe(g,s);cap(g,s)},s.tilt)
  if(walk){
   if(side){
    sleeve(g,-10,20+rise,-27,21+rise,hat,dark,trim)
    sleeve(g,3,24+rise,-22,24+rise,hat,dark,trim)
   }else for(const sign of [-1,1])sleeve(g,sign*9,24+rise,sign*16,22+rise,hat,dark,trim)
  }else if(gesture)sleeve(g,side?-5:-11,22,side?-24:-18,12,hat,dark,trim)
  else sleeve(g,side?-3:-10,28,side?-19:-7,17,hat,dark,trim)
 }
}
module.exports=posher
