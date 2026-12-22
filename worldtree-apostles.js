import {apostles} from './worldtree-apostle-data.js?v=cast396';

// Simulation, field speech and notebook all use the same base forms.
// The throne and ward are places, not alternate apostle variants.
export {apostles};
export const duelCast={bow:'neti',sword:'ifrit',rope:'belita',shroud:'shady',crown:'erpin',uros:'uros'};
export const duelApostle=id=>apostles[duelCast[id]];
export const residentId=kind=>kind==='royalErpin'?'erpin':kind==='wardPosher'?'posher':kind;
export const names={
 vivacious:'활발',innocent:'순수',depressed:'우울',mad:'광기',resonance:'공명',
 sprite:'요정',werebeast:'수인',dragon:'용족',phantom:'유령',elemental:'정령',witch:'마녀',
 front:'전열',middle:'중열',back:'후열',physical:'물리',magic:'마법',
 dealer:'딜러',supporter:'서포터',tank:'탱커'
};
export const disposition=id=>{
 const a=apostles[id];
 return a?names[a.personality]+' · '+names[a.race]:'';
};
export const formation=id=>{
 const a=apostles[id];
 return a?names[a.position]+' · '+names[a.attackType]+' '+names[a.role]:'';
};
export const voices={겨우살이:['mistletoe']};
for(const [id,a] of Object.entries(apostles)){
 if(id==='butter'||id==='uros')continue;
 voices[a.name]=[id,...(id==='erpin'?['royalErpin']:id==='posher'?['wardPosher']:[])];
}
