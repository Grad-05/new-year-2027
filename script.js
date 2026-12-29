(() => {
  'use strict';
  const canvas = document.getElementById('snow');
  const snowToggle = document.getElementById('snowToggle');
  const snowLabel = document.getElementById('snowLabel');
  if (canvas) {
    const ctx = canvas.getContext('2d'); let w=0,h=0,flakes=[],enabled=true,raf=0,running=false;
    const makeFlake=()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+0.6,s:Math.random()*0.75+0.3,d:(Math.random()-.5)*.45,a:Math.random()*.5+.25});
    const resize=()=>{const dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);flakes=Array.from({length:Math.min(110,Math.max(42,Math.floor(w/10)))},makeFlake)};
    const draw=()=>{running=true;ctx.clearRect(0,0,w,h);if(enabled){for(const f of flakes){ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,247,230,${f.a})`;ctx.fill();f.y+=f.s;f.x+=f.d;if(f.y>h+5){f.y=-5;f.x=Math.random()*w}if(f.x< -5)f.x=w+5;if(f.x>w+5)f.x=-5}}raf=requestAnimationFrame(draw)};
    const start=()=>{if(!running)draw()};const stop=()=>{cancelAnimationFrame(raf);running=false};resize();start();addEventListener('resize',resize,{passive:true});
    snowToggle?.addEventListener('click',()=>{enabled=!enabled;snowToggle.setAttribute('aria-pressed',String(enabled));if(snowLabel)snowLabel.textContent=enabled?'Снегопад: вкл.':'Снегопад: выкл.'});
    document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  }
  const reveals=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target)}}),{threshold:.12});reveals.forEach((el,i)=>{el.style.transitionDelay=`${Math.min(i*90,360)}ms`;observer.observe(el)})}else reveals.forEach(el=>el.classList.add('is-visible'));
  document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{const target=document.querySelector(link.getAttribute('href'));if(target){event.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}));
  const music=document.getElementById('backgroundMusic'),musicToggle=document.getElementById('musicToggle'),musicLabel=document.getElementById('musicLabel');
  musicToggle?.addEventListener('click',async()=>{if(!music)return;if(music.paused){try{await music.play();musicToggle.setAttribute('aria-pressed','true');if(musicLabel)musicLabel.textContent='Музыка: вкл.'}catch{if(musicLabel)musicLabel.textContent='Добавьте music.mp3';musicToggle.setAttribute('aria-pressed','false')}}else{music.pause();musicToggle.setAttribute('aria-pressed','false');if(musicLabel)musicLabel.textContent='Музыка: выкл.'}});
})();
