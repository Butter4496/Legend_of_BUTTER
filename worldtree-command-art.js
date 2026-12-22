import {icon,drawTreasure} from './worldtree-journey-art.js?v=vault360';
import {uiSurface} from './worldtree-render-density.js?v=quality314';
import {brassLantern} from './worldtree-lantern-art.js?v=weave339';
import {wash,glint,mint,honey} from './worldtree-effect-ink.js?v=ink368';
import {pawBadge} from './worldtree-chain-art.js?v=chain395';

// The journal, C and X use the inventory art. Z shows the weapon in motion
// and V shows the rush, which stays available after changing equipment.
export function chainIcon(canvas,beat){
 const {c,width,height}=uiSurface(canvas);
 c.save();c.translate(width/2,height/2);c.scale(width/21,height/21);
 pawBadge(c,beat);c.restore();
}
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

export function dodgeIcon(canvas){
 const {c,width,height}=uiSurface(canvas);
 c.save();c.scale(width/40,height/40);
 // A pair of slipstreams and the same four-point glint as a clean dodge.
 c.beginPath();c.moveTo(4,23);c.bezierCurveTo(9,6,31,2,36,15);
 c.bezierCurveTo(28,8,15,14,11,25);c.quadraticCurveTo(9,29,7,30);
 c.quadraticCurveTo(8,24,4,23);
 wash(c,'#81bcde','#485674',1.5);
 c.beginPath();c.moveTo(4,15);c.quadraticCurveTo(7,8,16,6);wash(c,null,'#6a789a',1.6);
 c.beginPath();c.moveTo(14,27);c.quadraticCurveTo(17,16,30,15);c.quadraticCurveTo(20,18,19,28);
 wash(c,'#fff4c4','#605472',1.25);
 glint(c,29,12,8,honey,.13);
 c.restore();
}
