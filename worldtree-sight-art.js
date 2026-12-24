// One thin stitched edge for eye light on wet grass, teal tile and stone.
// Stroke the existing geometry in place, including any occlusion or clip.
// The marsh turns coral only with accumulated exposure to this same eye.
export function sightEdge(c,fan=null,alert=false){
 c.save();c.lineJoin='round';c.lineCap='round';
 const stroke=()=>fan?c.stroke(fan):c.stroke();
 c.lineWidth=2.85;c.strokeStyle=alert?'#7b2443':'#703b49dc';stroke();
 c.setLineDash([7,3.5]);
 c.lineWidth=1.55;c.strokeStyle=alert?'#fff4d2':'#ffe59c';stroke();
 c.restore();
}
