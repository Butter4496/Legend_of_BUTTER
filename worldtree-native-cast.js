// The field paintings used by V373. Always address the original cells,
// including their transparent margins. The archive gallery also loads other
// sheets of the same size, so a width check alone cannot identify a drawing.
const folder='worldtree-plush/';
export const nativeCast={
 npcs:[folder+'residents363/npcs.webp',512,3840],
 queenHome:[folder+'residents363/erpin.webp',640,1280],
 winterVoice:[folder+'voice382.webp',128,384],
 relicCast:[folder+'cast300/atlas.webp',512,768],
 ifritCombat:[folder+'ifrit305/atlas.webp',512,512],
 uros:['worldtree-elias/journey-uros.webp',1152,480]
};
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
