// An optional shortcut belongs to the campaign record. The first member
// is the most recently held, so using a third tool doesn't lose either end.
export function readPair(value,owned){
 if(Array.isArray(value)&&value.length===2&&value[0]!==value[1]&&owned.includes(value[0])&&owned.includes(value[1])){
  return [...value];
 }
 return null;
}
export function pairWith(s,id){
 if(id===null){
  if(!s.quickPair)return false;
  s.quickPair=null;
 }else{
  const pair=readPair([s.equipped,id],s.owned);
  if(!pair)return false;
  s.quickPair=pair;
 }
 s.revision++;return true;
}
export function swapTarget(s){
 const pair=s.quickPair;
 if(!pair)return s.previous;
 return s.equipped===pair[0]?pair[1]:pair[0];
}
export function rememberMember(s,id){
 if(s.quickPair?.[1]===id)s.quickPair.reverse();
}
