import assert from 'node:assert/strict'
import {advance,recipe} from '../sculta/browse.js'
import {read,types} from '../sculta/models.js'
import {limit} from '../sculta/catalog.js'
// Number navigation wraps inside dedicated collections. Kind navigation spans the full library.
let count=0
for(let k=0;k<types.length;k++){
 const first={k,n:1}
 assert.equal(read(advance(first,1,'kind')).k,(k+1)%types.length)
 assert.equal(read(advance(first,-1,'kind')).k,(k+types.length-1)%types.length)
 for(let n=1;n<=limit(k);n++){
  const cursor={k,n}
  const next=read(advance(cursor,1,'number'))
  assert.ok(next.n>=1&&next.n<=limit(next.k))
  const withinSeries=n<limit(k)&&!(k>=220&&k<320&&[100,155].includes(n))&&!(k>=408&&k<453&&n===limit(k)/2)
  if(withinSeries){
   assert.equal(next.k,k)
   assert.equal(next.n,n+1)
  }
  // Entering a dedicated series from the general list starts a new cycle.
  if(![3,329].includes(k)||n!==limit(k))
   assert.equal(advance(next,-1,'number'),recipe(cursor))
  else assert.equal(next.k,k+1)
  count++
 }
}
assert.equal(count,64909)
assert.equal(advance(read('소나무 82번'),1,'kind'),'전나무 1번')
assert.equal(advance(read('소나무 82번'),1,'number'),'소나무 83번')
assert.equal(advance(read('빨간 아파트 5층 발코니 3번'),1,'number'),'빨강 아파트 4번 5층 발코니')
console.log('Library navigation passed for all 64,909 variants')
