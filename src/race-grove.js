import * as T from './game/three.module.js'

// Procedural summer street trees. One instanced woody skeleton and one
// instanced crown per avenue. The height passed to place() is in metres.
const tau = Math.PI * 2
const vec = (x, y, z) => new T.Vector3(x, y, z)
const radial = (angle, radius, y) => vec(Math.cos(angle) * radius, y, Math.sin(angle) * radius)
function generator(seed) {
  return () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296)
}
function sheet(size, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  paint(canvas.getContext('2d'))
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}
function barkMap(random) {
  const map = sheet(256, ctx => {
    ctx.fillStyle = '#574b3b'
    ctx.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 3400; i++) {
      const x = random() * 256, y = random() * 256, length = 4 + random() * 64
      ctx.lineWidth = (i < 500 ? 7 : 2.2) * random() + .3
      ctx.strokeStyle = random() < .4 ? '#231b1670' : '#d5cdb739'
      for (const v of [y, y - 256]) {
        ctx.beginPath()
        ctx.moveTo(x, v)
        ctx.lineTo(x + random() * 4 - 2, v + length * .55)
        ctx.lineTo(x + 1, v + length)
        ctx.stroke()
      }
    }
  })
  map.wrapS = map.wrapT = T.RepeatWrapping
  return map
}

// Four sprays have distinct silhouettes. Large-scale tonal variation
// survives mipmapping when driving quickly past the smaller leaf details.
function leafMap(random) {
  return sheet(1024, ctx => {
    for (let tile = 0; tile < 4; tile++) {
      ctx.save()
      ctx.translate(256 + (tile & 1) * 512, 256 + (tile >> 1) * 512)
      const shade = (v, gold) => 'rgb(' + Math.floor(v * gold) + ',' + Math.floor(v) + ',' + Math.floor(v * .39) + ')'
      for (let i = 0; i < 64; i++) {
        const angle = random() * tau, distance = 173 * Math.sqrt(random())
        const x = Math.cos(angle) * distance, y = Math.sin(angle) * distance
        const a = angle + (random() - .5) * 2, dx = Math.cos(a), dy = Math.sin(a)
        const tone = 93 + random() * 88 + (i / 64 - .4) * 44 - y * .12
        const gold = .62 + random() * .26
        ctx.strokeStyle = '#544024'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(x - dx * 41, y - dy * 41)
        ctx.lineTo(x + dx * 34, y + dy * 34)
        ctx.stroke()
        for (let j = 0; j < 14; j++) {
          const off = j * 5.5 - 40, side = j % 2 ? -1 : 1
          const theta = a + side * (.5 + random() * 1.4), len = 8 + random() * 21
          const lx = Math.cos(theta) * len, ly = Math.sin(theta) * len
          const r = random() * 14 * side
          const px = x + dx * off - dy * r, py = y + dy * off + dx * r
          const light = tone * (.69 + .48 * random()), width = .27 + random() * .25
          ctx.beginPath()
          ctx.moveTo(px, py)
          ctx.quadraticCurveTo(px + lx * .45 - ly * width, py + ly * .45 + lx * width, px + lx, py + ly)
          ctx.quadraticCurveTo(px + lx * .59 + ly * width, py + ly * .59 - lx * width, px, py)
          ctx.fillStyle = shade(light, gold)
          ctx.fill()
          ctx.beginPath()
          ctx.moveTo(px, py)
          ctx.quadraticCurveTo(px + lx * .45 - ly * width, py + ly * .45 + lx * width, px + lx, py + ly)
          ctx.fillStyle = shade(light * 1.18, gold * 1.08)
          ctx.fill()
        }
      }
      ctx.restore()
    }
  })
}

