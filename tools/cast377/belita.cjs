'use strict'
const {plum,snow}=require('./brush.cjs')
const {face}=require('./face.cjs')
const {boots,dress,arm,pendant}=require('./outfit.cjs')
const hair='fff9eb/f1dfda',shade='d2aaac',ink='59313d',dark='62333f',red='933346',gold='e9a36d',skin='f8cebb'
function bat(g){
 g.path('M0 0Q-19 -12 -25 13Q-14 6 -14 13Q-5 7 -1 17Z',dark,ink,1.55)
 g.paint('M-7 -1Q-17 0 -20 9L-14 9Q-8 5 -5 11Z',red)
 g.line('M-10 1L-14 10',ink)
}
function horn(g){
 g.path('M0 8Q-16 11 -10 1Q-8 -1 1 -4Q11 -9 5 -20Q16 -13 13 -4Q12 0 6 4Z','82505d/572a3b',ink,1.68)
 g.paint('M-9 2Q11 -3 9 -13Q14 -2 -5 5Z','aa6866')
}
function crown(g){
 const {path,at}=g
 for(let i=-1;i<2;i++)at(i*7,0,()=>{
  path('M0 -5L3 0L0 5L-3 0Z',red,ink,1.09)
 },i*7,i?.78:1)
}
function hairline(g,s){
 const {path,paint,line,at,dot}=g
 if(s.side){
  path('M-21 43Q-30 41 -26 31C-18 10 0 9 14 16Q31 22 29 42Q28 57 17 58Q9 68 5 65Q9 58 5 53Q3 64 -3 67Q-9 71 -1 76Q-16 73 -9 64Q4 49 -7 32Q-19 42 -23 37Z',hair)
  paint('M-23 32Q-23 38 -9 30L-5 26Q1 38 3 44Q23 36 23 47Q13 43 6 53Q11 57 7 62Q15 57 27 45Q28 59 10 60Q5 67 5 56L2 58Q-10 65 -6 74Q-12 70 -5 63Q4 48 -7 31Q-18 43 -25 36Z',shade)
  at(-17,25,()=>crown(g),-11,.72)
  at(6,27,()=>horn(g))
  at(22,38,()=>horn(g),6,.58)
  line('M-5 41Q0 46 -3 56M16 33Q17 40 23 43',plum)
 }else if(!s.back){
  path('M-23 51Q-34 42 -26 25Q-18 10 0 12Q18 10 27 27Q31 46 20 51Q20 41 16 30Q3 39 -9 36L0 31Q-12 38 -20 38Q-25 42 -23 51Z',hair)
  paint('M-23 33Q-13 36 3 26Q6 30 0 34Q16 29 14 20Q16 26 21 33Q20 43 17 31Q9 36 -6 36L4 28Q-10 37 -20 37Z',shade)
  at(-21,26,()=>horn(g),-42,-.7,.72)
  at(19,25,()=>horn(g),11)
  at(-3,21,()=>crown(g),-8)
  line('M7 30L0 34M-18 40L-19 43',plum,1.05)
 }else{
  at(25,31,()=>horn(g),12,.7)
  at(-24,29,()=>horn(g),4,-1,1)
  for(let i=-3;i<4;i++)at(i*7,48-i*i*.65,()=>{
   path('M-6 -3Q-2 -6 4 -2L7 1Q6 6 -1 4Z',hair,plum,1.16)
  },5*i)
 }
 dot(-11,27,2.18,1.42,snow)
}
function tresses(g,s){
 const {path,paint,line,both}=g
 if(s.side){
  path('M-18 29Q10 -2 27 30Q31 51 37 58Q39 61 41 57Q46 62 38 66Q46 73 40 82Q37 100 15 95Q17 94 17 91L-5 95L-8 67Z',hair)
  paint('M17 38Q24 42 23 56Q19 65 28 75Q33 90 18 91Q15 92 7 87L-4 67Z',shade)
 }else{
  path('M-28 34Q-25 10 -1 12Q26 10 29 35Q28 52 34 56L30 62Q43 70 37 80Q35 94 25 91Q19 102 7 95L0 99Q-7 95 -12 97Q-31 98 -34 89Q-40 80 -35 65Q-32 57 -28 34Z',s.back?hair:shade)
  if(s.back){
   paint('M-28 37Q-17 62 -8 50Q4 54 19 46Q14 56 16 69Q4 67 -1 83Q-4 68 -17 63Q-24 66 -28 37Z',shade)
   line('M-20 56Q-14 64 -20 76Q-26 88 -13 93M17 59Q15 65 24 78Q30 87 25 91',plum,1.04)
  }
 }
}
module.exports=function belita(g,s){
 const {path,line,both,at,paint}=g,{side,back,gesture}=s
 boots(g,s,'593c49','9e5450','cb7a60')
 at(side?-2:0,s.lift,()=>{
  if(!back)tresses(g,s)
  path('M-16 59L16 55Q19 77 27 101L17 106L-23 102Q-15 85 -16 59Z',red)
  if(!back&&!side)both(()=>at(-20,59,()=>bat(g),gesture?13:0))
  dress(g,s,'623846','4e313e',red,'pleat')
  path('M-12 58L-6 74L0 77L7 73L11 57Z',red)
  pendant(g,side?-9:0,62,3.4,'fc7565')
  if(!back){
   if(!side)arm(g,13,63,18,81+s.wind*3,dark,red,skin)
   else at(15,62,()=>bat(g),0,-1,1)
   face(g,s)
   hairline(g,s)
   arm(g,side?1:-13,65,side?gesture?-23:-6+s.wind*12:gesture?-25:-17,gesture?69:82-s.wind*3,dark,red,skin)
   if(!side)both(()=>{
    path('M-26 38Q-32 43 -22 56Q-15 68 -23 72Q-12 72 -15 61Q-21 47 -19 42',hair)
    paint('M-25 42Q-27 48 -20 56Q-15 65 -20 70Q-18 65 -24 55Q-29 46 -25 42Z',shade)
   })
  }else{
   tresses(g,s)
   hairline(g,s)
   both(()=>at(-18,62,()=>bat(g)))
  }
 })
}
