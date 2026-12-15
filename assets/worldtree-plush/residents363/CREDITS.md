# 버터와 여섯 보물 · 마을 인물 363

트릭컬 리바이브 캐릭터와 원화의 권리는 원저작자에게 있습니다. 이 프로젝트의 기존 전신 스프라이트와 아래 자료를 참고해 이미지 생성 도구로 다시 그린 팬게임용 포즈입니다. 측면 반전, 뒷모습, 보이지 않는 의상 부분과 왕관을 주는 동작은 팬게임 각색입니다.

- 에르핀의 기본 스킨과 지팡이는 프로젝트의 [전투 포즈](../../trickcal-elites71/erpin-poster.png) 및 [출처 기록](../../trickcal-elites71/CREDITS.md)을 확인했습니다.
- [트릭컬 캐릭터 초상](https://github.com/Triple3T/trickcaltool/tree/d15bb4c1f3f6d363939f851a434226bff9a77557/public/charas)에서 Erpin, Gabia, Naia, Ifrit, Belita, Posher, Maison, Sari, Veroo, Ashur의 눈매와 복장, 장식을 대조했습니다. 겨우살이의 참고 자료는 [Noone 대화 초상](https://cheeky.tsuncloud.com/deploy/com.epidgames.trickcalrevive/sprites/rawsprites/dialogue/herohead/noone/Noone.png)입니다.
- 기존 [마을 주민 시트](../native187/npcs.png)와 [왕궁 시트](../../worldtree-elias/journey-erpin-home.webp)는 보존했습니다.

## 시트 구성

네 열은 앞, 왼쪽, 오른쪽, 뒤 순서입니다. 오른쪽은 왼쪽 전신을 반전했습니다.

- npcs.webp는 128px 칸에 발끝 118입니다. 가비아, 나이아, 이프리트, 벨리타, 포셔, 메죵, 사리, 베루, 겨우살이, 에슈르 순서로 각 세 줄을 사용합니다.
- erpin.webp는 160px 칸에 발끝 146입니다. 금관 착용은 0·1·4행, 금관 전달은 3·7행, 전달 후는 2·5·6행입니다. 행 번호는 0부터 시작합니다.

전신 원화 일곱 장은 별도 작업 파일 Butter-363-sources.zip에 담았습니다. Node.js와 sharp 0.35.5를 사용해 저장소 루트에서 아래 명령으로 패킹합니다.

```
node tools/pack-worldtree-residents363.mjs <원화 폴더>
```

입력 PNG 파일명과 SHA-256은 다음과 같습니다.

```
1dcacaa65fcc852674055972888af5fd7d102447d2bfad2da49ebfc40f734758  erpin-expressions.png
811da5f11b5cf9ed7928832d35d250737b789953064f0ff13f27d2f0331093ae  erpin.png
ed8fe49875b754f60132bd16381afba76699196512c924c69107910aa794e134  gabia-naia.png
3b6f4bb39a6be807f1cedb94af6bc68ebaa04a7c24ce34c06a9326ac587b3080  ifrit-belita.png
a61b422410424347695d9301004af3d4a00f0ce4ebb8a4437a69c66c556b50f7  mistletoe-eshur.png
4bf09d88cd8e347d35369035b0482c0409b60df02d34f4c84413e22a6fa3fbef  posher-maison.png
2970b2f37c7e6622d0d58f25f9cb2c28d0f7fea15fa9590216945ade486c292d  sari-veroo.png
```
