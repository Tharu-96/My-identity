(() => {
 const win=$('#case'), page=$('#casePage'),cards=all('article.workCard'),next=$('#nextProject');
 const title=i=>cards[i].querySelector('h3').textContent;
 const panels=[
  {
   demo:['View the Android release','https://github.com/Tharu-96/sajilo-yatra/releases/tag/v1.0'],
   story:'Which bus do I take?',
   issue:'A place on the map is only half the answer. Before I leave, I want to know where to catch the bus and what the ride will cost.',
   solution:'Sajilo Yatra looks for stops near your starting point. It draws the route on a map and works out the fare from the distance. You can save places like home and campus for your next trip.',
   tech:'Flutter · OpenStreetMap · FastAPI · PostgreSQL',
   label:'Sample journey · Select a stop',
   visual:'<div class="routeDemo"><div class="stops"></div><p class="sample" role="status"></p></div>',
   start(){
    const list=[['Home','Start with a saved place or choose your location on the map.'],['Bus stop','Check nearby stops before you set off on foot.'],['Campus','Compare routes and check the fare before boarding.']];
    options('.stops',list.map(x=>x[0]),i=>{$(".sample").textContent=list[i][1]})
   }
  },{
   demo:['Visit Rozgar','https://rozgar-frontend-29fw.onrender.com/'],
   story:'One job, two different views',
   issue:'Someone looking for work wants to know what to apply for. The person hiring needs a way to review applications and ask follow-up questions.',
   solution:'Rozgar gives each side a different view of the same job. Applicants use their profiles to apply. Employers review applications, and both can talk in the app.',
   tech:'React · FastAPI · WebSockets',
   label:'Example workflow · Switch roles',
   visual:'<div class="roleOptions"></div><div class="steps" aria-live="polite"></div>',
   start(){
    options('.roleOptions',['Applicant','Employer'],i=>{
     const actions=i?['Post a job','Review applications','Message a candidate']:['Build a profile','Apply for a job','Chat with the employer'];
     $('.steps').innerHTML=actions.map((s,j)=>'<span><b>0'+(j+1)+'</b>'+s+'</span>').join('')
    })
   }
  },{
   story:'Is a copy still available?',
   issue:'A book can appear in the catalogue even when every copy is on loan. A librarian needs the number available right now.',
   solution:'Each loan links a student to a book and records the date. Issuing a copy reduces the available count. Returning it adds one back and keeps the borrowing history intact.',
   tech:'Django · Python · PostgreSQL',
   label:'Screenshots from the project',
   visual:'<div class="libraryOptions"></div><a class="screenShot" target="_blank" rel="noopener" title="Open full screenshot"><img alt=""></a><div class="tourBar"><button type="button" class="tour">Play walkthrough</button><span role="status" class="explain"></span></div>',
   start(){
    const shots=['dashboard.jpg','catalogue.jpg','issue.jpg','login.png'],names=['Dashboard','Book catalogue','Loans','Sign in'];
    const steps=['See how many books are on loan.','Find a title and check available copies.','Record a loan or a return.','Sign in to the library.'];
    const tour=$('.tour'),buttons=$('.libraryOptions'),order=[3,0,1,2];
    let timer=null,slide=0,playing=false;
    function stop(label='Play walkthrough'){
     clearTimeout(timer);playing=false;tour.textContent=label;tour.setAttribute('aria-pressed','false')
    }
    function show(i){
     const a=$('.screenShot');a.href=shots[i];a.firstChild.src=shots[i];a.firstChild.alt=langUI.translate(names[i])+(document.documentElement.lang==='ne'?' · ठूलो हेर्नुहोस्':' screenshot · Open full size');
     $('.explain').textContent=steps[i]
    }
    options('.libraryOptions',names,i=>{stop();slide=0;show(i)});
    function advance(){
     const i=order[slide++];
     show(i);
     [...buttons.children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
     timer=setTimeout(()=>{if(slide===order.length){slide=0;stop('Replay walkthrough')}else advance()},3000)
    }
    tour.onclick=()=>{
     if(playing){stop('Resume walkthrough');slide=Math.max(0,slide-1);return}
     playing=true;tour.textContent='Pause walkthrough';tour.setAttribute('aria-pressed','true');advance();
    };
    clearTour=()=>{clearTimeout(timer);clearTour=()=>{}}
   }
  },{
   story:'A list that survives a refresh',
   issue:'I wanted to jot down a task in a few seconds and still see it when I came back, without needing an account.',
   solution:'Press Enter to add a task. You can edit it, mark it complete or delete it. The full app saves changes in the current browser, so the list stays on that device.',
   tech:'HTML · CSS · JavaScript · Local storage',
   label:'Try the app · Changes stay in this preview',
   visual:'<div class="liveTasks"></div>',
   start(){mountTasks($('.liveTasks'))},
   demo:['Open the full list','https://tharu-96.github.io/To-do-list-using-html-css-and-js/']
  },{
   story:'When should a move count?',
   issue:'Two gems can sit next to each other without making a match. A player needs to see why one swap works and another goes back.',
   solution:'The game checks the rows and columns after each swap. It reverses a move that makes no line of three. When a match clears, the gems above it fall and new ones fill the gaps.',
   tech:'C++ · SFML',
   label:'Move diagram · One row from the board',
   visual:'<div class="gemSteps"></div><div class="gems" aria-hidden="true"></div><p class="gemText sample" aria-live="polite"></p>',
   start(){
    options('.gemSteps',['Before','Swap','Clear'],i=>{
     const row=['aabab','aaabb','---bb'];
     $('.gems').innerHTML=[...row[i]].map(g=>'<i class="gem'+g+'"></i>').join('');
     $('.gemText').textContent=['Two pink gems sit beside each other. A third is one swap away.','Swap the blue gem with the pink gem immediately to its right. Three pink gems line up.','The three matching gems disappear. The row is ready to refill.'][i]
    })
   }
  },{
   story:'How do you make a duck fly in a terminal?',
   issue:'The Windows console draws text in a grid. The duck and the pipes have to move in those same small steps.',
   solution:'The game draws each frame with coloured characters. The up arrow lifts the duck while the pipes travel left. A collision check ends the run if the duck hits a pipe or the floor.',
   tech:'C · Windows console',
   label:'Flight diagram · Try the two positions',
   visual:'<div class="flightOptions"></div><div class="flight" aria-hidden="true"><div class="gapLine"></div><div class="flyer"></div></div><p class="flightText sample" aria-live="polite"></p>',
   start(){
    $('.flyer').append(cards[5].querySelector('.mark svg').cloneNode(true));
    options('.flightOptions',['Too low','Lift'],i=>{
     $('.flight').classList.toggle('aligned',!!i);
     $('.flightText').textContent=i?'The duck is level with the opening.':'At this height, the duck would hit the lower pipe.'
    })
   }
  },{
   story:'What else belongs in a portfolio?',
   issue:'A list of projects leaves out the things I care about away from a keyboard, from football to making videos.',
   solution:'My earlier portfolio put my interests, studies and projects alongside each other. The introduction paired my photograph with a rotating line of text. Each line introduced a different side of me.',
   tech:'React · TypeScript · CSS',
   label:'Text from the earlier site · Change the introduction',
   visual:'<div class="oldIntro"><b>Bipin Tharu.</b><p aria-live="polite"></p><button type="button">Next line</button></div>',
   start(){
    const lines=['Student. Creator. Explorer.','Exploring AI, one model at a time.','Connecting people and ideas.'];let pos=0;
    const show=()=>{$('.oldIntro p').textContent=lines[pos++%lines.length]};
    $('.oldIntro button').onclick=show;show()
   },
   demo:['Visit my earlier portfolio','https://my-portfolio-olive-rho-31.vercel.app/']
  }
 ];
 function options(selector,names,select){
  const box=$(selector);box.classList.add('tryOptions');
  function choose(i){
   Array.from(box.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));select(i)
  }
  names.forEach((name,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>choose(i);box.append(b)
  });choose(0)
 }
 let current=0,clearTour=()=>{};
 win.addEventListener('close',()=>clearTour());
 function render(i){
  clearTour();current=i;
  const card=cards[i],item=panels[i];
  win.style.setProperty('--accent',card.style.getPropertyValue('--accent'));
  $('#caseNumber').textContent='Project '+(i+1)+' of '+cards.length;
  page.innerHTML='<div class="caseHeading"><h2 id="caseTitle" tabindex="-1"></h2></div><p class="builtWith"></p>'+
   '<div class="casePreview"><div class="mini">'+item.visual+'</div><small>'+item.label+'</small></div>'+
   '<h3>'+item.story+'</h3><p>'+item.issue+'</p><h4>How it works</h4><p>'+item.solution+'</p>';
  $('.caseHeading').prepend(card.querySelector('.mark').cloneNode(true));
  $('#caseTitle').textContent=title(i);$('.builtWith').textContent=item.tech;
  if(item.demo){
   const link=document.createElement('a');link.className='caseDemo';link.href=item.demo[1];link.textContent=item.demo[0];link.target='_blank';link.rel='noopener';page.append(link)
  }
  $('#sourceCode').href=card.querySelector('a').href;
  next.textContent='Next · '+title((i+1)%cards.length);
  item.start();
  if(!win.open){
   const box=card.getBoundingClientRect();
   win.showModal();
   const bounds=win.getBoundingClientRect();
   win.style.transformOrigin=(box.x+box.width/2-bounds.x)+'px '+(box.y+box.height/2-bounds.y)+'px'
  }
  win.scrollTop=0;
  $('#caseTitle').focus({preventScroll:true});
  if(!still())page.animate([{opacity:.15,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'})
 }
 next.onclick=()=>render((current+1)%cards.length);
 cards.forEach((c,i)=>{
  c.style.setProperty('--order',i);
  const b=c.querySelector('.cardActions button');b.onclick=()=>render(i);
  c.onclick=e=>{if(!e.target.closest('a,button')&&!getSelection().toString()){b.focus({preventScroll:true});render(i)}}
 });
})();
