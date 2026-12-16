'use strict'
// A pen and a sheet of paper. Draw in an actor's own coordinates.
// Pose groups accept only translation, rotation or a change of handedness.
// There is no stretch transform, bone hierarchy, sprite part or actor template.
function paper(){
 const marks=[]
 function shape(d,pigment,outline='612f36',width=1.12){
  const stroke=outline?' stroke="#'+outline+'" stroke-width="'+width+'"':''
  marks.push('<path d="'+d+'" fill="'+(pigment?'#'+pigment:'none')+'"'+stroke+'/>')
 }
 function fill(d,pigment){shape(d,pigment,null)}
 function pen(d,pigment='753b39',width=.93){shape(d,null,pigment,width)}
 function spot(x,y,rx,ry,c){
  marks.push('<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#'+c+'"/>')
 }
 function on(x,y,draw,turn=0,reverse=false){
  marks.push('<g transform="translate('+x+' '+y+') rotate('+turn+')'+(reverse?' scale(-1 1)':'')+'">')
  draw()
  marks.push('</g>')
 }
 // Taper a line towards both ends with the widest part at the bend.
 function sweep(x,y,cx,cy,u,v,color='783937',n=1.13){
  const k=n/(Math.hypot(u-x,v-y)||1),a=(v-y)*k,b=(x-u)*k
  fill('M'+x+' '+y+'Q'+(cx+a)+' '+(cy+b)+' '+u+' '+v+' Q'+(cx-a)+' '+(cy-b)+' '+x+' '+y+'Z',color)
 }
 return {shape,fill,pen,spot,on,sweep,art:()=>marks.join('')}
}
function drawing(w,h,marks,res=3){
 return Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*res+'" height="'+h*res+'" viewBox="0 0 '+w+' '+h+'" stroke-linejoin="round" stroke-linecap="round">'+marks+'</svg>')
}
module.exports={paper,drawing}
