'use strict'
const {plum,cream,honey}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,dress,arm,pendant,grip}=require('./outfit.cjs')
const {wave}=require('./locks.cjs')
const hair='ffb2ab/f18d8e',low='c6656f',navy='5f607e',coat='fff3d9',rose='ce8581'
function paper(g){
 const {path,paint}=g
 path('M0 0C0 -10 -13 -16 -16 -13Q-21 -10 -9 -4C-21 -4 -17 5 -7 2Q-3 5 0 0Z',cream)
 paint('M-14 -10Q-9 -5 -4 -5L-1 0Q-13 -4 -14 -10Z','ffdabf')
}
function sweep(g,s){
 const {path,paint,line}=g
 if(s.side){
  path('M-13 29Q-4 9 14 18Q30 22 29 44Q29 79 37 91Q44 99 39 101L33 101Q30 108 21 104L12 104Q4 104 4 95L-8 83Z',hair)
  paint('M11 47Q27 64 20 79L16 88Q21 101 26 101Q6 106 7 90Z',low)
  wave(g,21.45,30,-4,11,72,'c46067','9f4e59')
  wave(g,28.76,58,-7,6,43,'df7075','b24a52')
 }else{
  path('M-28 30Q-18 8 6 16Q29 14 29 42Q29 85 36 93L41 97Q41 101 35 101Q28 110 16 102Q5 106 -13 101Q-23 109 -31 101Q-40 103 -38 95Q-28 83 -28 30Z',s.back?hair:low)
  if(!s.back)g.both(()=>{
   wave(g,-23.44,59,6.28,10.14,43.34,'ab5158','963e53','ffcdb34d')
   paint('M-35.08 96.93Q-30.3 94.5 -27.27 75.8Q-27.08 91.38 -33.15 98.21Z','f49a85')
  })
  if(s.back){
   paint('M-25.37 45.93Q-20.1 55.35 -7.06 55.68Q-3.34 56.02 1.4 60.44Q11.68 54.06 25.78 48.19Q18.21 56.54 14.81 67.83Q10.39 62.79 5.6 71.55Q.83 79.71 -1.17 88.11Q-2.3 71.52 -13.78 65.31Q-25.11 62.5 -25.37 45.93Z','d97776a6')
   g.both(()=>{
    wave(g,-16.71,31,2,11.76,62.31,'d26c70','a7535b')
    wave(g,-23.14,64,7,8.16,37.23,'d86f78','c36563')
   })
   wave(g,1.45,34,-2,10.24,63.75,'dd7378','c16065')
   g.glint(-9.67,26,-9,1.36)
   g.glint(3.44,25,3,.72,'ffeed78d')
   line('M-23 76Q-21 97 -30 100M11 66Q9 83 16 102M-11 53Q-3 59 4 56',low,1.23)
  }
 }
}
function bangs(g,s){
 const {path,paint,line,dot}=g
 if(s.side){
  path('M-22 35Q-28 36 -28 32Q-25 34 -24 27Q-20 11 6 15Q25 16 26 40Q28 59 14 68Q5 74 -6 67Q5 63 3 52Q1 58 -6 57Q-2 49 -6 36Q-19 37 -20 31Z',hair)
  paint('M-19 20Q-21 31 -9 32L-6 27Q8 33 -4 56Q-1 46 -6 35Q-16 37 -20 30Z',low)
  wave(g,11.31,22,9,9.95,48,'d57070','af525b')
  line('M-8 21L-6 36M18 42Q19 58 10 60',low)
 }else{
  path('M-28 35C-26 15 -6 12 3 14Q27 13 29 36Q32 59 17 70Q11 71 10 65Q22 65 19 55Q24 44 17 35Q4 39 0 33Q-11 39 -19 35Q-24 42 -20 53L-18 62Q-13 65 -10 65Q-14 73 -23 67Q-31 58 -28 35Z',hair)
  paint('M-24 32Q-12 37 -6 25Q-7 32 4 30Q15 35 19 28Q23 35 23 44L18 33Q10 39 1 32Q-9 37 -19 34Q-24 43 -24 32Z',low)
  line('M-5 21Q-7 28 0 33M12 30Q19 33 22 30M-21 50Q-25 59 -21 62',plum,1.13)
 }
 if(!s.side){
  wave(g,-23.15,29,-1,6.36,37,low,'aa5358')
  wave(g,21.47,30,3,8.22,35,low,'a4575b')
  paint('M-23.45 24.5C-18.19 16.31 -11.44 19.82 -7.97 18.42Q-13.62 22.62 -15.38 21.18Q-21.66 26.92 -23.45 24.5Z','ffdaa16f')
 }
 g.glint(-14.11,24,-10,1.14,'ffe8cbae')
 g.glint(9.2,23,8,.69,'fff0cd89')
}
function hat(g,s){
 const {at,path,line,paint}=g
 at(s.side?6:2,8,()=>{
  path('M-26 13Q-24 -3 0 -2C18 -3 31 4 28 21Q20 20 17 15Q5 3 -26 13Z',navy)
  paint('M-23.11 8.36C-15.42 -2.71 4.21 -5.56 20.88 4.43Q4.22 -1.97 -11.26 6.38Z','8d89a4')
  line('M-23 8Q-5 -4 22 9','ffdac0',1.57)
  if(!s.back)at(s.side?3:20,13,()=>{
   path('M-5 -1Q-8 -11 -4 -10L-1 -5Q5 -12 7 -8L4 -4Q8 -2 4 2Q-4 6 -5 -1Z',honey)
   g.dot(-.45,-.6,1.7,1.7,plum)
  },6)
 },-1,s.back?-1:1,1)
}
function pointer(g,x,y,gesture,back){
 g.at(x,y,()=>{
  g.path('M-23.64 -2.72L.24 -1.66L5 -2.46L5.6 1.61L2.1 1.28L-22.85 -.21Z','d49a75/8f534f',plum,1.13)
  g.path('M-5.82 -2.21L-3.99 -2.06L-3.97 1.27L-6.53 1.1Z',honey,plum,.87)
 },(gesture?33:-9)*(back?-1:1),back?-1:1,1)
 grip(g,x,y,(gesture?22:-23)*(back?-1:1),'fff0e3',.94)
}
module.exports=function eshur(g,s){
 const {at,path,line}=g,{back,side,gesture}=s
 boots(g,s,'664a5c','985d59','fbd79a')
 at(side?-2:0,s.lift,()=>{
  if(!back)sweep(g,s)
  // Tuck the near wing under the raised arm, leaving the tip of the
  // pointer silhouetted against the wall in both front and rear views.
  const wing=holding=>at(back?-21:-26,holding?71:65,()=>paper(g),holding?-17:0,holding?.89:1)
  if(!side&&!back){wing(gesture);g.mirror(()=>wing(false))}
  dress(g,s,rose,'b86c64',plum,'pleat')
  path('M-14 58L-8 54L12 58L14 75L1 76L-1 73L-4 76L-14 75Z',coat)
  path('M-10 56L0 66L10 56Z',navy)
  pendant(g,side?-9:0,64,3.8)
  if(!side&&!back){
   arm(g,13,64,23,81,coat,rose)
   line('M-7 59L17 80','a45851',2.1)
   path('M11 80L23 77L24 87L13 89Z','aa635c')
   line('M12.63 82.38L17.63 83.24L22.36 80.09',plum,.89)
   g.bead(18,83,2.03,honey)
  }
  if(side){
   path('M-12 60L7 79L5 81L-14 64Z','ac6056',plum,1)
   path('M4 77Q9 75 18 74L19 85L7 87Z','be7b61/8c4746',plum,1.26)
   line('M6 79L11.35 81L17 77',plum,.99)
   g.bead(11.29,80,1.7,honey)
  }
  if(back){
   const handX=gesture?35.5:34,handY=gesture?58:78
   arm(g,14,64,handX,handY,coat,rose)
   pointer(g,handX,handY,gesture,true)
   sweep(g,s)
  }
  else{face(g,s);bangs(g,s)}
  hat(g,s)
  if(side)at(18,66,()=>paper(g),0,-1,1)
  if(back){wing(false);g.mirror(()=>wing(gesture))}
  else{
   const x=side?gesture?-26:-22:gesture?-29:-25,y=gesture?60:76
   arm(g,side?-1:-14,64,x,y,coat,rose)
   pointer(g,x,y,gesture,false)
  }
 })
}
