import {read,sculpt,limit,glb,types} from '../sculta/live.js'
import {advance} from '../sculta/browse.js'
import {GLTFLoader} from '../src/game/vendor/loaders/GLTFLoader.js'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
for(const k of [454,455,456]){
 const name=types[k],unique=new Set()
 assert.equal(limit(k),100)
 for(let n=1;n<=100;n++){
  const opt=read(name+' '+n+'번')
  assert.equal(opt.k,k)
  assert.equal(read(advance(opt,1,'number')).n,n%100+1)
  const obj=sculpt(opt),copy=await new GLTFLoader().parseAsync(glb(obj).buffer,'')
  const hash=createHash('sha256')
  for(const mesh of copy.scene.children){
   const pos=mesh.geometry.attributes.position.array
   assert.ok(pos.every(Number.isFinite))
   hash.update(pos)
  }
  unique.add(hash.digest('hex'))
 }
 assert.throws(()=>read(name+' 101번'))
 assert.equal(unique.size,100)
 console.log(name,unique.size)
}
