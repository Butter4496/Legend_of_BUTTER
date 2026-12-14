// Offline animation cel authoring. Keep the board's whole silhouette, eyes,
// cheeks, bows and bag at one scale. Draw the stride below the shorts and
// the active grip over the costume. Nothing is assembled at runtime.
export function paintPose(c,k,v,row,i,hand){
 const side=row===1||row===2,back=row===3;
 if(row===2){
  c.translate(168,0);c.scale(-1,1);
  hand={...hand,x:168-hand.x,angle:-hand.angle};
 }
 const walk=i>=2&&i<=5,wind=i===6,hit=i===7,recover=i===8;
 const hook=i>=9&&i<=12,block=i>=13&&i<=16,dash=i>=17&&i<=19,shoot=i>=20;
 const two=block||wind||hit||recover;
 const step=walk?[1,0,-1,0][i-2]:0,pass=walk&&!step;
 const body=hand.body;
 const dy=body?body.dip:pass?-2:wind?-4:hit?6:recover?2:hook?[-2,2,3,0][i-9]:block?[0,4,-3,1][i-13]:dash?[4,1,5][i-17]:shoot?[0,-2,1][i-20]:0;
 const dx=body?(side?body.lean:Math.round(body.lean*.38)):side?(wind?3:hit?-7:recover?-3:hook?[2,-7,-4,3][i-9]:block?[0,4,5,1][i-13]:dash?-7:shoot?[0,3,1][i-20]:0):step;
 const angle=body?body.tilt*(side?1:.42):side?(wind?.085:hit?-.15:recover?-.06:dash?-.18:hook?[.04,-.13,-.07,.06][i-9]:block?[0,.04,.13,.06][i-13]:shoot?[0,.055,.015][i-20]:step*.016):step*.024;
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
  const stride=step*sign;
  const raised=pass&&(i===3?sign===1:sign===-1);
  const lunge=two||hook||dash;
  const x=84+sign*(side?4:7)+dx,y=hip+dy-3;
  // On the passing beat, bend the lifted leg back at the knee. Shorter
  // contacts keep the leading boot under the body instead of doing splits.
  const toe=body?84+sign*body.stance*(side?1:.8):side?(dash?(sign<0?59:112):walk?84+sign*1.5-stride*(k?10:12)+(raised?7:0):84+sign*(lunge?16:6)):
   84+sign*(lunge?13:8);
  // The toe corner of a sloping sock sits below its centre.
  const slope=Math.abs(toe-x);
  const floor=raised?(side?194:192):dash&&sign===1?[193,183,191][i-17]:!side&&stride<0?193:199-Math.min(2.5,slope*(k?.16:.11));
  c.save();c.translate(x,y);c.rotate(-Math.atan2(toe-x,floor-y));
  const len=Math.hypot(toe-x,floor-y),base=len-4;
  const d='M-6 -2H6L5.7 '+base+' Q5.5 '+len+' 0 '+len+' Q-5.5 '+len+' -5.7 '+base+'Z';
  fill(d,'#85554e');
  c.save();c.clip(new Path2D(d));
  c.fillStyle='#ffe1a0';c.fillRect(-7,len*.37,14,len*.20);
  if(!k)c.fillRect(-7,len*.69,14,len*.13);
  oval(0,len-1,7,3,'#ffcfca');if(side&&sign<0)fill('M-8 0H8V42H-8Z','#62354430');
  c.restore();line(d,ink,edge);
  oval(0,1,6.7,3.7,'#fff6ee',true);
  c.restore();
 }
 const walkingLegs=walk||i>=6;
 if(walkingLegs){leg(-1);leg(1);}
 const {x:hx,y:hy,angle:a,d}=hand;
 const px=hx-d*Math.sin(a),py=hy+d*Math.cos(a);
 function grip(x,y){
  oval(x,y,6.3,6.25,skin,true);oval(x-1.3,y+2.6,3.7,1.4,'#fbd0bf');
 }
 function reach(x,y,X,Y){
  const elbow=Math.min(9,Math.hypot(X-x,Y-y)*.19);
  const stroke='M'+x+' '+y+' Q'+((X+x)*.5)+' '+((y+Y)*.5+elbow)+' '+X+' '+Y;
  line(stroke,ink,11);line(stroke,skin,7.5);
  const sleeve='M'+x+' '+y+' L'+(x*.73+X*.27)+' '+(y*.73+Y*.27+elbow*.33);
  line(sleeve,ink,13);line(sleeve,'#fff8ef',9);
 }
 if(back&&(two||hook||i<=5)){
  // Both palms close on the same grip before the hair occludes them.
  if(two){reach(72+dx,151+dy,px,py);grip(px,py)}
  reach(103+dx,149+dy,hx,hy);grip(hx,hy);
 }
 c.save();c.translate(84+dx,150+dy);c.rotate(angle);c.translate(-84,-150);
 if(walkingLegs){
  const w=side?(k?15:11):k?16:14;
  const l=84-w,r=84+w;
  const cut=new Path2D();cut.rect(-20,0,230,230);
  cut.rect(l,hip,2*w,48);c.clip(cut,'evenodd');
 }
 c.drawImage(v.tile,v.x,v.y,v.w,v.h);
 if(!back){
  if(body?.dip>=8||i===1||hit||i===14||i===21){
   const eyes=side?k?[[72,127,4.5],[87,127,6.5]]:[[78,123,5]]:k?[[74,127,6.8],[94,127,6.8]]:[[75,122,6.4],[94,122,6.4]];
   for(const [x,y,r] of eyes){
    oval(x,y,r,6.9,'#fff4ed');
    line('M'+(x-r*.76)+' '+y+' q'+(r*.78)+' '+(i===1?4:-4)+' '+(r*1.5)+' 0',ink,2.2);
   }
  }
  // Let a raised arm clear the tunic, retaining the original sleeve cap.
  if(i>=6){
   if(side){
    const path=k?'M89 152Q94 152 99 154L109 161L108 176L96 176L96 169L90 166Z':
     'M91 153Q97 155 100 151L105 155L106 169L96 169L96 162Z';
    fill(path,k?'#d99b87':'#dda99a');
    line(k?'M98 155Q100 167 106 171':'M98 155Q99 163 104 166','#c38478',1.7);
   }else for(const sign of [-1,1]){
    if(!two&&sign===1)continue;
    c.save();c.translate(84,0);c.scale(sign,1);
    fill(k?'M12 156L18 152L29 164L28 173L18 175L16 168Z':'M11 153L18 151L26 162L25 170L16 169Z',k?'#da9d89':'#dda99a');
    c.restore();
   }
  }
 }
 c.restore();
 if(back)return;
 if(two||hook||dash||shoot){
  if(side&&two)reach(71+dx,151+dy,hx,hy);
  if(side)reach((hook||block?83:89)+dx,153+dy,two?px:hx,two?py:hy);
  else{
   reach(69+dx,152+dy,hx,hy);
   if(two)reach(99+dx,152+dy,px,py);
  }
  if(two)grip(px,py);
  if(hook){oval(hx,hy+4,7,5,'#e5ae67',true);oval(hx,hy+4,4.5,2.5,'#895645')}
  grip(hx,hy);
 }else if(side){
  // The near hand is on the bag. The lead hand comes out from behind
  // the apron, with the opposite stride to the advancing foot.
  reach(72,156+dy,hx,hy);grip(hx,hy);
 }
}
