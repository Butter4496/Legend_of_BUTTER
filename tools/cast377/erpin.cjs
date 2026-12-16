'use strict'
const {plum,snow,skin,honey,toast}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {ERPIN_GEM}=require('../../worldtree-cast-grips.js')
const {boots,arm,pendant}=require('./outfit.cjs')
const hair='ffebc0/f6ccae',low='e5ab96',gleam='fff0cf',edge='75433b',soft='bb7355',red='b95862'
function diadem(g,side){
 const {path,line,paint}=g
 if(side){
  path('M-19 6L-21 -1Q-12 -2 -7 -7L-1 -3L4 -3L3 3Q-9 2 -19 6Z',honey)
  path('M-13 .3L-11 -4L-8 0L-10 2Z','ace1e6',edge,1.05)
 }else{
  path('M-15 5L-18 -1Q-9 -2 -.8 -8Q6 -4 17 -2L15 5Q0 .1 -15 5Z',honey)
  line('M-12 1.2Q0 -2 12 1.2',toast,1)
  path('M0 -5L2.7 -1.5L0 1L-2.8 -1.5Z','a5dce5',edge,1.04)
 }
}
function wing(g,x,y,scale){
 const {path,at,paint,line}=g
 at(x,y,()=>{
  path('M0 1C-6 1 -11 -1 -14 -5C-17 -9 -13 -9 -10 -8C-16 -13 -19 -19 -15 -20Q-11 -20 -3 -12Q.3 -10 3 -6Z',snow)
  paint('M-14 -18Q-12 -11 -2 -11L1 -3Q-6 0 -13 -7Q-10 -6 -7 -6Q-14 -12 -14 -18Z','f3d0c5')
  line('M-10 -8L-6 -6',edge,1)
 },0,scale,1)
}
function wand(g,x,y,a){
 const {path,line,paint,at,dot}=g
 at(x,y,()=>{
  path('M-1.5 10L-1.25 65Q0 69 1.25 65L1.5 10Z',honey,plum,1.26)
  line('M-3 10H3',plum,2)
  dot(0,0,10.5,10.5,honey,edge,1.45)
  dot(0,.2,7.4,7.4,'85616b',plum,1)
  path('M0 -6L4 .2L0 6L-4 0Z','b3e4e8',plum,1)
  paint('M0 -4L3 .5L0 1.3Z',snow)
  path('M0 63L2.7 67L0 71L-2.7 67Z',honey,edge,1.1)
 },a)
}
function backHair(g,s){
 const {path,paint,line}=g
 if(s.side){
  path('M-16 25Q-5 .8 13 12Q30 18 30 39C34 57 28 65 41 78Q47 84 41 91Q42 96 36 98Q36 103 24 102L6 98L-11 80Z',hair,edge,1.64)
  paint('M21 26C20 43 27 51 22 66Q19 79 28 92Q22 96 26 101Q9 100 8 92L-11 77L-6 33Z',low)
  line('M30 56Q28 69 35 77Q42 85 41 91M35 98Q37 94 36 91',soft,1)
  return
 }
 path('M-29 35C-29 3 27 1 29 36C31 47 34 55 32 68C35 76 40 79 39 87Q39 91 35 92Q35 100 26 99Q22 103 15 101Q-5 99 -18 102Q-27 102 -28 98Q-36 98 -34 93Q-42 90 -37 80C-34 75 -31 67 -32 62Q-32 52 -29 35Z',hair,edge,1.66)
 if(s.back){
  paint('M-31 88Q-30 99 -20 91Q-17 100 -10 95Q-1 89 5 96Q13 100 19 92Q26 101 33 95Q30 101 26 99Q25 102 17 101L-22 100Q-30 100 -31 94Z',low)
  paint('M-26 28Q-25 49 -6 54Q-16 60 -18 65Q-18 60 -22 59Q-15 57 -17 52C-30 44 -26 35 -26 28ZM26 28Q24 49 6 54Q15 58 19 64Q17 53 20 51C25 44 28 40 26 28Z',low)
  line('M-18 68Q-18 78 -22 85Q-25 92 -22 96M21 76Q28 89 22 95',soft,.98)
  return
 }
 paint('M-28 35Q-34 60 -28 66Q-26 77 -33 87Q-35 94 -29 96Q-25 99 -18 100L25 99Q32 97 34 90Q35 80 29 78L33 86Q34 94 30 95Q34 83 26 72Q31 71 31 54L27 35Z',low)
}
function hairFront(g,s){
 const {paint,path,line,dot}=g
 if(s.side){
  path('M-20 41Q-28 34 -23 23C-16 7 3 5 14 13Q31 19 29 41Q29 57 20 59Q12 68 -1 65Q6 61 4 53C-3 57 -7 54 -9 51Q-5 51 -5 42L-5 37Q-17 36 -19 32Z',hair,edge,1.55)
  paint('M-21 26Q-17 34 -6 34L-9 28Q-2 31 1 44Q1 51 -5 52Q-3 55 4 52Q8 48 8 37Q12 55 2 64Q17 62 20 55Q25 39 13 30Q17 42 12 47Q14 29 -2 21Q-11 20 -21 26Z',low)
  line('M-14 21Q-13 28 -6 35Q-3 39 -5 47M-3 16Q7 26 7 41Q7 49 4 53',soft,1.04)
  path('M2 22L7 30L3 37L-1 30Z',honey,edge,1.25)
  dot(-12,22,2.5,1.85,gleam)
  return
 }
 path('M-27 45C-36 18 -18 7 -.3 9C24 6 33 23 29 39Q32 51 27 57Q23 63 13 63L9 58Q20 56 21 50Q24 45 20 40Q22 35 18 29Q13 38 1 35Q-5 34 -9 31Q-13 34 -19 37Q-24 40 -21 46Q-27 47 -27 45Z',hair,edge,1.53)
 paint('M-24 23Q-25 34 -24 41Q-22 36 -18 35Q-12 33 -9 29Q3 33 12 29Q19 26 17 21Q23 29 24 42Q30 36 25 22Q32 32 28 47Q31 59 14 62L10 59Q22 55 23 48Q26 41 18 27C16 34 7 38 -9 30Q-15 34 -19 36Q-23 37 -22 45Q-27 45 -28 35Z',low)
 path('M-24 26C-32 34 -31 51 -21 59L-14 61Q-9 61 -7 57Q-22 55 -21 45Q-16 44 -15 41Q-23 41 -16 27',hair,edge,1.4)
 paint('M-26 33Q-28 44 -20 51Q-18 55 -9 58Q-14 62 -23 56Q-29 52 -26 33Z',low)
 line('M-9 31Q-14 27 -12.4 18M-8 27C-3 35 7 34 7 29Q6 26 3 28M18 28Q20 25 18 22M-20 36Q-21 40 -19 41',soft,1.09)
 path('M22 25C29 34 27 48 19 51Q25 50 29 44L26 54Q22 62 13 61L10 57C20 57 24 47 20 42Q23 37 19 32',hair,edge,1.29)
 paint('M12 58Q26 57 24 43Q29 51 22 58L14 60Z',low)
 path('M19 23L23 30L20 36L16.5 30Z',honey,edge,1.14)
 dot(-9,20,2.2,1.68,gleam);dot(-4,20,1.3,1.3,gleam)
}
function braid(g){
 const {at,path,paint,line}=g
 line('M-28 32Q-24 48 -6 57M27 33Q24 48 5 57',soft,1)
 for(let i=0;i<4;i++)at(i%2?1:-1,55+i*8,()=>{
  path('M-5 -2Q-9 5 1 11Q9 5 6 -2Q2 -3 0 0Q-2 -3 -5 -2Z',hair,edge,1.15)
  paint('M-4 0L.5 3L5 -1Q5.5 3 0 8Z',low)
 },i%2?-8:5)
 path('M-3 89L4 89Q3 94 6 97Q-1 100 -6 97Q-3 94 -3 89Z',hair,edge,1.15)
 path('M-4 87L4 87L4 91L-4 91Z',honey,edge,1.15)
}
module.exports=function queen(g,s){
 const {at,both,path,paint,line,dot}=g,{side,back}=s
 const swing=s.wind,dy=s.lift,x=side?-4:0
 const [jewelX,jewelY]=ERPIN_GEM[side?'left':'down']
 const wx=s.cast?(jewelX-80)/s.scale:side?-38:-37
 const wy=s.cast?120+(jewelY-146)/s.scale:(s.gesture?31:38)+dy
 const tilt=s.cast?-22:s.gesture?-9:-8
 const reach=s.cast?27.7:s.gesture?38:34
 const contact=wx-reach*Math.sin(tilt*Math.PI/180),handY=wy+reach*Math.cos(tilt*Math.PI/180)
 function handhold(){wand(g,wx,wy,tilt)}
 if(back)wand(g,-wx,wy,-tilt)
 at(0,dy,()=>{
  if(!back)backHair(g,s)
  if(!side&&!back)both(()=>wing(g,-23,72,1))
  path(side?'M-14 57Q3 54 15 62Q19 86 23 92Q15 99 -11 92Z':'M-16 58Q0 55 17 58Q19 74 26 91Q4 99 -26 91Q-15 75 -16 58Z',red)
 },swing*1.3)
 boots(g,s,snow,'ecb4ab',honey)
 path('M-14 85L-14 94Q-9 99 -.5 95Q11 98 13.6 94L13.7 85Z','ffead7')
 at(x,dy,()=>{
  path('M-13 61Q0 54 11 61L11 72Q13 82 20 89Q17 91 12 90Q6 94 1 91Q-4 94 -11 91Q-17 92 -20.5 89Q-12 79 -11 72Z',snow)
  paint('M-12 63Q4 54 10 62L8 72L-10 70ZM-15 84Q0 89 14 83L18 89Q17 90 11 89Q5 92 1 90Q-5 92 -11 90Q-17 91 -19 89Z','edc7c1')
  line('M-15 84Q0 88 15 84M-11 89L-9 86M10 88L9 86',toast,1.24)
  path('M-11 70Q0 72 11 70L12 74Q0 76 -12 74Z',honey,edge,1.22)
  if(!back){
   path('M-14 59Q-8 66 0 67Q7 67 13 59L9 56H-11Z',red)
   pendant(g,side?-9:0,61.8,3.2)
   path(side?'M-14 74L-10 78L-7 74':'M-6 74L0 79L6 74',honey,edge,1.1)
  }
 })
 if(!side)arm(g,15,64+dy,back?-contact:s.offer?4:s.gesture?26:12,back?handY:(s.gesture?75:79)+dy+swing*2,snow)
 if(!back){
  if(!side&&!s.gesture&&!s.offer)line('M13 '+(76+dy+swing*2)+'l2 1',soft,.92)
  at(0,dy,()=>{face(g,s);hairFront(g,s);if(s.crowned)at(side?-.3:0,12.5,()=>diadem(g,side))},s.cast?-2:s.gesture?-1:0)
  if(side)wing(g,16,71+dy,-1)
  arm(g,side?1:-14,64+dy,contact,handY,snow,'f3cbc5',snow)
  handhold()
  dot(contact,handY,4.67,4.8,skin,plum,1.34)
  line('M'+(contact-3.9)+' '+handY+'q1 -.6 1.9 -.2',soft,.9)
 }else{
  arm(g,-15,65+dy,s.offer?-36:-21,(s.offer?73:81)+dy)
  if(s.offer)at(-34,70+dy,()=>diadem(g,false),-11,.82)
  at(0,dy,()=>{backHair(g,s);braid(g);if(s.crowned)at(0,12.5,()=>diadem(g,false))})
  both(()=>wing(g,-22,73+dy,1))
 }
 if(s.offer&&!back)at(side?-19:3,78+dy,()=>diadem(g,false),-9,.81)
}
