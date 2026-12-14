import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {strata,ledges} from './worldtree-strata.js?v=petal334';
import {masonryDepth} from './worldtree-room-backdrop.js?v=petal334';
import {environmentHeritage,environmentProp} from './worldtree-environment-art.js?v=petal334';
import {materialFill,materialPattern,terrainEdge} from './worldtree-environment-tiles.js?v=petal334';
import {OBJECT_EDGE} from './worldtree-object-ink.js?v=round333';
import {rect,stroke,polygon,sample,banks,bankRim,sideDoor} from './worldtree-fieldcraft-art.js?v=petal334';
import {bowShelf,compassOpening} from './worldtree-neti.js?v=home100';
import {restingBow} from './worldtree-relic-art.js?v=petal334';

const T=32,ink='#554846',beam='#82634e',honey='#cfaa78';
const timber={floor:'#ad916f',edge:'#534c4a',stone:'#9b7b5f',shade:'#423e3d',light:'#c8a578'};
function oval(c,x,y,rx,ry,fill,outline){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
 if(outline){c.strokeStyle=outline;c.lineWidth=OBJECT_EDGE;c.lineJoin='round';c.stroke();}
}
// Planks and the north wall continue underneath the solid cupboard.
const floor=(map,x,y)=>map.tiles[y]?.[x]==='.'||map.id==='netiStore'&&x===bowShelf.x&&y===bowShelf.y-1;
function cave(c,map,art){
 strata(c,art,map,'moss');
 const shape=banks(c,map,(x,y)=>floor(map,x,y),{dark:'#534e44',rock:'#8b8168',lip:'#b3a582'},10);
 c.save();c.clip(shape.clip);rect(c,0,0,800,544,'#a39d81');
 const material=materialFill(c,art,'cavern');
 if(!material)for(let y=8;y<544;y+=17)for(let x=3;x<800;x+=22){
  const n=sample(x,y),xx=x+n%10,yy=y+(n>>>6)%8;
  if(n%4!==0)continue;
  polygon(c,[[xx-5,yy],[xx-2,yy-3],[xx+3,yy-3],[xx+6,yy-1],[xx+5,yy+1],[xx,yy+2]],'#979378');
  rect(c,xx-2,yy-3,4,1,'#b7b093');
 }
 const trail=[[108,333],[174,333],[231,327],[278,318],[319,312],[357,303],[399,290],[429,270],[432,251]];
 const branch=[[401,304],[451,329],[508,336],[560,336],[623,336],[624,298],[624,273]];
 terrainEdge(c,art,'haul',q=>{stroke(q,trail,'black',40);stroke(q,branch,'black',22);});
 c.restore();bankRim(c,shape,'#ffc478');ledges(c,map,art,'basalt');
}
function logWall(c,x,y,n){
 rect(c,x,y-36,T,37,ink);
 for(let j=0;j<4;j++){
  const yy=y-34+j*8;rect(c,x,yy,32,7,['#98494c','#a94f44','#a15941'][(n+j)%3]);
  rect(c,x,yy+1,32,1,'#e59651');rect(c,x,yy+6,32,1,'#795e4e');
 }
 if(n%3===0){rect(c,x,y-37,5,37,'#6f584c');rect(c,x+1,y-37,2,36,'#b08b64');}
 rect(c,x,y-3,32,4,'#685549');
}
function windowPane(c,x,y){
 rect(c,x-13,y-13,27,27,ink);rect(c,x-11,y-11,23,23,'#706756');
 polygon(c,[[x-11,y-3],[x-5,y-6],[x,y-4],[x+6,y-8],[x+11,y-9],[x+11,y+11],[x-11,y+11]],'#908069');
 stroke(c,[[x-11,y],[x-4,y-3],[x,y-1],[x+6,y-5],[x+10,y-5]],'#a79272',2);
 stroke(c,[[x+6,y-10],[x+3,y-6],[x+4,y+2],[x,y+6]],'#685b4c',2);
 for(const dx of [-12,-1,10])rect(c,x+dx,y-11,3,23,'#997855');
 rect(c,x-11,y-1,23,2,'#987b60');rect(c,x-15,y+11,31,4,'#ad8c69');
}
function interior(c,map,art){
 const store=map.id==='netiStore';
 masonryDepth(c,'timber');
 const clip=new Path2D();
 map.tiles.forEach((row,y)=>row.forEach((_,x)=>{if(floor(map,x,y))clip.rect(x*T,y*T,T,T);}));
 c.save();c.translate(0,6);c.fillStyle='#655246';c.fill(clip);c.restore();
 c.save();c.clip(clip);rect(c,0,0,800,544,store?'#977f64':'#ad8a6a');
 const material=materialFill(c,art,'wood');
 const planks=store?['#a38a6d','#ab9272','#a68d70','#a48e70']:['#bb9879','#bb9b7c','#c3a17e','#bd9a77'];
 if(!material)for(let row=9;row<37;row++)for(let col=0;col<14;col++){
  const start=(row*17)%52,n=sample(row,col),x=col*55+start,y=row*13;
  rect(c,x,y,54,12,planks[n%4]);rect(c,x+1,y,52,1,store?'#c0a47b':'#d2b08b');
  if(n%2===0)stroke(c,[[x+8,y+8],[x+16,y+7],[x+24,y+8],[x+32,y+7]],store?'#9b866a':'#b18e6f');
  if(n%5===0){oval(c,x+38,y+5,3,1,store?'#927b63':'#aa886a');rect(c,x+2,y+4,1,1,'#967962');}
 }
 if(!store){
  const x=9*T-8,y=9*T+2;
  rect(c,x,y,110,39,'#7f3c50');rect(c,x+1,y-1,108,37,'#8a3857');rect(c,x+5,y+3,100,29,'#ffc77d');rect(c,x+7,y+5,96,25,'#b24361');
  for(let k=0;k<9;k++)stroke(c,[[x+9+k*10,y+17],[x+13+k*10,y+14],[x+17+k*10,y+17],[x+13+k*10,y+20],[x+9+k*10,y+17]],'#ffb675');
 }
 // Dust is worn off the route to the sliding door and the return passage.
 // These are marks on the actual floor, clipped away from walls and furniture.
 const track=store?[[432,279],[475,302],[529,305],[592,304]]:[[368,407],[368,352],[401,325],[457,309],[499,285],[528,260],[528,189]];
 c.save();c.globalAlpha=.4;stroke(c,track,store?'#c8ae85':'#d7b58e',10);c.restore();
 for(let i=1;i<track.length;i++){
  const [x,y]=track[i-1],[xx,yy]=track[i],length=Math.hypot(xx-x,yy-y);
  for(let d=8;d<length;d+=15){
   const px=x+(xx-x)*d/length,py=y+(yy-y)*d/length;
   stroke(c,[[px-3,py+2],[px+1,py],[px+5,py-1]],store?'#bba27f':'#c7a681');
  }
 }
 c.restore();
 map.tiles.forEach((row,y)=>row.forEach((_,x)=>{
  if(floor(map,x,y)&&!floor(map,x,y-1))logWall(c,x*T,y*T,sample(x,y));
  if(floor(map,x,y)&&!floor(map,x-1,y))rect(c,x*T,y*T,3,T,'#715b4c');
  if(floor(map,x,y)&&!floor(map,x+1,y))rect(c,(x+1)*T-3,y*T,3,T,'#715b4c');
 }));
 if(store){
  // Long wall rack: the less remarkable finds stay here after taking the bow.
  wallShelf(c,9.35*T,6*T-7,74);wallShelf(c,14.1*T,6*T-11,55);
  const x=10.5*T;rect(c,x-16,6*T-24,37,4,'#6b564c');rect(c,x+1,6*T-19,3,13,'#a4916e');stroke(c,[[x+3,6*T-7],[x+9,6*T-12]],honey,2);
 }else{
  windowPane(c,10*T,7*T-19);wallShelf(c,7.5*T,7*T-12,49);
  // The fan and red-wheeled toy truck echo the ordinary house above the exhibit.
  const x=12.2*T,y=6*T-5;rect(c,x-11,y-2,22,3,beam);rect(c,x-3,y-8,4,7,'#b7b7a5');
  oval(c,x,y-15,7,7,'#d7d1b3','#796c5c');
  for(const t of [0,2.1,4.2])stroke(c,[[x,y-15],[x+5*Math.cos(t),y-15+5*Math.sin(t)]],'#899a92',2);
  oval(c,x,y-15,1.7,1.7,'#e7d0a2');
  rect(c,11*T+3,7*T-9,18,3,'#745b49');rect(c,11*T+4,7*T-15,15,6,'#859c99');rect(c,11*T+12,7*T-19,6,5,'#a6bab2');
  for(const xx of [11*T+7,11*T+17])oval(c,xx,7*T-8,2.4,2.4,'#ab6257',ink);
 }
}
export function netiFloor(c,map,art){
 if(map.id==='netiCave'){
  cave(c,map,art);const door=map.exits.find(e=>e.to==='netiHut');
  const x=(door.x+.5)*T,y=(door.y+.6)*T+6;
  c.save();c.translate(x,y);
  for(const a of [-1,1]){
   environmentProp(c,art,'moss2',a*62,-68);
   environmentProp(c,art,'moss1',a*36,-86);
  }
  hut(c,0,0,art);
  for(const side of [-1,1]){
   c.save();c.scale(side,1);
   polygon(c,[[19,3],[28,-4],[32,-17],[40,-19],[44,-44],[53,-49],[58,-60],[65,-58],[64,-23],[51,-10],[45,-4],[34,3]],'#93866b');
   stroke(c,[[25,0],[31,-5],[34,-16],[42,-19],[46,-41],[53,-44]],'#c1af87',2);
   buriedRoot(c,0);c.restore();
  }
  c.restore();return true;
 }
 if(map.id==='netiHut'||map.id==='netiStore'){interior(c,map,art);return true;}
 return false;
}
function wallShelf(c,x,y,w){
 rect(c,x-w/2,y,w,4,'#6f564a');rect(c,x-w/2,y-1,w,2,'#c29c72');
 for(let i=0;i<3;i++){
  const xx=x-w*.35+i*11;
  if(i===1){rect(c,xx,y-10,6,9,'#9c7871');rect(c,xx+1,y-8,4,2,'#d6b38b');}
  else{oval(c,xx,y-4,4+i,4+i,i?'#a7aa8b':'#8ca59c',ink);rect(c,xx-2,y-10-i,4,4,'#d1b685');}
 }
 rect(c,x+w*.16,y-5,w*.21,3,'#858478');rect(c,x+w*.19,y-8,w*.18,3,'#c1ae8d');
}
function pillarOpacity(p,x,y){
 if(!p||p.y>=(y-27)/T)return 1;
 const hx=(p.x+.5)*T,hy=(p.y+.88)*T;
 const w=Math.max(0,Math.min(hx+15,x+15)-Math.max(hx-15,x-15));
 const h=Math.max(0,Math.min(hy-10,y+2)-Math.max(hy-44,y-92));
 // These columns use overlapping painted faces. A lighter drawing alpha
 // keeps Butter readable through those faces without a new image buffer.
 return 1-.8*Math.min(1,w*h/(30*34*.5));
}
function pillar(c,x,y,p,art){
 c.save();c.globalAlpha*=pillarOpacity(p,x,y);
 if(environmentProp(c,art,'column',x,y)){c.restore();return;}
 // The excavation exposes tall limestone columns beside the buried roof.
 oval(c,x+4,y,18,5,'#898574');
 polygon(c,[[x-14,y-3],[x-12,y-15],[x-13,y-62],[x-12,y-87],[x-8,y-91],[x+7,y-92],[x+13,y-88],[x+12,y-54],[x+13,y-15],[x+15,y-4],[x+10,y],[x-4,y+2]],'#a49983','#6a6b60');
 polygon(c,[[x-8,y-4],[x-9,y-62],[x-8,y-87],[x-1,y-90],[x+6,y-88],[x+4,y-62],[x+5,y-32],[x+2,y-5]],'#c5b79a');
 polygon(c,[[x+7,y-4],[x+7,y-59],[x+9,y-88],[x+12,y-86],[x+10,y-49],[x+13,y-10]],'#948c79');
 stroke(c,[[x-10,y-69],[x-5,y-65],[x-6,y-57],[x-1,y-54]],'#a79780');
 stroke(c,[[x+3,y-18],[x+6,y-23],[x+8,y-23]],'#978c78');
 stroke(c,[[x-11,y-3],[x-3,y-1],[x+7,y-2]],'#d2c4a5',2);
 oval(c,x,y-88,12,3.1,'#aa9c82','#7d796a');stroke(c,[[x-10,y-87],[x-4,y-88],[x+4,y-88]],'#c8b99b');
 c.restore();
}
function hut(c,x,y,art){
 if(environmentHeritage(c,art,'oldHumanHouse',x,y,1))return;
 c.save();c.translate(x,y);
 oval(c,1,1,56,9,'#8c8670');
 // The event illustration shows an ivory gable and a tied straw ridge.
 polygon(c,[[-46,-46],[-39,-55],[0,-82],[42,-56],[47,-46],[46,-1],[31,3],[-37,3],[-46,0]],'#d7c6a1','#736553');
 polygon(c,[[28,-60],[46,-47],[46,0],[30,2]],'#b4a184');
 polygon(c,[[-45,-45],[0,-83],[43,-49],[41,-43],[-1,-70],[-42,-38]],'#ad987c');
 for(const xx of [-42,-24,22,42]){
  const top=xx===-42||xx===42?-43:-22;
  rect(c,xx-1,top,3,-top,'#a88d70');rect(c,xx,top+1,1,-top-3,'#c3ab88');
 }
 for(const [bx,by] of [[-40,-9],[-36,-16],[32,-13],[36,-27],[-22,-35]])stroke(c,[[bx,by],[bx+3,by-2],[bx+6,by-1]],'#bbab8d');
 polygon(c,[[-56,-46],[-51,-80],[-19,-108],[-6,-115],[6,-115],[19,-107],[50,-80],[57,-46],[49,-42],[25,-61],[0,-78],[-22,-63],[-48,-41]],'#a58c62','#695b4c');
 polygon(c,[[-51,-48],[-47,-78],[-14,-104],[-3,-110],[-4,-84],[-24,-69]],'#c1a576');
 polygon(c,[[3,-108],[15,-102],[45,-77],[49,-49],[24,-66],[4,-82]],'#af9469');
 for(let i=0;i<74;i++){
  const n=sample(i,39),side=i%2?1:-1,dist=4+n%43,xx=side*dist,yy=-107+dist*.7+(n>>>9)%20;
  const len=5+(n>>>17)%11;
  stroke(c,[[xx,yy],[xx+side*2,yy+len*.6],[xx+side*3,yy+len]],['#ae946a','#cfb482','#95805e','#be9f71'][(n>>>5)%4]);
 }
 for(let i=0;i<26;i++){
  const xx=-52+i*4.15,yy=-77+Math.abs(xx)*.67,n=sample(i,7);
  stroke(c,[[xx,yy-7],[xx+i%2,yy],[xx+1,yy+2+(n%3)]],i%3?'#ad9169':'#c4a674',2);
 }
 polygon(c,[[-4,-112],[-8,-119],[-5,-121],[0,-117],[3,-122],[7,-120],[5,-112],[2,-109]],'#bda477',ink);
 stroke(c,[[-5,-113],[4,-113]],'#836950',2);stroke(c,[[0,-109],[-1,-94],[1,-82]],'#927c59',3);
 rect(c,-16,-42,33,45,'#80694f');rect(c,-13,-39,27,41,'#403e38');rect(c,-13,-39,3,39,'#635745');
 rect(c,-17,-44,35,4,'#b0956d');rect(c,-18,2,37,4,'#c7b38c');rect(c,-20,6,41,3,'#a89779');
 c.restore();
}
function buriedRoot(c,light){
 const shade=light?'#d5bd8d':'#706651',tip=light?'#efdaa6':'#ab9979';
 stroke(c,[[69,-78],[60,-71],[58,-57],[49,-51],[48,-36],[42,-29]],shade,3);
 stroke(c,[[68,-79],[59,-72],[57,-58],[49,-52]],tip,1);
 stroke(c,[[58,-59],[54,-62],[46,-62],[40,-66]],shade,2);
 stroke(c,[[48,-39],[44,-36],[39,-36],[36,-32]],shade);
}
function doorFrame(c,x,y,amount){
 rect(c,x-20,y-52,40,55,'#644e43');rect(c,x-17,y-49,34,51,'#393c36');
 c.save();c.beginPath();c.rect(x-17,y-48,34,51);c.clip();
 const xx=x-10+Math.round(amount*27);rect(c,xx,y-48,34,51,'#9a7859');
 for(let i=0;i<4;i++)rect(c,xx+i*9,y-47,1,49,'#735b4c');
 rect(c,xx,y-21,34,3,'#b49366');rect(c,xx+3,y-18,5,11,'#6c5747');
 rect(c,xx+4,y-17,3,9,'#d6b17b');c.restore();
 rect(c,x-21,y-53,42,4,'#c5a175');rect(c,x-18,y+1,36,4,'#bda784');
 if(amount<1)stroke(c,[[x-14,y+4],[x-12,y+9],[x-10,y+12]],'#dac49c',2);
}
function lightAge(s,kind){
 const light=s.events.findLast(e=>e.type==='homeMemory'&&e.kind===kind);
 return light?s.clock-light.t:Infinity;
}
function compass(c,s,x,y,quiet){
 const age=lightAge(s,'needles');
 const turn=age<1.8?(quiet?1:Math.min(1,age/.48,(1.8-age)/.42)):0;
 rect(c,x-18,y-22,37,44,ink);rect(c,x-16,y-20,33,40,'#b09571');rect(c,x-14,y-18,29,36,'#a48867');
 stroke(c,[[x-5,y+4],[x+3,y-5]],'#d8ba8c',2);stroke(c,[[x-4,y-3],[x+2,y+4]],'#866d57');
 for(let i=0;i<6;i++){
  const dx=i%2?10:-10,dy=(Math.floor(i/2)-1)*12,aim=Math.atan2(-dy,-dx);
  const start=-Math.PI/2+(i%3-1)*.14,diff=Math.atan2(Math.sin(aim-start),Math.cos(aim-start));
  const angle=start+diff*turn,ex=Math.cos(angle)*4,ey=Math.sin(angle)*4;
  oval(c,x+dx,y+dy,5.3,5.3,'#e3cba4','#7c6557');
  stroke(c,[[x+dx-ex,y+dy-ey],[x+dx,y+dy]],'#617679',1.8);
  stroke(c,[[x+dx,y+dy],[x+dx+ex,y+dy+ey]],turn>.1?'#e6b471':'#a5544f',2);
 }
}
function steps(c,x,y){
 for(let i=0;i<3;i++){rect(c,x-14+i,y-9+i*5,29-i*2,5,['#947a61','#ae9372','#c1a582'][i]);rect(c,x-13+i,y-9+i*5,27-i*2,1,honey);}
}
export function netiDoor(c,s,e,locked,quiet){
 const x=(e.x+.5)*T,y=(e.y+.6)*T;
 if(s.scene==='netiCave'&&e.to==='netiHut'){
  const age=lightAge(s,'soil');
  if(age<2.2){
   c.save();c.translate(x,y+6);c.globalAlpha=Math.min(1,age*5,(2.2-age)*3);
   for(const side of [-1,1]){c.save();c.scale(side,1);buriedRoot(c,1);c.restore();}c.restore();
  }
  return true;
 }
 if(s.scene==='netiHut'&&e.to==='netiStore'){
  doorFrame(c,x,y,compassOpening(s));compass(c,s,x-39,y-22,quiet);return true;
 }
 if(s.scene==='cache'&&e.to==='netiCave')return true; // Drawn with the cable and weight pan.
 if((s.scene==='netiCave'&&e.to==='cache')||(s.scene==='netiStore'&&e.to==='gallery')){
  sideDoor(c,x,y,e.face,locked,timber);return true;
 }
 if(s.scene==='netiHut'||s.scene==='netiStore'||s.scene==='gallery'&&e.to==='netiStore'){steps(c,x,y);return true;}
 return false;
}
function surveyNotes(c,x,y){
 // A more recent field notebook rests on a stand against the pillar.
 rect(c,x-10,y-13,4,15,beam);rect(c,x+8,y-13,4,15,beam);
 polygon(c,[[x-15,y-20],[x+12,y-21],[x+16,y-8],[x-14,y-7]],'#786650',ink);
 polygon(c,[[x-12,y-20],[x-5,y-21],[x,y-19],[x+9,y-21],[x+12,y-10],[x+3,y-9],[x,y-8],[x-11,y-10]],'#e3cda6',ink);
 stroke(c,[[x,y-18],[x+1,y-10]],'#b79c76');
 stroke(c,[[x-10,y-15],[x-7,y-18],[x-4,y-15],[x-4,y-12],[x-9,y-12]],'#86755e');
 for(const dx of [4,8])for(const dy of [-17,-14,-11])rect(c,x+dx,y+dy,2,2,'#987e5e');
}
function oldTable(c,x,y,age,art){
 if(environmentProp(c,art,'cupStand',x,y)){
  if(age<2.2){
   c.save();c.globalAlpha=Math.min(.9,age*4,(2.2-age)*2);
   for(const a of [-8,6]){rect(c,x+a-4,y-29,10,2,'#ffee96');rect(c,x+a-2,y-31,6,2,'#ffbe6b');}
   c.restore();
  }
  return;
 }
 oval(c,x+1,y+1,18,4,'#987b64');
 rect(c,x-13,y-27,4,29,ink);rect(c,x+10,y-27,4,29,ink);
 rect(c,x-12,y-24,2,24,beam);rect(c,x+11,y-24,2,24,beam);
 rect(c,x-17,y-33,35,11,ink);rect(c,x-16,y-32,33,7,'#ae8965');
 rect(c,x-15,y-23,31,2,beam);stroke(c,[[x-14,y-29],[x-7,y-30],[x,y-29]],'#c09a73');
 if(age<2.2){
  c.save();c.globalAlpha=Math.min(.85,age*4,(2.2-age)*2);
  for(const [dx,dy] of [[-9,-29],[-6,-29],[5,-30],[8,-31]])oval(c,x+dx,y+dy,3,1.2,'#b69974','#e3cea1');
  c.restore();
 }
 for(const [dx,dy,tone] of [[-8,-32,'#a4b6a5'],[7,-34,'#cea792']]){
  oval(c,x+dx,y+dy+1,5,2,'#876f58');
  rect(c,x+dx+3,y+dy-4,4,4,ink);rect(c,x+dx+4,y+dy-3,2,2,'#c2a07c');
  rect(c,x+dx-3,y+dy-5,7,6,tone);oval(c,x+dx,y+dy-5,3.8,1.7,'#7a6c5b','#dac6a6');
 }
 rect(c,x-7,y-12,12,4,'#ac8864');rect(c,x-6,y-8,2,7,beam);rect(c,x+2,y-8,2,7,beam);
}
function oldBed(c,x,y){
 rect(c,x-15,y-38,30,40,ink);rect(c,x-13,y-36,26,36,'#a78161');
 rect(c,x-11,y-34,23,31,'#c3ae92');rect(c,x-9,y-32,18,8,'#dfcdb0');rect(c,x-7,y-26,14,2,'#beab91');
 rect(c,x-12,y-22,25,18,'#9b9394');rect(c,x-12,y-22,25,4,'#c8b5a7');rect(c,x+5,y-17,5,7,'#ada19b');
 rect(c,x-15,y-5,30,5,'#997452');rect(c,x-15,y,4,4,beam);rect(c,x+11,y,4,4,beam);
}
function shelf(c,x,y){
 rect(c,x-17,y-24,34,25,ink);rect(c,x-14,y-20,28,15,'#8d6e52');
 rect(c,x-16,y-2,5,5,beam);rect(c,x+11,y-2,5,5,beam);
 rect(c,x-19,y-26,38,6,'#bc976f');rect(c,x-17,y-26,34,2,'#dfbc88');
 rect(c,x-12,y-12,25,2,'#b38a62');
}
function coldHearth(c,x,y){
 oval(c,x+1,y+1,17,3,'#987e66');
 polygon(c,[[x-16,y+1],[x-16,y-17],[x-12,y-26],[x-5,y-30],[x-5,y-48],[x+4,y-48],[x+4,y-31],[x+12,y-26],[x+16,y-17],[x+16,y+1]],'#958b79',ink);
 stroke(c,[[x-14,y-14],[x-13,y-22],[x-7,y-27],[x-3,y-28],[x-3,y-45]],'#beb19a',2);
 rect(c,x-6,y-49,12,3,'#736e60');
 polygon(c,[[x-10,y-2],[x-10,y-12],[x-7,y-19],[x-2,y-21],[x+5,y-20],[x+10,y-14],[x+10,y-2]],'#514f47');
 stroke(c,[[x-9,y-8],[x-3,y-6],[x+5,y-9]],'#746c60',3);
 stroke(c,[[x-7,y-5],[x-2,y-4],[x+6,y-5]],'#a1a08e',2);
 rect(c,x-17,y-2,34,4,'#b1a086');rect(c,x-15,y+2,30,2,'#756a5b');
}
function linenChest(c,x,y){
 oval(c,x+1,y,16,3,'#86725d');rect(c,x-14,y-17,29,19,ink);
 rect(c,x-13,y-16,27,16,'#967758');rect(c,x-11,y-18,23,6,'#796450');
 for(const [dx,dy,w,tone] of [[-9,-20,18,'#a4a691'],[-6,-23,16,'#c7b59a']]){
  rect(c,x+dx,y+dy,w,4,tone);rect(c,x+dx+1,y+dy+3,w-2,1,'#908677');
 }
 rect(c,x-15,y-12,31,3,'#c0a079');rect(c,x-13,y-3,27,2,'#806650');
 rect(c,x-2,y-12,5,5,beam);rect(c,x-1,y-11,3,2,'#ccb782');
}
function coinChest(c,s,o,x,y,quiet){
 const opened=s.purse.caches.has(o.id),event=s.events.findLast(e=>e.type==='cacheOpen'&&e.id===o.id);
 const age=event?s.clock-event.t:Infinity,u=opened?(quiet?1:Math.min(1,age/.32)):0;
 c.save();c.translate(x,y);
 const b=brush(c),edge='#653b47',brass='#efb452',u2=u*(2-u);
 b.oval(1,1,17,3.2,'#643b4c46');
 // Back of the hinged lid rises behind the hollow rim.
 if(u>0){
  c.save();c.translate(0,-17);c.scale(1,u2);
  b.box(-14,-15,28,17,5,'#c67248',edge,1.1);
  b.box(-11.6,-12.5,23.2,12,3,'#884755','#ffcd76',1.25);
  b.path('M-9 -9H8 M-9 -6H4',null,'#b76254');
  b.box(-3,-16,6,3.5,1.5,brass,edge);c.restore();
 }
 b.box(-14,-15,28,16,3,'#a35249',edge,1.2);
 b.box(-12.8,-13,25.6,10,2,'#d9864c');
 b.path('M-12 -7H12 M-4 -4H1 M3 -10H6',null,'#ad5c42');
 for(const a of [-11.8,8]){
  b.box(a,-15,3.8,15,1.3,brass,edge);
  b.box(a+.25,-11,1.1,8,.5,'#fff3a7');b.oval(a+2,-3.2,.8,.8,edge);
 }
 b.box(-15,-19,30,7,3,'#ffcd77',edge,1.1);
 b.box(-12.7,-17.8,25.4,4.5,2,'#553044');
 if(u<1){
  c.save();c.translate(0,-18);c.scale(1,1-u2);
  b.box(-15,-7,30,12,5,'#c86445',edge,1.1);
  b.box(-13.5,-5.6,27,7,3.5,'#ef9650');
  b.path('M-11 -4H8M-6 0H2',null,'#ffce84',1.2);
  for(const a of [-12,8])b.box(a,-6,4,10,1.7,brass,edge);
  b.box(-3.4,1,6.8,8,2.4,brass,edge,1.15);
  b.oval(0,4,1.3,1.3,edge);b.box(-.65,4,1.3,3,.5,edge);c.restore();
 }
 if(o.requires&&!s.cleared.has(o.requires)){
  b.oval(0,-24,7,6.8,'#636277',edge,1);
  b.oval(0,-24.5,5.55,5.3,'#8ba7a3','#e2cd93');
  b.path('M-3 -25L0 -22L3 -25',null,'#fff8c5',1.4);
 }
 c.restore();
 if(!quiet&&age<1.1){
  c.save();c.globalAlpha=Math.min(1,(1.1-age)*4);
  for(let i=0;i<3;i++){
   const a=Math.min(1,(age+i*.04)/.9),xx=x+(i-1)*a*15,yy=y-23-Math.sin(a*Math.PI)*20;
   oval(c,xx,yy,2.3,3.1,'#e5c16e','#8c7047');stroke(c,[[xx,yy-1.5],[xx,yy+1]],'#ffe6a5');
  }
  c.restore();
 }
}
function bowCupboard(c,s,x,y,art,treasure,quiet){
 if(!environmentProp(c,art,'bowDresser',x,y)){
 // The tall back reaches the wall, while the shallow pull-out tray faces Butter.
 oval(c,x+1,y+1,19,3.5,'#89715c');
 rect(c,x-16,y-61,33,58,ink);rect(c,x-14,y-59,29,53,'#97795c');
 rect(c,x-12,y-56,25,27,'#7e6652');rect(c,x-11,y-55,23,25,'#a18768');
 for(const dx of [-5,4])rect(c,x+dx,y-54,1,23,'#94785f');
 rect(c,x-18,y-61,36,4,'#ba9b76');rect(c,x-15,y-42,30,3,'#c1a17a');
 rect(c,x-11,y-47,5,5,'#bec1a9');rect(c,x-10,y-48,3,2,'#756456');
 for(const dx of [5,9])oval(c,x+dx,y-45,3,1.3,'#8e765e','#c9ae7c');
 rect(c,x-15,y-25,30,24,'#937357');rect(c,x-12,y-14,24,9,'#ab8c67');
 rect(c,x-3,y-12,7,2,'#725c4b');rect(c,x-14,y-1,4,4,beam);rect(c,x+10,y-1,4,4,beam);
 polygon(c,[[x-15,y-34],[x+14,y-34],[x+19,y-20],[x-18,y-20]],'#d1b087',ink);
 polygon(c,[[x-12,y-33],[x+11,y-33],[x+15,y-22],[x-14,y-22]],'#b29a95');
 // A lighter, gun-shaped patch on the faded lining remains after pickup.
 polygon(c,[[x-10,y-30],[x+7,y-32],[x+10,y-31],[x+12,y-25],[x+9,y-24],[x+6,y-28],[x-9,y-27]],'#d4bcb0');
 rect(c,x-18,y-20,37,3,'#977959');rect(c,x-15,y-20,30,1,'#ddbc8c');
 }
 if(!s.owned.includes('bow'))restingBow(c,art,x,y,treasure);
 const age=lightAge(s,'bow');
 if(age<2.2){
  // A stretched loop, its release, then the little rebound on the backboard.
  const u=quiet?.60:Math.min(1,Math.max(0,(age-.40)/.48));
  c.save();c.globalAlpha=Math.min(.95,age*7,(2.2-age)*2.2);
  if(age<.48)stroke(c,[[x-10,y-30],[x+4+age*19,y-33],[x-8,y-31]],'#f3d78e',1.5);
  else if(age<1.75){
   const xx=x-11-u*29,yy=y-32-Math.sin(u*Math.PI)*10-4*u;
   oval(c,xx,yy,u===1?3:4.5,1.5,'#c0a47e','#f0d7a2');
   if(u===1)for(const d of [-1,1])stroke(c,[[xx-1,yy+d*3],[xx-4,yy+d*5]],'#f0deb6');
  }
  c.restore();
 }else if(lightAge(s,'ledge')<1.6||!quiet&&!s.owned.includes('bow')&&s.clock%3.1<.4){
  const r=quiet?1:1+Math.abs(Math.sin(Math.PI*(s.clock%3.1)/.4))*1.5;
  rect(c,x-9-r,y-29,2*r+1,1,'#f6dda0');
 }
}
export function netiProp(c,s,art,o,x,y,quiet,treasure,p=s.p){
 switch(o.kind){
 case 'surveyPillar':pillar(c,x,y,p,art);surveyNotes(c,x,y);break;
 case 'ruinPillar':pillar(c,x,y,p,art);break;
 case 'hutBed':if(!environmentProp(c,art,'starCoverlet',x,y))oldBed(c,x,y);break;
 case 'hutTable':oldTable(c,x,y,lightAge(s,'cups'),art);break;
 case 'hutStove':if(!environmentProp(c,art,'stove',x,y,.86))coldHearth(c,x,y);break;
 case 'relicCrate':if(!environmentProp(c,art,'oreCrate',x,y))linenChest(c,x,y);break;
 case 'coinChest':coinChest(c,s,o,x,y,quiet);break;
 case 'relicRack':
  if(environmentProp(c,art,'bookbay',x,y,.85))break;
  shelf(c,x,y);oval(c,x-7,y-30,5,6,'#78958d',ink);rect(c,x-9,y-37,4,3,'#c5ad81');
  rect(c,x+2,y-32,10,6,'#9e7374');rect(c,x+4,y-34,7,3,'#d0b78b');break;
 case 'bowShelf':bowCupboard(c,s,x,y,art,treasure,quiet);break;
 default:return false;
 }
 return true;
}

export function drawExcavationMap(c,g,map){
 if(map.id!=='netiCave')return;
 const [x,y]=g.cell(map.exits.find(e=>e.to==='netiHut'));
 const k=Math.min(.32,g.scale/65);
 c.save();c.translate(x,y+1);c.scale(k,k);hut(c,0,0);c.restore();
}
