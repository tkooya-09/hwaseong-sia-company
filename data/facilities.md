# 화성시 공공시설과 산책 지도

게임의 목적지는 청사·캠퍼스 또는 인근 도로를 가리킨다. 입구를 확인하기 어려운 장소에는 가까운 교차로, 정류장, 인접 학교 또는 주소 주변의 추정 위치를 사용했다. 기관 종류별 건축 모형과 높이, 창문, 간판, 수목은 게임용이다. 서비스 운영 여부와 실제 출입 가능 여부는 별도로 확인해야 한다.

* [화성특례시 읍면동](https://www.hscity.go.kr/www/intro/ctyhllInfo/hsFax/department.jsp)
* [시민대학 및 평생학습관](https://www.hscity.go.kr/www/intro/ctyhllInfo/ctyhllOtlnmap00/ctyhllOtlnmap04.jsp)
* [화성시립도서관 현황](https://www.hscitylib.or.kr/intro/contents/40024/contents.do), [공립 작은도서관](https://www.hscitylib.or.kr/small/index.do)
* [화성소방서](https://119.gg.go.kr/hwaseong/prog/direction/dirct.do?menuId=hs_006_007), [경기도의회 화성동부소방서 공사 현황](https://www.ggc.go.kr/site/regional/xb/lwmkr/lawmakerpressrelease/296393)
* [송산포도](https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1051&q_bbscttSn=20260831140121155), [경기도 농식품](https://www.gg.go.kr/contents/contents.do?ciIdx=987083&menuId=266035). 먹거리는 화성 여행 중 즐기는 추천 조합이다. 읍면동별 원산지나 특정 매장을 나타내지 않는다.

[© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Geofabrik, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Map-derived place records in src/civic-places.js, src/town-guide.js and src/facilities.js and derived GIS databases are provided under ODbL. Regional and walking footprints also use the [Seo et al. dataset](https://doi.org/10.5281/zenodo.19059275) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See region/README.md and THIRD_PARTY_NOTICES.md for processing and attribution.

Run scripts/build-walk-city.py with the South Korea PBF and Gyeonggi GeoPackage as documented in THIRD_PARTY_NOTICES.md, then scripts/fill-walk.py, scripts/walk-cross-streets.py and scripts/drive-infill.py. Two game-only sidewalks at the Jangan and Hyohaeng offices are parallel to roads. The extra regional layer reprojects and filters mapped outlines to avoid roads and existing structures. Route lengths, widths and connections are estimates.
