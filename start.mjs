// Local preview. Only the public assets embedded in the worker are served.
import './build.mjs';
import {createReadStream,statSync} from 'node:fs';
import {createServer} from 'node:http';
const {default:site}=await import('./dist/worker.mjs');
const port=Number(process.env.PORT || 4173);
const host='127.0.0.1';
const base='http://'+host+':'+port;
createServer(async(req,res)=>{
 try{
  if(req.headers.host!==host+':'+port && req.headers.host!=='localhost:'+port){res.writeHead(403).end();return}
  const path=new URL(req.url,base).pathname;
  if(['GET','HEAD'].includes(req.method)&&/^\/media\/(bidesh|mulberry|paisa|bijuli)\.mp4$/.test(path)){
   const file='.'+path, {size}=statSync(file),match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'');
   const start=match?(match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))):0;
   const end=match?.[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1;
   if(start>end||start>=size){res.writeHead(416,{'Content-Range':'bytes */'+size}).end();return}
   const headers={'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':end-start+1};
   if(match)headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
   res.writeHead(match?206:200,headers);
   if(req.method==='HEAD'){res.end();return}
   const stream=createReadStream(file,{start,end});res.on('close',()=>stream.destroy());stream.pipe(res);return
  }
  const chunks=[];
  let length=0;
  for await(const chunk of req){
   length+=chunk.length;
   if(length>10000){res.writeHead(413).end();return}
   chunks.push(chunk);
  }
  const config={method:req.method,headers:req.headers};
  if(length && !['GET','HEAD'].includes(req.method))config.body=Buffer.concat(chunks);
  const request=new Request('http://'+req.headers.host+req.url,config);
  // Keep the local contact form offline, even if the computer has an email variable.
  const response=await site.fetch(request,{});
  res.writeHead(response.status,Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
 }catch{res.writeHead(400).end('Unable to serve this request.')}
}).listen(port,host,()=>console.log('Bipin Tharu portfolio · '+base+' · Ctrl+C to stop'));
