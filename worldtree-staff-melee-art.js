import {drawHeldStaff,drawArmedButter} from './worldtree-held-staff.js?v=bow343';
import {staffPose} from './worldtree-butter-equipment.js?v=bow343';
export {staffPose};
import {drawSwordSwing} from './worldtree-swing-weapon.js?v=mantle340';

export function drawStaffMelee(c,art,x,feet,face,clock,options,swing){
 const {u,frame}=staffPose(swing,clock);
 if(swing.weapon==='sword'&&drawSwordSwing(c,art,x,feet,face,clock,options,frame-5))return;
 if(swing.weapon==='sword'){drawArmedButter(c,art,x,feet,face,clock,options,'sword',u);return;}
 drawHeldStaff(c,art,x,feet,face,clock,{...options,weaponPhase:u},frame);
}
