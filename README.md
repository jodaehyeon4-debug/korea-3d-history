# 우리나라 3D 지도와 역사

- `atlas/`: 3D 사회과부도. 실제 땅 높이와 위성사진으로 만든 우리나라 지도로, 초등 5~6학년 사회 공부에 쓴다. 원본 코드는 `atlas/source/`에 있고, 그 안에서 `npm install`과 `npm run build`를 하면 `atlas/app.js`와 `atlas/worker.js`가 다시 만들어진다.
- `myeongnyang/`: 명량 1597. 울돌목 싸움을 기록 순서대로 보고, 조건을 바꿔 견주고, 직접 지휘해 보는 3D 시뮬레이션. 원본 코드는 `myeongnyang/source/`에 있고, 그 안에서 `npm install`과 `node build.mjs`를 하면 `dist/`에 다시 만들어진다. 싸움의 흐름은 『난중일기』를 따르고, 배의 자리와 크기, 명중률은 추정이다. 글꼴은 송명체와 본고딕(SIL OFL)이다.

## 자료 출처

- 위성사진: ESA WorldCover Sentinel-2 2021 합성(코페르니쿠스 센티널 자료를 고쳐 씀, CC BY 4.0)
- 땅 높이: Copernicus DEM GLO-30 © DLR e.V. 2010-2014, © Airbus Defence and Space GmbH 2014-2018, 유럽연합과 ESA 제공
- 땅의 쓰임: © ESA WorldCover 2021 (CC BY 4.0)
- 바다 밑: Mapzen 지형 타일(ETOPO1, GEBCO)
- 경계, 길, 강: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)
- 지구본과 둘레 나라: NASA Blue Marble, 구름과 밤 사진(three-globe 꾸러미, MIT), 가까운 나라는 위의 위성사진
- 밤 불빛: NOAA VIIRS, 세계은행 Light Every Night (CC BY 4.0)
- 인구 분포: Meta와 CIESIN의 고해상도 정주 지도 (CC BY 4.0)
- 인구: 행정안전부
- 기후: 기상청, NOAA GHCN-Daily
- 3D 엔진: three.js (MIT)

옛 나라의 영역과 산맥 선은 어림으로 그린 것이다. 문화유산 모형은 알아보기 쉽게 크게 만든 것이고, 거북선처럼 정확한 모습이 전하지 않는 것은 추정이다.
