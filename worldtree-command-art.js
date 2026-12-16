import {icon,drawTreasure} from './worldtree-journey-art.js?v=vault360';
import {uiSurface} from './worldtree-render-density.js?v=quality314';
import {brassLantern} from './worldtree-lantern-art.js?v=weave339';
import {wash,glint,mint,honey} from './worldtree-effect-ink.js?v=ink368';

// The journal, C and X use the inventory art. Z shows the weapon in motion
// and V shows the rush, which stays available after changing equipment.
export function attackIcon(canvas,art,weapon){
 const {c,width,height}=uiSurface(canvas);
 c.save();c.scale(width/40,height/40);
 c.beginPath();c.moveTo(4,24);c.bezierCurveTo(3,6,23,-1,36,8);
 c.bezierCurveTo(17,5,12,15,4,24);
 wash(c,'#fff6c4','#ae604e',1.3);
 c.beginPath();c.moveTo(3,15);c.quadraticCurveTo(4,9,11,5);wash(c,null,'#c17553',1.4);
 c.translate(19,23);if(weapon==='staff')c.rotate(.65);
 drawTreasure(c,art,weapon,0,-17,34);
 c.restore();
}
export function dashIcon(canvas){
 const {c,width,height}=uiSurface(canvas);
 c.save();c.scale(width/40,height/40);
 // Folded flight feathers on a broad, forward pointing shape.
 c.beginPath();c.moveTo(3,30);c.bezierCurveTo(14,26,11,10,24,9);
 c.quadraticCurveTo(31,9,38,4);c.quadraticCurveTo(37,12,30,16);
 c.lineTo(34,15);c.quadraticCurveTo(30,23,22,23);c.lineTo(26,24);
 c.quadraticCurveTo(21,31,3,30);
 wash(c,'#81bfad','#435866',1.65);
 c.beginPath();c.moveTo(9,28);c.bezierCurveTo(18,21,13,11,31,11);
 c.quadraticCurveTo(23,13,18,21);c.quadraticCurveTo(17,24,9,28);
 wash(c,mint[2]);
 c.beginPath();c.moveTo(9,19);c.lineTo(3,19);c.moveTo(6,24);c.lineTo(1,24);
 c.moveTo(13,14);c.lineTo(10,14);wash(c,null,mint[0],1.75);
 glint(c,22,7,4,honey);
 c.restore();
}

export function toolIcon(canvas,art,tool){
 if(tool!=='lampOn'&&tool!=='lampOff'){icon(canvas,art,tool);return;}
 const {c,width,height}=uiSurface(canvas),on=tool==='lampOn';
 brassLantern(c,width*.46,height*.525,on,Math.min(width,height)/20);
 if(on)glint(c,width*.83,height*.25,width*.127,honey);
}
