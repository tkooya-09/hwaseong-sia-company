// At intermediate zoom use the existing streamed plots, without their ground planes.
export function flightBuildings(T,scene,alt){
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial({toneMapped:false}),9000)
 mesh.renderOrder=4;mesh.frustumCulled=false;scene.add(mesh)
 const o=new T.Object3D(),c=new T.Color()
 let last='',time=0
 return (source,x,z,h,enabled)=>{
  mesh.visible=enabled&&h<9200
  if(!mesh.visible){last='';return}
  const now=performance.now(),key=[source.id,Math.round(x/140),Math.round(z/140),Math.ceil(h/500)].join('/')
  if(last===key&&now<time)return
  time=now+1000;last=key
  let n=0
  function visit(node){
   if(!node.visible||n>=9000)return
   const plot=node.userData.surveyPlot
   if(!plot){
    if(node.isGroup||node.isScene)for(const child of node.children)visit(child)
    return
   }
   for(const [ring,height,skip] of plot.buildings){
    if(skip||!ring?.length||!(height>0))continue
    const [a,b]=ring[0]
    if(Math.abs(a-x)>h*1.6||Math.abs(b-z)>h*1.6)continue
    let u=1,v=0,max=0
    for(let i=0;i<ring.length;i++){
     const [p,q]=ring[i],[r,s]=ring[(i+1)%ring.length],d=(r-p)**2+(s-q)**2
     if(d>max){max=d;u=(r-p)/Math.sqrt(d);v=(s-q)/Math.sqrt(d)}
    }
    let l=Infinity,r=-Infinity,t=Infinity,f=-Infinity
    for(const [p,q] of ring){
     const i=p*u+q*v,j=q*u-p*v
     l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);f=Math.max(f,j)
    }
    if(r-l<2||f-t<2||r-l>300||f-t>300)continue
    const X=((l+r)*u-(f+t)*v)/2,Z=((l+r)*v+(f+t)*u)/2
    o.position.set(X,alt(X,Z)+height*.5,Z)
    o.rotation.y=Math.atan2(-v,u);o.scale.set((r-l)*.88,height,(f-t)*.88);o.updateMatrix()
    mesh.setMatrixAt(n,o.matrix);mesh.setColorAt(n,c.setHex(height>20?0xb2c5d0:0xe9dbc7))
    if(++n===9000)break
   }
  }
  visit(source);mesh.count=n
  mesh.instanceMatrix.needsUpdate=true
  if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
 }
}
