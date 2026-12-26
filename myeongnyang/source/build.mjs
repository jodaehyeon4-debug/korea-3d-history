import {build} from 'esbuild';import fs from 'fs';import {execFileSync} from 'child_process';
const D='dist';fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D+'/assets',{recursive:true});execFileSync('node',['tools/bake.mjs'],{stdio:'inherit'});
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:D+'/app.js',legalComments:'none'});
for(const f of ['index.html','app.css'])fs.copyFileSync('src/'+f,D+'/'+f);
for(const f of fs.readdirSync('assets')){if(f.endsWith('.bin'))fs.writeFileSync(`${D}/assets/${f}.txt`,fs.readFileSync('assets/'+f).toString('base64'));else fs.copyFileSync('assets/'+f,`${D}/assets/${f}`);}
execFileSync('python3',['tools/fonts.py'],{stdio:'inherit'});
fs.cpSync('licenses',D+'/licenses',{recursive:true});
let n=0;const w=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(f=>f.isDirectory()?w(d+'/'+f.name):n+=fs.statSync(d+'/'+f.name).size);w(D);console.log('MB',(n/1e6).toFixed(2));
