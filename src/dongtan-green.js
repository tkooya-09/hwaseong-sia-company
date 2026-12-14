// Four-metre lattice positions use the same integer jitter as the source exporter.
export function indexGreen(patches,block){
 for(const [,kind,rows] of patches){
  const layer=kind==='wood'||kind==='forest'||kind==='orchard'?'canopy':kind==='scrub'?'shrubs':'grass';
  for(const [z,...runs] of rows)for(let i=0;i<runs.length;i+=2){
   for(let x=runs[i];x<runs[i]+runs[i+1];x++){
    const seed=(Math.imul(x,73856093)^Math.imul(z,19349663))>>>0;
    const point=[4*x+seed%3-1,4*z+(seed>>>10)%3-1];
    block(point)[layer].push([point[0],point[1],seed,kind]);
   }
  }
 }
}

export function drawGreen(T,data,texture,instances){
 const canopy=(x,z,seed,kind,o,turn)=>{
  const size=(kind==='orchard'?4.2:6.3)+(seed%41)/12;
  o.position.set(x,texture.groundHeight(x,z)+size/2,z);o.scale.set(size*.77,size,1);o.rotation.y=(seed%157)/25+turn;
 };
 const planes=[];
 for(const turn of [0,Math.PI/2]){
  const mesh=instances(data.canopy,new T.PlaneGeometry(1,1),0xe2e9ca,
   ([x,z,seed,kind],i,o)=>canopy(x,z,seed,kind,o,turn),{map:texture.tree,alphaTest:.5,side:T.DoubleSide});
  if(mesh){planes.push(mesh);mesh.castShadow=false;mesh.layers.set(2);}
 }
 const shrub=instances(data.shrubs,new T.IcosahedronGeometry(1,data.district?1:0),0x64814f,([x,z,seed],i,o)=>{
  const s=data.district?.46+(seed%13)/21:.7+(seed%13)/13;o.position.set(x,texture.groundHeight(x,z)+s*.48,z);o.scale.set(s,s*.7,s*.83);o.rotation.y=seed%31;
 });
 if(shrub)shrub.castShadow=false;
 const grass=new T.BufferGeometry();
 grass.setAttribute('position',new T.Float32BufferAttribute([-.30,0,0,-.12,.47,.04,-.04,0,0,0,0,-.27,.05,.55,.01,0,0,.17,.06,0,0,.24,.37,-.04,.30,0,0],3));
 grass.computeVertexNormals();
 const tufts=instances(data.grass,grass,0x8c9f67,([x,z,seed,kind],i,o)=>{
  const s=(kind==='grass'?.65:1.1)+(seed%7)/14;o.position.set(x,texture.groundHeight(x,z)+.05,z);o.scale.setScalar(s);o.rotation.y=seed%31;
 },{side:T.DoubleSide});
 if(tufts)tufts.castShadow=false;
 return planes;
}
