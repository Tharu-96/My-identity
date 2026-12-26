// A single fixed landscape. All motion is drawn over it in viewport coordinates.
const TAU=Math.PI*2, {sin,cos,PI}=Math;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const pauseButton=$('#motion');
let paused=reduce.matches,clock=0,frame=0,stamp=0,refresh=true,raf=0;
function queueFrame(){
 refresh=true;
 if(!raf&&!document.hidden)raf=requestAnimationFrame(loop)
}
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
function motionSwitch(value){
 paused=value;
 document.body.classList.toggle('paused',paused);
 const label=paused?'Play motion':'Pause motion';
 pauseButton.title=label;pauseButton.setAttribute('aria-label',label);
 pauseButton.innerHTML='<svg viewBox="0 0 24 24">'+(paused?'<path fill="currentColor" d="M7 4 20 12 7 20Z"/>':'<path d="M8 5v14M16 5v14" stroke-width="2.8"/>')+'</svg>';
 queueFrame();
 if(paused)all('.tilt').forEach(el=>el.onpointerleave?.());
}
motionSwitch(paused);pauseButton.onclick=()=>motionSwitch(!paused);
reduce.addEventListener('change',e=>motionSwitch(e.matches));
const hero=$('.hero'),shade=$('.veil'),portrait=$('.portrait'),intro=$('.intro');
function scrollScene(){
 const s=clamp(scrollY/hero.offsetHeight,0,1);
 shade.style.opacity=clamp(s*1.85,0,1);
 if(!paused){
  portrait.style.translate='0 '+s*55+'px';portrait.style.opacity=1-clamp(s*1.35,0,1);
  intro.style.translate='0 '+s*30+'px';
 }
}
addEventListener('scroll',scrollScene,{passive:true});addEventListener('resize',scrollScene);scrollScene();
if('IntersectionObserver' in window&&!reduce.matches){
 const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('seen');reveal.unobserve(entry.target)}
 }),{rootMargin:'0px 0px 2% 0px'});
 all('main section:not(.hero)>.wrap').forEach(el=>{el.classList.add('appear');reveal.observe(el)});
 document.body.classList.add('smooth')
}
all('.tilt').forEach(el=>{
 const tilt=el.classList.contains('scene')?3:el.classList.contains('photo')?9:10;
 el.addEventListener('pointermove',e=>{
  if(paused||e.pointerType==='touch'||!matchMedia('(any-hover: hover)').matches)return;
  const box=el.getBoundingClientRect(),x=clamp((e.clientX-box.left)/box.width,0,1),y=clamp((e.clientY-box.top)/box.height,0,1);
  el.classList.add('moving');
  el.style.setProperty('--rx',((.5-y)*tilt)+'deg');el.style.setProperty('--ry',((x-.5)*tilt)+'deg');
  el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');
 });
 el.onpointerleave=()=>{el.classList.remove('moving');for(const k of ['--rx','--ry','--mx','--my'])el.style.removeProperty(k)}
});
function surface(canvas){
 const c=canvas.getContext('2d'),out={canvas,c,w:0,h:0};
 function update(){
  let w=canvas.clientWidth,h=canvas.clientHeight,k=Math.min(devicePixelRatio||1,1.6,Math.sqrt(1900000/Math.max(1,w*h)));
  if(!w||!h||out.w===w&&out.h===h&&out.ratio===k)return;
  out.ratio=k;
  canvas.width=Math.round(w*k);canvas.height=Math.round(h*k);
  out.w=w;out.h=h;c.setTransform(k,0,0,k,0,0);queueFrame();
 }
 new ResizeObserver(update).observe(canvas);update();return out;
}
function point(c,x,y,r,color){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
}
const randomPoints=n=>Array.from({length:n},()=>[Math.random(),Math.random(),Math.random()]);
const sky=surface($('#sky')),stars=randomPoints(140),windows=randomPoints(200);
const road=[[616,943],[571,897],[536,861],[510,828],[476,798],[440,775],[410,758],[390,743],[391,734],[401,727]];
const isPhone=matchMedia('(orientation:portrait)');
function glow(c,x,y,r,tint){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,tint);g.addColorStop(1,'transparent');point(c,x,y,r,g)
}
function skyline(t){
 const {c,w,h}=sky;
 c.clearRect(0,0,w,h);
 const mobile=isPhone.matches,scale=mobile?h*.76/941:Math.max(w/1672,h/941);
 const x0=(w-1672*scale)*(mobile?.54:.5),y0=(h-941*scale)*(mobile?1:.5);
 const twilight=1-valleyLight.day;
 if(twilight>.01)for(const [a,b,k] of stars){c.globalAlpha=(.38+.33*sin(k*78+t*(.7+k)))*(1-wet)*twilight;point(c,w*a,h*.37*b,.42+k*.85,'#fff3d1')}
 c.globalAlpha=1;
 const streak=(t+6)%14/1.65;
 if(streak<1&&wet<.2&&twilight>.6){
  const x=w*(.67-streak*.37),y=h*(.06+streak*.21);
  const g=c.createLinearGradient(x,y,x+120,y-41);g.addColorStop(0,'#ffedc4');g.addColorStop(1,'transparent');
  c.beginPath();c.moveTo(x,y);c.lineTo(x+120,y-41);c.strokeStyle=g;c.lineWidth=1.5;c.globalAlpha=sin(streak*PI);c.stroke();c.globalAlpha=1;
 }
 flock(c,w,h,t,mobile);
 const city=(x,y)=>{
  const sy=y0+y*scale,dy=Math.max(0,sy-h*.77);
  if(!dy||!wind.perspective)return [x,y];
  const [a,z,b]=wind.perspective,q=1/(1-dy*z);
  return [((x*scale+x0-w*.5+a*dy)*q+w*.5-x0)/scale,y+dy*(b*q-1)/scale]
 };
 c.save();c.translate(x0,y0);c.scale(scale,scale);
 if(twilight>.01)for(const [a,b,k] of windows){
  const x=a*1672,y=616+b*318;if((x>391&&x<1130&&y<720)||x*scale+x0<0||x*scale+x0>w)continue;
  const power=sin(.65*t+94*k);if(power<.58)continue;
  const [u,v]=city(x,y);c.globalAlpha=power*.84*twilight;point(c,u,v,.65+1.1*b,'#ffc96c');
  if(b>.6)glow(c,u,v,6,'#ff9415ad')
 }
 c.globalAlpha=1;
 for(let i=0;i<23;i++){
  const inbound=i%2===0,p=((t*.094+i*.257)%1),n=(inbound?p:1-p)*(road.length-1);
  const ix=Math.min(road.length-2,Math.floor(n)),[x1,y1]=road[ix],[x2,y2]=road[ix+1];
  const z=1-ix*.067,x=x1+(x2-x1)*(n-ix)+(inbound?-5:8)*z,y=y1+(y2-y1)*(n-ix);
  const [rx,ry]=city(x,y);c.globalAlpha=.22+twilight*.78;glow(c,rx,ry,10*z,inbound?'#ff3b15':'#fff3b7');point(c,rx,ry,2.4*z,inbound?'#ff7041':'#ffffe5')
 }
 window.valleyEffects?.(c,t,city,scale,x0,y0,w,h);
 c.restore();teaStall(c,w,h,t)
}

