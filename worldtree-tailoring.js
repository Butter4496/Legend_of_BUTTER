// Cut for the 168 × 256 G cell. Only cloth is painted here. The face,
// bangs, feet and the hands revealed by the two grips are the original cel.
import {paintPath} from './worldtree-painted-path.js?v=cup394';

const plum='#75466b',ink='#503044',shade='#58334f',rose='#b77594';
const wool='#ffebcc',nap='#dcae9e',piping='#88505c',gold='#ffcc72';
const head='M49 144 Q45 134 48 115 C49 93 66 86 85 87 C106 85 122 99 121 119 Q123 137 118 145 Q111 153 82 155 Q56 154 49 144Z';
const opening='M54 123 C54 105 68 100 84 100 C103 100 114 109 114 125 Q114 143 84 144 Q53 143 54 123Z';
// In profile the front edge is open. The lips and cheek form the outline.
const side='M62 110 Q66 87 94 88 C120 86 135 112 127 136 Q126 147 111 153 L77 153 L66 143 Q93 144 94 126 Q94 99 70 104Z';
const brim='M62 113 C63 98 79 94 89 105 Q99 114 97 129 Q95 143 72 144';
const back='M50 115 Q49 96 67 92 Q74 85 84 87 Q94 84 100 91 Q121 96 119 115 Q122 133 113 140 Q105 147 96 151 Q82 161 73 152 Q58 147 54 138 Q47 130 50 115Z';
const ease=x=>x*x*(3-2*x);

