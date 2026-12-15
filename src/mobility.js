import {workplace} from './work-lines.js'
import {dailyCycle} from './life-cycle.js'
import {schools} from './schools.js'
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
const campuses=schools.map(s=>[...local(...s.point),s.name])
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
 const site=workplace(x,z,h)
 // Gate catchments cross the nearest-office boundary at Hyangnam.
 const {p,d}=near(towns,x,z)
 const [,,town,gu]=site?.strength>.5?towns.find(t=>t[2]===site.route.town):p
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
 const cycle=dailyCycle(town),row=cycle.hours[h]
 const [auto,coach,metro,trainShare,walk]=cycle.mix
 const campus=near(campuses,x,z),school=Math.max(0,1-campus.d/260)*row.bell
 const jobs=Math.sqrt(cycle.jobs/67985)
 const intensity=Math.sqrt(row.index/100)
 const surge=(site?.strength||0)*(row.rush+.18*row.atWork)
 const base=5*surge+(2+10*density*(.65+.35*centre))*(.62+.38*intensity)*(1+.015*(walk-13.1))+
  jobs*(2*row.atWork+2*row.rush)+school*5
 const walkers=Math.min(18,Math.round(base*(night?.26:1+.24*peak)+(train*6+bus*(express?6:4)*coach/24.7+car*2*auto/56.6)*(night?.12:.4+peak)))
 // Mode intensities are game weights, not measured ridership or route claims.
 const driving=(.23*surge+.45+.34*density+.13*row.rush+.17*row.rush*car-.09*peak*train+
  jobs*(.19*row.rush+.11*row.atWork))*(.45+.55*auto/56.6)
 const buses=night?1:Math.min(4,1+Math.round(density*coach/24.7+peak*(.55+bus+train+Number(express))))
 const targets=[]
 if(peak){
  if(train)targets.push([station.p,train*2.5*(metro+trainShare)/2.5,'rail'])
  if(bus)targets.push([stop.p,bus*(express?4:2)*coach/24.7,'bus'])
  if(car)targets.push([lot.p,car*1.6*auto/56.6,'car'])
 }
 return {site,cycle,row,campus:school>.1?campus.p:null,town,gu,pop:residents[town],h,dir,walkers,driving,buses,targets,express,station:train?station.p[2]:'',bus,car}
}
// Assign a fraction of walkers to a commute leg on an obstacle-checked sidewalk.
export function leg(p,m,office){
 if(!m)return
 if(p.age<3){
  if(!m.campus||p.age===0)return
  return directed(p,m.campus,'school',m.h<12?1:-1)
 }
 if(m.site&&m.dir&&p.age<8&&p.seed%10<Math.round(m.site.strength*8)){
  const trip=directed(p,m.site.point,'work',m.dir)
  if(trip)return trip
 }
 if(office&&m.dir&&p.age<8&&p.seed%3!==0)return directed(p,office,'work',m.dir)
 if(!m?.targets.length||p.length<9||p.seed%5===0)return
 let k=(p.seed%1009)/1009*m.targets.reduce((s,t)=>s+t[1],0)
 for(const [[a,b],w,mode] of m.targets){
  k-=w
  if(k>0)continue
  return directed(p,[a,b],mode,m.dir)
 }
}
function directed(p,[a,b],mode,dir){
  const dot=(a-p.x)*p.a+(b-p.z)*p.b
  if(Math.abs(dot)<2)return
  return {sign:Math.sign(dot)*dir,mode,end:Math.min(p.length/2,Math.abs(dot)),dir}
}
export function trafficProfile(profile,m){
 if(!profile||!m)return profile
 return {...profile,capacity:Math.min(35,Math.round(profile.capacity*m.driving)),
  spacing:Math.max(30,profile.spacing/m.driving),buses:m.buses,express:m.express&&!!m.dir}
}
