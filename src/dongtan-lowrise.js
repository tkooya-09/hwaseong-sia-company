// A repeating roof sheet in local metres, shared by every streamed city block.
export function makeRoofSheet(T){
 const c=document.createElement('canvas');c.width=256;c.height=256;
 const g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,256,256);
 for(let x=0;x<256;x+=16){
  g.fillStyle='#bbbfbd';g.fillRect(x,0,2,256);
  g.fillStyle='#e7e9e6';g.fillRect(x+2,0,2,256);
 }
 for(let y=8;y<256;y+=64)for(let x=4;x<256;x+=16){
  g.fillStyle='#667984';g.fillRect(x,y,2,2)
  g.fillStyle='#ffffff';g.fillRect(x,y,1,1)
 }
 for(let y=0;y<256;y+=128){
  g.fillStyle='rgba(55,65,70,.32)';g.fillRect(0,y,256,2)
  g.fillStyle='#ffffff';g.fillRect(0,y+2,256,1)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex;
}

export function lowRoof(T,roof,ends,ring,holes,h,factory,quad,surface,roofColor){
 const len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
 let j=0;for(let k=1;k<ring.length;k++)if(len(ring[k],ring[(k+1)%ring.length])>len(ring[j],ring[(j+1)%ring.length]))j=k;
 const a=ring[j],b=ring[(j+1)%ring.length],l=len(a,b)||1;
 const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l;
 const uv=(x,z)=>[((x-a[0])*u+(z-a[1])*v)/8,((z-a[1])*u-(x-a[0])*v)/8];
 const seed=Math.abs(Math.round(a[0]*7+a[1]*11));
 const palette=factory?['#869da8','#95a8ab','#a6aea6']:['#a57059','#757f87','#927967','#767e73'];
 const color=new T.Color(roofColor??palette[seed%palette.length]);
 // Pitched geometry fits only near-rectangular outlines without courtyards.
 const c=ring[(j+2)%ring.length],d=ring[(j+3)%ring.length];
 if(ring.length!==4||holes.length||Math.abs((d[0]-a[0])*u+(d[1]-a[1])*v)>.23*len(a,d)||Math.abs((c[0]-b[0])*u+(c[1]-b[1])*v)>.23*len(b,c)){
  surface(roof,ring,h,color,uv,holes);return;
 }
 const rise=Math.min(factory?2.8:2.4,Math.min(len(a,d),len(b,c))*(factory?.10:.26));
 const pt=([x,z])=>[x,h,z];
 const ridge=(p,q)=>[(p[0]+q[0])/2,h+rise,(p[1]+q[1])/2];
 const left=ridge(a,d),right=ridge(b,c);
 const face=(batch,col,points)=>quad(batch,col,...points,points.map(([x,,z])=>uv(x,z)));
 face(roof,color,[pt(a),pt(b),right,left]);face(roof,color,[left,right,pt(c),pt(d)]);
 const wall=new T.Color(factory?'#aeb8b5':'#d7c8b5');
 face(ends,wall,[pt(d),pt(a),left,left]);face(ends,wall,[pt(b),pt(c),right,right]);
 // Folded ridge cap and rain gutters follow the actual two roof slopes.
 const trim=new T.Color(factory?'#627786':'#4e5456')
 const raised=(p,y)=>[p[0],p[1]+y,p[2]]
 for(const [p,q] of [[a,b],[d,c]]){
  const edge=(r,k)=>r.map((n,i)=>i===1?n+.04:n+(pt(k)[i]-n)*Math.min(.12,.19/Math.max(.1,len(a,d)*.5)))
  face(ends,trim,[edge(left,p),edge(right,q),raised(right,.08),raised(left,.08)])
  face(ends,trim,[raised(pt(p),-.17),raised(pt(q),-.17),raised(pt(q),.045),raised(pt(p),.045)])
 }
 if(factory&&l>20){
  const mix=(p,q,t)=>p.map((n,i)=>n+(q[i]-n)*t);
  const roofPt=(t,k)=>{const p=mix(mix(pt(a),pt(b),t),mix(left,right,t),k);p[1]+=.035;return p;};
  for(let t=.15;t<.88;t+=.23)face(ends,new T.Color('#cbdcd9'),[roofPt(t,.38),roofPt(t+.065,.38),roofPt(t+.065,.74),roofPt(t,.74)]);
 }
 return true
}
