// Optional, earned refinements. Keeping the values here makes the tool,
// cooldown display and save validation use the same rules.
export const REFINEMENTS={
 staff:{brief:'방패 깨기',name:'깊은 등불',effect:'지팡이로 잡몹의 정면 방패를 쳐 자세를 무너뜨린다 · 사거리와 등불 범위 +25%'},
 bow:{brief:'돌진에 더 힘이 실립니다.',name:'탄력 있는 고무줄',feeling:'돌진의 힘이 더 강해짐을 느낍니다.',effect:'돌진으로 무거운 적과 방패를 든 적도 밀어낸다. 지상에서는 돌진 중 방향을 한 번 꺾을 수 있다.'},
 sword:{brief:'넓게 내려찍기',name:'이프리트의 불꽃',effect:'내려찍기로 전방의 적과 풀을 넓게 벤다'},
 rope:{brief:'전리품 끌어오기',name:'긴 매듭',effect:'앞쪽 전리품에 올가미를 걸어 끌어온다 · 발판과 우로스 갈래를 붙드는 거리 +1칸'},
 shroud:{brief:'은신 기습',name:'가벼운 안감',effect:'수의를 여민 채 평소 속도로 걷기 · 들키기 전 첫 근접 공격으로 적의 자세를 무너뜨린다'},
 crown:{brief:'연사 되받기',name:'맑은 보석',effect:'왕관을 세우거나 방향을 바꾼 직후 드론 한 발 되받기 · 같은 연사의 잔탄 막기 · 보스 금빛 반사를 더 넓은 각도에서 받기'}
};
export const refinements=(raw,owned)=>new Set(Array.isArray(raw)?raw.filter(id=>Object.hasOwn(REFINEMENTS,id)&&owned.includes(id)):[]);
export const refined=(s,id)=>s.upgrades?.has(id)===true;
export const dashRecovery=s=>refined(s,'bow')&&!s.dungeons ? .36 : .48;
export const staffScale=s=>refined(s,'staff')?1.25:1;
export const cloakPace=s=>s.worn&&!refined(s,'shroud')?1.32:1;
export const ropeRange=s=>refined(s,'rope')?3:2;

export const SHROUD_AMBUSH={noticeGrace:.4,power:2};
// Earned stealth opens one melee contact, not permanent extra attack power.
// Snapshot before the normal attack unveils Butter. A patrol's first close
// glimpse has a short reaction grace, so a real one-tile approach can connect.
export function shroudAmbushTargets(s){
 if(!refined(s,'shroud')||!s.worn)return null;
 const targets=new Set();
 for(const e of s.foes){
  if(e.hp<=0||e.sentry||e.guardian||e.warden||e.shove||e.finishAt)continue;
  const a=e.awareness,newlySeen=a&&s.clock-a.noticedAt>=0&&s.clock-a.noticedAt<=SHROUD_AMBUSH.noticeGrace;
  // Losing sight for one frame is not forgetting an ongoing chase.
  if(!a||a.mode==='return'||newlySeen)targets.add(e.id);
 }
 return targets.size?targets:null;
}
