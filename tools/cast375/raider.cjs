'use strict'
const {ink,gold,peach,paper}=require('./ink.cjs')
const {toe,blush}=require('./critter.cjs')
const {mouth}=require('./faces.cjs')
const {mitten}=require('./clothes.cjs')
const locks='654666',velvet='44304f',shine='90618a',wear='855479',suede='613d5a',gum='e594af',rim='492438',cream='ffe8d2'
function wolf(g,s){
 const {side,back,prep,hit,stride,lunge}=s
 const {p,line,flat,at,oval,train}=g
 p(locks,'M-33 -.7L-36 -4Q-30 -7 -34 -15Q-27 -14 -25 -21Q-16 -30 .5 -26Q11 -31 21 -25Q28 -19 35 -22L32 -16L36 -16L33 -11Q39 -4 33 5Q34 10 28 11Q22 20 13 18L1 15L-13 17L-20 13L-31 12L-29 8Q-38 4 -33 -.7Z',rim,1.77)
 flat(velvet,'M-33 -4Q-18 -14 -8 -13Q10 -12 23 -14L30 -9Q24 -2 30 4L26 5Q32 7 28 9L18 15L-2 13L-16 14L-29 10L-26 7Z')
 if(!back){
  at(side?-7:-.8,0,()=>{
   p(peach,'M-23 -6Q-27 -1 -27 4Q-33 11 -20 14Q.2 17 17 14Q28 12 25 4L22 -12Z',rim,1.44)
   if(side)blush(g,-5,8,7.54,4.8,'ffa7a3')
   else{
    blush(g,-20,8,7.07,4.8,'ffa7a3');blush(g,18,8,7,4.9,'ffa7a3')
   }
   at(side?-19:-2,8,()=>mouth(g,hit?'oh':lunge?'roar':prep?'smirk':'cat'),0,.89)
   if(hit)line('M-16 -3L-9 2L-15 4M12 -2L7 2L12 4',rim,1.42)
  },0,side?.91:1,1)
  p(locks,side?
   'M-32 -12Q-33 3 -26 3Q-21 4 -19 1Q-9 6 -5 0Q-3 -1 -2 -7C-2 1 7 4 3 14Q19 11 16 -11Q16 -5 25 .2L31 -10':
   'M-32 -10Q-31 1 -25 2Q-28 -2 -24 -6Q-25 1 -15 2Q-9 2 -9 -.1Q-3 4 6 2Q11 2 10 -7Q18 2 23 -1Q27 9 20 14C29 13 33 -.7 26 -13',rim,1.41)
  flat(velvet,'M-29 -8Q-26 -12 -23 -8L-24 -4L-22 -7Q-15 -3 -10 -6L-7 -4Q2 -2 6 -6L11 -12L15 -6L19 -5L24 -8L22 -2L12 -5L9 -7L7 .6L-4 1L-10 -.8L-19 1L-26 -6L-28 -1Z')
  if(!side)line('M-12 -10Q-14 -5 -10 0M8 -12L10 -6',rim,1.28)
 }else{
  p(locks,'M-24 -8Q-19 -2 -22 5Q-18 12 -7 9Q-8 15 -2 15Q7 17 10 8Q17 12 27 4Q23 -3 25 -10',rim,1.3)
  flat(velvet,'M-19 -2Q-7 6 2 1Q14 6 22 -3L21 5L12 7L10 4Q3 15 -4 11L-8 5L-16 5Z')
 }
 at(side?-10:-3,-24,()=>p(locks,'M-2 0Q-5 -17 14 -9Q3 -10 3 1',rim,1.45),hit?31:-4)
 train(side?-23:-16,-16,shine,null,1.01,-31);oval(6,-17,1.4,1.97,shine)
}
function haft(g,s){
 const {at,p,line,flat,oval}=g
 const {side,prep,lunge,hit,back}=s
 const x=lunge?-11:prep?(side?-13:-9):side?-6:0,y=lunge?-21:prep?-18:-16+s.stride*.86
 const angle=prep?38:lunge?-12:hit?8:side?14:19
 const blade=()=>{
  p('b98b78','M-40 -2L23 -2Q26 .2 23 2L-39 2Z',rim,1.6)
  p('9d8398','M-36 1L-28 1Q-28 7 -23 10Q-36 19 -44 8Q-38 7 -36 1Z',rim,1.68)
  flat('f4e9db','M-42 8Q-33 13 -26 9L-24 10Q-33 17 -42 8Z')
  line('M-34 2L-31 1M-31 4L-29 2M-5 0H5M19 -1V1','ffcf92',1.35)
 }
 const rad=angle*Math.PI/180
 const hands=[-14,12].map(dx=>[x+dx*Math.cos(rad),y+dx*Math.sin(rad)])
 if(!back){
  for(let i=0;i<2;i++){
   const [tx,ty]=hands[i],ax=(i?1:-1)*9+(side?-3:0)
   const ay=-22+s.bob*.4
   line('M'+ax+' '+ay+'L'+tx+' '+ty,rim,8.51)
   line('M'+ax+' '+ay+'L'+tx+' '+ty,peach,5.64)
  }
 }
 at(x,y,blade,angle)
 if(!back)for(let i=0;i<2;i++)mitten(g,...hands[i],cream,i?1:-1)
}
function raider(g,s){
 const {at,p,flat,oval,line}=g
 const {side,back,bob,tilt,stride,nudge,prep}=s
 if(back)at(0,0,()=>haft(g,s),0,-1,1)
 toe(g,s,[velvet,wear,rim],11.7,9,1.1)
 at(side?-2:0,-21+bob*.5,()=>{
  p(wear,'M-11 -10H9Q10 4 19 10Q.5 17 -18 11Q-10 2 -11 -10Z',rim,1.67)
  flat(suede,'M-10 -5L7 -3L8 .6L-3 2L-6 10L-14 10Z')
  line('M-15 10Q-1 13 13 10M-9 -2L8 -2',gum,1.82)
  if(!back)oval(1,1.3,4.1,3.11,gold,rim,1.17)
 })
 at(nudge,-41+bob,()=>wolf(g,s),tilt*.9,side?.9:.93,.94)
 if(!back)haft(g,s)
}
module.exports=raider