// Orbit controls share the same selection as the text list.
const sphere=surface($('#sphere')),orb=$('.orb'),satellites=$('#satellites');
const symbols={
 AI:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3M10 10h4v4h-4z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 5a3.5 3.5 0 0 1 0 7m2 2q4 1 4 6"/>',
 climb:'<path d="M2 20 10 5l8 15ZM7 11l3 2 3-2M14 13l3-6 6 13h-5"/>',
 camera:'<rect x="2" y="6" width="20" height="14" rx="3"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',
 game:'<path d="M7 6h10q3 0 4 5l1 7q0 4-5-1l-2-2H9l-3 3q-4 4-4 0l1-7q1-5 4-5zM6 11h4m-2-2v4m8-3h.2m2 2h.2"/>',
 sport:'<circle cx="12" cy="12" r="10"/><path d="M12 7l5 4-2 5H9l-2-5zM12 2v5M7 11l-5-2m15 2 5-2M9 16l-3 4m9-4 3 4"/>',
 chess:'<path d="M5 4h3v3h3V4h2v3h3V4h3v6H5ZM8 10l-1 8h10l-1-8M5 18h14v3H5z"/>',
 film:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'
};
function globe(t){window.drawShowcase?.(t)}
// Football: project a rotating sphere with the twelve black panels of a
// truncated icosahedron, and displace the goal net at the point of impact.
const pitch=surface($('#football')),kick=$('.kick'),kickText=kick.querySelector('span');
const dot=(a,b)=>a.reduce((q,x,i)=>q+x*b[i],0);
const norm=a=>a.map(x=>x/Math.hypot(...a));
const mix3=(a,b,f)=>a.map((x,i)=>x+(b[i]-x)*f);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const verts=[];
for(const a of [-1,1])for(const b of [-1,1]){
 const v=b*(1+Math.sqrt(5))/2;
 verts.push(norm([0,a,v]),norm([a,v,0]),norm([v,0,a]));
}
const seams=[];
const pentagons=verts.map((v,i)=>{
 const ax=norm(cross(v,[0,1,0])),ay=cross(v,ax);
 const az=u=>Math.atan2(dot(u,ay),dot(u,ax));
 const adjacent=verts.filter(u=>dot(v,u)>.4&&dot(v,u)<.5).sort((a,b)=>az(a)-az(b));
 return adjacent.map(u=>{
  const end=norm(mix3(v,u,1/3));
  if(i<verts.indexOf(u))seams.push([end,norm(mix3(v,u,2/3))]);
  return end
 })
});
function ball(c,x,y,r,a){
 const rotate=([u,v,z])=>{
  const m=u*cos(a)+z*sin(a),n=z*cos(a)-u*sin(a),b=a*.64-.26;
  return [m,v*cos(b)+n*sin(b),n*cos(b)-v*sin(b)]
 };
 c.save();c.translate(x,y);c.scale(r,r);
 c.beginPath();c.arc(0,0,1,0,TAU);c.clip();
 c.fillStyle='#fff9e7';c.fillRect(-1,-1,2,2);
 c.strokeStyle='#655f60';c.lineWidth=.011;
 const curve=(v,u)=>{
  for(let j=1;j<=8;j++){
   const p=norm(mix3(v,u,j/8));c.lineTo(p[0],p[1])
  }
 };
 for(const edge of seams){
  const [p,q]=edge.map(rotate);
  if(p[2]<0&&q[2]<0)continue;
  const f=p[2]/(p[2]-q[2]),cut=norm(mix3(p,q,clamp(f,0,1)));
  const start=p[2]<0?cut:p,end=q[2]<0?cut:q;
  c.beginPath();c.moveTo(start[0],start[1]);curve(start,end);c.stroke()
 }
 for(const pent of pentagons){
  const polygon=pent.map(rotate),visible=[];
  polygon.forEach((v,i)=>{
   const u=polygon[(i+1)%5];
   if(v[2]>=0)visible.push(v);
   if((v[2]<0)!==(u[2]<0))visible.push(norm(mix3(v,u,v[2]/(v[2]-u[2]))));
  });
  if(visible.length<3)continue;
  c.beginPath();c.moveTo(...visible[0].slice(0,2));visible.forEach((v,i)=>curve(v,visible[(i+1)%visible.length]));
  c.closePath();c.fillStyle='#0a1730';c.fill();c.lineWidth=.014;c.stroke()
 }
 const shading=c.createRadialGradient(-.32,-.46,.04,-.23,-.27,1.35);
 shading.addColorStop(0,'#ffffff44');shading.addColorStop(.42,'#ffffff00');shading.addColorStop(.8,'#11182a60');shading.addColorStop(.96,'#081836c8');shading.addColorStop(1,'#ffb456');
 c.fillStyle=shading;c.fillRect(-1,-1,2,2);c.restore()
}
let goals=0,celebration=false;
let shotAt=-8,aim=0,aimY=160,staticGoal=false;
const net=$('#net');
let targetX=.5,targetY=.5;
function track(x,y){
 targetX=clamp(x,0,1);targetY=clamp(y,0,1);
 net.style.setProperty('--tx',targetX*100+'%');net.style.setProperty('--ty',targetY*100+'%')
}
function aimAt(e){
 const r=net.getBoundingClientRect();
 track((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
}
net.onpointermove=aimAt;
net.onkeydown=e=>{
 const keys={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]};
 const d=keys[e.key];if(!d)return;
 e.preventDefault();track(targetX+d[0],targetY+d[1]);
};
net.onclick=e=>{
 if(!paused && clock-shotAt<.72)return;
 if(e.detail)aimAt(e);
 goals++;celebration=goals%3===0;
 aim=clamp(targetX*530-265,-238,238);
 aimY=clamp(41+236*targetY,69,249);
 shotAt=clock;staticGoal=paused;queueFrame();
 net.classList.toggle('flying',!paused);
 kickText.textContent=paused?(celebration?'Hat trick!':'Goal!'):''
};
function goal(t){
 const {w,h,c}=pitch;if(!w)return;
 const age=staticGoal&&paused?.71:t-shotAt,travel=clamp(age/.71,0,1),impact=age-.71;
 const ripple=impact<0?0:Math.exp(-impact*5)*sin(impact*20)*25;
 const fromNet=clamp((impact-.16)/1.23,0,1),returning=fromNet*fromNet*(3-2*fromNet);
 const d=travel-returning;
 if(impact>=0){
  net.classList.toggle('flying',age<1.2&&!paused);
  const phrase=age>3?'Pick a spot on the net':celebration?'Hat trick!':goals%3===2?'Two goals!':'Goal!';
  if(kickText.textContent!==langUI.translate(phrase))kickText.textContent=langUI.translate(phrase);
 }
 c.clearRect(0,0,w,h);c.save();c.translate(w*.202,0);c.scale(w*.596/640,h/470);
 const mesh=(u,v)=>{
  const x=75+490*u,y=65+195*v;
  const m=Math.exp(-(((x-320-aim)**2+(y-aimY)**2)/6000))*ripple;
  return [x+(u-.5)*m,y-m]
 };
 c.beginPath();c.roundRect(75,65,490,195,4);c.fillStyle='#06153072';c.fill();
 c.beginPath();c.strokeStyle='#c5defc70';c.lineWidth=1.4;
 for(let x=0;x<=24;x++)for(let y=0;y<=12;y++){
  const [u,v]=mesh(x/24,y/12);
  if(x<24){c.moveTo(u,v);c.lineTo(...mesh((x+1)/24,y/12))}
  if(y<12){c.moveTo(u,v);c.lineTo(...mesh(x/24,(y+1)/12))}
 }
 c.stroke();
 c.lineCap='round';c.lineJoin='round';
 c.beginPath();c.moveTo(22,277);c.lineTo(618,277);c.moveTo(75,260);c.lineTo(55,277);c.lineTo(55,41);c.lineTo(585,41);c.lineTo(585,277);c.lineTo(565,260);c.moveTo(55,41);c.lineTo(75,65);c.moveTo(585,41);c.lineTo(565,65);
 c.lineWidth=3;c.strokeStyle='#f5dbacb0';c.stroke();
 c.beginPath();c.moveTo(55,277);c.lineTo(55,41);c.lineTo(585,41);c.lineTo(585,277);c.shadowBlur=14;c.shadowColor='#ffba55aa';c.strokeStyle='#ffe2aa';c.lineWidth=10;c.stroke();c.shadowBlur=0;
 const u=320+aim*d,v=347+(aimY-347)*d-Math.min(29,(347-aimY)*.25)*sin(PI*d),r=76-50*d;
 const bounce=fromNet>0?Math.abs(sin(fromNet*PI*2))*Math.min(47,Math.max(6,aimY-66))*(1-fromNet):0;
 c.save();c.translate(u,427-158*d);c.scale(1,.16);glow(c,0,0,r*1.5,'#030818ef');c.restore();
 ball(c,u,v-bounce-4*sin(t*1.4)*(1-d),r,.27*t+travel*8-returning*8);
 if(celebration&&impact>0&&impact<1.9&&!paused){
  c.save();c.globalAlpha=clamp((1.9-impact)*2,0,1);
  for(let i=0;i<55;i++){
   const vx=345*sin(123*i),vy=-215-133*cos(34*i);
   const x=320+aim+vx*impact,y=aimY+vy*impact+295*impact*impact;
   c.save();c.translate(x,y);c.rotate(i+impact*6);
   c.fillStyle=['#ffb43e','#64efcc','#ff849d','#ffffcd'][i%4];
   c.fillRect(0,0,5,11*cos(impact*7+i));c.restore()
  }
  c.restore()
 }
 c.restore()
}

// Perspective-projected paper changa. The flexible bamboo cross spar gives the
// paper two slightly curved wings. The tail follows with delayed drag.
const breeze=surface($('#air')),near=$('.rooftops');
const wind={x:0,y:0,dx:0,dy:0,sy:0,x0:.56,y0:.24,tx:0,ty:0,until:-1};
const sparks=[];
addEventListener('pointermove',e=>{
 if(paused||e.pointerType==='touch')return;
 wind.dx=e.clientX/innerWidth-.5;wind.dy=e.clientY/innerHeight-.5
},{passive:true});
document.addEventListener('pointerleave',()=>{wind.dx=wind.dy=0});
document.addEventListener('click',e=>{
 if(paused||!e.detail||e.target.closest('dialog,form,.field,.orb,#motion'))return;
 const a=e.clientX,b=e.clientY;
 if(!e.target.closest('a,button,summary')){
  wind.tx=a/innerWidth;wind.ty=b/innerHeight;wind.until=clock+2.6;
 }
 for(let i=0;i<14;i++){
  const theta=TAU*i/14,speed=28+Math.random()*64;
  sparks.push([a,b,clock,cos(theta)*speed,sin(theta)*speed,Math.random()])
 }
 if(sparks.length>84)sparks.splice(0,sparks.length-84)
});
function drawKite(c,x,y,size,t,turn){
 const roll=.28+.15*sin(t*1.64)+turn*.28,yaw=.46*sin(.98*t)-turn*.45;
 function project(u,v,z){
  const a=u*cos(yaw)+z*sin(yaw),d=z*cos(yaw)-u*sin(yaw)+v*.25;
  const scale=size*5/(5+d);
  return [x+(a*cos(roll)-v*sin(roll))*scale,y+(v*cos(roll)+a*sin(roll))*scale]
 }
 c.save();c.lineJoin='round';c.lineCap='round';
 const top=project(0,-1,0),keel=project(0,0,-.2),end=project(0,1.06,0);
 function path(points,color,width=.7,fill){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 c.beginPath();c.moveTo(...keel);c.quadraticCurveTo(x-size*.1,y+size*3,x+size*4,y+size*6);
 const thread=c.createLinearGradient(x,y,x,y+size*6);thread.addColorStop(0,'#fff2bdb3');thread.addColorStop(1,'#fff2bd00');c.strokeStyle=thread;c.lineWidth=.72;c.stroke();
 for(const dir of [-1,1]){
  const tip=project(dir*.94,0,.16),mid=project(dir*.46,-.17,-.07);
  path([top,tip,mid,keel],'#ffd79399',.6,dir<0?'#ffa12e':'#ffda79');
  path([keel,mid,tip,end],'#ffc57b66',.6,dir<0?'#d23b30':'#f75b39');
  path([tip,mid,keel],'#753726a6',.86);
  path([project(dir*.33,.72,0),end,project(0,.44,-.1)],'#ffcd64',.45,'#ffbc44')
 }
 path([top,keel,end],'#fff0bc',.9);
 let last=end;
 for(let i=1;i<=18;i++){
  const a=i/18,tail=[end[0]+size*a*(-.78+.45*sin(4*t-a*7)),end[1]+size*a*(1.54+.15*cos(3*t-a*7))];
  path([last,tail],'#fff0bd',.65);
  if(i%6===0){
   const [u,v]=tail,d=size*.14;
   path([[u-d,v-d],[u+d,v+.55*d],[u+d,v-d],[u-d,v+d]],'#ffbd49',.4,i===12?'#fff8be':'#ff643c')
  }
  last=tail
 }
 c.restore()
}
// Keep the kite in open sky beside the button, even when the subtitle wraps.
const entryAction=intro.querySelector('.action');
let routeFloor=0,routeLeft=0;
function positionKite(){
 routeFloor=intro.offsetTop+entryAction.offsetTop;
 routeLeft=intro.offsetLeft+entryAction.offsetLeft+entryAction.offsetWidth;
 queueFrame()
}
const routeObserver=new ResizeObserver(positionKite);
routeObserver.observe(intro);routeObserver.observe(hero);
positionKite();
function depth(t,delta){
 const {w,h,c}=breeze;if(!w||!h)return;
 const m=wind,follow=1-Math.exp(-delta*4);
 m.x+=(m.dx-m.x)*follow;m.y+=(m.dy-m.y)*follow;m.sy+=(scrollY/h-m.sy)*follow;
 // Project the city from a fixed horizon. Positions are identical at the seam.
 const skew=clamp(w/h*.038,.015,.068)*-m.x;
 const zoom=(.028+.014*sin(m.sy*1.55))/Math.max(1,h*.23);
 const stretch=1.012+.01*m.y;
 if(!frame||Math.abs(m.x-m.dx)+Math.abs(m.y-m.dy)+Math.abs(m.sy-scrollY/h)>.0003)near.style.transform='matrix3d(1,0,0,0,'+skew+','+stretch+',0,'+(-zoom)+',0,0,1,0,0,0,0,1)';
 m.perspective=[skew,zoom,stretch]

 c.clearRect(0,0,w,h);
 const mobile=isPhone.matches,fly=m.until>t;
 const dx=.029*sin(.64*t)+m.x*.035+.035*sin(m.sy*1.6);
 const dy=.018*sin(.98*t)+m.y*.026+.032*sin(m.sy*2);
 const x0=fly?m.tx:mobile?Math.min(.92,Math.max((routeLeft+40)/w,.8+dx)):.59+dx;
 const y0=fly?m.ty:mobile?Math.max((routeFloor+7)/h,.355+dy):.28+dy;
 if(!frame){m.x0=x0;m.y0=y0}
 const speed=1-Math.exp(-delta*(fly?3.7:1.66));
 m.x0+=(x0-m.x0)*speed;m.y0+=(y0-m.y0)*speed;
 const scale=(mobile?clamp(w*.036,11,31):clamp(w*.018,18,35))*(1+.15*cos(t*.82)+.36*sin(m.sy*1.7)+.28*(fly?1:0));
 c.globalAlpha=(fly?.93:1-.78*clamp(scrollY/h,0,1))*(1-wet);
 drawKite(c,m.x0*w,m.y0*h,scale,t,clamp((x0-m.x0)*8,-1,1));
 c.globalAlpha=1;
 for(let i=sparks.length-1;i>=0;i--){
  const [x,y,b,vx,vy,z]=sparks[i],age=t-b;
  if(age>1){sparks.splice(i,1);continue}
  const d=1-Math.exp(-age*3);
  c.globalAlpha=(1-age)**2;
  const u=x+vx*d,v=y+vy*d+age*age*32;
  glow(c,u,v,7,'#ffb92d92');point(c,u,v,.8+1.4*z,'#ffe3a6')
 }
 c.globalAlpha=1;
}

// The rain button controls only the weather. The pause control freezes the whole scene.
const rainButton=$('#rain');
let raining=false,wet=0;
rainButton.onclick=()=>{
 raining=!raining;
 document.body.classList.toggle('raining',raining);
 rainButton.setAttribute('aria-pressed',String(raining));
 rainButton.title=raining?'Turn rain off':'Turn rain on';
 soundStatus.textContent=!raining?'Rain off':muted?'Rain sound muted':'Starting rain sound';
 syncSound();
 if(paused)wet=Number(raining);
 queueFrame()
};

// No audio downloads until the visitor requests rain. A single decoded buffer
// loops at its sample boundary. Gain ramps avoid clicks on mute or restart.
const soundButton=$('#sound'),soundStatus=$('#soundStatus');
let muted=false,audioCtx,clip,loading,voice,gain,legacy,sequence=0;
function labelSound(){
 const action=muted?'Unmute rain sound':'Mute rain sound';
 soundButton.title=action;soundButton.setAttribute('aria-label',action);
 soundButton.classList.toggle('muted',muted);
}
function stopSound(hard=false){
 if(legacy)legacy.pause();
 if(!voice)return;
 const at=audioCtx.currentTime,release=hard?.028:.32;
 gain.gain.cancelScheduledValues(at);
 gain.gain.setValueAtTime(gain.gain.value,at);
 gain.gain.linearRampToValueAtTime(0,at+release);
 voice.stop(at+release+.01);voice=null
}
async function syncSound(){
 const ticket=++sequence;
 if(!raining||muted||document.hidden){stopSound(muted||document.hidden);return}
 if(voice)return;
 const Context=window.AudioContext||window.webkitAudioContext;
 try{
  if(!Context){
   legacy ||= new Audio('rain.mp3');legacy.loop=true;legacy.volume=.72;
   await legacy.play();if(ticket===sequence)soundStatus.textContent='Rain sound on';return
  }
  audioCtx ||= new Context();
  const active=audioCtx.resume();
  if(!clip&&!loading){
   loading=fetch('rain.mp3').then(r=>{
    if(!r.ok)throw Error('Audio unavailable');
    return r.arrayBuffer()
   }).then(bytes=>audioCtx.decodeAudioData(bytes)).then(data=>clip=data).finally(()=>loading=null)
  }
  await Promise.all([active,loading]);
  if(ticket!==sequence||voice||!clip)return;
  if(audioCtx.state!=='running')throw Error('Audio suspended');
  gain=audioCtx.createGain();voice=audioCtx.createBufferSource();
  voice.buffer=clip;voice.loop=true;voice.connect(gain);gain.connect(audioCtx.destination);
  const at=audioCtx.currentTime;
  gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.86,at+.42);
  const source=voice,volume=gain;
  source.onended=()=>{source.disconnect();volume.disconnect()};
  voice.start(at);
  soundStatus.textContent='Rain sound on';
 }catch{
  if(ticket!==sequence)return;
  muted=true;stopSound(true);labelSound();
  soundStatus.textContent='Rain sound could not start. Select Unmute to retry.'
 }
}
soundButton.onclick=()=>{
 muted=!muted;labelSound();
 soundStatus.textContent=muted?'Rain sound muted':'Rain sound enabled';
 syncSound()
};
document.addEventListener('visibilitychange',syncSound);
window.addEventListener('pagehide',()=>{sequence++;stopSound(true)});
window.addEventListener('pageshow',e=>{if(e.persisted)syncSound()});

const drops=randomPoints(940);
function shower(c,w,h,t){
 if(wet<.005)return;
 const slope=.13+.046*sin(.8*t);
 const drift=.13*t-.0575*cos(.8*t);
 const count=Math.min(drops.length,Math.floor(w*h/1460)+74);
 c.save();
 for(let pass=0;pass<3;pass++){
  c.beginPath();c.strokeStyle='#c8e5ff';c.lineCap='round';c.lineWidth=.68+pass*.32;
  c.globalAlpha=wet*(.18+pass*.074);
  for(let i=pass;i<count;i+=3){
   const [a,b,z]=drops[i],sp=(485+pass*198+z*160),len=7+z*12+pass*5;
   const y=(b*(h+64)+sp*t)%(h+64)-32;
   const x=(a*(w+86)-sp*drift+10*sin(.6*t+z*13))%(w+86);
   const u=((x+w+86)%(w+86))-36;
   c.moveTo(u,y);c.lineTo(u-len*slope,y+len)
  }
  c.stroke()
 }
 c.restore()
}
function flock(c,w,h,t,mobile){
 // Different depths, directions and wing cycles keep the groups from marching together.
 c.save();c.lineCap='round';c.lineJoin='round';
 for(let j=0;j<3;j++){
  const heading=j===1?-1:1, route=(t/[31,24,39][j]+[.58,.2,.86][j])%1;
  const angle=route*TAU+j;
  const baseX=(heading>0?route:1-route)*(w+300)-150;
  const baseY=h*([.399,.308,.18][j]+.043*sin(angle)+.016*cos(angle*2.3));
  for(let i=0;i<[6,4,3][j];i++){
   const depth=[1,.72,.54][j]*(mobile?.78:1);
   const x=baseX-heading*(i*23+7*sin(t*.92+i*1.7))*depth;
   const y=baseY+depth*((i%2?1:-1)*(6+i*4)+6*sin(t*1.5+3*i)+2*sin(t*4+i));
   const beat=sin(t*(5.7+i*.28)+i*3.2+j);
   const flap=(.15+.85*Math.min(1,Math.abs(sin(t*.67+i))))*beat;
   const wing=7*flap-2;
   c.save();c.translate(x,y);c.scale(heading*depth,depth);c.rotate(.16*cos(t*1.5+i));
   c.globalAlpha=(1-.65*wet)*.95;c.fillStyle='#07142c';c.beginPath();
   c.moveTo(-10,wing);c.quadraticCurveTo(-5,wing-1,0,0);c.quadraticCurveTo(5,wing-2,11,wing+1);
   c.quadraticCurveTo(5,wing+.25,1.2,2.6);c.lineTo(-1,2.7);c.quadraticCurveTo(-5,wing+1,-10,wing);c.fill();
   c.strokeStyle='#ffd99588';c.lineWidth=.6;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(5,wing-2,11,wing+1);c.stroke();c.restore()
  }
 }
 c.restore()
}
// Small tea counter in the near foreground, with jointed arms and a hinged pot.
function teaStall(c,w,h,t){
 const mobile=isPhone.matches;
 const size=mobile?Math.min(w*.443,h*.245):Math.min(w*.224,h*.37,402);
 const scale=size/304;
 c.save();
 c.translate(-5-wind.x*5,h+2);c.scale(scale,scale);
 c.lineJoin='round';c.lineCap='round';
 const dark='#091226',skin='#b55f3c';
 function rect(x,y,b,a,color){c.fillStyle=color;c.fillRect(x,y,b,a)}
 function path(pts,color,width=0){
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  else{c.closePath();c.fillStyle=color;c.fill()}
 }
 function oval(x,y,a,b,color){c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fillStyle=color;c.fill()}
 function cup(x,y){
  path([[x-6,y-10],[x+6,y-10],[x+4,y],[x-4,y]],'#eac590');
  rect(x-5,y-8,3,7,'#95645a');oval(x,y-10,6,2,'#fff3cd');oval(x,y-10,5,1.5,'#994516');
  for(let k=0;k<2;k++){
   const a=(t*.64+k*.5)%1;
   c.save();c.globalAlpha=.64*(1-a);
   c.beginPath();c.moveTo(x-1+k*3,y-12-a*13);
   c.bezierCurveTo(x+5,y-16-a*13,x-7,y-18-a*13,x+2*sin(t*3+k),y-23-a*13);
   c.strokeStyle='#ffecd5';c.lineWidth=1.6;c.stroke();c.restore()
  }
 }
 function shade(x,u,...tones){
  const g=c.createLinearGradient(x,0,u,0);tones.forEach((v,i)=>g.addColorStop(i/(tones.length-1),v));return g
 }
 function silhouette(d,tone){c.fillStyle=tone;c.fill(new Path2D(d))}
 function face(x,y,sign,cap){
  c.save();c.translate(x,y);c.scale(sign*.88,.9);
  const bronze=shade(-9,12,'#211526','#552d32','#a05438','#ffba72');
  silhouette('M-8 1 L-7 15 L4 19 L4 8 Z',bronze);
  silhouette('M-10 -1 Q-12 -15 1 -15 Q10 -15 10 -6 L9 -4 L12.8 1 L10 2 L10 4 L9 5 L10 6 L9 7 Q10 11 6 11 L1 10 L-5 6Z',bronze);
  silhouette('M-10 6 Q-16 -4 -11 -12 Q-5 -21 6 -16 Q13 -15 11 -8 Q6 -12 2 -10 L-2 -5 L-3 1 L-6 3 L-7 7Z',shade(-11,10,'#060d1c','#1a1722','#61352e'));
  oval(-4,1,2,3,'#854334');
  path([[4,-4],[7,-5],[9,-4]],'#371f21',1.1);
  path([[6,-2],[8,-2]],'#211521',.9);path([[7,5],[10,4]],'#653227',.7);
  if(cap){
   silhouette('M-12 -8 L-13 -19 L-3 -22 L9 -20 L11 -12 Q-1 -14 -12 -8Z',shade(-13,11,'#15192a','#542936','#b87043'));
   for(let i=0;i<5;i++)path([[-12+i*4,-14],[-10+i*4,-17],[-8+i*4,-14]],'#d69056',.7);
   silhouette('M-3 -1 Q0 8 5 7 L10 6 Q11 15 4 13 Q-4 11 -3 -1M4 4 L9 2 L10 4Z','#261c23');
  }else{
   oval(-10,-8,7,8,shade(-16,-3,'#030b18','#37202b'));
   path([[-7,-15],[2,-17],[9,-14]],'#92513d',.85);
   point(c,-4,4,1,'#ffbf72')
  }
  c.restore()
 }
 const lift=Math.pow(.5-.5*cos(1.08*t),2),pour=Math.pow(.5-.5*cos(1.34*t+.3),1.36);
 // Warm bulbs hang under the corrugated awning.
 rect(-3,-152,27,151,dark);rect(246,-134,6,130,dark);
 path([[-12,-168],[230,-162],[286,-137],[281,-130],[-12,-142]],'#101c36');
 for(let i=0;i<23;i++)path([[i*11-8,-166+i*.24],[i*12+5,-143+i*.55]],'#273148',2.1);
 path([[-8,-142],[280,-131]],'#6d382d',5);
 path([[0,-141],[275,-130]],'#ef9356',1.7);
 path([[12,-139],[102,-124],[166,-123],[251,-132]],'#0b1427',1.4);
 for(const [x,y] of [[33,-135],[68,-129],[115,-123],[158,-122],[202,-127],[235,-130]]){
  rect(x-1,y,2,5,dark);glow(c,x,y+6,18,'#ff9420d9');point(c,x,y+6,2.9,'#ffeb9a')
 }
 glow(c,129,-82,87,'#ff8c214f');
 rect(19,-85,28,39,'#142039');rect(21,-83,24,25,'#6e3c36');
 for(let j=0;j<3;j++)rect(24,-80+j*6,18-j*3,1.6,'#ffbc66');
 // The vendor raises the kettle until its spout is directly over the glass.
 const sy=-89+2*sin(t*2)+pour*3;
 face(83+4*pour,sy-10,1,true);
 c.save();c.translate(0,sy);
 silhouette('M51 65 Q49 34 56 17 Q59 9 73 5 L81 10 L91 5 Q102 9 104 31 L98 67Z',shade(50,104,'#0b1221','#321f2a','#753934','#d07a41'));
 silhouette('M70 7 L76 5 L82 18 L92 16 L90 6 L94 6 L100 57 L75 56Z',shade(72,100,'#0a1121','#273141','#171b2a'));
 path([[76,27],[93,25],[95,38],[79,40]],'#52505a',1);
 c.restore();
 const px=122+6*pour,py=-59-19*pour;
 path([[90,sy+11],[104,sy+26],[px-10,py-4]],'#54273a',11);
 path([[67,sy+15],[81,-53],[px-9,py-1]],shade(66,88,'#1b1929','#543039','#a95a36'),13);
 path([[86,-54],[px-10,py-1]],shade(85,117,'#58302c','#c27346'),7);
 path([[83,-51],[px-9,py+1]],'#fda75b',1.5);
 oval(px-10,py-2,5,3.9,'#ae6340');
 c.save();c.translate(px,py);c.rotate(pour*.76);
 path([[-9,-4],[-15,-9],[-17,-2],[-10,4]],'#252b3a',3);
 path([[5,1],[14,-4],[18,-10],[21,-10],[17,1],[9,6]],'#a79578');
 oval(0,0,12,10,'#535367');oval(4,0,6,9,'#c59e6e');oval(7,-1,2,5,'#ffdc98');
 oval(0,-8,9,2.6,'#ffc873');point(c,0,-12,2.6,dark);c.restore();
 const spoutX=px+20*cos(pour*.76)+10*sin(pour*.76),spoutY=py+20*sin(pour*.76)-10*cos(pour*.76);
 if(pour>.46)path([[spoutX,spoutY],[151,-55]],'#ffbe62',1.7);
 // Customer takes a sip, then brings the cup down to the counter.
 const cy=-92+3*lift+sin(t*1.8);
 face(204-3*lift,cy-10,-1,false);
 c.save();c.translate(0,cy);
 silhouette('M180 60 Q184 47 181 34 Q180 21 197 6 L209 3 Q231 12 231 28 L235 61Z',shade(181,232,'#b37347','#394151','#111b2c','#080f21'));
 silhouette('M197 2 Q205 6 215 2 L222 8 Q208 16 199 15 L189 48 L185 44 L191 16Z',shade(185,219,'#c37442','#643038','#1b1829'));
 path([[195,7],[202,12],[213,10]],'#da8550',1);
 c.restore();
 const handX=175+13*lift,handY=-47-39*lift;
 path([[213,cy+17],[204,-56-4*lift],[handX+6,handY-4]],shade(181,218,'#915c47','#263044','#0f1627'),12);
 path([[209,cy+16],[201,-58-5*lift],[handX+7,handY-7]],'#93624d',1.2);
 cup(handX,handY);oval(handX+5,handY-4,5,3.8,'#b96b48');
 rect(-4,-44,267,45,dark);rect(-3,-46,272,6,'#683332');rect(0,-47,267,2,'#f6a354');
 cup(151,-47);
 for(let i=0;i<13;i++){rect(10+i*19,-38,16,37,'#231b2c');rect(10+i*19,-38,1,37,'#5d3030')}
 for(let i=0;i<3;i++){rect(24+i*13,-61,10,14,'#915233');rect(24+i*13,-62,10,3,'#f1ac58')}
 path([[246,-27],[279,-27],[273,0],[251,0]],'#623337');
 for(let i=-3;i<=3;i++){
  const dx=i*11+3*sin(t*1.5+i);
  path([[263,-26],[263+dx,-52+Math.abs(i)*3]],'#132739',2);
  c.save();c.translate(263+dx*.78,-45+Math.abs(i)*3);c.rotate(i*.4);oval(0,-5,5,13,i%2?'#25433c':'#0d2731');c.restore()
 }
 c.restore()
}

const sectionsInView=new Set(),inView=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)sectionsInView.add(e.target);else sectionsInView.delete(e.target)
 }
 queueFrame()
},{rootMargin:'100px'});
inView.observe(orb);inView.observe(kick);inView.observe(hero);
const photoFloat=$('.photoFloat');inView.observe(photoFloat);
const economy=matchMedia('(pointer: coarse)').matches||navigator.connection?.saveData;
let lastSky=-1000;
function loop(now){
 raf=0;
 if(document.hidden)return;
 if(!paused)raf=requestAnimationFrame(loop);
 const active=(sectionsInView.has(orb)&&window.modelMoving)||clock-shotAt<3.2||sparks.length;
 const interval=active&&!economy?15:31;
 if(!refresh&&(paused||now-stamp<interval))return;
 const delta=Math.min(.07,(now-stamp)/1000);stamp=now;
 if(!paused)clock+=delta;
 wet+=clamp(Number(raining)-wet,-delta*1.7,delta*1.55);
 if(refresh||now-lastSky>30){skyline(clock);lastSky=now}
 depth(clock,delta);shower(breeze.c,breeze.w,breeze.h,clock);frame++;
 if(sectionsInView.has(orb))globe(clock);
 if(sectionsInView.has(kick))goal(clock);
 window.paintPlaces?.(clock);
 if(refresh)photoFloat.classList.toggle('drifting',sectionsInView.has(photoFloat)&&!paused);
 refresh=false;
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){cancelAnimationFrame(raf);raf=0}else queueFrame()
});
queueFrame();
