// Extra walking surfaces, in local metres. The mesh and movement share the same bounds.
// [left, right, back, front, surface height, finish]
const routes={
 lake:[[-35,-29,13,19,.5,'deck'],[29,35,13,19,.5,'deck'],[-35,-31,-10,15,.5,'deck'],[31,35,-10,15,.5,'deck']],
 gung:[[-11,11,-6.2,-3,1.2,'deck'],[-11,-8,-5,25,1.2,'deck'],[8,11,-5,25,1.2,'deck'],[-11,11,23,26,1.2,'deck']],
 wetland:[[-11,11,6,9,1,'deck'],[-11,11,24.5,28,1,'deck'],[-11,-8,6,26,1,'deck'],[8,11,6,26,1,'deck']],
 fossil:[[-9,9,-22.8,-19,.75,'deck'],[-9,-6,-21.5,7,.75,'deck'],[6,9,-21.5,7,.75,'deck'],[-8,8,5,8,.75,'deck']],
 garden:[[-16,16,14,17,.08],[-16,-13,-13,16,.08],[13,16,-13,16,.08],[-15,15,-13,-10,.08]],
 royal:[[-12,12,16,19,.14],[-12,-9,-4,17,.14],[9,12,-4,17,.14]],
 temple:[[-13,13,12,15,.08],[-13,-10,-8,14,.08],[10,13,-8,14,.08],[-12,12,-9,-6,.08]],
 jeam:[[-14,14,12,15,.08],[-14,-11,-10,14,.08],[11,14,-10,14,.08]],
 yeoul:[[-11,1,-18.5,-15.5,.08],[-11,2,15.5,18.5,.08],[-11,-8,-17,17,.08]],
 central:[[-2,2,9.5,21,.15],[-12,12,18,21,.15],[-12,-9,7,20,.15],[9,12,7,20,.15]]
};
export function pathAt(id,x,z,margin=.36){
 return routes[id]?.find(([a,b,c,d])=>x>=a+margin&&x<=b-margin&&z>=c+margin&&z<=d-margin);
}
export function buildTrails(id,{box,cyl,ball}){
 const paths=routes[id]||[];
 paths.forEach(([a,b,c,d,y,type],i)=>{
  const deck=type==='deck',h=y+.031+i*.006;
  box(deck?'#956748':'#cdbd9e',(a+b)/2,h-.109,(c+d)/2,b-a,.218,d-c);
  const horizontal=b-a>d-c;
  const len=horizontal?b-a:d-c;
  for(let n=.38;n<len;n+=deck?.38:1.6)
   box(deck?'#533d31':'#ad9f87',horizontal?a+n:(a+b)/2,h+.004,horizontal?(c+d)/2:c+n,horizontal?.018:b-a,.008,horizontal?d-c:.018);
  if(!deck)return;
  for(const side of [-1,1])for(const along of [true,false]){
   const count=Math.ceil((along?b-a:d-c)/1.4),step=(along?b-a:d-c)/count;
   for(let k=0;k<count;k++){
    const x=along?a+(k+.5)*step:side<0?a:b,z=along?side<0?c:d:c+(k+.5)*step;
    const u=x+(along?0:side*.22),v=z+(along?side*.22:0);
    if(pathAt(id,u,v,0)||originalDeck(id,u,v))continue;
    const px=x-(along?step/2:0),pz=z-(along?0:step/2);
    cyl('#39434a',px,h+.5,pz,.078,1.1,.078);
    for(const dy of [.4,1])box(dy===1?'#78553e':'#a6acac',x,h+dy,z,along?step+.02:.07,.074,along?.07:step+.02);
    if(k%3===0)ball('!#ffe5a6',px,h+1.08,pz,.135,.125,.135);
    if(k%2===0)cyl('#474444',px,h/2-.2,pz,.2,h+.4,.2);
   }
  }
 });
}
function originalDeck(id,x,z){
 if(id==='lake')return Math.abs(x)<32&&z>12;
 return Math.abs(x)<1.85&&(id==='gung'?z>-7:id==='wetland'?z<28:z>-23&&z<-6);
}
