'use strict'
const {ink,peach,paper}=require('./ink.cjs')
const {steps,mitten,sleeve}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const {skull,wisp}=require('./spirit.cjs')
const moon='f6e6e2',low='cfb1b2',aqua='bce3e4',deep='806470',edge='603a49'
function scythe(g,s){
 const {at,p,flat,line,gem,oval}=g
 // A hooked crescent, always outside the face, swivels with the grip.
 const x=s.act?-36:s.side?-30:-25,y=s.act?21:30+s.rise
 at(x,y,()=>{
  p(deep,'M-2 -25L1 -25L3 19Q13 18 11 9Q20 19 6 24Q0 26 -2 26Z',edge)
  line('M-1 -24L0 20L3 21',moon,.98)
  p('706676','M3 15C6 24 14 11 18 17Q30 23 43 17C37 27 21 33 10 27Q-4 29 -6 16L0 20Z',edge,1.6)
  flat('bde5ed','M6 24Q12 23 15 19Q23 23 38 20Q24 29 12 25Q6 28 -1 24Z')
  line('M11 25Q26 29 37 22',paper,1.25)
  gem(0,20,4.2,aqua,'6aa9c3')
  p(deep,'M-5 -23L-3 -31L0 -27L5 -32L4 -24L-1 -21Z')
  gem(0,-22,3.16,aqua,'6592ba')
 },s.act?102:s.side?-21:-28,s.act?-.92:1,s.act?.92:1)
}
function under(g,s){
 const {p,at,flat,line,train,both}=g
 const {side,wind,back}=s
 at(side?6:1,0,()=>{
  p(moon,'M-35 -2Q-30 -33 -4 -35Q36 -43 40 0C41 24 31 32 46 41Q37 40 33 36Q34 48 42 46Q26 55 11 47L-20 42Q-38 52 -44 41Q-33 42 -35 23Z',edge,1.67)
  flat(low,'M-32 -5L38 -1Q34 26 40 37L33 33L35 44Q21 49 4 41L-25 42L-39 43Q-31 40 -32 25Z')
  flat(aqua,'M-40 42Q-32 43 -24 39Q-12 44 -9 39Q16 47 22 42Q17 41 18 33Q30 45 34 43L31 39L38 46Q29 50 20 47L-10 43Q-32 47 -40 42Z')
  if(side||back)at(27,0,()=>{
   p(moon,'M-10 -24Q7 -20 11 2C14 14 8 29 18 34Q8 36 5 28Q-2 30 -4 41Q-14 29 -8 8',edge,1.37)
   flat(low,'M-10 -19L3 1L9 4Q7 25 14 33L5 24L-2 30L-4 36L-8 24Z')
   for(let i=0;i<4;i++)at(-1-3*i,-2+5*i,()=>p(moon,'M-5 3Q-6 -2 1 -5Q5 -2 6 -3Q3 4 -5 3Z',edge,1.13),19)
  },wind*1.6)
  if(back){
   p(moon,'M-32 -10C-32 21 -39 29 -38 34Q-33 37 -25 33Q-28 44 -17 43Q-8 44 -4 37Q5 45 22 42Q16 39 15 29Q9 5 20 -14',edge,1.4)
   flat(low,'M-33 4Q-24 10 -15 4Q-4 13 13 4C10 20 11 31 18 40Q0 33 -2 25L-3 34Q-7 39 -20 41L-22 27L-35 34Z')
   train(-16,-25,paper,null,1.32)
   line('M-22 3Q-21 22 -25 33M-8 -1Q-7 13 -8 18',deep,1)
  }
 })
}
function fringe(g,s){
 const {p,flat,at,oval,line,train}=g
 if(s.side){
  p(moon,'M-40 -6Q-34 -8 -29 -19C-21 -37 10 -43 24 -25Q14 -13 9 -2Q-3 -5 -12 -15Q-16 -9 -23 -8Q-21 -10 -20 -14Q-32 -4 -40 -6Z',edge,1.5)
  flat(low,'M-37 -7Q-20 -16 -13 -20Q-4 -11 10 -18L7 -5L-1 -7L-12 -17L-21 -10L-17 -18Z')
  p(peach,'M.1 6L19 1Q14 11 7 11',edge)
  p(moon,'M3 -11Q11 10 4 20Q1 28 14 33Q-6 33 -6 17Q0 6 -4 -5',edge)
  flat(low,'M-2 -5L4 -6L3 16Q-1 27 11 32Q-7 31 -4 16Z')
  line('M-23 -8L-18 -10',edge,1.58)
  train(-19,-25,paper,null,.75);at(18,-18,()=>skull(g),4,1.07)
 }else{
  p(moon,'M-40 -4C-30 -8 -34 -22 -10 -32Q24 -45 35 -15Q33 -4 28 -2Q18 -2 10 -15Q4 -7 -10 -8Q-6 -11 -6 -15Q-12 -10 -22 -8Q-27 -2 -40 -4Z',edge,1.5)
  flat(low,'M-36 -5Q-26 -10 -20 -14L-23 -10Q-12 -13 -3 -20Q-4 -13 -8 -10Q6 -11 9 -19Q20 -11 31 -18Q34 -8 27 -4Q18 -6 11 -16Q2 -6 -8 -9L-7 -14L-21 -8Q-29 -3 -36 -5Z')
  p(moon,'M28 -6C36 11 17 19 34 31Q18 31 20 16Q28 8 24 1',edge)
  flat(low,'M29 -3Q32 7 25 17Q23 23 31 30Q21 28 21 19Z')
  p(moon,'M-29 13Q-29 27 -41 27Q-36 23 -35 12Q-33 14 -29 15',edge,1.23)
  line('M-22 -9L-17 -11M8 -10Q14 -11 18 -8M-29 -9Q-25 -14 -17 -16M7 -13Q13 -19 8 -23',edge,1.13)
  train(-17,-25,paper,null,1.2)
  oval(13,-24,2.35,4,paper)
  at(30,-19,()=>skull(g),12,1.11)
 }
}
function shady(g,s){
 const {side,back,rise,wind,act}=s
 const {p,flat,line,gem,at,oval}=g
 if(back)at(0,0,()=>scythe(g,s),0,-1,1)
 steps(g,s,{sock:'f6eee6',boot:deep,shine:'dabebf',trim:paper})
 if(!back)at(s.headX,s.headY,()=>under(g,s))
 at(side?-5:0,rise,()=>{
  p('90717c','M-11 14L11 14L11 29L16 44L8 47L-8 45L-15 41L-10 29Z')
  flat('695260','M-9 26L6 24L5 39L14 43L7 45L-9 40Z')
  p(paper,'M-11 18L10 16L12 22L-10 29L-12 25Z',edge,1.2)
  line('M-10 20L5 24M-10 35L11 39M-12 39L6 44',low,1.8)
  oval(-1,18,3.6,3.4,deep,ink,1);gem(-1,18,2.41)
  sleeve(g,10,21,side?2:act?21:17+wind,act?18:32,paper,'d9bbbb',deep)
 })
 if(back){
  at(s.headX,s.headY,()=>under(g,s));at(-23,-16,()=>skull(g),14,-.81,.87)
 }else{
  at(s.headX,s.headY,()=>{cheeks(g,s);fringe(g,s)},s.tilt)
  scythe(g,s)
  sleeve(g,side?-3:-10,22+rise,act?-36:side?-30:-25,act?21:30+rise,paper,'dac3c1',deep)
  if(act)sleeve(g,side?2:8,23,-15,25,paper,'d2b1b3',deep)
 }
 at(side?43:42,s.blink?24:act?-1:13+wind,()=>wisp(g,act),act?18:-7,act?.98:.86)
 if(act)at(14,-36,()=>wisp(g,true),-10,.78)
}
module.exports=shady
