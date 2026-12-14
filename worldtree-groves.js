import {drawVerges} from './worldtree-verges.js?v=folio321';
import {clearSceneryRoot} from './worldtree-field-dressing.js?v=field315';
import {inRoadMouth} from './worldtree-passages.js?v=secrets194b';
import {SOUTH_FIELD} from './worldtree-openfield-layout.js?v=purpose316';

// Native foot pivots, not tile centres. Each line follows a little stand or
// clearing. The three producing trees belong to the actual orchard layout.
export const GROVES={
 hub:[
  ['alder',28,62],['oakLean',88,49,1.12],['oak',160,65],['youngOak',211,39],['fir',260,44,.79],
  ['oak',56,111,1.08],['youngOak',112,118,.82],['oakLean',185,104,1.03],['youngOak',237,95,.83],['hedgeBloom',150,121,.79],['hedge',206,120,.72],
  ['hedge',25,119,.85],['hedge',85,120,.64],
  ['hedgeBloom',112,211,.76],
  ['alder',774,215,1.08],['hedge',750,219,.68],['youngOak',782,296,.94],
  // Two copses frame the road out of town, leaving the sign and the steps clear.
  ['hedge',30,359],['oakLean',88,378],['hedgeBloom',131,354,.74],['hedge',219,353,.74],
  ['alder',34,407,1.14],['youngOak',133,400,.84],['oak',205,406,1.06],['hedge',261,418,.8],
  ['oak',67,455,1.04],['youngOak',18,482],['firLean',159,451,.86],['oakLean',262,468,1.15],['youngOak',324,442,.86],
  ['alder',111,535,1.11],['fir',199,528,1.2],['hedgeBloom',241,513,.75],['oak',302,532,1.14],['oakLean',26,536],
  ['hedgeBloom',564,355,.76],['youngOak',602,377,.74],['hedge',661,348,.83],
  ['oak',725,376,.99],['oakLean',776,420,1.13],['alder',672,411],['youngOak',552,418,1.04],
  ['oakLean',505,463,1.09],['fir',614,461,1.12],['oak',730,461,1.14],['hedge',767,476,.82],
  ['hedge',468,517,.8],['youngOak',529,530],['alder',588,534],['oakLean',674,509,1.09],['firLean',763,538,1.16]
 ],
 southwall:[
  ...SOUTH_FIELD.orchardTrees.map(([x,y],i)=>[i===1?'orchardLow':'orchard',32*x+16,32*y+24,i===1?1:.82]),
  ['firLean',22,71,.82],['oakLean',64,122],['hedge',109,89,.68],['hedgeBloom',154,89,.69],['hedge',185,89,.66],['hedge',267,90,.65],
  ['oak',30,175,1.12],['youngOak',74,186,.83],['hedge',39,213,.76],['alder',26,293,1.03],
  ['youngOak',47,342,.86],['hedgeBloom',68,362,.85],['hedge',35,374,.8],['oak',27,437,1.15],['oakLean',78,424,.89],
  ['alder',107,520,1.05],['oak',42,521,1.17],['hedgeBloom',145,487,.65],
  ['hedge',270,487,.64],['oakLean',302,528,.85],['youngOak',354,515,.89],
  ['alder',505,522,1.05],['hedge',541,482,.85],['youngOak',598,507,1.05],['oak',670,492,.96],
  ['oakLean',735,530,1.12],['youngOak',784,484,.81],['hedgeBloom',647,524,.72],
  ['hedge',620,89,.74],['hedgeBloom',672,88,.59],['alder',757,128,.91],['hedge',723,119,.72],
  ['oakLean',778,183,1.02],['youngOak',751,241,.88],['hedge',775,278,.78],['hedgeBloom',782,338,.62]
 ],
 witch:[
  ['ashLean',34,86,1.1],['witchspire',110,88],['ashfir',157,72,.85],['ashfir',74,139,1.15],['heath',122,129,.73],
  ['snag',143,197,.88],['basalt',166,212],['heath',87,198,.68],['ashLean',31,232,.94],['heath',48,247],
  ['basalt',244,72],['basaltLow',271,78,.68],['splitSnag',495,76,.84],['ashLean',568,118,1.12],
  ['witchspire',652,112],['ashfir',736,85,1.17],['ashLean',776,147,.85],['ashfir',702,156,1.07],
  ['heath',658,151,.88],['snag',736,216],['heath',704,211,.67],['basalt',589,166],['heath',569,172,.75],
  ['splitSnag',41,367,.91],['heath',80,376,.72],['ashLean',103,411,.92],['ashfir',39,465,1.12],
  ['ashfir',139,500,1.25],['heath',179,489],['basalt',212,458],['snag',264,486,.94],['heath',275,513,.8],
  ['basaltLow',505,463],['heath',526,474],['ashfir',578,503,1.1],['ashLean',628,474,.83],
  ['snag',720,408,.86],['basalt',683,392],['heath',761,409],['ashfir',775,509,1.23],['heath',721,516,.83]
 ],
 foot:[
  ['fir',49,142,1.08],['firLean',83,171,.82],['limestone',117,159],['oakLean',173,146],['hedge',201,164,.82],
  ['firLean',432,119,.8],['limestone',474,117,.77],['fir',568,135,1.12],['oak',614,145,.95],['youngOak',658,136,.72],
  ['alder',606,281,.87],['limestone',650,258],['youngOak',694,245,.74],['hedge',732,249,.77],['oakLean',775,250,.98],
  ['hedge',36,359,.9],['oakLean',107,389],['firLean',161,382,.87],['youngOak',61,423],['oak',203,421,1.14],
  ['fir',272,383,.91],['firLean',327,357,1.12],['limestone',361,334],['oakLean',401,336,1.08],['hedge',425,355,.79],
  ['alder',32,501,1.13],['fir',117,522,1.21],['hedgeBloom',154,489],['youngOak',249,476,.92],
  ['oak',339,437,1.17],['fir',393,478],['hedge',350,498,1.05],['oakLean',297,524],['youngOak',468,509,.94],
  ['limestone',520,480,.81],['hedge',655,452,.75],['firLean',711,488,1.1],['alder',774,502,1.12],['youngOak',663,531]
 ],
 millRace:[
  ['firLean',41,103,.92],['alder',98,115,1.06],['youngOak',145,103,.83],['hedge',183,110,.74],
  ['fir',241,86,1.11],['firLean',278,112,.89],['oak',342,110],['limestone',321,136],['hedge',384,149,.94],
  ['alder',438,133,1.09],['oakLean',508,127,.91],['youngOak',472,172,.85],['fir',717,88,1.12],['firLean',761,103,.92],
  ['alder',74,394,1.18],['youngOak',116,427,.97],['fir',33,465,1.15],['hedge',141,452,.89],['firLean',173,506,.91],
  ['oakLean',312,525,.97],['hedgeBloom',254,500,.91],['limestone',344,489],['youngOak',388,517,.96],
  ['alder',528,520,1.15],['fir',621,491,1.04],['hedge',660,444,.8],['oak',717,460,1.11],['youngOak',779,422,.92],['oakLean',766,530]
 ]
};

