'use strict'
const {plum,cream,skin}=require('./brush.cjs')
const {arm,boots,skull,dress}=require('./outfit.cjs')
const {face}=require('./face.cjs')
const tones={
 maison:['584044/392d36','883d49','382833','452f3c/973a4c','dc7169','d6aa8a'],
 sari:['507568/344b49','83b8ae','304247','fffdf4/e1eeec','a1cac8','ccdfb3'],
 veroo:['4c445f/302b42','544263','322536','473959/2e2a42','916081','988294']
}
function hair(g,s){
 const [upper,under,ink,,,accent]=tones[s.id]
 const {side,back}=s
 const {at,path,line,paint,dot}=g
 if(side){
  path('M-22 34C-16 2 30 6 30 36Q32 51 32 72C36 96 21 105 9 104Q15 95 9 88L-14 98L-20 88Z',ink+'/'+under,ink,1.59)
  return
 }
 path('M-29 34C-29 4 27 2 30 35C32 57 42 99 17 104Q21 99 18 96Q5 112 -8 104Q-16 106 -20 99L-18 104C-43 96 -30 52 -29 34Z',ink+'/'+under,ink,1.65)
 if(!back)return
 path('M-29 36C-28 1 27 5 29 34Q28 63 30 77Q19 73 19 64Q18 70 17 84Q0 73 -4 64L-5 80Q-13 80 -19 64Q-22 74 -28 74Z',upper,ink,1.4)
 line('M-22 37Q-25 53 -19 65M18 32Q25 56 19 65',ink,1.24)
 dot(-11,24,2.6,1.75,accent)
 at(-25,26,()=>skull(g,0,0,.76),0,-1,1)
}
function veil(g,s){
 const [upper,under,ink,,,accent]=tones[s.id]
 const {at,path,paint,line,dot}=g
 if(s.side){
  path('M-21 44C-28 38 -28 30 -23 22Q-5 3 15 16Q30 24 30 45C30 61 34 73 23 88Q25 78 17 67L10 58Q8 69 -5 69Q-1 60 -5 48L-6 44Q-14 46 -21 44Z',upper,ink,1.55)
  paint('M-25 38Q-19 33 -6 36L-4 42Q-12 46 -21 43Q-24 42 -25 38Z',ink)
  line('M-17 28Q-15 42 -7 44M-5 30Q-7 42 -4 48M11 44Q14 54 11 60',ink)
  dot(-17,24,2.56,1.63,accent)
  skull(g,7,26,.96)
 }else{
  path('M-24 71Q-34 59 -30 32C-25 3 18 5 28 28Q35 56 23 73L21 63Q21 72 15 72Q23 51 17 44Q9 48 0 45L2 47Q-12 46 -15 44L-20 46Q-24 56 -17 67Q-21 67 -24 61Z',upper,ink,1.61)
  paint('M-21 40Q-5 31 19 38L18 43L4 45L1 43Q-5 46 -15 42L-20 45Z',ink)
  line('M-11 28Q-11 39 1 46M-17 34Q-18 41 -14 44M13 32Q18 39 17 44M-20 44Q-22 46 -25 45',ink,1.27)
  line('M-14 44Q-10 48 -5 45M6 45Q10 48 15 44',ink,1.36)
  dot(-18,25,2.7,1.74,accent)
  dot(-13,23,1.12,1.18,accent)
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
  if(!side&&!back){
   if(!a)arm(g,-11,64,gesture?-3:-18,gesture?74:81,fabric,trim)
   if(b)dot(0,71,4.35,3,'ac95a4')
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
     path('M-2 -3L-1 -15L1 -18L1 -3Z','dfb470',plum,1.1)
     line('M-1 -14Q-7 -11 -6 -4',lower,1.1)
    },side?-55:20)
   }
  }else hair(g,s)
  curl(g,s)
 })
}
