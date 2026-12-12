(()=>{
 const list=document.getElementById('office-start');
 const start=document.querySelector('.welcome-twin');
 if(start){
  const update=()=>{
   start.href=list.value;
   start.textContent=list.selectedOptions[0].text+' 출발　→';
   document.getElementById('start-mode').textContent=list.selectedIndex<2?'3D 드라이브':'실제 지도 드라이브';
  };
  list.onchange=update;window.addEventListener('pageshow',update);update();
 }else{
  const q=new URLSearchParams(location.search);
  const here=q.get('district')==='byeongjeom'?(q.has('office')?1:-1):0;
  const custom=['estate','at','approach','businessBuilding','bridge','view'].some(k=>q.has(k));
  list.selectedIndex=custom||here<0?0:here+1;
  list.onchange=()=>{if(list.value)location.assign(list.value)};
 }
})();