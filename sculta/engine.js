export async function init(){
 for(const host of ['https://cdn.jsdelivr.net/npm/','https://unpkg.com/']){
 try{
 const url=host+'sculta-3d@0.4.6/'
 const [api,bin]=await Promise.all([import(url+'lib/edge.mjs'),fetch(url+'wasm/sculta.wasm',{signal:AbortSignal.timeout(16000)}).then(r=>r.arrayBuffer())])
 const wasm=await WebAssembly.compile(bin)
 return (code,fmt)=>api.exportMesh(code,fmt,{scene:true,strict:true,wasm,size:640,view:'iso'})
 }catch(e){console.warn(e)}
 }
 throw Error('엔진을 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 만들어 주세요.')
}
