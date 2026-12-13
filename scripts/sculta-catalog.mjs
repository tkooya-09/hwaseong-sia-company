// npm install --no-save sculta-3d@0.4.6 && node scripts/sculta-catalog.mjs output
import {types,design,read} from '../sculta/models.js'
import {exportMesh} from 'sculta-3d'
import {mkdirSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const dir=process.argv[2]
if(!dir) throw Error('Supply an output directory')
const seen=new Set(),rows=['유형,번호,파일,부품수']
for(const type of types){
 console.log(type,seen.size)
 mkdirSync(dir+'/'+type,{recursive:true})
 for(let n=1;n<=(types.indexOf(type)<20?50:100);n++){
 const code=design(read(type+' '+n+'번'))
 const bin=Buffer.from(await exportMesh(code,'glb',{scene:true,strict:true}))
 const g=JSON.parse(bin.toString('utf8',20,20+bin.readUInt32LE(12)))
 const key=createHash('sha256').update(JSON.stringify([g.nodes,g.accessors.map(x=>[x.min,x.max])])).digest('hex')
 if(seen.has(key)||g.nodes.length!==code.split('\n').length)throw Error(type+n)
 seen.add(key)
 const file=type+'/'+type+'-'+String(n).padStart(2,'0')+'.glb'
 writeFileSync(dir+'/'+file,bin)
 rows.push([type,n,file,g.nodes.length].join(','))
 }
}
writeFileSync(dir+'/목록.csv','\uFEFF'+rows.join('\r\n'))
console.log(seen.size)
