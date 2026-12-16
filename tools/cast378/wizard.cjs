'use strict'
const {CROOK_BEAD}=require('../../worldtree-cast-grips.js')
const {toes,gaze,paw}=require('./foes.cjs')
const {grip}=require('./outfit.cjs')
const {plum,honey,cream}=require('./brush.cjs')
const lilac='b58fc2/906ba4',deep='753c68',band='a64351',skin='ffdeb6',wood='c5784b',light='a9ded7'
function cap(g,s){
 const {path,line,both,at,bead,paint}=g
 path('M-14.14 1.17L-11.46 -13.26Q-11.43 -19.32 .28 -19.72Q10.28 -19.35 11.06 -15.26L13.68 1.11Z','af74b7/79498c')
 paint('M-8.63 -16.34L-3.95 -17.71L-5.04 -5.15L-10.62 -3.81ZM5.83 -16.89Q9.19 -13.65 9.15 -6.73L6.21 -5.67Z','d6a2cf')
 line('M-10.31 -14.69Q.47 -18.32 10.14 -14.11','7c4064',1.04)
 both(()=>{
  path('M-3.99 .53Q-14.91 -1.4 -18.55 -11.18Q-10.6 -14.39 -3.53 -6.27Z','6fb7b2/508491',plum,1.17)
  path('M-.44 .39Q-9.77 -17.42 -14.32 -14.17Q-14.27 -5.06 -9.27 -3.69Q-16.46 -10.62 -25 -5.06L-19.64 .2L-20.34 1.26L-16.49 4.77L-.41 5.22Z','ff9953/d75548',plum,1.29)
  line('M-20 -3.16L-10 2.16M-11.7 -10.03L-4.17 .51',honey,1.21)
  paint('M-23.04 -4.41L-18.37 -5.69L-14.02 -3.16Z','ffe6af')
 })
 path('M-19 2.13Q.39 -.79 19 2.47L19 9Q2 7 -19 9Z',band)
 line('M-17.23 4Q1.78 1.66 17.57 4.23',honey,1.1)
 if(!s.side)both(()=>bead(-12.18,5.38,1.9,honey))
 if(!s.back)bead(s.side?-11:0,4.53,4.39,light)
}
function staff(g,s,x,y){
 const {path,paint,at,line,dot}=g
 at(x,y,()=>{
  path('M-2 6Q-10 3 -7 -4Q-4 -11 5 -7Q10 -4 6 2L3 3L2 26L-2 26Z',wood)
  line('M-4 0Q-5 -5 1 -6M0 8L0 23',honey,1.14)
  dot(0,0,3.9,4.11,deep,plum,1)
  paint('M-6.39 -2.68Q-2.06 -9.17 4.76 -5.71Q-1.68 -10.21 -6.39 -2.68Z','ffe8ac')
  line('M-2.07 21.48L2.02 21.49M-2.02 23.63L2.06 23.65',deep,1)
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
  paint('M-15.96 5.16L-10.05 8.05L-4.1 4.78L.28 9.06L6.79 5.23L11.7 8.33L15.47 5.32L16.38 8.88L12.26 11.42L6.48 8.27L.39 12.05L-4.72 8.38L-10.86 10.89L-15.8 8.42Z','e37f57')
  line('M-14.64 6.84L-10.21 9.52L-4.63 6.93L.09 10.38L6.33 6.58L11.71 9.88L15.39 7.51',honey,1.03)
  path('M-12.07 -4L-17.51 -1.41L-14.51 4.7L15.43 4.6L17.5 -1.79L10.52 -4.04Z','bb5951/8a3451',plum,1.12)
  if(!back)bead(side?-9:0,.8,3.28,honey)
  const hx=handX-slip,hy=y+15+28-bob
  if(side){
   paw(g,0,-1,-13,3,lilac,deep,5.7)
   paw(g,-14,3,hx,hy,lilac,deep,5.51)
  }
  at(side?-3:0,-16,()=>{
   path('M-17 -5Q-19 -16 -1 -18Q15 -18 18 -5Q22 12 0 14Q-19 14 -17 -5Z',back?'d8b4b3':skin)
   at(0,-15.86,()=>cap(g,s),tilt*.58)
   if(back){
    path('M-15.85 -6.11Q.85 -8.32 17.32 -5.77Q17.9 .67 14.96 3.56L13.67 1.56Q11.59 6.88 7.12 7.01L8.61 4.34Q3.63 10.29 -2.46 10.51L-1.41 7.18Q-7.7 11.64 -12.38 4.02L-13.12 6.39Q-16.27 3.33 -15.85 -6.11Z','fff0d7/dcb6ac',plum,1.11)
    paint('M-12.7 -3.75Q-13.26 1.25 -9.24 2.62Q-12.28 2.1 -12.7 -3.75ZM1.75 -4.77Q4.25 .03 .33 4.34Q6.97 1.18 1.75 -4.77Z','b36f7597')
   }else{
    at(side?-10:0,-2,()=>gaze(g,s,{span:6.84,blush:false,light:true}),0,.92,.92)
    at(side?-11:0,5,()=>both(()=>{
     path('M1 -3Q-6 -7 -9 .1Q-11 3 -15 0Q-12 9 -4 6L0 2Z',cream,plum,1.1)
     paint('M-13.6 1.9Q-9.23 5.69 -2.11 .42Q-4.85 7.11 -10.3 5.22Z','e9b997')
    }),0,side?.76:.91,.91)
    dot(side?-12:0,2,3.23,2.19,'ef9575',plum,1)
   }
  })
  if(!side&&!back)paw(g,14,-3,wind?25:18,wind?-9:5+stride*2,skin,'db9373',4.9)
  if(!side)paw(g,back?13:-13,-2,hx,hy,lilac,deep,5.89)
  at(hx,hy,()=>{
   path('M-5.77 -6.21Q-1.56 -5.52 6.61 -5.87L6.05 -2Q-.06 -1.11 -5.52 -1.97Z',honey,plum,1.01)
  },Math.atan2((back?13:-13)-hx,hy+2)*180/Math.PI)
 })
 if(!back)staff(g,s,x,y)
 grip(g,handX,y+15,(s.attack?-31:s.wind?7:0)*(s.back?-1:1),skin,1.02)
}
