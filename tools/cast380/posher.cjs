'use strict'
const {stage,shoes,hand}=require('./stage.cjs')
const {arm,grip}=require('../cast378/outfit.cjs')
const {CART_HAND_X,CART_HAND_Y,CART_FRONT_Y}=require('../../worldtree-resident-hands.js')
const {ink,cheeks,eye,lip}=require('./portrait.cjs')
const plume='8b5364/432c45',black='4e2f3d',dress='82505b/563245',yarn='ffced1/fa9fad',curl='d97f8b',pink='9b5860'
function brim(g,s){
 const {at,path,line,paint,glint}=g
 const {back,side}=s
 at(side?-5:1,3,()=>{
  path('M-25 21C-11 -4 10 4 31 4Q46 3 46 13L48 34Q30 21 25 28L4 10L-15 7Z',plume,black,1.53)
  paint('M12 9L35 8Q44 8 44 18L46 29Q35 17 29 18Q26 13 12 9Z','b97472a3')
  path('M0 11L8 5L12 7L15 3L26 9L34 18L31 28L8 13Z','533343',black,1.13)
  line('M15 8L20 10M33 17L36 20M40 9L44 27','d99c9196',1.12)
  if(back){
   path('M-43 41C-49 20 -30 2 0 5C28 5 38 35 48 39Q22 50 1 45Q-34 53 -43 41Z',plume,black)
   line('M-35 33Q-19 35 -12 33Q2 39 14 35L31 39',black,1.73)
   paint('M-32 30Q-13 36 4 33L15 31L33 36Q9 34 -7 38Q-12 33 -32 30Z','e2927c88')
  }else{
   path('M-31 40C-57 6 -16 -5 11 10Q21 17 31 33Q38 48 49 50Q39 58 27 50Q17 43 9 24Q-2 5 -18 15Q-28 19 -31 40Z',plume,black,1.56)
   paint('M-34 35Q-46 13 -19 8Q-3 7 16 25Q29 48 43 50Q31 54 21 39Q7 13 -11 11Q-33 10 -34 35Z','402438')
   line('M-32 17C-27 9 -15 8 -10 9M20 23Q28 43 37 46','c08080',1.13)
   glint(-22,8,-19,.89,'ffe6ce71')
  }
  at(29,17,()=>{
   path('M-5 1Q-1 -8 3 -5L6 -1L4 5L-.8 7L-5 4Z','eaa96c',ink,1.09)
   g.dot(.37,.4,3.02,3.94,'f69598/922e53',black,1.11)
   g.dot(-.5,-1.01,1.06,1.43,'fff4dd')
  },22)
 },s.mix(-2,1),side?1.02:1,1)
}
function hair(g,s){
 const {at,path,paint,line,glint}=g
 at(s.side?11:0,0,()=>{
  path('M-30 32Q-21 4 8 13Q37 18 31 43C25 61 50 86 36 103Q30 108 29 104C12 114 1 103 -2 104Q-31 116 -39 101Q-45 86 -35 72Q-30 51 -30 32Z',yarn,ink,1.54)
  paint('M-30 39Q-28 66 -35 78Q-41 93 -34 100Q-32 87 -23 76Q-31 103 -17 105L22 104C40 98 23 65 30 46C22 38 2 25 -30 39Z',s.back?'dc889b9c':'a14866a1')
  line('M27 48Q26 63 34 76Q42 97 30 104M-31 65Q-42 90 -35 96M14 72Q16 84 14 91',pink,1.05)
  line('M33 68Q40 87 38 92M-25 95Q-28 89 -22 78','fff4eeaa',1.84)
  if(s.back||s.side){
   path('M-22 39Q5 18 22 41C20 61 28 92 18 103Q13 110 1 105Q-14 110 -22 102Q-18 81 -23 69Q-28 59 -22 39Z',yarn,pink,1.29)
   paint('M-19 40Q-7 60 -14 86L-17 99Q-8 93 -6 68Q-5 93 -11 104Q-21 103 -22 101Q-15 77 -22 65Q-26 55 -19 40ZM9 47Q18 59 16 98Q22 95 20 75Z',curl)
   line('M-2 61Q-5 98 1 105M10 50Q15 65 11 77',pink,1.18)
   glint(10,48,17,.98)
  }
 },s.wind*1.3,s.side?.82:1,1)
}
function bangs(g,s){
 const {path,paint,glint,line}=g
 if(s.side){
  path('M-36 38Q-32 13 -14 12C12 9 37 28 22 53Q17 60 19 67Q1 62 1 50Q-6 67 -20 66Q-12 55 -16 38Q-27 37 -30 34Z',yarn,ink)
  paint('M-27 22Q-26 33 -12 31Q-.07 46 -15 63Q-8.6 54 -16 37Q-25 37 -30 33Q-33 31 -27 22ZM8 31Q1 63 17 65Q8 55 13 42Z',curl)
  line('M-18 23Q-16 32 -6 35M6 35Q-2 45 -1 54',pink,1.23)
  glint(-25,23,-28,1.22)
 }else{
  path('M-30 42Q-34 15 -13 11C6 5 25 26 27 41Q31 47 23 59Q20 67 25 69Q14 71 15 62Q23 49 20 37Q12 38 7 35Q-1 39 -11 35Q-15 37 -23 36Q-27 49 -20 62Q-20 69 -17 72Q-31 71 -31 55Q-37 59 -40 52Q-31 55 -30 42Z',yarn,ink,1.42)
  paint('M-20 20Q-22 27 -18 33Q-9 33 -7 29Q.02 36 11 32L18 32Q18 36 7 35Q-1 38 -10 34Q-16 37 -23 35Q-28 53 -23 61Q-28 57 -27 47Q-36 59 -38 54Q-31 54 -29 42Z',curl+'dc')
  line('M-8 25Q-9 31 -5 35M2 24Q3 33 12 34M-22 35Q-24 25 -16 19M23 43Q26 53 20 58',pink,1.19)
  glint(-15,20,-32,1.51)
 }
 const x=s.side?-30:-21
 g.at(x,28,()=>{
  path('M-2 -6L-.24 -7L3 5L.11 6Z','623b4d',ink,.85)
  line('M-.56 -5L1.18 2','ffcf99',.9)
 },-6)
}
function coat(g,s){
 const {at,path,line,paint}=g
 path('M-14 54Q0 50 14 55L14.65 77Q27 94 22 99Q16 103 -6 103L-16 101Q-24 102 -25 98Q-16 72 -14 54Z',dress,ink,1.58)
 paint('M-14 76Q-6 88 -13 101L-20 100Q-14 93 -14 76ZM.7 82Q13 86 18 99L8 101Q10 93 .7 82Z','351d355e')
 line('M-24 96Q-2 101 22 96','cd8075',1.46)
 path('M-15 57Q-9 53 12 55L16 65L6 63L-4 68L-9 63L-18 64Z','fffbf0/ffecdf',ink,1.33)
 g.bead(s.side?-10:-4,63.26,2.83,'d58c58')
 path('M-17 81Q2 78 18 73L19 77L-17 85Z','603548',ink,1.12)
 if(s.back)return
 for(let i=0;i<2;i++){
  at((s.side?3:13)+i*6,79+i*3,()=>{
   path('M-2 -3L2 -3C1 2 7 10 3 10L-4 10C-6 9 -2 2 -2 -3Z','ffe9e4',ink,1.18)
   paint('M-2.38 2L1.51 2L3.8 8.5L-3.6 8.5Z',i?'4498c7':'8a68bb')
   path('M-2 -5L2 -5L2 -2L-2 -2Z','e09563',ink,1.07)
   line('M-2 5L-2.5 7','fffdf4',.87)
  },i?-8:4,i?.77:.97)
 }
}
module.exports=function posher(g,s){
 const {path,paint,line,at}=g
 const {back,side,wind,gesture,blink}=s
 const {torso,cloth,head}=stage(g,s,{lean:s.pushing?2.05:s.mix(-.73,-2),tilt:s.pushing?1.54:s.mix(-3,6.5),sink:2.4})
 shoes(g,s,{stocking:'753f50',shoe:'5e3342',sole:'351f29',gap:6.5,offset:1.54,heel:.8,trim:'ce8c82',boot:1})
 if(!back)head(()=>hair(g,s))
 cloth(()=>coat(g,s))
 if(!back&&!s.walk)torso(()=>{
  at(side?-8:0,68,()=>{
   path('M-12 -5Q-17 -1 -18 8Q-19 15 0 13L4 5L-6 3Z','6a4350',ink)
   path('M12 -5Q25 10 11 12.5L-10 10L-10 4Q6 5 12 -5Z','945761/693c48',ink)
   path('M-16 7Q-5 .2 8 2L11 9Q-7 18 -17 14Z','af786e/754656',ink)
   line('M2 4Q-12 5 -14 9','d59388',1.22)
   line('M4 3L7 10','f1b778',1.76)
   if(s.reach){
    at(-14,8,()=>at(14,-8,()=>{
    path('M-17 10L-21 -3L-14 -6L-9 7Q-10 11 -17 10Z',dress,ink)
    hand(g,-17,-6,-34)
    }),s.mix(92,0))
   }else hand(g,8,4,40)
  },side?9:-6+wind*4,side?.83:1,1)
 })
 head(()=>{
  if(back)hair(g,s)
  else{
   cheeks(g,s,{x:-3.84,space:11.75,eyeY:44.03,rose:'ffa3a2'},(sign,look)=>{
    eye(g,s,{flat:true,look:look+.62*sign,color:'9c354c/f98a98',glow:'ffcf95',tilt:1.6,scale:1.19,h:1.18})
    if(!blink){
     line('M3.51 -2.2L4.88 -5.37M6 -1.74L7.3 -4.32',black,1.22)
     line('M.4 -1.63L.75 2.23','6d3145',1.22)
    }
   },()=>{
    if(gesture)path('M-2.56 .33Q-1.86 -2.24 2.41 -.74Q.08 2.92 -2.56 .32Z','d46768',lip,1)
    else line('M-3.64 -.44Q-2.44 2.45 -.38 .1Q1 2.11 2.79 -.63',lip,1.31)
   })
   bangs(g,s)
  }
  brim(g,s)
 })
 if(s.walk&&!back){
  if(!s.pushing){
   if(!side)arm(g,15,63,19,82+wind*4,dress,'ffdfc9')
   arm(g,side?0:-14,64,side?-8+wind*14:-19,81-wind*3,dress,'ffdfc9')
  }else if(side){
   const y=CART_HAND_Y[s.row]-14
   at(0,y,()=>{
    path('M-25 -4Q-18 -1 -10 -4Q4 -12 5 -2C8 10 -7 11 -24 5Z',dress,ink)
    paint('M-20 3Q-6 8 4 1Q2 10 -20 5Z','4c2739')
    line('M-15 -2Q-12 2 -15 5M-8 -3Q-6 -1 -4 -2','ca8778',1.12)
    path('M-26 -5Q-29 1 -26 5L-20 5L-20 -5Z','ffebd8',ink,1.22)
    grip(g,-CART_HAND_X,0,78,'fff1de',1.13)
   })
  }else g.both(()=>at(-14,CART_FRONT_Y-14,()=>{
   path('M-6 -4Q-4 -11 5 -6Q10 .4 4 6Q-8 9 -6 -4Z',dress,ink)
   grip(g,0,0,90,'fff5eb',1.1)
  }))
 }
}
