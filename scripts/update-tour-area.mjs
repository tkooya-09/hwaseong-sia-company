// Regenerate after changing the regional road export, repairs or the tour margin.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {RoadNetwork} from '../src/road-network.js'
import {hwaseongTourArea} from '../src/hwaseong-limit.js'
import {repair} from '../src/road-repairs.js'
const data=JSON.parse(gunzipSync(readFileSync('data/hwaseong-roads.json.gz')))
repair(data,([lon,lat])=>[(lon-127.097)*88600,(37.2-lat)*111195])
const {points,edges}=new RoadNetwork(data)
const area=hwaseongTourArea(points,edges,JSON.parse(readFileSync('data/hwaseong-boundary.geojson')).geometry.coordinates[0])
const blocked=[]
edges.forEach(({a,b},i)=>{if(!area[a]||!area[b])blocked.push(i)})
const n=points.length,count=edges.length,anchors=[0,35000,70000,105000,n-1].map(i=>[i,...points[i]])
if(!blocked.length||blocked.length>count/10)throw Error('Check municipal boundary')
writeFileSync('data/tour-area.json',JSON.stringify({anchors,n,count,blocked})+'\n')
console.log(n,count,blocked.length)
