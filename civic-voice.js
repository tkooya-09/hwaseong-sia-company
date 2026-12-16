// Never use remote recognition or synthesized speech. No language packs are installed here.
export function voiceControls({ask,read}){
 const $=id=>document.getElementById(id)
 const listen=$('listen'),speak=$('speak'),note=$('voiceNote')
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
 const synth=window.speechSynthesis
 let rec=null,voice=null,timer=0,canListen=false,reading=false,epoch=0
 const announce=t=>{note.textContent=t}
 function stop(){
  epoch++
  clearTimeout(timer)
  if(rec){const old=rec;rec=null;try{old.abort()}catch{}}
  if(reading){reading=false;try{synth.cancel()}catch{}}
  listen.textContent='말로 질문';speak.textContent='안내 듣기'
  listen.setAttribute('aria-pressed','false');speak.setAttribute('aria-pressed','false')
 }
 function voices(){
  voice=synth?.getVoices?.().find(v=>v.localService===true&&/^ko(?:-|_|$)/i.test(v.lang))
  speak.disabled=!voice||!window.SpeechSynthesisUtterance
  if(!reading&&!rec){
   if(!canListen&&speak.disabled)announce('이 환경에서는 한국어 기기 내 음성을 사용할 수 없어요. 글자나 예시 버튼을 이용하세요.')
   else if(!canListen)announce('음성 입력 미지원 · 글자로 질문하면 안내를 들을 수 있습니다.')
   else if(speak.disabled)announce('기기 내 한국어 음성 입력 가능 · 읽어주기는 지원하지 않습니다.')
   else announce('기기에서 한국어 음성으로 질문하거나 안내를 들을 수 있어요.')
  }
 }
 listen.disabled=true;speak.disabled=true
 synth?.addEventListener?.('voiceschanged',voices)
 voices()
 async function detect(){
  try{
   if(Recognition&&'processLocally' in Recognition.prototype&&typeof Recognition.available==='function'&&window.isSecureContext){
    const status=await Recognition.available({langs:['ko-KR'],processLocally:true})
    canListen=status==='available'
   }
  }catch{canListen=false}
  listen.disabled=!canListen;voices()
 }
 detect()
 listen.onclick=()=>{
  if(rec){stop();announce('음성 입력을 중단했습니다.');return}
  if(!canListen)return
  stop()
  const token=epoch
  try{
   const r=new Recognition()
   r.processLocally=true
   if(r.processLocally!==true)throw Error('local only')
   r.lang='ko-KR';r.continuous=false;r.interimResults=false;r.maxAlternatives=1
   rec=r;listen.textContent='듣기 중지';listen.setAttribute('aria-pressed','true')
   announce('민원 종류만 말씀하세요. 개인정보는 말하지 마세요.')
   r.onresult=e=>{
    if(token!==epoch)return
    const text=e.results?.[0]?.[0]?.transcript||''
    stop();ask(text)
    announce('음성 입력을 마쳤습니다. 안내를 확인하세요.')
   }
   r.onerror=e=>{
    if(token!==epoch)return
    stop()
    announce(e.error==='not-allowed'?'마이크 권한이 없어 글자로 안내합니다.':'인식하지 못했습니다. 글자나 예시 버튼을 이용하세요.')
   }
   r.onend=()=>{if(token===epoch){stop();announce('입력이 끝났습니다. 다시 누르거나 글자로 질문하세요.')}}
   r.start()
   timer=setTimeout(()=>{if(token===epoch){stop();announce('음성 입력 시간이 끝났습니다.')}},12000)
  }catch{stop();announce('기기 내 인식을 시작할 수 없어요. 글자로 질문하세요.')}
 }
 speak.onclick=()=>{
  if(reading){stop();announce('안내를 중지했습니다.');return}
  if(!voice?.localService)return
  stop()
  const token=epoch
  try{
   const u=new SpeechSynthesisUtterance(read())
   u.lang='ko-KR';u.voice=voice;u.rate=.94
   u.onend=()=>{if(token===epoch){stop();announce('안내가 끝났습니다.')}}
   u.onerror=()=>{if(token===epoch){stop();announce('음성을 재생하지 못했어요. 화면의 내용을 확인하세요.')}}
   reading=true;speak.textContent='읽기 중지';speak.setAttribute('aria-pressed','true')
   announce('안내를 읽고 있습니다.');synth.speak(u)
  }catch{stop();announce('기기 내 음성을 재생할 수 없습니다.')}
 }
 const cancel=()=>{if(reading||rec){stop();voices()}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()})
 window.addEventListener('pagehide',cancel)
 return cancel
}