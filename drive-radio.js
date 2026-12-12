(()=>{
 const main=document.querySelector('#world'), audio=new Audio();
 const songs=['Turbo Whoosh Layers','Turbo Whoosh Layers Ⅱ','Turbo Whoosh Ⅱ','Turbo Whoosh'];
 const get=(key,def)=>{try{return localStorage.getItem('sia.radio.'+key)??def}catch{return def}};
 const set=(key,value)=>{try{localStorage.setItem('sia.radio.'+key,value)}catch{}};
 let i=0, enabled=get('on','1')==='1', started=false, failed=false;
 const btn=document.createElement('button'), panel=document.createElement('dialog');
 btn.id='sia-radio';btn.type='button';btn.setAttribute('aria-haspopup','dialog');
 panel.id='sia-player';panel.setAttribute('aria-label','드라이브 음악');
 panel.innerHTML='<style>#sia-radio{min-width:36px;touch-action:manipulation}#sia-radio.active{color:#66f5c6!important;background:#12514e!important}#sia-player{width:min(315px,92vw);max-height:88dvh;overflow:auto;border:1px solid #ffffff35;border-radius:20px;background:#102432;color:white;padding:18px;font:600 14px system-ui;box-shadow:0 18px 70px #0006}#sia-player::backdrop{background:#07151e80}#sia-player button{background:#274351;color:white;border:0;border-radius:12px;padding:10px;min-height:42px;font:inherit}#sia-player section{display:flex;align-items:center;gap:7px;justify-content:space-between}#sia-player b{color:#79f4ce;letter-spacing:2px;font-size:12px}#sia-player h3{margin:12px 0 18px;font-size:18px}#sia-player #radio-play{background:#80f0ce;color:#102432;flex:1}#sia-player input{width:70%;accent-color:#80f0ce;touch-action:pan-y}#sia-player label{display:flex;align-items:center;justify-content:space-between;margin-top:16px}</style><section><b>SIA  /  DRIVE RADIO</b><button aria-label="음악 창 닫기">닫기</button></section><h3 aria-live="polite"></h3><section><button>이전 곡</button><button id="radio-play"></button><button>다음 곡</button></section><label>음량<input type="range" min="0" max="100"></label>';
 document.body.append(panel);
 const [close,prev,toggle,next]=panel.querySelectorAll('button'),vol=panel.querySelector('input');
 vol.value=get('level','32');audio.volume=vol.value/100;
 vol.oninput=()=>{audio.volume=vol.value/100;set('level',vol.value)};
 function draw(){
  const active=!audio.paused&&!failed;
  btn.textContent=active?'♫':'♪';btn.classList.toggle('active',active);
  btn.title='배경음악 설정 · '+songs[i];btn.setAttribute('aria-label',btn.title);
  panel.querySelector('h3').textContent=(i+1)+' / 4  ·  '+songs[i];
  toggle.textContent=failed?'다시 시도':active?'일시정지':'재생';
 }
 function driving(){return !!main||!!document.querySelector('#drive-dashboard:not([hidden])')}
 function sync(){
  if(!started||!enabled||document.hidden||!driving()){audio.pause();draw();return}
  if(!audio.src||failed){failed=false;audio.src='./assets/radio/turbo-'+(i+1)+'.mp3'}
  if(audio.paused)audio.play().catch(e=>{if(e.name!=='AbortError'){failed=true;draw()}});
  draw();
 }
 function change(n){i=(i+n+4)%4;audio.pause();audio.removeAttribute('src');started=true;enabled=true;set('on','1');sync()}
 close.onclick=()=>panel.close();btn.onclick=()=>{draw();panel.showModal()};
 prev.onclick=()=>change(-1);next.onclick=()=>change(1);
 toggle.onclick=()=>{started=true;enabled=audio.paused||failed;set('on',+enabled);sync()};
 audio.onended=()=>{if(enabled)change(1)};
 audio.onplaying=audio.onpause=draw;
 panel.addEventListener('keydown',e=>e.stopPropagation());
 function start(e){
  if(!e.isTrusted||panel.open||btn.contains(e.target)||started||!enabled||!driving())return;
  if(e.type==='keydown'&&!/^(Arrow.+|[wasdWASD])$/.test(e.key))return;
  started=true;sync()
 }
 for(const name of ['click','pointerup','keydown'])document.addEventListener(name,start,true);
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pagehide',()=>audio.pause());window.addEventListener('pageshow',sync);
 draw();
 if(main)document.querySelector('#speed').after(btn);
 else{
  const attach=()=>{
   const dash=document.querySelector('#drive-dashboard');
   if(!dash)return;
   finder.disconnect();dash.querySelector('#drive-turn').after(btn);
   new MutationObserver(sync).observe(dash,{attributes:true,attributeFilter:['hidden']});
  };
  const finder=new MutationObserver(attach);finder.observe(document.body,{childList:true,subtree:true});attach()
 }
})();