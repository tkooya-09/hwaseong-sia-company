(()=>{
 const list=document.getElementById('office-start');
 const start=document.querySelector('.welcome-twin');
 if(start){
  const update=()=>{
   const dest=new URL(list.value,location.href);
   dest.searchParams.set('models','on');
   dest.searchParams.set('walk','1');
   dest.searchParams.set('v','life82');
   start.href=dest.href;
   const drive=document.getElementById('direct-drive');
   if(drive){
    dest.searchParams.delete('walk');
    dest.searchParams.delete('travel');
    dest.searchParams.set('purpose','choose');
    dest.searchParams.set('drive','1');
    drive.href=dest.href;
    drive.textContent=list.selectedOptions[0].text+'에서 차량 드라이브 →';
   }
   const hall=document.getElementById('hall-link');
   if(hall){
    const id=['dongtan-office','byeongjeom-office','cityhall','manse-office','hyohaeng-office','ai-center'][list.selectedIndex];
    if(dest.searchParams.has('station')){
     hall.href='./dongtan.html?station=1&drive=1&time=3&models=on&v=life82'
     hall.textContent='동탄역 야간 주행 →'
    }else{
    hall.href='./scenery.html?v=civic3&id='+id;
    hall.textContent=list.selectedOptions[0].text+' 3D 보기';
    }
   }
   start.textContent=list.selectedOptions[0].text+'에서 걷기　→';
   document.getElementById('start-mode').textContent='도보 · 운전';
  };
  list.onchange=update;window.addEventListener('pageshow',update);update();
 }else{
  const q=new URLSearchParams(location.search);
  const here=q.get('district')==='byeongjeom'?(q.has('office')?1:-1):new Map([['cityhall',2],['manse',3],['hyohaeng',4],['ai-center',5]]).get(q.get('office'))??0;
  const custom=['estate','at','approach','businessBuilding','bridge','view'].some(k=>q.has(k));
  list.selectedIndex=q.has("station")?7:custom||here<0?0:here+1;
  list.onchange=()=>{
   if(!list.value)return;
   const next=new URL(list.value,location.href);
   if(q.has('purpose')){next.searchParams.set('purpose','choose');next.searchParams.set('drive','1');next.searchParams.delete('travel')}
   location.assign(next.href);
  };
 }
})();