import assert from 'node:assert/strict'
import {population,towns} from '../civic-towns.js'
import {fresh,families,simulateMonth} from '../city-engine.js'
import {parseStats,factors,settleShops} from '../shop85.js'
const head='읍면동,기준연도,시각,교통량,점포수,점포당매출만원\n'
const row='반월동,2024,8,150,50,4200'
assert.throws(()=>parseStats(head+row+'\n'+row,towns))
assert.throws(()=>parseStats(head+row.replace(',8,',',26,'),towns))
assert.throws(()=>parseStats(head+row.replace('반월동','무효'),towns))
const records=parseStats(head+row+'\n진안동,2024,8,50,10,4500',towns)
assert.equal(factors('반월동',8,records),1.06)
assert.equal(factors('반월동',8),1.126)
assert.equal(factors('반월동',9,records),1)
const citizens=population(),groups=families(citizens)
for(const kind of [0,1,2]){
 const state=fresh(),{books}=simulateMonth(state,1,citizens,groups)
 const id=[...books.keys()].find(k=>books.get(k).end>120)
 state.pending85={[id]:{kind,ref:1,promo:false}}
 settleShops(state,books,citizens)
 const {profit,cost,net}=state.payout85[id]
 assert.equal(profit-cost,net);assert(cost>0)
 settleShops(state,books,citizens)
 assert.equal(state.payout85[id].cost,0)
 assert.equal(state.shops85[id].months,2)
 state.pending85={[id]:{stop:true}}
 settleShops(state,books,citizens)
 assert(!state.shops85[id])
 books.get(id).end=0
 state.pending85={[id]:{kind,ref:1,promo:false}}
 settleShops(state,books,citizens)
 assert(state.payout85[id].rejected)
}
console.log('3 shop types, CSV validation and traffic scaling passed')
