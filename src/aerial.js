// Retain the street camera's azimuth and framing at the original zoom stop.
export function aerialCamera(canvas,active,canZoom,enter,cancel){
 const base=Math.hypot(450,380),minimum=base*12/380,limit=Math.hypot(50000,3600),points=new Map()
 let range=base,goal=base,start=0,startingRange=base
 const gap=()=>{const [a,b]=points.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
 function setRange(v){
  if(!active()){
   if(v<=base)return
   enter()
  }
  goal=Math.max(minimum,Math.min(limit,v))
 }
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||!canZoom())return
  points.set(e.pointerId,[e.clientX,e.clientY])
  canvas.setPointerCapture(e.pointerId)
  if(points.size===2){start=gap();startingRange=active()?goal:base;cancel()}
 },true)
 canvas.addEventListener('pointermove',e=>{
  if(!points.has(e.pointerId))return
  points.set(e.pointerId,[e.clientX,e.clientY])
  if(points.size!==2||!canZoom()||!start)return
  cancel()
  const distance=Math.max(1,gap())
  if(!active()&&distance>start*.94)return
  setRange(startingRange*start/distance)
 },true)
 const release=e=>{
  if(!points.delete(e.pointerId))return
  if(points.size===2){start=gap();startingRange=goal}
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,release)
 canvas.addEventListener('wheel',e=>{
  if(!canZoom()||(!active()&&e.deltaY<=0))return
  e.preventDefault()
  setRange((active()?goal:base)*Math.exp(Math.max(-.3,Math.min(.3,e.deltaY*(e.deltaMode ? .05 : .0016)))))
 },{passive:false})
 return {
  zoom(factor){setRange(goal*factor)},
  reset(){range=goal=base},
  atHeight(h){
   if(h<=12){range=goal=minimum;return}
   let a=minimum,b=limit
   for(let i=0;i<24;i++){range=(a+b)/2;if(this.height<h)a=range;else b=range}
   goal=range
  },
  frameCity(){range=goal=limit},
  frameSea(aspect){range=goal=Math.min(limit,Math.max(5100,3500/Math.max(.35,aspect)))},
  get scale(){return range/base},
  get height(){return Math.sqrt(range*range-this.offset*this.offset)},
  get closest(){return goal===minimum},
  get offset(){return range<base?range*450/base:range<=1500?450-195*(range-base)/(1500-base):Math.min(3600,255+(range-1500)*.07)},
  tick(dt){
   if(!active()){range=goal=base;return}
   range+=(goal-range)*(1-Math.exp(-15*dt))
   if(Math.abs(range-goal)<.05)range=goal
  }
 }
}
