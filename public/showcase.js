(()=>{
 const canvas=$('#model');
 const {group,mesh,draw,beginFrame,flush,smooth,box,ball3,cyl,hoop,gl}=createStudio(canvas);
 const navy='182d4a',ink='0a182e',steel='557491',gold='ffac3a',ivory='ffefd1',ice='ccedff',aqua='63fbef',red='fc5444',pine='148776';
 function robot(t,a,f){
  group(0,.48,0,-a*.18,.17*sin(t*1.2),-.1*a,()=>{
   smooth(0,0,0,.84,.598,.59,ivory,.55);
   smooth(0,0,.289,.769,.501,.398,steel,.56);
   smooth(0,0,.329,.746,.48,.395,ink,.56);
   for(const s of [-1,1]){
    group(.846*s,0,0,0,0,PI/2,()=>{
     cyl(0,0,0,.325,.154,navy);cyl(0,-.088*s,0,.273,.095,gold);cyl(0,-.14*s,0,.155,.018,ivory)
    });
    const blink=Math.max(.1,Math.min(1,Math.abs(sin(t*.82+1))*15));
    smooth(s*.274,.055,.714,.077,(.138+a*.043)*blink,.038,aqua,.68,1);
    smooth(s*.44,-.117,.658,.08,.022,.019,'ff947c',1,.9)
   }
   for(let j=-4;j<5;j++)ball3(j*.025,-.174+j*j*.0028,.713,.017,aqua,1);
   group(0,.546,0,0,0,-.21,()=>{cyl(0,.137,0,.029,.26,navy);ball3(0,.284,0,.095,gold);ball3(0,.31,.018,.071,ivory,.9)})
  });
  cyl(0,-.158,0,.226,.23,navy);
  smooth(0,-.5,0,.527,.428,.408,ivory,.74);
  box(0,-.408,.39,.34,.16,.056,navy);
  for(let i=-1;i<2;i++)ball3(i*.08,-.408,.422,.025,i===1?gold:aqua,1);
  for(const s of [-1,1]){
   const wave=s===1?a:0;
   group(s*.533,-.34,0,0,0,s*(.44+.09*sin(t*2)+wave*(1.87+.36*sin(f*20))),()=>{
    ball3(0,0,0,.133,navy);smooth(0,-.256,0,.154,.289,.18,ice,.79);cyl(0,-.452,0,.126,.072,gold);
    ball3(0,-.56,0,.117,navy)
   })
  }
 }
 function earth(t,a,f){
  group(0,0,0,0,t*.19+f*TAU,-.28,()=>{
   ball3(0,0,0,1.01,'1266ba');
   for(let j=0;j<15;j++)for(let i=0;i<30;i++){
    const u=j*.2-1.4,v=i*TAU/30;
    const mask=sin(4*u+sin(v*3))+sin(6*v+cos(5*u))+sin(9*u+2*v);
    if(mask>.56||Math.abs(u)>1.36)group(0,0,0,0,v,0,()=>group(0,0,0,-u,0,0,()=>draw(mesh('tile',tri=>{
     const a=[-1,-1,1],b=[1,-1,1],c=[1,1,1],d=[-1,1,1];tri(a,b,c);tri(a,c,d)
    }),0,0,1.003,.112*cos(u),.107,.018,Math.abs(u)>1.2?ice:mask>1.6?'70d88e':'2db39a')))
   }
  });
  group(0,0,0,.26,0,-.38,()=>{
   hoop(0,0,0,1.32,gold,.011,.85);
   group(0,0,0,0,t*.47+f*TAU,0,()=>group(0,0,1.32,0,0,0,()=>{
    smooth(0,.04,0,.29,.063,.068,ivory);
    box(-.04,.056,0,.135,.04,.62,ivory);box(-.204,.11,0,.076,.136,.04,red)
   }))
  })
 }
 function tea(t,a){
  for(const s of [-1,1]){
   group(s*(.701-.193*a),-.19+.3*a,0,0,0,s*a*.19,()=>{
    cyl(0,-.434,0,.55,.07,ice,1.11);cyl(0,-.04,0,.32,.78,s<0?'176e83':gold,1.36);
    hoop(0,.35,0,.437,ivory,.026);cyl(0,.327,0,.417,.018,'964223');
    hoop(0,-.302,0,.359,ivory,.027);
    group(s*.438,0,0,PI/2,0,0,()=>hoop(0,0,0,.218,ivory,.061));
    for(let j=0;j<10;j++){
     const p=(t*.6+j/10)%1;
     ball3(sin(p*6+t)*.085,.42+p*.6,0,.031*(1-p)+.002,ivory,.72)
    }
   })
  }
 }
 function tree(x,y,z,v){
  cyl(x,y+.22*v,z,.039*v,.5*v,'754335');
  for(let j=0;j<3;j++)cyl(x,y+(.35+.19*j)*v,z,(.265-j*.048)*v,.42*v,j===2?'44bf99':pine,.015,0,8)
 }
 function peaks(t,a,camp){
  cyl(0,-.926,0,1.239,.2,'153d50',1.07,0,14);cyl(0,-.806,0,1.333,.095,'2d9487',.98,0,14);
  for(const [x,z,r,h] of [[-.59,-.33,.63,1.31],[.55,-.42,.673,1.57],[0,-.36,.765,camp?1.27:1.92]]){
   const y=-.77;cyl(x,y+h*.33,z,r,h*.66,'476998',.35,0,6);
   cyl(x,y+h*.824,z,r*.36,h*.352,ice,.005,0,6)
  }
  for(const [x,y,z] of [[-.96,.25,.88],[-.76,.63,.6],[.87,.43,.81],[1.02,.04,1.11]])tree(x,-.76,y,z);
  if(camp){
   group(-.18,-.468,.446,0,.12,0,()=>{
    for(const s of [-1,1])group(s*.256,0,0,0,0,s*.682,()=>box(0,0,0,.06,.83,.87,gold));
    box(0,-.279,0,1,.054,.863,navy);
    for(let i=0;i<12;i++)box(0,-.255+i*.046,-.38,.939-i*.075,.052,.05,'cb612b')
   });
   for(let j=0;j<7;j++){
    const b=j*TAU/7;ball3(.508+.17*cos(b),-.686,.787+.17*sin(b),.073,steel);
    if(a>.01)cyl(.508+.083*cos(b),-.556,.787+.083*sin(b),.096,(.55+.2*sin(t*11+j))*a,j%2?red:gold,.01,.95,6)
   }
  }else{
   cyl(0,1.388,-.36,.019,.561,ivory);
   for(let i=0;i<2;i++)for(let j=0;j<10;j++){
    box(.021+j*.039,1.58-.141*i-.18*(1-a)-j*.005,-.36+.034*sin(j*.47+t*3),.044,.163-j*.015,.029,red)
   }
  }
 }
 function camera(t,a){
  box(0,0,0,2.02,1.36,.79,navy);box(0,.502,0,2.04,.352,.82,ice);
  box(-.78,-.11,.336,.422,1.06,.4,'304962');box(.064,.714,0,.75,.44,.67,steel);box(.064,.751,.313,.44,.203,.09,ink);
  cyl(-.726,.71,0,.174,.147,gold);cyl(.774,.721,0,.152,.108,ink);
  group(.124,-.058,.41,PI/2,0,0,()=>{
   cyl(0,0,0,.614,.194,steel);cyl(0,.154,0,.564,.26,ink);hoop(0,.278,0,.54,gold,.027);
   cyl(0,.324+a*.09,0,.507,.155,navy);hoop(0,.402+a*.09,0,.4,steel,.04);
   smooth(0,.407+a*.09,0,.381,.086,.381,'0c4285');cyl(0,.49+a*.09,0,.202,.033,ink);
   ball3(-.108,.5+a*.09,-.095,.062,aqua,.86)
  });
  ball3(.8,.5,.415,.055,red,.95);if(a>.01)ball3(.064,.751,.37,.32*a,ivory,1)
 }
 function sports(t,a,f){
  for(const x of [-.32,0,.32])cyl(x-.38,-.03,-.518,.046,1.921,gold);
  box(-.38,.947,-.518,.724,.056,.082,ivory);
  group(.81,.02,-.373,0,0,-.195,()=>{
   box(0,-.32,0,.396,1.392,.133,'ffce87');cyl(0,.72,0,.066,.79,navy);box(0,-.08,.07,.32,.41,.016,red);
   for(let j=0;j<3;j++)box(0,-.172+j*.079,.08,.327,.026,.015,ivory)
  });
  ball3(-.89,-.865,.447,.175,'c43229');group(-.89,-.865,.447,.86,0,.14,()=>hoop(0,0,0,.178,ivory,.009));
  group(.03,-.309+a*.846,.486+a*.343,-.35-f*TAU,t*.25+f*TAU,0,()=>{
   ball3(0,0,0,.683,ivory);
   const panel=mesh('soccer',tri=>{
    for(let j=0;j<12;j++)for(let i=0;i<5;i++){
     const loop=pentagons[j],p=loop[i],q=loop[(i+1)%5];
     for(let k=0;k<5;k++){
      const v=norm(mix3(p,q,k/5)),u=norm(mix3(p,q,(k+1)/5));
      const ring=(m,t)=>{const n=norm(mix3(verts[j],m,t));return [...n,...n]};
      for(let h=0;h<4;h++){
       tri(ring(v,h/4),ring(u,(h+1)/4),ring(v,(h+1)/4));
       if(h)tri(ring(v,h/4),ring(u,h/4),ring(u,(h+1)/4))
      }
     }
    }
   });draw(panel,0,0,0,.693,.693,.693,ink)
  })
 }
 function game(t,a){
  group(0,0,0,-.22,0,-.08+.1*a*sin(t*24),()=>{
   smooth(0,.12,0,1.144,.545,.384,ivory,.672);
   for(const s of [-1,1]){
    group(s*.88,-.129,-.026,0,0,s*.248,()=>smooth(0,0,0,.357,.815,.321,ice,.76));
    group(.416*s,-.141,.37,PI/2,0,0,()=>{
     cyl(0,0,0,.218,.154,navy);cyl(0,.108,0,.147,.138,ink);hoop(0,.181,0,.136,steel,.018)
    })
   }
   box(0,.38,.358,.565,.305,.053,navy);box(0,.38,.398,.364,.048,.038,aqua,1);
   box(-.774,.238,.372,.417,.135,.109,ink);box(-.774,.237,.373,.135,.418,.108,ink);
   [red,gold,aqua,'8b74fa'].forEach((color,i)=>{
    const b=i*PI/2;ball3(.77+.162*cos(b),.23+.162*sin(b),.364-.04*a*sin(t*10+i),.086,color,.35+.65*a)
   })
  })
 }
 function chess(t,a,f){
  group(0,-.45,0,.25,0,-.03,()=>{
   box(0,-.15,0,2.1,.174,2.1,gold);
   for(let i=0;i<5;i++)for(let j=0;j<5;j++)box((i-2)*.4,0,(j-2)*.4,.4,.14,.4,(i+j)%2?navy:ivory);
   function piece(x,z,col,k,king,y=0){
    group(x,.085+y,z,0,0,0,()=>{
     cyl(0,.064*k,0,.207*k,.111*k,col,.87);hoop(0,.118*k,0,.161*k,gold,.022);
     cyl(0,.325*k,0,.151*k,.38*k,col,.482);cyl(0,.537*k,0,.161*k,.077*k,col);
     if(king){
      cyl(0,.7*k,0,.117*k,.264*k,col,1.49);box(0,.979*k,0,.079*k,.331*k,.079*k,gold);box(0,.994*k,0,.251*k,.079*k,.079*k,gold)
     }else ball3(0,.689*k,0,.137*k,col)
    })
   }
   piece(-.4,-.41,navy,1.29,true);piece(.41,.4,ivory,1.24,true);
   piece(-.8,.401,ivory,.812,false);piece(.81,-.8,navy,.84,false);
   piece(0,.8-1.59*f,ivory,.832,false,a*.36)
  })
 }
 function reels(t,a){
  box(0,-.16,0,1.99,1.247,.217,navy);
  box(0,-.18,.111,1.766,.729,.033,ink);
  for(let i=-4;i<=4;i++)for(const j of [-1,1])box(.195*i,-.186+j*.298,.142,.115,.064,.038,ice);
  group(0,-.18,.172,PI/2,0,0,()=>cyl(0,0,0,.235,.063,gold,1,.55,3));
  function stripes(){box(0,0,0,2.04,.219,.25,ink);
   for(let i=-3;i<=3;i++)group(i*.277,0,.129,0,0,-.47,()=>box(0,0,0,.149,.237,.021,ivory))}
  group(0,.505,0,0,0,0,stripes);
  group(-.902,.722,0,0,0,.32*(1-a),()=>group(.902,0,0,0,0,0,stripes));
  ball3(-.904,.598,.146,.085,gold)
 }
 const objects=[robot,earth,tea,(t,a)=>peaks(t,a,false),camera,sports,game,(t,a)=>peaks(t,a,true),chess,reels];
 const actions=['Say namaste','Fly around the world','Clink cups','Raise the flag','Take a photo','Kick the ball','Press play','Light the campfire','Make a move','Roll camera'];
 const icons=['AI','globe','people','climb','camera','sport','game','climb','chess','film'];
 const pitches=[.12,.2,.27,.17,.14,.15,.12,.25,.16,.12];
 let selected=-1,mode='',turn=0,spin=0,tilt=0,mx=0,my=0,px=0,py=0,drag=null;
 let began=-10,hit=-10,alternate=false,last=-1;
 const act=$('#activateModel');
 function chooseModel(n,focus=false){
  n=(n+5)%5;
  if(location.hash==='#'+current)history.replaceState({topic:n},'',location.href);
  syncOrbit(n);
  if(focus)satellites.children[n].focus({preventScroll:true})
 }
 syncOrbit=n=>{
  if(n<0||n>4||!Number.isInteger(n))n=0;
  const next=(current==='passions'?0:5)+n;
  if(selected===next)return;
  if(mode!==current){
   mode=current;satellites.replaceChildren();
   sections[current].forEach(([name],i)=>{
    const b=document.createElement('button');b.className='satellite';b.title=name;b.setAttribute('aria-label',name);
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+symbols[icons[next-n+i]]+'</svg>';
    b.onclick=()=>chooseModel(i);satellites.append(b)
   })
  }
  const [label,copy]=sections[current][n];
  $('#topics h3').textContent=label;$('#topics p').textContent=copy;
  if(!still())$('#topics').animate([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
  [...satellites.children].forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===n));b.tabIndex=i===n?0:-1});
  act.textContent=actions[next];canvas.setAttribute('aria-label',actions[next]);
  selected=next;began=clock;hit=-10;turn=0;spin=0;tilt=0;alternate=false;drag=null;
  queueFrame()
 };
 syncOrbit(history.state?.topic||0);
 $('#prevModel').onclick=()=>chooseModel(selected%5-1);
 $('#nextModel').onclick=()=>chooseModel(selected%5+1);
 function trigger(){
  alternate=!alternate;hit=clock;queueFrame();
  if(!still()&&selected===4)canvas.animate([{filter:'brightness(1)'},{filter:'brightness(2.1) drop-shadow(0 0 26px #a4ecff)',offset:.32},{filter:'brightness(1)'}],{duration:560});
  if(!still())act.animate([{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:300})
 }
 act.onclick=trigger;
 $('.interestsLayout').addEventListener('keydown',e=>{
  if(e.target.closest('.tabs'))return;
  const step={ArrowLeft:-1,ArrowRight:1}[e.key];
  if(step){e.preventDefault();chooseModel(selected%5+step,satellites.contains(e.target))}
  if(e.target===canvas&&(e.key==='Enter'||e.key===' ')){e.preventDefault();trigger()}
 });
 canvas.onpointerdown=e=>{
  if(e.button!==0||drag)return;spin=0;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,u:turn,v:tilt,last:e.clientX,time:e.timeStamp,moved:false};
  canvas.setPointerCapture(e.pointerId)
 };
 canvas.onpointermove=e=>{
  if(drag&&drag.id===e.pointerId){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.hypot(dx,dy)>5)drag.moved=true;
   if(drag.moved){
    turn=drag.u+dx*6/sphere.w;tilt=clamp(drag.v+dy*3/sphere.h,-.58,.7);
    spin=clamp((e.clientX-drag.last)*.2/Math.max(6,e.timeStamp-drag.time),-.11,.11);
    drag.last=e.clientX;drag.time=e.timeStamp;queueFrame()
   }
  }else if(e.pointerType==='mouse'&&!paused){
   const r=canvas.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5
  }
 };
 canvas.onpointerleave=()=>{mx=my=0};
 canvas.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(!drag.moved)trigger();
  if(paused||e.timeStamp-drag.time>90)spin=0;
  drag=null;queueFrame()
 };
 canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null};
 canvas.onclick=e=>{if(!e.detail)trigger()};
 function skyFrame(t,w,h,c,a){
  c.clearRect(0,0,w,h);c.save();c.translate(w/2,h*.49);c.scale(w/500,w/500);
  glow(c,0,0,240,selected<5?'#3684dc80':'#397cbf80');
  glow(c,0,105,124,'#4dceff80');
  for(let j=0;j<3;j++){
   c.save();c.rotate(-.46+j*.46);c.beginPath();
   c.ellipse(0,0,196+j*9,115+j*20,0,0,TAU);c.strokeStyle=j===0?'#ffc06273':'#92dfff49';c.lineWidth=.78;c.stroke();
   for(let i=0;i<4;i++){
    const b=t*(.15+.08*j)+i*1.62+turn*.17;
    const x=(196+j*9)*cos(b),y=(115+j*20)*sin(b);
    glow(c,x,y,10,j===0?'#ffaa47ef':'#70caffdb');point(c,x,y,2.1,'#ffefc7')
   }
   c.restore()
  }
  for(let i=0;i<42;i++){
   const b=i*38.27+t*.052,r=87+125*(.5+.5*sin(i*94));
   c.globalAlpha=.53+.4*cos(i*45+t);point(c,r*sin(b),r*.8*cos(b),i%4===0?1.55:.85,'#fff2b9')
  }
  if(a>.001){
   for(let i=0;i<14;i++){
    const b=i*TAU/14+t*.2,r=102+60*a+14*sin(i*3);
    c.globalAlpha=a*.95;const x=cos(b)*r,y=sin(b)*r*.88;
    glow(c,x,y,9,'#ffb83eac');point(c,x,y,1.6,'#fff0bd')
   }
  }
  c.restore()
 }
 window.drawShowcase=t=>{
  const {w,h,c}=sphere;if(!w||!h)return;
  const elapsed=t-began,age=t-hit;
  window.modelMoving=!!drag||Math.abs(spin)>.003||elapsed<.85||age<2.2;
  if(!gl&&!paused&&!drag&&t>=last&&t-last<.034&&elapsed>.05&&age>.05&&!refresh)return;
  const dt=clamp((t-last)*60,0,3);last=t;
  const res=gl?sphere.canvas.width:Math.min(sphere.canvas.width,460);
  if(canvas.width!==res||canvas.height!==Math.round(res/1.19)){
   canvas.width=res;canvas.height=Math.round(res/1.19)
  }
  beginFrame();
  if(!drag&&!paused){turn+=spin*dt;spin*=.924**dt}
  px+=(mx-px)*.14;py+=(my-py)*.14;
  const duration=[1.9,2.7,1.3,2.2,.58,1.26,1.5,5,1.2,.64][selected];
  let f=clamp(age/duration,0,1);
  let a=sin(f*PI);f=.5-.5*cos(f*PI);
  if(selected===7||selected===3)a=alternate?Math.min(1,age*2.8):0;
  if(selected===8&&!alternate)f=1-f;
  if(paused){a=alternate?1:0;f=alternate?.5:0;px=py=0}
  const into=paused?0:Math.pow(1-clamp(elapsed/.75,0,1),3);
  skyFrame(t,w,h,c,a);
  group(0,-1.239,0,.245,0,0,()=>{
   cyl(0,-.084,0,1.49,.177,ink,1.049);
   hoop(0,-.128,0,1.518,gold,.016,.92);
   cyl(0,.017,0,1.55,.055,navy,.98);
   hoop(0,.043,0,1.51,gold,.018,.82);hoop(0,.059,0,1.204,ice,.009,.72);
   cyl(0,.057,0,1.17,.013,'102443');
   hoop(0,.069,0,.868,aqua,.012,.78);
   hoop(0,.069,0,1.101,steel,.009,.55);
   if(age<1.18)hoop(0,.074,0,paused?.53:.12+age*.8,gold,.021,.97);
   for(let j=0;j<40;j++){
    const u=j*TAU/40+t*.08+turn;
    group(1.35*sin(u),.061,1.35*cos(u),0,u,0,()=>box(0,0,0,.018,.012,j%5===0?.166:.071,j%5===0?gold:steel,.86))
   }
  });
  const yaw=turn-.29+.125*sin(t*.83)+px*.82-into*1.72;
  group(0,.175+.045*sin(t*1.72)+.13*into,0,pitches[selected]+tilt+.43*py,yaw,0,()=>objects[selected](t,a,f));
  flush()
 };
})();
