// Address reference points checked 2026-12-08. These are public address points,
// not surveyed facade centres. The inherited city outline is illustrative.
export const GEO_LOCATIONS={
 cityhall:{lat:37.199565,lon:126.8314048,address:'경기도 화성시 만세구 남양읍 시청로 159',source:'https://www.hscity.go.kr/www/intro/ctyhllInfo/ctyhllGdcc/ctyhllGdcc01.jsp',coordinatesSource:'https://findby.co.kr/details/18274-415913210146-st-69820969a50871f49556ca23'},
 'ai-center':{lat:37.200207,lon:126.8299881,address:'경기도 화성시 만세구 남양읍 남양로 708',source:'https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1051&q_bbscttSn=20260325180603290',coordinatesSource:'https://ko.findby.co.kr/details/18274-415913210014-st-6982096ea50871f49556f8b2',displayOffset:{x:-85,y:0}},
 gibae:{lat:37.224281,lon:126.9845292,address:'경기도 화성시 효행구 기안남로 62',source:'https://www.hscity.go.kr/town/dept/BD_selectDeptCntnts.do?q_cntntsTy=directions&q_deptCode=57500120000',coordinatesSource:'https://ko.findby.co.kr/details/18341-415933210011-st-69820a5ca50871f4955e9455'},
 stadium:{lat:37.1375437,lon:126.9242565,address:'경기도 화성시 만세구 향남읍 향남로 470',source:'https://tour.hscity.go.kr/NEW/2exp/town16.jsp',coordinatesSource:'https://ko.findby.co.kr/details/18588-415913210121-st-69820a27a50871f4955cea51'},
 tomb:{lat:37.21222,lon:126.99056,source:'https://royal.khs.go.kr/ROYAL/contents/R707000000.do?ilIdx=20231030072351914906&schGroupCode=rtm',coordinatesSource:'https://en.wikipedia.org/wiki/Yunggeolleung',displayOffset:{x:0,y:12}}
};
// North-up local equirectangular projection, anchored to the existing city hall.
// A uniform ground scale preserves relative direction/distance for the main
// destinations. Nearby enlarged models need explicit, bounded display offsets.
export function geoToMap({lat,lon}){return {x:550+(lon-GEO_LOCATIONS.cityhall.lon)*2300,y:333-(lat-GEO_LOCATIONS.cityhall.lat)*2300/Math.cos(GEO_LOCATIONS.cityhall.lat*Math.PI/180)}}
export function located(id){const geo=GEO_LOCATIONS[id],anchor=geoToMap(geo);return {x:anchor.x+(geo.displayOffset?.x||0),y:anchor.y+(geo.displayOffset?.y||0),geoAnchor:anchor,locationId:id}}
