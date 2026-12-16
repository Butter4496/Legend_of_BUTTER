'use strict'
const {plum,cream,skin}=require('./brush.cjs')
const {arm,boots,skull,dress,grip}=require('./outfit.cjs')
const {face}=require('./face.cjs')
const {wave}=require('./locks.cjs')
const tones={
 maison:['6b4c51/352c38','883d49','382833','452f3c/973a4c','dc7169','d6aa8a'],
 sari:['6c9080/364b4c','83b8ae','304247','fffdf4/e1eeec','a1cac8','ccdfb3'],
 veroo:['605577/302b42','544263','322536','473959/2e2a42','916081','988294']
}
function hair(g,s){
 const [upper,under,ink,,,accent]=tones[s.id]
 const {side,back}=s
 const {at,path,line,paint,dot}=g
 if(side){
  path('M-22 34C-16 2 30 6 30 36Q32 51 32 72C36 96 21 105 9 104Q15 95 9 88L-14 98L-20 88Z',ink+'/'+under,ink,1.59)
  wave(g,23.4,45,2,9.68,56.64,ink+'99',ink,accent+'49')
  return
 }
 path('M-29 34C-29 4 27 2 30 35C32 57 42 99 17 104Q21 99 18 96Q5 112 -8 104Q-16 106 -20 99L-18 104C-43 96 -30 52 -29 34Z',ink+'/'+under,ink,1.65)
 g.both(()=>{
  wave(g,-26.9,47,-2.6,8,51,ink+'a0',ink+'a8',accent+'3e')
  paint('M-28.41 72.18Q-32.38 88.17 -21.69 98.93L-23 88.7Q-25.49 91.22 -28.41 72.18Z',accent+'39')
 })
 if(!back)return
 // The three dye colours meet the darker cap at different lengths.
 const split=s.id==='maison'?-2.4:s.id==='sari'?4:0
 wave(g,-5.02,48+split,-4,9.65,55,ink+'80',ink+'99',accent+'5e')
 wave(g,13.1,44-split,1,9.76,55,ink+'6f',ink+'a4',accent+'41')
 paint('M-27.13 73.1Q-17.51 84.65 -12.06 74.71L-10.24 91.15L-5.32 83.74Q.52 90.3 9.63 93.45Q16 83.86 19.08 77.59Q22.47 86.36 27.68 77.78Q23.48 98.77 17.48 99.29Q6.54 104.91 -3.56 101.75Q-14.4 104.83 -18.09 96.21L-17.38 102Q-25.86 97.2 -27.13 73.1Z',accent+'39')
 path('M-29 36C-28 1 27 5 29 34Q28 63 30 77Q19 73 19 64Q18 70 17 84Q0 73 -4 64L-5 80Q-13 80 -19 64Q-22 74 -28 74Z',upper,ink,1.4)
 line('M-22 37Q-25 53 -19 65M18 32Q25 56 19 65',ink,1.24)
 wave(g,-2.35,26,-3.73,10.23,46,ink+'b0',ink,accent+'48')
 g.both(()=>{
  wave(g,-17.32,23,3.05,9.85,44,ink+'c0',ink,accent+'51')
  paint('M-24.63 25.3Q-19 13 -4.39 13.71Q-19.19 18.71 -24.63 25.3Z',accent+'54')
 })
 g.glint(-11.39,23,-7,1.07,accent+'ad')
 g.glint(8.14,24,6,.74,accent+'8a')
 at(-25,26,()=>skull(g,0,0,.76),0,-1,1)
}
function veil(g,s){
 const [upper,under,ink,,,accent]=tones[s.id]
 const {at,path,paint,line,dot}=g
 if(s.side){
  path('M-21 44C-28 38 -28 30 -23 22Q-5 3 15 16Q30 24 30 45C30 61 34 73 23 88Q25 78 17 67L10 58Q8 69 -5 69Q-1 60 -5 48L-6 44Q-14 46 -21 44Z',upper,ink,1.55)
  paint('M-25 38Q-19 33 -6 36L-4 42Q-12 46 -21 43Q-24 42 -25 38Z',ink)
  line('M-17 28Q-15 42 -7 44M-5 30Q-7 42 -4 48M11 44Q14 54 11 60',ink)
  wave(g,19.5,29,-3.1,11.32,52,ink,ink,accent+'65')
  paint('M-19.95 22Q-20.31 42.84 -7.42 42.59Q-19.58 43.04 -21.35 38Q-23.41 27.23 -19.95 22ZM-11 44Q-5.49 41.9 -.97 34.99Q-5.73 49.5 -11 44Z',ink+'c4')
  paint('M1.06 43.37Q.29 63.96 -3.45 66.61Q4.5 62.44 5.32 55.57Q4.72 65.28 -1.64 66.1Q.89 55.71 1.06 43.37Z',accent+'69')
  g.glint(-17,24,-14,1.13,accent)
  skull(g,7,26,.96)
 }else{
  path('M-24 71Q-34 59 -30 32C-25 3 18 5 28 28Q35 56 23 73L21 63Q21 72 15 72Q23 51 17 44Q9 48 0 45L2 47Q-12 46 -15 44L-20 46Q-24 56 -17 67Q-21 67 -24 61Z',upper,ink,1.61)
  paint('M-25.98 31.11Q-26.42 42.77 -20.34 43.19L-18.66 37.4Q-16.7 43.63 -11.5 42.69Q-16.02 39.41 -14.51 33.44Q-11.18 42.12 -3.95 41.41Q-9.24 37.56 -8.53 32.2Q.61 42.69 8.06 40.19L4.7 36Q14 40.19 19.52 36.32L18.29 43.68Q12.52 47.03 .14 44.93L1.61 46.23Q-11.85 46.79 -15.03 43.93L-20 45.37Q-27 48.92 -25.98 31.11Z',ink)
  paint('M-27.11 28.64C-26.38 18.95 -15.81 15.17 -10.34 15.21Q-22.56 21.24 -24.67 36.59L-25.39 26.92ZM-12.39 29.52Q-8.62 40.43 -.78 41.49Q-7.85 37.19 -12.39 29.52Z',accent+'4d')
  line('M-11 28Q-11 39 1 46M13 32Q18 39 17 44M-20 44Q-22 46 -25 45',ink,1.06)
  g.both(()=>{
   line(s.blink?'M-14 44Q-9.71 49.96 -5.62 45.01':'M-15.67 43.37Q-14.19 46.91 -9.16 45.28Q-6.04 46.2 -4 44.8',ink,1.36)
   wave(g,-24.89,37,.24,5.5,30,ink+'9d',ink,accent+'55')
  })
  g.glint(-16.35,23.54,-21,1.15,accent)
  g.glint(2.15,21.64,3,.64,accent+'8b')
  skull(g,22,26,.97)
 }
}
function curl(g,s){
 const {path}=g,[hair,,,]=tones[s.id]
 if(s.id==='sari')path('M-2 15Q1 2 12 7Q3 6 3 15',hair)
 else if(s.id==='maison')path('M-1 14Q-4 10 2 4Q1 10 5 14',hair)
 else path('M-1 15Q-5 7 -14 10Q-9 3 3 14',hair)
}
module.exports=function weaver(g,s){
 const [upper,lower,ink,fabric,trim]=tones[s.id]
 const {id,side,back,gesture}=s
 const a=id==='maison',b=id==='sari'
 const {path,line,at,dot,bead}=g
 const y=s.lift
 boots(g,s,a?'673643':b?'f6efe5':'55516b',lower,null)
 at(side?-2:0,y,()=>{
  if(!back)hair(g,s)
  dress(g,s,fabric,trim,null,'long')
  if(!back){
   if(a){
    path('M-11.91 58.54Q-1.16 74.31 12.37 59.35L8.63 58.32Q.12 65.86 -7.87 58.74Z','dda092/a95761',ink,1.07)
    line('M7.74 78Q5.54 93.27 11.81 101.44','c85c60',1.25)
   }else if(b){
    line('M9.2 61Q.02 73.17 -4.35 81.35L-10.73 101.62','70a499',1.12)
    line('M6.53 76L14.86 98.14','8bb5af',1.13)
   }else{
    path('M-11.49 61.23Q-.54 63.94 11.43 59.21L4.42 68.31L-.02 64L-4.64 69Z','d9b5bc/a2778f',ink,1.03)
    for(let y=76;y<93;y+=7)bead(side?-10.66:1.8,y,1.2,'cca6ab',ink)
   }
  }
  if(back&&b){
   arm(g,-11,66,-34.04,72.72,fabric,trim)
   g.at(-34.04,72.72,()=>{
    g.path('M-1.67 5L.28 -15.14L1.3 -2.63L1 5.1Z','f7dca6',ink,1)
    g.line('M.64 -9.47Q-7.34 -8.1 -3.81 -.56',lower,1.19)
    grip(g,0,0,8,skin,.91)
   },-14)
  }
  if(!side&&!back){
   if(!a)arm(g,-11,64,gesture?-3:-18,gesture?74:81,fabric,trim)
   if(b)at(.81,71,()=>{
    g.path('M-4 1Q-6.44 -2.91 -1.64 -3.84Q3.18 -5.22 4.44 -1.46Q6.14 2.37 1 3.55Q-3.94 4.14 -4 1Z','dac7cd/97788c',ink,1.03)
    g.line('M-3 1.04L.23 -1.47M-.25 2.29L2.69 -.09',ink,.95)
   })
   else bead(0,62,2.6,a?'ec7779':'c393bb')
  }
  if(!back){
   face(g,s)
   veil(g,s)
   const handX=side?gesture?-22:a?-20:b?-23:-12:gesture?8:b?26:17
   const handY=gesture?72:a?side?60:82:b?side?72:64:84
   arm(g,side?0:12,66,handX,handY,fabric,trim,b?skin:cream)
   if(a&&!side){
    path(gesture?'M-18 72Q-20 65 -9 54C-5 50 -2 55 -7 60L-11 71Z':'M-17 72Q-19 65 -11 58Q-6 55 -6 61L-11 71Z',skin)
    path('M-18 68Q-13 71 -9 67Q-6 76 -12 78Q-20 78 -18 68Z',fabric)
   }
   if(b||gesture){
    at(handX,handY,()=>{
     path('M-1.3 1L-.8 -14L.24 -18L1.12 -11L1.56 2Z','feefa8/c49364',plum,1)
     line('M-.29 -11.71C-6.57 -15.3 -7.4 -9.41 -4.23 -4.16C-2.24 1.05 -5.12 3.77 -6.83 6.82',b?'da977f':'ffc7a2',1.12)
     grip(g,0,0,-12,skin,.89)
    },side?-55:20)
   }
  }else hair(g,s)
  curl(g,s)
 })
}
