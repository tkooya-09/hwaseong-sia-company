# 화성 SIA 컴퍼니

코리요와 화성의 건물 안을 탐험하며 가상 문서를 모으는 3D 웹게임입니다.

## 게임
- 기존 화성 관광 게임 지도 기반의 야외 배경. 지리 좌표를 유지하면서 가로·세로 이동 공간을 35% 확대
- 야외 건물 크기 20% 축소. 출입 지점·충돌 범위·다리·주변 경관·전체 지도 카메라를 함께 조정
- 화성시청, AI혁신센터, 기배동 주민센터, 향남 종합경기타운 입장
- 시청 1F~5F 체험 모델, AI혁신센터 4층, 기배동·경기타운 각 3층
- 공식 부서 74개를 포함한 102개 탐험 공간: 회의실, 홍보언론방, 하이다방, AI화성챌린지방, 의회방, 개선방 유지
- 시청: 넓은 석재 본관·녹색 유리창·중앙 타워·민원동·의회동·별관·광장
- AI혁신센터: 둥근 모서리·4개 층·상층 연속 창·좁은 하층 창·현관·경사로·노란 버스
- 부서 검색, 층 필터, 구역 이동. 기존 층수를 유지하며 한 구역에 좌우 3개씩 총 6개 사무실 배치. 6개를 초과하는 부서는 같은 층의 추가 구역으로 분리하고, 빈 자리는 공용 사무실로 표시
- 한 층 전체 보기: 왼쪽 3개·오른쪽 3개 사무실과 가운데 계단을 한 화면에 표시. 부서명 6개를 동시에 표시하고, 이동해도 자동 확대하지 않음. 가림 벽·유리·조명을 정리한 위쪽 시점과 1인칭/가까이 보기 전환
- 중앙 계단: 실제 계단과 난간, 위·아래층 이동. 직접 걷기 또는 계단 안내 터치로 이동하며 1인칭 눈높이도 계단 높이에 따라 변함
- 건물 전체 보기: 사진 속 인형의 집처럼 앞면이 열린 연속된 건물 단면. 층별 사무실 6개를 좌우 3개씩 펼쳐 보여주고, 중앙 계단·층 바닥·지붕·창문·가구를 함께 표시. 입장 시 기본 화면이며 층 버튼이나 사무실 터치로 실내 탐험에 연결. 각 층의 선택 구역을 표시하고, 추가 구역은 층 진입 후 전환
- 공통 3D 부품: 나뭇결 책상, 회전의자, 모니터·키보드, 책장, 실내 나무·화분, 창틀·블라인드, 유리 파티션, 유리 자동문, 소파, 복합기, 연단, 서버 랙, 천장 조명
- 건물별 재질: 시청 웜 우드 / AI센터 스마트 블루 / 기배동 그린 라운지 / 경기타운 스포츠 오렌지
- 모바일: 위치·문서 진행률을 한 줄로 통합. 부서 이동은 얇은 바로, 주요 메뉴는 아이콘과 글자가 나란히 놓인 하단 메뉴로 배치
- 층 번호와 화면 설정을 누르면 선택창이 펼쳐지고, 선택·바깥 터치·Esc 키로 닫힘. 건물 전체와 1인칭은 별도 바로가기 유지. SVG 아이콘, 휴대폰 안전 영역 및 가로 화면 대응
- 실내 1인칭: 1인칭 버튼 또는 V 키로 눈높이 시점 전환. 화면 드래그로 시선 조절, 바라보는 방향 기준 이동, 위에서 보기로 복귀. WebGL 3D 환경에서 제공
- 가까이 보기 버튼으로 실내를 더 낮고 가까운 시점에서 탐험. 유리문은 접근 시 자동 개방
- 열린 앞면의 모형 건물, ㄷ자형 회의 테이블·프로젝터·스크린
- 개선방의 업무 개선 계획서·개선 결과 기록, 이전 수집 기록 유지
- 204개 가상 문서 탐색, 문서 클릭 시 통로를 따라 이동, 중복 수집 방지
- 브라우저 자동 저장, 수집 문서함, 모바일 조작판
- WebGL 사용이 어려운 환경에서는 2D 탐험 화면으로 전환

