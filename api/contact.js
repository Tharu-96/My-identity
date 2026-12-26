// Vercel entry point for the contact form. The checks and delivery live in src/worker.js.
import site from '../src/worker.js';
export default {
  fetch(request){
    const headers=new Headers(request.headers),ip=headers.get('x-real-ip');
    // Vercel sets x-real-ip. A visitor could forge the Cloudflare header, so replace it.
    headers.delete('CF-Connecting-IP');
    if(ip)headers.set('CF-Connecting-IP',ip);
    const domain=process.env.VERCEL_PROJECT_PRODUCTION_URL;
    const forwarded=new Request(request.url,{method:request.method,headers,body:request.body,duplex:'half'});
    return site.fetch(forwarded,{
      CONTACT_TO:process.env.CONTACT_TO,
      RESEND_API_KEY:process.env.RESEND_API_KEY,
      SITE_URL:domain?'https://'+domain:new URL(request.url).origin
    });
  }
};
