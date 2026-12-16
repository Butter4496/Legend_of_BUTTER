'use strict'
const {lip,skin:peach,pink:blush}=require('./brush.cjs')
// A dark iris and one pale crescent, with a small pin of light when open.
// The lashes, lids and cheek share Butter's eye line at y=42.
const looks={
 maison:['','','laugh'],sari:['','','cat'],veroo:['','','shy'],
 gabia:['874a51','d38b7b','droop'],naia:['4b728d','87dfdc','happy'],
 posher:['994259','ff8784','droop'],eshur:['a84051','ffcca2','happy'],
 shady:['575583','a1cfe5','dozy'],belita:['a83e49','fc8479','sharp'],
 neti:['3c6a7b','93dedc','dozy'],uros:['95324d','f56478','sharp'],
 ifrit:['af4c24','fff29b','sharp'],
 erpin:['86344d/c66666','ffd686/f8ab6f','happy'],mistletoe:['88363c/ae4439','ff9980/ef705e','droop']
}
function mouth(g,kind){
 const {path,line,paint}=g
 if(kind==='happy'||kind==='laugh'){
  path('M-3.7 -1.6Q-2.5 -.6 0 -1.3Q1.7 -1.7 3.4 -1.5C3.4 5.3 -2.9 5.6 -3.7 -1.6Z','c46b64',lip,1.1)
  paint('M-2 1.2Q0 -.3 2.3 .5C1.1 3.7 -1.2 3.5 -2 1.2Z','ffa298')
 }else if(kind==='pout')line('M-2.5 1.1Q-.1 -1.1 2.1 1',lip,1.24)
 else if(kind==='shy')line('M-1.8 .3Q0 1.5 2.3 -.1',lip,1.24)
 else if(kind==='o')path('M-2.3 .4C-2.3 -2.7 2 -2.9 2 .3C2 3.4 -2.4 3.3 -2.3 .4Z','f18b7f',lip,1.12)
 else line('M-3.1 -.1Q-1.6 2.5 -.1 .2Q1.5 2.4 3.1 -.3',lip,1.18)
}
function eye(g,upper,lower,kind,closed,side){
 const {paint,line,at}=g
 const drop=kind==='droop'||kind==='dozy',ink='613638'
 if(closed){
  const joy=kind==='happy'||kind==='laugh'
  line(joy?'M-4.7 .2Q-.7 -5.7 4.2 -.4':'M-4.9 -1Q-1 3.1 4.3 -.6',ink,1.8)
  return
 }
 at(0,0,()=>{
  paint('M-6 1Q-6 -6.5 1 -5Q6 -5 5.8 2Q3 6 -2 5Q-5 4 -6 1Z','fffdf7')
  paint('M-4.1 .7C-4.1 -6.6 4.1 -6.7 4.2 .4C4.4 7.1 -4.1 7.1 -4.1 .7Z',upper)
  paint('M-3.32 2.8Q-1 -1.6 3.35 2.5C3 6.4 -3.01 6.6 -3.32 2.8Z',lower)
  if(!drop)g.dot(-1.92,-.66,1.05,.82,'fff7eab7')
  if(drop){
   paint('M-7 -7H7V-1.3Q.2 .4 -7 -1.9Z',peach)
   paint('M-7 -3.5Q-1.9 -1.7 5 -2.6L5.6 -1.1Q1 .2 -4.1 -.9Q-6.4 -1 -7 -3.5Z',ink)
  }else if(kind==='sharp'){
   paint('M-7.2 -5.8Q-4.6 -5.1 -2.6 -5.4Q.6 -5.4 4.9 -1.8L4.9 -.1Q1.3 -2.8 -3.3 -2.8Q-4.2 -2.7 -5.7 1Q-6.7 -1 -7.2 -5.8Z',ink)
  }else if(kind==='happy'){
   paint('M-7.1 -3.8Q-5.8 -3 -4.7 -4.1Q-.2 -7.5 4.9 -3.1L5.5 -1.8Q.6 -4.6 -3.1 -2.6Q-5.3 -1.4 -5.4 1.1Q-7 -.9 -7.1 -3.8Z',ink)
  }else{
   paint('M-7.1 -.9Q-5.8 -1.7 -5.5 -3Q-2.6 -8.4 4.8 -4.3L5.4 -2.9Q.4 -5.5 -3.4 -2.7Q-5 -1 -5.5 1.8Q-6.5 .8 -7.1 -.9Z',ink)
  }
 },0,side?.88:1,1)
}
function face(g,s){
 const [upper,lower,kind]=looks[s.id]
 const skin=s.id==='belita'?'f8cebb':s.id==='ifrit'?'ec8448':peach
 const pink=s.id==='ifrit'?'fa6951':s.id==='belita'?'f99c91':blush
 const shadow=s.id==='ifrit'?'ca603b':s.id==='belita'?'e4a68b':'f7dacf'
 const second=s.id==='belita'?['ab6445','ffce6f']: [upper,lower]
 const {at,path,paint,dot,mirror}=g
 const side=s.side,closed=s.blink
 const lips=s.talk?'o':s.hurt?'pout':s.cast?'o':kind==='droop'||kind==='sharp'?'pout':kind
 if(side){
  path('M-18 22C-22 27 -20 33 -22 41C-22 44 -27 44 -25 50C-23 56 -17 57 -6 57C7 57 19 48 19 35L18 20Z',skin)
  paint('M-21.4 34Q-15 36 -8 33L-6 37L-1 53L4 40L3 29L-19 26Z',shadow)
  dot(-7,50,6.5,5,pink)
  if(upper)at(-15.3,42.6,()=>eye(g,upper,lower,kind,closed,true))
  at(-19.6,50.6,()=>mouth(g,lips),0,.8,1)
 }else{
  path('M-20 24C-24 37 -17 41 -21.2 45C-25 56 -14 57.4 .2 57.4C14 57.4 25.1 56.6 21.6 45C18.3 40.4 24.3 33 19 24Z',skin)
  paint('M-20 36Q-12 33 -5 36Q3 37 9 35Q19 35 20 42L21 25L-19 25Z',shadow)
  paint('M-20.8 45.7C-18.8 42.7 -9 43 -9.3 49Q-9 54 -12.2 55.9C-21.5 55.7 -22.9 49.9 -20.8 45.7Z',pink)
  mirror(()=>paint('M-21 45.7C-17.8 42.6 -8.4 43.3 -9.4 49.2Q-9.4 54 -12.2 55.9C-21.3 55.7 -22.7 50 -21 45.7Z',pink))
  if(upper)at(-9.4,42,()=>eye(g,upper,lower,kind,closed,false))
  if(upper)at(9.5,42,()=>eye(g,...second,kind,closed,false),0,-1,1)
  at(.2,49.7,()=>mouth(g,lips))
 }
}
module.exports={face,looks}
