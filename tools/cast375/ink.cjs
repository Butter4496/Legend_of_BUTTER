// Drawing vocabulary for the G sheets. Coordinates in source pixels.
// Only the packed whole-body cells are loaded by the game.
'use strict'
const ink='5d3340', paper='fffcf2', gold='ffcd70', shade='ca7651', peach='ffe7e1'
const hex=value=>value?'#'+value:'none'
function pen(){
 const out=[]
 const color=(fill,stroke,w)=>' fill="'+hex(fill)+'"'+(stroke?' stroke="'+hex(stroke)+'" stroke-width="'+w+'"':'')
 const p=(fill,d,edge=ink,w=1.48)=>out.push('<path d="'+d+'"'+color(fill,edge,w)+'/>')
 const flat=(fill,d)=>p(fill,d,null)
 const line=(d,edge=ink,w=1.16)=>p(null,d,edge,w)
 function oval(x,y,rx,ry,fill,stroke=null,w=1.28,tilt=0){
  out.push('<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+color(fill,stroke,w)+(tilt?' transform="rotate('+tilt+' '+x+' '+y+')"':'')+'/>')
 }
 const spot=(x,y,r,fill=paper)=>oval(x,y,r,r,fill)
 function at(x,y,draw,angle=0,sx=1,sy=sx){
  out.push('<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+sx+' '+sy+')">')
  draw()
  out.push('</g>')
 }
 function both(draw){
  draw(-1);at(0,0,()=>draw(1),0,-1,1)
 }
 function star(x,y,r,fill=paper,edge=null,a=0){
  at(x,y,()=>p(fill,'M-.5 -6 Q-1 -.8 -6 0 Q-1 .5 0 6 Q1 1 6 .3 Q.5 -.6 -.5 -6Z',edge,1.25),a,r/6)
 }
 function gem(x,y,r,body='a5dbf2',shadow='9a849f',border=ink){
  at(x,y,()=>{
   p(body,'M0 -7L5 0L0 7L-5 0Z',border,1.55)
   flat(shadow,'M-4.4 .1L.3 -1L4.3 .2L0 6Z')
   flat(paper,'M-.3 -5.7L-3.8 -.3L-.3 -1Z')
  },0,r/6)
 }
 function train(x,y,fill,edge=null,s=1,angle=-28){
  at(x,y,()=>{
   oval(0,0,5.6,3,fill,edge,.9,-8);oval(8.4,.4,1.46,1.74,fill,edge,.8)
  },angle,s)
 }
 return {p,flat,line,oval,spot,at,both,star,gem,train,output:()=>out.join('')}
}
function svg(w,h,body,scale=1){
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w*scale+'" height="'+h*scale+'" viewBox="0 0 '+w+' '+h+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
}
module.exports={pen,svg,ink,paper,gold,shade,peach}
