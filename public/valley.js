(() => {
 const trigger=$('#dayClock'), panel=$('#skyPanel'), slider=$('#hour'), follow=$('#resetSky');
 const format=m=>{
  const n=Math.round(m)%1440;
  return (Math.floor(n/60)%12||12)+':'+String(n%60).padStart(2,'0')+(n<720?' AM':' PM')
 };
 let preview=null;
 function update(){
  const solar=valleyClock();
  const m=preview??solar.minutes, state=lighting(m,solar);
  paintSky(state);Object.assign(valleyLight,state);
  const live=preview===null;
  slider.value=Math.floor(m);slider.setAttribute('aria-valuetext',format(m)+' in Kathmandu');
  $('#liveNow').textContent=format(Math.floor(solar.minutes))+' NPT';
  $('#rise').textContent=format(solar.rise);
  $('#set').textContent=format(solar.set);
  $('#previewTime').textContent=live?'Live':'Preview · '+format(preview);
  $('#phaseName').textContent=state.phase;
  trigger.classList.toggle('preview',!live);
  trigger.title='Kathmandu sky · '+state.phase+(live?'':' preview');
  follow.setAttribute('aria-pressed',live);
  follow.textContent=live?'Following live time':'Back to live time';
  all('button[data-phase]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.phase===state.phase));
  queueFrame()
 }
 function toggle(show){
  panel.hidden=!show;trigger.setAttribute('aria-expanded',show);
  if(show){toggleMenu(false);update()}
 }
 trigger.onclick=()=>toggle(panel.hidden);
 document.addEventListener('click',e=>{
  if(!panel.hidden&&!panel.contains(e.target)&&!trigger.contains(e.target))toggle(false)
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){toggle(false);trigger.focus()}});
 header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))toggle(false)});
 follow.onclick=()=>{preview=null;update()};
 slider.oninput=()=>{preview=Number(slider.value);update()};
 all('button[data-phase]').forEach(b=>b.onclick=()=>{
  const s=valleyClock();
  preview=Math.round(({Dawn:s.rise,Day:s.noon,Dusk:s.set,Night:1320})[b.dataset.phase]);
  update()
 });
 setInterval(update,15000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});
 update();
 const tea=$('#tea'),prompts=[
  'What’s one small thing about your daily commute you’d love to fix?',
  'You have a camera and one free afternoon in Kathmandu. What would you film?',
  'If we had a weekend to build something together, where would we start?'
 ];
 let turn=0;
 function showPrompt(){$('#teaPrompt').textContent=prompts[turn++%prompts.length]}
 $('.teaSpot').onclick=()=>{showPrompt();tea.showModal()};
 $('#another').onclick=showPrompt;
 $('#teaChat').onclick=()=>{
  const message=form.elements.message;
  if(!message.value.trim()){
   form.elements.reason.value='Say hello';form.onchange();
   message.placeholder=$('#teaPrompt').textContent
  }
  hidePanel(tea)
 };
})();
