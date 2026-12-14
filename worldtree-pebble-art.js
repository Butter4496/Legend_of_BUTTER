// The same small, rounded stone serves ammunition drops, flight and fragments.
// It is painted at the final canvas density, without a low-resolution block rig.
export function pebble(c,x,y,size=10){
 c.save();c.translate(x,y);c.scale(size/10,size/10);c.lineJoin='round';c.lineWidth=1.15;
 c.beginPath();c.moveTo(-4,2);c.quadraticCurveTo(-5,0,-3.5,-2);c.lineTo(-1,-3.7);c.quadraticCurveTo(1.6,-4.4,3.6,-1.8);c.lineTo(4.5,.9);c.quadraticCurveTo(4.4,3,1.9,3.3);c.lineTo(-2,3.1);c.closePath();
 c.fillStyle='#9d9f91';c.fill();c.strokeStyle='#656c62';c.stroke();
 c.beginPath();c.moveTo(-3.1,-.4);c.lineTo(-.7,-2.7);c.quadraticCurveTo(.9,-3.1,2.3,-1.3);c.lineTo(.2,-.8);c.closePath();c.fillStyle='#d2ceba';c.fill();
 c.beginPath();c.moveTo(.3,.4);c.lineTo(3.7,.2);c.quadraticCurveTo(3.6,2.1,1.5,2.4);c.lineTo(-.5,2.3);c.closePath();c.fillStyle='#818b7a';c.fill();c.restore();
}
export function pebblePile(c,x,feet){
 c.save();c.fillStyle='#5b625536';c.beginPath();c.ellipse(x,feet+1,7,2.2,0,0,Math.PI*2);c.fill();c.restore();
 pebble(c,x-3.3,feet-1,8);pebble(c,x+3.3,feet-1.3,7);pebble(c,x,feet-4.2,7);
}
