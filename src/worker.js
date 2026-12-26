// The recipient and API key are runtime secrets. Never send them or provider responses to the browser.
const canonical = 'https://digital-identity-amber-five.vercel.app';
const recent = new Map();
const maxBody = 10000;
const security = {
  'X-Content-Type-Options':'nosniff',
  'X-Frame-Options':'DENY',
  'Referrer-Policy':'strict-origin-when-cross-origin',
  'Strict-Transport-Security':'max-age=31536000',
  'Cross-Origin-Opener-Policy':'same-origin',
  'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
};
// Inline styles are required by the card accents and the task demo. Scripts must be files.
const policy = [
  "default-src 'none'","script-src 'self'","style-src 'self' 'unsafe-inline'","img-src 'self'",
  "font-src 'self'","media-src 'self'","connect-src 'self'","frame-src https://www.youtube-nocookie.com",
  "form-action 'self'","base-uri 'none'","frame-ancestors 'none'"
].join('; ');
const answer = (status,code) => Response.json({status},{status:code,headers:{...security,'Cache-Control':'no-store'}});
// Content-Length can be missing or wrong, so stop reading as soon as the limit is passed.
async function readBody(req){
  if(!req.body)return '';
  const reader=req.body.getReader(),decoder=new TextDecoder();
  let size=0,text='';
  for(;;){
    const {done,value}=await reader.read();
    if(done)return text+decoder.decode();
    size+=value.byteLength;
    if(size>maxBody){await reader.cancel();return null}
    text+=decoder.decode(value,{stream:true});
  }
}
async function contact(req,env) {
  const home = env.SITE_URL || canonical;
  if(req.method !== 'POST') return answer('method',405);
  const origin = req.headers.get('Origin');
  if((origin!==home && origin!==new URL(req.url).origin) ||
       req.headers.get('Sec-Fetch-Site')==='cross-site') return answer('origin',403);
  if(!/^application\/json\b/i.test(req.headers.get('Content-Type')||''))return answer('invalid',415);
  if(Number(req.headers.get('content-length'))>maxBody)return answer('invalid',413);
  let data;
  try {
    const body = await readBody(req);
    if(body===null)return answer('invalid',413);
    data=JSON.parse(body);
  } catch {return answer('invalid',400)}
  if(!data || data.website || !['Collaborate','Say hello'].includes(data.reason))
    return answer('invalid',400);
  const [name,email,message]=[data.sender,data.email,data.message].map(s=>typeof s==='string'?s.trim():'');
  if(!name||name.length>70||!message||message.length>1000||email.length>180||
      /[\x00-\x1f\x7f<>]/.test(name+email)||!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email))return answer('invalid',400);
  if(!env.CONTACT_TO||!env.RESEND_API_KEY)return answer('offline',503);
  // Short per-instance cooldown. Expire entries and bound this in-memory map.
  const key=req.headers.get('CF-Connecting-IP')||email;
  const now=Date.now();
  for(const [k,until] of recent)if(until<=now)recent.delete(k);
  if(recent.has(key)||recent.size>=2000)return answer('slow',429);
  recent.set(key,now+30000);
  const timeout = new AbortController();
  const timer=setTimeout(()=>timeout.abort(),14000);
  try{
    const provider=await fetch('https://api.resend.com/emails',{
      method:'POST',redirect:'error',signal:timeout.signal,
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+env.RESEND_API_KEY,'User-Agent':'bipin-tharu-portfolio'},
      body:JSON.stringify({
        from:'Portfolio contact form <onboarding@resend.dev>',to:[env.CONTACT_TO],reply_to:email,
        subject:'Portfolio · '+data.reason,
        text:'Name: '+name+'\nEmail: '+email+'\nTopic: '+data.reason+'\n\n'+message
      })
    });
    if(provider.status===429)return answer('slow',429);
    const receipt=await provider.json();
    if(provider.ok&&receipt?.id)return answer('accepted',200);
    console.error('Resend refused the message',provider.status,receipt?.name);
    return answer('unavailable',502);
  }catch{return answer('unavailable',502)}
  finally{clearTimeout(timer)}
}

function bytes(content){
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(content);
  const s=atob(content);
  const result=new Uint8Array(s.length);
  for(let i=0;i<s.length;i++)result[i]=s.charCodeAt(i);
  return result;
}
export default {
  async fetch(request,env){
    const path=new URL(request.url).pathname;
    if(path==='/api/contact')return contact(request,env);
    if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{...security,Allow:'GET, HEAD'}});
    if(/^\/media\/(bidesh|mulberry|paisa|bijuli)\.mp4$/.test(path)&&env?.ASSETS){
      const media=await env.ASSETS.fetch(request);
      const headers=new Headers(media.headers);
      for(const [name,value] of Object.entries(security))headers.set(name,value);
      return new Response(media.body,{status:media.status,statusText:media.statusText,headers});
    }
    const item=assets[path==='/'?'/index.html':path];
    if(!item)return new Response('Page not found',{status:404,headers:security});
    const [mime,binary,content]=item;
    return new Response(request.method==='HEAD'?null:binary?bytes(content):content,{
      headers:{
        'Content-Type':mime,
        ...(mime.startsWith('text/html')?{'Content-Security-Policy':policy}:{}),
        ...security,
        'Cache-Control':binary?'private, max-age=1800':'private, no-cache'
      }
    });
  }
};

// Client files are embedded in the single worker module.
const assets={};
