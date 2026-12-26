const $=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const header=$('header'), menu=$('#hamburger'), world=$('#world'),reader=$('#reader');
const ktm=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kathmandu'});
function tick(){
 $('time').textContent=ktm.format(new Date())+' NPT';

}
tick();setInterval(tick,10000);
const sections={
 passions:[
 ['Artificial intelligence','I’m interested in how computers learn from examples. When a model gets an answer wrong, I like tracing it back to the examples it saw.',15,17],
 ['Exploring the world','A walk through a new neighbourhood gives me a hundred questions. What do people eat here? Where do they meet? What would I miss if I only followed the map?',14,85],
 ['Meeting people','I like conversations with people who see a problem differently. Sometimes one question over chiya changes the way I approach it.',94,53],
 ['Self-mastery','I like to pick one habit, notice what gets in the way and try a small change. Writing it down helps me see what actually works.',46,58],
 ['Content creation','My favourite part of making a video is finding the one image that makes a complicated idea easy to understand.',89,12]
 ],
 hobbies:[
 ['Football and cricket','I play to clear my head. I love the split second when a teammate makes a run and you both know where the ball needs to go.',68,97],
 ['Online gaming','I enjoy playing with a team, making a quick plan and adapting when our opponents surprise us.',87,91],
 ['Adventures','I like exploring trails and towns around Nepal. A camera gives me a good excuse to stop and pay attention to the little things.',10,87],
 ['Strategy','I like thinking a few moves ahead. What might the other person try? What would make me change my plan?',100,82],
 ['Making reels','I enjoy taking a rough idea, trying a few different openings and trimming it down to a short story I’d want to watch.',90,12]
 ]
};
let current='passions',syncOrbit=()=>{};
function choose(which,index=0){
 current=which;
 $('#interestTitle').innerHTML=(which==='passions'?'What drives me':'Off the clock')+'<span>.</span>';
 all('.tabs a').forEach(a=>a.id===which?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 syncOrbit(index);
}
function toggleMenu(open){
 header.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
 menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){toggleMenu(false);menu.focus()}});
