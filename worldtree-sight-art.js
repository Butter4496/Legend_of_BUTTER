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

// The pupil already turns a little early. Echo the same upcoming edge
// in empty stitches, reserving the filled light for actual detection.
export function sightStitches(c,fan){
 c.save();c.lineCap='round';c.lineJoin='round';c.setLineDash([.28,6]);
 c.strokeStyle='#60364bd1';c.lineWidth=3.26;c.stroke(fan);
 c.strokeStyle='#fff6bd';c.lineWidth=1.86;c.stroke(fan);
 c.restore();
}

// An idle hood covers the embroidered cloth. Bring its closed eyelid to
// the front hem, leaving the player's head and both feet clear.
export function shelteredEye(c,x,y){
 c.save();c.translate(x,y);c.lineCap='round';c.lineJoin='round';
 c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(0,-8.5,9,0);
 c.quadraticCurveTo(0,9,-9,0);c.closePath();
 c.strokeStyle='#fffbdb';c.lineWidth=2.5;c.stroke();
 c.fillStyle='#86efc8';c.fill();c.strokeStyle='#295555';c.lineWidth=1.25;c.stroke();
 c.beginPath();c.moveTo(-4,-.9);c.quadraticCurveTo(0,2.6,4,-.9);
 c.moveTo(0,1);c.lineTo(0,2.4);
 for(const side of [-1,1]){
  c.moveTo(side*2.7,.3);c.lineTo(side*3.5,1.65);
 }
 c.stroke();c.restore();
}
