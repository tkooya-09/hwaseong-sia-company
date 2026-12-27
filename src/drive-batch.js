// Start independent transfers while the module graph is loading. Consume each
// response once, in the existing map assembly order (building IDs are shared).
const east = [
  'dongtan-game.gz', 'dongtan-nav.json', 'dongtan-buildings.json',
  'dongtan-apartment-names.json', 'dongtan-frontages.json',
  'dongtan-district-design.json.gz', 'dongtan-new-streets.json.gz',
  'dongtan-active-paths.json.gz', 'dongtan-street-finishes.json.gz',
  'dongtan-green.json.gz', 'dongtan-boarding.json', 'station-lanes.json',
  'dongtan-bridges.json', 'dongtan-streams.json', 'station-traffic.json'
]
const west = ['byeongjeom-map.json', 'byeongjeom-city.gz']
const shared = ['retail/frontages.json','sia-detail.json?v=audit287',
  'road-levels.json','hwaseong-boundary.geojson']
const params = new URLSearchParams(location.search)
const files = [...(params.get('district')==='byeongjeom'?west:east), ...shared]
const pending = new Map()
const controller = new AbortController()
let finished = 0
let failed = false
let drawing = false
let started = false

export function stage(label) {
  const msg = document.getElementById('msg')
  if (msg && !msg.classList.contains('drive-recovery')) msg.textContent = label
}

async function download(url, ready) {
  try {
    const signal = AbortSignal.any && AbortSignal.timeout
      ? AbortSignal.any([controller.signal,AbortSignal.timeout(25000)])
      : controller.signal
    const response = await fetch(url, {signal, priority:'low'})
    // Hold the compressed bytes, not all the expanded JSON objects at once.
    if (!response.ok) {
      failed = true
      await response.body?.cancel()
      ready(null)
    } else {
      ready(await response.blob())
    }
  } catch {
    failed = true
    ready(null)
  }
  finished++
  if (!drawing && !controller.signal.aborted) {
    stage(failed?'지도 자료를 확인하고 있어요…':finished===files.length?'지도 자료 준비 완료 · 3D 배경을 준비하고 있어요…':
      '지도 자료 준비 중 · '+finished+' / '+files.length)
  }
}

function warm() {
  started = true
  let cursor = 0
  const jobs = files.map(file=>{
    const url = './data/'+file
    let ready
    pending.set(url, new Promise(resolve=>{ready=resolve}))
    return ()=>download(url, ready)
  })
  async function worker() {
    while (cursor<jobs.length && !controller.signal.aborted) await jobs[cursor++]()
  }
  const count = navigator.connection?.saveData ? 2 : 5
  for (let i=0; i<count; i++) worker()
}

export async function mapFile(url) {
  const task = pending.get(url)
  pending.delete(url)
  const blob = task && await task
  // Keep the original caller's HTTP handling if an early transfer failed.
  return blob ? new Response(blob) : fetch(url)
}

export function stopWarmup() {
  drawing = true
  controller.abort()
  pending.clear()
}
export function buildingStage(label) {
  drawing = true
  stage(label)
}
window.addEventListener('drive-load-failed',stopWarmup,{once:true})
if (location.search && !document.body?.classList.contains('drive-error') &&
    typeof WebGL2RenderingContext !== 'undefined' &&
    !navigator.connection?.saveData) warm()
export function startWarmup() {
  if (!started && !controller.signal.aborted) warm()
}
