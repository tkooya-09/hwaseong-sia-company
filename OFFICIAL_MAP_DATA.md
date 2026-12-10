# Official map connection

## Delivered

- `twin.html` → 공식 자료: links to official Hwaseong aerial imagery and data guidance, plus a local GeoJSON overlay.
- `vworld.html`: VWorld WebGL 3.0 adapter, camera destinations, `facility_build` visibility and virtual interior links.
- Keys are entered by the viewer and retained only in that tab's sessionStorage. No example or production key is included in this repository.
- SDK readiness is reported only after `vw.ws3dInitCallBack`, not script download. This does not verify every terrain/image/building tile.
- The default map continues to use OSM/OpenFreeMap and Mapterhorn; it is not silently relabeled as official city data.

## Activation still required

1. Obtain a VWorld API key for `https://tkooya-09.github.io` and enter it in 연결 설정. Verify the actual city hall model, imagery, supported mobile browser and domain authorization using the issued key. Automated tests use mocks and cannot verify coverage or live authentication.
2. Obtain an authorized official spatial dataset and confirm its release date, source, coordinate reference system and use conditions. No such dataset has been added to the repository yet.
3. For temporary comparison, export SHP from QGIS as WGS84 / EPSG:4326 GeoJSON (longitude, latitude), then select it in 공식 자료. The file stays in browser memory. It disappears on refresh and is not published to other visitors.
4. For a permanent corrected layer, review the dataset before committing it and record provenance and accuracy. Heights must have documented units/reference; uploaded attributes are not automatically used to extrude buildings.

GeoJSON supports Point/MultiPoint/LineString/MultiLineString/Polygon/MultiPolygon, preserves polygon holes, and limits files to 10 MB, 20,000 features and 200,000 positions. Non-WGS84, malformed, reversed or non-Korean coordinates are rejected. Imported labels use text nodes rather than HTML. Uploads are always labeled source-unverified.

## Primary references

- VWorld API listing / key issuance: https://www.data.go.kr/data/3073144/openapi.do
- Official 2026 SDK example: https://github.com/V-world/V-world_API_sample/tree/master/브이월드_교육/2026년_브이월드_교육
- Hwaseong aerial imagery: https://air.hscity.go.kr/hsgisMap/index.do
- Hwaseong data guidance: https://data.hscity.go.kr/external/useInf/useGudView.do
- Hwaseong restricted geodata request notice (2026-05-22): https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1183&q_bbscttSn=20260522171213111

## Verification

`npm run build`, `node tests/twin.mjs`, `node tests/official-data.mjs`, `node tests/vworld.mjs`, `node tests/twin-entry.cjs`.
Live VWorld authentication and actual 3D coverage require the user's domain key and WebGL-capable device.

## Citywide update (2026-12-10)

The OSM boundary added in `data/hwaseong-boundary.geojson` is a community-maintained reference, not official municipal survey data. Its source URL, date and ODbL license are recorded in feature properties. New regional coordinates are approximate navigation centres. Existing address anchors and game interiors are unchanged. Provider links work without API keys; an embedded VWorld 3D scene still requires a domain-authorized key. Session entry does not configure all visitors.
