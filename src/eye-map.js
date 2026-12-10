import {PLACES, distanceMetres, providerLinks, RASTER_TILES} from './twin-data.js';

export function createEyeMap() {
  const panel = document.createElement('aside');
  panel.id = 'eye-map';
  panel.hidden = true;
  panel.setAttribute('aria-label', '코리요 현재 위치 보조 지도');
  panel.innerHTML = '<header><strong>현재 위치</strong><button type="button" aria-label="보조 지도 접기" aria-expanded="true">−</button></header><section><div class="eye-tiles"></div><i aria-label="바라보는 방향">▲</i><b>북 ↑</b><a class="eye-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></section><small></small><a class="eye-roadview" target="_blank" rel="noopener noreferrer">이 위치 실제 거리 보기 ↗</a>';
  document.body.append(panel);
  const tiles = panel.querySelector('.eye-tiles');
  const arrow = panel.querySelector('i');
  const caption = panel.querySelector('small');
  const roadview = panel.querySelector('.eye-roadview');
  const button = panel.querySelector('button');
  button.onclick = () => {
    const folded = panel.classList.toggle('folded');
    button.textContent = folded ? '+' : '−';
    button.setAttribute('aria-expanded', String(!folded));
    button.setAttribute('aria-label', folded ? '보조 지도 펼치기' : '보조 지도 접기');
  };
  const images = new Map();
  let key, lastPoint, lastHeading;
  return {
    hide() { panel.hidden = true; },
    update(state, yaw) {
      panel.hidden = false;
      const heading = state.heading * 180 / Math.PI + yaw;
      if (heading !== lastHeading) arrow.style.transform = 'translate(-50%,-50%) rotate(' + heading + 'deg)';
      lastHeading = heading;
      const [lng, lat] = state.point;
      if (lastPoint && lastPoint[0] === lng && lastPoint[1] === lat) return;
      lastPoint = [lng, lat];
      const zoom = 16, scale = 2 ** zoom;
      const x = (lng + 180) / 360 * scale;
      const y = (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * scale;
      const col = Math.floor(x), row = Math.floor(y);
      if (key !== col + ',' + row) {
        key = col + ',' + row;
        const visible = new Set();
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
          const id = (col + dx) + '/' + (row + dy);
          visible.add(id);
          let img = images.get(id);
          if (!img) {
            img = document.createElement('img');
            img.alt = '';
            img.src = RASTER_TILES.replace('{z}', zoom).replace('{x}', col + dx).replace('{y}', row + dy);
            tiles.append(img);
            images.set(id, img);
          }
          img.style.transform = 'translate(' + dx * 256 + 'px,' + dy * 256 + 'px)';
        }
        for (const [id, img] of images) if (!visible.has(id)) { img.remove(); images.delete(id); }
      }
      tiles.style.transform = 'translate(' + (col - x) * 256 + 'px,' + (row - y) * 256 + 'px)';
      const nearest = PLACES.reduce((best, p) => {
        const d = distanceMetres(state.point, p.center);
        return d < best.d ? {p, d} : best;
      }, {d: Infinity});
      caption.textContent = nearest.p.name + ' 기준 ' + (nearest.d < 1000 ? Math.round(nearest.d) + ' m' : (nearest.d / 1000).toFixed(1) + ' km');
      roadview.href = providerLinks(state.point, nearest.p.name).roadview;
    }
  };
}
