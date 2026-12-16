import {nativeName,paintNative,offersSword} from './worldtree-native-cast.js?v=cast382';
import {NPC_ROWS,conversationCel,queenCel} from './worldtree-npc-art.js?v=duels295';
import {highResolutionCast,paintCast} from './worldtree-cast-sheet.js?v=cast381';

// Each window is a square in the original logical cell, not a separate face.
// Allow room for a horn, the folded brim, the crown or a taller flame.
const windows={
 mistletoe:[30,-1,67],eshur:[27,-1,68],posher:[23,-2,78],
 gabia:[23,-1,75],naia:[20,-2,84],maison:[26,0,71],
 sari:[26,0,71],veroo:[26,0,71],ifrit:[24,-1,77],belita:[22,-2,82],
 erpin:[48,1,69],neti:[32,8,91],shady:[35,11,84],uros:[35,9,90]
};
// The launcher still shows the full head, including horns and hats.
const menuWindows={
 mistletoe:[13,3,102],eshur:[18,3,92],posher:[13,4,102],
 gabia:[15,3,96],naia:[9,4,112],maison:[16,3,96],
 sari:[16,3,96],veroo:[16,3,96],ifrit:[13,4,102],belita:[16,1,96],
 erpin:[22,5,116],neti:[14,4,100],shady:[14,4,100],uros:[22,0,52]
};
// In a 28–54 px speech bubble, frame the eyes, cheeks and mouth. Keep
// one square per actor through blinks, handovers and the winter call.
const faceWindows={
 mistletoe:[38,34,58],eshur:[30,20,61],posher:[32,22,61],
 gabia:[33,24,57],naia:[32,24,65],maison:[29,20,69],
 sari:[29,23,69],veroo:[29,23,69],ifrit:[30,30,62],belita:[28,21,63],
 erpin:[44,28,70],neti:[32,23,62],shady:[31,23,61],uros:[29,9,34]
};
export function speakerCell(id,s,art,view='dialogue'){
 const box=windows[id];
 if(!box)return null;
 let sheet=art.npcs,unit=128,row=NPC_ROWS[id],col=0;
 const cel=conversationCel(art,id,s.clock)??0;
 if(id==='mistletoe'&&!sheet&&art.winterVoice){
  sheet=art.winterVoice;
  if(nativeName(sheet))row=cel;
  else{col=cel%3;row=cel>=3?1:0;}
 }else if(id==='erpin'){
  const atCourt=s.scene==='throneHall';
  const role=atCourt&&s.owned.includes('crown')?'home':atCourt&&s.calm>.28?'offer':'worn';
  sheet=art.queenHome;unit=160;
  row=queenCel(role,s.calm,cel<3?cel:0,sheet);
 }else if(id==='neti'||id==='shady'){
  sheet=art.relicCast;unit=160;row=(id==='neti'?0:3)+(cel===1?1:0);
 }else if(id==='uros'){
  sheet=art.uros;unit=160;row=0;
 }else{
  if(id==='ifrit'&&offersSword(s)&&art.ifritOffer){sheet=art.ifritOffer;row=0;}
  row+=cel%3;
  if(cel>=3)col=4;
 }
 const key=nativeName(sheet);
 if(key==='relicCast')unit=128;
 if(key==='uros')unit=96;
 const framing=view==='menu'?menuWindows:faceWindows;
 return {sheet,unit,col,row,box:key?framing[id]:box};
}
export function paintSpeaker(canvas,cell){
 if(!cell||!nativeName(cell.sheet)&&!highResolutionCast(cell.sheet))return false;
 const {sheet,unit,col,row,box:[x,y,w]}=cell;
 const ctx=canvas.getContext('2d'),scale=canvas.width/w;
 ctx.clearRect(0,0,canvas.width,canvas.height);
 if(nativeName(sheet)){
  paintNative(ctx,sheet,col*unit,row*unit,unit,unit,-x*scale,-y*scale,unit*scale,unit*scale);
  return true;
 }
 return paintCast(ctx,sheet,col*unit,row*unit,-x*scale,-y*scale,unit*scale,unit*scale);
}
export function speakerPortrait(canvas,art,speakers){
 let current,prior;
 return function present(s,line){
  if(!canvas||!art)return false;
  if(current!==line){
   current=line;
   const id=line&&(speakers[line.name]?.[0]??({'네티':'neti','셰이디':'shady'})[line.name]);
   art.conversation=id?{id,at:s.clock}:null;
  }
  const cell=art.conversation?speakerCell(art.conversation.id,s,art):null;
  if(!cell||!prior||cell.sheet!==prior.sheet||cell.col!==prior.col||cell.row!==prior.row||cell.box!==prior.box){
   const visible=cell&&paintSpeaker(canvas,cell);
   prior=cell;
   if(canvas.hidden===!!visible){
    canvas.hidden=!visible;
    return true;
   }
  }
  return false;
 };
}
