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
실제 행정기관의 업무 서비스가 아닌 가상의 탐험 게임입니다. 건물 내부는 제공된 실내 사진의 공간 특성을 참고한 창작 모형이며 실제 청사 평면도와 다릅니다. 지도와 건물 위치는 게임용으로 단순화되어 실제 길 찾기에 사용할 수 없습니다. 모든 수집 문서는 게임용 예시이며 실제 비공개 업무 문서를 포함하지 않습니다. 참고 사진 원본과 인물 사진은 배포하지 않습니다.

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
