import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const src='public/';
fs.mkdirSync('dist',{recursive:true});
const fpath='dist/worker.mjs',base=fs.readFileSync('src/worker.js','utf8').split('const assets={')[0];
if(!base.includes('export default')||base.length>8500)throw Error('unexpected worker');
let output=base+'const assets={\n\n';
const types={html:'text/html',css:'text/css',js:'text/javascript',txt:'text/plain',png:'image/png',jpg:'image/jpeg',webp:'image/webp',mp3:'audio/mpeg',woff:'font/woff',pdf:'application/pdf'};
for(const f of fs.readdirSync(src).sort((a,b)=>Number(/woff|pdf|webp|png|mp3|jpg/.test(a))-Number(/woff|pdf|webp|png|mp3|jpg/.test(b)))){
 if(!/^[a-z0-9][a-z0-9_.-]*$/i.test(f)||!fs.lstatSync(src+f).isFile())throw Error('Use simple file names in public/: '+f);
 const type=types[f.split('.').pop()];
 if(!type)throw Error(f);
 const bin=!type.startsWith('text');
 const data=fs.readFileSync(src+f,bin?'base64':'utf8');
 const value=(bin||f.endsWith('.txt'))?JSON.stringify(data):'`'+data.replaceAll('\\','\\\\').replaceAll('`','\\`').replaceAll('${','\\${')+'`';
 output+='"/'+f+'":["'+type+(bin?'':'; charset=utf-8')+'",'+bin+','+value+'],\n'
}
fs.writeFileSync(fpath,output+'};\n')

fs.cpSync('media','dist/client/media',{recursive:true});
