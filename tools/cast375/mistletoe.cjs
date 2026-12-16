'use strict'
const {ink,paper,gold,peach}=require('./ink.cjs')
const {steps,mitten,sleeve}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const leaf='97b699',lime='b3cda2',shadow='688a76',sun='eef7cf',edge='53423e',bark='90635a'
const wrap='3c3139',linen='65545b',thread='d69d6c'
function bud(g){
 g.p('97af62','M0 0Q-7 -3 -6 -11Q5 -10 0 0Z',edge,1.3)
 g.flat('cad78b','M-5 -10Q1 -8 .3 -2Z')
 g.line('M0 0L-3 -6',edge,.94)
}
function curled(g){
 g.p('92ac68','M5 -3Q-2 -8 -5 -1Q-7 6 2 6Q-1 3 3 1Q6 0 5 -3Z',edge,1.36)
 g.line('M2 -1Q-2 -2 -2 3',edge,.93)
}
function plait(g,long){
 const {p,at,flat,line}=g
 p(leaf,'M-7 0Q-15 10 -4 19L6 15L7 -1Z',edge)
 for(let i=0;i<(long?4:3);i++)at(i%2?-1.8:1,1+i*7.6,()=>{
  p(leaf,'M-4 -6C-9 -1 -6 7 4 9C10 -2 6 -1 -4 -6Z',edge,1.3)
  flat(shadow,'M-5 -3Q-4 .3 3 1L4 4L4 8Q-5 5 -5 -3Z')
  line('M-2 -3L1 -1',lime,1.4)
 },i%2?0:4,i%2?-1:1,1)
 at(-1,long?32:24,()=>{
  p(shadow,'M-1 -3Q-7 5 -2 10Q1 7 4 7L2 0Z',edge,1.25)
  p(thread,'M-3 -3L3 -3L3 1L-3 1Z',edge,1.06)
 })
}
function branch(g){
 const {p,flat,line}=g
 p(bark,'M-3 2Q-6 -10 -4 -19L-11 -27L-8 -30L-4 -26L-5 -42L-2 -47L1 -36L8 -43L10 -39L1 -28L2 -17L8 -22L10 -19Q3 -11 4 1Z',edge,1.66)
 flat('64464a','M-4 -27L-3 -40L-1 -33L-1 -18L3 -12L3 -3L-2 -7Z')
 line('M-2 -40L-2 -34M-8 -27L-6 -25','c59778',1.13)
}
function background(g,s){
 const {p,flat,line,at,train}=g
 at(s.side?8:0,0,()=>{
  p(leaf,'M-36 4C-41 -13 -26 -38 0 -38Q38 -36 37 0Q48 16 35 29Q36 41 22 42L-16 43Q-39 44 -36 23Q-47 13 -36 4Z',edge,1.7)
  flat(shadow,'M-29 -11Q-24 7 -34 5Q-41 18 -30 22Q-36 30 -25 37Q7 46 32 36L33 25Q44 12 33 7L26 -9Z')
  if(s.side||s.back){
   p(leaf,'M-19 -21Q-15 -9 -20 11C-24 30 -13 35 -3 30Q8 42 17 28Q21 30 26 24L32 10Q28 -11 14 -22',edge,1.38)
   flat(shadow,'M-17 4Q-14 12 -6 9L-5 15L4 10L7 17Q13 19 15 12L19 15L27 6L31 12L26 23L17 27Q8 40 -3 29Q-20 33 -17 4Z')
   at(19,12,()=>curled(g));train(-12,-25,sun,null,.83)
   line('M-1 -32Q5 -25 4 -17M-7 4Q-8 17 -3 19',edge,1)
  }
 })
}
function foliage(g,s){
 const {at,p,flat,oval,line,train}=g
 if(s.side){
  p(leaf,'M-35 -3Q-41 -14 -22 -28Q-4 -46 19 -29Q35 -22 28 -3Q27 3 36 6Q34 13 17 9Q10 18 0 15L-7 7Q-2 4 -7 -3Q-19 -6 -23 -17Q-24 -7 -35 -3Z',edge,1.56)
  flat(shadow,'M-35 -6L-27 -17L-24 -18L-25 -10L-32 -5ZM-19 -17Q-11 -8 -5 -10L-5 -17Q1 -3 9 -4Q5 8 15 6L17 9L11 14L1 14Q-6 7 0 3L-5 -3Q-13 -4 -19 -17Z')
  p(lime,'M-20 -20Q-13 -31 -5 -30Q15 -30 6 -9Q-3 -13 -7 -24Q-11 -17 -16 -18',edge,1.15)
  line('M-19 -11L-15 -9M14 -24Q22 -14 19 -3',edge,1.14)
  at(12,-7,()=>curled(g),-22)
  train(-15,-28,sun,null,.87)
 }else{
  p(leaf,'M-29 17C-44 14 -36 2 -39 -6Q-37 -30 -12 -35Q18 -42 32 -24C42 -8 31 -2 43 1Q38 7 29 5Q30 15 18 16Q25 9 23 -4Q-1 -5 -4 -22Q-6 -14 -16 -12Q-15 -5 -24 -5Q-29 9 -19 13Q-20 19 -29 17Z',edge,1.65)
  flat(lime,'M-19 -15Q-17 -28 -8 -29Q1 -29 2 -22L8 -30Q20 -30 20 -16L24 -19L23 -6Q3 -5 -4 -23Q-6 -13 -19 -15Z')
  flat(shadow,'M-37 -4Q-30 -7 -29 -16Q-27 -12 -20 -17Q-24 -8 -23 -6L-26 -5Q-27 10 -22 13Q-34 13 -32 5Q-38 6 -37 -4ZM-3 -17Q4 -9 13 -10L9 -16Q18 -9 24 -10Q34 -11 32 -23Q36 -21 36 -7L33 -3L37 -1Q35 5 27 2L26 9L21 12L23 -5Q3 -5 -3 -17Z')
  line('M-27 -20Q-25 -24 -16 -26M-23 -5Q-25 -16 -18 -19M-9 -26L-6 -19M-1 -28Q2 -15 9 -10M12 -26Q23 -19 23 -3M30 -8Q28 -3 32 -2',edge,1.13)
  p(lime,'M-12 -10Q-7 -10 -6 -13Q-7 -7 -12 -10ZM4 -11Q7 -7 10 -9Q8 -11 4 -11Z',edge,1.11)
  train(-23,-24,sun,null,.93);oval(-8,-31,3,1.61,sun,null,1,-22)
  at(-31,-9,()=>curled(g),-17)
 }
}
function mistletoe(g,s){
 const {p,flat,line,at,both,gem,oval}=g
 const {rise,gesture,side,back}=s
 steps(g,s,{sock:linen,boot:wrap,shine:'936451',trim:thread})
 if(!back)at(0,s.headY,()=>background(g,s))
 const branchSide=back?1:-1
 at((side?24:34)*branchSide,3+s.headY,()=>branch(g),branchSide*12,-branchSide,1)
 if(!side)at(-34*branchSide,8+s.headY,()=>branch(g),-branchSide*27,branchSide*.8,.61)
 at(side?-5:0,rise,()=>{
  p(wrap,'M-16 12L14 14Q17 33 24 45Q10 52 0 41Q-10 52 -23 45Q-16 32 -16 12Z',edge,1.57)
  flat(linen,'M-14 22Q-16 36 -21 44L-16 44L-6 27L-9 43L-2 39L6 29L16 45L20 44L9 22Z')
  line('M-18 43Q-9 47 -2 40L0 25L2 40Q10 48 19 43',thread,1.36)
  if(!back){
   p(wrap,'M-17 11Q-6 14 4 16Q20 12 19 17Q18 23 6 25Q-9 34 -19 18Z',ink,1.43)
   line('M-14 17Q-8 19 -2 23Q6 18 14 19',linen,2.7)
   gem(-2,24,3.05,'abbd86','7b9461')
  }
 })
 if(back)at(0,s.headY,()=>background(g,s),0,-1,1)
 at(0,s.headY,()=>{
  if(side)at(10,12,()=>plait(g,true),-5)
  else both(i=>at(-26,11,()=>plait(g,i<0),i<0?1:-2))
  if(!back){cheeks(g,s);foliage(g,s)}
  at(side?-11:-4,-35,()=>bud(g),53,1.17)
  at(side?3:19,-31,()=>bud(g),122,1.25)
 },s.tilt)
 if(!back){
  const tx=side?-24:20,ty=34+rise
  sleeve(g,side?0:12,23+rise,tx,ty,wrap,linen,thread)
  if(gesture||!side)sleeve(g,side?-11:-12,21+rise,side?-25:gesture?-7:-3,gesture?16:27,wrap,linen,thread)
 }
}
module.exports=mistletoe
