// Measure once per touch. The hit circles stay put even when the pressed
// artwork moves, and pointermove never has to flush layout to find a button.
export function thumbLayout(thumb,buttons){
 const box=thumb.getBoundingClientRect(),targets=[];
 for(const button of buttons){
  if(button.hidden)continue;
  const r=button.getBoundingClientRect(),radius=Math.min(r.width,r.height)/2;
  if(radius>0)targets.push({button,x:r.left+r.width/2,y:r.top+r.height/2,radius});
 }
 return {box,targets};
}

// Measure from the painted edge, so the small dodge button can compete
// fairly with attack. A disabled control keeps its own space while reloading.
function nearest(layout,x,y,margin){
 let best=null,gap=margin;
 for(const target of layout.targets){
  const b=target.button;
  if(b.hidden)continue;
  const distance=Math.hypot(target.x-x,target.y-y)-target.radius;
  if(distance<=gap){gap=distance;best=b;}
 }
 return best;
}
export function thumbTarget(layout,x,y,margin=10){
 const button=nearest(layout,x,y,margin);
 return button&&!button.disabled?button:null;
}

// A tap may land a little wide. Switching an already held action takes a
// deliberate slide into the next button. In particular, a dodge often starts
// under the edge of a thumb and drifts a few pixels towards the current tool.
export function slideTarget(contact,x,y){
 const {layout,button}=contact;
 const dx=x-contact.x,dy=y-contact.y;
 if(button&&Math.hypot(dx,dy)<14)return button;
 const box=layout.box;
 if(x<box.left-20||x>box.right+20||y<box.top-20||y>box.bottom+20)return null;
 const next=nearest(layout,x,y,-4);
 if(next&&next!==button)return next.disabled?null:next;
 // Dodge sits just above and to the left of attack. A short downward
 // flick across the gap is the same input as reaching the attack button.
 if(button?.dataset.command==='dodge'&&dy>=23&&dx>=-dy*.18&&dx<=dy*1.25&&Math.hypot(dx,dy)>=28){
  const attack=layout.targets.find(t=>t.button.dataset.command==='attack')?.button;
  if(attack&&!attack.hidden&&!attack.disabled)return attack;
 }
 return button;
}
