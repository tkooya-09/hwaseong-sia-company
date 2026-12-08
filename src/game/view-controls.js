// Play: one-finger orbit. City view: drag to pan. Two fingers pinch and pan.
export function createViewControls({canvas,isBlocked,onRotate,onPan=()=>{},isOverview=()=>false,getDistance,setDistance}){
 const pointers=new Map();let span=0,gesture=false;
 const pair=()=>{const [a,b]=[...pointers.values()];return a&&b?{span:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}:null};
 function release(){const ids=[...pointers.keys()];pointers.clear();span=0;for(const id of ids){try{canvas.releasePointerCapture?.(id)}catch{}}}
 canvas.onpointerdown=e=>{if(isBlocked()||e.pointerType==='mouse'&&e.button!==0)return;if(!pointers.size)gesture=false;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);span=pair()?.span||0;if(pointers.size>=2)gesture=true};
 canvas.onpointermove=e=>{const p=pointers.get(e.pointerId);if(!p)return;if(isBlocked()){release();return}const before=pair(),dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(pointers.size>=2){const next=pair();if(span>8&&next.span>8)setDistance(getDistance()*span/next.span);if(isOverview()&&before)onPan(next.x-before.x,next.y-before.y);span=next.span}else if(isOverview()){onPan(dx,dy);gesture=true}else onRotate(dx,dy)};
 function end(e){pointers.delete(e.pointerId);span=pair()?.span||0}
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=end;
 canvas.onwheel=e=>{e.preventDefault();if(!isBlocked())setDistance(getDistance()*Math.exp(Math.max(-200,Math.min(200,e.deltaY))*.0018))};
 return {release,get suppressClick(){return gesture}};
}
