// Runs in a dedicated worker. Only model and runtime assets are requested.
let generate
const repo='onnx-community/Qwen2.5-0.5B-Instruct'
self.onmessage=async ({data})=>{
 try{
  if(data.kind==='load'){
   const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js')
   env.allowLocalModels=false
   env.backends.onnx.wasm.numThreads=1
   generate=await pipeline('text-generation',repo,{
    revision:'22942cb7d7ba4cc81bb4673549ca4d4614469b5e',device:'wasm',dtype:'q8',
    progress_callback:e=>{
     if(e.status==='progress'&&e.file.endsWith('.onnx'))postMessage({kind:'load',mb:Math.round(e.loaded/1e6)})
    }
   })
   postMessage({kind:'ready'})
   return
  }
  // Generate an answer plan. No free model text is shown to residents.
  const prompt=[
   {role:'system',content:'Choose the most helpful reply to the Korean question in context. Return just its capital letter A, B, C, D, E, F or G. No other text.'},
   ...data.history.slice(-2),{role:'user',content:data.guide.title+'\n'+data.guide.options.map((v,i)=>'ABCDEFG'[i]+'. '+v).join('\n')+'\n질문: '+data.question+'\n정답 (A-G):'}
  ]
  // The pinned Qwen tokenizer maps A through G to IDs 32–38.
  const pick=(_,scores)=>{
   scores.data.fill(-Infinity,0,32)
   scores.data.fill(-Infinity,39)
   return scores
  }
  const output=await generate(prompt,{max_new_tokens:1,logits_processor:[pick],do_sample:false,repetition_penalty:1,return_full_text:true})
  postMessage({kind:'answer',id:data.id,text:output[0].generated_text.at(-1).content})
 }catch(e){postMessage({kind:'failed'})}
}
