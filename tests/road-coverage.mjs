import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {coverage} from '../src/road-coverage.js'
import {localPoint} from '../src/roam.js'
const load=file=>JSON.parse(gunzipSync(readFileSync('data/'+file+'.gz')))
const west=load('byeongjeom-city'),east=load('dongtan-game')
const hasWest=coverage(west),hasEast=coverage(east)
assert(!hasWest(-9859,-2439,true))
assert(!hasWest(-9827,-2372,true))
for(const [data,has] of [[west,hasWest],[east,hasEast]])for(const [,nodes] of data.roads){
 for(let i=1;i<nodes.length;i++){
  const [x,z]=data.points[nodes[i-1]],[u,v]=data.points[nodes[i]]
  assert(has((x+u)/2,(z+v)/2))
 }
}
const {points,ways}=load('hwaseong-roads.json')
let tested=0,westFallback=0,eastFallback=0
for(const [,nodes] of ways)for(let i=1;i<nodes.length;i++){
 const a=localPoint(points[nodes[i-1]]),b=localPoint(points[nodes[i]])
 const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2
 if(x< -5330&&x> -9950&&z> -3980&&z<1050){tested++;if(!hasWest(x,z))westFallback++}
 if(x>=-5330&&x<3987&&Math.abs(z)<3447){tested++;if(!hasEast(x,z))eastFallback++}
}
console.log({tested,westFallback,eastFallback})
