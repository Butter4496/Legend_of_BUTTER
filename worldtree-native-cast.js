// Whole-cell artwork with the V373 ground anchors. Home, dialogue and
// battle reuse the same faces. Register each decoded sheet by identity:
// equally sized historical sheets can have different pose layouts.
const folder='worldtree-plush/';
export const nativeCast={
 npcs:[folder+'residents383/npcs.webp',512,3840],
 queenHome:[folder+'residents383/erpin.webp',640,1440],
 winterVoice:[folder+'voice382.webp',128,384],
 relicCast:[folder+'cast300/atlas.webp',512,768],
 ifritOffer:[folder+'residents383/ifrit-offer.webp',512,384],
 ifritCombat:[folder+'residents383/ifrit-duel.webp',512,512],
 walkIfrit:[folder+'residents383/ifrit-walk.webp',640,640],
 uros:['worldtree-elias/journey-uros.webp',1152,480]
};
// Ownership can change while this room and the decoded sheet stay live.
export const offersSword=(s,scene=s.scene)=>scene==='hearth'&&!s.owned.includes('sword');
const native=new WeakMap();
export function markNative(sheet,name){
 const [,width,height]=nativeCast[name];
 if(sheet.naturalWidth!==width||sheet.naturalHeight!==height)throw Error('Invalid character sheet '+name);
 native.set(sheet,name);
 return sheet;
}
export const nativeName=sheet=>native.get(sheet);

// Keep the fine strokes from the full painting. The moving low resolution
// outline for older pixel sprites would add a second eyelid to these heads.
export function paintNative(c,sheet,sx,sy,w,h,x,y,width,height){
 const smooth=c.imageSmoothingEnabled,quality=c.imageSmoothingQuality;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(sheet,sx,sy,w,h,x,y,width,height);
 c.imageSmoothingEnabled=smooth;c.imageSmoothingQuality=quality;
}
