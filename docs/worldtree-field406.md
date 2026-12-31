# 버터와 여섯 보물 G V406

## 첫 5분에 확인할 것

- **새 모험 시작**을 고르고 겨우살이의 기억 세 장을 넘긴다. 다음 장을 눌러도 버튼이 움직이지 않는다.
- 마녀 왕국 입구 왼쪽에 있는 겨우살이에게 지팡이를 받는다. 바로 걸으면 보물이 손으로 내려온다. 그대로 서 있으면 획득 동작을 끝까지 볼 수 있다.
- 꽃울타리를 지나 동쪽으로 가서 에르피엔 외곽에 들어간다. 왼쪽 빵집 정면에서 위를 누르면 문에 닿는다. 이정표는 문 오른쪽에 남아 있다. 광장 위에서 에르핀과 마주 서면 무기가 얼굴 뒤로 간다.
- 광장에서 남쪽으로 내려가 첫 적을 쓰러뜨리고 골드를 줍는다. 오른쪽 위 **수첩**에서 버터가 본 것과 첫 골드로 살 수 있는 장식을 확인한다. 터치에서는 장식을 눌러 미리 본 다음 구매를 확정한다.
- 보물을 두 개 이상 찾은 기록에서는 보물 교체 창에서 손을 떼기 전에 선택을 바꿔 본다. 손가락을 바깥으로 빼면 취소가 표시된다. 첫 화면에서 기록을 바꾸면 그 모험에서 모은 보물 수에 따라 세계수에 빛이 들어온다.

## 변경 이유와 검증 방법

| 장면 | 405.9에서 보인 문제 | 406.1에서 확인할 차이 |
| --- | --- | --- |
| 첫 화면과 회상 | 제목과 인물이 배경에 묻히고, 그림 크기에 따라 넘기기 버튼이 이동했다. | 세계수와 버터가 보이는 첫 화면, 같은 틀의 회상 세 장과 고정된 버튼을 쓴다. |
| 숲과 에르피엔 | 길이 열려도 한 화면 너비를 모두 이동하는 동안 기다려야 했다. | 가로 800×372에서 같은 방향 입력으로 세 연결로를 25ms 간격으로 측정했다. 가로 전환이 1,175ms에서 750ms로 줄었다. 계단과 문 통과 동작은 그대로다. |
| 보물을 받는 순간 | 바로 걸을 때도 최대 2초 동안 빈손처럼 보였다. | 걷기 시작하면 약 0.24~0.29초에 손으로 당겨 온다. 대사와 실제 장비 획득 시점은 그대로다. |
| 첫 전투 | 마지막 타격과 획득 알림이 겹치고 첫 골드가 상점 안내에 묻혔다. | 닿은 자리의 타격, 쓰러짐, 지갑으로 들어오는 동전을 구분했다. 상점 안내는 수첩에서 본다. |
| 걸음과 조작 | 숲과 석재 바닥의 반응이 같았고 벽을 미는 동안에도 발을 확인하기 어려웠다. | 실제로 디딘 발밑에서만 흙먼지나 풀잎이 움직인다. 지면별 발소리와 동작 줄이기 설정을 확인한다. |
| 빵집 | 입구 이정표가 동선을 막았고 가로로 돌리면 보온 보자기 구매 버튼이 잘렸다. | 이정표를 한 칸 옮기고 진열대에 세 품목과 잔액을 함께 표시한다. 빵집과 빵수레의 재고는 구분한다. |
| 왕궁과 피난처 | 왕좌와 선반에서 다른 해상도의 윤곽이 튀었고 쪽지를 읽자 책상도 사라졌다. | 왕좌와 단상, 창가, 책장을 주변 재료에 맞춰 그렸다. 쪽지만 펼쳐지고 재접속해도 책상과 등불은 남는다. |
| 광산, 재의 골목, 빗속 서가 등 | 가로와 세로 194장 중 18장, 11곳에서 바닥 밖 회색 여백이 보였다. 가장 큰 여백은 14.6%였다. | 카메라가 지형 경계를 넘어도 같은 좌표에 암벽, 벽돌, 물을 그린다. 같은 194장을 다시 측정했을 때 회색 띠가 나온 화면은 0장이었다. |

## 기록과 실행

기존 G의 저장 형식, 공격 판정, 적 체력, 보상, 대사와 이야기 순서는 유지했다.
빵집 이정표 자리처럼 통행 가능 여부가 달라진 곳은 구버전 좌표로도 불러오기를 확인했다.
[안드로이드판](../tools/worldtree-android/README.md)은 기존 앱을 지우지 않고 같은 서명의 APK를 덮어 설치한다.
PC 압축본은 안드로이드판의 브라우저 내보내기와 같은 방식으로 만든다. 앱에서 추출한 그림과 글꼴 72개를 원본 그대로 쓴다.
압축을 풀어서 `worldtree.html`을 연다. 브라우저마다 파일 위치에 따른 저장 공간이 다르므로
옛 파일의 **기록 → 파일로 저장**으로 백업하고 새 파일의 **기록 → 빈 기록 → 파일 불러오기**로 옮길 수 있다.

