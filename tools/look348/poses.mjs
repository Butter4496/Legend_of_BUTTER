// Offline animation cel authoring. Keep the board's whole silhouette, eyes,
// cheeks, bows and bag at one scale. Draw the stride below the shorts and
// the active grip over the costume. Nothing is assembled at runtime.
export function paintPose(c,k,v,row,i,hand){
 const side=row===1||row===2,back=row===3;
 if(row===2){
  c.translate(168,0);c.scale(-1,1);
  hand={...hand,x:168-hand.x,angle:-hand.angle};
 }
 const {walk,arms}=hand;
 if((i>=2&&i<=5)!==!!walk)throw Error('Missing or mismatched walking pose '+i);
 const wind=i===6,hit=i===7,recover=i===8;
 const hook=i>=9&&i<=12,block=i>=13&&i<=16,dash=i>=17&&i<=19,shoot=i>=20;
 const two=block||wind||hit||recover;
 const body=hand.body;
 const dy=walk?walk.y:body?body.dip:wind?-4:hit?6:recover?2:hook?[-2,2,3,0][i-9]:block?[0,4,-3,1][i-13]:dash?[4,1,5][i-17]:shoot?[0,-2,1][i-20]:0;
 const dx=walk?walk.x:body?(side?body.lean:Math.round(body.lean*.38)):side?(wind?3:hit?-7:recover?-3:hook?[2,-7,-4,3][i-9]:block?[0,4,5,1][i-13]:dash?-7:shoot?[0,3,1][i-20]:0):0;
 const angle=walk?walk.tilt:body?body.tilt*(side?1:.42):side?(wind?.085:hit?-.15:recover?-.06:dash?-.18:hook?[.04,-.13,-.07,.06][i-9]:block?[0,.04,.13,.06][i-13]:shoot?[0,.055,.015][i-20]:0):0;
 const ink=k?'#4a2629':'#673634',skin='#ffede4',edge=k?2.3:1.8;
 const line=(d,color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(d));};
 const fill=(d,color)=>{c.fillStyle=color;c.fill(new Path2D(d));};
 const oval=(x,y,rx,ry,color,outline=false)=>{
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();
  if(outline){c.strokeStyle=ink;c.lineWidth=edge;c.stroke()}
 };
 c.lineJoin=c.lineCap='round';
 const hip=k?182:177;
 function leg(sign){
  const lunge=two||hook||dash;
  // At the side both thighs start under the same seam. Separating
  // their roots as in the front view makes crossed legs on every other step.
  const x=84+sign*(side?(walk?4-3.3*walk.weight:4):7)+dx,y=hip+dy-3;
  let toe=84+sign*(side?(lunge?16:6):(lunge?13:8)),lift=0,bend=0;
  if(body)toe=84+sign*body.stance*(side?1:.8);
  else if(walk){
   // A planted boot rolls backwards. The heel tucks under the skirt
   // before the bent knee opens. Opposite feet are half a cycle apart.
   const n=(walk.n+(sign<0?8:0))%16,w=walk.weight;
   const travel=[-1,-.8,-.55,-.27,0,.27,.55,.8,1,1.07,.96,.64,.14,-.4,-.82,-1.03][n];
   const heel=[0,0,0,0,0,0,0,0,0,3.8,8.2,11.6,12.8,11.3,7.5,2.9][n];
   const idle=84+sign*(side?6:8);
   const active=side?84+sign*.7+travel*(k?12.4:14.2):84+sign*(8+.8*Math.sin(n*Math.PI/8));
   toe=idle+(active-idle)*w;
   lift=heel*w;
   // The support knee yields on contact. The free knee leads its
   // heel forward so the leg folds instead of shortening in a straight line.
   const knee=[2.3,4.8,5.2,3.2,1.2,0,0,.6,1.2,3.2,6,8,9,7,4.4,2.3][n];
   bend=side?-knee*w:sign*heel*.22*w;
  }else if(dash&&side)toe=sign<0?59:112;
  const slope=Math.abs(toe-x);
  const floor=dash&&sign===1?[193,183,191][i-17]:199-Math.min(2.5,slope*(k?.16:.11))-lift;
  c.save();c.translate(x,y);c.rotate(-Math.atan2(toe-x,floor-y));
  const len=Math.hypot(toe-x,floor-y),base=len-4;
  const d=bend?`M-6 -2H6 Q${6+bend} ${len*.45} 5.7 ${base} Q5.5 ${len} 0 ${len} Q-5.5 ${len} -5.7 ${base} Q${-6+bend} ${len*.45} -6 -2Z`:'M-6 -2H6L5.7 '+base+' Q5.5 '+len+' 0 '+len+' Q-5.5 '+len+' -5.7 '+base+'Z';
  fill(d,'#85554e');
  c.save();c.clip(new Path2D(d));
  c.fillStyle='#ffe1a0';c.fillRect(-7+bend*.5,len*.37,14,len*.20);
  if(!k)c.fillRect(-7+bend*.4,len*.69,14,len*.13);
  oval(0,len-1,7,3,'#ffcfca');if(side&&sign<0)fill('M-8 0H8V42H-8Z','#62354430');
  c.restore();line(d,ink,edge);
  oval(0,1,6.7,3.7,'#fff6ee',true);
  c.restore();
 }
 const walkingLegs=walk||i>=6;
 if(walkingLegs){leg(-1);leg(1);}
 const {x:hx,y:hy,angle:a,d}=hand;
 const px=hx-d*Math.sin(a),py=hy+d*Math.cos(a);
 // Work in sleeve space. The back arm disappears behind the dress, and
 // the near sleeve overlaps both wrists as the shoulders turn into the cut.
 function grip(x,y,far=false){
  oval(x,y,5.15,5.05,far?'#ffe5dd':skin,true);
  oval(x-.7,y+2.2,3.1,1.25,'#fbd0bf');
 }
 function sleeve(x,y,X,Y,far=false){
  const span=Math.hypot(X-x,Y-y);
  if(span>25)throw Error('Grip outside sleeve reach: '+[row,i,x,y,X,Y,span]);
  c.save();c.translate(x,y);c.rotate(Math.atan2(Y-y,X-x));
  const bend=Math.sign(X-x)*Math.min(5,(26-span)*.52);
  const end=span-2;
  const forearm='M2 -4 Q'+(span*.52)+' '+(bend-4)+' '+end+' -3.6 L'+end+' 3.6 Q'+(span*.54)+' '+(bend+5)+' 2 4Z';
  const cuff='M-3 -4 Q0 -6.6 8 -6 L9 5 Q2 7 -3 4 Q-6 0 -3 -4Z';
  fill(forearm,far?'#f6d6ce':'#fff3eb');line(forearm,ink,edge);
  fill(cuff,far?'#f2d7d1':'#fff9f3');line(cuff,ink,edge);
  c.restore();
 }
 // The back view keeps the same small grip under the hair; the hand
 // can peek out at the edge on a wide cut, never a dangling forearm.
 function walkingArm({sx,sy,x,y},far){
  const length=Math.hypot(x-sx,y-sy);
  if(length>20)throw Error('Walking arm out of range: '+[row,i,length]);
  // A small tapered glove and flared cuff match the original idle outfit.
  c.save();c.translate(sx,sy);c.rotate(Math.atan2(sx-x,y-sy));
  // Elbow leads the wrist forward and folds back towards the waist.
  const bend=side?Math.max(1.2,3+(sx-x)*.12):Math.sign(sx-84)*(1.8+1.6*walk.weight);
  const glove=`M-3.7 3 Q${-3.6+bend} 9 -4 ${length-1}
   C-5 ${length+4.8} 5 ${length+4.8} 4 ${length-1}
   Q${3.8+bend} 9 3.7 3Z`;
  const cuff='M-4 -2Q0 -6 4 -2L6 4Q0 6 -6 5Z';
  fill(glove,far?'#f7ded2':'#fff4ec');line(glove,ink,edge*.87);
  fill(cuff,far?'#fceae1':'#fff9f3');line(cuff,ink,edge*.9);
  c.restore();
 }
 if(walk&&(side&&!k||back))walkingArm(arms[0],true);
 if(walk&&back)walkingArm(arms[1],true);
 if(!walk&&back&&i<17){
  grip(hx,hy,true);
  if(two)grip(px,py,true);
 }
 if(side&&two)sleeve(73+dx,152+dy,hx,hy,true);
 c.save();c.translate(84+dx,150+dy);c.rotate(angle);c.translate(-84,-150);
 if(walkingLegs){
  const w=side?(k?15:11):k?16:14;
  const l=84-w,r=84+w+(walk&&side&&!k?2:0);
  const cut=new Path2D();cut.rect(-20,0,230,230);
  cut.rect(l,hip,r-l,48);c.clip(cut,'evenodd');
 }
 if(side&&!k&&walkingLegs){
  // Clip the small, resting fingers on the far side at the apron seam.
  const cut=new Path2D('M0 157 H74 L69 168 V172 H0Z');
  cut.rect(-20,0,230,230);c.clip(cut,'evenodd');
 }
 // Leave the bow and head intact. Only the curl above its root changes
 // contour, springing back a little later than the landing.
 if(walk){
  const root=back?(k?89:86):side?(k?89:90):82;
  const base=back?(k?92:91):side?88:k?90:87;
  c.save();
  const trim=new Path2D();trim.rect(-20,0,230,230);
  trim.rect(back?root-18:root-6,65,24,base-65);
  c.clip(trim,'evenodd');
  c.drawImage(v.tile,v.x,v.y,v.w,v.h);
  c.restore();
  c.save();c.translate(root,base);
  if(back)c.scale(-1,1);
  const phase=walk.n*Math.PI/4;
  const bounce=walk.weight*Math.cos(phase-2.2);
  const tip=(k?14:11)+1.6*bounce;
  const high=(k?13:10)+2.25*bounce;
  const d=`M-2 1 C-8 ${-high*.67} 5 ${-high*1.3} ${tip} ${4-high}
   C${tip-4} ${1-high} 2 ${4-high} 2 1`;
  fill(d,k?'#f4c5b0':'#f5cebd');line(d,ink,edge*.91);
  line(`M-1 -3 Q0 ${3-high} 5 ${2-high}`,'#ffe8ca',1.35);
  c.restore();
 }else c.drawImage(v.tile,v.x,v.y,v.w,v.h);
 if(!back){
  if(walk?.weight>.3){
   const easing=walk.weight<.5;
   // The eyes smile above the board's open mouth. The far eye is
   // foreshortened in K's three-quarter view and hidden in G's profile.
   const eyes=side?k?[[71.5,127,4.2],[87,127,6.6]]:[[78,123,5.4]]:
    k?[[74,127,7],[94,127,7]]:[[75,122,6.9],[94,122,6.9]];
   for(const [x,y,r] of eyes){
    c.save();c.translate(x,y);
    c.scale(r/7,1);
    fill('M-7.5 1 Q-8 -7 0 -7 Q8 -7 7.5 1 Q7 8 0 7 Q-7 8 -7.5 1','#fff3e9');
    if(easing){
     // A half-open lid bridges the smiling squint and the idle eyes.
     oval(0,1.4,4.25,2.45,k?'#95649b':'#ac7396');
     oval(0,2.7,3.45,1.2,'#9ad8e8');
     line('M-5.4 .5 Q-.2 -2.4 5.4 .5',ink,2.2);
    }else line('M-5.6 1.7 C-4.1 -3.9 3.7 -4.3 5.6 1.4',ink,k?2.95:2.65);
    c.restore();
   }
   const cheeks=side?k?[[66,133,3.5],[97,134,5.9]]:[[87,130,6.2]]:
    k?[[67,134,5.4],[101,134,5.4]]:[[68,129,5.5],[100,129,5.5]];
   for(const [x,y,r] of cheeks){
    oval(x,y,r,3.4,easing?'#ff8a8338':'#ff8a8390');
    if(!easing&&r>4)line('M'+(x-1.5)+' '+(y-.7)+' l-.8 1.4 m3.6 -1.4 l-.8 1.4','#ffddd4',.95);
   }
  }else if(body?.dip>=8||i===1||hit||i===14||i===21){
   const eyes=side?k?[[72,127,4.5],[87,127,6.5]]:[[78,123,5]]:k?[[74,127,6.8],[94,127,6.8]]:[[75,122,6.4],[94,122,6.4]];
   for(const [x,y,r] of eyes){
    oval(x,y,r,6.9,'#fff4ed');
    line('M'+(x-r*.76)+' '+y+' q'+(r*.78)+' '+(i===1?4:-4)+' '+(r*1.5)+' 0',ink,2.2);
   }
  }
  if(walkingLegs){
   // Reveal the hair behind the relaxed sleeve. Keep the strap, little
   // pouch and the scalloped edge of the skirt intact.
   if(side){
    if(k){
     fill('M59 164Q65 159 69 152L73 151L64 171L59 171Z','#d79482');
     line('M73 151Q67 162 63 173',ink,2);
    }else line('M74 157L69 168L69 170',ink,1.8);
    fill(k?'M86 146 Q98 146 107 158 L111 170 Q106 175 100 173 L98 165 L89 159Z':
     'M86 142 Q98 142 104 156 L107 168 Q103 172 99 170 L96 162 L88 158Z',k?'#e0a08d':'#e3b1a2');
    line(k?'M97 149 Q97 165 107 172':'M96 145 Q98 164 104 167','#c38478',1.6);
    line(k?'M86 147 Q90 154 90 161 Q101 163 99 173':'M85 143 Q89 151 89 159 Q97 160 97 171',ink,edge);
   }else for(const sign of [-1,1]){
    if(!two&&!walk&&sign===1)continue;
    c.save();c.translate(84,0);c.scale(sign,1);
    fill(k?'M10 147Q20 148 30 165L29 173L21 174L13 164Z':'M9 142Q18 142 28 162L26 170L17 170L13 162Z',k?'#da9d89':'#dda99a');
    line(k?'M10 147L13 159 Q18 164 21 173':'M9 142L12 155 Q16 161 19 168',ink,edge);
    c.restore();
   }
  }
 }
 c.restore();
 if(back)return;
 if(walk){
  // K's far curl hangs in front of the shoulder. Reveal the sleeve
  // only on the outer side of the apron and let it tuck away on return.
  if(side&&k){
   c.save();
   c.clip(new Path2D('M0 149 H71 L62 169 V174 H0Z'));
   walkingArm(arms[0],true);c.restore();
  }else if(!side)walkingArm(arms[0],false);
  walkingArm(arms[1],false);
  return;
 }
 if(i<6)return;
 if(side){
  // In profile the visible shoulder rolls forward. The far fist peeks
  // out just above the near one. Never paint a second full arm across it.
  sleeve(81+dx,153+dy,two?px:hx,two?py:hy);
 }else{
  sleeve(71+dx,153+dy,hx,hy);
  if(two)sleeve(93+dx,153+dy,px,py);
 }
 if(hook){oval(hx,hy+4,6,5,'#e5ae67',true);oval(hx,hy+4,3.8,2.5,'#895645')}
 grip(hx,hy,side&&two);
 if(two)grip(px,py);
}
