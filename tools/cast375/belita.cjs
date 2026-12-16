'use strict'
const {ink,paper,gold}=require('./ink.cjs')
const {steps,sleeve,mitten}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const bone='fff8ee',shadow='e5c4bf',violet='bf98a7',charcoal='55404c',clay='dfb59f',edge='4e2937'
const red='8b3940',dark='4a2634',ruby='d54450',hem='bc5c50'
function horn(g){
 const {p,flat,line}=g
 p(charcoal,'M-11 4Q-9 -6 3 -8Q9 -9 9 -19Q15 -8 9 -2Q5 2 1 9Q-12 10 -11 4Z',edge,1.66)
 flat('816370','M-10 3C-4 -9 6 -3 10 -14Q11 -5 6 -4Q-4 -3 -7 3Z')
 line('M1 -7L5 -2M-6 -2L-1 0M-9 1L-2 5',edge,1.23)
}
function raven(g){
 const {p,flat,line}=g
 p(charcoal,'M0 0L13 -6L27 -25L25 -13L19 -9L31 -14L27 -5L18 -3L27 0L16 4L7 3L5 5Z',edge,1.56)
 flat('925460','M9 .5L24 -18L18 -8L14 -5L25 -9L22 -6Z')
 line('M20 -7L23 -8','d28871',1.13)
}
function lengths(g,s){
 const {p,at,both,line,flat,train}=g
 const {side,wind,back}=s
 at(side?5:0,0,()=>{
  p(bone,'M-37 -7Q-33 -37 -2 -37Q37 -39 38 -1Q33 6 43 15Q38 17 35 16C34 29 50 33 41 48Q37 44 33 46Q31 51 25 52L22 46L-19 48Q-28 54 -38 47L-38 50Q-46 37 -38 20Q-42 11 -37 -7Z',edge,1.63)
  flat(shadow,'M-33 -13L28 -13L34 2Q32 21 41 33Q45 39 40 45Q36 33 28 29L32 43L26 50L21 43L-21 46L-35 46Q-41 43 -36 27Z')
  flat(violet,'M-28 2L20 -4L30 29L25 42L16 35L-15 44L-29 35L-38 43Q-25 27 -28 2Z')
  if(back||side){
   p(bone,'M-25 -15Q-22 -7 -30 13L-23 10Q-22 20 -29 31C-35 40 -31 44 -25 46Q-27 39 -18 35Q-14 48 -1 48Q-4 44 3 36L10 45Q28 48 30 38C21 35 24 14 21 6L25 -12',edge,1.24)
   flat(shadow,'M-25 -3Q-20 6 -8 3Q-2 9 11 5L20 1L18 22L23 39Q5 38 3 30L-6 42L-12 28Q-25 33 -27 40Q-26 26 -21 16Z')
   line('M3 -19Q-3 -5 1 13M-12 4Q-17 25 -13 30M14 22Q14 34 21 39',edge,1.01)
  }
 },wind*-1.45)
}
function hair(g,s){
 const {p,line,flat,at,train,gem}=g
 const {side}=s
 if(side){
  p(bone,'M-40 -1Q-38 -28 -17 -33Q18 -48 31 -17L18 2L28 7L13 13L5 9Q12 27 -4 37Q-2 32 -6 29Q-8 24 -5 16Q.2 2 -7 -14Q-13 -7 -25 -8L-19 -15Q-34 -11 -40 -1Z',edge,1.47)
  flat(shadow,'M-38 -5Q-12 -22 -10 -28L7 -8L12 6L6 4Q13 25 -2 34L-3 24Q5 19 3 5L-6 -16Q-11 -9 -23 -9L-14 -18Z')
  p(clay,'M4 2Q10 2 24 -2L10 8L5 8',edge)
  at(6,-18,()=>horn(g),5,1.09)
  train(-26,-18,paper,null,.94)
  line('M-21 -9L-14 -12',edge,1.5)
 }else{
  p(bone,'M-38 4Q-36 -39 -1 -36C19 -37 37 -29 35 -7L28 3Q33 25 13 37Q19 32 13 27Q23 14 22 -8Q15 -5 11 -13Q-3 -5 -21 -6L-16 -11Q-28 -7 -38 4Z',edge,1.56)
  flat(shadow,'M-35 -.5Q-27 -14 -20 -14Q-5 -18 1 -23Q-3 -13 -15 -8Q0 -10 12 -17Q18 -11 21 -14Q22 -17 26 -18L27 -5Q26 7 26 13Q29 21 17 32Q20 31 16 28Q23 11 23 -11L14 -10L10 -15Q-2 -6 -20 -7L-12 -14Z')
  line('M-20 -10L-15 -12M5 -8L11 -11M6 -22Q4 -16 -3 -14M26 -5Q22 1 25 9',edge,1.25)
  p(bone,'M-29 12Q-28 20 -35 25Q-36 32 -41 32Q-44 22 -35 10',edge,1.23)
  at(20,-22,()=>horn(g),-6)
  train(-22,-24,paper,null,1.2)
 }
 at(side?-18:-5,-27,()=>{
  for(const i of [-1,0,1])gem(7*i,0,i===0?6.5:3.98,ruby,dark,edge)
 },side?-9:5)
}
function scepter(g,s){
 const {p,line,flat,at,gem}=g
 const {side,gesture,rise,wind}=s
 const hx=side?-30:-26,hy=(gesture?16:30)+rise
 at(hx,hy,()=>{
  p(red,'M-2 -3L-.5 -24L2 -17L2 23L-2 23Z')
  line('M.2 -10L.2 19',ruby,1.22)
  p(dark,'M-5 -33Q-15 -25 -5 -18L-9 -12L0 -17L9 -12L5 -19Q14 -24 6 -36Q7 -22 1 -22L-4 -22Z',edge,1.57)
  line('M-6 -31Q-10 -25 -5 -21M7 -31L6 -26',ruby,1.48)
  gem(0,-26,6,ruby,'8b3941')
  gem(0,22,3.5,ruby,dark)
 },gesture?-39:side?-39:-42+wind*2.7)
 sleeve(g,side?-3:-10,23+rise,hx,hy,red,dark,hem,clay)
}
function belita(g,s){
 const {p,flat,at,line,gem,both}=g
 const {side,back,rise,wind,gesture}=s
 if(!back)at(s.headX,s.headY,()=>lengths(g,s))
 const wings=()=>{
  if(side)at(27,19,()=>raven(g),gesture?-12:6)
  else both(()=>at(-25,20,()=>raven(g),gesture?8:0,-1,1))
 }
 steps(g,s,{boot:dark,sock:charcoal,shine:red,trim:hem})
 if(!back)wings()
 at(side?-5:0,rise,()=>{
  p(red,'M-15 13L15 9L10 31L20 42L10 45L9 48L-17 46L-11 30Z',edge)
  p(dark,'M-14 12L-1 19L15 9L10 24L7 27L19 33L29 50L15 45L6 38L-2 34L-9 43L-23 52L-18 36L-10 29Z',edge)
  line('M-7 22L0 30L7 18M-19 46L-9 36M4 36L15 42',hem,1.6)
  gem(0,22,4.9,ruby,dark);gem(-.5,36,3.5,hem,dark)
  if(!back&&!gesture)sleeve(g,10,19,side?10+wind*8:18,32+wind*2,red,dark,hem,clay)
 })
 if(back){
  at(s.headX,s.headY,()=>{
   lengths(g,s);at(-19,-22,()=>horn(g),-7,-.86,.94)
  })
  wings()
 }else{
  at(s.headX,s.headY,()=>{cheeks(g,s);hair(g,s)},s.tilt)
  if(gesture&&!side)sleeve(g,11,22,25,15,red,dark,hem,clay)
  scepter(g,s)
 }
}
module.exports=belita
