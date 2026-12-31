import './build.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const {default:site}=await import('./dist/worker.mjs');
const get=path=>site.fetch(new Request('http://localhost/'+path),{});
for(const name of fs.readdirSync('public')){
 const response=await get(name);
 assert.equal(response.status,200,name);
 assert.deepEqual(Buffer.from(await response.arrayBuffer()),fs.readFileSync('public/'+name),name);
}
const html=await (await get('')).text();
for(const [_,url] of html.matchAll(/(?:src|href)="([^"#?]+)"/g)){
 if(!url.startsWith('http'))assert.equal((await get(url.startsWith('/')?url.slice(1):url)).status,200,url);
}
assert.equal((await get('src/worker.js')).status,404);
assert.equal((await get('Bipin-Tharu-CV.pdf')).headers.get('content-type'),'application/pdf');
assert(html.includes('id="lens"'));
assert(html.includes('id="football-copy"'));
for(const id of ["clV7OGvSolA","1aZPqDfLEvE","ILVfCAJElUA","_xLGATORc24"])assert(html.includes('data-film="'+id+'"'));
for(const post of ["walk","rainfall","football","bus"])assert(html.includes('id="'+post+'-copy"'));
assert.equal(html.match(/data-place=/g).length,5);
assert.equal(html.match(/data-scene=/g).length,3);
assert(html.includes("&amp; video editor"));
console.log('Passed. All public files match the build.');

for(const id of ['bidesh','mulberry','paisa','bijuli']){
 const path='media/'+id+'.mp4';
 assert(html.includes('data-local="'+path+'"'));
 assert.deepEqual(fs.readFileSync(path),fs.readFileSync('dist/client/'+path));
}
assert(!html.includes('id="places"'));
assert.equal(html.match(/data-film=/g).length,8);
assert(html.includes('id="model"')&&html.includes('id="activateModel"'));
assert.equal((await get('showcase.js')).status,200);
assert.equal((await get('showcase.css')).status,200);
for(const name of ['studio3d.js','miniatures.js','miniatures.css']){
 assert(html.includes('"'+name+'"'));
 assert.equal((await get(name)).status,200);
}
assert.equal(html.match(/<article class="workCard/g).length,7);
assert(html.includes('id="projectTip"'));

const page=await get('');
const csp=page.headers.get('content-security-policy');
assert(csp.includes("script-src 'self';")&&csp.includes("frame-ancestors 'none'"));
assert(!/<script(?![^>]*\bsrc=)|\son[a-z]+\s*=\s*"/i.test(html),'The policy blocks inline scripts');
for(const path of ['','app.js','missing'])assert.equal((await get(path)).headers.get('x-frame-options'),'DENY',path);
const media=await site.fetch(new Request('http://localhost/media/bidesh.mp4'),{ASSETS:{fetch:async()=>new Response('ab',{status:206,headers:{'Content-Range':'bytes 0-1/9'}})}});
assert.equal(media.status,206);
assert.equal(media.headers.get('content-range'),'bytes 0-1/9');
assert.equal(media.headers.get('x-content-type-options'),'nosniff');

const letter={sender:'Test',email:'test@example.com',message:'नमस्ते',reason:'Say hello',website:''};
const post=(body,headers={},env={})=>site.fetch(new Request('http://localhost/api/contact',{
 method:'POST',duplex:'half',headers:{Origin:'http://localhost','Content-Type':'application/json',...headers},
 body:typeof body==='object'&&!(body instanceof ReadableStream)?JSON.stringify(body):body
}),env);
const realFetch=globalThis.fetch;
const sent=[];
let reply=()=>Response.json({id:'test'});
globalThis.fetch=async(url,options)=>{sent.push({url,key:options.headers.Authorization,...JSON.parse(options.body)});return reply()};
try{
 const env={CONTACT_TO:'owner@example.com',RESEND_API_KEY:'test-key'};
 assert.equal((await get('api/contact')).status,405);
 for(const missing of [{},{CONTACT_TO:env.CONTACT_TO},{RESEND_API_KEY:env.RESEND_API_KEY}])assert.equal((await post(letter,{},missing)).status,503);
 assert.equal((await post(letter,{Origin:'https://evil.example'},env)).status,403);
 assert.equal((await post(letter,{Origin:''},env)).status,403,'Origin is required');
 assert.equal((await post(letter,{'Sec-Fetch-Site':'cross-site'},env)).status,403);
 assert.equal((await post(letter,{'Content-Type':'text/plain'},env)).status,415);
 assert.equal((await post('{',{},env)).status,400);
 for(const bad of [{website:'spam'},{email:'a@b.co\nBcc: c@d.co'},{sender:'<b>x</b>'},{reason:'Other'},{message:'x'.repeat(1001)}])
  assert.equal((await post({...letter,...bad},{},env)).status,400,JSON.stringify(bad).slice(0,60));
 let pulled=0;
 const endless=new ReadableStream({pull(c){if(++pulled>50)c.close();else c.enqueue(new Uint8Array(4000).fill(32))}});
 assert.equal((await post(endless,{},env)).status,413);
 assert(pulled<10,'Reading stops at the limit');
 assert.equal(sent.length,0);
 const accepted=await post(letter,{'CF-Connecting-IP':'192.0.2.1'},env);
 assert.equal(accepted.status,200);
 assert.deepEqual(await accepted.json(),{status:'accepted'});
 assert.equal(sent[0].url,'https://api.resend.com/emails');
 assert.equal(sent[0].key,'Bearer test-key');
 assert.deepEqual(sent[0].to,[env.CONTACT_TO]);
 assert.equal(sent[0].reply_to,letter.email);
 assert(sent[0].text.includes(letter.message)&&sent[0].text.includes(letter.sender));
 assert.equal((await post(letter,{'CF-Connecting-IP':'192.0.2.1'},env)).status,429);
 assert.equal(sent.length,1);
 const log=console.error;console.error=()=>{};
 try{
  reply=()=>Response.json({name:'validation_error',message:env.CONTACT_TO},{status:403});
  const refused=await post(letter,{'CF-Connecting-IP':'192.0.2.2'},env);
  assert.equal(refused.status,502);
  assert.deepEqual(await refused.json(),{status:'unavailable'});
 }finally{console.error=log}
}finally{globalThis.fetch=realFetch}
console.log('Passed. Security headers and contact endpoint checks.');

// Vercel serves static files itself, so its settings must match the Worker.
const vercel=JSON.parse(fs.readFileSync('vercel.json','utf8'));
for(const rule of vercel.headers)for(const {key,value} of rule.headers)assert.equal(page.headers.get(key),value,key);
assert(vercel.headers.some(rule=>rule.source==='/'&&rule.headers.some(h=>h.key==='Content-Security-Policy')));
process.env.SITE_HOST='portfolio.example';
process.env.VERCEL_PROJECT_PRODUCTION_URL='other.example';
process.env.CONTACT_TO='owner@example.com';
process.env.RESEND_API_KEY='test-key';
await import('./build-site.mjs');
const built=fs.readFileSync('dist/site/index.html','utf8');
assert(built.includes('<link rel="canonical" href="https://portfolio.example/">')&&!built.includes('digital-identity-amber-five.vercel.app'));
for(const id of ['bidesh','mulberry','paisa','bijuli'])assert(fs.existsSync('dist/site/media/'+id+'.mp4'));
const {default:api}=await import('./api/contact.js');
const deliveries=[];
globalThis.fetch=async(url,options)=>{deliveries.push(options);return Response.json({id:'test'})};
try{
 const submit=(ip,forged,origin='https://portfolio.example')=>api.fetch(new Request('https://portfolio.example/api/contact',{
  method:'POST',headers:{Origin:origin,'Content-Type':'application/json','x-real-ip':ip,'CF-Connecting-IP':forged},body:JSON.stringify(letter)}));
 assert.equal((await submit('192.0.2.9','a','https://evil.example')).status,403);
 assert.equal((await submit('192.0.2.9','a')).status,200);
 assert.equal(deliveries[0].headers.Authorization,'Bearer test-key');
 assert.equal((await submit('192.0.2.9','b')).status,429,'A forged address must not skip the cooldown');
 assert.equal((await api.fetch(new Request('https://portfolio.example/api/contact'))).status,405);
}finally{globalThis.fetch=realFetch}
console.log('Passed. Vercel build and contact function checks.');
