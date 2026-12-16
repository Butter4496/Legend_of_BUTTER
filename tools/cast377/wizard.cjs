'use strict'
const {CROOK_BEAD}=require('../../worldtree-cast-grips.js')
const {toes,gaze,paw}=require('./foes.cjs')
const {plum,honey,cream}=require('./brush.cjs')
const lilac='b58fc2/906ba4',deep='753c68',band='a64351',skin='ffdeb6',wood='c5784b',light='a9ded7'
function cap(g,s){
 const {path,line,both,at,bead}=g
 path('M-13 1L-12 -12Q-11 -18 1 -17Q11 -17 12 -13L13 1Z',lilac)
 both(()=>{
  path('M0 -3Q-10 -16 -12 -9L-14 -4Q-21 -7 -25 -3L-17 5L-1 6Z','ee7849')
  line('M-19 -2L-9 3',honey,1.32)
 })
 path('M-19 3Q3 0 19 3L19 9Q2 7 -19 9Z',band)
 bead(s.side?-11:0,5,4.3,s.back?honey:light)
}
function staff(g,s,x,y){
 const {path,paint,at,line,dot}=g
 at(x,y,()=>{
  path('M-2 6Q-10 3 -7 -4Q-4 -11 5 -7Q10 -4 6 2L3 3L2 26L-2 26Z',wood)
  line('M-4 0Q-5 -5 1 -6M0 8L0 23',honey,1.14)
  dot(0,0,3.9,4.11,deep,plum,1)
 },s.attack?(s.back?31:-31):s.wind?(s.back?-7:7):0)
}
module.exports=function wizard(g,s){
 const {side,back,wind,attack,stride,slip,bob,tilt}=s
 const {at,path,line,paint,bead,dot,both}=g
 const [px,py]=CROOK_BEAD[3*s.action+s.col]
 const x=(px-64)/s.scale,y=(py-96)/s.scale
 const handX=x+(attack?(back?-8:8):wind?(back?2:-2):0)
 toes(g,s,wood,'8c473e',8,.83)
 if(back)staff(g,s,x,y)
 at(slip,-28+bob,()=>{
  path('M-13 -7Q1 -11 14 -8L18 18Q14 25 -17 20Z',lilac)
  path('M-16 -3L17 -4L17 4Q0 7 -16 4Z',band)
  line('M-15 17Q0 20 17 16',honey,1.97)
  if(!back)bead(side?-9:0,.8,3.28,honey)
  const hx=handX-slip,hy=y+15+28-bob
  if(side){
   paw(g,0,-1,-13,3,lilac,deep,5.7)
   paw(g,-14,3,hx,hy,lilac,deep,5.51)
  }
  at(side?-3:0,-16,()=>{
   path('M-17 -5Q-19 -16 -1 -18Q15 -18 18 -5Q22 12 0 14Q-19 14 -17 -5Z',back?'d8b4b3':skin)
   at(0,-15,()=>cap(g,s),tilt*.72)
   if(!back){
    at(side?-10:0,-2,()=>gaze(g,s,{span:6.84,blush:false}),0,.92,.92)
    at(side?-11:0,5,()=>both(()=>{
     path('M1 -3Q-6 -7 -9 .1Q-11 3 -15 0Q-12 9 -4 6L0 2Z',cream,plum,1.1)
    }),0,side?.76:.91,.91)
    dot(side?-12:0,2,3.23,2.19,'ef9575',plum,1)
   }
  })
  if(!side&&!back)paw(g,14,-3,wind?25:18,wind?-9:5+stride*2,skin,'db9373',4.9)
  if(!side)paw(g,back?13:-13,-2,hx,hy,lilac,deep,5.89)
 })
 if(!back)staff(g,s,x,y)
 dot(handX,y+15,4.86,4.75,skin,plum,1.33)
}