## 조작
WASD/방향키 이동, Shift 달리기, E 입장·문서 찾기, 숫자 1–6 층 순서 이동, 가까이 보기 버튼으로 카메라 전환, V 1인칭/위에서 보기, 중앙 계단 또는 계단 안내로 위아래 층 이동, M 전체 보기, Esc 창 닫기. 드래그로 카메라 회전, 휠/두 손가락으로 확대·축소합니다. 모바일은 조작판과 화면 버튼을 사용합니다.

## 실행 및 개발
GitHub Pages에서 index.html을 실행합니다. 외부 CDN 없이 렌더러와 캐릭터 파일을 포함합니다.

```sh
npm ci
npm run build
npm test
```

테스트는 실제 배포 번들을 실행하여 4개 건물의 출입, 102개 방 이동, 204개 문서 수집, 층·구역 전환, 중앙 계단 왕복과 1인칭 높이, 층별 6개 사무실, 펼쳐보기, 문서함, 저장 복구를 확인합니다. 테스트의 WebGL 렌더러는 모형이며 실제 GPU 시각 품질을 검증하지 않습니다.

## 안내
실제 행정기관의 업무 서비스가 아닌 가상의 탐험 게임입니다. 건물 내부는 제공된 실내 사진의 공간 특성을 참고한 창작 모형이며 실제 청사 평면도와 다릅니다. 기존 게임 야외 지도와 건물 위치는 게임용으로 단순화되어 실제 길 찾기에 사용할 수 없습니다. 실제 좌표 지도는 twin.html에서 제공합니다. 모든 수집 문서는 게임용 예시이며 실제 비공개 업무 문서를 포함하지 않습니다. 참고 사진 원본과 인물 사진은 배포하지 않습니다.

Three.js 라이선스는 THIRD_PARTY_NOTICES.md에 있습니다. 코리요 모델과 지도는 기존 사용자 프로젝트에서 재사용했습니다.

