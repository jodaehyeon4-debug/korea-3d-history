// 빠른 묶기(글꼴과 재현 자료는 그대로)
import {build} from 'esbuild';import fs from 'fs';await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:'dist/app.js',legalComments:'none'});for(const f of ['index.html','app.css'])fs.copyFileSync('src/'+f,'dist/'+f);for(const f of fs.readdirSync('assets'))if(!f.endsWith('.bin'))fs.copyFileSync('assets/'+f,'dist/assets/'+f);
