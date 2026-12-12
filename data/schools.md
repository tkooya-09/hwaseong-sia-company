# 화성시 학교 목적지

2026년 12월 작업 기준 초등학교 111곳(팔탄초등학교대방분교장 포함), 중학교 51곳, 고등학교 34곳. 폐교한 석포분교장은 포함하지 않았다.

- [화성오산교육지원청 관내학교현황](https://www.goehs.kr/goehs/ssm/scholStts/selectScholList.do?mi=19190) 지도 목록의 학교명·학교급·좌표를 사용했다. 지도 좌표를 2.5로 나누고 EPSG:5181에서 WGS84로 변환한 뒤 hwaseong-boundary.geojson 안의 학교 195곳을 추렸다.
- [다올초등학교 개교 안내](https://goehs.kr/goehs/na/ntt/selectNttInfo.do?bbsId=9827&mi=17847&nttSn=1280642)를 참고해 다올초등학교는 OpenStreetMap의 학교 위치로 추가했다. [교육지원청 학교 현황](https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2719&mi=18198)은 오산시를 포함한다.
- 위치 및 주변 지도 자료 일부 © [OpenStreetMap 기여자](https://www.openstreetmap.org/copyright) (ODbL).

저장한 교육지원청 지도 목록 HTML을 python scripts/schools.py 파일경로 로 변환한다(pyproj, shapely 필요). 이후 기존 시설과 같은 방법으로 주변 도보 및 주행 데이터를 다시 만든다. data/facilities.md 참조.

게임에서는 학교 인근 도로까지만 차량을 안내한다. 교사와 운동장 등은 학교급에 맞춘 가상 모델이다. 갈담초·석천초·양감초·활초초 주변에는 지도에서 부족한 도보 경로를 게임용으로 보완했다.
