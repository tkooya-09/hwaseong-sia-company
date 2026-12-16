export function generative(dialog){
 const button=document.querySelector('#modelToggle'),note=document.querySelector('#modelNote')
 let worker,mode='off',id=0,deadline,history=[],busy=false
 function reset(status='기본 상담 중 · 대화는 기기 안에서 처리합니다.'){
  clearTimeout(deadline);id++;worker?.terminate();worker=null;mode='off';history=[];busy=false
  button.textContent='생성형 AI 켜기';note.textContent=status
 }
 function fail(){reset('모델을 실행하지 못해 기본 상담으로 전환했습니다. 기기 메모리와 연결을 확인해 주세요.')}
 function timeout(ms){clearTimeout(deadline);deadline=setTimeout(fail,ms)}
 button.onclick=()=>{
  if(mode!=='off'){reset();return}
  mode='loading';button.textContent='다운로드 취소';note.textContent='모델 준비 중 · 기본 상담을 계속 이용하세요.'
  try{
   worker=new Worker(new URL('./civic-llm.js',import.meta.url),{type:'module'})
   worker.onerror=fail
   timeout(180000)
   worker.onmessage=({data})=>{
    if(data.kind==='failed')return fail()
    if(data.kind==='load'){timeout(180000);note.textContent='모델 읽는 중 · '+data.mb+' / 512 MB';return}
    if(data.kind==='ready'){
     clearTimeout(deadline);mode='ready';button.textContent='생성형 AI 끄기';note.textContent='Qwen2.5 준비 완료 · 궁금한 점을 직접 입력하세요.'
    }
   }
   worker.postMessage({kind:'load'})
  }catch{fail()}
 }
 function interrupt(){
  id++
  if(busy)note.textContent='기본 안내로 이동했습니다. 진행 중인 생성이 끝나면 다시 질문할 수 있습니다.'
 }
 function ask(question,guide,render){
  if(mode!=='ready'||busy)return
  busy=true;const current=++id
  note.textContent='기기에서 답변을 작성 중입니다. 아래 기본 안내도 이용할 수 있어요.'
  timeout(90000)
  worker.onmessage=({data})=>{
   if(data.kind!=='answer')return fail()
   clearTimeout(deadline);busy=false
   note.textContent='생성형 AI 사용 중 · 공식 안내와 대조해 주세요.'
   if(current!==id||!dialog.open||data.id!==current)return
   const letter=String(data.text??'').trim().match(/^(?:정답[:： ]*)?([A-G])(?:$|[^A-Z])/i)?.[1]?.toUpperCase()
   let choice='ABCDEFG'.indexOf(letter)
   if(choice<0){
    note.textContent='응답을 확인하기 어려워 기본 안내를 유지합니다.';return
   }
   const q=question.replace(/\s/g,'')
   if(!guide.policy){
    if(/먼저|처음|시작/.test(q))choice=0
    else if(/준비|챙겨|구비/.test(q))choice=3
    else if(/순서|절차|전체/.test(q))choice=4
    else if(/어디|사이트/.test(q))choice=5
    else if(/쉽게|간단|요약/.test(q))choice=guide.current
   }
   const text=guide.options[choice]
   note.textContent='생성형 AI가 질문에 맞는 안내를 골랐습니다.'
   history=[...history,{role:'user',content:question},{role:'assistant',content:text}].slice(-4)
   render(text,choice)
  }
  worker.postMessage({kind:'ask',id:current,question,guide,history})
 }
 dialog.addEventListener('close',()=>reset())
 window.addEventListener('pagehide',()=>reset())
 return {interrupt,ask,forget(){history=[]}}
}
