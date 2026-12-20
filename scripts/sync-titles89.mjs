// Offline publishing step. The OpenAPI key and mapping file stay outside the web root.
import {readFile,writeFile,rename} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const endpoint='https://apis.data.go.kr/1613000/BldRgstHubService/getBrTitleInfo'
function inside(x,z,ring){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j]
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))hit=!hit
 }
 return hit
}
export function match(site,rows,buildings){
 const {x,z,pk,anchor}=site
 if(!Number.isFinite(x)||!Number.isFinite(z)||!Array.isArray(anchor)||anchor.length!==3||!String(pk??'').trim())throw Error('Missing verified geometry or building key')
 const hits=buildings.filter(([r])=>r.length===anchor[2]&&r[0][0]===anchor[0]&&r[0][1]===anchor[1]&&inside(x,z,r))
 if(hits.length!==1)throw Error('Missing or ambiguous mapped footprint')
 const found=rows.filter(row=>String(row.mgmBldrgstPk)===String(pk))
 if(found.length!==1)throw Error('Missing or ambiguous title record')
 const row=found[0],h=Number(row.heit),n=Number(row.grndFlrCnt)
 if(!(h>0&&h<1000&&n>0&&n<=200&&Number.isInteger(n)))throw Error('Invalid height or floor count')
 return [x,z,h,n,String(row.mainPurpsCdNm||'').slice(0,80),anchor]
}
export async function titles(site,key,request=fetch){
 const url=new URL(endpoint)
 for(const [field,len] of [['sigunguCd',5],['bjdongCd',5],['platGbCd',1],['bun',4],['ji',4]]){
  const v=String(site[field]??'')
  if(!/^\d+$/.test(v)||v.length!==len)throw Error('Check parcel codes with leading zeros')
  url.searchParams.set(field,v)
 }
 url.searchParams.set('serviceKey',key)
 url.searchParams.set('_type','json');url.searchParams.set('numOfRows','100')
 const rows=[]
 for(let page=1;page<=100;page++){
  url.searchParams.set('pageNo',String(page))
  const r=await request(url,{redirect:'error',signal:AbortSignal.timeout(25000)})
  if(!r.ok)throw Error('API unavailable')
  const {response}=await r.json()
  if(!['00','0000','0'].includes(String(response?.header?.resultCode)))throw Error('Title request rejected')
  const body=response.body,list=body.items?.item??[]
  rows.push(...(Array.isArray(list)?list:[list]))
  if(rows.length>=Number(body.totalCount))return rows
  if(!list||list.length===0)break
 }
 throw Error('Incomplete pages')
}
async function sync(){
 const key=process.env.DATA_GO_KR_SERVICE_KEY
 if(!key||!process.argv[2])throw Error('Provide a private parcel manifest and decoded service key')
 const sites=JSON.parse(await readFile(process.argv[2],'utf8'))
 if(!Array.isArray(sites)||!sites.length)throw Error('Empty manifest')
 const path=resolve('data/register84.json'),data=JSON.parse(await readFile(path,'utf8'))
 const buildings=JSON.parse(gunzipSync(await readFile('data/dongtan-game.gz'))).buildings
 const records=new Map(data.records.map(r=>[r.slice(0,2).join(),r]))
 const used=new Set()
 for(const site of sites){
  const record=match(site,await titles(site,key),buildings)
  const id=record.slice(0,2).join(),signature=record[5].join()
  if(used.has(signature)||used.has(id))throw Error('Duplicate target')
  used.add(signature);used.add(id)
  for(const [k,r] of records)if(k!==id&&r[5]?.join()===signature)throw Error('Conflicting anchor')
  records.set(id,record)
 }
 await writeFile(path+'.tmp',JSON.stringify({imported:new Date().toISOString().slice(0,10),records:[...records.values()]},null,2)+'\n')
 await rename(path+'.tmp',path)
 console.log(sites.length+' verified title records')
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)
 sync().catch(()=>{console.error('No update. Check the API key, parcel manifest, title match and map signature.');process.exitCode=1})
