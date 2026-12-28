// Authored verge objects. They are real solid props on the same cells that are
// painted in the field and notebook; they do not add another collision mask.
export const FIELD_DRESSINGS={
 witch:{kind:'heath',cells:[[17,7],[20,8],[19,11],[9,12],[15,12],[10,13],[14,13]]},
 hub:{kind:'hedge',cells:[[10,4],[22,6],[17,9],[19,9],[10,11]]},
 southwall:{kind:'hedge',cells:[[10,2],[14,2],[10,3],[14,3]]},
 // Leave an eastward step out of the old corner tiles in the canal,
 // foothills and construction site, including when they are checkpoints.
 freightCut:{kind:'limestone',cells:[[9,7],[14,10],[20,10],[9,13],[18,14]]},
 millRace:{kind:'hedge',cells:[[3,4],[5,4],[18,7],[8,8],[7,9],[4,10],[14,10],[18,12]]},
 fenroad:{kind:'heath',cells:[[17,4],[21,6],[20,7],[19,9],[10,11],[17,12],[3,13]]},
 falls:{kind:'limestone',cells:[[11,4],[16,4],[2,8],[11,8],[15,8],[21,8],[3,9],[9,12],[23,12]]},
 lake:{kind:'hedge',cells:[[5,3],[9,3],[22,8],[17,9],[23,12],[10,14],[16,14]]},
 foot:{kind:'limestone',cells:[[15,4],[14,8],[14,10],[22,11],[20,12]]},
 // Keep the central work apron, sidestep lane and the drone's approach open.
 works:{kind:'limestone',cells:[[10,2],[10,4],[7,5],[9,5],[4,10],[16,10],[21,10],[16,12],[21,12]]},
 switchyard:{kind:'limestone',cells:[[6,3],[22,6],[3,7],[20,8],[4,9],[11,12],[6,13],[8,13]]}
};
export function addFieldDressings(scenes){
 for(const [id,{kind,cells}]of Object.entries(FIELD_DRESSINGS))for(const [x,y]of cells){
  const map=scenes[id];
  if(map.tiles[y]?.[x]!=='.'||map.props.some(p=>p.x===x&&p.y===y)||map.exits.some(e=>e.x===x&&e.y===y))throw Error('Invalid field verge '+id+' '+x+','+y);
  map.props.push({kind,x,y,fieldEdge:true,sceneryScale:kind==='hedge'?.68:kind==='heath'?.78:.67});
 }
}
// Ground-level footprints of masonry, decks and service buildings, in native
// world pixels. A canopy may overhang them; a trunk/root must not grow on them.
export const BUILT_FOOTPRINTS={
 southwall:[[40,20,330,80],[470,20,757,80],[288,250,448,304]],
 hub:[[288,25,480,67],[480,94,608,131]],
 works:[[135,79,224,108],[492,112,604,138]],
 freightCut:[[197,46,322,101],[318,350,485,420]],
 millRace:[[284,222,480,266],[331,300,400,351]]
};
export function clearSceneryRoot(id,x,feet,scale=1){
 const left=x-19*scale,right=x+19*scale,top=feet-9*scale,bottom=feet+5*scale;
 return !(BUILT_FOOTPRINTS[id]??[]).some(([l,t,r,b])=>left<r&&right>l&&top<b&&bottom>t);
}
