# 이프리트 전투 전신 · 305

손으로 검을 들어야 한다는 사용자 지적에 따라 이프리트의 준비·들어 올리기·타격·회수 네 자세를 네 방향으로 새로 그렸다. ImageGen에 기존 native187 이프리트 전신, 현재 이프리트의 검 그림, 원작 이프리트 초상을 실제 참조로 전달했다. 손과 칼자루와 칼날은 각 셀 안에 함께 그려져 있다. NPC의 가리키는 손에 회전하는 검을 따로 덧그리지 않는다. 버터와 다른 주민 그림은 수정하지 않았다.

처음 만든 후보에서 후면 타격의 칼끝이 아래를 향해, 후면 타격·회수를 위쪽으로 향하도록 이미지 도구로 수정했다. 두 생성 원본은 workspace/generated_images에 보존했다. 최종 출처와 해시는 atlas.json에 기록했다. 원작에서 추출한 전투 모션이나 사용자에게 승인받은 새 마스터로 표기하지 않는다.

atlas.webp는 128×128 셀 4열·4행이다. 방향은 정면·왼쪽·오른쪽·후면, 자세는 준비·들어 올리기·타격·회수 순서다. 모든 그림에 0.4의 공통 배율을 적용하고 고정 셀 중심과 행별 발 기준으로 포장했다. 알파 8 미만의 투명 잡음만 버렸다. 캐릭터 색상 변경·얼굴 교체·팔다리 분할·프레임별 크기 맞춤은 없다. PNG는 검토·재현용이며 게임은 무손실 WebP를 읽는다.

## 원작 참고

- [이프리트 초상](https://github.com/Triple3T/trickcaltool/blob/d15bb4c1f3f6d363939f851a434226bff9a77557/public/charas/Ifrit.png)
- [원작 스킬 설명을 기록한 팬 자료](https://github.com/Triple3T/trickcaltool/blob/d15bb4c1f3f6d363939f851a434226bff9a77557/src/locale/ko-KR.json)의 translation.skill.Ifrit
- [저학년 아이콘](https://github.com/Triple3T/trickcaltool/blob/d15bb4c1f3f6d363939f851a434226bff9a77557/public/skills/Icon_AdmissionSKill_Ifrit.png) · [고학년 아이콘](https://github.com/Triple3T/trickcaltool/blob/d15bb4c1f3f6d363939f851a434226bff9a77557/public/skills/Icon_GraduateSKill_Ifrit.png)

2026-12-13 원작 초상·아이콘·스킬 설명을 확인했다. 기본 검 공격, 지글짝 보글짝의 화염 지대, 캠프파이어의 도약·착지 폭발을 탑뷰 보스전으로 각색했다. 원작 전투 영상을 재생해 확인한 모션이라고 주장하지 않는다. 원작의 피해 계수와 11회 피격을 그대로 옮기지 않았다. 이 팬게임의 착지 충격은 퍼지는 불길 반경과 한 번의 피격 판정을 공유하며, 공중의 본체에 지상 근접 공격이 닿지 않는다.

트릭컬 캐릭터와 설정은 EPID Games 등 원 권리자의 소유다. 공개 팬 자료를 참고했으며 별도의 배포 허가가 확인된 것으로 표기하지 않는다.
