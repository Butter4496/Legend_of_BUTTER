'use strict'
// Coordinates are at Butter G's native scale. Feet at 120, origin on the
// vertical axis through the heels. All transforms are baked into whole cels.
const plum='6a3b39',lip='904a47',cream='fff6ee',snow='fffaf4',skin='fff2ea',pink='ffb2a7'
const honey='ffdb84',toast='ce7d51'
// A soft wash, never a reflective rim. Keep one shared direction across
// each mass of hair or cloth, independent of the cell's output resolution.
function wash(c){
 if(!c)return 'none'
 if(!c.includes('/'))return '#'+c
 return 'url(#w'+c.replace('/','')+')'
}
function pen(){
 const out=[]
 const style=(fill,stroke,w)=>' fill="'+wash(fill)+'"'+(stroke?' stroke="#'+stroke+'" stroke-width="'+w+'"':'')
 function path(d,fill,stroke=plum,w=1.46){
  out.push('<path d="'+d+'"'+style(fill,stroke,w)+'/>')
 }
 const paint=(d,fill)=>path(d,fill,null)
 const line=(d,stroke=plum,w=1.18)=>path(d,null,stroke,w)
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
  dot(x,y,r,r,fill,edge,1.32)
  dot(x-r*.22,y-r*.35,r*.36,r*.23,cream)
 }
 return {path,paint,line,dot,bead,at,mirror,both,result:()=>out.join('')}
}
function drawing(w,h,data,scale=4){
 let tones=''
 const seen=new Set()
 for(const [,a,b]of data.matchAll(/url\(#w([a-f0-9]{6})([a-f0-9]{6})\)/g)){
  const id='w'+a+b
  if(seen.has(id))continue
  seen.add(id)
  tones+='<linearGradient id="'+id+'" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#'+a+'"/><stop offset="1" stop-color="#'+b+'"/></linearGradient>'
 }
 return Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*scale+'" height="'+h*scale+'" viewBox="0 0 '+w+' '+h+'" stroke-linejoin="round" stroke-linecap="round"><defs>'+tones+'</defs>'+data+'</svg>')
}
module.exports={pen,drawing,plum,lip,cream,snow,skin,pink,honey,toast}
