const $=id=>document.getElementById(id);
const catWrap=$('catWrap'), bubble=$('bubble'), toast=$('toast');
let state=JSON.parse(localStorage.getItem('catmar-state')||'{"hunger":85,"thirst":85,"energy":90,"happy":90,"sleeping":false,"sound":false}');
let toastTimer,moveTimer;
function save(){localStorage.setItem('catmar-state',JSON.stringify(state));updateStats()}
function updateStats(){[['hunger','hungerBar'],['thirst','thirstBar'],['energy','energyBar'],['happy','happyBar']].forEach(([k,id])=>$(id).style.width=Math.max(0,Math.min(100,state[k]))+'%')}
function say(msg){bubble.textContent=msg;toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1900)}
function wake(){state.sleeping=false;catWrap.classList.remove('sleeping')}
function doAction(a){
  wake();catWrap.classList.remove('walking','playing');
  switch(a){
    case 'pet':state.happy=Math.min(100,state.happy+15);say('Purr purr… I love that! 💗');break;
    case 'play':state.happy=Math.min(100,state.happy+20);state.energy=Math.max(0,state.energy-12);catWrap.classList.add('playing');say('Yay! Let’s play! 🧶');setTimeout(()=>catWrap.classList.remove('playing'),2200);break;
    case 'feed':state.hunger=Math.min(100,state.hunger+30);say('Yummy! Thank you! 🐟');break;
    case 'water':state.thirst=Math.min(100,state.thirst+30);say('Mmm, fresh water! 💧');break;
    case 'sleep':state.sleeping=true;catWrap.classList.add('sleeping');state.energy=Math.min(100,state.energy+15);say('Good night… z z z 😴');break;
    case 'home':catWrap.style.left='92%';say('Going to my cozy home… 🏠');break;
  }save()
}
document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>doAction(b.dataset.action)));
$('catWrap').addEventListener('click',()=>{if(state.sleeping){wake();say('You woke me up! Meow 😺')}else doAction('pet')});
$('callBtn').addEventListener('click',()=>{wake();catWrap.style.left='50%';catWrap.classList.add('walking');say('I’m coming! 🐾');setTimeout(()=>catWrap.classList.remove('walking'),1600)});
$('resetBtn').addEventListener('click',()=>{state={hunger:85,thirst:85,energy:90,happy:90,sleeping:false,sound:false};catWrap.style.left='50%';catWrap.classList.remove('sleeping');say('A fresh new day with you!');save()});
$('soundBtn').addEventListener('click',()=>{state.sound=!state.sound;$('soundBtn').textContent=state.sound?'🔊':'🔈';say(state.sound?'Sound enabled (demo)':'Sound muted');save()});
updateStats();
setInterval(()=>{if(!state.sleeping){state.hunger=Math.max(0,state.hunger-1);state.thirst=Math.max(0,state.thirst-1);state.energy=Math.max(0,state.energy-0.5);state.happy=Math.max(0,state.happy-0.3);if(state.hunger<25)say('I’m getting hungry… 🍗');else if(state.energy<20)say('I’m sleepy… 😴');}else state.energy=Math.min(100,state.energy+2);save()},60000);
setInterval(()=>{if(!state.sleeping&&Math.random()<.35){catWrap.classList.add('walking');catWrap.style.left=(20+Math.random()*60)+'%';setTimeout(()=>catWrap.classList.remove('walking'),1300)}},8000);
