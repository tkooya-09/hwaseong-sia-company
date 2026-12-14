export const times=['아침 08시','낮 13시','저녁 18시','밤 23시']
export function hours(id,phase){
 const [a,b]=id===0||id===40?[0,24]:id>=10&&id<20?[7,21]:id>=20&&id<40?[10,22]:id>=70&&id<80||id===90||id===91?[9,18]:[8,21]
 const h=[8,13,18,23][phase]
 return {open:h>=a&&h<b,label:b===24?'24시간':a+'~'+b+'시'}
}
export function dayClock(){
 const q=new URLSearchParams(location.search)
 let mode=q.get('time')??'auto',start=Date.now()
 if(!q.has('time'))try{[mode,start]=JSON.parse(sessionStorage.siaDay)}catch{}
 if(!['auto','0','1','2','3'].includes(mode)||!Number.isFinite(start)){mode='auto';start=Date.now()}
 try{sessionStorage.siaDay=JSON.stringify([mode,start])}catch{}
 const phase=()=>mode==='auto'?Math.floor((Date.now()-start)/60000)%4:+mode
 const listeners=[]
 function set(v){
  mode=v;start=Date.now()
  try{sessionStorage.siaDay=JSON.stringify([mode,start])}catch{}
  listeners.forEach(f=>f())
 }
 return {phase,set,seconds:()=>Math.max(0,(Date.now()-start)/1000)%(mode==='auto'?60:Infinity),listen:f=>listeners.push(f),get mode(){return mode}}
}
export function selector(clock){
 const el=document.createElement('select')
 el.setAttribute('aria-label','가상 시간대')
 el.add(new Option('자동 · 1분씩','auto'))
 times.forEach((s,i)=>el.add(new Option(s,String(i))))
 const update=()=>{el.value=clock.mode;el.options[0].text='자동 · '+times[clock.phase()]}
 el.onchange=()=>clock.set(el.value)
 clock.listen(update);update()
 return el
}
export function menu(id){
 if(id>=10&&id<20)return [['아메리카노',3200],['카페라테',4200],['크루아상',3500]]
 if(id>=20&&id<30)return [['김밥',3500],['비빔밥',8500],['불고기 정식',11000]]
 if(id>=30&&id<40)return [['오늘의 세트',9900],['사이드 메뉴',3500],['탄산음료',1800]]
 if(id>=0&&id<10)return [['생수',1000],['삼각김밥',1500],['우유',2000]]
 return []
}
export function spend(wallet,items,qty,name,open){
 if(!open||!items.length||items.length!==qty.length||qty.some(n=>!Number.isInteger(n)||n<0||n>9))return
 const total=items.reduce((s,[,p],i)=>s+p*qty[i],0)
 if(!total||total>wallet.balance)return
 const lines=items.flatMap(([s],i)=>qty[i]?[s+' × '+qty[i]]:[])
 return {balance:wallet.balance-total,history:[{name,total,lines},...wallet.history].slice(0,20)}
}
export function register(id,name,isOpen){
 const items=menu(id),dialog=document.createElement('dialog'),buy=document.getElementById('buy')
 document.body.append(dialog)
 const money=n=>n.toLocaleString('ko')+'원'
 const fresh=()=>({balance:50000,history:[]})
 let wallet=fresh(),qty=items.map(()=>0),message=''
 function read(){try{const w=JSON.parse(localStorage.siaPocket1);if(Number.isInteger(w.balance)&&Array.isArray(w.history))wallet=w}catch{}}
 function save(){try{localStorage.siaPocket1=JSON.stringify(wallet)}catch{message+=' · 이번 방문에만 저장됩니다'}}
 function draw(){
  dialog.replaceChildren()
  function line(text,tag='div',parent=dialog){
   const el=document.createElement(tag);el.textContent=text;parent.append(el);return el
  }
  function btn(text,fn,parent){const b=line(text,'button',parent);b.onclick=fn;return b}
  btn('닫기',()=>dialog.close()).style.float='right'
  line('SIA 지갑','h2')
  line('게임 전용 가상 잔액 · '+money(wallet.balance),'strong')
  line(name+' · 모의 결제','p')
  const total=items.reduce((s,[,p],i)=>s+p*qty[i],0)
  items.forEach(([s,p],i)=>{
   const row=line('');row.className='item'
   line(s+' '+money(p),'span',row)
   btn('−',()=>{qty[i]--;draw()},row).disabled=!qty[i]
   line(qty[i],'span',row)
   btn('+',()=>{qty[i]++;draw()},row).disabled=qty[i]>=9
  })
  const pay=btn(!isOpen()?'영업 종료':total>wallet.balance?'잔액 부족':money(total)+' 가상 결제',()=>{
   read()
   const result=spend(wallet,items,qty,name,isOpen())
   if(result){wallet=result;qty.fill(0);message='구매 완료 · '+money(total);save()}
   else message='영업 시간과 잔액을 확인해 주세요.'
   draw()
  })
  pay.id='pay';pay.disabled=!total||total>wallet.balance||!isOpen()
  line(message,'p').setAttribute('role','status')
  if(wallet.history.length){
   line('구매 내역 · 최근 20건','strong')
   for(const r of wallet.history)line(r.name+' · '+r.lines.join(', ')+' · '+money(r.total),'p')
   btn('새 지갑 받기',()=>{if(confirm('구매 내역을 지우고 가상 잔액을 5만 원으로 초기화할까요?')){wallet=fresh();message='';qty.fill(0);save();draw()}})
  }
 }
 buy.onclick=()=>{read();message='';draw();dialog.showModal()}
 return (inside,open)=>{
  buy.hidden=!items.length||!inside
  buy.disabled=!open
  if(dialog.open&&!open)dialog.close()
  return dialog.open
 }
}
