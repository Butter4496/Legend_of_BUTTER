'use strict'
const {ink,paper,peach}=require('./ink.cjs')
// Roof angle, eye opening, iris palettes, resting and active mouths.
// The three sisters' eyes are drawn under their fringe instead.
const iris={
 caramel:['98485b','e77977','ffde8f'],honey:['ce583a','ffb02c','fff1a5'],
 azure:['358ca9','58d8e0','beffee'],jade:['5aaaa9','83e0d5','f1ffff'],
 tea:['85404b','c07d70','ffdebb'],rose:['c95573','ff828f','ffe1a3'],
 wine:['783045','d3454a','ff9974'],ice:['714757','7f8fb0','b4eded'],
 berry:['932646','ee5464','ffbeb4'],lavender:['603757','ae4460','ffd1bd']
}
const traits={
 erpin:[14,1.03,'caramel','laugh','roar'],neti:[-9,.69,'azure','fang','grin'],
 shady:[-4,.78,'ice','tongue','tease'],gabia:[-6,.82,'tea','dot','talk'],
 naia:[11,1.14,'jade','tooth','oh'],posher:[0,1,'rose','cat','hmm'],
 eshur:[14,1.1,'caramel','laugh','grin'],mistletoe:[-3,.64,'wine','pout','sulk'],
 belita:[11,.93,['berry','honey'],'line','smirk'],ifrit:[15,.83,'honey','grin','roar'],
 uros:[8,.9,'lavender','line','oh'],maison:[0,0,null,'laugh','tease'],
 sari:[0,0,null,'cat','oh'],veroo:[0,0,null,'smirk','cat']
}
const mouths={
 cat:'M-4 -.8Q-3 2.6 0 -.5Q3 2.5 4 -1',
 line:'M-2 0Q0 -.6 2 -.4',smirk:'M-4 .2Q-.6 2.5 4 -1.5',
 pout:'M-3.5 1Q-.5 -1.5 3 1',sulk:'M-4 .6L-1.1 -.8L1.7 .7L4 -.4',
 hmm:'M-4 -.5Q-3 1 0 -.6Q2.4 1.3 3.3 .3'
}
function mouth(g,kind){
 const {p,spot,flat,line,oval}=g
 if(kind in mouths)return line(mouths[kind],'82373d',1.55)
 if(kind==='dot')return oval(-.5,0,1.5,1.12,'742f3d')
 if(kind==='oh'||kind==='talk'){
  oval(0,.2,kind==='oh'?3.2:2.2,kind==='oh'?3.9:1.7,'ec7774',ink,1.2)
  if(kind==='oh')oval(-.2,1.5,2,1.6,'ffb69b')
 }else if(kind==='fang'){
  p('ec6665','M-5 -1L3 -2L1.9 4Z',ink,1.18);flat(paper,'M-.5 -1L2.4 -1.4L1.7 1.5Z')
 }else if(kind==='tongue'||kind==='tease'){
  p('ec777c','M-3 -.8Q-2 5 1.5 3Q3.5 2.5 4 -1.6Z',ink,1.23)
  line('M-5 -.7Q.8 -.1 5 -2.2',ink,1.48);line('M0 -.2L.6 1','a1364f',.87)
 }else if(kind==='tooth'){
  p('ff9392','M-4 -.8Q-1.2 -2 .2 -.3Q3 -1.8 4 -.1L2 3Q0 1 -1 2Z',ink,1.27)
  flat(paper,'M-2 -.65L-.7 1.6L.3 -.5Z')
 }else if(kind==='grin'){
  p('fff4ce','M-6 -1Q-.5 .1 5 -2Q3.5 4 -1 3Q-4.6 2.5 -6 -1Z',ink,1.25)
  flat('f6ae8b','M-5 0L-3.4 .1L-3.6 1Z')
 }else{
  const loud=kind==='roar'
  p('cc4a58',loud?'M-5.5 -2Q0 -2.8 5.5 -3Q5 4.6 1.4 5Q-4 5.5 -5.5 -2Z':'M-5.4 -1.7Q-1 .1 4.5 -2.2Q5.2 4.6 .2 4.4Q-3.6 4.7 -5.4 -1.7Z',ink,1.35)
  flat('ff9590','M-3.4 1.5Q-.8 -1 3.7 1.4Q2.9 4 0 3.75Q-2 4.2 -3.4 1.5Z')
  flat(paper,'M1 -1L3.7 -1.5L2.8 1Z')
  if(!loud)line('M-7 -1.4L-3 -.8',ink,1.15)
 }
}
function eye(g,s,index,closed=false){
 // Left eye local space; the outside corner is on the left.
 const {p,flat,oval,spot,line,star,at}=g
 const {key,act,side,gesture,stun}=s
 const [angle,h,family]=traits[key]
 const [deep,mid,glow]=iris[Array.isArray(family)?family[index]:family]
 const lid=key==='ifrit'?'8f2c24':'502536'
 const smug=key==='neti'||key==='shady',bright=key==='erpin'||key==='eshur'
 const tilt=angle+(index?0:2)+(act?6:0)
 if(stun){
  flat(lid,'M-8 -5Q-3 -5 7 1Q-3 5 -9 5L-.5 .6Z')
  return
 }
 if(closed){
  flat(lid,(gesture||bright||key==='shady')?
   'M-10 3Q-2 -8 8 2Q-1 -2 -7 4L-9 3.5L-12 1Z':
   'M-11 -.7Q-5 1 7 -.6Q4 2.8 -5 2.4L-9 4L-8 1.7Z')
  return
 }
 const open=h*(act&&smug?1.25:act?.93:1)
 at(0,.2,()=>{
  p('fff9f3','M-9 -3.8Q-1 -5.8 8 -4Q8 6.5 3.2 6.1L-3.7 5.7Q-9 5 -9 -3.8Z',key==='ifrit'?'ac5030':'c6817e',.85)
  flat('e9c2c3','M-8.6 -3.5L7.4 -4L7 0L-8 .3Z')
  const direction=side?-1.8:index===1?.15:1.75
  at(direction,.1,()=>{
   p(deep,'M-5 -4.2L5.3 -4.3Q6.7 6.5 .9 5.8Q-5.3 6.2 -5 -4.2Z',lid,1.05)
   flat(mid,'M-4.6 0L5.2 -.4Q5 5.8 -.1 5.4Q-4.3 5.6 -4.6 0Z')
   flat(glow,'M-4.2 2.3Q-1 3.7 4.2 2L3.1 4Q-.3 6 -3.6 3.9Z')
   if(bright){
    star(.1,.6,key==='eshur'?4.3:3.65,'fff5a8','b44b4e',-4)
    spot(index?3.4:-3.2,-2,1.36,'ffffff')
   }else if(key==='ifrit'){
    flat('ffe554','M-4.7 -.7L4.7 -1.3Q4.8 5.3 .2 5Q-5 5.6 -4.7 -.7Z')
    spot(index?3:-3,-.1,1.4)
   }else if(key==='naia'){
    flat('b0ede0','M-4.2 -.6L4 -1Q5 5.6 .1 5Q-4.2 5.2 -4.2 -.6Z')
    oval(index?3.4:-3.4,-1.2,1.9,2.18,'ffffff')
   }else{
    if(!smug&&key!=='mistletoe')oval(.2,-1.3,1.65,3.8,deep)
    if(key==='uros')star(0,.2,2.95,'ffca99')
    else if(key!=='mistletoe')spot(index?3.3:-3,-1.4,1.25,'ffffff')
    if(!smug)spot(index?-2.8:2.8,3,.82,'fff5e2')
   }
  })
 },tilt*.49,1,open)
 // A tapered solid eyelash stays readable at 36 px.
 at(0,-3.4*open,()=>{
  flat(lid,key==='naia'?
   'M-12 -1Q-3 -6 4 -3Q9 -1 9 4Q5 -3 -7 1L-10 3L-10 1L-14 -.8Z':
   'M-14 -1.9Q-11 -.7 -8 -1.6Q0 -4.6 6 -1.7L10 .8Q4 -.6 -6.8 1L-8.6 5L-10 1.7Z')
  if(key!=='ifrit'){
   flat(lid,'M-9 2L-14 .8L-9 4ZM-6.8 -.2L-10 -4.5L-9 -.3Z')
   if(key==='shady'||key==='gabia')flat(lid,'M-5 1L-8 -5L-7 1Z')
  }
 },tilt,1,1)
}
function cheeks(g,s){
 const {p,flat,at,oval,line,spot}=g
 const {key,side,stun,gesture,blink,act}=s
 const demon=key==='ifrit',skin=demon?'db6341':key==='belita'?'dfb59f':key==='gabia'?'f9d7d2':peach
 const tone=demon?'b74533':key==='belita'?'c88379':'f8babb'
 p(skin,side?
  'M-31 -17Q-33 -11 -32 -4C-38 1 -41 10 -32 14C-24 18 -5 18 11 13Q31 9 28 -18Q8 -34 -31 -17Z':
  'M-28 -18Q-32 -12 -31 -4C-37 3 -40 12 -30 15Q-17 19 5 17.9Q30 17.8 35 10Q38 5 32 -4L28 -22Q0 -39 -28 -18Z',
  ink,1.63)
 flat(tone,side?'M-31 -14L1 -24L21 -12L11 12L-4 16L-1 -3L-16 -6L-28 -9L-31 -6Z':
  'M-29 -6L-28 -17L19 -23L31 -11L32 2L26 -5L22 -2L11 -6Q5 -3 0 -6L-9 -4L-19 -8Z')
 if(demon)line('M-2 .6L-1 4M1 .2L2 3.5M4 0L5 3','a13529',1.1)
 const blush=demon?'e84631':key==='belita'?'eb8d86':key==='gabia'?'f1a1a8':'ffaaa7'
 function cheek(x,y,l,r){
  at(x,y,()=>{
   oval(0,0,8.68,6.15,blush)
   if(!demon)line('M-3.5 -1.6L-4.8 1.4M.5 -2L-.9 1.5M4 -1.6L2.8 1.6','f47679',1.12)
   else line('M-3 -2L-5 1M1 -2L-.5 1M4 -1L3 1','f78443',1.05)
  },l,r,1)
 }
 if(side)cheek(-10.5,8.85,-5,1.08)
 else if(key==='mistletoe'){cheek(-22,8.2,-6,1.12);cheek(21.4,8.4,5,1.17)}
 else{cheek(-26.64,8.17,-7,.98);cheek(24.8,8,4,1.09)}
 if(traits[key][2]){
  if(side)at(-20,0,()=>eye(g,s,1,blink),-3,-.93,1)
  else{
   at(-16.9,0,()=>eye(g,s,0,blink||(gesture&&['neti','eshur','naia','erpin'].includes(key))),1,.93,1)
   at(13.1,-.1,()=>eye(g,s,1,blink||gesture&&key==='shady'),-1,-1,1)
  }
 }
 const kind=stun?'oh':traits[key][act||gesture?4:3]
 at(side?-29:-2,9.65,()=>mouth(g,kind),side?-4:1,side?.76:1,1)
}
module.exports={cheeks,mouth,eye}
