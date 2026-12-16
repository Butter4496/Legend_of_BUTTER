'use strict'
// Overlapping locks, tied at the narrow end. The plait gets shorter in
// perspective but the line weight should be close to the surrounding hair.
function plait(g,n,hi,low,edge,band,flipped=false){
 const {at,path,paint}=g
 const y=n*7.8+1.45
 at(0,y,()=>{
  path('M-2 0C-2.1 3.4 -5.35 5.35 -4.62 8.59Q-3.63 8.47 -2.56 7.48Q-.2 10.26 4.89 7.6Q3.61 3.66 2.09 -.05Z',hi,edge,1.22)
  paint('M-1.77 1.83Q-2.32 5.52 -3.53 6.75Q-.98 6.32 -.62 4.39L-.86 8.19Q2.43 8.75 4.11 7.31Q1.6 5.21 1.44 1.52Z',low)
 })
 for(let j=n-1;j>=0;j--){
  const dir=(j+(flipped?1:0))%2===0?-1:1
  const k=1-.058*j
  at(.35*dir,j*7.8,()=>{
   path('M-5.75 -.23Q1.18 5.43 5.21 .29C7.16 3.83 6.09 9.1 .07 11.63C-6.53 9.25 -7.93 4.29 -5.75 -.23Z',hi,edge,1.23)
   paint('M-5.7 2.2C-4.89 5.86 -1.16 8.77 1.99 8.63Q3.8 6.08 5.24 4.38Q4.77 8.56 .11 10.97Q-5.54 8.29 -5.7 2.2Z',low)
   paint('M-4.7 .86Q-.29 2.95 1.74 8.36Q1.23 5.12 -.68 3.83Q2.94 5.27 5.38 1.64Q2.36 2.48 .06 2.1Z',edge+'78')
   paint('M-3.62 3.33Q-1.5 3.65 -.73 5.85Q-2.44 5.12 -3.62 3.33Z','fff4d88e')
  },dir*4,k*dir,k)
 }
 at(0,y,()=>path('M-3.11 -.72Q-.43 -.32 3.02 -1.04L3.16 2.29Q-.02 3.57 -3 2.48Z',band,edge,1.15))
}
// A narrow section turns back over its neighbour. The two strokes taper at
// different heights instead of outlining every strand with an even width.
function wave(g,x,y,angle,w,h,shade,crease,light='fff5dd56'){
 g.at(x,y,()=>{
  g.paint('M.2 0C-1.25 .32 1.24 .67 -.02 .98C1.68 .71 -.64 .32 .2 0Z',shade)
  g.paint('M.29 .08C-.16 .31 1.35 .65 .07 .97C1.48 .69 .01 .26 .29 .08Z',crease)
  g.paint('M-.48 .25C-.71 .54 .48 .71 -.36 1C.16 .68 -.96 .49 -.48 .25Z',light)
 },angle,w,h)
}
module.exports={plait,wave}
