// The same doorway opens onto the refuge and frames Mistletoe's memory.
// Keep the atlas threshold (0,0) and its 82 x 78 silhouette. Rubble, when
// present, stays in front of the entrance as an independent story prop.
import {brush} from './worldtree-field-miniatures.js?v=petal334';

export function libraryArch(c,x,feet,scale=1){
 c.save();c.translate(x,feet);c.scale(scale,scale);
 const b=brush(c),edge='#553449',plum='#77485e',pink='#d39698',gold='#ffcf77';
 b.oval(0,-2,41,5,'#44213854');
 b.path('M-36-2V-30C-36-50-23-62 0-67Q36-59 36-32V-2Z','#8f5f78',edge,1.5);
 b.path('M-34-2V-27H34V-2','#69465f');
 const shade=c.createLinearGradient(0,-50,0,0);
 shade.addColorStop(0,'#24192e');shade.addColorStop(.77,'#472e46');shade.addColorStop(1,'#9f5c70');
 b.path('M-20-1V-27Q-20-44 0-49Q20-44 20-27V-1Z',shade,edge,2);
 for(const face of [-1,1]){
  c.save();c.scale(face,1);
  b.path('M17-5V-32L27-45L31-27V-6Z','#a2677e',edge,1.2);
  b.box(21,-33,15,29,1.7,'#c08088',edge,1.25);
  b.box(22,-29,3.2,21,1,'#f3b190');b.box(30,-30,5,23,1,'#945d75');
  b.box(18,-10,20,7,1.5,plum,edge,1.3);
  b.box(20,-10,16,2,.8,pink);
  b.box(17,-6,22,5,1.3,'#ac7280',edge,1.3);
  b.path('M18-5H33',null,'#ffbe94',1.1);
  b.path('M0-67Q11-62 27-57Q30-55 33-50L40-41H19L11-49L0-52Z','#694058',edge,1.3);
  b.path('M10-60L27-54L35-44H20L13-50Z',pink);
  b.path('M20-56L30-44M19-50L32-49',null,'#a2677e',1.2);
  b.path('M14-57L28-53',null,'#ffcda4',1.2);
  b.box(18,-42,22,5,2,'#875773',edge,1.2);b.box(20,-41,17,1.8,.7,'#e3a398');
  b.box(19,-37,19,5,1.2,pink,edge,1.2);b.box(20,-36,10,1.5,.6,'#ffd59d');
  b.path('M27-33L32-25L27-17L22-25Z','#894b51',edge,1);
  b.path('M27-31L30-25L27-20L24-25Z',gold);
  b.oval(27,-26,1,2,'#fff5b4');
  c.restore();
 }
 b.path('M0-75Q7-70 15-67L16-57Q15-48 0-42Q-15-48-16-57L-15-67Z','#c28389',edge,1.5);
 b.path('M0-71L12-64V-57Q12-51 0-46Q-12-51-12-57V-64Z','#623952',edge,1);
 b.path('M-11-65L0-71L11-65M-11-57Q-10-52 0-47Q10-52 11-57',null,'#ffdb8c',1.3);
 b.path('M-8-58Q-5-59 0-56Q4-59 8-58L6-53L0-51L-6-53Z',gold,'#be705b',.88);
 b.path('M0-58L-4-62L0-68L4-62Z',gold,'#d2845e',.8);
 b.path('M0-60L-1-63L0-65L2-62Z','#fffada');
 b.path('M-20-4H20L22 0H-22Z','#b57885',edge,1.25);
 b.path('M-18-3H16',null,'#f4bd99',1);
 c.restore();
}
