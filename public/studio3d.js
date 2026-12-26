// Shared depth-tested 3D renderer. One context per display, not per card.
function createStudio(canvas,aspect=1.19,product=false){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
 const cpu=gl?null:canvas.getContext('2d'),meshes=new Map(),palette=new Map();
 const id=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
 function mul(a,b){
  const out=[];
  for(let j=0;j<16;j+=4)for(let i=0;i<4;i++)
   out.push(a[i]*b[j]+a[i+4]*b[j+1]+a[i+8]*b[j+2]+a[i+12]*b[j+3]);
  return out
 }
 let base=id,program,loc={};
 function group(x,y,z,rx,ry,rz,fn){
  const old=base,a=cos(rx),b=sin(rx),d=cos(ry),e=sin(ry),f=cos(rz),g=sin(rz);
  base=mul(base,[d*f,a*g+b*e*f,b*g-a*e*f,0,-d*g,a*f-b*e*g,b*f+a*e*g,0,e,-b*d,a*d,0,x,y,z,1]);
  try{fn()}finally{base=old}
 }
 function mesh(name,make){
  if(meshes.has(name))return meshes.get(name);
  const data=[],tri=(a,b,c)=>{
   let n;
   if(a.length===3)n=norm(cross(b.map((v,i)=>v-a[i]),c.map((v,i)=>v-a[i])));
   for(const p of [a,b,c])data.push(...p,...(n||[]))
  };
  make(tri);
  const item={data,count:data.length/6};
  if(gl){
   item.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,item.buffer);
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW)
  }
  meshes.set(name,item);return item
 }
 function setup(){
  if(!gl)return;
  meshes.clear();program=gl.createProgram();
  for(const [type,source] of [[gl.VERTEX_SHADER,`
   attribute vec3 pos,normal;
   uniform mat4 matrix;
   uniform vec3 size;
   varying mediump vec3 N,V;
   void main(){
    vec3 p=(matrix*vec4(pos*size,1.)).xyz;
    V=vec3(0.,0.,7.)-p;
    N=mat3(matrix)*(normal/size);
    gl_Position=vec4(p.x*2.48,p.y*${(aspect*2.48).toFixed(5)},-p.z,7.-p.z);
   }`],[gl.FRAGMENT_SHADER,`
   precision mediump float;
   uniform vec3 pigment;
   uniform float emission;
   varying mediump vec3 N,V;
   void main(){
    vec3 n=normalize(N),v=normalize(V);
    if(dot(n,v)<0.)n=-n;
    vec3 L=normalize(vec3(-.52,.86,.56));
    float key=max(0.,dot(n,L));
    float edge=pow(1.-max(0.,dot(n,v)),3.);
    float shine=pow(max(0.,dot(n,normalize(L+v))),52.);
    vec3 base=pigment*(vec3(.27,.33,.48)+vec3(.85,.78,.65)*key+.17*n.y);
    base+=pigment*.41*max(dot(n,normalize(vec3(.9,.35,-.2))),0.);
    base+=vec3(.48,.78,1.)*pow(max(dot(n,normalize(vec3(.65,.5,-.7))),0.),4.)*.9;
    base+=vec3(1.,.86,.68)*shine*.8+edge*vec3(.29,.48,.66);
    ${product?`float strip=smoothstep(.79,.96,dot(reflect(-v,n),normalize(vec3(.35,.63,.68))));
    base=base*.93+vec3(.08,.085,.09)*strip;
    base+=vec3(.072,.05,.031)*max(0.,-n.y);
    `:''}
    gl_FragColor=vec4(mix(base,pigment,emission),1.);
   }`]]){
   const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(program,sh)
  }
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
  for(const n of ['pos','normal']){loc[n]=gl.getAttribLocation(program,n);gl.enableVertexAttribArray(loc[n])}
  for(const n of ['size','pigment','matrix','emission'])loc[n]=gl.getUniformLocation(program,n)
 }
 setup();canvas.addEventListener('webglcontextlost',e=>e.preventDefault());
 canvas.addEventListener('webglcontextrestored',()=>{setup();queueFrame()});
 function draw(shape,x,y,z,w,h,d,color,emit=0){
  const m=base.slice();
  for(let i=0;i<3;i++)m[12+i]+=x*m[i]+y*m[4+i]+z*m[8+i];
  if(!palette.has(color))palette.set(color,color.match(/../g).map(s=>parseInt(s,16)/255));
  const rgb=palette.get(color);
  if(gl){
   gl.bindBuffer(gl.ARRAY_BUFFER,shape.buffer);
   gl.vertexAttribPointer(loc.pos,3,gl.FLOAT,false,24,0);
   gl.vertexAttribPointer(loc.normal,3,gl.FLOAT,false,24,12);
   gl.uniformMatrix4fv(loc.matrix,false,m);gl.uniform3f(loc.size,w,h,d);
   gl.uniform3fv(loc.pigment,rgb);gl.uniform1f(loc.emission,emit);
   gl.drawArrays(gl.TRIANGLES,0,shape.count);return
  }
  raster(shape.data,m,w,h,d,rgb,emit)
 }
 // Software depth buffer for browsers with WebGL disabled. Shade only visible pixels.
 let image,depth,color,vertex=new Float32Array(18);
 function beginFrame(){
  if(gl){gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);return}
  if(image?.width!==canvas.width||image.height!==canvas.height){
   image=cpu.createImageData(canvas.width,canvas.height);
   depth=new Float32Array(image.width*image.height);
   color=image.data
  }
  depth.fill(0);color.fill(0)
 }
 function raster(a,m,w,h,d,rgb,emit){
  const W=image.width,H=image.height,k=W*1.24,v=vertex;
  for(let i=0;i<a.length;i+=18){
   for(let j=0;j<18;j+=6){
    const u=i+j,X=a[u]*w,Y=a[u+1]*h,Z=a[u+2]*d;
    const z=1/(7-(m[2]*X+m[6]*Y+m[10]*Z+m[14]));
    v[j]=W*.5+(m[0]*X+m[4]*Y+m[8]*Z+m[12])*z*k;
    v[j+1]=H*.5-(m[1]*X+m[5]*Y+m[9]*Z+m[13])*z*k;v[j+2]=z;
    const nx=a[u+3]/w,ny=a[u+4]/h,nz=a[u+5]/d;
    v[j+3]=m[0]*nx+m[4]*ny+m[8]*nz;
    v[j+4]=m[1]*nx+m[5]*ny+m[9]*nz;
    v[j+5]=m[2]*nx+m[6]*ny+m[10]*nz
   }
   const ax=v[0],ay=v[1],bx=v[6]-ax,by=v[7]-ay,cx=v[12]-ax,cy=v[13]-ay;
   const det=bx*cy-by*cx;if(Math.abs(det)<.001)continue;
   const x0=Math.max(0,Math.ceil(Math.min(ax,v[6],v[12]))),x1=Math.min(W-1,Math.max(ax,v[6],v[12]));
   const y0=Math.max(0,Math.ceil(Math.min(ay,v[7],v[13]))),y1=Math.min(H-1,Math.max(ay,v[7],v[13]));
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    const b=((x-ax)*cy-(y-ay)*cx)/det,c=((y-ay)*bx-(x-ax)*by)/det,q=1-b-c;
    if(b<-.00001||c<-.00001||q<-.00001)continue;
    const at=y*W+x,z=q*v[2]+b*v[8]+c*v[14];
    if(depth[at]>z)continue;
    depth[at]=z;
    let u=q*v[3]+b*v[9]+c*v[15],r=q*v[4]+b*v[10]+c*v[16],l=q*v[5]+b*v[11]+c*v[17];
    const iv=(l-u*(x-W/2)/k+r*(y-H/2)/k<0?-1:1)/Math.sqrt(u*u+r*r+l*l);
    u*=iv;r*=iv;l*=iv;
    const key=Math.max(0,-.47*u+.75*r+.47*l),rim=Math.max(0,.73*u+.56*r-.478*l);
    let spec=Math.max(0,-.283*u+.43*r+.856*l);spec*=spec;spec*=spec;spec*=spec;spec*=spec;spec*=spec;
    const extra=spec*.74+(product?.044*Math.max(0,r):0),blue=rim*rim*rim*.68,base=.27+.17*r+key*.82+.38*Math.max(0,.9*u+.36*r-.2*l);
    const p=at*4;
    color[p]=255*((rgb[0]*base+extra+blue*.46)*(1-emit)+rgb[0]*emit);
    color[p+1]=255*((rgb[1]*(base+.055)+extra*.92+blue*.78)*(1-emit)+rgb[1]*emit);
    color[p+2]=255*((rgb[2]*(base+.18-.17*key)+extra*.76+blue)*(1-emit)+rgb[2]*emit);
    color[p+3]=255
   }
  }
 }
 function flush(){if(!gl)cpu.putImageData(image,0,0)}
 function grid(tri,U,V,fn){
  let prev;
  for(let i=0;i<=U;i++){
   const row=[];
   for(let j=0;j<=V;j++){
    row.push(fn(TAU*i/U,j/V));
    if(i&&j){tri(prev[j-1],row[j-1],row[j]);tri(prev[j-1],row[j],prev[j])}
   }prev=row
  }
 }
 const pow=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x)<1e-7?0:Math.abs(x),p);
 function smooth(x,y,z,w,h,d,col,p=1,emit=0){
  const n=Math.max(w,h,d)<.14?8:gl?(p===1?28:36):(p===1?16:20);
  const g=mesh('s'+n+'-'+p,tri=>grid(tri,n,n/2,(a,v)=>{
   const b=(v-.5)*PI;
   const parts=q=>[pow(cos(a),q)*pow(cos(b),q),pow(sin(b),q),pow(sin(a),q)*pow(cos(b),q)];
   return [...parts(p),...parts(2-p)]
  }));
  draw(g,x,y,z,w,h,d,col,emit)
 }
 function box(x,y,z,w,h,d,c,e=0){
  if(!product&&Math.min(w,h,d)>.082)return smooth(x,y,z,w/2,h/2,d/2,c,.21,e);
  const shape=mesh('block',tri=>{
   for(const i of [0,1,2])for(const s of [-1,1]){
    const corner=(u,v)=>{const p=[];p[i]=s;p[(i+1)%3]=u;p[(i+2)%3]=v;return p};
    const a=corner(-1,-1),b=corner(1,-1),k=corner(1,1),l=corner(-1,1);
    tri(a,b,k);tri(a,k,l)
   }
  });
  draw(shape,x,y,z,w/2,h/2,d/2,c,e)
 }
 function ball3(x,y,z,r,c,e=0){smooth(x,y,z,r,r,r,c,1,e)}
 function cyl(x,y,z,r,h,col,q=1,e=0,n=gl?42:28){
  const g=mesh('c'+q+'-'+n,tri=>{
   for(let i=0;i<n;i++){
    const ring=(j,y,k)=>[cos(TAU*j/n)*k,y,sin(TAU*j/n)*k];
    const a=ring(i,-.5,1),b=ring(i+1,-.5,1),c=ring(i+1,.5,q),d=ring(i,.5,q);
    tri(a,d,b);tri(b,d,c);tri([0,.5,0],d,c);tri([0,-.5,0],b,a)
   }
  });draw(g,x,y,z,r,h,r,col,e)
 }
 function hoop(x,y,z,r,tone,thick=.035,emit=0){
  const q=thick/r;
  const g=mesh('h'+q,tri=>grid(tri,gl?48:32,gl?10:5,(a,v)=>{
   const b=v*TAU,k=1+q*cos(b);return [k*cos(a),q*sin(b),k*sin(a),cos(b)*cos(a),sin(b),cos(b)*sin(a)]
  }));draw(g,x,y,z,r,r,r,tone,emit)
 }

 return {group,mesh,draw,beginFrame,flush,smooth,box,ball3,cyl,hoop,gl}
}
