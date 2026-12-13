import {current} from './revision.js'
const {types,streetGroups,shopGroups}=await import(current('./models.js'))
export const families={
 건축물:{공공기관:[0,1,2],교육문화:[3,5],주거숙박:[4,8],의료상업:[6,7,9]},
 도시시설물:{교통:[10,12,16,19],가로시설:[11,14,15],공원:[13,17,18]},
 자동차:{'스포츠·경주':[20,35],승용차:[22,23,24,32,33,34],대중교통:[21,25,36],긴급차량:[26,27,28],화물작업:[29,30,37,38,39],레저:[31]},
 사람:{일상:[320,321,322,323,329],직업:[324,325,326,327,328]},
 동물:{반려동물:[40,41,42],야생동물:[43,44,45,46,47,52,53,54,55,56,57,64],가축:[48,49,50,51],조류:[58,59,60,61],'파충·양서류':[62,63]},
 식물:{침엽수:[65,66,67],활엽수:[68,69,70,74,75,76],과일나무:[71,72],꽃:[79,80,81,82,83,84,85,86,87],기타식물:[73,77,78,88,89]},
 상업시설:Object.fromEntries(Object.entries(shopGroups).map(([key,names])=>[key,names.map(name=>types.indexOf(name))])),
 거리시설물:Object.fromEntries(Object.entries(streetGroups).map(([key,names])=>[key,names.map(name=>types.indexOf(name))])),
 거리재료:{자연지면:[110,111,112],보행공간:[113,114,115],도로:[116,117,118,119]},
 가구:{의자소파:[90,94,95,104],책상테이블:[91,92,93,98,105],침대:[96,97],수납:[99,100,101,102,103,108,109],인테리어:[106,107]}
}
export const limit=k=>k===4?1050:k<20?50:100
export function catalog(select){
 const $=id=>document.getElementById(id),search=$('search'),grid=$('grid'),names=Object.keys(families)
 let family,sub='',current
 function button(parent,label,selected,fn){
  const el=document.createElement('button')
  el.textContent=label;el.setAttribute('aria-pressed',selected);el.onclick=fn;parent.append(el)
  return el
 }
 function render(){
  const term=search.value.replace(/인물/g,'사람').toLowerCase().replace(/\s/g,'').replace(/빵집/g,'베이커리').replace(/커피숍/g,'카페').replace(/전신주/g,'전봇대').replace(/라바콘/g,'안전콘').replace(/블럭/g,'블록').replace(/낙엽|나무잎/g,'나뭇잎')
  for(const id of ['families','sub','grid'])$(id).replaceChildren()
  for(const name of names){
   const ids=Object.values(families[name]).flat()
   const el=button($('families'),name,!term&&name===family,()=>{search.value='';family=name;sub='';render()})
   const count=document.createElement('small')
   count.textContent=ids.reduce((a,k)=>a+limit(k),0).toLocaleString('ko');el.append(count)
  }
  if(!term)for(const key of ['',...Object.keys(families[family])]){
   button($('sub'),key||'전체',key===sub,()=>{sub=key;render()})
  }
  for(const name of term?names:[family])for(const [key,ids] of Object.entries(families[name])){
   if(!term&&sub&&sub!==key)continue
   const matches=ids.filter(k=>[types[k],key,name].some(v=>v.toLowerCase().includes(term)))
   if(!matches.length)continue
   const h=document.createElement('h3');h.textContent=(term?name+' / ':'')+key;grid.append(h)
   for(const k of matches){
    const el=button(grid,types[k],k===current,()=>{
     select(k===4?51:1,k)
     if(matchMedia('(max-width:790px)').matches)$('stage').scrollIntoView({block:'start'})
    })
    el.dataset.k=k
    const thumb=document.createElement('span');thumb.className='thumb'
    if(k>=320)thumb.style.background='url(./people.webp) '+((k-320)*100/9)+'% center / 1000% 100%'
    else thumb.style.backgroundPosition=(k%10*100/9)+'% '+Math.floor(k/10)*100/31+'%';el.prepend(thumb)
   }
  }
  grid.scrollTop=0
  if(!grid.childElementCount)grid.textContent='일치하는 모형이 없습니다.'
 }
 search.oninput=render
 return (k,n)=>{
  const name=names.find(f=>Object.values(families[f]).flat().includes(k))
  if(current!==k){
   current=k
   if(family!==name||!grid.querySelector('[data-k="'+k+'"]')){
    family=name;sub='';search.value='';render()
   }
   for(const el of grid.querySelectorAll('button'))el.setAttribute('aria-pressed',+el.dataset.k===k)
   $('variant').replaceChildren()
   for(let i=1;i<=limit(k);i++)$('variant').add(new Option(types[k]+' '+String(i).padStart(2,'0')+'번',i))
   $('zip').textContent=types[k]+' '+limit(k)+'개 받기 · ZIP'
  }
  $('variant').value=n
  if(k===4){
   const start=1+Math.floor((n-1)/10)*10
   $('zip').textContent='아파트 '+start+'~'+(start+9)+'번 받기 · ZIP'
  }
 }
}
