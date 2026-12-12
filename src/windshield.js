// Screen-space water and two pivoted blades. Droplets disappear inside the swept sector only.
export function windshield(){
 const el=document.createElement('canvas');el.id='windshield';el.hidden=true;
 el.setAttribute('aria-hidden','true');el.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;pointer-events:none;z-index:1';
 document.getElementById('world').after(el);
 const ctx=el.getContext('2d'),drops=[];
 let last=0,phase=0,prev=0;
 return (on,time,speed,heavy=false)=>{
  if(!on){if(!el.hidden){el.hidden=true;drops.length=0;phase=last=prev=0;}return;}
  const w=innerWidth,h=innerHeight;
  if(el.width!==w||el.height!==h){el.width=w;el.height=h;drops.length=0;}
  const first=el.hidden;el.hidden=false;
  const dt=last?Math.min(.08,time-last):0;last=time;
  phase=(phase+dt*(heavy?1.15:.66+Math.min(.33,speed*.009)))%1;
  const lean=.08+1.48*(1-Math.cos(Math.PI*2*Math.min(1,phase*1.16)))/2;
  const len=Math.min(w*.55,h*.91),base=h*1.02;
  const pivots=[w*.08,w*.52];
  const n=Math.min(380,Math.round(w*h/2300)+65);
  const add=first?n:Math.min(n-drops.length,Math.ceil(n*dt*(heavy?1.3:.67)));
  for(let i=0;i<add;i++)drops.push({x:Math.random()*w,y:Math.random()*h,r:.9+Math.random()**2*3.1});
  ctx.clearRect(0,0,w,h);
  for(let i=drops.length-1;i>=0;i--){
   const d=drops[i];d.y+=dt*d.r*d.r*1.25;d.x+=dt*(d.x/w-.5)*speed;
   if(d.y>h||pivots.some(px=>{
    const a=Math.atan2(base-d.y,d.x-px),r=Math.hypot(base-d.y,d.x-px);
    return r>len*.16&&r<len&&a>=Math.min(prev,lean)-.018&&a<=Math.max(prev,lean)+.018;
   })){drops.splice(i,1);continue;}
   ctx.beginPath();ctx.ellipse(d.x,d.y,d.r,d.r*1.32,.1,0,6.29);
   ctx.fillStyle='#a4ccec30';ctx.fill();ctx.strokeStyle='#172f434f';ctx.lineWidth=.8;ctx.stroke();
   ctx.beginPath();ctx.arc(d.x,d.y,d.r*.85,3.6,5.65);ctx.strokeStyle='#f1fbffbd';ctx.stroke();
  }
  prev=lean;
  for(const px of pivots){
   ctx.save();ctx.translate(px,base);ctx.rotate(-lean);ctx.lineCap='round';
   for(const [a,b,width,c] of [[0,.59,4,'#182430'],[.17,1,6,'#08121d'],[.2,.98,1,'#708495']]){
    ctx.beginPath();ctx.moveTo(len*a,0);ctx.lineTo(len*b,0);ctx.lineWidth=width;ctx.strokeStyle=c;ctx.stroke();
   }
   ctx.restore();
  }
 };
}
