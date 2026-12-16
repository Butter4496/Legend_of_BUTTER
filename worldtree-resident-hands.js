// Contact marks shared by the full-body illustrator and the field props.
// Cart coordinates are in its 160 px walking cell. The staff hand is in
// drawing units (origin on the centre line, feet at y=120).
export const CART_HAND_Y=[85,80,86,80];
export const CART_HAND_X=27;
export const CART_FRONT_Y=82;
export const STAFF_ROW=30;
export const STAFF_POSES=[0,1,2,0,3,3];
export function staffPalm(face,pose){
 const side=face==='left'||face==='right';
 const sign=face==='up'||face==='left'?-1:1;
 const out=pose===2?1:pose===3?.5:0;
 return {x:sign*((side?33:29)+out*5),y:82-out*9+(pose===1?1:0),sign};
}
