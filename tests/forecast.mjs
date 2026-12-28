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
import {intent,topic} from '../forecast.js'
assert.equal(intent('그인원을전부도우려면어떤방법이좋을까요?'),2)
assert.equal(intent('신청완료됐나요?'),6)
assert.equal(topic('동탄4동방과후교실'),2)
assert.equal(intent('예측오차는?'),5)

import {questionRegion} from '../forecast.js'
import {answerFor} from '../civic-guide.js'
for(const q of ['선정됐나요?', '반려 사유는?', '처리 상태를 쉽게 알려줘', '제가 대상인가요?', '받을 수 있나요?']){
 assert.equal(intent(q),6)
 assert.match(answerFor(q,2).message,/처리 결과도 확인할 수 없습니다/)
}
assert.equal(questionRegion('화성시 전체 수요','봉담읍'),'all')
assert.equal(questionRegion('동탄구 동탄4동','all'),'동탄4동')
assert.equal(questionRegion('만세구 봉담읍','all'),null)
assert.equal(questionRegion('남양읍과 향남읍','all'),null)
assert.equal(questionRegion('예산','봉담읍'),'봉담읍')
assert.equal(questionRegion('병점구','봉담읍'),'2')
assert.match(outlook({kind:1}).basis,/11월 관측 .*12월 전망/)
assert.match(outlook({kind:3}).basis,/2024년 관측 .*고정/)
import {planWarning} from '../forecast.js'
for(const q of ['방문 상담 희망률 10%면 수요는?', '동탄4동 3팀 예산', '두 반 더 편성하면?', '희망률 ７％', '희망률을 10으로 바꿔줘', '셔틀 2대', '10퍼센트라면?', '1000만원으로 몇 명?']){
 assert.match(planWarning(q),/직접 설정/)
}
assert.match(planWarning('출근 셔틀과 방과 후 교실 비용'),/한 사업/)
for(const q of ['동탄4동 방문 상담 수요','병점1동 예산','몇 팀 더 필요해요?','계산 방식','예측 오차'])assert.equal(planWarning(q),'')
for(const q of ['지급이 됐나요?', '발급 여부', '처리가 되었나요?', '접수된 건가요?', '언제 지급되나요?', '자격이 있나요?']){
 assert.equal(intent(q),6)
 assert.match(answerFor(q,2).message,/처리 결과도 확인할 수 없습니다/)
}
console.log('PASS',n,'scenarios and consultation checks')
