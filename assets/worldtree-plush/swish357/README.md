# 버터의 머리끝과 꼬리

[G 연습](../../../worldtree.html?v=swish357&butter=G&trial=hook) · [K 연습](../../../worldtree.html?v=swish357&butter=K&trial=hook)

[기존 걸음](../bounce356/README.md)의 한 주기 16장과 정지 6장에 머리끝과 꼬리의 움직임을 더했다. 다리를 가리던 사각형이 꼬리 뿌리까지 지우던 문제를 고치기 위해 허리 안쪽에서 꼬리를 그린다. 정면과 옆에서는 발이 꼬리보다 앞에 오고, 뒤에서는 꼬리가 발을 덮고 머리카락이 어깨와 꼬리 뿌리를 덮는다.

꼬리 끝은 양발이 교대할 때 좌우로 흔들리고 발이 닿은 뒤에 위로 따라온다. 머리끝은 가닥마다 휘는 폭과 방향을 달리했다. 멈출 때 마지막 발에 따라 움직임이 잦아든다. 게임은 완성된 전신 그림을 재생한다.

프로젝트 루트에서 Playwright와 Chromium으로 생성하고 검사한다.

```sh
node tools/look348/pack.mjs
node tools/look348/pack.mjs --steps
node --test test/worldtree-butter-looks.test.js test/worldtree-butter-stride.test.js test/worldtree-walk-motion.test.js
```
