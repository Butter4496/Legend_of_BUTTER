// Three unaltered front cells for a cold load outside town.
// node tools/pack-worldtree-voice382.cjs [output.webp]
const path=require('node:path'),fs=require('node:fs/promises');
const sharp=require('sharp'),assert=require('node:assert/strict');
(async()=>{
 const {NPC_ROWS}=await import('../worldtree-npc-art.js');
 const {nativeCast}=await import('../worldtree-native-cast.js');
 const asset=id=>path.join(__dirname,'../assets',nativeCast[id][0]);
 const [,width,height]=nativeCast.winterVoice;
 const image=sharp(asset('npcs')).extract({top:NPC_ROWS.mistletoe*width,left:0,width,height});
 const packed=await image.clone().webp({lossless:true,effort:5}).toBuffer();
 // WebP may discard RGB under completely transparent texels.
 const before=await image.raw().toBuffer(),after=await sharp(packed).raw().toBuffer();
 assert.equal(before.length,after.length);
 for(let i=0;i<before.length;i+=4){
  assert.equal(before[i+3],after[i+3]);
  if(before[i+3])assert.equal(before.readUInt32LE(i),after.readUInt32LE(i));
 }
 await fs.writeFile(process.argv[2]||asset('winterVoice'),packed);
})().catch(error=>{console.error(error);process.exitCode=1;});
