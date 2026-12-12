// Shared by both driving maps. Speeds are game km/h.
export const fastSpeeds=[120,140,150,160,180,200,220,240,260,280,300,320,340,360,380,400];
const speeds=[30,60,...fastSpeeds,480];
export function addTripSpeed(host,initial){
 const label=document.createElement('label');
 label.className='trip-speed';
 label.append('목적지 속력 ');
 const select=document.createElement('select');
 for(const speed of speeds){
  const option=document.createElement('option');
  option.value=String(speed);option.textContent=speed+' km/h';select.append(option);
 }
 select.value=String(initial);
 try{
  const saved=Number(localStorage.getItem('sia-trip-kmh'));
  if(speeds.includes(saved))select.value=String(saved);
 }catch{}
 select.onchange=()=>{
  try{localStorage.setItem('sia-trip-kmh',select.value);}catch{}
  select.blur();
 };
 label.append(select);host.append(label);
 return select;
}
