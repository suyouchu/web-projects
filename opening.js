(()=>{ 
  const opening=document.getElementById('opening'),canvas=document.getElementById('openingCanvas'),enter=document.getElementById('openingEnter'),cow=document.getElementById('openingCow'),profile=document.getElementById('openingProfile'),save=document.getElementById('profileSave'),skip=document.getElementById('profileSkip'),bar=document.getElementById('openingProgressBar'),hint=document.getElementById('openingHint');
  if(!opening||!canvas||!enter||!profile)return;
  const ctx=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),INTRO_MS=reduced.matches?2200:16000;
  let width=0,height=0,dpr=1,raf=0,started=performance.now(),mode='intro',done=false,down=null,lastTrail=0;
  const pointer={x:-999,y:-999,active:false},sparks=[],rings=[],profileState={};
  const rand=(seed)=>{const x=Math.sin(seed*12.9898)*43758.5453;return x-Math.floor(x)};
  function resize(){dpr=Math.min(devicePixelRatio||1,1.6);width=innerWidth;height=innerHeight;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}
  function addTrail(x,y){const now=performance.now();if(now-lastTrail<32)return;lastTrail=now;for(let i=0;i<2;i++){const a=rand(now+i)*Math.PI*2;const speed=.25+rand(now+i+7)*.8;sparks.push({x:x+(rand(i+now)-.5)*8,y:y+(rand(i+now+4)-.5)*8,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-.12,size:.8+rand(i+now+11)*2.2,life:420+rand(i+now+14)*440,t:now})}}
  function addBurst(x,y,count=28){const now=performance.now();rings.push({x,y,t:now,life:1250});for(let i=0;i<count;i++){const a=Math.PI*2*i/count+rand(i+Math.floor(x))*0.4;const speed=1.1+rand(i+Math.floor(y))*3.3;sparks.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,size:1.4+rand(i+9)*3.5,life:650+rand(i+3)*1000,t:now})}}
  function seed(){for(let i=0;i<86;i++)sparks.push({x:rand(i+2)*width,y:rand(i+61)*height,vx:0,vy:0,size:i%11===0?2.8:1+rand(i)*1.8,life:1e9,t:0})}
  function draw(now){
    ctx.clearRect(0,0,width,height);const mx=pointer.active?(pointer.x/width-.5):0,my=pointer.active?(pointer.y/height-.5):0;
    ctx.save();for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];let alpha=.3+.25*Math.sin(now/700+i);if(s.t){const age=now-s.t;s.x+=s.vx;s.y+=s.vy;s.vx*=.985;s.vy=s.vy*.985+.012;alpha=Math.max(0,1-age/s.life);if(alpha<=0){sparks.splice(i,1);continue}}ctx.globalAlpha=alpha;const px=s.x+mx*(i%5-2)*7,py=s.y+my*(i%7-3)*5;ctx.fillStyle=i%4===0?'#fff0b4':'#ffffff';ctx.beginPath();ctx.arc(px,py,s.size,0,Math.PI*2);ctx.fill()}ctx.restore();
    for(let i=rings.length-1;i>=0;i--){const r=rings[i],age=now-r.t;if(age>r.life){rings.splice(i,1);continue}const p=age/r.life;ctx.globalAlpha=(1-p)*.72;ctx.strokeStyle=p<.5?'#ffe79a':'#ffb7c4';ctx.lineWidth=1.25;ctx.beginPath();ctx.arc(r.x,r.y,p*Math.min(width,height)*.5,0,Math.PI*2);ctx.stroke();for(let n=0;n<10;n++){const a=n*Math.PI*.2+p*2;const rr=p*Math.min(width,height)*.5;ctx.fillStyle=n%2?'#ffe79a':'#ffb7c4';ctx.beginPath();ctx.arc(r.x+Math.cos(a)*rr,r.y+Math.sin(a)*rr,2.3*(1-p),0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}
    if(!done)raf=requestAnimationFrame(draw);
  }
  function updateParallax(e){pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true;const mx=e.clientX/width-.5,my=e.clientY/height-.5;opening.style.setProperty('--px',(mx*18).toFixed(2)+'px');opening.style.setProperty('--py',(my*12).toFixed(2)+'px');opening.style.setProperty('--cx',(mx*10).toFixed(2)+'px');opening.style.setProperty('--cy',(my*7).toFixed(2)+'px');if(mode==='intro')addTrail(e.clientX,e.clientY)}
  function showProfile(withBurst=true){if(mode!=='intro'||done)return;mode='profile';if(withBurst){opening.classList.add('is-burst');const rect=cow.getBoundingClientRect();addBurst(rect.left+rect.width/2,rect.top+rect.height/2,42);setTimeout(()=>opening.classList.remove('is-burst'),1450)}bar.style.width='100%';hint.textContent='把此刻的声音留下来，给小牛一个陪伴线索';setTimeout(()=>opening.classList.add('profile-mode'),withBurst?560:140)}
  function finish(after){if(done)return;done=true;opening.classList.add('is-leaving');setTimeout(()=>{opening.classList.add('is-gone');opening.setAttribute('aria-hidden','true');if(typeof after==='function')after()},980)}
  function enterProfile(e){if(e)e.stopPropagation();showProfile(true)}
  function choose(button){const group=button.closest('[data-profile-group]');if(!group)return;group.querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',String(b===button))});profileState[group.dataset.profileGroup]=button.dataset.value}
  function dayKey(date){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')}
  function saveDiaryEntry(){
    const now=new Date(),impact=profileState.impact||'未记录',sound=profileState.sound||'未记录',side=profileState.side||'未记录';
    const decal=/很困扰/.test(impact)?5:/有些困扰/.test(impact)?1:/轻微/.test(impact)?0:4;
    const entry={day:dayKey(now),time:now.toTimeString().slice(0,8),content:'声音　'+sound+'\n位置　'+side+'\n困扰　'+impact,decal,memo:'开屏档案 · 今天的第一条记录'};
    try{
      const list=JSON.parse(localStorage.getItem('moo-log')||'[]');
      list.unshift(entry);
      localStorage.setItem('moo-log',JSON.stringify(list.slice(0,100)));
    }catch{}
    window.dispatchEvent(new CustomEvent('moo:log-updated',{detail:entry}));
  }
  function saveProfile(){
    const savedAt=new Date().toISOString();
    try{localStorage.setItem('tinnitusProfile',JSON.stringify({...profileState,savedAt}))}catch{}
    saveDiaryEntry();
    save.querySelector('span').textContent='已记录，打开耳鸣日记';
    opening.classList.add('profile-saved');
    setTimeout(()=>finish(()=>{if(typeof records==='function')records()}),620)
  }
  function tick(now){if(mode==='intro'){const progress=Math.min(1,(now-started)/INTRO_MS);bar.style.width=(progress*100).toFixed(1)+'%';if(progress>=1)showProfile(false)}}
  enter.addEventListener('click',enterProfile);cow?.addEventListener('click',enterProfile);save?.addEventListener('click',saveProfile);skip?.addEventListener('click',finish);
  profile.querySelectorAll('[data-profile-group] button').forEach(button=>button.addEventListener('click',()=>choose(button)));
  opening.addEventListener('pointermove',updateParallax);opening.addEventListener('pointerleave',()=>{pointer.active=false});
  opening.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};addBurst(e.clientX,e.clientY,10)});
  opening.addEventListener('pointerup',e=>{if(!down)return;const travel=Math.hypot(e.clientX-down.x,e.clientY-down.y);if(travel<18&&e.target===opening&&mode==='intro')showProfile(true);down=null});
  document.addEventListener('keydown',e=>{if(done)return;if(e.key==='Escape'){finish();return}if((e.key==='Enter'||e.key===' ')&&mode==='intro'){e.preventDefault();showProfile(true)}});
  addEventListener('resize',resize);resize();seed();const loop=(now)=>{tick(now);if(!done)requestAnimationFrame(loop)};requestAnimationFrame(loop);raf=requestAnimationFrame(draw);
})();