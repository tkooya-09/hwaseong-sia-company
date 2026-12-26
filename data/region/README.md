# 효행구·만세구 및 연결 구간

The expanded game area covers the western and southern road network with overlap at the existing city scenes. It does not define legal district boundaries.

* © OpenStreetMap contributors via [Geofabrik South Korea](https://download.geofabrik.de/asia/south-korea.html), [ODbL 1.0](https://www.openstreetmap.org/copyright). Road attributes, crossings, land cover, shop names and building outlines were selected, projected and simplified. The derived database is available here under ODbL 1.0.
* Seo et al., [Building-level residential material stock and embodied carbon dataset for South Korea](https://doi.org/10.5281/zenodo.19059275), Gyeonggi_buildingSHP_public_v2.gpkg, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Residential outlines were projected, filtered for overlaps and road clearance, simplified and quantized.

Gzipped JSON blocks store starting x and z in quarter metres from 127.097 E, 37.2 N (positive south), type, floors, facade edge, shop records and successive coordinate deltas. Streets contain runs by way index in hwaseong-roads and crossing node indices. Land polygons use metres. Widths, heights, architecture, shop placement and 122 missing structures near mapped businesses include estimates. The data is for game scenery only.

### Drive course index

`food94.json` is a compact derivative of the 16 existing map blocks, under the attribution and ODbL terms above. Rebuild from the repository root with `node scripts/food94.mjs`. The entries contain a mapped storefront name, an approximate building anchor and a category. They do not verify current business status, ratings, entrances or road access.
