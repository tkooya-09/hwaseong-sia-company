import * as T from './game/three.module.js'

const level = -2.4
const tau = Math.PI * 2
const noise = n => {const v = Math.sin(n * 16.23 + .13) * 9381.51;return v - Math.floor(v)}
const vec = (x,y,z) => new T.Vector3(x,y,z)

// Periodic normal field. Sampling it at two different moving scales gives
// the short, wind-driven ripples a distinct motion from the longer swell.
function ripples() {
  const size = 256, count = size * size, pixels = new Uint8ClampedArray(count * 4)
  const waves = new Float32Array(count)
  for (let z = 0; z < size; z++) {
    for (let x = 0; x < size; x++) {
      const u = x * tau / size, v = z * tau / size
      const warp = .14 * Math.cos(3*u + v) + .042 * Math.sin(8*u - 3*v)
      waves[x + z * size] = .47 * Math.sin(6*(v + warp) - 2*u)
        + .24 * Math.cos(12*(u - warp) + v) + .15 * Math.sin(21*(v + warp) + 10*u)
        + .11 * Math.cos(15*u - 27*v) + .05 * Math.sin(51*v + 23*u)
        + .065 * noise(x + z * size)
    }
  }
  for (let i = 0; i < count; i++) {
    const dx = waves[i % size === 255 ? i-255 : i+1] - waves[i]
    const dz = waves[(i + size) % count] - waves[i]
    pixels.set([128 + 395*dx,128 + 414*dz,125 + waves[i]*100,255],i*4)
  }
  const t = new T.DataTexture(new Uint8Array(pixels.buffer),size,size)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.magFilter = T.LinearFilter
  t.minFilter = T.LinearMipmapLinearFilter
  t.generateMipmaps = t.needsUpdate = true
  return t
}

