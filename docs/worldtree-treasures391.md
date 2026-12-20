# 버터와 여섯 보물 G V391

[V392에서 달라진 연계 동작과 명중음, 돌진을 섞는 법](worldtree-treasures392.md)

## 엄지 하나로 교체하기

실행판 첫 화면에서 **전투·탐험 → 보물 연계**를 연다. 첫 과제는 갈대문의 **그늘 매듭**이다. 모험 중에는 **START → 보물**에서 가진 보물을 골라 연습할 수 있다. 첫 조작을 하기 전까지 적이 기다려 준다.

1. 오른쪽 **수의**를 한 번 누른다. **교체**에 밧줄 그림이 보인다.
2. **교체**를 누르고 아래로 쓸어 **밧줄**을 거쳐 **공격**까지 간다. 왼손은 이동 패드에 둬도 된다.
3. 보랏빛 매듭이 달린 적에게 기습이 들어간다. 한 번 더 해 볼 때는 밧줄에서 **돌진**을 거쳐 **공격**까지 쓸어 본다.

| 하고 싶은 일 | 터치 | 키보드 | 게임패드 |
| --- | --- | --- | --- |
| 보물만 바꾸기 | 교체 한 번 | Q 또는 C | RB |
| 바꿔서 바로 쓰기 | 교체에서 바로 아래 보물까지 밀기 | Q → X | RB → X 또는 RB와 X 함께 |
| 보물 목록 열기 | 보물 선택 또는 오른쪽 보물을 길게 누르거나 위로 밀기 | Tab | Y |
| 지금 든 보물과 짝 고정 | 보물 선택 → 짝 고정 → 두 번째 보물 | Tab → Q → 보물 번호 | Y → RB → 방향 → A |
| 수의에서 밧줄로 기습 | 수의 → 교체 → 밧줄 → 공격 | X → Q → X → Z | X → RB → X → A |

보물이 두 개면 교체만으로 번갈아 든다. 셋부터 **짝 고정**이 보인다. 예를 들어 수의와 밧줄을 고정해 두고 지팡이와 활을 차례로 썼다면 교체 한 번에 둘 중 마지막으로 든 보물이 돌아온다. 한 번 더 누르면 나머지 짝이 나온다. **고정 해제**를 누르면 직전 보물로 바꾸는 방식으로 돌아간다. 짝은 저장 칸마다 따로 기억한다.

## 여섯 가지 연계

| 연계 | 순서 | 화면에서 확인할 결과 |
| --- | --- | --- |
| 그늘 매듭 | 수의 → 밧줄로 교체 → 밧줄 → 공격 | 수의를 벗은 뒤 1.65초 안에 던진 밧줄이 앞을 막는 방패 하나를 먼저 노린다. 보랏빛 매듭이 달린 한 대상에게만 두 배로 들어간다. |
| 빛 반격 | 왕관 → 금빛 탄 반사 → 공격 | 에르핀이나 우로스의 방어를 무너뜨린 빛을 따라 한 번 공격한다. 적을 향해 서 있어야 하며 벽을 뚫지 않는다. |
| 바람 추격 | 돌진 → 공격 | 멀리 날아간 적이 착지할 때 바람이 닿는다. 가까이 떨어진 적은 직접 벤다. |
| 몰아베기 | 밧줄 → 돌진 → 공격 | 묶인 적과 함께 최대 두 칸을 밀고 벤다. 벽에 닿은 적만 벽 충격을 받는다. |
| 되당기기 | 돌진 → 밧줄 → 공격 | 날아간 적이 돌아온다. 일찍 당기면 바닥 충격을 포기하는 대신 바로 다음 공격을 잇는다. |
| 그림자 기습 | 수의 → 돌진 → 공격 | 적 뒤가 비어 있으면 통과한 뒤 돌아선다. 0.48초 안에 공격해 방금 지나온 적에게 한 번 기습한다. |

돌진은 낯선 자의 활을 얻은 뒤 장착한 다른 보물을 그대로 두고 쓸 수 있다. 키보드는 V, 게임패드는 LT다. 보스가 특정 보물을 쓰도록 하는 순간에는 교체 버튼이 숨겨진다. 수의에서 밧줄로 넘어갔다면 감시의 눈에는 다시 보인다.

연습은 기술이 실제로 맞았을 때 성공한다. **다시**와 **다음**은 키보드 R과 N으로도 동작한다. 본편에서 연 연습은 **복귀** 또는 **START → 원래 모험으로**를 사용한다. 첫 화면에서 들어간 체험은 **START → 첫 화면**으로 나온다. 연습 중의 전리품과 짝 변경은 본편에 기록되지 않는다.

## 실행과 검증

`worldtree.html?butter=G&trial=link-silk`에서 원본의 그늘 매듭을 바로 실행할 수 있다. 같은 방식으로 `link-drive`, `link-reel`, `link-shade`, `link-light`, `link-wind`를 사용할 수 있다. 묶어서 만든 실행판은 `worldtree.html?scene=combo`로 연다. 이전 버전이 브라우저에 남은 경우 온라인에서 `Butter-G-391.html?scene=combo`로 열면 최신 연습으로 들어간다.

브라우저 테스트는 새 프로필과 테스트용 저장을 사용한다. Node 24와 Playwright, Chromium을 사용했다. 실행판 제작에는 esbuild, sharp, pyftsubset이 필요하다. 먼저 `npm start`로 원본 서버를 켠 뒤 다른 터미널에서 실행한다.

```sh
npm test -- --test-concurrency=2
node tools/playtest-worldtree-links391.cjs
node tools/playtest-worldtree-g387.cjs
node tools/playtest-worldtree-g388.cjs
G367_PROGRESS=/tmp/g391-pc.json node tools/playtest-worldtree-g367.cjs
node tools/worldtree-offline/build.cjs /tmp/butter-g391
node tools/worldtree-offline/verify.cjs /tmp/butter-g391
node tools/worldtree-offline/verify-records.cjs /tmp/butter-g391
node tools/worldtree-offline/measure-play.cjs /tmp/butter-g391
PORT=4190 node tools/worldtree-offline/serve.cjs /tmp/butter-g391
```

실행판 서버가 켜진 동안 다른 터미널에서 새 게임을 시작해 오프라인으로 귀환까지 진행한다.

```sh
G367_OFFLINE=1 G367_TOUCH=1 G367_PROGRESS=/tmp/g391-phone.json node tools/playtest-worldtree-g367.cjs http://127.0.0.1:4190/
G367_OFFLINE=1 G367_TOUCH=landscape G367_PROGRESS=/tmp/g391-wide.json node tools/playtest-worldtree-g367.cjs http://127.0.0.1:4190/
```
