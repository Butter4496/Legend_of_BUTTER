# 버터와 여섯 보물 G · 등장인물 374

트릭컬 리바이브의 캐릭터와 디자인 권리는 EPID Games 및 각 권리자에게 있습니다. 이 폴더에는 프로젝트에서 쓰던 캐릭터를 바탕으로 이미지 생성 도구를 이용해 다시 그린 팬게임용 전신 그림과 패킹 기록을 담았습니다. 원작에서 추출한 시트가 아닙니다.

## 그림과 참고 자료

- 선색·눈·볼·머리와 몸 비율은 이 게임의 [버터 G 원화](../swish357/G.png)를 기준으로 삼았습니다. 버터 원화와 동작 시트는 그대로 유지합니다.
- 프로젝트의 [마을](../residents363/), [결투](../cast300/), [이프리트](../ifrit305/), [걷기](../boss-walk306/), [필드 적](../cast203/), [우로스](../../worldtree-elias/journey-uros.webp), [에르핀과 셰이디 자료](../../trickcal-elites71/), [적 포스터](../../trickcal-enemies43/)를 참고했습니다. 기존 파일은 보존했습니다.
- 머리색, 눈매, 모자, 뿔과 장신구는 [트릭컬 인물 초상 모음](https://github.com/Triple3T/trickcaltool/tree/d15bb4c1f3f6d363939f851a434226bff9a77557/public/charas)과 [겨우살이 초상](https://cheeky.tsuncloud.com/deploy/com.epidgames.trickcalrevive/sprites/rawsprites/dialogue/herohead/noone/Noone.png)도 대조했습니다. 외부 이미지 자체는 이 배포본에 넣지 않았습니다.

## 시트 구성

사람은 앞, 왼쪽, 오른쪽, 뒤 순서입니다. 오른쪽은 왼쪽 전신을 반전한 칸입니다. 행 번호는 0부터 셉니다.

| 파일 | 구성 | 기준점 |
|---|---|---|
| npcs | 가비아, 나이아, 이프리트, 벨리타, 포셔, 메죵, 사리, 베루, 겨우살이, 에슈르 순서로 기본·눈 감기·손짓 각 3행 | 128칸, 발끝 118 |
| erpin | 왕관 착용 0·1·4행, 전달 3·7행, 전달 후 2·5·6·8행 | 160칸, 발끝 146 |
| relic | 네티와 셰이디가 각각 3행 | 160칸, 발끝 134 |
| ifrit | 결투 동작 4행 | 160칸, 발끝 134 |
| walk-* | 네티, 이프리트, 벨리타, 셰이디, 에르핀, 포셔의 두 걸음 4행 | 160칸, 발끝 134 |
| uros | 기본, 준비, 공격, 경직, 부유 자세 두 장. 4→0→5→1 순으로 부유 | 160칸, 옷자락 134 |
| field | 포크, 너구리, 돌 인형, 호박, 곰 병사, 물방울 요정 | 128칸, 기준선 96 |
| patrol | 드론과 경비병 | 128칸, 기준선 96 |
| pass | 산길 주술사와 약탈자 | 128칸, 기준선 96 |

필드 적은 종마다 정지·두 걸음·준비·공격·피격 6가지 동작을 가지며, 각 동작의 세 칸은 앞·왼쪽·뒤입니다. 오른쪽은 그릴 때 반전합니다. 보호구, 손에서 떨어지는 구슬, 우로스의 투척 무기와 포셔의 약수레는 상태에 따라 별도로 그립니다. 얼굴이나 팔다리만 떼어 회전하지 않습니다.

## 다시 묶기

별도 파일 `Butter-G-374-art.zip`의 `paintings/`에 투명 PNG 원화 28장을 넣었습니다. `atlas.json`에 원본과 결과의 SHA-256, 칸 크기와 기준점이 있습니다. Node.js와 sharp 0.35.5 환경에서 저장소 루트 기준으로 실행합니다.

```sh
node tools/pack-worldtree-cast374.cjs /path/to/paintings /tmp/cast374
diff -r --exclude=CREDITS.md assets/worldtree-plush/cast374 /tmp/cast374
node --test test/worldtree-cast374.test.js
```
