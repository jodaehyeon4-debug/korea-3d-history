# 명량 1597: 한국사 3D 시뮬레이션 (새 판)
- 묶기: `npm install` 뒤 `node build.mjs`. 결과는 `dist/`(정적 파일).
- 구조: `src/sim.js` 전투 계산(재현 대본 `script()`), `src/text.js` 자막과 출처, `src/main.js` 화면·카메라(`SHOTS`)·세 모드, `src/view.js` 그리기 단계, `water.js` `land.js` `sky.js` `ships.js` `fx.js` `audio.js`.
- 자산 만들기: `tools/tex.py`(재질), `tools/land.py`(지형), `tools/leaf.py`, `tools/models.py`(배와 사람, `mb.py`는 도우미). 모두 코드로 만들어 저작권 문제 없음. 지형은 Copernicus GLO-30. 글꼴은 송명, 본고딕(OFL). `land.py`는 옛 판 자료(`old/`)를 읽으므로 다시 구울 때는 따로 받아야 함. 구운 결과는 `assets/`에 있음.
- 시험: `node tools/simtest.mjs h`(재현), `node tools/simtest.mjs 0..3`(만약에), `node tools/cmd.mjs 2.2`(지휘 난이도), `node tools/app.mjs 0 1366x768 a title t:255`(화면 사진 /tmp/a0.jpg), `node tools/tri.mjs 0`(삼각형 수).
- 화면 단계: 0 가볍게(크롬북), 1 보통, 2 가장 좋게. 삼각형 약 0.3~1.6 / 1.3~3.6 / 2.1~5.0백만.
