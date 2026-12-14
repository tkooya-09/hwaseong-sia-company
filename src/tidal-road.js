import * as T from './game/three.module.js'
import {closedMinutes} from './jebu-hours.js'
const epoch=Date.parse('2026-12-01T00:00:00+09:00')
export const crossing=[[-41206, 2809], [-41178, 2803], [-41149, 2797], [-41117, 2786], [-41062, 2758], [-41009, 2727], [-40968, 2710], [-40908, 2697], [-40865, 2683], [-40762, 2616], [-40738, 2599], [-40699, 2589], [-40539, 2560], [-40497, 2563], [-40452, 2576], [-40418, 2569], [-40386, 2562], [-40338, 2563], [-40283, 2578], [-40157, 2593], [-40112, 2607], [-40002, 2635], [-39942, 2650], [-39890, 2660], [-39820, 2680], [-39786, 2685], [-39720, 2684], [-39624, 2701]]
export function forecast(now){
 const m=(now-epoch)/60000
 if(!Number.isFinite(m)||m<0||m>=396*1440)return null
 const next=closedMinutes.find(([a,b])=>b>m)
 const closed=!!next&&m>=next[0]
 const at=next?.[closed?1:0]
 return {closed,change:at===undefined?'':new Date(epoch+(at+540)*60000).toISOString().slice(5,16).replace('T',' ')}
}
const ends=[[-41140,2794,32,-11,1],[-39738,2684,-66,-1,-1]]
export function clearance(x,z,heading){
 for(const [a,b,u,v] of ends){
  const l=Math.hypot(u,v),dx=u/l,dz=v/l,d=(a-x)*dx+(b-z)*dz
  if(d< -1||d>245||Math.abs((x-a)*dz-(z-b)*dx)>Math.min(42,9+d*.38))continue
  if(Math.sin(heading)*dx-Math.cos(heading)*dz>.32)return Math.max(0,d-5)
 }
 return Infinity
}
export function tidalRoad(params){
 let lastTime=0,mode=['high','low'].includes(params.get('tide'))?params.get('tide'):'auto',state=null,stamp=-1,blocked=false,wet=0
 const group=new T.Group(),arms=[],lights=[],sheets=[]
 const hud=document.createElement('div')
 hud.id='tide6'
 hud.innerHTML='<span></span><select aria-label="바닷길 모드"><option value="auto">한국 시각</option><option value="high">밀물 체험</option><option value="low">썰물 체험</option></select><a href="https://www.hscity.go.kr/www/jebudo/BD_selectPassingTime.do" target="_blank" rel="noopener">시간표 ↗</a>'
 const sel=hud.querySelector('select'),label=hud.firstElementChild
 sel.value=mode;sel.onchange=()=>{mode=sel.value;stamp=-1;sel.blur()}
 hud.hidden=true;document.body.append(hud)
 const cube=new T.BoxGeometry(),materials=new Map()
 function part(root,c,x,y,z,w,h,d){
  if(!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c}))
  const m=new T.Mesh(cube,materials.get(c));m.scale.set(w,h,d);m.position.set(x,y,z);root.add(m);return m
 }
 for(const [x,z,u,v] of ends){
  const root=new T.Group();group.add(root);root.position.set(x,0,z);root.rotation.y=Math.atan2(u,v)
  for(const side of [-1,1]){
   part(root,0x273f49,side*5,2.92,0,.22,5.8,.22)
   part(root,0xf1b53a,side*5,.75,0,.58,1.4,.62)
  }
  part(root,0x193544,0,5.51,0,10.4,.92,.32)
  for(const j of [-1,0,1]){
   const m=part(root,0x72d4b8,j*2.85,5.54,0,1.7,.32,.37)
   m.material=new T.MeshBasicMaterial();lights.push(m)
  }
  const arm=new T.Group();root.add(arm);arm.position.set(-4.9,1.27,0);arms.push(arm)
  for(let j=0;j<14;j++)part(arm,j%2?0xe04a3d:0xfff8db,(j+.5)*.35,0,0,.35,.2,.15)
 }
 const tideMat=new T.ShaderMaterial({uniforms:{tick:{value:0}},side:T.DoubleSide,vertexShader:`varying vec3 wp;void main(){vec4 q=modelMatrix*vec4(position,1.);wp=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`uniform float tick;varying vec3 wp;
 void main(){float r=sin(wp.z*2.+wp.x*.22+tick*1.4)+.55*sin(wp.x*.81-wp.z*1.2-tick);
 vec3 c=mix(vec3(.014,.19,.25),vec3(.17,.44,.55),.49+.28*r);
 gl_FragColor=vec4(c+smoothstep(1.31,1.55,r)*.27,1.);
 #include <colorspace_fragment>
 }`})
 for(let i=3;i<crossing.length-3;i++){
  const [x,z]=crossing[i],[a,b]=crossing[i+1]
  const m=new T.Mesh(new T.PlaneGeometry(14,Math.hypot(a-x,b-z)+2),tideMat)
  m.rotation.set(-Math.PI/2,Math.atan2(a-x,b-z),0,'YXZ')
  m.position.set((a+x)/2,0,(b+z)/2);group.add(m);sheets.push(m)
 }
 function update(t,scene,x,z,preview){
  if(group.parent!==scene)scene.add(group)
  const near=x> -41550&&x< -39370&&z>2260&&z<3070
  group.visible=near;hud.hidden=!near||preview
  if(!near)return
  const elapsed=Math.min(1,Math.max(.016,(t-lastTime)/1000));lastTime=t
  wet+=(Number(blocked)-wet)*(1-Math.exp(-elapsed*3.2))
  for(const arm of arms)arm.rotation.z=(1-wet)*1.51
  for(const m of lights)m.material.color.setHex(blocked?0xff4538:0x35e6ac)
  for(const m of sheets){m.visible=wet>.1;m.position.y=.05+wet*.42}
  tideMat.uniforms.tick.value=t*.001
 }
 function refresh(now=Date.now()){
  const k=Math.floor(now/60000)
  if(k===stamp)return
  stamp=k;state=forecast(now)
  blocked=mode==='high'||mode==='auto'&&!!state?.closed
  const title=mode==='auto'?(state?'예보':'자료 없음 · 게임'): '체험'
  const next=mode==='auto'&&state?.change&&state.change.slice(0,5)===new Date(now+32400000).toISOString().slice(5,10)?' · '+state.change.slice(6)+(blocked?' 개방':' 통제'):''
  label.textContent=title+' '+(blocked?'통제':'개방')+next
  hud.dataset.blocked=String(blocked)
 }
 refresh();wet=Number(blocked)
 return {refresh,update,get closed(){return blocked},gap:(x,z,heading)=>blocked?clearance(x,z,heading):Infinity}
}
