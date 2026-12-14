// Hand-authored shapes from the selected 01 design. All art uses the common
// native foot anchor at (84,200). Paint a full pose for each beat of the gait.
export function paint(c,row,i,hand){
 const ink='#502b2a',soft='#9a5950',hair='#f4bda2',glow='#ffdfc5',mid='#de9c86',deep='#b97566';
 const skin='#fff3e8',rose='#ff9891',gold='#ffd363',honey='#e9993c',white='#fffdf3';
 const side=row===1||row===2,back=row===3,flip=row===2;
 const walk=i>=2&&i<=5,hit=i===7,wind=i===6,rest=i===8,rope=i>=9&&i<13,guard=i>=13&&i<17,dash=i>=17&&i<20,shoot=i>=20;
 const pulse=walk?[1,0,-1,0][i-2]:0,pass=walk&&!pulse;
 const spring=pass?-2:0,lower=hit?7:wind?-4:rest?2:guard?[0,4,-3,1][i-13]:dash?[5,3,6][i-17]:rope?[-2,2,3,-1][i-9]:shoot?[0,-2,1][i-20]:spring;
 const lean=side?(wind?5:hit?-7:rest?-3:dash?-8:guard?[0,5,8,3][i-13]:rope?[5,-6,-3,6][i-9]:shoot?[0,4,2][i-20]:-1):pulse*1.5;
 if(flip){c.translate(168,0);c.scale(-1,1);hand={...hand,x:168-hand.x,angle:-hand.angle};}
 c.lineCap=c.lineJoin='round';
 function path(d,fill,line=ink,w=3.25){
  const p=new Path2D(d);
  if(fill){c.fillStyle=fill;c.fill(p);}
  if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p);}
  return p;
 }
 function oval(x,y,w,h,fill,line=null,weight=2.6,rot=0){
  c.beginPath();c.ellipse(x,y,w,h,rot,0,Math.PI*2);
  if(fill){c.fillStyle=fill;c.fill();}
  if(line){c.strokeStyle=line;c.lineWidth=weight;c.stroke();}
 }
 function at(x,y,angle,sx,sy,fn){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(sx,sy);fn();c.restore();
 }
 function bow(x,y,size,angle=0){
  at(x,y,angle,size,size,()=>{
   for(const sign of [-1,1])at(0,0,0,sign,1,()=>{
    path('M0 -2 Q15 -17 15 -1 Q16 12 1 3Z',gold,ink,2.6);
    path('M3 1Q12 5 14 0Q14 9 3 3',honey,null);
    oval(10,-4,3,1.3,'#fff4bb');
   });
   oval(0,0,3.5,3.7,'#ffbd46',ink,2);oval(-.6,-1.4,1.8,1.1,white);
  });
 }
 function tail(x,y,a){
  at(x,y,a,1,1,()=>{
   path('M-3 1 Q7 -4 13 -1 Q24 3 29 -8 C38 11 17 22 1 10Z',mid);
   path('M2 2 Q8 -2 16 1 Q23 6 29 -5 Q29 12 11 10Z',hair,null);
   path('M16 1Q25 2 28 -5Q32 6 23 11L16 7L20 7Z',glow,null);
  });
 }
 function leg(which){
  const advance=which*pulse;
  const up=pass&&(i===3?which>0:which<0);
  const hip=side?84+(walk?-advance*4:which*3):84+which*8;
  const foot=side?(dash?(which<0?58:109):walk?84-advance*19+which*2:hit||guard?84+which*18:84+which*8):84+which*(hit||guard||dash?16:walk?9:7);
  const raised=dash&&which>0;
  const bottom=up?191:raised?[193,186,190][i-17]:walk&&!side&&advance<0?193:side&&(dash||walk&&pulse||guard||hit)?197:198;
  const top=171+lower*.42;
  const dx=foot-hip,dy=bottom-top;
  at(hip,top,-Math.atan2(dx,dy),1,Math.hypot(dx,dy)/28,()=>{
   const sock=path('M-7 -2L7 -2L6 21Q6 28 0 28Q-7 28 -7 21Z','#86514a',ink,3);
   c.save();c.clip(sock);
   path('M-8 9Q0 12 8 9L8 15Q0 18 -8 15Z',gold,null);
   path('M-9 21Q0 24 9 21V30H-9Z',white,null);
   path('M-9 -2H9V6Q6 9 3 6Q0 10 -3 6Q-7 9 -9 6Z',white,null);
   if(side&&which<0)oval(0,15,20,21,'#7f374a31');
   c.restore();path('M-7 -1V22Q-6 29 1 28Q7 28 6 21L7 -1',null,ink,2.7);
  });
 }
 function hairMass(){
  path('M48 123Q41 134 47 142C46 152 31 153 43 166Q37 178 54 180Q60 188 74 181C83 187 97 184 103 181Q119 184 121 175Q133 173 127 163Q137 154 124 145Q119 136 120 122Z',mid);
  path('M48 141Q51 148 46 153Q37 158 44 165Q43 160 51 157Q48 169 59 169Q52 174 61 181Q55 178 55 174Q47 178 45 171Q56 168 54 154L89 152L118 142Q118 148 126 152Q131 156 127 161Q120 150 117 151Q126 164 116 170Q119 165 115 161Q115 177 98 175Q86 181 65 174L60 164Z',hair,null);
  path('M44 166Q43 162 50 157M57 168Q57 175 65 179M113 155Q117 170 105 173M119 154Q126 161 123 166',null,soft,2.2);
  path('M46 146Q32 147 43 140Q49 133 48 119L117 117Q120 138 129 142Q127 148 117 146Q120 158 108 160Q92 167 80 159Q60 166 52 153Z',hair,ink,2.8);
  path('M46 143Q55 141 54 131Q56 146 46 143M105 157Q116 152 114 138Q119 155 105 157M119 136Q124 143 127 142Q121 147 119 136',mid,null);
  path('M49 149Q54 147 53 141M121 146Q115 143 115 136',null,soft,2.2);
  path('M44 154Q40 158 43 160M124 152L127 156',null,glow,2.3);
 }
 function ear(x,y,sign,angle){
  at(x,y,angle,sign,1,()=>{
   path('M-3 -2Q4 -7 12 -1C19 5 27 2 27 12C25 25 3 22 -3 -2Z',mid);
   path('M-1 -2Q5 -6 13 2C21 7 25 6 25 11Q21 19 9 12Q2 7 -1 -2',hair,null);
   path('M6 0Q12 4 14 7M19 8L21 9',null,glow,3);
  });
 }
 function eye(x,y,sign,scale){
  at(x,y,0,sign*scale,1,()=>{
   if(i===1||hit||i===14||i===21){
    path(hit||i===14?'M-7 -4L6 1L-7 4':'M-6 0Q1 6 8 -1',null,ink,3.1);return;
   }
   oval(0,0,8.4,7.7,white);
   oval(-.7,.6,5.65,6.45,'#b495ca',ink,2.1);
   path('M-5.3 .6Q-.6 -.5 4 .6Q4 6 -.7 6Q-5 6 -5.3 .6','#a4e3ef',null);
   oval(-2.2,-2,1.65,1.45,white);
   path('M-8 -4 Q-1 -12 6 -6Q10 -3 8 2',null,ink,3.3);
   path('M5 -6L8 -10L8 -6L12 -7L9 -2Z',ink,null);
  });
 }
 function cheek(x,y){
  oval(x,y,8,5.1,rose);
  for(let n=-1;n<=1;n++)at(x+n*3,y,.65,1,1,()=>oval(0,0,.7,2.2,'#eb6969'));
 }
 function head(){
  const wave=i===1?.1:walk?[-.1,.08,.15,-.03][i-2]:dash?-.36:wind?-.19:hit?.22:0;
  const f=side?-7:0;
  path('M45 129C39 108 53 91 78 91C106 88 123 102 122 126Q127 143 105 153Q83 149 68 155Q45 154 45 129Z',hair);
  path('M47 117Q52 93 83 93Q110 93 119 116Q111 101 89 105Q65 101 47 117',glow,null);
  if(!back){
   if(side)ear(61,106,-1,.16-wave);
   at(f,0,0,1,1,()=>{
    path(side?'M49 121Q48 126 48 133C40 136 45 146 57 147C73 150 94 152 101 146Q111 140 103 133L103 114L55 111Z':'M56 112L112 112L112 132C120 135 116 146 104 147Q84 150 64 147C51 146 47 136 56 132Z',skin);
    path(side?'M50 129Q45 115 60 106Q90 96 104 108Q120 110 117 131Q110 146 115 150Q97 151 99 134Q108 132 103 117Q99 126 87 119Q67 124 63 118Q57 115 50 129Z':'M48 129Q44 105 76 101Q103 95 117 115L118 142Q110 152 102 152L108 146Q118 136 106 133Q111 124 100 115Q102 123 83 120Q74 122 68 116Q56 121 62 133Q49 136 63 147L66 152Q48 149 48 129',hair,soft,2.2);
    path(side?'M73 112Q73 118 80 120M89 110Q89 118 94 120':'M78 115Q79 120 85 120M100 122L99 111M69 117L69 111',null,soft,1.8);
    path('M64 109Q78 104 94 108Q88 112 82 110L80 112L76 110L72 111Z',glow,null);
    const l=side?57:72,r=side?81:96;
    const focus=wind||dash||guard||i===10||shoot;
    for(const [x,sign] of [[l,-1],[r,1]]){
     at(x,118,0,sign,1,()=>path(focus?'M-6 2L5 -3':'M-5 -1Q0 -6 5 -1',null,ink,2.3));
     eye(x,128,sign,side&&sign<0?.77:1);
    }
    cheek(side?53:62,139);cheek(side?92:106,139);
    at(side?67:84,137,0,1,1,()=>{
     if(i===1||hit||i===14||wind||i===11||shoot)path('M-4 1Q-2 -1 0 1Q3 3 4 0',null,ink,2);
     else{
      path('M-5 -2Q0 1 5 -2Q5 6 0 6Q-5 6 -5 -2Z','#a5454a',ink,1.9);
      oval(0,3.5,3.2,2.1,'#ff8c88');
      path('M2 -.5L4 -1L3 1.5Z',white,null);
     }
    });
   });
   if(side){
    path('M96 129Q103 136 90 137Q87 150 105 152Q99 149 99 143Q118 148 113 123',hair,ink,2.4);
    path('M103 146Q98 143 101 139Q109 134 110 128Q115 143 103 146',mid,null);
   }
  }else{
   path('M48 119Q40 143 63 143Q73 154 87 147Q104 150 110 139Q122 141 120 120',hair,ink,2.6);
   path('M58 122Q58 135 69 136Q76 150 94 141Q82 142 80 135Q93 134 94 118Q88 137 74 132Q62 132 58 122M107 119Q109 145 91 145Q113 146 107 119',mid,null);
   path('M61 119Q62 134 75 135Q79 145 92 143M72 123Q72 138 83 135Q93 132 94 122M63 143Q57 139 57 134',null,soft,2.3);
   path('M63 109Q81 113 100 109Q84 119 63 109',glow,null);
  }
  const ax=84+f;
  path(side?'M48 111Q66 88 102 111':'M53 110Q84 84 115 110',null,ink,5);
  path(side?'M48 111Q66 88 102 111':'M53 110Q84 84 115 110',null,gold,2.4);
  if(!side)ear(60,101,-1,-wave);
  ear(side?96:108,102,1,wave+(side?.16:0));
  at(ax,100,back?-.27:wave*.35,back?-1:1,1,()=>{
   path('M-5 -3C-16 -15 7 -28 13 -13Q1 -18 1 -5Z',hair);
   path('M-6 -9Q-3 -17 6 -16',null,glow,3);
  });
  bow(ax,100,.99,side?.18:0);
  bow(back?54:side?108:116,side?111:108,.65,back?.64:-.55);
 }
 function pouch(){
  oval(0,0,9.8,7.8,'#e6aa89',ink,2.5);
  oval(-8,-4,3.5,5,'#ffcf9e',ink,1.9,.9);oval(8,-4,3.5,5,'#92594a',ink,1.9,-.9);
  oval(-3,-1,1,1.6,ink);oval(3,-1,1,1.6,ink);
  path('M-3 2Q-1 4 0 1Q1 4 3 2',null,ink,1.2);
 }
 function dress(){
  path('M64 166L105 166L107 175Q108 181 99 179Q92 183 85 180Q80 184 74 180Q62 182 62 175Z','#ffc4ae',ink,2.6);
  path('M68 139H99L100 159L109 174Q88 179 59 174Q69 159 68 139Z',gold);
  path('M69 156Q90 158 99 156L103 167Q86 161 63 169Z',honey,null);
  path('M63 169Q82 174 104 169',null,soft,2);
  if(back)return;
  bow(side?75:84,157,.7,-.04);
  oval(side?74:84,150,5.2,5.2,gold,ink,2.1);oval(side?73:83,149,2,1,white);
  const strap=side?'M71 142Q76 163 87 169':'M71 142Q76 156 95 171';
  path(strap,null,ink,6.5);path(strap,null,'#995943',2.8);
  at(side?84:98,172+pulse,pass?.1:0,1,1,pouch);
 }
 function arm(start,x,y){
  const curve='M'+start+' '+(151+lower)+' Q'+((x+start)/2)+' '+(y+1)+' '+x+' '+y;
  path(curve,null,ink,14.5);path(curve,null,skin,9.5);
  oval(start,151+lower,7,6.5,white,ink,2.5,.3);
 }
 function palm(x,y){
  oval(x,y,6.25,6,skin,ink,2.5);
  oval(x-2,y+2,2.3,1.5,'#ffceba');
 }
 const hx=hand.x,hy=hand.y,sx=hx-hand.d*Math.sin(hand.angle),sy=hy+hand.d*Math.cos(hand.angle);
 const grip=wind||hit||rest||guard,cast=rope||shoot||dash;
 const freeX=side?99+9*pulse:111-pulse*3,freeY=side?170+pulse*3:167-pulse*2;
 if(side)tail(108,177+spring,.09+pulse*.26+(dash?-.18:0));
 leg(-1);leg(1);
 if(!back)at(lean+(dash?6:0),lower*.63-1,0,1,1,hairMass);
 at(lean*.45,lower*.57,0,1,1,dress);
 if(grip){
  arm(side?70:68,hx,hy);arm(side?83:99,sx,sy);
 }else{
  arm(side?72:63,hx,hy);arm(side?94:104,freeX,freeY);
 }
 if(back)at(lean,lower*.6-2,0,1,1,hairMass);
 const dip=hit?-.11:wind?.10:dash?-.08:pulse*.02;
 at(84+lean,130+lower,side?dip:dip*.3,1,1,()=>{
  c.translate(-84,-130);head();
 });
 if(back){
  at(83,172,0,.78,.82,()=>tail(0,0,.13+pulse*.7));
  if(hx>114)palm(hx,hy);
 }else{
  if(grip)palm(sx,sy);
  else if(!side||!cast)palm(freeX,freeY);
  palm(hx,hy);
  if(rope){
   at(hx,hy+4,0,1,1,()=>{
    oval(0,0,7,4,null,ink,5);oval(0,0,7,4,null,'#e99051',2.4);
   });
  }
 }
}
