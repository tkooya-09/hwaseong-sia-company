// Use the simulated position only. Round to a grid to avoid polling at every turn.
export function weatherGrid([lon,lat]){
 return [Math.round(lon*20)/20,Math.round(lat*20)/20];
}
export function decodeWeather(data,now=Date.now()){
 const c=data?.current;
 if(!c||!Number.isFinite(c.weather_code)||!Number.isFinite(c.temperature_2m)||!Number.isFinite(c.precipitation))throw Error('missing weather');
 const time=Date.parse(c.time+'+09:00');
 if(!Number.isFinite(time)||time<now-5400000||time>now+1200000)throw Error('stale weather');
 const code=c.weather_code;
 const snow=[71,73,75,77,85,86].includes(code);
 const rain=(code>=51&&code<=67)||(code>=80&&code<=82)||code>=95||c.precipitation>0;
 const mode=snow?'snow':rain?'rain':code===45||code===48?'fog':code>=2?'cloud':'clear';
 const text={clear:'맑음',cloud:'구름',fog:'안개',rain:'비',snow:'눈'}[mode];
 return {mode,text,time,amount:c.precipitation,detail:text+' · '+c.temperature_2m.toFixed(1)+'°C · '+c.time.slice(11,16)+' 기준'};
}
export function weatherFeed(driver,changed){
 let next=0,grid='',last=0,controller=null,reading=null,enabled=false;
 async function refresh(){
  const [x,y]=weatherGrid(driver.point),now=Date.now();
  if(!enabled||controller||document.hidden)return;
  if(now<next&&(grid===x+','+y||now-last<180000))return;
  last=now;grid=x+','+y;
  const request=controller=new AbortController();
  const timer=setTimeout(()=>request.abort(),9500);
  try{
   const url='https://api.open-meteo.com/v1/forecast?latitude='+y+'&longitude='+x+'&current=temperature_2m,weather_code,precipitation,is_day&timezone=Asia%2FSeoul';
   const res=await fetch(url,{signal:request.signal,referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error('weather');
   const result=decodeWeather(await res.json());
   if(controller!==request)return;
   reading=result;next=now+900000;
   changed(result,result.detail);
  }catch{
   if(controller!==request)return;
   next=now+180000;
   if(reading&&now-reading.time<5400000)changed(reading,'이전 자료 · '+reading.detail);
   else changed(null,'조회 실패 · 맑음 적용, 3분 후 재시도');
  }finally{
   clearTimeout(timer);if(controller===request)controller=null;
  }
 }
 const interval=setInterval(refresh,30000);
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('pagehide',e=>{if(!e.persisted){clearInterval(interval);controller?.abort();}});
 return on=>{
  enabled=on;
  if(!on){controller?.abort();controller=null;return;}
  next=0;refresh();
 };
}
