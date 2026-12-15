// Compressed street, metres. Home and workplace swap ends for the evening leg.
export const phases=[0,9,13,38,42,53]
const clamp=t=>Math.min(1,Math.max(0,t)),blend=(a,b,t)=>a+(b-a)*clamp(t)
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)}
export function trip(t){
 const phase=phases.findLastIndex(n=>n<=t)
 let bus=-22+24*smooth(t/9),stop=0,x=-8,z=15,y=.2,yaw=Math.PI
 if(t>=9)bus=2
 for(let k=0;k<3;k++){
  const f=(t-13-k*9)/7
  bus+=42*smooth(f)
  if(f>0)stop=k+1
 }
 const riding=t>=13&&t<38
 if(t<9){
  x=blend(-8,5.16,(t-4)/5);z=blend(15,4.3,t/4)
  if(t>=4)yaw=Math.PI/2
 }else if(t<13){
  x=5.16;z=blend(4.3,.48,(t-10)/3);y+=.55*smooth((t-11.8)/1.2)
 }else if(riding){
  x=bus+blend(3.16,-.72,(t-13)/25);z=.48;y=.75;yaw=Math.PI/2
 }else{
  x=blend(127.28,143,(t-42)/6)
  z=t<42?blend(.48,4.3,(t-38)/3):blend(4.3,15,(t-48)/5)
  yaw=t>=42&&t<48?Math.PI/2:0
  y+=.55*(1-smooth((t-38)/1.2))
 }
 return {x,y,z,yaw,phase,bus,stop,riding,walk:!riding&&t<53&&!(t>=9&&t<10||t>=41&&t<42)}
}
