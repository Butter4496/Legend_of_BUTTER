'use strict'
const {ink,gold,paper,peach}=require('./ink.cjs')
const {steps,sleeve,mitten}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const blue='d7efff',low='a7c1eb',violet='8180ad',light='fffdf4',edge='65404b',hat='e3afa2',brim='be8e85'
function daisy(g){
 const {at,oval}=g
 for(let i=0;i<6;i++)at(0,0,()=>oval(0,-4,2.74,4.33,i%2?gold:'ffea70',edge,1.04),i*60)
 oval(0,0,3.16,3.16,'f29643',edge,1.19);oval(-.75,-1,1.49,1.3,light)
}
function bonnet(g,s){
 const {p,flat,line,at,train}=g
 at(s.side?1:0,0,()=>{
  p(hat,'M-42 -4Q-59 -14 -54 -33C-48 -55 -29 -54 -13 -42Q9 -48 22 -34Q35 -27 56 -30Q54 -12 31 -7Q10 -2 -22 -6Z',edge,1.63)
  flat(brim,'M-51 -37Q-39 -50 -25 -43Q-9 -31 21 -24L53 -26Q51 -12 31 -9L-39 -5Q-56 -12 -51 -37Z')
  line('M-26 -45Q-6 -36 4 -33L24 -30M-51 -25Q-51 -14 -42 -11M45 -22L38 -20',edge,1.18)
  if(s.back){
   p(hat,'M-47 -20Q-37 -43 -26 -40C-10 -48 17 -46 26 -35L53 -30Q51 -19 33 -12Q4 -4 -32 -11Z',edge,1.53)
   flat(brim,'M-46 -19Q-24 -27 -9 -24Q18 -19 24 -32Q37 -28 51 -28Q41 -18 23 -15Q17 -8 -31 -12Z')
   line('M-25 -29Q-17 -23 8 -25Q17 -25 21 -32',violet,4)
   train(-27,-36,'f8d6af',null,1.14,-13)
  }
 })
}
function plait(g,high){
 const {p,flat,line,at,oval}=g
 p(blue,'M-3 23L3 21Q10 32 -6 38L-3 32Q-8 30 -3 23Z',edge,1.39)
 flat(low,'M-5 29L3 26L2 31L-4 35L0 30Z')
 for(let i=0;i<4;i++)at(i%2?1:-1,2+i*6,()=>{
  p(blue,'M-5 -6Q-11 -2 -4 4Q-1 7 4 6Q10 -2 -5 -6Z',edge,1.19)
  flat(low,'M-7 -3Q-1 -1 5 .1L4 5Q-3 6 -7 -3Z')
  line('M-4 -3L0 -1',light,1.18)
 },0,i%2?1:-1,1)
 at(0,25,()=>daisy(g),0,.65)
}
function locks(g,s){
 const {side,back,gesture}=s
 const {at,p,flat,both,train,line}=g
 at(side?4:0,0,()=>{
  p(blue,'M-36 7C-49 -22 -28 -35 -5 -36Q38 -38 41 -10Q45 9 33 16Q17 29 5 21Q-8 25 -21 17Q-37 19 -36 7Z',edge,1.62)
  flat(low,'M-36 -21Q-19 -3 -14 -15Q13 -3 24 -18Q37 -13 39 0Q31 17 16 17L5 20L-4 15Q-20 19 -32 13Z')
  if(back){
   line('M-16 4Q-17 14 -23 16M-22 2L-22 7M8 7Q12 16 18 17M27 -6Q33 3 29 10',edge,1)
   train(-13,-21,light,null,1.21)
  }
  if(side)at(21,12,()=>plait(g),gesture?-54:-37)
  else both(i=>at(-28,13,()=>plait(g),gesture&&i===1?47:back?16:23))
 })
}
function fringe(g,s){
 const {side}=s
 const {p,flat,train,line,oval,at}=g
 if(side){
  p(blue,'M-34 .1Q-39 -13 -27 -26Q-2 -43 20 -25Q33 -9 23 9Q10 26 -6 16Q5 13 0 -4Q-7 -5 -13 -16Q-17 -9 -29 -9Q-33 -7 -34 .1Z',edge,1.54)
  flat(low,'M-33 -9Q-31 -20 -10 -25L-4 -19L9 -12Q19 -7 11 -1Q-1 -4 3 5Q3 16 -2 16Q15 19 23 3Q13 21 -6 16Q6 8 -7 -5L-13 -15Q-17 -10 -27 -10Z')
  train(-19,-25,light,null,1.24);oval(19,0,3,4,light)
  line('M-26 -14L-22 -11M6 -13L9 -18',edge,1.22)
 }else{
  p(blue,'M-33 5C-43 0 -42 -25 -22 -31Q-4 -40 21 -28C43 -18 44 14 23 17L17 14Q30 9 25 -3Q17 -4 13 -15Q10 -8 0 -7Q6 -12 5 -18Q-8 -6 -20 -7Q-24 -7 -24 -12Q-31 -7 -33 5Z',edge,1.56)
  flat(low,'M-36 -8Q-26 -21 -7 -19Q6 -28 20 -19L29 -7Q29 10 21 14Q30 16 37 4Q38 11 24 16L19 14Q27 8 26 -5Q19 -8 13 -17Q10 -10 4 -8L7 -22Q-9 -7 -20 -8L-21 -11L-21 -14Z')
  p(blue,'M-20 -13L-12 -9Q-20 -7 -20 -13ZM11 -10L17 -13Q17 -9 11 -10Z',edge,1.09)
  line('M-15 -8Q-6 -13 -4 -20M26 1Q31 5 28 7',edge,1)
  train(-26,-23,light,null,1.24);oval(7,-30,3,1.8,light)
 }
 at(side?6:22,-11,()=>g.p(gold,'M-2 0L1 -7L4 -5L1 1Z',edge,1.13))
}
function naia(g,s){
 const {at,p,flat,line,oval}=g
 const {side,back,gesture,rise}=s
 if(!back)at(0,s.headY,()=>{bonnet(g,s);locks(g,s)},s.tilt)
 steps(g,s,{boot:blue,sock:peach,trim:gold,shine:light})
 at(side?-6:0,rise,()=>{
  p('a6d5fa','M-9 14L9 13L8 28Q14 29 21 43C14 38 11 51 4 47Q0 43 -5 47Q-11 52 -14 44L-20 43Q-17 34 -8 29Z',edge)
  flat('7894ca','M-11 42Q-4 39 -4 31Q-1 43 4 46L-2 44L-8 47ZM11 43L8 33L15 41Z')
  line('M-17 40Q-13 41 -11 44M8 31L10 35',light,1.75)
  p(light,'M-11 17L11 17L7 27L-8 28Z',edge,1.12)
  line('M-9 30L9 26',gold,1.78)
  at(1,21,()=>daisy(g),0,.88)
  if(!back)sleeve(g,10,22,gesture?26:21,gesture?21:32,blue,low,paper)
 })
 if(back)at(0,s.headY,()=>{locks(g,s);bonnet(g,s)},0,-1,1)
 else at(0,s.headY,()=>{
  cheeks(g,s);fringe(g,s)
  sleeve(g,side?-8:-12,26,side?-22:-6,gesture?17:12,blue,low,paper)
 },s.tilt)
 at(side?4:back?-18:17,-35+s.headY,()=>{
  p('aed165','M0 0L2 -15Q7 -14 6 -6Q7 -9 15 -9Q13 -2 0 0Z',edge,1.16)
  at(0,0,()=>daisy(g),14,.89)
 },back?-25:13)
}
module.exports=naia
