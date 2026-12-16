'use strict'
const {ink,paper,peach}=require('./ink.cjs')
const {sleeve,mitten}=require('./clothes.cjs')
const {cheeks}=require('./faces.cjs')
const frost='fff4ed',pearl='f2e0e3',low='d3b6c6',pale='b18ba9',edge='744357',berry='ad3356',wine='741c43'
const glint='ffe1b4'
function diadem(g){
 const {p,flat,line,gem}=g
 p(pearl,'M-15 -15L-5 -8L0 -20L5 -8L15 -15L9 .4Q1 -3 -10 0Z',edge,1.43)
 flat(frost,'M-13 -12L-9 -10L-7 -4L-3 -6L0 -18L3 -5L10 -11L9 -3L-10 -3Z')
 line('M-8 -4Q0 -7 9 -4','cf847e',1.22)
 gem(0,-10,5.4,berry,wine)
}
function lock(g,s){
 const {p,flat,gem,at}=g
 for(let i=0;i<4;i++){
  at(i*5,i*.95,()=>{
   p(i%2?pearl:frost,'M-4 -5Q3 -5 7 2L3 5Q-4 3 -4 -5Z',edge,1.1)
   flat(low,'M-3 -1L4 .6L5 2L2 4Z')
  },i%2?88:-14)
 }
 p(frost,'M21 2Q34 4 27 17Q26 11 21 12L19 6Z',edge,1.38)
 flat(low,'M22 6Q29 7 27 15L24 11L19 10Z')
 gem(21,6,5,berry,wine)
}
function plaits(g,s){
 const {at,both}=g
 const tilt=[19,-6,-15,37,9,25][s.row]
 if(s.side){
  at(30,7,()=>lock(g,s),tilt,1,1)
  at(29,1,()=>lock(g,s),tilt-14,1.19,.98)
 }else both(i=>at(-30,5,()=>lock(g,s),i*tilt,-1,1))
}
function mane(g,s){
 const {p,flat,at,line,train}=g
 const {side,row,back}=s
 const wind=[2,-4,8,0,9,-7][row]
 at(side?6:0,0,()=>{
  p(pearl,'M-36 3C-41 -22 -21 -38 5 -35Q35 -34 38 -1L35 11Q35 29 47 31Q40 36 30 31Q39 43 34 48L23 42L11 46L-27 45Q-22 38 -26 32Q-36 37 -44 31Q-26 29 -36 3Z',edge,1.61)
  flat(low,'M-31 3L33 -6L28 17Q29 30 42 32L25 28L30 38L19 34Q-7 45 -21 37L-19 26L-36 32Q-26 26 -31 3Z')
  if(side||back){
   p(frost,'M-33 -3L-21 -17C-3 -35 14 -31 26 -18Q31 -12 37 -11L31 -8L34 3L38 10Q33 13 28 9C26 21 33 29 42 31Q25 34 17 21Q16 30 24 35Q10 35 5 29Q3 37 -13 35Q-6 32 -9 23Q-13 32 -26 30L-20 1Z',edge,1.18)
   flat(low,'M-30 -4Q-16 6 -9 3Q1 10 8 4Q18 10 23 4L27 7L35 9L27 4Q23 21 34 30Q23 27 18 17L17 12L14 22Q11 28 20 33Q7 30 5 22Q-2 33 -8 34L-5 16L-18 27L-16 13Z')
   line('M-5 -25Q1 -19 -2 -10M21 -6Q17 16 24 20M-6 5Q-7 15 -10 17',edge,.99)
   train(-16,-19,paper,null,1.22,-32)
  }
 },wind*.56)
}
function fringe(g,s){
 const {p,flat,at,line,train,oval}=g
 if(s.side){
  p(frost,'M-36 -2C-33 -38 .5 -48 26 -26Q30 -20 38 -17L32 -14Q32 -10 37 -6L28 -6Q29 1 34 7Q26 10 14 5Q14 19 2 22Q6 19 5 15Q1 22 -8 21Q1 9 -6 -6L-17 -6L-16 -13L-19 -6L-30 -6L-29 -13L-33 -2Z',edge,1.42)
  flat(low,'M-33 -9L-27 -22Q-23 -12 -19 -14L-17 -20L-10 -14L-8 -19Q6 -8 15 -16L23 -23L31 -18L24 -18L30 -9L22 -11L29 6L18 2L12 -4L13 8Q11 15 7 17L6 11L-4 18Q1 5 -5 -8L-15 -8L-15 -16L-19 -8L-29 -8L-28 -16Z')
  line('M-7 -17Q-1 -9 -1 -.5M5 -9L8 -3M-25 -10L-18 -8',edge,1.07)
  train(-17,-25,paper,null,1)
 }else{
  p(frost,'M-37 -10Q-31 -13 -30 -19L-35 -19Q-30 -21 -24 -28Q-8 -39 12 -33Q26 -32 35 -17L40 -12L31 -12L36 -2L31 -4Q38 11 19 21Q27 13 24 1L21 -6L7 -6L5 -15L4 -6L-10 -6L-12 -12L-15 -6L-26 -6Q-34 8 -22 19Q-37 17 -34 -2L-38 -5Z',edge,1.53)
  flat(low,'M-33 -10Q-21 -13 -19 -18L-16 -12L-12 -20Q-7 -11 0 -16L3 -21L7 -13Q13 -14 16 -19L23 -14L29 -17L23 -24L34 -15L29 -14L34 -5L28 -10Q34 5 24 16Q30 1 23 -8L8 -7L4 -16L3 -7L-9 -7L-12 -15L-16 -7L-27 -7L-33 -.7L-32 -6Z')
  line('M-22 -22Q-27 -16 -26 -5M-12 -19L-12 -12M5 -15L4 -20M17 -21L20 -7M25 -14L29 -6',edge,1.04)
  train(-20,-25,paper,null,1.18,-31);oval(15,-26,2.2,1.4,paper)
 }
}
function gown(g,s){
 const {p,flat,at,line,gem,both}=g
 const {side,back,row}=s
 const sway=[0,5,-6,0,9,-9][row]
 // Let the hem follow the turning petals, keeping the lowest point level.
 const lift=side?[0,1,-1.5,0,2,-2.35][row]:0
 at(0,21+lift,()=>{
  both(i=>at(-10,3,()=>{
   p(low,'M1 -5Q2 6 -11 10L-22 26L-16 22Q-13 16 -3 23L6 7Z',edge,1.31)
   p(pearl,'M1 -1Q-4 11 -13 15L-10 31Q-6 28 .6 23L6 8Z',edge,1.34)
   flat(pale,'M-12 16L-9 28L1 19L3 7L-3 9L-5 16L-8 22Z')
  },-sway*i*.62))
  p(frost,'M-9 -5L7 -7L10 4L23 17L6 15Q11 27 .1 37Q-10 30 -6 14L-21 18L-9 3Z',edge,1.45)
  flat(low,'M-19 16Q-3 11 1 0Q6 14 19 16L5 13Q9 24 .6 35Q-10 23 -6 13Z')
  flat(pearl,'M0 9Q4 19 1 32Q-4 21 0 9Z')
  line('M-11 8L0 4L12 8','b68c87',1.57)
  gem(0,8,back?4.84:5.93,berry,wine)
  if(!back)gem(-.5,-2,3.22,'ef9a8b',wine)
 },sway+(side?-18:0))
}
function uros(g,s){
 const {side,back,stun,row}=s
 const {at,p,flat,gem}=g
 const dx=[0,1,-2,0,-1,1][row]
 const h=[0,-1,-3,3,-1,.7][row]
 const [x,y]=s.hands[row][back?2:side?1:0]
 const handX=(x-80)/s.scale,handY=59+(y-134)/s.scale
 const arm=()=>{
  const elbow=side?-8:Math.sign(handX)*10
  sleeve(g,elbow,21+h,handX,handY,pearl,low,'ce948c',wine)
  gem(handX,handY-1,2.1,berry,wine)
 }
 if(back)arm()
 if(!back)at(dx,h,()=>{mane(g,s);plaits(g,s)})
 gown(g,s)
 if(!back){
  if(!side)sleeve(g,10,20+h,stun?11:24,stun?35:32+h,frost,low,'d49f85',wine)
  at(dx,h,()=>{cheeks(g,s);fringe(g,s)},s.tilt)
  arm()
 }else at(dx,h,()=>{mane(g,s);plaits(g,s)})
 at((side?-9:0)+dx,-32+h,()=>diadem(g),side?-8:s.tilt,side?.85:1,1)
}
module.exports=uros
