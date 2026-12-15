# 버터의 발 디딤과 정지

[G 연습](../../../worldtree.html?v=bounce356&butter=G&trial=hook) · [K 연습](../../../worldtree.html?v=bounce356&butter=K&trial=hook)

[웃는 달리기](../skip355/README.md)의 두 걸음 16장과 마지막 발에 따른 정지 3장씩을 유지했다. 옆에서 본 두 다리의 시작점을 치마 중심으로 모아 발이 엇갈릴 때 무릎이 앞으로 접힌다. 팔은 옷의 회전축을 따라가고 손목은 어깨보다 한 장 늦게 방향을 바꾼다. 머리 위 잔머리는 착지 뒤에 튀어 오른다. 멈출 때 눈을 반쯤 뜨고 볼이 옅어지는 자세를 거쳐 대기로 돌아간다.

기존 G·K 원화로 전신 시트를 미리 만든다. 전투와 대기는 기존 그림을 그대로 쓴다. 이동 속도와 충돌 기준은 같다.

프로젝트 루트에서 Playwright와 Chromium으로 생성하고 검사한다.

```sh
node tools/look348/pack.mjs
node tools/look348/pack.mjs --steps
node --test test/worldtree-butter-looks.test.js test/worldtree-butter-stride.test.js test/worldtree-walk-motion.test.js
```