function bay(scene,uniforms) {
  const geo = new T.BufferGeometry(), rows = 400, stride = 2
  const vertices = new T.BufferAttribute(new Float32Array(rows*6),3).setUsage(T.DynamicDrawUsage)
  const uv = [], idx = []
  for (let i=0;i<rows;i++) {
    const k = i*2
    if (i) idx.push(k-2,k-1,k,k,k-1,k+1)
    uv.push(0,0,600,0)
  }
  geo.setIndex(idx)
  geo.setAttribute('position',vertices)
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const material = new T.ShaderMaterial({
    fog:true,side:T.DoubleSide,
    uniforms,
    vertexShader:`
      varying vec3 sea;
      #include <fog_pars_vertex>
      void main(){
        sea=vec3(position.xz,uv.x);
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader:`
      varying vec3 sea;
      uniform sampler2D wave;
      uniform float elapsed,night;
      #include <fog_pars_fragment>
      void main(){
        vec2 p=sea.xy;
        vec3 view=normalize(cameraPosition-vec3(p.x,-2.4,p.y));
        vec3 a=texture2D(wave,p*.056+elapsed*vec2(-.012,.021)).rgb-.5;
        vec3 b=texture2D(wave,p.yx*.167+elapsed*vec2(.033,.02)+a.rg*.03).rgb-.5;
        vec2 slope=a.xy*.46+b.xy*.29;
        vec3 n=normalize(vec3(slope.x,1.,slope.y));
        vec3 reflected=reflect(-view,n);
        float glint=pow(max(0.,dot(reflected,normalize(vec3(.42,.28,-1.)))),92.);
        float foam=1.-smoothstep(0.,.65,sea.z+a.z*.83+b.z*.75);
        float shine=smoothstep(.14,.31,a.y+b.x*.74);
        float fresnel=pow(1.-max(0.,dot(view,n)),4.);
        vec3 water=mix(vec3(.011,.31,.32),vec3(.015,.143,.26),smoothstep(3.,54.,sea.z+a.z*7.));
        vec3 color=mix(water,vec3(.42,.68,.86),.24*fresnel+.32*smoothstep(-.15,.65,reflected.y));
        color*=.85+a.z*.36+b.y*.21;
        color=mix(color,color*vec3(.058,.12,.2),night);
        color+=vec3(.97,.97,.86)*(.93*glint+.67*foam+.42*shine)*mix(1.,.28,night);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`
  })
  const water = new T.Mesh(geo,material)
  water.frustumCulled = false
  scene.add(water)
  let old = Infinity
  return (s,t,point) => {
    material.uniforms.elapsed.value = t
    const at = Math.floor(s / 16) * 16
    if (at===old) return
    old = at
    // stagePath is monotonic in -Z. A horizontal extension keeps the outer
    // water edge stable even where normals to the curved road intersect.
    for (let i=0;i<rows;i++) {
      const p = point(at+(i-69)*stride,8.5)
      vertices.setXYZ(i*2,p.x,level,p.z)
      vertices.setXYZ(i*2+1,p.x+600,level,p.z)
    }
    vertices.needsUpdate = true
  }
}

// Bake static parts into vertex-coloured geometry. Repeated objects of
// the same kind share a single InstancedMesh, including spars and rails.
function model(build) {
  const points = [], colors = [], tint = new T.Color()
  function add(g,x,y,z,color) {
    tint.set(color)
    const pos = g.attributes.position
    for(let i=0;i<(g.index?.count ?? pos.count);i++){
      const n = g.index ? g.index.getX(i) : i
      points.push(pos.getX(n)+x,pos.getY(n)+y,pos.getZ(n)+z)
      colors.push(tint.r,tint.g,tint.b)
    }
    g.dispose()
  }
  const box = (x,y,z,a,b,c,col) => add(new T.BoxGeometry(a,b,c),x,y,z,col)
  const tube = (y,h,top,base,col,segments=16) => add(new T.CylinderGeometry(top,base,h,segments),0,y,0,col)
  const rod = (a,b,r,col) => {
    const d = b.clone().sub(a), p = a.clone().lerp(b,.5)
    const g = new T.CylinderGeometry(r,r,d.length(),5)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,1,0),d.normalize()))
    add(g,p.x,p.y,p.z,col)
  }
  const face = (a,b,c,col) => {
    tint.set(col)
    for(const v of [a,b,c]){
      points.push(v.x,v.y,v.z)
      colors.push(tint.r,tint.g,tint.b)
    }
  }
  build({box,tube,rod,add,face})
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  return g
}

function yacht({box,rod,face}) {
  const white = 0xfffdf0, blue = 0x1b4767
  const rail = (side,i,y) => {
    const f=i/10
    return vec(side*(1.23-.66*y*y)*Math.sin(Math.PI*(.13+.87*f)),.78+.25*f-y,4-8.5*f)
  }
  for(const side of [-1,1]){
    for(let i=0;i<10;i++){
      for(const [start,end,tint] of [[0,.17,white],[.17,.31,blue],[.31,1.17,white]]){
        const a=rail(side,i,start),b=rail(side,i+1,start),c=rail(side,i+1,end),d=rail(side,i,end)
        face(a,b,c,tint);face(c,d,a,tint)
      }
      const a=rail(side,i,0),b=rail(side,i+1,0)
      face(a,b,vec(0,.98,0),white)
    }
    rod(vec(0,9.6,-.6),vec(side,1,.8),.019,0xaaaaaa)
  }
  box(0,1.12,.42,1.76,.63,2.75,white)
  box(0,1.27,.42,1.78,.2,2.78,blue)
  box(0,5.24,-.6,.096,9.4,.096,0xf3efdb)
  for(const side of [-1,1]){
    const peak=vec(0,side>0?9.84:9.1,-.60)
    const foot=f=>vec((.48*Math.sin(f*Math.PI)+.84*f)*side,2.15-.46*f,-.6+3.72*side*f)
    for(let i=0;i<6;i++){
      const a=foot(i/6),b=foot((i+1)/6)
      const u=a.clone().lerp(peak,.115),v=b.clone().lerp(peak,.115)
      face(a,b,u,side===1?0x1385ac:0xf5672e)
      face(b,u,v,side===1?0x1385ac:0xf5672e)
      face(u,v,peak,i%2?white:0xf0efe9)
    }
  }
}

function beacon({tube,rod,add,box}){
  const red=0xcd2b1c
  for(let i=0;i<16;i++){
    const a=tau*i/16
    add(new T.DodecahedronGeometry(1.1+noise(i)*.63),2.33*Math.cos(a),.1,2.33*Math.sin(a),i%2?0x767271:0x5c5854)
    const rail = u => vec(1.57*Math.cos(u),10.69,1.57*Math.sin(u))
    rod(rail(a),rail(a+tau/16),.035,red)
    rod(rail(a),rail(a).setY(9.91),.037,red)
  }
  tube(.65,2.4,2.76,3.1,0xbfbfb7)
  tube(5.8,8.1,.94,1.69,red)
  tube(9.63,.55,1.67,.99,red)
  tube(9.93,.17,1.71,1.71,0x812217)
  tube(10.77,1.52,.94,.94,0x9f1c14)
  tube(12.04,1.1,.79,.79,0xffdf75)
  tube(12.8,.69,.25,1.11,red)
  tube(13.55,.97,.055,.065,0x303835)
  for(const side of [-1,1]){
    box(0,2.82,side*1.58,.82,1.93,.13,0x5a231c)
    for(let i=0;i<3;i++)box(side*(1.37-i*.14),5+i*1.56,0,.09,.67,.4,0x242935)
  }
}

// Soft hill profiles, small coastal shelves and mottled woodland. Generating
// the relief in local coordinates keeps the appearance stable in motion.
function island({face}){
  function vertex(i,j){
    i%=68
    const a=i/68*tau, r=(1-j/13)*(1+.09*noise(i))
    const h=14*(1.03-r*r)*(1+.38*r*Math.sin(a*3)+.17*r*Math.sin(a*5))
    return vec(r*Math.cos(a)*30,j?h+2.8*(noise(i+j*131)-.42)*r:-1.25,r*Math.sin(a)*63)
  }
  for (let i=0;i<68;i++)for(let j=0;j<13;j++){
    const a=vertex(i,j),b=vertex(i+1,j),c=vertex(i+1,j+1),d=vertex(i,j+1)
    const color=j===0?0x98896f:0x4a672f
    face(a,b,c,color)
    if(j<12)face(a,c,d,color)
  }
}
function scrub(g){
  const coords=[],p=g.attributes.position,normal=g.attributes.normal
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),y=p.getY(i)
    coords.push((x+y*.46)/20,z/20)
    const outward=vec(x/29,.85,z/64).normalize()
    normal.setXYZ(i,-outward.x,-outward.y,-outward.z)
  }
  g.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
  const n=128, pixels=new Uint8ClampedArray(n*n*4)
  for(let i=0;i<n*n;i++){
    const x=i%n, y=Math.floor(i/n)
    const m=(freq)=>noise(Math.floor(x*freq/n)+Math.floor(y*freq/n)*n)
    const v=93+75*noise(i)+37*m(64)+34*m(32)+28*m(8)
    pixels.set([v*1.12,v*1.11,v,255],4*i)
  }
  const map=new T.DataTexture(new Uint8Array(pixels.buffer),n,n)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=map.needsUpdate=true
  return new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide})
}

// Project hull and mast reflections onto the water instead of copying the
// scene to a second framebuffer. The regular depth test keeps the seawall
// and the boats in front of their reflections.
function mirror(uniforms) {
  return new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,uniforms,vertexColors:true,
    vertexShader:`
      varying vec3 tint;
      varying vec2 waterUV;
      varying float fade;
      void main(){
        vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
        float h=max(0.,p.y+2.4);
        p.y=-2.4-h;
        vec3 q=mix(p,cameraPosition,h/max(.01,cameraPosition.y-p.y));
        q.y=-2.385;
        tint=color;
        waterUV=q.xz;
        fade=(1.-smoothstep(50.,225.,distance(cameraPosition,q)))*exp(-h*.22);
        gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
      }`,
    fragmentShader:`
      varying vec3 tint;
      varying vec2 waterUV;
      varying float fade;
      uniform sampler2D wave;
      uniform float elapsed,night;
      void main(){
        vec3 n=texture2D(wave,waterUV*.056+elapsed*vec2(-.012,.021)).rgb;
        gl_FragColor=vec4(tint*mix(.55,.05,night),fade*smoothstep(.17,.86,n.x)*.77);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
}

export function ocean(scene,night=false){
  const uniforms={...T.UniformsUtils.clone(T.UniformsLib.fog),
    wave:{value:ripples()},elapsed:{value:0},night:{value:night?1:0}}
  const updateWater=bay(scene,uniforms),obj=new T.Object3D(),reflection=mirror(uniforms)
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  function pool(build,interval,lateral,depth,initialScale){
    const capacity=Math.ceil(440/interval)+1
    const g=model(build)
    const items=new T.InstancedMesh(g,build===island?scrub(g):mat,capacity)
    items.frustumCulled=false
    items.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(items)
    const image = build===island ? null : new T.InstancedMesh(items.geometry,reflection,capacity)
    if(image) {
      image.instanceMatrix=items.instanceMatrix
      image.frustumCulled=false
      scene.add(image)
    }
    return (s,t,point)=>{
      let n=0
      for(let i=Math.floor((s-90)/interval);i*interval<s+330;i++){
        const loc=i*interval+noise(i+41)*interval*.46
        const p=point(loc,8.5)
        const drift=lateral+depth*noise(i+118)-8.5
        const moving=build===yacht
        obj.position.set(p.x+drift,level+(moving?.075*Math.sin(t*1.8+i):0),p.z)
        obj.rotation.set(moving?.033*Math.sin(i+t):0,-p.h+(noise(i+5)-.5)*(moving?4:.84),moving?.064*Math.sin(i+t*1.22):0,'YXZ')
        const size=initialScale*(.78+.45*noise(i+31))
        obj.scale.set(size,size*(build===beacon?1:.73+.55*noise(i+25)),size)
        obj.updateMatrix()
        items.setMatrixAt(n++,obj.matrix)
      }
      if(image)image.count=n
      items.count=n
      items.instanceMatrix.needsUpdate=true
    }
  }
  const boats=pool(yacht,108,30,50,1.23)
  const lights=pool(beacon,364,19,9,1)
  const hills=pool(island,156,136,56,1.16)
  return (s,t,point)=>{
    updateWater(s,t,point)
    boats(s,t,point)
    lights(s,t,point)
    hills(s,t,point)
  }
}
