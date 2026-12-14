# 버터의 걸음과 정지

[G 연습](../../../worldtree.html?v=flow354&butter=G&trial=hook) · [K 연습](../../../worldtree.html?v=flow354&butter=K&trial=hook)

## 참고한 움직임

프로젝트에 보관된 [버터의 전투 이동](../../butter-original36/walk.webp)과 [기록](../../butter-original36/CREDITS.md)을 확인했다. 트릭컬의 Normal 스킨 Move 클립은 한 방향으로 달리는 두 걸음을 0.8초 동안 24장으로 담았다. 착지 후 다리가 접히고 상체가 조금 늦게 내려앉는다. 다리가 교차한 뒤에는 뒤꿈치를 들어 앞으로 내밀고 머리가 올라온다.

G와 K는 기존 네 방향 원화를 쓴다. 한 칸당 0.15초인 지상 이동에서 발을 뗄 때마다 한 발은 땅에 두고, 다리의 굽힘과 상체의 높이 차로 원작의 리듬을 표현했다. 원작 클립의 그림이나 런타임을 이 페이지에서 불러오지 않는다.

## 재생과 생성

한 주기는 기본 시트의 2·3·4·5열과 그 사이에 들어가는 전신 12장이다. 보조 시트의 마지막 6장은 양발별 3장씩 출발과 정지에 쓴다. 발, 손, 지팡이, 눈꺼풀, 수의가 한 시점을 공유한다. 추가 시트가 없으면 기존 네 자세가 재생된다. 동작 줄이기에서도 걸음과 발의 교대는 유지된다.

Playwright와 Chromium이 준비된 프로젝트 루트에서 실행한다.

```sh
node tools/look348/pack.mjs
node tools/look348/pack.mjs --steps
node --test test/worldtree-butter-looks.test.js test/worldtree-butter-stride.test.js test/worldtree-walk-motion.test.js
```