function geometry() {
  const positions = [], normals = [], uv = [], colors = [], indices = []
  function vertex(p, n, u, v, ao) {
    positions.push(p.x, p.y, p.z)
    normals.push(n.x, n.y, n.z)
    uv.push(u, v)
    colors.push(ao, ao, ao)
  }
  function build() {
    const g = new T.BufferGeometry()
    for (const [name, data, size] of [['position', positions, 3], ['normal', normals, 3], ['uv', uv, 2], ['color', colors, 3]])
      g.setAttribute(name, new T.Float32BufferAttribute(data, size))
    g.setIndex(indices)
    return g
  }
  return {vertex, indices, build, get count() { return positions.length / 3 }}
}
function tree(random) {
  const wood = geometry(), canopy = geometry()
  const up = vec(0, 1, 0)
  function bough(rows, sides) {
    const dir = rows.at(-1)[0].clone().sub(rows[0][0]).normalize()
    const x = vec(0, 0, 1).cross(dir).normalize(), y = dir.clone().cross(x)
    let v = random()
    for (const [j, [p, radius]] of rows.entries()) {
      const start = wood.count
      if (j) v += p.distanceTo(rows[j-1][0]) / .19
      for (let i = 0; i <= sides; i++) {
        const a = tau * i / sides
        const n = x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y, Math.sin(a))
        const q = p.clone().addScaledVector(n, radius * (1 + Math.sin(a * 5) * (j ? .06 : .14)))
        wood.vertex(q, n, i / sides, v, j ? 1 : .61)
        if (i && j) {
          const k = start + i
          wood.indices.push(k - sides - 2, k - sides - 1, k, k - sides - 2, k, k - 1)
        }
      }
    }
  }
  function spray(c, angle, tilt, length) {
    const x = radial(angle + Math.PI / 2, length * (.47 + .15 * random()), 0)
    const y = radial(angle, Math.cos(tilt) * length * .5, Math.sin(tilt) * length * .5)
    const normal = x.clone().cross(y).normalize()
    const i = canopy.count, tile = random() * 4 | 0
    const light = .83 + random() * .49
    for (const [u, v] of [[-1,-1], [1,-1], [1,1], [-1,1], [0,0]]) {
      const p = c.clone().addScaledVector(x, u).addScaledVector(y, v)
      p.addScaledVector(normal, u ? .034 * Math.sin(i * 2.474 + 4 * u + 9 * v) : .038)
      const n = p.clone().sub(c).multiplyScalar(5).add(normal).addScaledVector(up, .84).normalize()
      const ao = Math.min(1.5, Math.max(.29, (p.y - .27) * 1.55 + Math.hypot(p.x,p.z) * .85))
      canopy.vertex(p, n, .25 + (tile & 1) * .5 + u * .246, .25 + (tile >> 1) * .5 + v * .246, ao * light)
    }
    canopy.indices.push(i,i+1,i+4, i+1,i+2,i+4, i+2,i+3,i+4, i+3,i,i+4)
  }
  bough([[vec(0,0,0),.026],[vec(0,.019,0),.019],[vec(.003,.16,-.002),.0145],
    [vec(-.005,.28,.002),.0128],[vec(.012,.45,.005),.010],[vec(0,.69,0),.005],[vec(.02,.9,.02),.001]], 12)
  for (let j = 0; j < 9; j++) {
    const angle = j * 2.39996
    const y = .248 + .041 * j
    const base = y < .28 ? vec(-.004, y, .002) :
      vec(.012,y,.005).lerp(y < .45 ? vec(-.005,y,.002) : vec(0,y,0), Math.abs(.45 - y) / (y < .45 ? .17 : .24))
    const elbow = radial(angle, .065, base.y + .097)
    const joint = radial(angle + .13, j < 6 ? .17 : .10, base.y + .182)
    bough([[base,.0097], [elbow,.0076], [joint,.0049]], 6)
    for (let k = -1; k <= 1; k++) {
      const a = angle + k * .5
      const radius = (j < 6 ? .305 : .14) + random() * .065 - .024 * Math.abs(k)
      const height = .51 + j * .044 + (random() - .5) * .08 - .035 * Math.abs(k)
      const end = radial(a, radius, height)
      const fork = joint.clone().lerp(end, .46).add(radial(a + 1.57, .03, .016))
      bough([[joint,.0044],[fork,.0034],[end,.0014]], 4)
      for (let n = 0; n < 5; n++) {
        const r = n * 2.4 + a
        const center = end.clone().add(radial(r, n === 4 ? 0 : .055, random() * .066 - .023))
        spray(center, r, random() * 1.91 - .46, .18 + random() * .115)
      }
    }
  }
  return [wood.build(), canopy.build()]
}

export function grove(scene, capacity) {
  const random = generator(9352027)
  const [wood, foliage] = tree(random)
  const bark = new T.MeshLambertMaterial({ map: barkMap(random), vertexColors: true })
  const leaves = new T.MeshLambertMaterial({
    map: leafMap(random), vertexColors: true, side: T.DoubleSide, alphaTest: .36
  })
  const breeze = {value: 0}
  function sway(shader) {
    shader.uniforms.breeze = breeze
    shader.vertexShader = 'uniform float breeze;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float phase = position.z * 4. + instanceMatrix[0].x;
      transformed.x += position.y * (.005 * sin(phase + breeze * 2.) + .002 * cos(3.6 * phase + breeze * 4.5));
    `)
  }
  // The spray normals describe the crown's volume, not the camera-facing side.
  leaves.onBeforeCompile = shader => {
    sway(shader)
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>',
      '#include <normal_fragment_begin>\n normal *= faceDirection;')
  }
  leaves.map.anisotropy = 1
  const trunks = new T.InstancedMesh(wood, bark, capacity)
  const crowns = new T.InstancedMesh(foliage, leaves, capacity)
  // Mirror leaf movement into the depth pass.
  crowns.customDepthMaterial = new T.MeshDepthMaterial({
    depthPacking: T.RGBADepthPacking, map: leaves.map, alphaTest: .36, side: T.DoubleSide
  })
  crowns.customDepthMaterial.onBeforeCompile = sway
  crowns.onBeforeShadow = crowns.onBeforeRender = () => { breeze.value = performance.now() * .001 }
  for (const mesh of [trunks, crowns]) {
    mesh.frustumCulled = false
    mesh.receiveShadow = mesh.castShadow = true
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.count = 0
    scene.add(mesh)
  }
  const m = new T.Matrix4(), s = new T.Vector3(), shade = new T.Color()
  const bounds = new T.Box3().setFromBufferAttribute(foliage.attributes.position)
  const scale = 1 / bounds.max.y
  return {
    place(index, x, y, z, height, seed = index) {
      if (index >= capacity) return
      const n = Math.sin(seed * 17.43 + 8.6) * 3241.82, r = n - Math.floor(n)
      const spread = height * (1.05 + .17 * r) * scale
      m.makeRotationY(seed * 3.882)
      m.scale(s.set(spread, height * scale, spread)).setPosition(x, y, z)
      trunks.setMatrixAt(index, m)
      crowns.setMatrixAt(index, m)
      shade.setRGB(.56 + r * .81, .78 + r * .38, .8 - r * .21)
      crowns.setColorAt(index, shade)
    },
    finish(count) {
      trunks.count = crowns.count = Math.min(capacity, count)
      trunks.instanceMatrix.needsUpdate = crowns.instanceMatrix.needsUpdate = true
      if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true
    }
  }
}
