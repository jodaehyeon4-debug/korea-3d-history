# 우리나라 3D 지도와 역사

- `atlas/`: 3D 사회과부도. 실제 땅 높이와 위성사진으로 만든 우리나라 지도로, 초등 5~6학년 사회 공부에 쓴다. 원본 코드는 `atlas/source/`에 있고, 그 안에서 `npm install`과 `npm run build`를 하면 `atlas/app.js`와 `atlas/worker.js`가 다시 만들어진다.

## 자료 출처

- 위성사진: ESA WorldCover Sentinel-2 2021 합성(코페르니쿠스 센티널 자료를 고쳐 씀, CC BY 4.0)
- 땅 높이: Copernicus DEM GLO-30 © DLR e.V. 2010-2014, © Airbus Defence and Space GmbH 2014-2018, 유럽연합과 ESA 제공
- 땅의 쓰임: © ESA WorldCover 2021 (CC BY 4.0)
- 바다 밑: Mapzen 지형 타일(ETOPO1, GEBCO)
- 경계, 길, 강: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)
- 밤 불빛: NOAA VIIRS, 세계은행 Light Every Night (CC BY 4.0)
- 인구 분포: Meta와 CIESIN의 고해상도 정주 지도 (CC BY 4.0)
- 인구: 행정안전부
- 기후: 기상청, NOAA GHCN-Daily
- 3D 엔진: three.js (MIT)

옛 나라의 영역과 산맥 선은 어림으로 그린 것이다.
