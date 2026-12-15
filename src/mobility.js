import {guide} from './town-guide.js'
import {lots} from './parking-data.js'

// 화성특례시 인구현황 2026-11, 내·외국인 합계 (명)
// https://www.hscity.go.kr/www/popltnSttus/BD_selectPopltnSttusList.do
export const residents={
 우정읍:21365,향남읍:102014,남양읍:67884,마도면:10011,송산면:12444,
 서신면:8886,팔탄면:15110,장안면:15360,양감면:6667,새솔동:27455,
 봉담읍:117194,매송면:6297,비봉면:17689,정남면:13391,기배동:15963,
 진안동:52580,병점1동:37612,병점2동:22321,반월동:37597,화산동:30655,
 동탄1동:50898,동탄2동:34064,동탄3동:40186,동탄4동:52773,동탄5동:48572,
 동탄6동:47994,동탄7동:58080,동탄8동:40886,동탄9동:62500
}
function local(lon,lat){return [(lon-127.097)*88600,(37.2-lat)*111195]}
export const towns=guide.map(({town,office})=>[...local(...office.point),town,office.gu])
// M4130 corridor examples only. No live schedules or actual boarding counts.
// https://gits.gg.go.kr/web/newboard/3386.do?idx=199725484&mode=view
const expressNames=new Set(['한화.린스트라우스','롯데캐슬.포스코더샵','호수자이파밀리에','호수자이파밀리에.아이원'])
const parking=lots.map(r=>[...local(...r.point),r.name])
const rail=[[0,0,'동탄역 GTX-A'],[...local(127.0349,37.206),'병점역 1호선']]
function near(points,x,z){
 let d=Infinity,p
 for(const a of points){
  const n=(a[0]-x)**2+(a[1]-z)**2
  if(n<d){d=n;p=a}
 }
 return {p,d:Math.sqrt(d)}
}
// Nearest civic centre approximates catchments. Smooth population across edges;
// square root compresses a city's population into a phone-sized crowd budget.
export function demand(x,z,h,stops=[]){
 const {p:[,,town,gu],d}=near(towns,x,z)
 let sum=0,weights=0
 for(const [a,b,name] of towns){
  const w=((d*d+300**2)/((a-x)**2+(b-z)**2+300**2))**3
  sum+=w*residents[name];weights+=w
 }
 const density=Math.sqrt(sum/weights/117194)
 const dir=h>=6&&h<10?1:h>=17&&h<21?-1:0
 const peak=dir?([7,8,17,18].includes(h)?1:.55):0
 const night=h<6||h>=22
 const station=near(rail,x,z),stop=near(stops,x,z),lot=near(parking,x,z)
 const train=Math.max(0,1-station.d/800),bus=Math.max(0,1-stop.d/165),car=Math.max(0,1-lot.d/180)
 const centre=Math.max(0,1-d/2300)
 const express=bus>0&&expressNames.has(stop.p[3])
 const base=2+12*density*(.65+.35*centre)
 const walkers=Math.min(18,Math.round(base*(night?.26:1+.24*peak)+(train*6+bus*(express?6:4)+car*2)*(night?.12:.4+peak)))
 // Mode intensities are game weights, not measured ridership or route claims.
 const driving=.52+.4*density+.15*peak+.18*peak*car-.09*peak*train
 const buses=night?1:Math.min(4,1+Math.round(density+peak*(.55+bus+train+Number(express))))
 const targets=[]
 if(peak){
  if(train)targets.push([station.p,train*2.5,'rail'])
  if(bus)targets.push([stop.p,bus*(express?4:2),'bus'])
  if(car)targets.push([lot.p,car*1.6,'car'])
 }
 return {town,gu,pop:residents[town],h,dir,walkers,driving,buses,targets,express,station:train?station.p[2]:'',bus,car}
}
// Assign a fraction of walkers to a commute leg on an obstacle-checked sidewalk.
export function leg(p,m){
 if(!m?.targets.length||p.length<9||p.seed%5===0)return
 let k=(p.seed%1009)/1009*m.targets.reduce((s,t)=>s+t[1],0)
 for(const [[a,b],w,mode] of m.targets){
  k-=w
  if(k>0)continue
  const dot=(a-p.x)*p.a+(b-p.z)*p.b
  if(Math.abs(dot)<2)return
  return {sign:Math.sign(dot)*m.dir,mode,end:Math.min(p.length/2,Math.abs(dot)),dir:m.dir}
 }
}
export function trafficProfile(profile,m){
 if(!profile||!m)return profile
 return {...profile,capacity:Math.min(35,Math.round(profile.capacity*m.driving)),
  spacing:Math.max(30,profile.spacing/m.driving),buses:m.buses,express:m.express&&!!m.dir}
}