## 부서·층 참고
- [공식 조직도](https://www.hscity.go.kr/www/intro/ctyhllInfo/orgnztInfo/orgnztInfo01.jsp)
- [공식 청사 안내](https://www.hscity.go.kr/www/intro/ctyhllInfo/ctyhllGdcc/ctyhllGdcc01.jsp)
- 확인일: 2026-12-08. 별관·민원동 부서는 시청 탐험 메뉴에 통합했고 실제 본관 밖 부서는 게임용 교류 공간으로 표시합니다. 실제 방 순서와 통로를 재현한 도면이 아닙니다.

## 공통 실내 부품
`src/interior-kit.js`에서 가구·창·문 생성과 재질을 공유합니다. `src/interior.js`는 부서별 배치와 문서 수집 지점을 구성합니다. 같은 부품 배치 정보를 2D 호환 화면에도 사용합니다. 불투명 고정 부품은 층별로 묶어 그리며 자동문·문서·유리·가림 처리 대상은 개별 관리합니다.


### Readability and locations (2026-12-08)

- Full department names have a persistent, high-contrast six-office directory (horizontal swipe on phones). Each name walks Koriyo into that room. Screen labels use measured text widths and actual control bounds; department labels take priority over documents. Door signs are larger with white text on dark backgrounds.
- City hall, AI Innovation Center, Gibae community centre and Hwaseong Sports Complex now share one north-up geographic projection from public address coordinates. City hall remains the map anchor; Gibae moves northeast and the stadium southeast. The AI centre is adjacent west of city hall. Yunggeolleung is placed south of Gibae with entrance clearance.
- Sources and public coordinates are recorded in `src/game/geo-locations.js`: official city/cultural-heritage pages verify addresses; Findby public address pages supply address-point coordinates, and the Yunggeolleung coordinate is from Wikipedia. These are not surveyed building-centre coordinates.
- Preserve the inherited map artwork and expanded world. The approximate projection is calibrated to that artwork, not a new GIS boundary. Explicit display offsets separate oversized neighbouring models (AI centre 85 map pixels west; tomb 12 pixels south). Roads and other background facilities remain game representations.

## 5층 시청과 실내 디자인 (2026-12-08)
시청 내부는 지상 1~5층 체험 모델이며 기존 B1 부서는 1F의 추가 구역에 통합합니다. AI혁신센터 4층, 기배동·경기타운 3층은 유지합니다. 문서 ID와 수집 기록을 보존하며 구버전 저장 층을 변환합니다. 방별 사물함, 캐비닛, 층별 색상과 용도별 가구를 개선했습니다. 참고한 GitHub 프로젝트와 실제 디지털트윈으로 확장하기 위한 모델 범위는 [DESIGN_REFERENCES.md](DESIGN_REFERENCES.md)에 정리했습니다.

## 시청 사무실 전환
시청만 6석 직원 책상·낮은 파티션·문서장·복합기와 8석 회의실로 구성했습니다. 소파·러그·개인 사물함 중심 배치를 제거하고 중앙 및 외곽 이동 통로를 확보합니다. 입장/이어하기는 코리요가 보이는 이동 화면이며, 전체 단면에서 `코리요로 걷기`로 돌아올 수 있습니다. 1인칭과 5층 단면·계단·기존 문서 ID를 유지합니다. 다른 건물의 공간·기본 시점은 변경하지 않습니다.

## 넓어진 시청 업무 공간
시청 사무실의 내부 평면을 24×20에서 32×26 모델 단위로 확장(면적 약 1.73배)했습니다. 가구와 코리요 크기를 유지하고 6석 책상 간격과 복도를 넓혔습니다. 책장·문서 캐비닛·개인 사물함을 별도 배치했습니다. 시청 단면 폭은 30%, 깊이는 20% 확장했으며 카메라 맞춤, 2D 클릭 좌표와 길 찾기 경계를 함께 조정했습니다. 실제 치수를 나타내지 않는 체험 모델이며 다른 건물 크기는 유지합니다.

## 실제 도시 지도 · 디지털트윈 공간 기반 (2026-12-08)

`./twin.html`은 기존 게임의 임의 좌표·축척을 사용하지 않는 별도 GIS 화면입니다. 시작 화면의 **실제 화성시 둘러보기**, 탐험 화면의 **실제 지도**, 메뉴에서 열 수 있습니다.

- OpenFreeMap/OpenStreetMap의 실제 도로망·호수·하천·해안선·건물 윤곽을 벡터 타일로 표시합니다. 지도 좌표에 게임 건물 확대 비율이나 표시 오프셋을 적용하지 않습니다.
- MapLibre GL JS 5.24.1, Mapterhorn Terrarium DEM(높이 과장 1배), 3D 건물, 축척 막대, WGS84 좌표, 직선 구간 거리 측정. 건물 높이는 `render_height`를 사용하며 층수 환산·기본값 등 추정을 포함합니다.
- 화성 전체 보기와 시청·AI센터·기배동·경기타운·융건릉·동탄호수공원·화성호 일대 바로가기. 전체 보기 범위는 행정경계 데이터가 아닌 카메라 범위입니다. 호수 바로가기는 일대 화면 중심이며 호수의 정확한 중심점/출입구를 의미하지 않습니다.
- 주소 지점에서 기존 가상 실내 탐험으로 들어가며, `?building=cityhall&from=twin`으로 진입하면 밖으로 버튼이 실제 지도로 복귀합니다. 실내는 기존 5층 체험 구조를 유지하며 실측 도면으로 표현하지 않습니다. 문서 수집 기록은 유지합니다.
- WebGL2 미지원/초기화 실패/연결 지연 시 Leaflet 1.9.4와 실제 OSM 2D 타일로 전환합니다. 이때 3D·지형·건물 개별 표시 버튼은 비활성화합니다. 타일은 화면 요청만 수행하며 사전 다운로드·오프라인 저장 기능은 제공하지 않습니다.
- 지도 출처와 정확도 안내, 저작자 표시는 화면에서 항상 접근 가능합니다. 외부 지리 데이터에는 인터넷 연결이 필요합니다. 지도 라이브러리는 저장소에서 제공합니다.

### 정확도와 남은 작업

이 화면은 **공개 지도 기반의 공간 모델**이며 완성된 정밀 디지털트윈은 아닙니다. OSM 누락·갱신 지연, DEM 해상도, 지도 높이 추정이 있습니다. 도로 선 두께는 실제 도로 폭을 측량한 값이 아닙니다. 정밀 청사 외관·지붕·창문·층별 실측 BIM, 항공영상, 실시간 센서·시설 상태는 아직 연결하지 않았습니다. 더 높은 정확도가 필요한 단계에서는 이용 권한이 확인된 공식 수치지도·건물 높이/윤곽·정사영상·청사 도면을 해당 레이어에 교체해야 합니다.

### 자료와 확인

- [OpenFreeMap 사용 안내](https://openfreemap.org/quick_start/) / [OpenMapTiles 건물 스키마](https://openmaptiles.org/docs/schema/)
- [Mapterhorn 출처](https://mapterhorn.com/attribution/) / [타일 설정](https://tiles.mapterhorn.com/tilejson.json)
- [OpenStreetMap 저작권](https://www.openstreetmap.org/copyright) / [2D 타일 사용 정책](https://operations.osmfoundation.org/policies/tiles/)
- `data/twin-style.json`: OpenFreeMap Liberty 스타일, 2026-12-08 확인. 지도 형상은 `https://tiles.openfreemap.org/planet`의 최신 배포를 요청합니다. 모든 시설의 현장 검증을 뜻하지 않습니다.
- 확인 당시 벡터 배포 `20261122_124456_pt`: 시청 타일(14/13964/6365)의 도로·건물·시청 POI, 동탄호수 타일(14/13976/6367)의 동탄호수, 화성호 타일(12/3489/1592)의 화성호 수계 확인. DEM WebP 타일 응답 확인.
- `tests/twin.mjs`: 스타일 스키마, 표시 오프셋 미적용, 거리 단위, 지형 1배, 높이 추정 안내, 표시 전환, 지도-실내 링크, WebGL 실패 시 실제 2D 전환을 확인합니다. GPU 렌더링 자체는 검증하지 않으며 별도 장치 검증이 필요합니다.

## 화성시 전체 탐색 (2026-12-10)

- 실제 지도와 브이월드 페이지를 화성시 전체 보기로 시작합니다. 기존 7개 장소에 22개 지역·시설 일대 및 4개 탐색 권역을 추가했습니다. 새 좌표는 지역 화면 중심이며 측량점이나 건물 출입구가 아닙니다.
- 동탄 / 병점·봉담 / 향남·남부 / 남양·서해안 바로가기와 전체 복귀를 제공합니다. 서해 도서(제부도·국화도·입파도)까지 포함하는 카메라 범위를 사용합니다.
- `data/hwaseong-boundary.geojson`: OpenStreetMap relation 2409173의 2026-12-10 Nominatim 조회 결과입니다. ODbL-1.0 / © OpenStreetMap contributors. 기본 지도에서 경계선을 표시하고 외부를 어둡게 처리합니다. 카메라 중심의 이동 제한은 경계의 사각형 범위이며 법적 경계 클리핑이 아닙니다. VWorld에서도 Cesium GeoJSON 기능이 제공될 때 경계를 표시합니다.
- 지도 중심 또는 선택 지점의 `실제 보기`: 같은 좌표의 브이월드·카카오 지도·카카오 로드뷰·구글 위성지도로 연결하며, 네이버는 장소명 또는 좌표 검색으로 연결합니다. 외부 제공자의 영상이나 건물 모델을 복사해 배포하지 않습니다.
- 브이월드 사이트 기본 키 자동 연결을 적용했습니다(개발키 만료일 2027-06-10). `vworld-config.js`는 공개 브라우저 지도용 식별자이며, 배포 호스트에서만 자동 사용합니다. 실제 사용 도메인 인증은 브이월드가 처리합니다. 연결 설정에서 탭별 키로 덮어쓰거나 기본 연결로 복원할 수 있습니다.
- SDK 로드 실패·초기화 실패·시간 초과 시 재시도와 기본 지도 링크를 제공합니다. 2026-12-10 점검 환경에서 SDK 요청 실패가 발생했으므로 실제 인증 및 지형·건물 렌더링은 아직 검증되지 않았습니다.

공식 링크 형식: [Kakao 지도 URL](https://apis.map.kakao.com/web/guide/#mapurl), [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started). 경계 원본: https://www.openstreetmap.org/relation/2409173

## 실제 지도 코리요 산책 (2026-12-10)

- `twin.html`과 `vworld.html`의 **코리요 산책** 버튼으로 시작합니다. 기본 지도는 3D 모델을 지형 높이에 맞춰 표시하고, WebGL 미지원 시 같은 기존 GLB로 렌더링한 캐릭터 표식을 2D 지도에 표시합니다. 브이월드는 엔진 준비 후 Cesium 엔티티로 기존 GLB를 표시합니다.
- 방향키/WASD/길게 누르는 터치 버튼, 걷기·달리기, 캐릭터 찾기, 화면 중심으로 이동, 300m 이내 지점 클릭 이동을 지원합니다. 산책 위치는 기기의 GPS가 아니며 전송·저장하지 않습니다.
- 공개 화성시 경계 안에서만 이동합니다. 실제 도로 경로 탐색, 수면·건물 충돌, 실측 캐릭터 크기는 적용하지 않았습니다. 구역 선택은 이동 위치를 바꾸며, 화면 중심이 경계 밖이면 현재 캐릭터 위치를 유지합니다.
- 3D 모듈은 산책 시작 시에만 불러옵니다. `scripts/render-map-koriyo.py`는 기존 GLB에서 2D 표식을 재생성합니다.
- 검증: `node tests/map-walk.mjs`, 기존 지도 테스트 및 빌드. 브이월드 실사 배경 연결은 앞서 기록한 엔진 로드 문제로 여전히 확인 대기입니다.

## 코리요 스포츠카

실제 지도에서 `코리요 산책 · 스포츠카` → `스포츠카 타기`로 탑승합니다. 기존 캐릭터가 탄 독자 디자인의 빨간 로드스터를 `assets/sportscar/`에 추가했습니다. 원본 생성은 `scripts/build-sportscar.py`(Blender 4.x)로 재현합니다.

- 방향 버튼 또는 WASD/방향키: 가속·방향 전환. 게임 최고속도 320 km/h, 부스트 버튼/Shift 사용 시 480 km/h. Space로 제동, ■로 즉시 정지.
- 탑승 시 차량 따라가기를 켜고, 같은 위치에서 하차할 수 있습니다. 지도 클릭 목적지는 1.5 km 이내이며 자유 이동입니다. 실제 도로 길찾기·충돌 판정은 없습니다.
- 고속 이동 경로를 1 m 이하 간격으로 검사하여 화성시 경계와 폴리곤 구멍을 건너뛰지 않습니다. 이동 위치는 가상 좌표이며 저장·전송하지 않습니다.
- MapLibre/Cesium에는 차량 GLB, Leaflet에는 같은 모델에서 렌더링한 방향 회전 표식을 표시합니다. WebGL/브이월드의 외부 제공 상태에 따라 3D 표시 검증은 제한됩니다.
- `node tests/map-drive.mjs`는 가속·최고속도·회전·제동·도착·경계 및 차량/운전자 모델을 검증합니다.
