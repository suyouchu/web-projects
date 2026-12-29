// Shared navigation for pointer, trackpad, keyboard and touch.
let page=0,swiping=false,gesture=null,consumeClick=0,wheelLock=0,wheelSum=0,wheelAt=0
const content=$('content')
const navigation=[...document.querySelectorAll('header nav button')]
function syncDock(){
 if(!page)return
 $('dockName').textContent=activeMidi?imported.name:library[song].title
 $('dockPlay').ariaLabel=mode==='listen'?'暂停':'播放'
 $('dockPlay').innerHTML=mode==='listen'?icon('pause'):'<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M6 3L21 12 6 21Z"/></svg>'
}
function setPage(next){
 const previous=page
 page=next
 if(!page)redraw()
 document.body.dataset.page=String(page)
 document.querySelector('main').inert=page!==0
 navigation.forEach((el,i)=>{
  el.classList.toggle('active',i===page)
  if(i===page)el.setAttribute('aria-current','page')
  else el.removeAttribute('aria-current')
 })
 syncDock()
 if(next!==previous)arrive(next,previous)
}
// A cut happens only once the front layer reaches all four corners.
let passage=null
function crossPage(next){
 const from=page,dir=next>from?1:-1
 const veil=document.createElement('canvas')
 veil.setAttribute('aria-hidden','true')
 veil.className='passage'
 const g=veil.getContext('2d')
 if(!g){openPage(next);return}
 document.body.append(veil)
 const w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio,1.5,1250/Math.max(w,h))
 veil.width=w*k;veil.height=h*k
 g.scale(k,k)
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 const arc=next===2,back=next===0
 const colors=arc?['#ffedbb','#ebac86','#784582','#413572','#202665','#fee7a9','#272369']:
 ['#f8d999','#213078','#ffe8b8','#283d90','#ffefc9','#263476','#f7cd83','#18265e','#ffebbe','#192258']
 const cx=w*.5,cy=h*(back?.38:.48),radius=Math.hypot(cx,Math.max(cy,h-cy))*1.13
 function edge(p,i,t){
  g.beginPath()
  if(arc){
   const y=h*(1.36-1.72*p)
   g.moveTo(0,h);g.lineTo(0,y)
   g.bezierCurveTo(w*.31,y-h*.47,w*.69,y+h*.46,w,y-h*.15)
   g.lineTo(w,h)
  }else{
   const r=p*radius
   for(let j=0;j<192;j++){
    const a=j*Math.PI/96
    const d=r*(1+.028*Math.sin(13*a+dir*t*6+i*.6)+.012*Math.sin(26*a+dir*t*12+i))
    g.lineTo(cx+d*Math.cos(a),cy+d*Math.sin(a))
   }
  }
  g.closePath()
 }
 const leave=from?[content]:[document.querySelector('.art'),document.querySelector('.player'),document.querySelector('footer')]
 const exit=leave.map((el,i)=>el.animate([{transform:'none'},{transform:'translate3d(0,'+(-dir*(90+i*18))+'vh,0) scale(.78)'}],{duration:470,delay:i*28,easing:'cubic-bezier(.56,0,.65,.4)',fill:'both'}))
 const start=performance.now()
 let id,cut=false
 function clean(){
  cancelAnimationFrame(id);veil.remove();exit.forEach(a=>a.cancel());passage=null
 }
 passage={clean,next}
 function tick(now){
  const t=Math.max(0,(now-start)/1000)
  if(t>=.425&&!cut){
   cut=true
   exit.forEach(a=>a.cancel())
   openPage(next)
   veil.style.pointerEvents='none'
  }
  if(t>=1.04||!moving()){clean();if(!cut)openPage(next);return}
  g.clearRect(0,0,w,h)
  const n=colors.length
  const first=Math.max(0,Math.floor((t-.415)/.29*(n-1)))
  for(let i=Math.min(first,n-1);i<n;i++){
   const lag=i/(n-1)
   const p=ease((t-lag*.29)/.415)
   if(!p)break
   edge(p,i,t)
   g.fillStyle=colors[i];g.fill()
  }
  if(t>.435){
   const front=ease((t-.435)/.605)
   for(const [width,tint] of [[.086,'#384888'],[.058,'#ffe6ab'],[.026,'#242e6e']]){
    edge(front+width*Math.min(1,front*12),n,t)
    g.fillStyle=tint;g.fill()
   }
   g.globalCompositeOperation='destination-out'
   edge(front,n,t)
   g.fill();g.globalCompositeOperation='source-over'
  }
  id=requestAnimationFrame(tick)
 }
 id=requestAnimationFrame(tick)
}
function visit(next){
 if(passage){
  if(passage.next===next)return
  passage.clean()
 }
 if(next!==page&&moving()&&(!modal.open||page))crossPage(next)
 else openPage(next)
}
function arrive(next,previous){
 const sign=next>previous?1:-1
 const fly=(el,y,delay=0,small=.93)=>{
  if(!el)return
  motion(el,[{translate:'0 '+sign*y+'px',scale:small,opacity:0},
   {translate:'0 '+(-sign*6)+'px',scale:1.016,opacity:1,offset:.74},
   {translate:'0 0',scale:1,opacity:1}],630,delay)
 }
 motion(navigation[next],[{scale:.68},{scale:1.17,offset:.62},{scale:1}],550)
 if(!next){
  fly(document.querySelector('.art'),innerHeight*.34,0,.28)
  fly(document.querySelector('.player'),innerHeight*.43,65)
  fly(document.querySelector('footer'),90,145)
 }else{
  fly(content.querySelector('h2'),innerHeight*.31)
  fly(content.querySelector('.catalog,.calHead'),innerHeight*.39,35)
  fly($('logs'),160,130)
  requestAnimationFrame(()=>{
   if(page!==next)return
   content.querySelectorAll('.track,.day').forEach((el,i)=>{
    if(next===1&&i<10)fly(el,110,65+i*31)
    if(next===2)fly(el,135,40+Math.floor(i/7)*36+i%7*14,.35)
   })
  })
 }
}
function openPage(next){
 if(next===0){
  if(modal.open)modal.close()
  setPage(0)
  return
 }
 if(next===page&&modal.open){content.scrollTo({top:0,behavior:moving()?'smooth':'instant'});return}
 if(next===1)songs()
 if(next===2)records()
}
function show(title,html){
 const target=title==='我的曲单'?1:title==='耳鸣日记'?2:0
 const isPage=target>0,inside=modal.open
 if(inside&&isPage!==!!page)modal.close()
 modal.classList.toggle('world',isPage)
 modal.setAttribute('aria-label',title)
 content.innerHTML='<h2>'+title+'</h2>'+html+(!isPage&&mode==='listen'?'<button class="link" onclick="modal.close();home()">立即停声</button>':'')
 if(!modal.open)isPage?modal.show():modal.showModal()
 content.scrollTop=0
 if(isPage){
  const same=target===page
  setPage(target)
  if(same)appear(content,8)
 }else{
  if(page)setPage(0)
  panelMotion(title,inside)
 }
}
modal.addEventListener('close',()=>{
 if(!modal.open&&page)setPage(0)
})
function routeBy(direction){
 const dest=page+direction
 if(dest>=0&&dest<=2)visit(dest)
}
function eligible(e){
 if(e.target.closest('.passage'))return false
 return (!modal.open||page)&&!e.target.closest('input,textarea,select,.filters,.entries,#surface,#grip,a,[contenteditable]')
}
document.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!eligible(e))return
 gesture={x:e.clientX,y:e.clientY,id:e.pointerId,area:e.target.closest('#days')?'month':'page',el:page?content:document.querySelector('.art')}
},true)
document.addEventListener('pointermove',e=>{
 if(!gesture||gesture.id!==e.pointerId)return
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y
 if(!swiping&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){gesture=null;return}
 if(Math.abs(dx)>15&&Math.abs(dx)>Math.abs(dy)*1.45)swiping=true
 if(swiping&&moving())gesture.el.style.translate=Math.max(-95,Math.min(95,dx*.32))+'px 0'
},true)
function endSwipe(e){
 if(!gesture||gesture.id!==e.pointerId)return
 const {el,x,y,area}=gesture,dx=e.clientX-x,dy=e.clientY-y
 gesture=null
 if(!swiping)return
 const from=el.style.translate
 el.style.translate=''
 swiping=false
 if(e.type==='pointercancel'){if(from)motion(el,[{translate:from},{translate:'0 0'}],220);return}
 consumeClick=performance.now()+380
 const direction=dx<0?1:-1
 if(Math.abs(dx)>Math.min(innerWidth*.16,78)&&Math.abs(dx)>Math.abs(dy)*1.35){
  if(area==='month')changeMonth(direction)
  else routeBy(direction)
 }else if(from)motion(el,[{translate:from},{translate:'0 0'}],230)
}
document.addEventListener('pointerup',endSwipe,true)
document.addEventListener('pointercancel',endSwipe,true)
document.addEventListener('click',e=>{
 if(e.detail&&performance.now()<consumeClick){e.preventDefault();e.stopImmediatePropagation();consumeClick=0}
},true)
document.addEventListener('pointerdown',()=>{consumeClick=0},true)
document.addEventListener('wheel',e=>{
 if(e.ctrlKey||!eligible(e))return
 const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey
 let delta=(horizontal&&e.deltaX?e.deltaX:e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
 if(!delta)return
 if(page&&!horizontal){
  if(e.target.closest('#days')&&Math.abs(e.deltaY)>=50&&content.scrollHeight<=content.clientHeight+1){
   e.preventDefault()
   if(performance.now()>wheelLock){changeMonth(Math.sign(delta));wheelLock=performance.now()+520}
   return
  }
  if(e.target.closest('#content')&&content.scrollHeight>content.clientHeight+1){
   if(delta<0&&content.scrollTop>1||delta>0&&content.scrollTop+content.clientHeight<content.scrollHeight-2){wheelAt=performance.now();wheelSum=0;return}
   if(performance.now()-wheelAt<180){wheelAt=performance.now();return}
  }
 }
 if(e.cancelable)e.preventDefault()
 const now=performance.now()
 if(now<wheelLock){wheelAt=now;return}
 if(now-wheelAt>200||Math.sign(delta)!==Math.sign(wheelSum))wheelSum=0
 wheelAt=now;wheelSum+=delta
 if(Math.abs(wheelSum)<65)return
 wheelLock=now+850;wheelSum=0
 if(e.target.closest('#days')&&horizontal)changeMonth(Math.sign(delta))
 else routeBy(Math.sign(delta))
},{passive:false})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&page){visit(0);return}
 if(!eligible(e)||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();routeBy(e.key==='ArrowRight'?1:-1)}
})
new ResizeObserver(sizeScene).observe(backdrop)
initSky()
home()
sizeScene()
setPage(0)
