'use strict'
const {ink,paper,gold,shade}=require('./ink.cjs')
const {steps,sleeve,mitten}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const ember='f26629',coal='993323',edge='852b25',golden='ffb627',flare='ffe955',warm='de4726',iron='983331'
function flame(g,s){
 const {p,flat,line,at,oval}=g
 const {side,headY,back,wind,act}=s
 const high=s.slash?-2:s.stoke?3:0
 at(side?4:0,4+headY,()=>{
  p(ember,'M-29 16C-44 13 -45 -1 -39 -11Q-40 -7 -35 -7C-43 -24 -25 -32 -21 -45Q-20 -42 -19 -37Q-9 -49 -9 -55L-3 -47C5 -54 16 -46 20 -59Q22 -45 33 -42Q29 -39 28 -34C41 -28 35 -17 42 -18Q43 -8 37 -5Q45 1 36 15Q31 17 33 11L23 20L-18 13Q-22 22 -34 22Z',edge,1.6)
  flat('ff9430','M-39 3Q-36 7 -36 0L-33 -11Q-35 -24 -25 -29Q-27 -25 -23 -21Q-19 -37 -6 -46Q-10 -41 -7 -38Q2 -44 10 -44L19 -54Q17 -42 31 -40L24 -35Q39 -20 29 -14L37 -17L34 -5L38 1L34 12L24 7L20 14L-16 11L-30 19L-24 11Q-39 15 -39 3Z')
  flat(flare,'M-34 2Q-27 1 -26 -14L-25 -28Q-23 -18 -18 -23Q-17 -35 -10 -37L-11 -29Q-3 -41 4 -40L10 -44Q16 -43 16 -49Q18 -37 21 -33Q29 -27 25 -14Q29 -16 34 -12C37 -1 28 6 26 6Q33 -10 20 -9L9 9L-21 4L-29 13Z')
  if(back){
   p(warm,'M-32 9C-33 -4 -11 -3 -13 -21Q-10 -14 -4 -11Q0 -30 12 -34Q8 -28 15 -21Q25 -17 19 -10Q29 -11 28 -19Q36 -6 27 9Q16 20 0 17Q-21 20 -32 9Z',edge,1.27)
   flat(golden,'M-26 8C-18 3 -10 4 -9 -12L-3 -7Q0 -23 9 -25L6 -16Q19 -13 15 -1Q22 -5 22 -8Q27 -3 23 6L9 14L-12 14Z')
   flat(flare,'M-12 11Q-3 7 3 -8Q4 -2 12 2L8 10L2 13Z')
  }
 },s.tilt+wind*1.5,1,1+high/60)
}
function ram(g){
 const {p,flat,line}=g
 p(warm,'M-15 -10Q-1 -8 3 -18Q6 -24 9 -25Q16 -26 21 -35Q25 -18 13 -16Q7 -13 6 1Q-1 8 -15 -10Z',edge,1.52)
 flat('fe7626','M-6 -3Q5 -9 7 -18Q13 -24 17 -23L20 -30Q21 -21 13 -17L5 -7L5 0Z')
 line('M-5 -7L4 -.5M-1 -10L6 -6M4 -14L8 -12M6 -18L10 -16M11 -23L15 -19',coal,1.22)
 line('M7 -20Q10 -23 14 -23Q20 -23 21 -29',golden,1.45)
}
function brow(g,s){
 const {p,at,flat,both,line}=g
 p(warm,s.side?'M-32 -2Q-34 -19 -24 -27Q-21 -22 -15 -25Q-15 -14 -5 -17L-6 -26Q8 -24 12 -30C29 -30 32 -14 29 -4L25 9L23 6Q19 14 9 17Q13 7 3 2L-9 -12L-26 -13Z':
 'M-33 -1C-35 -18 -24 -19 -27 -28Q-14 -30 -11 -18L-9 -25L-4 -19Q6 -21 7 -30Q16 -29 18 -24Q14 -33 27 -29Q26 -19 31 -14L34 4L30 8Q24 -13 18 -9L3 -11L-6 -10Q-17 -15 -23 -9L-31 -2Z',edge,1.53)
 flat(ember,s.side?'M-22 -25L-12 -18L-3 -14L-4 -23L11 -28L18 -22L9 -12L-5 -14L-22 -16Z':'M-24 -24L-14 -17L-10 -21L-5 -17L6 -20L10 -28L12 -18Q17 -23 23 -25L20 -16Q3 -12 -8 -15L-21 -13Z')
 if(s.side)at(9,-10,()=>ram(g),18,1.08)
 else both(()=>at(-24,-9,()=>ram(g),-15,-.91,.95))
 if(!s.side)line('M-23 -12L-11 -8M7 -9L17 -13',edge,2.6)
 else line('M-23 -12L-13 -8',edge,2.59)
}
function armor(g,s){
 const {p,line,at,flat,gem,both}=g
 p(iron,'M-13 16L12 16L10 33L19 43L10 48L0 41L-9 46L-19 43L-11 31Z',edge)
 if(s.back){
  p(warm,'M-15 18L16 17L13 35L19 42L6 46L0 42L-18 44Z',edge)
  line('M-14 38L2 36L13 41',golden,1.65);gem(0,30,5.39,golden,ember);return
 }
 p(golden,'M-14 14L1 19L16 12L10 28L0 37L-11 26Z',edge,1.3)
 flat('fff6a6','M-11 17L-3 20L2 29L10 21L12 24L1 34L-8 24Z')
 gem(0,24,7,'f1442e','be312a')
 line('M-10 33L-15 42L-5 37L1 40L7 36L14 41L11 34',golden,1.61)
 both(()=>at(-13,21,()=>{
  p(golden,'M-9 1L-11 -7L-6 -4L-7 -10L-1 -3L3 0L0 5Z',edge,1.26)
  flat(warm,'M-8 -.5L-5 -1L-5 -4L-.6 -.3L-3 2Z')
 }))
}
function blade(g,s){
 const {at,p,flat,line,gem}=g
 const {side,stoke,slash,recover,wind}=s
 const hx=stoke?-32:slash?-18:recover?-23:side?-27:-17
 const hy=stoke?14:slash?32:recover?35:30+s.rise+wind*2
 const angle=stoke?-28:slash?(side?-108:118):recover?-118:side?-48:70
 const grip=stoke?.94:slash?.89:recover?.79:side?.76:.96
 at(hx,hy,()=>{
  p(golden,'M-2 -10V11L0 14L2 11V-10Z',edge,1.59)
  p(golden,'M-3 -8L-5 -26L-3 -25Q-7 -35 0 -53Q8 -37 4 -28L7 -30L3 -9Z',edge,1.64)
  flat('ffffb8','M.1 -48L3 -38L2 -25L.3 -12L-2 -12L-3 -22L-1 -20Z')
  flat(ember,'M0 -11L.3 -27L2 -34L1 -19L4 -23L2 -12Z')
  p(warm,'M-11 -16Q-5 -12 .7 -14L10 -17L8 -10L0 -6L-8 -9Z',edge,1.51)
  line('M-9 -14L-5 -11L2 -10L8 -14',golden,1.4)
  gem(0,-10,4.4,'ffe543',warm)
 },angle,grip)
 sleeve(g,side?-3:-9,23+s.rise,hx,hy,warm,coal,golden,'ff9b39')
 if(stoke||slash)sleeve(g,10,24+s.rise,hx+6,hy+1,'b53329',iron,golden,'ffae32')
}
function ifrit(g,s){
 const {at,p,flat,line}=g
 const {back,side,rise,gesture,wind}=s
 if(s.stoke)s.tilt=6
 if(s.slash)s.tilt=-7
 if(s.recover){s.blink=true;s.act=false;s.headY+=2.25}
 if(back)at(0,0,()=>blade(g,s),0,-1,1)
 steps(g,s,{boot:iron,shine:ember,sock:coal,trim:golden,dark:edge})
 at(side?-3:0,rise,()=>armor(g,s))
 if(!back){
  if(!s.stoke&&!s.slash&&!gesture)sleeve(g,10,22+rise,side?10-wind*9:17+wind,33+rise,warm,coal,golden,'ffab3b')
  flame(g,s)
  at(s.headX,s.headY,()=>{
   cheeks(g,s);brow(g,s)
   line(side?'M-21 18L-17 19L-12 17L-6 18':'M-16 17L-10 20L-7 18L-4 20L0 18L4 20L14 16',golden,1.61)
  },s.tilt)
  if(s.carry)blade(g,s)
  else{
   sleeve(g,side?-4:-12,23,side?-19:-17,gesture?14:30,ember,coal,golden,'ffbb40')
   if(gesture&&!side)sleeve(g,10,23,26,19,ember,coal,golden,'ffbb40')
  }
 }else{
  flame(g,s)
  g.both(()=>at(-23,-8,()=>ram(g),-7,-.85,.74))
 }
}
module.exports=ifrit
