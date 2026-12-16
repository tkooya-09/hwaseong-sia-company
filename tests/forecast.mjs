import assert from 'node:assert/strict'
import {outlook,encoded,parsePlan} from '../forecast.js'
import {series} from '../series.js'
import {regions,simulate} from '../sectors.js'
assert.deepEqual([0,1,2,3,4,5].map(i=>Object.values(series).reduce((n,t)=>n+t[i][3],0)),[998746,999673,1000464,1001559,1002137,1002350])
assert.deepEqual(parsePlan('?kind=9&region=x&units=NaN&rate=0'),{region:'all',kind:1,units:2,rate:5})
let n=0
for(const [region] of regions)for(let kind=0;kind<4;kind++){
 for(const rate of [1,5,20])for(const units of [0,1,50,200]){
  const a=outlook({region,kind,units,rate})
  assert.equal(a.left+a.after,a.need)
  assert.equal(a.expense,units*a.cost)
  assert.equal(a.more,Math.ceil(a.left/a.cap))
  assert.deepEqual(parsePlan(encoded(a)),{region,kind,units,rate})
  assert.equal(a.values.at(-1)??a.estimate,simulate(region,rate,[0,0,0,0])[kind].target)
  n++
 }
}
console.log('PASS',n)
import {intent,topic} from '../forecast.js'
assert.equal(intent('그인원을전부도우려면어떤방법이좋을까요?'),2)
assert.equal(intent('신청완료됐나요?'),6)
assert.equal(topic('동탄4동방과후교실'),2)
assert.equal(intent('예측오차는?'),5)
