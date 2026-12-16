'use strict'
const {ink,paper,gold}=require('./ink.cjs')
const {face}=require('./critter.cjs')
const rim='674055',milk='fff2d4',sky='8be3ec',low='648ccc',tint='4770a6',bud='ffaca2',rose='de607b'
function flower(g,x,y,size=1){
 g.at(x,y,()=>{
  for(let i=0;i<5;i++)g.at(0,0,()=>g.oval(0,-4,3.46,4.62,bud,rim,1.31),i*72)
  g.oval(0,0,3.3,3.3,gold,rim,1.17)
 },0,size)
}
function bubble(g,s){
 const {p,flat,oval,line,train,at}=g
 p('aff0ee','M-18 -7Q-7 -12 -2 -20Q6 -16 18 -9C28 -4 23 17 0 18Q-28 17 -18 -7Z',rim,1.8)
 flat(low,'M-18 -3Q-9 -5 -4 -10Q7 -9 16 -7Q26 2 14 12Q2 19 -8 15Q-23 9 -18 -3Z')
 flat(sky,'M-17 0Q-4 -5 4 .3Q13 4 20 -3Q20 11 2 14Q-14 14 -17 0Z')
 train(-15,1,paper,null,.52,-52)
 oval(7,11,1.68,1.15,paper)
 if(!s.back)flower(g,s.side?-10:4,3,.8)
 else line('M-7 3Q0 7 11 2',paper,1.33)
}
function drop(g,s){
 const {p,flat,line,oval,at,train,spot}=g
 const {side,back,prep,lunge,hit,bob,stride,nudge,tilt}=s
 const x=nudge+(side?-5:0),y=-45+bob+(prep?5:0)
 at(-nudge*.3,prep?-14:-18,()=>bubble(g,s),stride*-5,prep?1.09:1,prep?.78:1)
 at(x,y,()=>{
  for(let i=0;i<8;i++)at(0,0,()=>{
   p(i%2?'ffbeb1':bud,'M-6 -10Q-17 -24 -8 -30Q-1 -36 6 -30C14 -26 8 -14 5 -10Z',rim,1.54)
   flat(rose,'M-8 -26Q-7 -21 .4 -20Q7 -23 7 -28Q11 -24 5 -15L1 -9L-6 -11L-10 -23Z')
   oval(-3.61,-27,2.74,1.57,'ffefd9',null,1,-29)
  },i*45+21+stride*8,side?.88:1,prep?.86:.97)
  if(back){
   oval(0,.3,15,13,rose,rim,1.44)
   flower(g,0,0,1.43);return
  }
  at(side?-9:0,0,()=>{
   p(milk,'M-18 -4Q-16 -18 0 -16Q14 -16 18 -4C28 9 13 15 .2 14Q-26 12 -18 -4Z',rim,1.65)
   flat('ffdbb1','M-17 -3L-13 -10L-6 -13L-2 -10Q2 -13 8 -9L15 -5L11 -12L0 -15L-13 -12Z')
   at(0,-.5,()=>face(g,s,{span:8.27,cheek:13.8,tint:'77374c',smile:'laugh'}),0,.95,.98)
  },-1,side?.86:1,1)
  for(const d of [-1,1]){
   if(side&&d<0)continue
   oval(d*(lunge?22:13),lunge?-6:14+stride*d,5.27,4.46,milk,rim,1.48,lunge?-25:8)
  }
 },tilt,prep?1.03:1,prep?.89:1)
 if(lunge||hit){
  for(const i of [-1,1]){
   oval(i*27,-19,2.16,3.36,sky,rim,1.3,i*34)
   spot(i*31,-24,1.9,paper)
  }
 }
}
module.exports=drop
