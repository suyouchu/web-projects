(()=>{ 
  const opening=document.getElementById('opening'),canvas=document.getElementById('openingCanvas'),enter=document.getElementById('openingEnter');
  if(!opening||!canvas)return;
  const ctx=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let width=0,height=0,dpr=1,raf=0,started=performance.now(),done=false,down=null;
  const pointer={x:-999,y:-999,active:false},sparks=[],rings=[];
  const rand=(seed)=>{const x=Math.sin(seed*12.9898)*43758.5453;return x-Math.floor(x)};
  function resize(){dpr=Math.min(devicePixelRatio||1,1.6);width=innerWidth;height=innerHeight;canvas.width=width*dpr;canvas.height=height*dpr;canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}
  function addBurst(x,y,count=14){rings.push({x,y,t:performance.now(),life:1100});for(let i=0;i<count;i++){const a=Math.PI*2*i/count+rand(i+Math.floor(x))*0.4;const speed=1.1+rand(i+Math.floor(y))*2.3;sparks.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,size:1.4+rand(i+9)*3.5,life:600+rand(i+3)*700,t:performance.now()})}}
  function seed(){for(let i=0;i<74;i++)sparks.push({x:rand(i+2)*width,y:rand(i+61)*height,vx:0,vy:0,size:i%11===0?2.8:1+rand(i)*1.8,life:1e9,t:0})}
  function draw(now){
    ctx.clearRect(0,0,width,height);const mx=pointer.active?(pointer.x/width-.5):0,my=pointer.active?(pointer.y/height-.5):0;
    ctx.save();for(let i=0;i<sparks.length;i++){const s=sparks[i];if(s.t){const age=now-s.t;s.x+=s.vx;s.y+=s.vy;s.vx*=.985;s.vy*=.985;s.vy+=.012;const alpha=Math.max(0,1-age/s.life);ctx.globalAlpha=alpha;if(alpha<=0){sparks.splice(i--,1);continue}}else{ctx.globalAlpha=.3+.25*Math.sin(now/700+i)}const px=s.x+mx*(i%5-2)*7,py=s.y+my*(i%7-3)*5;ctx.fillStyle=i%4===0?'#fff0b4':'#ffffff';ctx.beginPath();ctx.arc(px,py,s.size,0,Math.PI*2);ctx.fill()}ctx.restore();
    for(let i=rings.length-1;i>=0;i--){const r=rings[i],age=now-r.t;if(age>r.life){rings.splice(i,1);continue}const p=age/r.life;ctx.globalAlpha=(1-p)*.68;ctx.strokeStyle='#ffe79a';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(r.x,r.y,p*Math.min(width,height)*.42,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}
    if(!done&&performance.now()-started<6500)raf=requestAnimationFrame(draw);else if(!done)finish();
  }
  function finish(){if(done)return;done=true;opening.classList.add('is-leaving');setTimeout(()=>{opening.classList.add('is-gone');opening.setAttribute('aria-hidden','true')},850)}
  function enterNow(e){if(e)e.stopPropagation();addBurst(width/2,height*.43,26);finish()}
  enter.addEventListener('click',enterNow);
  opening.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true;opening.style.setProperty('--mx',((e.clientX/width-.5)*18).toFixed(2)+'px');opening.style.setProperty('--my',((e.clientY/height-.5)*12).toFixed(2)+'px')});
  opening.addEventListener('pointerleave',()=>{pointer.active=false});
  opening.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()};addBurst(e.clientX,e.clientY,12)});
  opening.addEventListener('pointerup',e=>{if(!down)return;const travel=Math.hypot(e.clientX-down.x,e.clientY-down.y);if(travel<18&&!e.target.closest('#openingEnter'))enterNow(e);down=null});
  opening.addEventListener('dblclick',enterNow);
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!done){e.preventDefault();enterNow()}});
  addEventListener('resize',resize);resize();seed();raf=requestAnimationFrame(draw);setTimeout(()=>{if(!done)finish()},reduced.matches?1200:6500);
})();