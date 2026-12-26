(()=>{
 const dialog=$('#cinema'), stage=$('#screen');
 let restoreRain=false;
 for(const trigger of all('[data-film]'))trigger.onclick=()=>{
  const id=trigger.dataset.film;
  $('#filmTitle').textContent=trigger.closest('article').querySelector('h3').textContent;
  const local=trigger.dataset.local,link=$('.filmFoot a');
  dialog.classList.toggle('vertical',id==='mulberry');
  link.href=local||'https://youtu.be/'+id;
  link.textContent=local?'Open video':'Watch on YouTube';
  if(dialog.open)return;
  restoreRain=raining&&!muted;
  if(restoreRain)soundButton.click();
  if(local){
   const video=document.createElement('video');
   video.controls=true;video.playsInline=true;video.poster=trigger.querySelector('img').src;
   video.src=local;stage.replaceChildren(video);dialog.showModal();
   video.play().catch(()=>{});return
  }
  const player=document.createElement('iframe');
  player.title=$('#filmTitle').textContent;
  player.referrerPolicy='strict-origin-when-cross-origin';
  player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen=true;
  dialog.showModal();
  player.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0';
  stage.replaceChildren(player);
 };
 dialog.addEventListener('close',()=>{
  stage.querySelector('video')?.pause();stage.replaceChildren();
  if(restoreRain&&muted&&raining)soundButton.click();
  restoreRain=false;
 });
 window.addEventListener('pagehide',()=>{if(dialog.open)dialog.close()});
})();
