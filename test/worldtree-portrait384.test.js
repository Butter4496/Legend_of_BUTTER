import test from 'node:test';
import assert from 'node:assert/strict';
import {markNative,nativeCast} from '../worldtree-native-cast.js?v=cast382';
import {NPC_ROWS} from '../worldtree-npc-art.js';
import {speakerCell,speakerPortrait} from '../worldtree-speaker-portrait.js';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';

function portraits(id){
 const art={conversation:{id,at:0}};
 for(const [key,[,naturalWidth,naturalHeight]] of Object.entries(nativeCast)){
  art[key]=markNative({naturalWidth,naturalHeight,traceName:key},key);
 }
 return art;
}
const town={scene:'hub',owned:['sword'],clock:.1};
// Eye line (bangs for the seamstresses), mouth centre and lower lip,
// measured in front-facing source cells, before the dialogue crop.
const landmarks={
 mistletoe:[68,67,80],gabia:[58,62,70],naia:[67,65,78],ifrit:[68,61,80],
 erpin:[72,79,86],posher:[58,63,70],belita:[61,62,72],eshur:[57,62,71],
 maison:[64,62,75],sari:[69,62,79],veroo:[69,63,79],
 neti:[59,63,70],shady:[56,62,67],uros:[29,45,36]
};

test('dialogue zoom keeps facial landmarks inside the rounded frame without zooming the menu or changing cels',()=>{
 const ids=[...Object.keys(NPC_ROWS),'erpin','neti','shady','uros'];
 for(const id of ids){
  const art=portraits(id);
  const cell=speakerCell(id,town,art),menu=speakerCell(id,town,art,'menu');
  const {box:[x,y,size],unit}=cell;
  const [eye,mouth,lip]=landmarks[id];
  assert.equal(cell.sheet,menu.sheet);
  assert.equal(cell.row,menu.row);
  assert.equal(cell.col,menu.col);
  assert.ok(size<menu.box[2]*.75&&size>menu.box[2]*.5,id);
  assert.ok(x>=0&&y>=0&&x+size<=unit&&y+size<=unit,id);
  assert.ok((eye-y)/size>.41&&(eye-y)/size<.7,id);
  assert.ok(Math.abs((mouth-x)/size-.5)<.09,id);
  assert.ok((lip-y)/size<.91,id);
  for(const clock of [.2,.8,1.05,1.2,1.3,1.4,1.5,2,5]){
   assert.equal(speakerCell(id,{...town,clock},art).box,cell.box,id);
  }
 }
});

test('the sword, tiara and cold-start winter call never move or resize the face',()=>{
 for(const [id,a,b] of [
  ['ifrit',{scene:'hearth',owned:[]},{scene:'hearth',owned:['sword']}],
  ['erpin',{scene:'throneHall',owned:[],calm:.9},{scene:'throneHall',owned:['crown'],calm:0}]
 ]){
  const art=portraits(id),rest=speakerCell(id,town,art);
  for(const clock of [.1,1.15,1.2,2])for(const state of [a,b]){
   const cell=speakerCell(id,{...state,clock},art);
   assert.equal(cell.box,rest.box);assert.equal(cell.unit,rest.unit);
  }
 }
 const art=portraits('mistletoe'),cold={...art,npcs:null};
 const first=speakerCell('mistletoe',town,cold);
 assert.equal(first.sheet,cold.winterVoice);
 assert.equal(first.box,speakerCell('mistletoe',town,art).box);
});

test('speech paints a close-up once per expression and leaves the source and surrounding text layout alone',()=>{
 const {context,images}=recordingCanvas(),art=portraits('erpin');
 const canvas={hidden:true,width:164,height:164,getContext:()=>context};
 const present=speakerPortrait(canvas,art,{'에르핀':['erpin']}),line={name:'에르핀'};
 const s=structuredClone(town);
 assert.equal(present(s,line),true);
 assert.equal(present({...s,clock:.4},line),false);
 assert.equal(images.length,1);
 assert.equal(present({...s,clock:1.3},line),false);
 assert.equal(present({...s,clock:1.7},line),false);
 assert.deepEqual(images.map(im=>im.args[2]),[4*160,160,0]);
 const dest=images[0].args.slice(5);
 assert.equal(dest[2],dest[3]);
 assert.ok(dest[2]>canvas.width*2);
 for(const image of images)assert.deepEqual(image.args.slice(5),dest);
 assert.deepEqual(s,town);
 assert.equal(present(s,null),true);
 assert.ok(canvas.hidden);
});
