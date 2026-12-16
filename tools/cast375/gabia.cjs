'use strict'
const {ink,gold,paper,peach}=require('./ink.cjs')
const {steps,sleeve,mitten}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const clay='b88480',light='f2baa6',warm='925b5c',dark='633845',edge='583139'
const robe='623c49',sand='f6ddbe',iron='776272',bronze='c47748'
function pin(g){
 const {p,flat,line}=g
 p(iron,'M0 -9L4 -5L4 -2L9 7L9 11L2 1L-2 0L-4 -6Z',edge,1.4)
 flat('ca9e8a','M0 -7L3 -4L2 -1L0 -2Z')
 line('M3 -1L7 6','aa8686',1.12)
}
function hair(g,s){
 const {at,p,line,flat,train}=g
 const {side,back}=s
 at(side?9:1,-1,()=>{
  p(clay,'M-36 2Q-38 -30 -9 -36Q30 -40 35 -12Q46 11 32 15Q34 30 41 25Q37 36 22 32Q11 46 -4 36Q-17 43 -26 32Q-33 41 -38 45Q-47 27 -37 15L-44 17Q-37 11 -36 2Z',edge,1.68)
  flat(warm,'M-35 3L-29 3Q-22 -3 -22 -11Q0 3 34 -14Q37 1 27 14Q23 30 36 30Q29 33 23 30L17 23Q9 42 -5 33Q-22 44 -23 19L-38 42Q-41 28 -33 14L-39 15Z')
  flat(dark,'M-26 11Q-19 14 -13 6L15 12L16 23L22 18L17 31L-10 33L-17 22L-21 31Z')
  if(back||side){
   p(clay,'M-5 -31Q-19 -26 -19 -9Q-22 6 -28 17Q-22 16 -17 11Q-17 22 -24 27Q-3 26 -3 15L-6 30Q7 28 13 18Q21 26 29 25Q15 18 27 1L32 -12',edge,1.2)
   flat(warm,'M-18 0Q-18 6 -24 14Q-16 11 -11 5L-9 15Q-11 22 -19 25Q-4 21 -1 12L-4 29Q2 24 6 9L14 16Q23 27 27 25Q17 14 25 1Z')
   line('M12 -20Q8 -12 12 -6M-4 2Q-5 11 -9 14',edge,1.04)
   train(11,-26,light,null,1.07,-4)
  }
 })
}
function fringe(g,s){
 const {p,flat,at,train,oval,line}=g
 if(s.side){
  p(clay,'M-43 -9Q-38 -7 -32 -19Q-24 -33 -10 -34Q-15 -37 -14 -42Q-8 -34 2 -35Q24 -32 25 -6Q18 26 3 26Q-6 32 -13 28Q0 25 0 12Q5 2 -2 -6Q-12 -6 -11 -20Q-16 -8 -27 -7L-24 -13Q-37 -4 -43 -9Z',edge)
  flat(warm,'M-34 -11Q-20 -16 -14 -22L-19 -12L-11 -19Q-9 -12 -.3 -10Q4 -12 8 -21Q17 -12 11 -9Q18 1 13 10Q14 23 -7 28Q3 22 1 9L1 -6L-6 -7L-11 -16L-20 -9L-25 -8L-21 -14Z')
  line('M-23 -9L-17 -10M6 20Q12 12 9 1',edge,1)
  train(-20,-27,paper,null,1.13)
 }else{
  p(clay,'M-44 -11Q-38 -9 -30 -21Q-23 -30 -12 -33Q-18 -38 -16 -43Q-10 -35 -2 -36C21 -37 32 -24 34 -11L34 4Q34 21 14 17Q24 14 23 -3Q18 -4 21 -18Q15 -4 2 -6Q7 -9 6 -16Q0 -6 -19 -7L-16 -11Q-24 -8 -31 -5Q-31 -3 -39 1L-34 -11Q-42 -8 -44 -11Z',edge,1.52)
  flat(warm,'M-38 -10Q-28 -14 -14 -23Q-13 -19 -16 -15Q-8 -21 13 -23L11 -19L19 -24L26 -24Q27 -14 22 -7L21 -21Q16 -10 6 -7Q10 -12 7 -18Q-5 -11 -17 -8L-13 -14L-32 -6L-30 -11Z')
  line('M-7 -33Q-18 -28 -16 -11M-11 -27Q-9 -30 -6 -30M-22 -10L-16 -12M7 -9L13 -11M12 -21Q10 -13 6 -9',edge,1.14)
  train(-24,-25,paper,null,1.37);oval(-12,-30,2.58,1.19,paper,null,1,-30)
  p(clay,'M29 0C33 21 18 29 5 26Q20 25 21 14Q27 10 24 1',edge,1.22)
  flat(warm,'M28 8Q29 19 12 26Q24 18 22 13Z')
 }
 at(s.side?11:31,-9,()=>pin(g),-5)
 at(s.side?6:26,-1,()=>pin(g),-7,.89)
}
function crook(g,s){
 const {p,at,line,flat,gem}=g
 at(s.side?-26:19,s.gesture?23:31,()=>{
  p('926752','M-1 -22H1.3L1.7 27H-1.5Z',edge,1.3)
  line('M0 9L0 22',gold,1)
  p(iron,'M-6 -8L-9 -18L-6 -24L-3 -19L-4 -15L1 -12L4 -18L-2 -26L1 -31L7 -24L5 -13L9 -8L2 -4L-2 -7Z',edge,1.41)
  flat(light,'M1 -29L5 -24L5 -21L2 -25L-.4 -26Z')
  gem(0,-11,3.45,gold,bronze)
 },s.side?-37:s.gesture?42:49)
}
function gabia(g,s){
 const {p,flat,at,line,gem}=g
 const {side,back,gesture,rise}=s
 if(!back)at(0,s.headY,()=>hair(g,s))
 steps(g,s,{boot:robe,trim:gold,sock:iron,shine:bronze})
 at(side?-5:0,rise,()=>{
  p(robe,'M-16 10L15 11L24 47L16 46L16 51L-7 46L-23 52Q-25 35 -16 10Z',ink)
  flat(warm,'M-20 44L-15 22L-11 33L-12 42ZM12 24L20 46L10 39Z')
  if(!back){
   p(sand,'M-10 16L9 14L7 29L14 45L-1 42L-16 47L-10 31Z',edge)
   line('M-11 42L-3 30L10 41M-13 40L-3 25L10 38M-4 29L-3 20',bronze,1.36)
   line('M-12 38L-3 23L8 35',gold,1.53)
   gem(-3,39,4,gold,bronze);gem(-2,19,5,gold,bronze)
   if(!gesture&&!side)sleeve(g,-10,21,-17,33,robe,warm,gold)
  }
 })
 if(back)at(0,s.headY,()=>{
  hair(g,s);at(-27,-12,()=>pin(g),8,-1,1)
 })
 else{
  at(0,s.headY,()=>{cheeks(g,s);fringe(g,s)},s.tilt)
  if(gesture&&!side)sleeve(g,-10,22,-17,14,robe,warm,gold)
  crook(g,s)
  sleeve(g,side?-4:11,23+rise,side?-26:19,gesture?23:31,robe,warm,gold)
 }
}
module.exports=gabia
