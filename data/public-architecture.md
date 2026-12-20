# 공공기관 외관 참고 자료

사진을 보며 외장 색상과 창의 반복 패턴, 지붕, 주요 구조물을 게임용 도형으로 다시 만들었다. 사진 원본은 배포하지 않는다. 건물 폭과 높이, 뒤쪽 입면, 광장과 출입구 배치에는 추정이 들어간다. 주행 화면은 기존 건물 윤곽 위에 단순화한 입면을 사용한다.

* [화성시청 전경](https://v.daum.net/v/20260926163251728)과 [기념 조형물](https://www.seoul.co.kr/news/localnews/2020/06/09/20200609500249)
* [동탄구청 그린파킹파크](https://www.nocutnews.co.kr/news/5709170)
* [AI혁신센터](https://cdnimage.dailian.co.kr/news/202609/news_1788754369_1687273_m_1.jpg)
* [기배동 행정복지센터](https://www.welfarehello.com/community/hometownNews/01ff8773-a367-4a74-b138-fb9b9b80ada9)
* [화성종합경기타운](https://www.europlan-online.de/hwaseong-sports-town-main-stadium/stadion-50532.html)
* [동탄1동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt1idc.jpg)
* [동탄2동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt2idc.jpg)
* [동탄3동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt3idc.jpg)
* [동탄4동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt4idc.jpg)
* [동탄5동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt5idc.jpg)
* [동탄6동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt6idc.jpeg)
* [동탄7동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt7idc.jpg)
* [동탄8동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt8idc.jpg)
* [동탄9동 행정복지센터 전경](https://www.hscity.go.kr/resources/office/images/town/dt9idc.jpg)

## 시청과 구청 주행·근접 모형
- [만세구청 본관](https://www.hscity.go.kr/manse/intro/msItOfficeGdcc.jsp)은 화성종합경기타운 1층 동측이다. 경기장 지붕과 관람석은 타원형 단면을 반복해 나타냈다.
- [효행구청](https://www.hscity.go.kr/hyohaeng/intro/hyItOfficeGdcc.jsp)은 회색과 흰색의 외장, 돌출한 수직부, 4층을 반영했다.
- [병점구청](https://www.hscity.go.kr/byeongjeom/intro/bjItOfficeGdcc.jsp)은 기존 동부출장소의 긴 3층 입면과 녹색 계열 창호를 반영했다.
- [동탄구청](https://www.hscity.go.kr/dongtan/intro/dtItOfficeGdcc.jsp)은 그린파킹파크의 8개 층과 붉은색·흰색 외장 띠를 표현했다.
- [효행·동탄 청사 전경 보도](https://www.fntoday.co.kr/news/articleView.html?idxno=376418)
- 위 자료 및 기존 도로·건물 윤곽을 참조했다. 건축 도면이나 측량 자료가 없어 높이, 폭, 배치, 지붕과 출입구, 조경, 간판은 게임용으로 추정했다. 입구 표지와 교통신호는 실제 길안내 용도로 쓸 수 없다.

## 2026-12-20 주행 모델 보정

[주행 검증 스크립트](../scripts/audit-halls.py)는 Three.js가 생성한 주동의 바닥면과 [지도 윤곽](../src/site-scale.js)의 교집합 면적을 합집합 면적으로 나눈다. 기존 주소 기준점과 동탄 지역 투영식을 사용했다. 두 자료가 모두 있는 청사 4곳을 동일 가중치로 비교했다. 입력과 검증에 같은 윤곽을 사용하므로 실제 위치 정확도나 화성시 전체 점수로 해석할 수 없다.

| 주동 | 기존 겹침률 | 보정 후 | 지도 도형 중심과의 거리 변화 |
|---|---:|---:|---:|
| 화성시청 | 24.03% | 99.84% | 14.28 → 0.04m |
| AI혁신센터 | 86.20% | 99.28% | 0.78 → 0.10m |
| 동탄구청 | 95.10% | 99.31% | 0.18 → 0.16m |
| 병점구청 | 88.89% | 98.70% | 0.84 → 0.38m |
| 산술평균 | 73.55% | 99.28% | |

지면에서 시작하고 높이 10m 이상, 폭·깊이 각 3m 이상인 본체와 시청의 외곽 다각형을 사용한다. 처마, 조경, 계단, 주차면, 부속동, 실내 장면은 제외한다. 효행구청과 만세구청은 대응하는 청사 윤곽이 없어 수치 평가에서 제외했다. 지형·노면 높이와 교통량, 상가별 현황은 별도의 독립 관측이 필요하다.

- 검증 방법은 Python 환경에 Shapely 2, Playwright, Chromium을 설치하고 저장소에서 `python scripts/audit-halls.py`를 실행하는 것이다. 각 시설의 겹침률이 98% 미만이면 검사가 실패한다.
- [공간자료 출처](region/README.md) © OpenStreetMap contributors, ODbL 1.0 및 [Seo 외](https://doi.org/10.5281/zenodo.19059275), CC BY 4.0. 시청 윤곽을 현지 좌표계로 변환하고 반올림했다.
- [화성도시공사 시설 현황](https://www.hu.or.kr/www/M040000/M040500/M0405007/M04050072/M040500721.jsp)에 따라 천연잔디 필드 105×68m, 트랙 400m 8레인, 전광판 표시부 22.8×9m를 구현했다. 곡선은 [세계육상연맹 표준 모형](https://worldathletics.org/download/download?filename=7d39b677-8043-45f4-89f4-6c8814023057.pdf&urlslug=Track+and+Field+Facilities+Manual+2019+Edition+-+Chapters+1-3)의 가정을 썼다. 1레인 측정선 길이는 2×84.39 + 2π×36.8 ≈ 400.001m다. [주경기장 사진](https://www.europlan-online.de/hwaseong-sports-town-main-stadium/stadion-50532.html)과 [시청 전경](https://www.yna.co.kr/view/AKR20250823025600061)을 참고했다. 전광판 위치와 회전 동작, 좌석별 배치, 건물 높이는 검증 대상에서 제외했다.
