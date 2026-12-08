import {build} from 'esbuild';
import fs from 'node:fs';
const result=await build({entryPoints:['src/company.js'],bundle:true,minify:true,format:'iife',target:'es2020',outfile:'company.js',metafile:true,legalComments:'eof'});
fs.writeFileSync('build-meta.json',JSON.stringify(result.metafile));
console.log('Built Hwaseong SIA Company');