export function mantle(c,{profile,rear,swing,beat,fold,dx,dy}){
 const line=(d,color,w=1.9)=>paintPath(c,d,null,color,w);
 const fill=(d,color)=>paintPath(c,d,color);
 const sew=(d,color,edge=ink,w=2.05)=>paintPath(c,d,color,edge,w);
 if(!profile&&!rear){
  const face=new Path2D(opening);face.rect(0,0,168,256);c.clip(face,'evenodd');
 }
 // These folds trail the shoulder rather than the leading foot. Both
 // extremes of the walk keep the lower edge off the striped stockings.
 c.save();
 c.translate(-dx,-dy);
 if(fold){
  const tuck=ease(Math.min(1,fold/.74));
  c.translate(84,144);c.scale(1-.18*tuck,1-.76*tuck);c.translate(-84,-144);
  c.globalAlpha*=1-tuck*tuck;
 }
 const b=Math.max(-5,Math.min(5,beat));
 c.translate(84,143);c.transform(1,0,b/37,1,0,0);c.translate(-84,-143);
 if(profile){
  sew('M59 158 Q70 149 109 125 Q117 141 137 153 Q142 162 129 167 Q137 170 131 174 Q119 182 109 177 Q98 184 89 179 Q76 184 67 174 Q54 173 59 158Z',shade);
  fill('M62 159 Q68 149 84 145 Q107 128 109 132 Q116 146 136 154 Q139 163 125 165 Q130 171 121 172 Q111 177 105 169 Q92 180 79 171 Q67 174 62 166Z',plum);
  fill('M111 150 Q114 161 134 156 Q131 153 121 152Z M91 156 Q96 169 112 172 Q101 162 101 150Z M78 157 Q76 169 64 171 L71 151Z','#995a7d');
  line('M63 168 Q75 176 87 173 Q97 179 107 172 Q120 179 129 171 M127 165 Q136 165 136 159',rose,2.25);
 }else{
  sew('M52 133 Q49 148 36 158 Q34 167 43 170 Q38 176 50 179 Q61 184 70 178 Q79 181 85 174 Q100 183 110 178 Q126 180 129 168 Q135 165 133 157 Q119 148 116 133Z',shade);
  fill('M55 136 Q52 149 38 159 Q36 164 48 168 Q44 176 58 176 Q66 175 68 171 Q75 178 84 166 Q100 179 109 171 Q123 176 127 165 Q134 164 131 157 L112 134Z',plum);
  fill('M63 149 Q55 169 40 160 L52 152 L55 146Z M61 152 L67 153 Q65 171 50 172Z M103 148 Q111 166 124 166 Q113 172 107 166Z M115 145 Q123 155 131 159 Q123 164 117 157Z','#9d5c7b');
  line('M40 163 Q44 168 49 167 Q52 179 68 173 Q75 178 84 169 Q95 178 109 173 Q123 176 126 166 Q131 165 131 161',rose,2.35);
  if(!rear){
   sew('M74 146 Q81 160 70 178 Q79 177 84 174 Q92 180 99 177 Q93 162 95 148Z','#ffedd2',piping,1.8);
   fill('M78 157 L86 169 L94 159 L93 150 L79 149Z',nap);
   line('M83 156 L84 173','#b77875',1.45);
  }
 }
 c.restore();
 if(rear){
  sew('M52 137 L68 137 L109 136 L116 138 L115 145 L119 149 Q115 152 108 150 Q101 158 93 155 L84 163 L76 157 Q65 159 61 151 L53 152 L54 147 L48 148Z',wool,piping,1.8);
  fill('M53 139 L112 138 L104 148 L96 149 L84 158 L68 152Z',nap);
 }
 // Hood, lining, and the warm ivory facing of the folded inventory cape.
 const cover=profile?side:rear?back:head;
 sew(cover,shade);
 c.save();c.clip(new Path2D(cover));
 if(profile){
  fill('M62 88 L135 86 L133 128 Q123 144 103 143 L90 137 L86 100 L60 111Z',plum);
  fill('M74 94 Q109 80 122 105 Q103 94 89 104 L79 97Z','#a66889');
  line('M102 138 Q121 146 127 126',rose,1.6);
 }else{
  fill('M47 87 H122 V131 Q116 145 89 148 Q55 149 47 130Z',plum);
  fill('M54 110 Q61 86 88 89 Q101 89 111 102 Q88 93 71 105Z','#a46888');
  line('M68 95 Q75 91 84 92','#ce8da1',2.55);
 }
 c.restore();
 if(rear){
  // The closed eye also appears on the sewn patches in the loom house.
  line('M53 131 Q59 143 75 147 Q80 151 84 151 Q104 143 115 135',rose,2.05);
  line('M84 90 Q77 97 81 110','#ba7790',1.7);
  line('M69 119 Q83 133 99 119 M71 122 l-3 4 M80 125 l-1 5 M89 125 l1 5 M96 122 l3 4','#edb58a',2.5);
  fill('M84 111 L87 116 L84 120 L81 116Z',gold);
 }else{
  const rim=profile?brim:opening;
  line(rim,ink,profile?9.4:16);
  line(rim,nap,profile?6.2:12);
  line(rim,wool,profile?4.3:8);
  if(!profile)line('M57 111 Q67 98 84 98 Q99 98 107 106','#fff9e4',2.3);
 }
 // The ear pockets bend with the arc of the shoulders. Keep a loose tip
 // beyond the seam and a fine broken highlight on the top of each fold.
 function pocket(flip){
  c.save();c.translate(84,109);c.scale(flip,1);c.translate(-84,-109);
  if(profile)c.translate(1,1);
  c.translate(108,102);c.rotate((profile?.04:0)+flip*b*.022);c.translate(-108,-102);
  sew('M103 99 Q108 91 116 97 Q119 101 125 105 Q135 114 125 119 Q116 124 110 116 Q106 112 103 99Z',plum);
  fill('M107 98 Q113 92 120 103 Q131 109 127 114 Q119 117 111 109Z','#9b5d7e');
  line('M111 97 Q115 98 118 102 M122 106 L124 108','#c7869b',2.5);
  line('M111 114 Q117 121 126 116',rose,1.75);
  sew('M103 98 Q102 105 108 110 Q111 108 114 103 L108 98Z',wool,piping,1.65);
  c.restore();
 }
 pocket(1);if(!profile)pocket(-1);
 if(!rear&&!swing){
  c.save();c.translate(profile?75:84,148);
  sew('M0 0 Q-11 -7 -12 0 L-11 6 Q-4 7 0 2 Q7 7 12 5 L12 -2 Q9 -6 0 0Z',wool,piping,1.7);
  sew('M0 -4 L5 1 L0 7 L-5 1Z',gold,piping,1.9);
  line('M0 -2 L-2 0','#fffce3',1.8);
  c.restore();
 }
}
