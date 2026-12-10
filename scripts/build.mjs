import {build} from 'esbuild';
import fs from 'node:fs';
const result=await build({entryPoints:['src/company.js'],bundle:true,minify:true,format:'iife',target:'es2020',outfile:'company.js',metafile:true,legalComments:'eof'});
fs.writeFileSync('build-meta.json',JSON.stringify(result.metafile));
console.log('Built Hwaseong SIA Company');

await build({entryPoints:['src/twin.js'],bundle:true,minify:true,format:'iife',target:'es2020',outfile:'twin.js',legalComments:'eof'});
fs.mkdirSync('vendor',{recursive:true});
for(const [src,dest] of [['maplibre-gl/dist/maplibre-gl.js','maplibre-gl.js'],['maplibre-gl/dist/maplibre-gl.css','maplibre-gl.css'],['maplibre-gl/LICENSE.txt','maplibre-LICENSE.txt'],['leaflet/dist/leaflet.js','leaflet.js'],['leaflet/dist/leaflet.css','leaflet.css'],['leaflet/LICENSE','leaflet-LICENSE']])fs.writeFileSync('vendor/'+dest,fs.readFileSync('node_modules/'+src,'utf8').replace(/\r\n/g,'\n'));

await build({entryPoints:['src/vworld.js'],bundle:true,minify:true,format:'iife',target:'es2020',outfile:'vworld.js',legalComments:'eof'});

await build({stdin:{contents:fs.readFileSync('src/map-koriyo-3d.js','utf8').replaceAll("'./game/","'./src/game/"),sourcefile:'src/map-koriyo-3d.js'},bundle:false,minify:true,format:'esm',target:'es2020',outfile:'map-koriyo-3d.js',legalComments:'eof'});
