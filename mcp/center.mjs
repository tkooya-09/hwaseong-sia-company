import readline from 'node:readline'
import {services} from '../services.js'
const tool={name:'get_service_guide',description:'가상 민원실의 안내와 공식 사이트 URL만 조회합니다. 신청 및 제출은 지원하지 않습니다.',inputSchema:{type:'object',properties:{service:{type:'string',enum:services.map(s=>s.id)}},required:['service'],additionalProperties:false},annotations:{readOnlyHint:true,openWorldHint:false}}
function handle(req){
 const id=req?.id??null
 const error=(code,message)=>({jsonrpc:'2.0',id,error:{code,message}})
 if(req?.jsonrpc!=='2.0'||typeof req.method!=='string')return error(-32600,'Invalid Request')
 if(!Object.hasOwn(req,'id'))return
 let result={}
 switch(req.method){
 case 'initialize':result={protocolVersion:'2025-06-18',capabilities:{tools:{}},serverInfo:{name:'danmuji-guide',version:'1.0.0'}};break
 case 'ping':break
 case 'tools/list':result={tools:[tool]};break
 case 'tools/call':{
  const a=req.params?.arguments
  const item=services.find(s=>s.id===a?.service)
  if(req.params?.name!==tool.name||!item||Object.keys(a).length!==1)return error(-32602,'Invalid params')
  const {title,site,url,steps}=item
  result={content:[{type:'text',text:JSON.stringify({title,site,url,steps,submitted:false})}]};break
 }
 default:return error(-32601,'Method not found')
 }
 return {jsonrpc:'2.0',id,result}
}
for await(const line of readline.createInterface({input:process.stdin})){
 try{const response=handle(JSON.parse(line));if(response)console.log(JSON.stringify(response))}
 catch{console.log(JSON.stringify({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}}))}
}