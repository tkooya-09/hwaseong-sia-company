// Nearby destinations from © OpenStreetMap contributors (ODbL), plus existing scenic destinations.
// Products are citywide tasting suggestions, not claims about production in each neighbourhood.
import {civic} from './civic-places.js?v=school196';
import {sights} from './sights.js?v=walk3';
const choices={
 우정읍:['매향리 평화생태공원',126.751567,37.044631],
 향남읍:['jeam'],남양읍:['누림아트홀',126.82857,37.198895],
 마도면:['마도근린공원',126.790109,37.181718],
 송산면:['fossil'],서신면:['jebu'],팔탄면:['garden'],
 장안면:['대남산',126.841103,37.083863],양감면:['초록산',126.95616,37.08551],
 새솔동:['수노을중앙공원',126.817232,37.28197],
 매송면:['어천저수지',126.917061,37.255011],봉담읍:['봉담호수공원',126.951361,37.219547],
 비봉면:['wetland'],정남면:['정남도서관',126.982839,37.168403],
 기배동:['기배역사공원',126.983631,37.214684],
 진안동:['다람산공원',127.03296,37.216026],병점1동:['병점노을공원',127.032992,37.202438],
 병점2동:['병점근린공원',127.045684,37.211269],반월동:['반월물빛공원',127.062528,37.237455],
 화산동:['temple'],동탄1동:['홍사용문학관',127.075498,37.205338],
 동탄2동:['솔빛공원',127.071471,37.196709],동탄3동:['손바닥공원',127.056667,37.209432],
 동탄4동:['도담공원',127.117781,37.202728],동탄5동:['선납숲공원',127.107632,37.2114],
 동탄6동:['화성예술의전당',127.086337,37.192657],동탄7동:['lake'],
 동탄8동:['장지2호공원',127.114588,37.160474],동탄9동:['동탄다올공원',127.134547,37.17857]
};
export const guide=civic.filter(s=>s.name.endsWith(' 행정복지센터')).map(office=>{
 const town=office.name.split(' ')[0],[name,x,y]=choices[town];
 const spot=x?{name,id:'visit-'+office.id,point:[x,y],street:true}:sights.find(s=>s.id===name);
 return {office,town,spot};
});
export const visits=guide.map(g=>g.spot).filter(s=>s.street);
// Citywide products paired with each outing for the game.
const flavours=[
 ['화성송산포도','송산면 새솔동 마도면 봉담읍 정남면 동탄1동 동탄4동 동탄7동 진안동 병점1동'],
 ['수향미 쌀밥','우정읍 장안면 양감면 향남읍 팔탄면 매송면 기배동 병점2동 화산동 동탄2동 동탄5동 동탄8동'],
 ['제부도 바지락칼국수','서신면 남양읍 비봉면 반월동 동탄3동 동탄6동 동탄9동']
];
export const tasting=town=>flavours.find(([,names])=>names.split(' ').includes(town))[0];
