import {types,read,limit} from './live.js'
export function recipe({k,n,color,f,solar,balcony}){
 return [color,types[k],n+'번',f?f+'층':'',solar&&k<10?'태양광':'',balcony&&k<10?'발코니':''].filter(Boolean).join(' ')
}
export function advance(opt,step,mode){
 let {k,n}=opt
 if(mode==='kind'){
  const to=(k+step+types.length)%types.length
  return recipe({k:to,n:to<453&&k<453&&to>=408&&k>=408?(1+((n-1)%(limit(k)/2))%(limit(to)/2)+(n>limit(k)/2?limit(to)/2:0)):to>=220&&to<320?(k>=220&&k<320&&n>100?n:101):1})
 }
 if(k>=453)return recipe({...opt,n:1+(n-1+step+100)%100})
 if(k>=220&&k<320&&n>100){
  const start=n>=156?156:101,i=((k-220)*55+n-start+step+5500)%5500
  return recipe({k:220+Math.floor(i/55),n:start+i%55})
 }
 if(k>=428){
  const m=limit(k)/2,first=n>m?m+1:1,base=k>=448?448:428,total=k>=448?125:5000
  const i=((k-base)*m+n-first+step+total)%total
  return recipe({k:base+Math.floor(i/m),n:first+i%m})
 }
 if(k>=408){
  const first=n>250?251:1,i=((k-408)*250+n-first+step+5000)%5000
  return recipe({k:408+Math.floor(i/250),n:first+i%250})
 }
 if(k>=385){
  const first=k>=388?388:385,total=k>=388?100:9,size=limit(k)
  const i=((k-first)*size+n-1+step+total)%total
  return recipe({k:first+Math.floor(i/size),n:i%size+1})
 }
 if(k>=335)return recipe({k:335+(k-335+step+50)%50,n:1})
 if(k>=330){
  const i=((k-330)*20+n-1+step+100)%100
  return recipe({k:330+Math.floor(i/20),n:i%20+1})
 }
 if(k===4)return recipe({...opt,n:(n-1+step+limit(k))%limit(k)+1})
 n+=step
 if(n>(k>=220&&k<320?100:limit(k)))return recipe({k:(k+1)%types.length,n:1})
 if(n<1){k=(k+types.length-1)%types.length;return recipe({k,n:k>=220&&k<320?100:limit(k)})}
 return recipe({...opt,n})
}
export function browser(open,current){
 const key='sia.studio.made.v1',modes=document.querySelectorAll('#browse button')
 let mode='number',recent=[],local=true
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'[]')
  if(Array.isArray(saved))recent=saved.filter(s=>{
   try{return typeof s==='string'&&s.length<=140&&recipe(read(s))===s}catch{return false}
  }).slice(-200)
 }catch{local=false}
 const info=document.getElementById('position')
 const index=()=>current()?recent.indexOf(recipe(current())):-1
 function refresh(){
  for(const m of modes)m.setAttribute('aria-pressed',String(m.dataset.mode===mode))
  const made=modes[2]
  made.textContent='만든 모형 '+recent.length
  made.disabled=!recent.length
  const opt=current()
  if(opt)document.documentElement.dataset.selection=recipe(opt)
  if(mode==='recent'){
   info.textContent=index()<0?'불러오는 중…':(index()+1)+' / '+recent.length+(local?' · 이 브라우저':' · 현재 화면')
  }else if(opt){
   const next=read(advance(opt,1,mode))
   info.textContent='다음 · '+types[next.k]+(next.k>=335&&next.k<385||mode==='kind'?'':' '+next.n+'번')
  }else info.textContent=''
 }
 for(const m of modes)m.onclick=()=>{
  mode=m.dataset.mode
  if(mode==='recent'&&index()<0&&recent.length)open(recent.at(-1))
  refresh()
 }
 function move(step){
  const opt=current()
  if(!opt)return
  if(mode==='recent'&&recent.length){
   const i=index()
   open(recent[(i<0?(step>0?0:recent.length-1):(i+step+recent.length)%recent.length)])
  }else open(advance(opt,step,mode))
 }
 document.getElementById('prev').onclick=()=>move(-1)
 document.getElementById('next').onclick=()=>move(1)
 refresh()
 let series=false
 return function update(opt,record){
  if(mode!=='recent'&&series!==(opt.k===4||opt.k>=330||opt.k>=220&&opt.k<320)){
   series=opt.k===4||opt.k>=330||opt.k>=220&&opt.k<320
   mode=series?'number':'kind'
  }
  if(record){
   const text=recipe(opt)
   if(!recent.includes(text)){
    recent.push(text)
    if(recent.length>200)recent.shift()
    try{localStorage.setItem(key,JSON.stringify(recent))}catch{local=false}
   }
  }
  refresh()
 }
}
