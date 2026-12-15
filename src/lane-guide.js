import {street} from './road-view.js?v=road2'
import {palette,finishes} from './road-palette.js?v=road2'
import {civic} from './civic.js?v=civic1'
import {samples,mode,paint,amber,guide} from './lane-markings.js?v=lines1'

// Shared preview uses exactly the same offset, dash spacing and colour classes as the road renderer.
export function mount(doc,drive,initial='double',inGame=false,root=doc.body){
 const win=doc.defaultView
 const base=new URL(drive,location.href)
 if(!inGame)doc.documentElement.lang='ko'
 if(!inGame)doc.head.innerHTML='<meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style>'
 root.innerHTML=`<style>${css.replace('body{',':host{').replace('body{',':host{')}</style><main>
 <header><span>SIA　 /　도로 디자인</span><small>행정 교육용 예시</small></header>
 <h1>도로 디자인 스튜디오</h1>
 <div class="layout"><section><div class="view"><canvas id="model" style="touch-action:pan-y" aria-label="회전 가능한 3D 도로"></canvas><canvas style="display:none" id="plan" aria-label="선택한 차선의 입체 도로 모형"></canvas>
 <button id="angle">위에서 보기</button><span id="part"></span></div>
 <div class="roadRow" id="camera"><button id="eye">운전석 시점</button><button id="minus" aria-label="축소">−</button><button id="plus" aria-label="확대">＋</button><button id="reset">초기 시점</button></div>
 <div id="paving" class="roadRow"></div>
 <div class="pick"><button id="prev" aria-label="이전 모형">‹</button><b id="name"></b><button id="next" aria-label="다음 모형">›</button></div>
 <a class="go" id="apply" target="${inGame?'_self':'_blank'}" rel="noopener"></a>
 <div id="options"></div></section>
 <section class="copy"><div aria-live="polite"><strong id="result"></strong><p id="desc"></p></div>
 <p class="hint">${inGame?'선택을 적용하면 현재 주행 화면을 다시 엽니다. ':''}동탄 일대 3D 도로의 노면 색과 차선에 적용합니다. 표시는 도로 구조에 맞는 구간에만 적용됩니다. 실제 규제 위치와 다를 수 있습니다.</p>
 <div class="other"><a id="auto" target="${inGame?'_self':'_blank'}" rel="noopener">혼합 예시</a><a id="off" target="${inGame?'_self':'_blank'}" rel="noopener">기본 도색</a></div>
 ${guide}</section></div></main>`
 const $=id=>root.querySelector('#'+id)
 let i=Math.max(0,samples.findIndex(s=>s[0]===mode(initial))),top=false
 let finish=palette(base.searchParams.get('paving')),model,eye=false
 const canvas=$('plan')
 try{model=street($('model'))}catch{
  $('model').style.display='none';canvas.style.display='block';$('camera').style.display='none'
 }
 const surfaces=finishes.map(f=>{
  const b=doc.createElement('button');b.textContent=f[1]
  b.onclick=()=>{finish=f;select(i)}
  $('paving').append(b);return b
 })
 const link=key=>{const u=new URL(base);u.searchParams.delete('civic');u.searchParams.set('v','road2');u.searchParams.set('paving',finish[0]);u.searchParams.set('marking',key);return u.href}

 const buttons=samples.map(([key,type,name],j)=>{
  const b=doc.createElement('button')
  b.textContent=name;b.onclick=()=>select(j);$('options').append(b)
  return b
 })
 function select(n){
  i=(n+samples.length)%samples.length
  const [key,type,name,result,desc]=samples[i]
  if(!inGame){doc.documentElement.dataset.marking=key;doc.documentElement.dataset.paving=finish[0]}
  $('auto').href=link('auto');$('off').href=link('off')
  surfaces.forEach((b,j)=>b.setAttribute('aria-pressed',String(finishes[j]===finish)))
  $('part').textContent=type+'　'+String(i+1).padStart(2,'0')+' / 08'
  $('name').textContent=name;$('result').textContent=result;$('desc').textContent=desc
  $('apply').href=link(key);$('apply').textContent=inGame?'이 디자인으로 다시 시작':'이 디자인으로 드라이브 ↗'
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
  draw()
 }
 $('prev').onclick=()=>select(i-1);$('next').onclick=()=>select(i+1)
 function camera(view){
  top=view===1;eye=view===2
  $('angle').textContent=top?'입체로 보기':'위에서 보기'
  $('eye').textContent=eye?'입체로 보기':'운전석 시점'
  if(model)model.change(view);else draw()
 }
 $('angle').onclick=()=>camera(top?0:1)
 $('eye').onclick=()=>camera(eye?0:2)
 $('reset').onclick=()=>camera(0)
 $('minus').onclick=()=>model.scale(1/1.2)
 $('plus').onclick=()=>model.scale(1.2)
 function draw(){
  if(model)return model.update(samples[i][0],finish)
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const ratio=Math.min(win.devicePixelRatio||1,2)
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
  const g=canvas.getContext('2d');g.scale(ratio,ratio)
  const key=samples[i][0],scale=w/20
  // Pinhole projection, looking down the road. Orthographic mode shows the plan.
  function point(x,z,y){
   const q=top?1:1/(1+z*.044)
   return [w*.5+x*scale*q,h*(.94-z*q*(top?.054:.067))-y*scale*q]
  }
  function polygon(c,verts){
   g.fillStyle=c;g.beginPath()
   verts.forEach((v,j)=>{const p=point(...v);if(j)g.lineTo(...p);else g.moveTo(...p)})
   g.closePath();g.fill()
  }
  const plane=(c,x,z,W,L,y=0)=>polygon(c,[[x,z,y],[x+W,z,y],[x+W,z+L,y],[x,z+L,y]])
  function box(c,shade,x,z,w,l,y,height){
   if(!top){
    const a=x<0?x+w:x
    polygon(shade,[[a,z,y],[a,z+l,y],[a,z+l,y+height],[a,z,y+height]])
    polygon(shade,[[x,z,y],[x+w,z,y],[x+w,z,y+height],[x,z,y+height]])
   }
   plane(c,x,z,w,l,y+height)
  }
  plane('#769c7b',-40,-4,80,60)
  plane(finish[5],-7,-4,14,60)
  for(let j=43;j>=-3;j--)for(const s of [-1,1]){
   box(j%2?'#c3c7bb':'#cdd0c4','#83929a',s<0?-9.2:7,j,2.2,.97,0,.17)
   plane('#ebd695',s<0?-8.36:8.06,j,.3,.96,.19)
  }
  paint({width:14,length:50,lanes:4,oneWay:false,style:key,phase:2},(kind,x,d,a,b)=>{
   const selected=kind===key
   if(selected)plane('#fff6bb30',x-d/2-.14,a-3,d+.28,b-a)
   plane(amber(kind)?(selected?'#ffcf3b':'#d1ab50'):(selected?'#ffffff':'#d6dfe1'),x-d/2,a-3,d,b-a)
  })
  function car(x,z,c,back){
   plane('#1b2b35',x-1.03,z-.09,2.06,4.35)
   box(c,'#233949',x-.94,z,1.88,4.1,.1,.68)
   box('#203947','#122938',x-.79,z+.81,1.58,2.41,.78,.4)
   plane(c,x-.72,z+1.22,1.44,1.51,1.2)
   for(const s of [-1,1])plane(back?'#ff6645':'#fff5cb',x+s*.64-.2,z,.4,.19,.8)
  }
  car(-5.25,12,'#dbe5eb',false);car(-1.75,6.2,'#83b7cb',false);car(1.75,2.1,'#ff7656',true)
 }
 civic(root,doc,base,inGame)
 select(i);win.addEventListener('resize',draw)
 new win.ResizeObserver(draw).observe(model?$('model'):canvas)
}
const css=`
*{box-sizing:border-box}body{margin:0;background:#0b2029;color:#f4fbfa;font:15px/1.6 system-ui,sans-serif;word-break:keep-all}main{max-width:1120px;margin:auto;padding:clamp(14px,3vw,36px)}
header,.pick,.other{display:flex;align-items:center;justify-content:space-between;gap:8px}header{color:#94e5cf;font-weight:750;letter-spacing:1px}small{color:#ffd672;letter-spacing:0}
h1{font-size:clamp(22px,3vw,32px);margin:6px 0 16px}h3{margin-bottom:5px;font-size:17px}.layout{display:grid;grid-template-columns:1.2fr 1fr;gap:24px}
 .roadRow{display:flex;gap:5px;margin-top:7px;font-size:13px}.roadRow button{flex:1;white-space:nowrap;min-width:0}#eye,#reset{flex:2}#paving button{font-size:clamp(11px,3.3vw,14px)}
.view{position:relative;overflow:hidden;border-radius:18px}canvas{width:100%;height:clamp(210px,35vw,385px);display:block}#part,#angle{position:absolute;top:10px;background:#0a212fe8;padding:7px 11px;border-radius:9px;font-size:12px}#part{left:10px}#angle{right:10px}
button,a{font:inherit;color:inherit;cursor:pointer}button{background:#193943;border:1px solid #385560;border-radius:10px;min-height:42px;padding:5px;font-weight:600}
button[aria-pressed=true],.go{color:#102d31;background:#97e8cd;border-color:#97e8cd}
.pick{margin:10px 0;font-size:18px}.pick button{width:44px;font-size:22px}#apply{margin-bottom:9px}#options{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:14px}
.copy{background:#112e38;padding:18px;border-radius:18px}strong{color:#ffda78;font-size:20px}p{margin:6px 0 14px}.go{display:block;text-align:center;padding:12px;font-weight:750;text-decoration:none;border-radius:10px}.hint,footer{font-size:13px;color:#b6cbd1}.other{justify-content:space-evenly;color:#93e5d1;border-bottom:1px solid #385560;padding:0 0 14px}ul{padding-left:18px}li{margin:7px 0}li b{color:#96e4d3}footer{padding-top:10px}
@media(max-width:740px){.layout{grid-template-columns:1fr;gap:14px}.copy{padding:14px}#options{font-size:13px}body{font-size:14px}}`
