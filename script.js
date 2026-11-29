/* ====== EDIT THIS PART ====== */
const CONFIG = {
  title: "Zenaaa Cutieee:>",
  subtitle: "made by @simon baliw",
  to: "Dear [Zenaa Toyo],",
  letter: [
    "I don't know how to say this perfectly, so I made you a little corner of the internet instead.",
    "Thank you for every smile, every random talk, and every moment that made my days softer and brighter. You make ordinary things feel special.",
    "I hope this makes you smile, even just a little. I'm really lucky to have you.",
    
  ],
  from: "From, [Simon Cute] 💕",
  // Put your photos inside the "photos" folder and list them here.
  photos: [
    { src: "photos/1.jpg", caption: "" },
    { src: "photos/2.jpg", caption: "" },
    { src: "photos/3.jpg", caption: "" },
    { src: "photos/4.jpg", caption: "" },
    { src: "photos/5.jpg", caption: "" },
    { src: "photos/6.jpg", caption: "" }
  ]
};
/* ============================ */

const $=id=>document.getElementById(id);
$('title').textContent=CONFIG.title; $('sub').textContent=CONFIG.subtitle;

// floating hearts
const H=['💗','💕','🌸','💖','🎀','✨','🌷'];
function spawn(){
  const e=document.createElement('div');e.className='heart';e.textContent=H[Math.random()*H.length|0];
  e.style.left=Math.random()*100+'vw';e.style.fontSize=(14+Math.random()*20)+'px';
  e.style.setProperty('--dx',(Math.random()*80-40)+'px');e.style.setProperty('--r',(Math.random()*60-30)+'deg');
  e.style.animationDuration=(7+Math.random()*7)+'s';
  $('hearts').appendChild(e);setTimeout(()=>e.remove(),15000);
}
setInterval(spawn,900);for(let i=0;i<6;i++)setTimeout(spawn,i*250);

// burst on tap
function burst(x,y){
  for(let i=0;i<8;i++){
    const p=document.createElement('div');p.className='pop';p.textContent=H[i%H.length];
    p.style.left=x+'px';p.style.top=y+'px';
    const a=i/8*Math.PI*2,d=50+Math.random()*40;
    p.style.setProperty('--x',Math.cos(a)*d+'px');p.style.setProperty('--y',Math.sin(a)*d+'px');
    document.body.appendChild(p);setTimeout(()=>p.remove(),900);
  }
}
document.addEventListener('pointerdown',e=>{if(e.target.closest('button,.card'))burst(e.clientX,e.clientY)});

// letter
const inner=$('paperInner');
inner.innerHTML='<p class="to"></p>'+CONFIG.letter.map(()=>'<p></p>').join('')+'<p class="sign"></p>';
const ps=[...inner.querySelectorAll('p')];
ps[0].textContent=CONFIG.to;
CONFIG.letter.forEach((t,i)=>ps[i+1].textContent=t);
ps[ps.length-1].textContent=CONFIG.from;
$('env').addEventListener('click',()=>{
  const env=$('env');
  if(env.classList.contains('open'))return;
  env.classList.add('open');$('hint').textContent='💌 read me slowly';
  setTimeout(()=>{$('paper').classList.add('show')},500);
});

// gallery
const grid=$('grid');
CONFIG.photos.forEach((p,i)=>{
  const b=document.createElement('button');b.className='card reveal';
  b.style.setProperty('--tilt',((i%2?1:-1)*(1+Math.random()*2))+'deg');
  b.innerHTML='<div class="ph"><img alt="" loading="lazy"></div><span></span>';
  b.querySelector('span').textContent=p.caption;
  const img=b.querySelector('img');
  img.alt=p.caption;
  img.onerror=()=>{img.remove();b.querySelector('.ph').textContent='🌸'};
  img.src=p.src;
  b.onclick=()=>openLB(p);
  grid.appendChild(b);
});
function openLB(p){
  const m=$('lbMedia');m.innerHTML='';
  const img=new Image();img.alt=p.caption;
  img.onload=()=>{m.innerHTML='';m.appendChild(img)};
  img.onerror=()=>{m.innerHTML='<div class="ph">🌸</div>'};
  img.src=p.src;
  $('lbCap').textContent=p.caption;$('lb').classList.add('on');
}
$('lb').onclick=()=>$('lb').classList.remove('on');
addEventListener('keydown',e=>{if(e.key==='Escape')$('lb').classList.remove('on')});

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.12+'s';io.observe(el)});