let journey=0,pan;
function glide(duration,forward){
 pan?.cancel();
 const scene=$('#valley');
 pan=scene.animate([{transform:'scale(1)'},{transform:'scale(1.055) translateY('+(forward?'-1.5%':'1.5%')+')',offset:.47},{transform:'scale(1)'}],{duration:duration+240,easing:'cubic-bezier(.28,.09,.23,1)'})
}
const still=()=>document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion:reduce)').matches;
function stopTrip(){if(journey&&pan)pan.reverse();cancelAnimationFrame(journey);journey=0}
for(const type of ['touchstart','wheel','pointerdown','keydown'])addEventListener(type,stopTrip,{passive:true});
function visit(target){
 stopTrip();
 const start=scrollY;
 const to=()=>Math.min(document.documentElement.scrollHeight-innerHeight,Math.max(0,scrollY+target.getBoundingClientRect().top-(matchMedia("(orientation:landscape) and (max-height:700px)").matches?60:68)));
 const duration=clampDuration(Math.abs(to()-start));
 function clampDuration(distance){return Math.min(1360,490+distance*.175)}
 if(still()||Math.abs(to()-start)<5){scrollTo({top:to(),behavior:'instant'});return}
 if(Math.abs(to()-start)>innerHeight*.45)glide(duration,to()>start);
 const begin=performance.now();
 function step(now){
  if(still()){scrollTo({top:to(),behavior:'instant'});return}
  const u=Math.max(0,Math.min(1,(now-begin)/duration));
  const eased=u*u*u*(10+u*(6*u-15));
  scrollTo({top:start+(to()-start)*eased,behavior:'instant'});
  if(u<1)journey=requestAnimationFrame(step);
  else journey=0
 }
 journey=requestAnimationFrame(step)
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
function route(hash,topic=0){
 const id=hash.substring(1)||'home';
 const interests=id==='passions'||id==='hobbies';
 if(interests){
  choose(id,topic);
  if(!still())$('.notes').animate([{opacity:.4,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:440,easing:'ease-out'})
 }
 const target=document.getElementById(interests?'interests':id);
 if(target){target.tabIndex=-1;target.focus({preventScroll:true});visit(target);onScroll()}
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(!header.contains(e.target)||link)toggleMenu(false);
 if(!link)return;
 e.preventDefault();
 if(world.open)hidePanel(world);
 const hash=link.hash,topic=Number(link.dataset.topic||0);
 if(location.hash!==hash)history.pushState({topic},'',hash);
 else history.replaceState({topic},'',hash);
 route(hash,topic)
});
window.addEventListener('popstate',e=>route(location.hash,e.state?.topic));
choose(location.hash==='#hobbies'?'hobbies':'passions',history.state?.topic);
if(location.hash)requestAnimationFrame(()=>route(location.hash,history.state?.topic));
const visibleSections=all('main > section');
let lastNav='',navFrame=0;
function onScroll(){
 navFrame=0;
 const solid=scrollY>45;
 const visible=visibleSections.filter(s=>s.getBoundingClientRect().top<innerHeight*.34).at(-1);
 const id=visible?.id==='interests'?current:visible?.id;
 header.classList.toggle('solid',solid);
 if(lastNav===id)return;
 lastNav=id;
 all('nav a').forEach(link=>link.hash==='#'+id?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'))
}
onScroll();window.addEventListener('scroll',()=>{if(!navFrame)navFrame=requestAnimationFrame(onScroll)},{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>950)toggleMenu(false);onScroll()});
all('[data-explore]').forEach(button=>button.onclick=()=>{const art=world.querySelector('img');if(!art.hasAttribute('src'))art.src=art.dataset.src;world.showModal();world.scrollTop=0});
// Each journal entry pairs a preview with its own article template.
$('#journal').onclick=e=>{
 const button=e.target.closest('[data-read]');if(!button)return;
 const item=button.closest('[data-post]');
 const content=document.getElementById(item.dataset.post+'-copy');
 if(!content)return;
 $('#postTitle').textContent=item.querySelector('h3').textContent;
 $('#reader small').replaceChildren(...Array.from(item.querySelector('small').cloneNode(true).childNodes));
 $('#reader .byline').textContent='By Bipin Tharu';
 $('#articleCopy').replaceChildren(content.content.cloneNode(true));
 reader.showModal();reader.scrollTop=0;
};
function hidePanel(d){
 if(d.classList.contains('leaving'))return;
 if(still()){d.close();return}
 d.classList.add('leaving');
 setTimeout(()=>{d.close();d.classList.remove('leaving')},235)
}
all('dialog').forEach(dialog=>{
 dialog.querySelector('.close').onclick=()=>hidePanel(dialog);
 dialog.addEventListener('cancel',e=>{e.preventDefault();hidePanel(dialog)});
 dialog.addEventListener('click',e=>{if(e.target===dialog)hidePanel(dialog)})
});
$('[data-finish]').onclick=()=>hidePanel(reader);
const form=$('#letter');
const prompts={
 'Collaborate':['Your idea','What would you like to make together?'],
 'Say hello':['Your message','Tell me a little about yourself.']
};
form.onchange=()=>{
 const [label,hint]=prompts[form.elements.reason.value];
 $('#messageLabel').textContent=label;form.elements.message.placeholder=hint;
};

const sendButton=form.querySelector('button[type=submit]'),delivery=$('#delivery');
form.onsubmit=async e=>{
 e.preventDefault();
 if(sendButton.disabled)return;
 const data=Object.fromEntries(new FormData(form));
 const say=(message,failed=false)=>{
  delivery.classList.toggle('error',failed);delivery.textContent=message
 };
 if(!data.sender.trim()||!data.message.trim()){say('Please add your name and a message.',true);return}
 sendButton.disabled=true;
 sendButton.querySelector('span').textContent='Sending…';
 say('');
 try{
  const result=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(18000)});
  const receipt=await result.json();
  if(result.ok&&receipt.status==='accepted'){
   say('Thanks! Your message was accepted for delivery.');form.reset();form.onchange()
  }else if(receipt.status==='activation'){
   say('Email confirmation is pending. For now, you can reach me on LinkedIn.',true)
  }else if(result.status===429){
   say('Please wait a minute before sending again.',true)
  }else if(result.status===400){
   say('Check your name, email address and message.',true)
  }else{
   say('Email is unavailable right now. Please try again later or use LinkedIn.',true)
  }
 }catch{
  say('I couldn’t confirm delivery. Please try again later or reach me on LinkedIn.',true)
 }finally{
  sendButton.disabled=false;sendButton.querySelector('span').textContent='Send email'
 }
};