// Include the outer root flares. A single solid centre pixel is insufficient
// on a corner, a narrow bank or the seam between a road and a wall.
export function rootedOnLand(map,[kind,x,y,k=1]){
 const radius=(kind==='youngOak'||kind==='orchardLow'?14:19)*k;
 if(!clearSceneryRoot(map.id,x,y,k))return false;
 for(let j=Math.floor((y-9*k)/32);j<=Math.floor((y+5*k)/32);j++){
  for(let i=Math.floor((x-radius)/32);i<=Math.floor((x+radius)/32);i++){
   if(map.tiles[j]?.[i]!=='#'||inRoadMouth(map,i,j))return false;
   if(map.openField&&map.openField.terrain[j][i]!=='F')return false;
  }
 }
 return true;
}

function shade(c,x,y,w,h,ink){
 c.fillStyle=ink;
 for(let dy=-h;dy<h;dy+=2){
  const span=2*Math.round(w*.5*Math.sqrt(1-((dy+1)/h)**2));
  c.fillRect(x-span,y+dy,span*2,2);
 }
}

// Keep the floor around a group continuous, with little patches of
// needles, leaf litter and grass on its edges. Only painted on room build.
function litter(c,x,y,burnt){
 const n=(x*37+y*13)%31;
 shade(c,x-9,y-4,34+n%10,12,burnt?'#9260783d':'#39744536');
 shade(c,x+23,y+1,26,10,burnt?'#a0677838':'#39744137');
 for(let i=0;i<6;i++){
  const a=x+(i%2?1:-1)*(19+(n+i*11)%23),b=y+((n+i*7)%19)-8;
  c.fillStyle=burnt?'#3c304d':'#366843';c.fillRect(a-2,b,8,2);
  c.fillStyle=burnt?'#a06176':i%3?'#89b952':'#b4cf56';
  c.fillRect(a,b-2,4,2);
  if(i%3===1){c.fillRect(a-2,b-4,2,2);c.fillRect(a+4,b-6,2,4);}
 }
}

export function drawGrove(c,map,art,draw){
 const burnt=map.id==='witch';
 const stand=GROVES[map.id].filter(p=>rootedOnLand(map,p)).sort((a,b)=>a[2]-b[2]);
 for(const [kind,x,y] of stand){
  if(!['fir','firLean','ashfir','ashLean','oak','oakLean','alder','snag'].includes(kind))continue;
  if(rootedOnLand(map,[kind,x,y,2.25]))litter(c,x,y,burnt);
 }
 drawVerges(c,map,art,stand);
 for(const [kind,x,y,k=1] of stand){
  const small=['limestone','basalt','basaltLow','heath','hedge','hedgeBloom'].includes(kind);
  const r=Math.round((small?17:29)*k);
  shade(c,x+Math.round(.22*r),y-1,r,small?6:10,burnt?'#29173565':'#18454452');
  shade(c,x,y,Math.round(r*.6),4,burnt?'#1f102b83':'#193c3b77');
 }
 for(const [kind,x,y,k=1] of stand)draw(c,art,kind,x,y,k);
}