## 검사에서 확인한 내용

- 기본 테스트 2,484개가 모두 통과했다. 건너뛴 항목은 없다.
- 터치 본편은 세로 390×844와 가로 844×390에서 원본을, 작은 가로 480×274에서 경량판을 사용했다. 마주친 세 정령과 동행하고 왕관 동쪽 회랑부터 진행했다. 마지막 귀환 후 재접속까지 85개 지역을 지났고, 세 실행의 231개 지점에서 진행 기록이 모두 같았다.
- 키보드 본편은 왕관 서쪽부터 진행했다. PC 압축본에서 푼 파일을 WebKit에서 직접 열고 Chromium에서 같은 내용으로 재생했다. 각각 1,181회 조작해 마지막까지 진행했고, 231개 지점의 저장값이 일치했다. 모든 검사는 브라우저 입력과 테스트 시계를 사용했다. 실기기에서 플레이한 시간이나 실제 화면 주사율과는 다르다.
- 405.9의 PC와 터치 기록 462개는 원래 위치로 불러왔다. 옛 지형에 놓을 수 있는 7,318가지 경우 중 새 이정표 자리인 (9, 7)에서 시작시킨 10건은 (9, 6)으로 옮겨졌다. 모두 걸어서 나갈 수 있고 두 번째 불러오기도 같았다.
- V404 테스트 기록 436개와 옛 배치의 6,720가지 위치도 별도로 확인했다. 기존 장비, 업그레이드, 체력, 지갑, 처치와 던전 진행 기록을 보존했다.
- 키보드, 게임패드, 세로와 짧은 가로 터치에서 도토리 랠리 실패 후 재시도, 9회 정타, 홈런 3회와 본편 복귀를 확인했다. 경량판의 자동 검사에서는 매 타격마다 버튼 위치가 안정되길 기다리다가 기회를 놓치는 경우가 있었다. 화면에 보이는 버튼의 중심을 미리 확인한 뒤 신호가 뜨면 실제 터치를 보냈다. 접촉 횟수와 제한 시간은 그대로다. 반격과 연속 공격은 한 프레임이 417ms 지연되는 조건에서도 네 조작 환경을 확인했다.
- 설치 파일에서 꺼낸 게임을 Chromium에서 실행했다. 저장 세 칸, 내보내기 두 방식, 잘못된 기록 거절, 첫 그림 재시도, 13초 지연, 회전, 뒤로 가기, 47개 연습에서 본편 기록 보존을 확인했다. PC 압축본도 앱의 내보내기 결과와 대조하고 오프라인 실행과 재접속을 확인했다.
- WebKit 26.5에서 경량판과 브라우저판 HTML을 로컬 경로로 열었다. 568×320과 390×844에서 새 게임, 연습 8개, 종과 새총, 이어하기를 확인했다. 원본 PC 파일과 모바일 브라우저 사이의 기록과 도전 점수 왕복도 확인했다.
- Android 15 에뮬레이터에서 405.9의 첫 골드까지 진행하고 APK를 지우지 않고 업데이트했다. 406.1의 첫 번째 기록에서 남쪽 성벽길 (12, 4), 체력 3, 지팡이, 첫 적 처치, 1골드, 돌 8개가 그대로였다. 복귀 직후 전체 저장값도 일치했다. 새 2번 기록의 첫 보상까지 진행한 다음 1번 기록에서 WebView 렌더러를 두 번 종료해도 매번 이어하기로 돌아왔다.

## 렌더링 관찰

같은 Chromium의 800×372 터치 화면에서 두 APK의 내장 파일을 번갈아 열었다.
에르피엔 이동, 네티전, 재의 골목을 버전별로 네 번씩 재생했을 때 프레임 간격의 중앙값은
세 장면 모두 16.7ms였다. 첫 비교에서 재의 골목의 처리 시간이 늘어 별도로 더 확인했다.

아래는 재의 골목에서 화면을 먼저 90프레임 그린 다음 각 버전에서 대기와 연속 공격을
각각 8번 재생한 결과다. 프레임 간격은 브라우저의 애니메이션 콜백 간 시간이다.
처리 시간은 콜백 안에서 사용한 시간으로, 그래픽 장치의 전체 작업 시간은 포함하지 않는다.

| 재의 골목 | 405.9 | 406.1 |
| --- | ---: | ---: |
| 대기 중 처리 시간 중앙값 | 4.20ms | 4.85ms |
| 공격 중 처리 시간 중앙값 | 6.20ms | 6.15ms |
| 공격 중 프레임 간격 중앙값 | 16.7ms | 16.7ms |
| 공격 중 프레임 간격 95백분위 | 33.4ms | 33.4ms |
| 8회 공격 구간에서 100ms를 넘은 프레임 간격 | 12회 | 12회 |

