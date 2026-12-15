# 버터의 웃는 달리기

[G 연습](../../../worldtree.html?v=skip355&butter=G&trial=hook) · [K 연습](../../../worldtree.html?v=skip355&butter=K&trial=hook)

[버터 전투 이동 자료](../../butter-original36/CREDITS.md)의 눈웃음과 팔을 벌리는 자세를 참고했다. G와 K의 얼굴 방향에 맞춰 눈매와 볼을 그리고 뒷모습은 원래 머리카락을 그대로 썼다. 착지할 때 무릎을 굽혔다가 반대 발의 뒤꿈치를 높이 접는다. 두 발이 교대하는 동안 머리와 어깨가 한 번 기울고 몸은 두 번 솟는다.

기존 한 칸 이동 시간 0.15초와 [16장 구성](../flow354/README.md)을 유지한다. 양손의 위치는 무기를 그릴 때도 같은 식으로 계산한다. 멈출 때는 세 자세를 거쳐 팔을 내리고 눈을 뜬다.

프로젝트 루트에서 Playwright와 Chromium으로 두 시트를 생성하고 검사한다.

```sh
node tools/look348/pack.mjs
node tools/look348/pack.mjs --steps
node --test test/worldtree-butter-looks.test.js test/worldtree-butter-stride.test.js test/worldtree-walk-motion.test.js
```
