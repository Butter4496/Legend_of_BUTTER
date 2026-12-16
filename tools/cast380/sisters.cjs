'use strict'
const {stage,shoes,hand}=require('./stage.cjs')
const {cheeks,lip,smile}=require('./portrait.cjs')
const pale='fff7ee/ffe2e2',ink='51323b',skin='fff3e9'
const atelier={
 maison:{hair:'61474d/311e2e',fall:'342334/bf4956',shadow:'281c2c',light:'ffe0b5ae',cloth:'442738/98384c',hem:'f37862',tilt:-5,step:7.51},
 sari:{hair:'759682/335859',fall:'375057/8ab4a1',shadow:'29414b',light:'fff7c6b6',cloth:'fffaf3/cee9e7',hem:'68aaa9',tilt:3.5,step:9.1},
 veroo:{hair:'45435e/24223c',fall:'292538/746789',shadow:'21182c',light:'bcb5ef8c',cloth:'27213b/48405e',hem:'9f6881',tilt:-2,step:8.1}
}
function clip(g,x,y,r,k=1){
 const {path,paint,line,at}=g
 at(x,y,()=>{
  path('M-9 1C-13 -5 -9 -13 -.8 -13Q11 -13 11 -3L10 .24Q14 5 11 8.7Q9 10.5 7 9.73Q6 13 2.44 11Q.21 13.47 -2.85 10Q-8 8 -9 1Z',pale,ink,1.35)
  paint('M-9 -.7Q-5 6 1 5L3 9Q4 11 5 9L10 7Q13 2.9 11 8Q9 10 7 8Q4 12 2 10Q-2 14 -9 -.7Z','edbeb8')
  path('M-5.91 -4Q-1.52 -8 3.76 -7Q6.49 2 -.12 2Q-4.64 2 -5.91 -4Z','381828',ink,1.07)
  line('M2.44 10.65L1 7M7.26 9.67L5.21 6.17',ink,1.11)
 },r,k)
}
function drape(g,s,c){
 const {at,path,paint,line}=g,{side,back}=s
 at(side?10:0,0,()=>{
  path(s.id==='maison'?'M-29 37Q-32 13 1 12Q31 12 29 37C33 58 50 93 33 105Q16 98 4 104C-12 110 -34 107 -37 95Q-42 79 -29 37Z':
   s.id==='sari'?'M-32 41Q-31 7 5 12Q30 15 30 41Q29 57 44 75C48 86 42 103 33 106Q35 97 32 96Q28 106 21 108Q22 101 18 99Q13 107 -1 103L-30 104L-28 95L-35 100C-46 83 -31 63 -32 41Z':
    'M-28 30Q-14 -1 17 14Q32 22 31 39Q31 63 40 86Q44 96 27 101L23 98Q7 105 -7 101Q-37 106 -42 84Q-30 61 -28 30Z',
   c.fall,ink,1.67)
  paint('M-28 43Q-31 59 -29 83Q-35 95 -26 99Q-19 95 -19 86Q-12 100 -6 93L11 90Q18 98 24 99Q18 82 27 72Q30 61 24 37Z',c.shadow+'ae')
  line('M-30 62Q-36 75 -34 85M27 51Q37 82 32 93',c.light,1.13)
  if(back){
   path('M-29 36Q-25 12 -3 10Q22 8 32 32Q24 61 27 79Q31 89 22 97Q11 101 5 99Q-14 104 -25 96Q-28 90 -24 80Z',c.hair.split('/')[0]+'/'+c.fall.split('/')[1],ink,1.18)
   paint('M-29 38Q-21 58 -19 42Q-16 73 -13 89L-17 97Q-21 79 -23 74ZM-7 29Q-5 57 3 57L13 45Q10 72 8 94L6 77Q5 94 -3 96Q4 77 -7 29Z',c.shadow+'92')
   line('M-17 32Q-10 56 -12 69M18 40Q16 84 19 89',c.shadow,1.11)
  }
 },s.blink?-1:s.mix(1,s.id==='sari'?-4:4),side?.83:1,1)
}
function locks(g,s,c){
 const {at,path,paint,line,glint}=g,{back,side,id}=s
 if(!back){
  if(side){
   path('M-36 46Q-38 35 -32 27Q-24 10 -5 10Q27 9 30 42Q34 65 17 72L-1 63Q4 51 -7 37Q-2 69 -20 73Q-14 67 -17 55L-17 43Q-23 47 -30 45L-29 48Z',c.hair,ink)
   paint('M-36 42Q-28 44 -22 39L-24 35Q-22 41 -15 39Q-11 49 -17 71Q-16 64 -18 43L-31 45L-31 47L-36 45ZM5 45Q12 68 24 58Q12 75 3 63Z',c.shadow)
   line('M-28 33Q-29 39 -23 43M-7 28Q2 38 1 48M18 41Q22 55 17 61',c.shadow,1.25)
  }else{
   path('M-28 48Q-38 34 -26 20C-14 6 13 6 26 21Q37 33 29 59Q27 74 17 76Q23 66 20 59Q21 44 14 44L2 45L-1 42L2 46Q-8 47 -14 44L-13 46Q-25 43 -27 52Q-27 67 -18 74Q-34 73 -31 50Z',c.hair,ink)
   paint('M-28 46Q-30 37 -21 39L-12 44Q-17 40 -15 31Q-8 43 1 44Q-6 39 -6 32Q-1 39 7 41L20 42Q28 54 19 74Q24 59 18 45L1 45L-2 43L.21 46Q-10 45 -13 43L-12 46Q-25 43 -27 51Z',c.shadow)
   line('M-24 35Q-24 41 -19 43M-13 29Q-12 36 -9 40M-2 31Q0 39 10 41M24 41Q27 57 23 65',c.shadow,1.08)
  }
 }
 at(side?-6:0,10,()=>{
  path(id==='maison'?'M-2 1Q-5 -3 2 -8Q-.16 -4 1 .22':id==='sari'?'M-2 1Q-1 -11 12 -6Q3 -6 1 .71':'M-2 1C-3 -6 4 -9 9 -5Q1 -6 1 .14',c.hair,ink,1.36)
 })
 glint(side?-24:-20,23,-38,2.14,c.light)
 glint(side?-6:1,19,5,.75,c.light)
 if(!back)clip(g,side?3:22,22,side?16:6,id==='maison'?1.08:.99)
}
function frock(g,s,c){
 const {path,line,paint,at}=g
 const paleDress=s.id==='sari'
 path('M-12 56Q0 56 13 56L12 72Q16 79 27 97Q12 100 4 99Q-16 105 -30 97Q-10 71 -12 56Z',c.cloth,ink)
 paint('M-6 75L-7 89L-16 99L-24 97ZM9 79L19 96L13 96Z',c.shadow+'38')
 line('M-27 95Q-13 103 24 95',c.hem,1.69)
 if(s.id==='maison')line('M-11 81Q-15 95 -24 98',ink,1.13)
 if(s.back)return
 at(s.side?-11:-1,62,()=>{
  path('M-10 -6Q-10 4 -2 6Q8 6 10 -6Z',paleDress?'b6d7cd':pale,ink,1.19)
  if(!paleDress)path('M-9 -1Q-5 6 0 4Q5 6 10 -1L10 11Q2 13 -2 10L-10 13Z',c.cloth,ink,1.22)
  g.bead(.01,4,2.48,c.hem)
 })
 if(paleDress){
  path('M-12.6 73Q0 77 12 72L13 75Q0 81 -13 76Z',c.hem,ink,1.08)
  line('M-2.8 75Q2 83 12 91','fffdee',1.42)
 }
}
// The dialogue calls for Maison to hold the seam, Sari to trim it,
// and Veroo to keep the treadle down. Each keeps her own working pose.
function hold(g,x,y,a,b,wrap,material){
 const length=Math.hypot(x-a,y-b)
 g.at(x,y,()=>{
  g.path('M-4 -1Q0 -6 4 -1Q5 16 3 23L-3 23Q-5 6 -4 -1Z',material,ink,1.21)
  if(wrap){
   g.path('M-5 -1L4 -5L4 5L-4 10Z',pale,ink,1.05)
   g.line('M-4 5L4 1M-4 1L3 5',ink,.98)
  }
  g.path('M-4 16Q0 17 4 16L4 21Q1 23 -4 21Z',wrap?'896073':'bfdddb',ink,1.09)
 },Math.atan2(x-a,b-y)*180/Math.PI,1,length/23)
 hand(g,a,b,0)
}
function shears(g,x,y,s){
 const {path,dot,at}=g
 at(x,y,()=>{
  for(let k of [-1,1])at(0,0,()=>{
   path('M-1.57 5L-2 -11L1 -19Q3 -18 1.9 5Z','fff4d5/b67c60',ink,1.09)
   dot(.06,9,2.9,4.21,null,ink,2.61)
   dot(.06,9,2.9,4.21,null,'ffce7a',1.01)
  },k*(s.mix(23,6)))
  g.bead(0,.35,2.34)
 },s.side?s.mix(-58,-64):s.mix(37,-70))
}
function cord(g,s,c){
 const {line,path,at}=g
 at(s.side?-25:s.mix(21,4),s.mix(81,73),()=>{
  line('M-3 -2Q10 10 2 14Q-4 18 -7 11M-5 0Q-16 4 -9 10Q-5 14 2 10',ink,2.13)
  line('M-3 -2Q10 10 2 14Q-4 18 -7 11M-5 0Q-16 4 -9 10Q-5 14 2 10',c.hem,.96)
  path('M-11 3L-2 5L-4 14L-14 12Z',pale,ink,1.17)
  path('M-10 4L-3 6L-5 13L-12 10Z','de928b',ink,.87)
  line('M-9 6L-5 8M-10 8L-6 10','ffe5be',1.14)
 },s.mix(4,-8))
}
module.exports=function weaver(g,s){
 const {id,side,back,gesture,blink}=s
 const c=atelier[id],a=id==='maison',b=id==='sari'
 const {head,torso,cloth}=stage(g,s,{tilt:s.mix(c.tilt,-c.tilt),lean:s.mix(a?-2:1.45,1.63),sink:3.5})
 shoes(g,s,{stocking:b?'fff3ef':c.cloth,trim:b?'72a49e':c.hem,shoe:b?'f7ffeb':c.shadow,gap:c.step,offset:a?-1.31:b?2:0,heel:b?1.73:.41,buckle:true})
 if(!back)head(()=>drape(g,s,c))
 cloth(()=>frock(g,s,c))
 const seam=a&&gesture
 const x=b?(side?s.mix(-35,-31):s.mix(31,13)):side?s.mix(a?-18:-27,-26):s.mix(22,a?9:4)
 const y=b?s.mix(side?78:73,81):s.mix(85,75)
 torso(()=>{
  if(!side){
   if(seam||(!a&&gesture)){
    hold(g,-14,65,b?-13:-8,b?82:77,!b,skin)
   }else if(!a){
    hold(g,-12,63,b?-24:-14,b?80:72,!b,skin)
   }
   if(!a&&!b&&!gesture)g.line('M-21 68L-15 67',ink,1.1)
  }
  if(!a&&!b)cord(g,s,c)
  if(!b&&(!a||!side||seam))hold(g,side?-1:13,64,x,y,true,skin)
  if(seam){
   g.path('M-4 74Q5 71 12 75L11 86L5 83Q-4 86 -8 83Z',pale,ink,1.2)
   g.line('M-5 77L.1 77M2 77L7 78M7 80L10 80',c.hem,1.43)
  }
 })
 head(()=>{
  if(back)drape(g,s,c)
  else cheeks(g,s,{x:-3.88,rose:a?'ff998f':b?'ffb0a2':'ffaaa1',eyeY:45},null,()=>{
   if(gesture&&!b&&!a)g.line('M-3 .62Q0 -2 3 .75',lip,1.43)
   else if(gesture||a&&!blink)smile(g,b?1.11:a?.92:.82)
   else g.line(blink?'M-2.76 -.4Q-.42 1.9 2.07 -.4':'M-3.22 .11Q-.62 2.27 3.9 -1.16',lip,1.37)
  })
  locks(g,s,c)
 })
 if(b&&!back){
  hold(g,side?-5:13,65,x,y,false,skin)
  shears(g,x,y-7,s)
  hand(g,x,y,-27)
 }
 if(a&&!back&&!seam){
  if(s.reach){
   hold(g,side?-6:-14,65,side?-26:-13,64,true,skin)
   return
  }
  if(side)g.path('M-6 61Q-16 64 -25 70L-27 77Q-22 80 -4 68Z',skin,ink,1.22)
  g.at(side?-14:0,0,()=>{
   g.path('M-18 57L-11 59L-12 73Q-16 80 -21 75Q-23 70 -18 57Z',skin,ink,1.23)
   hand(g,-15,56,26,skin,1.12)
  })
 }
}
