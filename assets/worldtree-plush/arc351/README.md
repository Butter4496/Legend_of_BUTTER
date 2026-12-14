# 버터의 양손 내려찍기

[기본](../../../worldtree.html?v=arc351&trial=hook) · [G](../../../worldtree.html?v=arc351&butter=G&trial=hook) · [K](../../../worldtree.html?v=arc351&butter=K&trial=hook)

네 방향마다 기존 전신 3장 사이에 8장을 넣었다. 몸을 뒤로 싣고, 발을 벌리며 검을 들고, 앞으로 쏠리며 내려친다. 판정은 기존처럼 0.12초에 들어간다. 검 끝을 따라 그린 잔상은 접촉 직후 사라지고, 손을 몸 쪽으로 회수하면 다시 빈손이 된다. 위를 볼 때는 머리카락이 손을 가린다.

검과 지팡이는 같은 손과 발을 쓴다. 수의도 옷만 덧입힌다. 기존 23열 그림과 충돌, 저장, 공격 속도는 그대로다. 추가 그림을 불러오지 못하면 원래 세 자세와 효과로 진행할 수 있다.

## 동작 참고

[Pixel Frog의 Tiny Swords](https://pixelfrog-assets.itch.io/tiny-swords) 전사 시연에서 짧은 베기와 잔상이 남는 순서를, [Universal LPC의 네 방향 베기](https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator/blob/master/spritesheets/body/bodies/male/slash.png)에서 지지하는 발과 몸을 돌리는 순서를 살폈다. 모든 그림은 이 프로젝트의 버터 원본과 전신 자세 생성기로 제작했다.

## 다시 만들기

Playwright와 Chromium이 있는 환경에서 프로젝트 루트에서 실행한다.

```sh
node tools/butter343/build.mjs --swing
node tools/look348/pack.mjs --swing
node --test test/worldtree-stroke.test.js
```
