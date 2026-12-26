// Project objects share a single offscreen renderer. Resting cards retain their last frame.
(()=>{
 const board=document.createElement('canvas'),ratio=1.46;
 const {group:G,mesh,draw,beginFrame,flush,smooth:S,box:B,ball3,cyl:C,hoop,gl}=createStudio(board,ratio,true);
 const black='10171e',graphite='273445',glass='233d53',alloy='9cabb5',light='d6e1e3',paper='f4e9cf',brass='ce9348',leather='80452a',wine='742533',mint='39ad98',sand='d1b47d';
 const both=[-1,1],half=PI/2;
 function face(x,y,z,r,h,c,q=1,e=0,n=28){G(x,y,z,half,0,0,()=>C(0,0,0,r,h,c,q,e,n))}
 function line(x,y,z,w,h,c){B(x,y,z,w,h,.013,c)}
 function bus(a){
  const enamel='e3e4df',green='167f73';
  B(0,-.59,0,3.94,.25,1.21,graphite);
  B(0,-.284,0,4.14,.64,1.32,green);
  B(0,.328,0,4.13,.85,1.31,black);
  B(0,.824,0,4.15,.16,1.342,enamel);
  B(-.3,.941,0,1.53,.12,.94,alloy);
  for(let j=0;j<9;j++)B(-.91+j*.135,1.008,0,.039,.012,.66,graphite);
  for(const d of both){
   const z=d*.673;
   B(0,-.17,z,4.142,.14,.024,enamel);
   B(0,-.29,z,4.142,.032,.024,brass);
   for(let i=0;i<7;i++){
    const x=-1.77+i*.441;
    B(x,.375,z,.392,.646,.024,glass);
    B(x,.48,z+d*.015,.391,.019,.014,alloy);
    B(x,.69,z+d*.018,.403,.025,.015,green);
    B(x,.071,z+d*.015,.38,.039,.014,'34566b')
   }
   B(1.63,.068,z,.77,1.33,.035,black);
   for(let j=0;j<3;j++)B(1.63,-.542+j*.1,z+d*.029,.62,.036,.03,alloy);
   for(const s of both){
    const x=1.63+s*(.183+.286*a);
    B(x,.07,z+d*(.063+.052*a),.345,1.285,.05,graphite);
    B(x,.134,z+d*(.097+.052*a),.268,1.04,.022,glass);
    B(x-s*.132,.011,z+d*(.11+.052*a),.019,.63,.023,brass)
   }
   for(const x of [-1.296,1.011]){
    G(x,-.561,z,0,d===1?0:PI,0,()=>{
     face(0,0,0,.371,.176,black);face(0,0,.092,.232,.044,alloy);face(0,0,.117,.169,.022,graphite);face(0,0,.143,.09,.038,light);
     for(let j=0;j<8;j++)face(.13*cos(j*PI/4),.13*sin(j*PI/4),.134,.018,.014,light,1,0,6)
    })
   }
   B(1.996,.63,d*.747,.069,.056,.296,black);B(1.997,.496,d*.878,.108,.239,.072,graphite);
   B(2.096,-.383,d*.429,.045,.105,.288,a>.4?'fff4ab':light,.8);
   B(2.112,-.38,d*.583,.046,.098,.053,'ff9533',.75)
  }
  B(2.083,.271,0,.028,.63,1.207,glass);B(2.099,.61,0,.03,.17,1.221,black);
  for(let i=0;i<11;i++)B(2.122,.613,(i-5)*.067,.016,.046+.018*(i%3),.043,'ffac43',.88);
  for(let j=0;j<4;j++)B(2.095,-.17-j*.064,0,.027,.038,.644,black);
  B(2.095,-.527,0,.088,.104,1.31,alloy);B(2.149,-.522,0,.011,.096,.31,wine)
 }
 function resume(a){
  G(-.68,.04+.38*a,-.14,0,-.12,.128,()=>{
   B(0,0,0,1.43,1.99,.079,'b8bbb6');B(.044,.05,.051,1.42,1.992,.03,paper);
   line(-.391,.688,.08,.297,.324,'2c4d68');face(-.39,.729,.095,.066,.015,light);
   line(-.39,.59,.098,.17,.074,light);
   for(let j=0;j<3;j++)line(.187,.772-j*.088,.081,.77-j*.132,j===0?.067:.026,graphite);
   for(let j=0;j<8;j++)line(.024,.361-j*.122,.079,j%3===0?.99:1.144,j%3===0?.053:.018,j%3===0?leather:alloy)
  });
  G(.411,-.21-.164*a,.28,0,-.25,-.039,()=>{
   B(0,0,0,2.421,1.59,.494,'582e20');B(0,0,.252,2.353,1.52,.028,leather);
   B(0,.394,.31,2.409,.694,.094,'995432');
   B(0,.06,.361,2.297,.025,.025,'45281b');
   for(const d of both){
    B(d*.864,0,.365,.149,1.516,.059,'532c1f');B(d*.864,.051,.407,.205,.215,.042,brass);
    B(d*.864,.045,.437,.122,.129,.021,'4d3022');B(d*.864,.002,.462,.039,.156,.027,brass);
    B(d*.361,.889,0,.093,.285,.135,brass);B(d*1.108,-.67,.333,.161,.161,.037,brass);
    for(let j=0;j<15;j++)line(d*1.129,-.56+.086*j,.377,.012,.04,sand)
   }
   B(0,1.033,0,.831,.124,.147,'512c22');
   B(0,.367,.376,.38,.137,.033,brass);
   for(let j=0;j<26;j++)line(-1.046+j*.083,.135,.366,.043,.011,sand)
  })
 }
 function library(a){
  B(0,-1,0,3.904,.127,1.427,'9b6844');
  B(0,-1.055,.716,3.883,.046,.021,brass);
  const cloth=['153543','973b34','2c7270','aa743f','264a72','632438','254437'];
  cloth.forEach((color,j)=>{
   const h=[1.72,1.928,1.782,2.05,1.94,1.66,1.98][j],x=-1.488+j*.474;
   G(x,-.934+h/2+(j===3?.124*a:0),j===3?1.086*a:0,j===3?-.146*a:0,0,j===6?-.135:0,()=>{
    B(0,0,-.04,.326,h-.113,1.051,'e0caa4');
    for(const d of both)B(d*.19,0,0,.057,h,1.226,color);
    B(0,0,.571,.435,h,.122,color);
    for(const d of both)for(const n of [.097,.155])line(0,d*(h/2-n),.642,.415,.016,brass);
    for(let i=0;i<4;i++)line(0,h*.24-i*.082,.642,.29-.055*(i%3),.023,sand);
    line(0,-h*.278,.645,.322,.22,paper);
    for(let i=0;i<8;i++)line(-.11+.03*i,-h*.278,.658,i%3===0?.021:.009,.12,black)
   })
  })
 }
 function check(x,y,z){
  G(x-.055,y-.023,z,0,0,-.72,()=>B(0,0,0,.147,.045,.027,mint));
  G(x+.072,y+.041,z,0,0,.821,()=>B(0,0,0,.283,.05,.027,mint))
 }
 function todo(a){
  G(-.182,0,0,-.35,0,-.113,()=>{
   B(0,0,0,1.968,2.441,.112,'443962');
   for(let j=0;j<5;j++)B(0,.01,.079+j*.023,1.868,2.324,.02,paper);
   for(let i=0;i<9;i++)G(-.764+.19*i,1.128,.049,0,0,half,()=>hoop(0,0,0,.166,graphite,.026));
   line(-.242,.762,.193,.938,.094,graphite);line(.577,.762,.194,.26,.041,brass);
   for(let j=0;j<4;j++){
    const y=.383-.381*j;
    line(-.583,y,.193,.265,.265,'685e80');line(-.583,y,.207,.219,.219,paper);
    if(j===0||j===1&&a>.56)check(-.59,y,.239);
    line(.205,y,.199,.859+j%2*.194,.046,steel);
    if(j===0||j===1&&a>.56)line(.213,y,.214,1.139,.024,mint)
   }
  });
  G(1.201-1.045*a,.046+.426*a,.528+.096*a,0,0,-.344-.477*a,()=>{
   C(0,0,0,.098,1.759,graphite);C(0,-.999,0,.017,.249,alloy,5.4);C(0,.93,0,.099,.126,brass);
   C(0,.427,0,.105,.07,brass);B(0,.631,.112,.049,.553,.028,brass)
  })
 }
 const steel='788d9d';
 function gems(a){
  G(0,0,0,-.37,0,0,()=>{
   B(0,0,-.164,2.687,2.687,.137,graphite);
   for(const s of both){B(s*1.299,0,-.083,.059,2.639,.198,brass);B(0,s*1.299,-.083,2.651,.059,.198,brass)}
   for(let i=0;i<9;i++){
    const x=i%3-1,y=1-Math.floor(i/3),swap=i===1?-1:i===4?1:0;
    const color=['316fa6','c42c59','20947c','c42c59','316fa6','c42c59','d5922b','20947c','d5922b'][i];
    B(x*.822,y*.822,-.064,.774,.774,.073,black);
    G(x*.822,(y+swap*a)*.822,.211+swap*.272*sin(PI*a),half,0,0,()=>{
     C(0,-.094,0,.047,.254,color,7.65,.05,8);
     C(0,.12,0,.36,.174,color,.48,.09,8);
     if(a>.98&&color==='c42c59')hoop(0,0,0,.392,'ffbbce',.016,.86)
    })
   }
  })
 }
 function flight(a){
  for(const d of both){
   const x=d*1.478-.5*a;
   for(const q of both){
    const y=q*.94+d*.208;
    C(x,y,0,.179,.852,'46746c');C(x,y-q*.36,0,.22,.201,brass);
    C(x,y-q*.465,0,.175,.018,black);C(x,y+q*.29,0,.192,.06,alloy)
   }
  }
  G(-.39+a*.85,-.112+.4*sin(a*PI),.268,0,.12,.146,()=>{
   S(0,0,0,.655,.304,.297,'c68b37');
   S(-.12,.044,.24,.448,.21,.113,'855124');
   G(-.153,.14,0,0,0,-.36-.58*sin(a*PI*5),()=>{
    for(let j=0;j<5;j++)S(-.227,j*.068,j*.051,.489-.05*j,.058,.088,j%2?'aa7639':'d6a252')
   });
   G(.394,.203,0,0,0,.274,()=>S(0,0,0,.172,.311,.18,brass));
   S(.479,.394,0,.221,.224,.216,'256152');S(.746,.369,0,.158,.047,.112,'dc9b3f');
   for(const d of both)ball3(.563,.437,d*.189,.035,black);
   G(-.618,.12,0,0,0,-.32,()=>S(0,0,0,.226,.078,.177,brass))
  })
 }
 function laptop(a){
  G(0,-.906,.025,0,0,0,()=>{
   B(0,0,0,3.018,.096,1.917,alloy);
   B(0,.052,-.244,2.768,.018,1.027,graphite);
   for(let i=0;i<5;i++)for(let j=0;j<13;j++)B((j-6)*.21,.084,-.638+i*.196,.182,.043,.163,black);
   B(0,.055,.607,.966,.012,.518,steel);B(0,.065,.607,.94,.012,.49,light);
   G(0,0,-.91,-.139,0,0,()=>{
    B(0,.942,0,3.023,1.881,.094,alloy);B(0,.945,.057,2.984,1.829,.041,black);
    B(0,.962,.084,2.852,1.633,.019,a>.5?'0c213d':'236893');
    face(0,1.827,.087,.019,.01,steel)
   })
  })
 }
 function archive(a){
  for(let y=-1;y<=1;y++){
   G(0,y*.643,y===0?a*.55:0,0,0,0,()=>{
    B(0,0,0,2.98,.554,1.747,graphite);B(0,0,.889,2.976,.531,.065,alloy);
    B(0,0,.94,2.594,.418,.054,black);
    for(let j=0;j<12;j++)line(-1.207+j*.121,0,.975,.063,.338,steel);
    for(let j=0;j<3;j++)face(.617+j*.211,.019,.979,.057,.028,j===0?mint:brass,1,.93,10)
   })
  }
 }
 const day=new Image(),night=new Image(),portraitImg=$('.portrait');
 day.src='day.webp';night.src='valley.webp';
 const covers=[];
 function screen(ctx,pitch,yaw,a,pull){
  function project(x,y){
   const u=(x-.5)*2.838,v=.962+(.5-y)*1.616,z=-.883-.139*v+.095;
   const yy=-.906+.99*v+.014;
   const xx=cos(yaw)*u+sin(yaw)*z,zz=cos(yaw)*z-sin(yaw)*u;
   const Y=cos(pitch)*yy-sin(pitch)*zz,Z=sin(pitch)*yy+cos(pitch)*zz;
   const k=ctx.canvas.width*1.24/(7+pull-Z);
   return [ctx.canvas.width/2+k*xx,ctx.canvas.height/2-k*(Y+.211)]
  }
  const proj=project(0,0),right=project(1,0),down=project(0,1);
  if((right[0]-proj[0])*(down[1]-proj[1])-(right[1]-proj[1])*(down[0]-proj[0])<8)return;
  const key=a>.5?1:0,img=key?night:day;
  if(!img.naturalWidth)return;
  if(!covers[key]){
   const tex=document.createElement('canvas');tex.width=640;tex.height=360;
   const c=tex.getContext('2d');c.drawImage(img,0,0,640,360);
   const shade=c.createLinearGradient(0,0,460,0);shade.addColorStop(0,'#031738cd');shade.addColorStop(1,'#06112c00');
   c.fillStyle=shade;c.fillRect(0,0,640,360);
   c.fillStyle='#ffb642';c.font='italic 32px serif';c.fillText('Namaste, I’m',42,127);
   c.font='bold 60px serif';c.fillStyle='#fff6de';c.fillText('Bipin Tharu',40,187);
   c.fillStyle='#ffb642';c.beginPath();c.roundRect(44,228,146,34,17);c.fill();
   c.fillStyle='#0e1c30';c.font='bold 14px sans-serif';c.fillText('Explore my world',56,250);
   if(portraitImg.naturalWidth)c.drawImage(portraitImg,390,24,229,407);
   covers[key]=tex
  }
  // Texture the actual screen plane with two triangles per tile.
  const N=5;
  for(let row=0;row<N;row++)for(let col=0;col<N;col++)for(const s of both){
   const x=(col+(s<0?1:0))/N,y=(row+(s<0?1:0))/N;
   const p=project(x,y),u=project(x+s/N,y),v=project(x,y+s/N);
   const [X,Y]=p,dx=u[0]-X,dy=u[1]-Y,ex=v[0]-X,ey=v[1]-Y;
   ctx.save();ctx.transform(dx,dy,ex,ey,X,Y);
   ctx.beginPath();ctx.moveTo(-.022,-.022);ctx.lineTo(1.045,-.022);ctx.lineTo(-.022,1.045);ctx.closePath();ctx.clip();
   ctx.scale(s*N,s*N);ctx.drawImage(covers[key],-x,-y,1,1);ctx.restore()
  }
 }
 const items=[
  [bus,-.62,.239,'Open the doors','Close the doors'],
  [resume,-.19,.195,'View the CV','File the CV'],
  [library,.45,.271,'Borrow a book','Return the book'],
  [todo,-.38,.37,'Finish a task','Undo check'],
  [gems,.31,.27,'Match three','Reset gems'],
  [flight,-.324,.184,'Fly through','Fly through'],
  [laptop,-.39,.316,'Switch to night','Switch to day'],
  [archive,-.41,.28]
 ];
 const states=[],icon='<svg class="turnIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18c-4.4-.7-7-2.8-7-5.2C2 9.5 6.5 7 12 7s10 2.5 10 5.8c0 2.1-1.8 3.9-5 4.8M6 14l3.5 4L5 20"/></svg>';
 let frame=0;
 function update(){if(!frame&&!document.hidden)frame=requestAnimationFrame(tick)}
 const watch=new IntersectionObserver(entries=>{
  for(const e of entries){const s=states.find(item=>item.el===e.target);s.active=e.isIntersecting;if(s.active)s.dirty=true}
  update()
 },{rootMargin:'90px'});
 const resize=new ResizeObserver(entries=>{
  for(const e of entries){const s=states.find(item=>item.el===e.target);s.width=e.contentRect.width;s.dirty=true}
  update()
 });
 function paint(s){
  // Resolve four subpixels into each resting pixel on the software path.
  const aa=gl?1:2;
  const w=Math.max(2,Math.round(Math.min(gl?670:355,s.width*(gl?1.85:1.12)))),h=Math.round(w/ratio);
  const W=w*aa,H=h*aa;
  if(board.width!==W){board.width=W;board.height=H}
  if(s.canvas.width!==w){s.canvas.width=w;s.canvas.height=h}
  beginFrame();
  const [model,yaw,pitch]=items[s.i],ry=yaw+s.yaw+s.lean,rx=pitch+s.pitch+s.nod;
  const pull=(s.i===0?2.35:1.65)*Math.min(1,Math.abs(s.pitch)+.5*Math.abs(sin(s.yaw)));
  G(0,.211,-pull,rx,ry,0,()=>model(s.value));
  flush();
  const c=s.c;c.clearRect(0,0,w,h);c.drawImage(board,0,0,w,h);
  if(s.i===6)screen(c,rx,ry,s.value,pull)
 }
 function tick(now){
  frame=0;
  let more=false;
  for(const s of states){
   if(!s.active||!s.width)continue;
   if(!s.dirty)continue;
   const dt=clamp(now-s.last,1,56);s.last=now;
   const lerp=paused?1:1-Math.exp(-dt/102);
   s.lean+=((paused?0:s.mx)-s.lean)*lerp;s.nod+=((paused?0:s.my)-s.nod)*lerp;
   const progress=paused?1:clamp((now-s.start)/850,0,1);
   s.value=s.from+(s.target-s.from)*(.5-.5*cos(PI*progress));
   paint(s);
   s.dirty=progress<1||(!paused&&Math.abs(s.lean-s.mx)+Math.abs(s.nod-s.my)>.002);
   more=more||s.dirty;
   if(performance.now()-now>15){more=more||states.some(row=>row.active&&row.width&&row.dirty);break}
  }
  if(more)update()
 }
 function wake(s){s.dirty=true;update()}
 function stop(s){s.mx=s.my=0;wake(s)}
 all('.workCard').forEach((card,i)=>{
  const link=i===7,el=document.createElement(link?'div':'button');
  el.className='modelTray';el.innerHTML='<canvas aria-hidden="true"></canvas>'+(link?'':icon+'<b class="tryIt"></b>');
  const canvas=el.firstChild;
  const s={i,canvas,el,c:canvas.getContext('2d'),mx:0,my:0,lean:0,nod:0,yaw:0,pitch:0,from:0,target:0,value:0,last:0,start:-9999};
  states.push(s);card.append(el);
  let hold=null,moved=false;
  card.addEventListener('pointermove',e=>{
   if(hold||paused||e.pointerType==='touch')return;
   const r=card.getBoundingClientRect();
   s.mx=((e.clientX-r.left)/r.width-.5)*.76;s.my=((e.clientY-r.top)/r.height-.5)*.33;wake(s)
  });
  card.addEventListener('pointerleave',()=>stop(s));
  if(!link){
   const label=()=>{el.lastChild.textContent=items[i][3+s.target]};
   label();el.type='button';el.setAttribute('aria-describedby','projectTip title-'+(i+1));
   el.onpointerdown=e=>{
    if(e.button!==0||hold)return;
    hold={x:e.clientX,y:e.clientY,id:e.pointerId,yaw:s.yaw+s.lean,pitch:s.pitch+s.nod};
    moved=false;el.setPointerCapture(e.pointerId)
   };
   el.onpointermove=e=>{
    if(!hold||hold.id!==e.pointerId)return;
    const dx=e.clientX-hold.x,dy=e.clientY-hold.y;
    if(!moved&&Math.hypot(dx,dy)<5)return;
    moved=true;s.mx=s.my=s.lean=s.nod=0;
    s.yaw=hold.yaw+dx*5.2/s.width;s.pitch=clamp(hold.pitch+dy*2.65/s.width,-.67,.65);wake(s)
   };
   el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>{hold=null};
   el.onclick=e=>{
    if(e.detail&&moved)return;
    s.from=s.value;s.target=1-s.target;s.start=performance.now();label();wake(s)
   };
   el.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Home')s.pitch=s.yaw=0;
    else s.yaw+=(e.key==='ArrowLeft'?-1:1)*.33;
    wake(s)
   }
  }
  resize.observe(el);watch.observe(el)
 });
 for(const img of [day,night,portraitImg])img.addEventListener('load',()=>{covers.length=0;wake(states[6])});
 board.addEventListener('webglcontextrestored',()=>states.forEach(wake));
 document.addEventListener('visibilitychange',update);
 new MutationObserver(()=>{if(paused)states.forEach(stop)}).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
