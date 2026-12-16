'use strict'
// Shared pigments for the 120-unit full-body drawings. Opaque, outlined
// masses get a light wash. Overlaid shadow shapes keep their own colour.
const plum='674040',lip='91464a',cream='fff5df',snow='fffaf4',skin='fff2ea',pink='ffb2a7'
const honey='ffdb84',toast='ce7d51'
function mix(a,b,t){
 const rgb=[0,2,4].map(i=>parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t)
 return rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')
}
function wash(c,form){
 if(!c)return 'none'
 if(c.includes('/'))return 'url(#w'+c.replace('/','')+')'
 if(form&&c.length===6)return 'url(#p'+c+')'
 return '#'+c
}
function pen(){
 const out=[]
 const style=(fill,stroke,w)=>' fill="'+wash(fill,stroke)+'"'+(stroke?' stroke="#'+stroke+'" stroke-width="'+w+'"':'')
 function path(d,fill,stroke=plum,w=1.48){
  out.push('<path d="'+d+'"'+style(fill,stroke,w)+'/>')
 }
 const paint=(d,fill)=>path(d,fill,null)
 const line=(d,stroke=plum,w=1.12)=>path(d,null,stroke,w)
 function dot(x,y,rx,ry,fill,edge=null,w=1.3){
  out.push('<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+style(fill,edge,w)+'/>')
 }
 function at(x,y,draw,rotate=0,sx=1,sy=sx){
  out.push('<g transform="translate('+x+' '+y+') rotate('+rotate+') scale('+sx+' '+sy+')">')
  draw()
  out.push('</g>')
 }
 const mirror=draw=>at(0,0,draw,0,-1,1)
 const both=draw=>{draw(-1);mirror(()=>draw(1))}
 function bead(x,y,r,fill=honey,edge=plum){
  dot(x,y,r,r,fill,edge,1.23)
  at(x,y,()=>{
   paint('M-.78 .02Q-.15 .71 .77 -.05C.76 .94 -.76 1 -.78 .02Z','89404342')
   dot(-.24,-.32,.32,.23,'fff8e8ed')
  },0,r)
 }
 // A broken stroke along the crown of a lock. Follow the slope of the
 // hair, keeping the marks opaque on flax and softer on dark colours.
 function glint(x,y,angle=-8,k=1,c='fffbe5a6'){
  at(x,y,()=>{
   paint('M-4 .4C-3.6 -1.3 -1.5 -2.1 -.7 -1.55Q.15 -.5 -1.7 1Q-4.4 2.3 -4 .4Z',c)
   dot(1.62,-.42,1.02,.85,c)
  },angle,k)
 }
 return {path,paint,line,dot,bead,at,mirror,both,glint,result:()=>out.join('')}
}
function drawing(w,h,data,scale=4){
 let tones=''
 const seen=new Set()
 for(const [,id]of data.matchAll(/url\(#(w[a-f0-9]{12}|p[a-f0-9]{6})\)/g)){
  if(seen.has(id))continue
  seen.add(id)
  const a=id.slice(1,7),b=id.slice(7)
  const stops=b?[[0,a],[.25,mix(a,b,.16)],[.7,mix(a,b,.75)],[1,b]]:
   [[0,mix(a,'ffe7c7',.16)],[.32,a],[.6,mix(a,'aa5463',.055)],[1,mix(a,'7e4050',.225)]]
  tones+='<linearGradient id="'+id+'" x1="0" x2="'+(b?0:.21)+'" y1="0" y2="1">'+stops.map(([t,c])=>'<stop offset="'+t+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>'
 }
 return Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*scale+'" height="'+h*scale+'" viewBox="0 0 '+w+' '+h+'" stroke-linejoin="round" stroke-linecap="round"><defs>'+tones+'</defs>'+data+'</svg>')
}
module.exports={pen,drawing,mix,plum,lip,cream,snow,skin,pink,honey,toast}