브라우저와 에뮬레이터 결과다. 실제 휴대폰의 체감 속도와 배터리 사용량은 측정하지 않았다.

## 검사를 다시 실행하려면

프로젝트 루트에서 `npm start`로 소스판을 실행하고 다른 터미널에서 다음 명령을 실행한다.
브라우저 검사는 Playwright를 사용하고 저장 기록은 모두 임시 프로필에 만든다.

~~~sh
base=http://127.0.0.1:4173/
npm test -- --test-concurrency=1
node tools/playtest-worldtree-g406.cjs "$base"
node tools/playtest-worldtree-pantry406.cjs "$base"
node tools/playtest-worldtree-rally393.cjs "$base"
G394_STALL=1 node tools/playtest-worldtree-parry394.cjs "$base"
G394_STALL=1 node tools/playtest-worldtree-chain395.cjs "$base"
node tools/playtest-worldtree-edges406.cjs "$base"
out=$(mktemp -d)
node tools/worldtree-offline/build.cjs "$out" "$out/avif" --compact
node tools/worldtree-offline/verify.cjs "$out"
node tools/worldtree-offline/verify.cjs "$out" --compact
node tools/worldtree-offline/verify-records.cjs "$out"
node tools/worldtree-offline/verify-returns.cjs "$out"
node tools/worldtree-offline/verify-webkit.cjs "$out"
G367_PROGRESS="$out/pc.json" G398_ATTACHMENT="$out/Butter-G-406-Mobile.html" \
  node tools/playtest-worldtree-g367.cjs "$base"
G406_ROUTE="$out/pc.json" G406_SHOTS="$out/atlas" \
  node tools/playtest-worldtree-edges406.cjs "$base"
for mode in compact landscape 1
do
  edition=Mobile
  if [ "$mode" = compact ]; then edition=Play; fi
  G367_TOUCH="$mode" G397_SPIRITS=1 G405_EAST_FIRST=1 G367_PROGRESS="$out/$mode.json" \
    G398_ATTACHMENT="$out/Butter-G-406-$edition.html" node tools/playtest-worldtree-g367.cjs "$base"
done
~~~

97곳의 화면 검사에서는 본편 진행 중 저장한 좌표 중 경계에 가까운 지점을 고른다.
따로 기록하지 않고 지나친 방과 선택 구역은 테스트 기록을 복제해 실제 입구 좌표에 놓는다.
캔버스 밑색이 그대로 보이는 픽셀을 센다. HUD 아래도 검사하고 퇴역한 지팡이 던전은 제외한다. 새 게임부터 끝까지의 이동과 전투는 별도 본편 재생으로 확인한다.

이전 기록 검사는 압축을 푼 그 버전의 소스 루트와 그 버전에서 완주한 검사 파일을 쓴다.

~~~sh
node tools/check-worldtree-legacy405.mjs "$legacy_tree" "$legacy_pc" "$legacy_touch"
~~~

## 안드로이드판과 같은 원본을 넣은 PC 압축본

서명이 끝난 설치 파일을 `build/Butter-G.apk`로 두고 프로젝트 루트에서 실행한다.
앱의 **브라우저판 저장**과 같은 내보내기 코드를 사용한다. 실행 파일에 개인 기록이나 서명 키는 들어가지 않는다.

~~~sh
out=$(mktemp -d)
java -m jdk.compiler/com.sun.tools.javac.Main -d "$out" \
  tools/worldtree-android/PortableGame.java tools/worldtree-android/VerifyPortable.java
java -Xmx32m -cp "$out" io.github.butter4496.legendofbutter.VerifyPortable \
  build/Butter-G.apk "$out/worldtree.html"
node tools/worldtree-android/verify.cjs build/Butter-G.apk --full --device-copy "$out/worldtree.html"
zip -j -9 build/Butter-G-406-PC.zip "$out/worldtree.html"
~~~

브라우저용 빌드가 있는 디렉터리를 `$web`으로 두면, 데스크톱 파일과 브라우저판 사이에서
기록과 도전 점수를 실제 JSON 파일로 왕복시키는 검사도 실행할 수 있다.

~~~sh
G390_DEVICES=transfer G406_DESKTOP="$out/worldtree.html" \
  node tools/worldtree-offline/verify-records.cjs "$web"
G406_WEBKIT=1 G390_DEVICES=transfer-file G406_DESKTOP="$out/worldtree.html" \
  node tools/worldtree-offline/verify-records.cjs "$web"
G406_WEBKIT=1 G367_PROGRESS="$out/local-pc.json" G398_ATTACHMENT="$out/worldtree.html" \
  node tools/playtest-worldtree-g367.cjs
~~~

이 환경의 Chromium은 로컬 파일 탐색을 정책으로 제한한다. Chromium 검사는
네트워크를 끊고 정확히 같은 HTML을 테스트 주소에서 연다. WebKit에서는
압축을 푼 파일 경로를 직접 열고 HTTP 요청이 하나라도 생기면 실패로 처리한다.
