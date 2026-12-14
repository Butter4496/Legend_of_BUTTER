# Original environment art · 318

Original environment graphics generated for this fan game with OpenAI's image
generation tool and reviewed in the running game. No Nintendo sprite, tile,
map, screenshot or decompiled graphic was used as an image input. The reference
for the companion sheets was the original forest sheet made in this session.
The Minish Cap is a reference for visual craftsmanship, not an asset source.

Production PNGs remain byte-identical to their retained generated originals:

| Production | Retained original | Layout |
| --- | --- | --- |
| forest318.png | source/forest-first.png | 16 trees, shrubs and rocks |
| terrain318.png | source/material-second.png | 16 material source cells |
| architecture318.png | source/architecture-first.png | 4 facades and 8 furnishings |
| props318.png | source/props-first.png | 16 harvest, supply, chest and light sprites |
| regional318.png | source/regional-first.png | 16 ash, marsh, rock, machinery and library sprites |
| heritage318.png | source/heritage-first.png | Old human cottage: ivory gable and tied thatched roof |

Prompts are preserved beside each source. `material-first.png` is the first
draft; the second was edited with the image-generation tool to make the forms
crisper. No original PNG was manually painted, resized, recolored or cut into
another file after generation. Alpha/bounds/pivot inspection produced the
metadata in `worldtree-environment-data.js`. Actual architecture row bounds
are 0/384/704/1024, rather than the equal rows requested in the prompt.

The renderer samples material sources into a finite indexed palette and uses
whole source sprites with uniform scale and explicit ground/door pivots. This
runtime treatment, connected masonry, clipping and background lighting do not
change the original images. Original Butter/NPC/monster/boss artwork remains
unchanged. Existing regional mechanism art is retained where it communicates
a specific physical action or state.
The slate-roof cottage in the architecture draft is unused: the buried old
human house retains its story-specific ivory-and-thatch form through the
separate heritage sprite. It loads only for its cave, with an existing drawing
as the failure fallback.

Source dimensions and SHA-256 digests are in the atlas metadata and checked by
`test/worldtree-environment.test.js` against both production and retained files.

## elias321 · 엘리아스 필드 도트

321 버전은 [248칸짜리 도트 시트](elias321.png)를 쓴다. 위 318 원본과 [이전 시트](elias319.png)는 이전 버전의 제작 기록이다. 시트의 도트는 [제작 코드](../../tools/elias/)에서 색상표, 좌표, 격자무늬로 정의한다. 저장소 루트에서 Node 24로 `node tools/elias/build.mjs`를 실행하면 투명 PNG와 셀·접지점 표가 함께 나온다. 제작 도구는 외부 이미지 파일을 읽지 않는다. 지면과 길 가장자리는 [타일 코드](../../worldtree-environment-tiles.js)에서 같은 격자로 그린다.

