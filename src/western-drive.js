// Each departure opens the existing citywide map and its connected OSM road network.
export const westernDistricts = [
 {id:'manse', name:'만세구', places:[
  ['cityhall','남양읍 · 화성시청'],['hyangnam','향남읍'],['ujeong','우정읍'],
  ['mado','마도면'],['songsan','송산면'],['seosin','서신면'],['paltan','팔탄면'],
  ['jangan','장안면'],['yanggam','양감면'],['saesol','새솔동'],
  ['gungpyeong','궁평항 일대'],['jebudo','제부도 일대']
 ]},
 {id:'hyohaeng', name:'효행구', places:[
  ['bongdam','봉담읍'],['maesong','매송면'],['bibong','비봉면'],
  ['jeongnam','정남면'],['gibae','기배동 · 행정복지센터']
 ]}
];
export function westernUrl(district, place = district.places[0][0]){
 return './twin.html?' + new URLSearchParams({district:district.id, place});
}
