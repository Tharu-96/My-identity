// Static build for Vercel. Pages and media go to dist/site; api/ handles the contact form.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const out='dist/site';
fs.rmSync(out,{recursive:true,force:true});
fs.cpSync('public',out,{recursive:true});
fs.cpSync('media',out+'/media',{recursive:true});
const domain=process.env.SITE_HOST||process.env.VERCEL_PROJECT_PRODUCTION_URL;
if(domain){
 const page=out+'/index.html',html=fs.readFileSync(page,'utf8');
 const current=/<link rel="canonical" href="(https:\/\/[^"/]+)/.exec(html)?.[1];
 if(!current)throw Error('Canonical link not found');
 fs.writeFileSync(page,html.replaceAll(current,'https://'+domain));
}else console.warn('No production domain set. Page links keep the address in public/index.html.');
