# G와 K의 걷기와 양손 공격

[G 연습](../../../worldtree.html?v=grip352&butter=G&trial=hook) · [K 연습](../../../worldtree.html?v=grip352&butter=K&trial=hook)

[《이상한 모자》의 보행과 검 동작](https://spritedatabase.net/file/6037)에서 가까운 손이 옷과 겹치는 방식, 방향을 바꾸는 몸과 칼끝의 이동 폭을 살폈다. 게임에 들어가는 그림은 프로젝트의 G·K 원화로 만들었다.

걷기 네 자세는 팔과 가방이 붙어 있는 원화를 쓴다. 공격할 때는 먼 쪽 소매를 먼저 그려서 몸 뒤로 숨기고 양손은 가슴 근처에 모은다. 옆모습과 정면의 소매에서 손 중심까지 거리는 168×256 셀 기준 25픽셀 이내로 둔다. 지팡이와 검의 손 위치, 검 끝 잔상, 수의의 트임은 같은 좌표를 쓴다. 밧줄과 돌진, 새총도 바뀐 손 위치를 따른다. 이동·타격 판정과 저장은 그대로다.

Playwright와 Chromium이 준비된 프로젝트 루트에서 아래 명령으로 23열 행동 시트와 8열 공격 시트를 만든다.

```sh
node tools/look348/pack.mjs
node tools/look348/pack.mjs --swing
node --test test/worldtree-{butter-looks,butter-stride,stroke}.test.js
```
