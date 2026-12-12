# Third-party notices

Three.js r160 and its bundled GLTFLoader / BufferGeometryUtils are used under the MIT License.

Copyright © 2010–2023 Three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Geographic view

- MapLibre GL JS 5.24.1: BSD-3-Clause; see `vendor/maplibre-LICENSE.txt`.
- Leaflet 1.9.4: BSD-2-Clause; see `vendor/leaflet-LICENSE`.
- Map style and hosting: OpenFreeMap (Liberty), https://openfreemap.org/ ; OpenMapTiles attribution https://openmaptiles.org/ . Style acquired 2026-12-08.
- Geographic data: © OpenStreetMap contributors, ODbL, https://www.openstreetmap.org/copyright . Map tiles and attribution served from provider endpoints; no bulk download.
- Elevation tiles: © Mapterhorn, underlying source credits and licences at https://mapterhorn.com/attribution/ . DEM rendered without vertical exaggeration.
- The sports-car road network in `data/hwaseong-roads.json.gz` is derived from the [Geofabrik South Korea extract dated 2026-12-09](https://download.geofabrik.de/asia/south-korea/south-korea-261209.osm.pbf), clipped to the game's Hwaseong boundary. © OpenStreetMap contributors, available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). The extraction steps are in `scripts/build-roads.py`.
- The standalone Dongtan drive dataset (`data/dongtan-game.gz`) uses the same Geofabrik South Korea extract and ODbL attribution as the road network. The game estimates missing heights and adds fictional infill inside mapped developed land parcels. Rebuild with `scripts/build-dongtan.py`.
- Dongtan drive uses CC0 Poly Haven photography: [Asphalt 04](https://polyhaven.com/a/asphalt_04), [Concrete Wall 006](https://polyhaven.com/a/concrete_wall_006), and [Kloppenheim 06 Pure Sky](https://polyhaven.com/a/kloppenheim_06_puresky). The facade atlas combines the latter two with game-authored window frames and blinds. The sky is a lighting reference photographed outside Korea.

- Walking links in `data/walk-links.json` are derived from the same Geofabrik South Korea OSM extract as the road network. © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The walking link database is distributed under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Generate with `scripts/build-walk-links.py`. Route endpoints are approximate. The game uses a mix of footways and pedestrian-accessible streets and does not verify real-world access.
- `data/walk-city.gz`, `data/walk-local.json`, and `data/walk-streets.json` combine projected and simplified © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via Geofabrik, [Seo et al., Building-level residential material stock and embodied carbon dataset for South Korea](https://doi.org/10.5281/zenodo.19059275) (Gyeonggi_buildingSHP_public_v2.gpkg, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), and the game's retail catalogues. The derived databases are offered under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Buildings are projected and filtered for proximity, addresses matched by position. Heights, facade styling and storefront placement include estimates. Rebuild with `python scripts/build-walk-city.py south-korea.osm.pbf Gyeonggi_buildingSHP_public_v2.gpkg` and `python scripts/walk-cross-streets.py`.
