'use strict'
const {paper,ink,gold}=require('./ink.cjs')
const {toe,blush}=require('./critter.cjs')
const {mouth}=require('./faces.cjs')
const fur='bd8567',umber='95604e',mask='69403c',rim='4f2b32',milk='fff0ce',bean='fa9983',gray='ad8d8b'
function pouch(g){
 const {p,line,flat,oval}=g
 p('e39e51','M-13 -11Q-24 -1 -16 12Q-4 22 11 12Q22 0 11 -11Q7 -15 7 -19L-9 -19Q-4 -16 -13 -11Z',rim,1.69)
 flat('b7623d','M-14 -10Q-16 11 6 11Q18 7 14 -7Q25 7 9 14Q-10 22 -17 8Q-21 -1 -14 -10Z')
 p('ffd887','M-8 -16L-13 -24Q-8 -25 -5 -24Q0 -28 5 -24L11 -25L8 -17Q-.4 -14 -8 -16Z',rim,1.55)
 line('M-8 -16L8 -16',mask,4.3);line('M-7 -16L8 -16',gold,1.46)
 line('M-3 -23L-.5 -18L4 -22M-6 -13L-9 -9M6 -13L9 -8','ae5d42',1.37)
 oval(7,-3,5.2,4.5,milk,umber,1.09);g.star(7,-3,3.67,'dc9650')
}
function tail(g,s){
 const {p,flat,line}=g
 p(fur,'M2 2Q19 0 26 -9Q34 -21 23 -25Q20 -31 30 -29Q46 -29 43 -16Q49 -16 47 -11Q45 8 28 9Q18 10 2 6Z',rim,1.78)
 flat(mask,'M33 -28Q45 -25 42 -16L45 -15Q42 -7 36 -8Q36 -18 26 -17L24 -23Q34 -20 33 -28ZM26 -7Q34 -5 35 7Q31 9 27 8Q28 1 20 -3ZM14 0Q20 2 18 8L11 6Z')
 flat('e6bda1','M25 -23Q24 -29 33 -28L31 -24Z')
}
function head(g,s){
 const {side,back,hit,lunge}=s
 const {at,p,flat,oval,both,line}=g
 for(const i of [-1,1])at((side?14:17)*i,-14,()=>{
  p(fur,'M-8 5C-17 -7 -5 -16 4 -10Q9 -7 7 2Z',rim,1.67)
  if(!back)oval(-2,-3,5.3,5.5,bean,mask,1.1)
 },hit?-22:-5,-i,1)
 p(fur,'M-25 -1C-23 -24 20 -26 25 -3Q27 2 32 .6Q30 6 26 6L30 8Q23 17 -2 17Q-25 16 -30 9L-28 7L-33 3Q-28 3 -25 -1Z',rim,1.73)
 if(back){
  flat(umber,'M-30 4Q-19 8 -16 2Q-4 14 10 4L17 5L23 3L29 3L25 6L28 8Q24 14 -3 16Q-25 13 -29 10L-25 8Z')
  return
 }
 p(milk,side?'M-26 -6Q-22 -13 -14 -9Q-4 -14 2 -8Q10 -2 7 6Q14 3 15 6L10 10Q6 16 -13 15Q-28 14 -30 8L-32 3L-26 1Z':
  'M-28 2Q-22 -13 -14 -10L-3 -4Q1 -2 5 -7Q19 -18 26 2L30 2L24 7L27 9C11 20 -14 18 -26 10L-24 7L-30 5Z',umber,1.08)
 if(side)at(-12,0,()=>flat(mask,'M-11 1Q-8 -11 3 -7C13 -4 13 7 4 8Q-7 8 -11 1Z'))
 else both(()=>flat(mask,'M-22 1Q-19 -10 -13 -7L-1 -.6Q-6 9 -16 8Q-22 8 -22 1Z'))
 const blink=()=>{
  if(hit)flat(milk,'M-6 -4L5 1L-5 5L-2 .2Z')
  else{
   p(paper,'M-6 -4L6 -.3Q3 5 -.5 4Q-5 4 -6 -4Z',rim,1.11)
   oval(.1,1,2.95,2.76,rim)
   flat(rim,'M-8 -6Q1 -4 7 .1L1 -.3L-6 -2Z')
   g.spot(-.56,.2,1.11)
  }
 }
 if(side)at(-14,-.3,blink,-4,-1,1)
 else both(()=>at(-12,-1,blink))
 const x=side?-26:-.8
 at(x,5,()=>{
  oval(0,0,2.8,1.83,rim)
  if(hit||lunge)g.at(0,5,()=>mouth(g,hit?'oh':'roar'),0,.83)
  else line('M-4 4Q-2 6 0 2.6Q2 6 4 3.6',rim,1.5)
 })
 if(side)g.at(-4,6,()=>blush(g,0,0))
 else both(()=>g.at(-19.5,7,()=>blush(g,0,0,4,2.5)))
 flat('e2ae84','M-11 -14Q-5 -18 0 -15L-4 -9L-5 -12L-10 -11Z')
}
function raccoon(g,s){
 const {p,line,at,oval,flat}=g
 const {side,back,bob,tilt,nudge,stride,prep,hit,lunge}=s
 const x=(side?-9:-2)+nudge,y=-37+bob+(lunge?3:0)
 toe(g,s,[mask,umber,rim],10,6.5,1.04)
 if(!back)at(side?18:16,-29+bob,()=>pouch(g),prep?-18:8+stride*3)
 at(side?0:-5,-16+bob*.3,()=>{
  oval(0,0,18,12,umber,rim,1.75);oval(side?-10:-2,1,10,9,milk)
  p('ba3f46','M-16 -11L10 -11L5 -2L-1 1L-6 -2L-15 -4Z',rim,1.36)
  line('M-12 -7L-2 -3L3 -4','ff8560',1.5)
 })
 if(!side&&!back)at(3,-12,()=>tail(g,s),s.prep?-25:s.lunge?4:stride*4,.88)
 else if(side)at(8,-14,()=>tail(g,s),s.prep?-18:s.lunge?5:stride*6,.93)
 at(x,y,()=>head(g,s),tilt)
 if(back){
  at(-5,-26+bob,()=>pouch(g),tilt+5,1.16)
  at(1,-11,()=>tail(g,s),tilt*.7,.87)
 }else for(const i of [-1,1]){
  if(side&&i===-1)continue
  if(side&&lunge)p(mask,'M-7 -20L-37 -21L-35 -13L-6 -11Z',rim,1.34)
  at(side?(lunge?-36:prep?4:-7+stride*9):i*(hit?20:lunge?21:prep?19:9)-3,(lunge?-16:prep?-21:-16)+stride*i*2,()=>{
   oval(0,0,lunge?9:6.54,lunge?7.63:6.33,mask,rim,1.72)
   oval(-1,-1,3.6,2.7,umber)
   if(lunge)line('M-4 0L-1 4M-1 -1L2 3',milk,1.37)
  })
 }
}
module.exports=raccoon
