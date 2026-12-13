import assert from 'node:assert/strict'
import {advance,recipe} from '../sculta/browse.js'
import {read,types} from '../sculta/models.js'
import {limit} from '../sculta/catalog.js'
let cursor=read('시청'),count=0
for(let k=0;k<types.length;k++)for(let n=1;n<=limit(k);n++){
 assert.equal(cursor.k,k)
 assert.equal(cursor.n,n)
 const next=read(advance(cursor,1,'number'))
 assert.equal(advance(next,-1,'number'),recipe(cursor))
 cursor=next
 count++
}
assert.equal(count,11000)
assert.equal(cursor.k,0)
assert.equal(cursor.n,1)
assert.equal(advance(read('소나무 82번'),1,'kind'),'전나무 1번')
assert.equal(advance(read('소나무 82번'),1,'number'),'소나무 83번')
assert.equal(advance(read('빨간 아파트 5층 발코니 3번'),1,'number'),'빨강 아파트 4번 5층 발코니')
console.log('All 11,000 forward and reverse transitions passed')
