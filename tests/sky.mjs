import assert from 'node:assert/strict'
import {canopySeason,seasonIndex,skies,seasons,tintTrees,foliage} from '../src/sky.js'
assert.deepEqual(Array.from({length:12},(_,j)=>seasons[seasonIndex(j+1)]),
 ['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'])
assert.deepEqual(skies,['clear','cloud','rain','snow','fog'])
const mat={},shader={uniforms:{},fragmentShader:'#include <map_fragment>'}
tintTrees(mat)
mat.onBeforeCompile(shader)
assert.equal(shader.uniforms.siaSeason,foliage)
assert(shader.fragmentShader.includes('vec3 tint'))

assert.deepEqual([0,1,2,3].map(i=>canopySeason(i,true)),[0,1,2,1])
assert.deepEqual([0,1,2,3].map(i=>canopySeason(i,false)),[0,1,2,3])