트릭컬 리바이브의 [요정 왕국](https://cheeky.tsuncloud.com/deploy/com.epidgames.trickcalrevive/story/assets/background/fairy_kingdom_afternoon.webp), [세계수 교단](https://cheeky.tsuncloud.com/deploy/com.epidgames.trickcalrevive/story/assets/background/fairy_temple_afternoon.webp), [에슈르 베이커리](https://cheeky.tsuncloud.com/deploy/com.epidgames.trickcalrevive/story/assets/background/fairy_bakery_afternoon.webp), [마녀 도시](https://cheeky.tsuncloud.com/deploy/com.epidgames.trickcalrevive/story/assets/background/witch_town_afternoon.webp), [마녀 도서관](https://cheeky.tsuncloud.com/deploy/com.epidgames.trickcalrevive/story/assets/background/witch_library_afternoon.webp)에서 건축 재료와 배색, 원형 창의 V자 문양, 목재 서가 등을 확인했다. 건물의 평면과 정면 구성, 던전의 보물별 벽 문양은 이 팬게임에서 각색했다. 트릭컬의 설정과 원작 미술에 대한 권리는 에피드게임즈 등 각 권리자에게 있다.

《젤다의 전설 이상한 모자》는 수관의 색면 크기, 풀과 흙길의 경계, 벽면의 밝기 구분을 참고했다. 게임의 스프라이트나 맵 데이터를 가져오지 않았다. 기존 캐릭터, 보물, 일부 작동 장치와 연출은 [기존 제작 기록](../worldtree-elias/CREDITS.md)을 따른다.

[공방 소품](../../tools/elias/workshop.mjs)에는 약국, 광산, 마녀 왕국, 늪, 왕궁의 설비와 가구, 보물 장치의 작동 전후 모습, 숲 가장자리의 수풀과 바위가 들어 있다. [실내 배경](../../worldtree-room-backdrop.js)은 방의 바닥 모양에 맞춰 벽과 장식을 놓는다. 오프닝 세 장면에도 필드와 같은 소품 및 바닥 무늬를 사용한다.

[필드 경계](../../worldtree-verges.js)는 이동할 수 있는 칸에 닿은 고정 장애물 칸을 따라 그린다. 도로 출구와 양옆 진입 가능 칸, 수로, 기존 나무 밑동과 건물 자리는 비운다. 지형은 게임의 이동 판정을 읽기만 한다. 새 경계 그림은 풀베기나 충돌 대상을 추가하지 않는다.

## elias322 · 사과와 비밀방 입구

[현재 시트](elias322.png)는 266칸이다. [수확 소품 제작 코드](../../tools/elias/harvest.mjs)에서 사과, 과수원 울타리, 수확함 두 상태, 여섯 지역 비밀방의 닫힌 입구와 열린 계단, 귀환용 철창을 그린다. 기존과 같은 빌드 명령으로 시트와 접지점 표를 갱신할 수 있다.

[나무 배치 정보](../../worldtree-tree-layout.js)에서 접근 가능한 나무의 뿌리 칸을 찾고, 충돌 검사와 열매 표시가 같은 위치를 사용한다. 열매와 흔들림은 정적 배경에서 분리해 방을 나가지 않아도 사과가 다시 보인다.

## elias332 · 나뭇잎과 건축 모서리

[환경 시트](elias332.png)의 316칸은 [제작 코드](../../tools/elias/)에서 다시 그렸다. [이전 시트](elias328.png)는 그대로 보관한다. 잎과 가지, 나무뿌리, 던전 기둥과 모서리 장식을 수정했다. 바닥과 수면은 게임의 지형 코드에서 그린다.

저장소 루트에서 Node 24로 `node tools/elias/build.mjs`를 실행하면 PNG와 좌표표가 함께 생성된다. 셀의 크기와 접지점은 이전과 같은 논리 좌표다. 그림을 읽을 때만 좌표에 `ELIAS_DENSITY`를 곱한다. 셀 안에서 대각선 모서리를 다듬고, 반복 타일의 연결선과 한 점짜리 표식은 보존한다. 처리 비용은 빌드할 때 발생한다. 시트의 RGBA 버퍼는 약 5.91 MiB다.

## elias333 · 둥근 실루엣과 가는 윤곽선

[환경 시트](elias333.png)는 [332 시트](elias332.png)의 316칸과 각 접지점을 유지한다. 가지와 잎, 바위, 빵수레와 지붕, 던전 문과 기둥의 곡선을 다듬었다. 자동 윤곽선이 있는 225칸은 직접 그린 선이 진할수록 바깥 반쪽의 불투명도를 더 낮춘다. 이전과 같은 명령으로 1024×1512 시트를 생성한다.

## petal334 · 필드와 물가

[작은 소품](../../worldtree-field-miniatures.js)과 [물가 구조물](../../worldtree-waterside-art.js)은 게임에서 직접 그린다. [바닥 재질](../../worldtree-environment-tiles.js)은 한 무늬가 가로세로 4칸을 덮는다. [333 시트](elias333.png)는 그대로 사용한다. 이 버전의 하트, 짱돌, 풀, 물가 식물과 수로는 시트만 열어 보면 확인할 수 없다.

플레이 화면을 비교할 때는 정령호수의 풀을 베기 전과 아이템이 떨어진 뒤, 동굴의 안개가 걷히기 전후, 수문이 열린 뒤의 마른길, 검을 얻기 전후의 귀환 계단을 각각 확인한다. 동전 상자는 봉인된 상태와 열 수 있는 상태, 뚜껑이 열린 상태로 나뉜다. 물레방앗길에서는 물받이부터 바퀴까지 물길이 이어지고 회전하는 바퀴가 하나만 보인다.
