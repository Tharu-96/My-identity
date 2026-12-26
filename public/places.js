(()=>{
 const buttons=all('.landmark'),moon=$('.moon');
 const active=new Map();
 buttons.forEach(b=>b.onclick=()=>{
  const name=b.dataset.place;
  if(paused&&active.has(name))active.delete(name);
  else active.set(name,clock);
  queueFrame()
 });
 function position(){
  const w=innerWidth,h=innerHeight,m=isPhone.matches,k=m?h*.76/941:Math.max(w/1672,h/941);
  const x0=(w-1672*k)*(m?.54:.5),y0=(h-941*k)*(m?1:.5);
  const rect=moon.getBoundingClientRect();
  const spots=[[860,566,166,124],[m?742:957,788,147,97],[0,0,58,58],[m?805:909,446,202,75],[475,801,125,106]];
  buttons.forEach((b,i)=>{
   const [x,y,a,d]=spots[i],mx=i===2?rect.left+rect.width/2:x0+k*x,my=i===2?rect.top+rect.height/2:y0+k*y;
   b.hidden=mx<16||mx>w-16||my>h-12||my<20||(i===2&&(!rect.width||valleyLight.day+valleyLight.dawn>.9));
   const bw=clamp(a*k,44,w*.16),bh=clamp(d*k,44,h*.115);
   Object.assign(b.style,{left:mx+'px',top:my+'px',width:bw+'px',height:bh+'px'});
   b.style.setProperty('--offset',clamp(mx,90,w-90)-mx+'px')
  });
 }
 window.addEventListener('resize',position);document.fonts.ready.then(position);
 new MutationObserver(position).observe(document.documentElement,{attributes:true,attributeFilter:['data-sky','lang']});
 position();
 const sceneList=all('.vista').map(b=>({b,c:b.querySelector('canvas').getContext('2d'),type:b.dataset.scene,at:-20,rings:[],visible:false,step:0,dest:0}));
 let last=-1;
 const plate=new Image();plate.src='valley.webp';plate.onload=()=>{last=-1;queueFrame()};
 const day=new Image();day.src='day.webp';day.onload=plate.onload;
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)sceneList.find(s=>s.b===e.target).visible=e.isIntersecting;
  last=-1;queueFrame()
 });
 for(const s of sceneList){
  observer.observe(s.b);
  s.b.onclick=e=>{
   const r=s.b.getBoundingClientRect(),x=e.detail?clamp((e.clientX-r.left)/r.width,0,1):.65;
   s.at=clock;s.rings.push([x*960,e.detail?clamp((e.clientY-r.top)/r.height,.57,.97)*420:321,clock]);
   s.rings=s.rings.slice(-9);
   s.dest=(x<.5?-.22:.23);
   if(Math.abs(s.dest-s.step)<.04)s.dest=-s.dest;
   if(paused)s.step=s.dest;
   last=-1;queueFrame()
  }
 }
 function line(c,x,y,u,v,color,width){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function walker(c,x,y,k,p,coat){
  c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';
  const stride=sin(p),b=-87-3*Math.abs(stride);
  for(const d of [-1,1]){
   const foot=31*d*stride,lift=13*Math.max(0,d*cos(p)),knee=foot*.49+lift*.8;
   const shade=d<0?'#091123':'#142136';
   line(c,0,b,knee,-45-lift*.3,shade,15);line(c,knee,-45-lift*.3,foot,-5-lift,shade,11);
   line(c,foot-2,-4-lift,foot+11,-4-lift,'#060e1b',8);
   if(d>0)line(c,knee+6,-43-lift*.3,foot+5,-8-lift,'#5b4951',1.5)
  }
  c.translate(0,b);const torso=c.createLinearGradient(-18,0,19,0);
  torso.addColorStop(0,'#071023');torso.addColorStop(.79,coat);torso.addColorStop(1,'#e59860');
  c.fillStyle=torso;c.fill(new Path2D('M-19 5 Q-15 -21 -16 -37 Q-16 -55 -4 -58 L10 -56 Q18 -49 17 -33 L15 -19 L19 4 Q1 9 -19 5'));
  line(c,3,-60,5,-55,'#301f29',12);
  c.fillStyle='#101426';c.fill(new Path2D('M-6 -61 Q-17 -84 5 -84 Q17 -84 16 -72 L20 -67 L17 -66 Q18 -55 10 -58 L4 -60Z'));
  line(c,15,-75,18,-68,'#efab70',1.6);
  const ex=-6-14*stride,wx=ex+10-15*stride;
  line(c,-5,-46,ex,-22,coat,13);line(c,ex,-22,wx,-3-12*Math.abs(stride),coat,10);
  point(c,wx,-12*Math.abs(stride),4.6,'#aa6750');c.restore()
 }
 function journal(s,t){
  const c=s.c;c.drawImage(plate,0,190,1672,731,0,0,960,420);
  if(s.type==='bus'){
   const u=clamp((t-s.at)/5,0,1),travel=paused?(s.at<0?0:.46):t*.018+.36*(1-cos(PI*u));
   // The picture's edges do not match, so every second copy is mirrored to hide the join.
   const scroll=(travel*1672)%3344;
   for(let i=0;i<3;i++){
    const x=i*1672-scroll;if(x<=-1672||x>=960)continue;
    c.save();c.translate(i%2?x+1672:x,0);if(i%2)c.scale(-1,1);
    c.drawImage(plate,0,-233,1672,941);c.restore()
   }
   const glass=c.createLinearGradient(0,0,960,320);
   for(const [a,v] of [[0,'#0b153d66'],[.3,'#ffe4b308'],[.34,'#ffe4b322'],[.4,'#ffe4b307'],[1,'#1016314f']])glass.addColorStop(a,v);
   c.fillStyle=glass;c.fillRect(0,0,960,420);
   for(let i=0;i<6;i++){
    const x=(i*274-((travel*4932)%274))-36;
    line(c,x,352,x,105,'#111933',9);line(c,x,105,x+31,105,'#101629',7);
    glow(c,x+28,114,37,'#ffb554');point(c,x+28,111,7,'#fff1bd')
   }
   for(let i=0;i<13;i++){const x=i*88-(travel*6020)%88;line(c,x,278,x,349,'#071125',6)}
   line(c,0,275,960,275,'#111831',10);
   line(c,0,339,960,339,'#090f21',30);
   line(c,0,326,960,326,'#806056',4);
   line(c,689,0,689,335,'#060c19',18);line(c,701,0,701,335,'#856454',3);
   c.fillStyle='#0d1b33';c.fillRect(0,353,960,80);
   c.fillStyle='#090d1c';c.fill(new Path2D('M694 420L731 219Q742 163 809 168L940 179L960 420Z'));
   c.strokeStyle='#c08b60';c.lineWidth=4;c.stroke(new Path2D('M712 420L746 221Q755 178 809 181L960 198'));
   for(let i=0;i<5;i++)line(c,800+i*37,222,770+i*37,420,'#16223c',18);
  }else if(s.type==='walk'){
   const g=c.createLinearGradient(0,0,0,420);
   g.addColorStop(0,'#27246138');g.addColorStop(.43,'#fe774247');g.addColorStop(.8,'#081329bf');
   c.fillStyle=g;c.fillRect(0,0,960,420);
   line(c,0,252,960,252,'#121934',6);
   for(let i=0;i<15;i++)line(c,25+i*68,253,25+i*68,344,'#0c192a',4);
   c.fillStyle='#0a1324';c.fillRect(0,338,960,85);
   for(const x of [142,854]){
    line(c,x,338,x,69,'#091121',10);line(c,x-21,71,x+21,71,'#111426',8);
    glow(c,x,85,125,'#ffac48d1');point(c,x,83,11,'#fff0bd');line(c,x-6,100,x-6,278,'#f29453',1.6)
   }
   const delta=s.dest-s.step;s.step+=delta*.048;
   const x=472+s.step*960,p=Math.abs(delta)>.006?s.step*960/32:0;
   c.save();c.translate(x,0);if(delta<0)c.scale(-1,1);
   walker(c,-30,338,.98,p,'#3e465e');walker(c,34,343,1.09,p*1.08,'#7a4037');c.restore()
  }else{
   if(!s.reflection){
    const tile=s.reflection=document.createElement('canvas');tile.width=960;tile.height=189;
    const g=tile.getContext('2d');g.translate(0,189);g.scale(1,-1);g.filter='blur(4px)';g.drawImage(plate,0,258,1672,334,0,0,960,189)
   }
   c.drawImage(s.reflection,0,231);
   c.fillStyle='#06172f83';c.fillRect(0,231,960,190);
   for(let i=0;i<94;i++){
    const y=(t*(263+i%5*23)+i*87+i*i*13)%302,x=(i*311+i*i*7.21)%980;line(c,x,y,x-4,y+13,'#adcffc80',1.7)
   }
   for(let i=0;i<8;i++){
    const a=(t*.54+i*.33)%1;
    c.beginPath();c.ellipse(32+i*128,254+i*53%150,65*a,12*a,0,0,TAU);c.strokeStyle='rgba(189,219,255,'+(.7-.7*a)+')';c.stroke()
   }
   for(const [x,y,start] of s.rings)for(let j=0;j<3;j++){
    const a=(paused?.65:(t-start)/2)-j*.13;if(a<0||a>1)continue;
    c.beginPath();c.ellipse(x,y,146*a,40*a,0,0,TAU);c.strokeStyle='rgba(255,211,142,'+(1-a)+')';c.lineWidth=3;c.stroke()
   }
  }
 }
 const lit=[[258,171],[262,172],[254,170],[307,185],[303,184],[194,199],[189,195],[186,192],[391,176],[385,174],[409,179],[417,181],[219,171],[210,171],[151,156],[154,134],[158,135],[163,136],[325,75],[340,75],[348,75],[306,75],[178,81],[159,80],[184,81],[74,96],[72,109],[454,101],[445,101],[436,101],[389,114],[401,115],[375,52],[367,52],[330,53],[307,53]];

 window.valleyEffects=(c,t,city,k,x0,y0,w,h)=>{
  for(const [id,start] of active){
   const age=paused?2.6:t-start;
   if(age>8){active.delete(id);continue}
   const power=clamp(Math.min(age*5,(8-age)*.55),0,1);
   c.save();c.globalAlpha=power;
   if(id==='temple'||id==='houses'){
    const lamps=id==='temple',n=lamps?34:lit.length;
    if(lamps)glow(c,860,577,125,'#ffad326e');
    for(let i=0;i<n&&i<2+n*age/1.8;i++){
     const u=lamps?719+i*8.6:504+lit[i][0]/.851;
     const v=lamps?601+23*sin(i*.095):694+lit[i][1]/.851;
     const [x,y]=city(u,v);
     glow(c,x,y,23+3*sin(t*5+i),'#ff9321ef');
     if(lamps)point(c,x,y,2.7,'#fffaac');
     else {c.fillStyle='#fff5be';c.fillRect(x-3,y-5,6,10)}
    }
   }else if(id==='mountains'){
    const u=clamp(age/3,0,1),x=865,y=442-97*(1-cos(u*PI))*.5;
    c.save();c.beginPath();c.rect(0,0,1672,460);c.clip();
    glow(c,x,y,355,'#ff843dcc');glow(c,x,y,98,'#ffdb7a');point(c,x,y,23,'#fff9bf');c.restore();
    const g=c.createLinearGradient(0,389,0,527);
    g.addColorStop(0,'#ffb95f00');g.addColorStop(.5,'#ffaf5757');g.addColorStop(1,'#ff965000');
    c.fillStyle=g;c.fillRect(0,389,1672,138)
   }else if(id==='moon'){
    for(let j=0;j<9;j++){
     const u=paused?.45+.25*sin(j):(age-j*.53)/1.94;if(u<0||u>1)continue;
     const x=(w*(.95-.115*(j%4)-u*.5)-x0)/k,y=(h*(.08+.042*(j%3)+u*.28)-y0)/k;
     c.globalAlpha=power*sin(u*PI);
     const g=c.createLinearGradient(x,y,x+146,y-54);g.addColorStop(0,'#fff5cd');g.addColorStop(1,'#fff3c500');
     line(c,x,y,x+146,y-54,g,3);glow(c,x,y,25,'#fff3b0');point(c,x,y,3,'#fff')
    }
   }else{
    for(let j=0;j<4;j++)for(let i=0;i<23;i++){
     const f=((age*.25+j*.25+i*.003)%1)*9,b=Math.floor(f),[x,y]=road[b],[x1,y1]=road[b+1];
     const [u,v]=city(x+(x1-x)*(f-b),y+(y1-y)*(f-b));
     c.globalAlpha=power*(1-i/24);point(c,u,v,4,'#fff0a5');
     if(!i){glow(c,u,v,46,'#ff9221');point(c,u,v,5,'#fff')}
    }
   }
   c.restore()
  }
 };
 window.paintPlaces=t=>{
  if(t-last<.033&&last>=0||!plate.naturalWidth)return;last=t;
  for(const s of sceneList)if(s.visible){
   s.c.save();s.c.scale(s.c.canvas.width/960,s.c.canvas.height/420);
   journal(s,t);
   s.c.restore()
  }
 };
})();
