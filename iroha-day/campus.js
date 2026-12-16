'use strict';
const $=s=>document.querySelector(s);
const stage=$('#stage'),modal=$('dialog'),panel=$('#panel'),scene=$('#scenery');
const icon=n=>`<svg aria-hidden="true"><use href="#${n}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {t,refresh:translate,select:languageSelect}=CampusText;
const copy=(key,...args)=>'<span data-copy="'+esc(JSON.stringify([key,...args]))+'">'+esc(t(key,...args))+'</span>';
const plain=value=>'<span data-original>'+esc(value)+'</span>';
const statusMessage=msg=>{
 const split=/^(.+?。)(（[A-Z0-9 ·]+）)$/.exec(msg);
 return split?copy(split[1])+esc(split[2]):copy(msg);
};
const btn=(a,t,c='primary',i='arrow')=>`<button type="button" class="${c}" data-act="${a}">${t}${i?icon(i):''}</button>`;
const round=(a,n,t)=>`<button type="button" class="round" data-act="${a}" aria-label="${t}" title="${t}">${icon(n)}</button>`;
const assets={gate:'art/gate.webp',campus:'art/campus.webp',desk:'art/desk.webp',board:'art/board.webp',invite:'art/invite.webp',register:'art/register.webp',schedule:'art/schedule.webp',cake:'assets/cake.png',cream:'assets/cream.png',soda:'assets/soda.png'};
const schoolOrigin='https://iroha-day-2027-campus.limitlessray128.chatgpt.site';
const direct=location.origin===schoolOrigin||(/^localhost$|^127\.0\.0\.1$/.test(location.hostname)&&location.pathname.startsWith('/student/'));
const endpoint=direct?'/api/campus':schoolOrigin+'/api/campus';
const alternate=direct?'https://suyouchu.github.io/web-projects/iroha-day/?v=35':schoolOrigin+'/student/?v=35';
const alternateLink=`<a class="link" target="_blank" rel="noopener noreferrer" href="${alternate}">${direct?'打开 GitHub 入口':'打开学生直连入口'}</a>`;
const key='iroha:campus:v2';
const makeCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
let code=makeCode(),db={tickets:[],works:{},seats:[],id:'新生待注册'},canSave=true,skew=0,synced=false,revision=0;
const name=()=>esc(db.student?.name||'新同学');
const beikou=['','捧花眨眼','提篮寻宝','抱着爱心','挥爪欢迎','紧张冒汗','举爪欢呼','抱枕小憩'];
const tigerPic=n=>`<img class="tigerPic" src="art/beikou${n}.webp" alt="贝扣${beikou[n]}" width="1254" height="1254">`;
const tip=(n,copy)=>`<div class="guideHead">${tigerPic(n)}<p>${copy}</p></div>`;
let toastTimer;
function toast(s,suffix=''){
 const el=$('#status');(modal.open?modal:document.body).append(el);
 el.innerHTML=statusMessage(s)+(suffix?' '+copy(suffix):'');el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true;document.body.append(el)},3400)
}
function save(){
 if(!db.student)return;
 try{localStorage.setItem(key,JSON.stringify({code,last:db.last,student:db.student,id:db.id,pending:!!db.pending}));canSave=true}
 catch{canSave=false;toast(db.pending?'此浏览器无法保存草稿，请不要关闭页面。':'请保管好转校码，本浏览器无法保存登录。')}
}
class ConnectionError extends Error{}
let connectionIssue='';
function connectionNotice(){
 for(const el of document.querySelectorAll('[data-connection]')){
 el.hidden=synced||!connectionIssue;
 if(el.hidden){el.replaceChildren();continue}
 const draft=db.pending?copy(canSave?'学生证草稿已保存在本机。':'草稿仅保留在当前页面。')+' '+copy('可先逛校园，恢复连接后会自动办理。')+' ':'';
 el.innerHTML=`<p> ${statusMessage(connectionIssue)} ${draft}预约和提交需联网确认。</p><div>${btn('sync','重新连接','link','')}${alternateLink}<a class="link" href="${formEndpoint}" target="_blank" rel="noreferrer">检测连接</a></div><small>已办证的同学换入口时，请用转校码找回学籍。</small>`;translate(el)
 }
}
const reconnectBox='<aside data-connection class="connection" role="status" hidden></aside>';
function connectionFailed(e){
 synced=false;connectionIssue=e.message;paintSeats();connectionNotice()
}
// Some embedded browsers can open the school but fail to send a Fetch request.
// All transports use HTTPS POST bodies. Neither photos nor personal fields go in URLs.
const formEndpoint=direct?'/admission':schoolOrigin+'/admission';
const transportKey='iroha:connection:v1';
let preferred=direct?'xhr':'fetch',reconnecting=null;
try{
 const saved=sessionStorage.getItem(transportKey);
 if(saved==='fetch'||saved==='xhr'||(saved==='form'&&direct))preferred=saved
}catch{}
async function fetchRecord(payload){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
 try{
  const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:payload,signal:ctrl.signal,credentials:'omit',cache:'no-store'});
  return [r.status,await r.text()]
 }finally{clearTimeout(timer)}
}
function sendRecord(payload){
 return new Promise((resolve,reject)=>{
  const xhr=new XMLHttpRequest();
  xhr.open('POST',formEndpoint,true);
  xhr.timeout=12000;
  xhr.setRequestHeader('Content-Type','application/x-www-form-urlencoded;charset=UTF-8');
  xhr.onload=()=>resolve([xhr.status,xhr.responseText]);
  xhr.onerror=xhr.onabort=()=>reject(Error('network'));
  xhr.ontimeout=()=>reject(Error('timeout'));
  xhr.send('record='+encodeURIComponent(payload))
 })
}
function nativeRecord(payload){
 return new Promise((resolve,reject)=>{
  const frame=document.createElement('iframe'),form=document.createElement('form'),field=document.createElement('input');
  frame.hidden=form.hidden=true;
  frame.name='admission'+makeCode();
  frame.title=t('校务处回执');
  form.action='/admission';form.method='post';form.target=frame.name;
  field.name='record';field.value=payload;field.type='hidden';form.append(field);
  const end=(err,value)=>{clearTimeout(timer);frame.onload=null;form.remove();frame.remove();if(err)reject(err);else resolve(value)};
  const timer=setTimeout(()=>end(Error('timeout')),12000);
  frame.onload=()=>{
   try{
    const doc=frame.contentDocument;
    if(!doc)return end(Error('network'));
    if(doc.URL==='about:blank')return;
    end(null,[200,doc.body.textContent])
   }catch(e){end(e)}
  };
  document.body.append(frame,form);
  try{form.submit()}catch(e){end(e)}
 })
}
async function call(action,body={},token=code){
 const payload=JSON.stringify({action,...body,code:token});
 const safe=['sync','seats','register','album'].includes(action);
 const ways=[...new Set([preferred,'xhr','fetch',...(direct?['form']:[])])];
 const failures=[];
 for(const method of ways){
  let status=0,raw,data;
  try{
   [status,raw]=await ({xhr:sendRecord,form:nativeRecord,fetch:fetchRecord})[method](payload);
   data=JSON.parse(raw);
   if(!status||!data||typeof data!=='object'||(!data.error&&!['seats','album','erase'].includes(action)&&(!data.student||!data.id)))throw Error('format')
  }catch(err){
   failures.push(method[0].toUpperCase()+(method==='form'?'M':'')+(status||(['timeout','AbortError'].includes(err.message)||err.name==='AbortError'?'T':'0')));
   if(!safe||navigator.onLine===false)break;
   continue
  }
  preferred=method;
  try{sessionStorage.setItem(transportKey,method)}catch{}
  if(status<200||status>=300||data.error)throw Error(data.error||'暂时无法同步，请重试。');
  return data
 }
 const reason=navigator.onLine===false?'当前设备已离线。':'未能收到校务处回执。';
 throw new ConnectionError(reason+'（'+failures.join(' · ')+'）')
}
function applyState(data,token=code,photo=db.student?.photo||''){
 const {works,student,...state}=data;
 if(!student)throw Error('请重新输入转校码。');
 code=token;skew=data.now-Date.now();synced=true;connectionIssue='';
 db={...state,last:db.last,works,student:{...student,photo},gift:works.gift,entry:works.entry,note:works.note?.value||''};
 save();checkPost();paintSeats();connectionNotice()
}
let writing=false;
function refresh(silent=false){
 if(!db.student||writing)return;
 if(reconnecting&&reconnecting.token===code&&reconnecting.seq===revision)return reconnecting.promise;
 const token=code,promise=refreshNow(silent);
 reconnecting={token,promise,seq:revision};
 promise.finally(()=>{if(reconnecting?.promise===promise)reconnecting=null});
 return promise
}
async function refreshNow(silent){
 if(!db.student||writing)return;
 const seq=++revision,wasDraft=!!db.pending;
 try{
 const {name,subject,club}=db.student;
 const data=wasDraft?await call('register',{name,subject,club,createOnly:true}):await call('sync');
 if(seq===revision){
 const prevGift=db.gift?.status,prevEntry=db.entry?.status,prevTickets=JSON.stringify(db.tickets);
 applyState(data);
 if(wasDraft){
  if(screen==='issued')drawCard();
  if(modal.open&&$('#pendingTransfer'))transfer();
  toast('已连上校务处，学生证办理成功。')
 }
 if(modal.open&&panel.dataset.heading==='我的预约'&&($('#panel [data-connection]')||prevTickets!==JSON.stringify(db.tickets)))records();
 if(modal.open&&panel.dataset.heading==='值日生手册 · 进阶礼'&&!$('#gift')&&prevGift!==db.gift?.status)gift();
 if(!silent&&!wasDraft)toast('已同步最新记录。');
 else if(prevGift&&prevGift!==db.gift?.status)toast('进阶礼有新结果，请查看值日生手册。');
 else if(prevEntry&&prevEntry!==db.entry?.status)toast('申报材料有新结果，请查看学园信箱。')
 }
 }catch(e){
 if(seq===revision){connectionFailed(e);if(!silent)toast(e.message)}
 }
}
async function change(action,body,onDone,photo){
 if(db.pending&&action!=='register')return toast('学生证尚未同步，本次操作未提交。请重新连接后再试。')
 if(writing)return;writing=true;revision++;
 const currentScreen=screen,title=$('#title'),form=modal.open?panel:stage;
 const buttons=[...form.querySelectorAll('button:not(:disabled)')];buttons.forEach(x=>x.disabled=true);
 let done=false;
 try{
 const state=await call(action,action==='register'&&!db.student?{...body,createOnly:true}:body);applyState(state,code,photo);done=true
 }catch(e){
 if(e instanceof ConnectionError){
  connectionFailed(e);
  if(action==='register'&&(!db.student||db.pending)&&screen===currentScreen){
   db={...db,student:{...body,photo},id:'待联网确认',pending:true};
   save();issued();return
  }
  if(action==='register'&&$('#photoMsg'))$('#photoMsg').innerHTML=copy('修改尚未确认，请重新连接后再提交。');
  toast(e.message,(action==='book'?'预约结果未知，请先查看「我的预约」。':'未收到确认，请重连后核对。'))
 }else toast(e.message)
 }
 finally{writing=false;buttons.forEach(x=>x.disabled=false);paintSeats()}
 if(done&&screen===currentScreen&&title===$('#title'))onDone?.();
 if(!done&&db.student)refresh(true)
}
function submitWork(kind,content,done){return change('submit',{kind,content},done)}
const prettyCode=()=>code.toUpperCase().match(/.{4}/g).join('-');
function transfer(){
 if(db.pending){
 pop('TRANSFER','学生证等待同步',`<div id="pendingTransfer">${tip(7,'办证资料还在本机，连上校务处后就能领取转校码。')}${reconnectBox}</div>`);
 connectionNotice();return
 }
 pop('TRANSFER','转校手续',`${tip(4,'我是贝扣。用转校码就能在另一台设备上找回学生证、预约和申报记录。照片只留在原设备。')}
 ${db.student?`<details><summary>查看我的转校码</summary><code class="transfer">${prettyCode()}</code>${btn('copy','复制转校码','link','')}<p class="notice">持码者可以查看和修改个人记录，请勿截图公开。</p></details>`:''}
 <form id="transfer"><label>在此输入已有的转校码<input id="pin" required maxlength="56" placeholder="粘贴转校码" autocomplete="off" spellcheck="false"></label><button class="primary">找回学籍</button></form>
 <div id="transferProblem" class="connection" role="alert" hidden></div>
 ${db.student?`<hr><p class="fine">退出前请先保存转校码，退出后会清除本机照片。</p>${btn('signout','退出当前学籍','link','')}`:''}`);
 $('#transfer').onsubmit=async e=>{
 e.preventDefault();
 const token=$('#pin').value.trim().replace(/[-\s]/g,'').toLowerCase();
 if(!/^[0-9a-f]{32}$/.test(token))return toast('请输入完整的 32 位转校码。');
 if(db.student&&token!==code&&!confirm(t('将切换学籍并清除当前设备上的照片，请先保管好原转校码。')))return;
 const form=e.target;form.querySelector('button').disabled=true;
 try{const data=await call('sync',{},token);if(!form.isConnected||!modal.open)return;
 revision++;applyState(data,token,token===code?db.student?.photo||'':'');home();toast(t('欢迎回来，{0}！',db.student.name))}
 catch(err){
 if(form.isConnected){
 const box=$('#transferProblem');box.hidden=false;
 box.innerHTML=`<p>${statusMessage(err.message)}</p>${err instanceof ConnectionError?alternateLink:''}`;translate(box)
 }
 }finally{form.querySelector('button').disabled=false}
 }
}
async function copyCode(){try{await navigator.clipboard.writeText(prettyCode());toast('转校码已复制，请妥善保管。')}catch{toast('请长按上方转校码复制。')}}
function signout(){if(!confirm(t('已保存转校码？本机学籍与照片将移除，云端记录仍保留。')))return;try{localStorage.removeItem(key)}catch{}location.reload()}

function pop(tag,title,content,style=''){
 if(modal.contains($('#status')))document.body.append($('#status'));
 modal.className=style;
 panel.dataset.heading=title;
 $('#sectionName').innerHTML=icon('bloom')+' '+tag;
 panel.innerHTML=`<h2 tabindex="-1" id="title">${title}</h2>${content}`;
 translate(panel);
 if(!modal.open)modal.showModal();
 $('#title').focus({preventScroll:true});modal.scrollTop=0;
}
function close(){if(modal.open)modal.close()}
$('#closeDialog').onclick=close;
$('#panelLang').innerHTML=languageSelect();
CampusText.activate();
function setLanguage(value){
 CampusText.activate(value);
 for(const el of document.querySelectorAll('input,textarea'))el.setCustomValidity('');
 if(screen==='table')paintSeats();
 if(screen==='card'||screen==='issued')drawCard();
 syncMusic();
}
document.addEventListener('change',event=>{
 if(event.target.matches('.language')){
  setLanguage(event.target.value);
  if(screen==='intro'&&!modal.open){
   clearTimeout(chapterTimer);
   chapterTimer=setTimeout(()=>{if(!modal.open)intro(introIndex+1)},5200);
  }
 }
});
document.addEventListener('focusin',e=>{
 if(e.target.matches('nav .language')&&screen==='intro')clearTimeout(chapterTimer);
});
document.addEventListener('focusout',e=>{
 if(e.target.matches('nav .language')&&screen==='intro'&&!modal.open){
  clearTimeout(chapterTimer);chapterTimer=setTimeout(()=>{if(!modal.open)intro(introIndex+1)},5200);
 }
});
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}};
let screen='',pending,chapterTimer;
const music=$('#bgm'), track='ILLIT《Magnetic》· 校园纯音乐版';
music.volume=.72;
const noMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#flurry').innerHTML=Array.from({length:16},(_,i)=>`<i style="left:${(i*29)%109}%;animation-delay:-${i*2.855}s;animation-duration:${9+(i*7)%10}s;scale:${.52+i%5*.15}"></i>`).join('');
function toolbar(){
 $('nav').innerHTML=(screen==='intro'?btn('skip','跳过序章','pill','skip'):'')+
 languageSelect()+
 (db.student&&screen!=='intro'?round('mail','mail','学园信箱'):'')+
 round('sound','muted','播放音乐')+round('map','menu','学园手册');
 translate($('nav'));syncMusic();
 $('nav [data-act=mail]')?.classList.toggle('dot',unlocked()&&!db.opened);
}
function syncMusic(){
 const b=$('nav [data-act=sound]');
 if(!b)return;
 b.title=t(music.paused?'播放 {0}':'暂停 {0}',t(track));
 b.setAttribute('aria-label',b.title);
 b.querySelector('use').setAttribute('href',music.paused?'#muted':'#music');
}
for(const event of ['play','pause','ended','error'])music.addEventListener(event,syncMusic);
async function play(){
 if(!music.paused){music.pause();return}
 if(music.error)music.load();
 try{
  await music.play();
  if(!music.paused)toast(track);
 }catch(err){
  if(err.name!=='AbortError')toast('音乐暂时无法播放，请稍后再试。');
  syncMusic();
 }
}
function render(where,bg,html){
 if(where==='intro'&&introIndex===0){const letter=new Image();letter.src=assets.invite}
 close();clearTimeout(pending);clearTimeout(chapterTimer);stage.classList.remove('leaving');
 screen=where;document.body.dataset.scene=where;
 scene.style.backgroundImage=`url("${assets[bg]}")`;
 stage.innerHTML=html;translate(stage);stage.scrollTop=0;stage.focus({preventScroll:true});toolbar();
 connectionNotice();
 if(db.student&&['campus','board','room','home'].includes(where)){db.last=where;save()}
}
function fade(fn){
 clearTimeout(pending);clearTimeout(chapterTimer);
 if(noMotion){fn();return}
 stage.classList.add('leaving');pending=setTimeout(fn,470);
}
function dialogue(speaker,copy,next,act,idx=0,total=0){
 return `<button class="talk" data-act="${act}">
 <span class="portrait">${tigerPic(total?[4,3,2][idx]:4)}</span>
 <span class="label">${speaker}</span>
 <span class="words">${copy}</span>
 <span class="foot"><span class="steps">${Array.from({length:total},(_,i)=>`<i class="${i===idx?'on':''}"></i>`).join('')}</span><span>${next} <em>▶</em></span></span></button>`;
}
const prologue=[
 '我是贝扣，听见上课铃了吗？<br>伊利特学园里，连发呆都要记学分。',
 '可今年冬天，大家想偷偷办一场生日会。<br>寿星是你未来的同班同学，<b class="birthdayName">IROHA</b>。',
 '把一整天送给她，能得几分呢？<br>先别急着回答。看，校门口有一封给你的信。'
];
let introIndex=0;
function intro(i=0){
 introIndex=i;
 if(i===3)return fade(invite);
 render('intro','gate',dialogue('贝扣',prologue[i],i===2?'拆开来信':'继续','next',i,3));
 chapterTimer=setTimeout(()=>{if(!modal.open)intro(i+1)},5200);
}
function invite(){
 const nextImage=new Image();nextImage.src=assets.campus;
 render('invite','gate',`<button class="envelope" data-act="enter">
 <span class="sheet"><img src="${assets.invite}" width="1672" height="941" alt="伊利特学园入学通知书，2027年1月29日至2月2日，上海。"><span>${esc(db.id)}</span><b ${db.student?'data-original':''}>${name()}</b></span>
 <span class="noticeCaption"><strong>欢迎加入 IROHA 生日班！</strong><span>上海 · 2027.01.29 — 02.02</span></span>
 <span class="letterCTA">轻触屏幕，走进校门 ${icon('arrow')}</span></button>`);
}
function map(){
 if(screen==='arrival'||screen==='walk')return card();
 clearTimeout(chapterTimer);
 pop('SCHOOL GUIDE','学园手册',`<div class="guideHead">${tigerPic(3)}<div><b>本次生日，不计入总分</b><p>上海 · 2027.01.29 — 02.02</p></div></div>
 <div class="links">${[['intro','重温序章'],['invite','入学通知书'],['card',db.student?'我的学生证':'办理学生证'],['transfer',db.student?'我的转校码':'转校码登录'],...(db.student?[['campus','走进校园'],['board','教学楼公告板'],['room','去教室选课'],['home','我的课桌'],['gift','值日生纪念礼'],['mail','学园信箱'],['note','生日纸条'],['hunt','幸运探索集章'],['clubs','常驻社团']]:[])].map(([a,t])=>btn(a,t,'item')).join('')}</div>
 <p class="fine">IROHA DAY · 联网试约。已提交的内容同步至校务处，照片仅在本机保存。</p>${db.student?reconnectBox:''}
 <div class="line">${btn('rules','到场须知','link','')}${db.student?btn('sync','刷新云端记录','link',''):''}</div>`);
 connectionNotice()
}
modal.addEventListener('close',()=>{if(screen==='intro'&&!modal.open){clearTimeout(chapterTimer);chapterTimer=setTimeout(()=>intro(introIndex+1),5200)}if(!modal.open){if(screen==='arrival')card();checkPost()}});

let cardBase=new Image(),raw,zoom=1,offset=[0,0],loadSequence=0;
cardBase.src=assets.register;
const fields=[['subject','学科','生日企划科'],['name','姓名或昵称','想让同桌怎么称呼你？'],['club','所属','生日筹备委员会']];
function card(edit=false){
 const s=db.student;
 if(s&&!edit)return issued();
 render('card','campus',`<div class="registration paper">
 <div class="topline"><span class="folio">${icon('bloom')} ADMISSION · 01</span><h1>新生报到</h1><p>把名字写在学生证上，今天起我们就是同学啦。</p></div>
 <div class="registerGrid"><div class="proof"><canvas id="idcard" width="1578" height="996" aria-label="学生证预览"></canvas>
 <div class="filebar"><label class="link">${icon('camera')} 上传大头照<input type="file" id="file" accept="image/png,image/jpeg,image/webp,image/avif"></label>
 <button class="link" data-act="tiger">使用贝扣</button></div>
 <div id="adjust" hidden><label>缩放 <input type="range" aria-label="头像大小" min="1" max="3" step=".02" value="1"></label><small>拖动照片调整位置</small></div>
 <div id="photoMsg" role="alert"></div></div>
 <form id="issue">${fields.map(([f,t,p])=>`<label>${t}<input type="text" id="${f}" required maxlength="${f==='name'?12:14}" placeholder="${p}" ${f!=='name'&&(!s||s[f]===p)?'data-auto="'+p+'"':''} value="${esc(s?.[f]??(f==='name'?'':p))}"></label>`).join('')}
 <p class="fine">昵称和学籍同步至校务处，照片仅留本机。断线时暂存新生草稿，联网后自动重试。请用测试资料。</p><button class="primary" id="seal">领取学生证 ${icon('arrow')}</button></form></div><div class="choices">${btn('transfer',db.student?'查看转校码':'已有学生证？用转校码登录','link','')}</div></div>`);
 raw=null;zoom=1;offset=[0,0];loadSequence++;
 const seal=$('#seal'),label='领取学生证 '+icon('arrow');
 let loadingBase=true,loadingPhoto=false;
 function cardReady(){
  seal.disabled=loadingBase||loadingPhoto||writing;
  seal.innerHTML=loadingBase?'正在准备学生证…':loadingPhoto?'正在读取照片…':label;translate(seal);
 }
 cardReady();
 $('[data-act=tiger]').onclick=()=>{loadingPhoto=false;cardReady()};
 $('#issue').oninput=drawCard;
 $('#issue').onsubmit=e=>{
 e.preventDefault();const data={};
 for(const [f] of fields){
 const el=$('#'+f);if(!el.value.trim()){el.value='';el.reportValidity();return}data[f]=el.dataset.auto||el.value.trim()}
 if(loadingBase||loadingPhoto||!cardBase.naturalWidth){toast('学生证正在准备，请稍后再试');return}
 seal.innerHTML=copy('正在连接校务处…');
 change('register',data,issued,raw?photoCrop().toDataURL('image/jpeg',.92):'').finally(()=>{if(seal.isConnected)cardReady()});
 };
 $('#file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 const seq=++loadSequence;
 loadingPhoto=true;cardReady();
 try{
 if(!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)||file.size>16*1024*1024)throw Error();
 const img=new Image();const url=URL.createObjectURL(file);
 try{img.src=url;await img.decode()}finally{URL.revokeObjectURL(url)}
 if(seq!==loadSequence||screen!=='card')return;
 raw=img;zoom=1;offset=[0,0];$('#adjust input').value=1;$('#adjust').hidden=false;$('#photoMsg').textContent='';drawCard();
 }catch{if(seq===loadSequence&&$('#photoMsg'))$('#photoMsg').innerHTML=copy('请选择 16 MB 以内的 JPG、PNG 或 WebP 图片。')}
 finally{if(seq===loadSequence&&seal.isConnected){loadingPhoto=false;cardReady()}e.target.value=''}
 };
 $('#adjust input').oninput=e=>{zoom=Number(e.target.value);drawCard()};
 const canvas=$('#idcard');let start;
 canvas.onpointerdown=e=>{
 if(!raw)return;
 const r=canvas.getBoundingClientRect();
 if((e.clientX-r.left)/r.width<.60)return;
 canvas.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,...offset]};
 canvas.onpointermove=e=>{if(!start||!canvas.hasPointerCapture(e.pointerId))return;
 const ratio=1578/canvas.getBoundingClientRect().width;
 offset=[start[2]+(e.clientX-start[0])*ratio,start[3]+(e.clientY-start[1])*ratio];drawCard()};
 canvas.onlostpointercapture=()=>start=null;
 prepareCard().then(()=>{
  if(!seal.isConnected)return;
  loadingBase=!cardBase.naturalWidth;
  drawCard();cardReady();
  if(loadingBase)$('#photoMsg').innerHTML=copy('学生证底图未能加载，请刷新页面再试。');
 });
}
async function prepareCard(){
 const seq=loadSequence;
 try{await cardBase.decode();if(db.student?.photo){const img=new Image();img.src=db.student.photo;await img.decode();if(seq===loadSequence)raw=img}
 if(seq===loadSequence)drawCard()}catch{toast('学生证图片加载失败，请刷新后重试。')}
}
function tiger(){loadSequence++;raw=null;$('#adjust').hidden=true;$('#photoMsg').textContent='';drawCard()}
function photoCrop(){
 const out=document.createElement('canvas');out.width=529;out.height=549;
 const ctx=out.getContext('2d'),scale=Math.max(529/raw.width,549/raw.height)*zoom;
 const w=raw.width*scale,h=raw.height*scale;
 offset=offset.map((x,i)=>{const space=(i?h-549:w-529)/2;return Math.min(space,Math.max(-space,x))});
 ctx.fillStyle='#fff6ea';ctx.fillRect(0,0,529,549);ctx.drawImage(raw,(529-w)/2+offset[0],(549-h)/2+offset[1],w,h);return out;
}
function drawCard(){
 const c=$('#idcard');if(!c||!cardBase.naturalWidth)return;
 const ctx=c.getContext('2d');ctx.drawImage(cardBase,0,0);
 ctx.fillStyle='#132748';ctx.font='bold 33px Georgia, serif';ctx.fillText(t(db.id),460,211,340);
 ctx.font='bold 53px "Songti SC", SimSun, serif';
 fields.forEach(([f,,preset],i)=>{
  const stored=db.student?.[f]??'';
  const value=$('#'+f)?.value??(f!=='name'&&stored===preset?t(stored):stored);
  ctx.fillText(value.trim(),322,[391,552,709][i],557);
 });
 if(raw){
 ctx.save();ctx.beginPath();ctx.moveTo(965,316);ctx.lineTo(1494,316);ctx.lineTo(1494,865);ctx.lineTo(1034,865);ctx.lineTo(1029,800);ctx.lineTo(965,803);ctx.closePath();ctx.clip();ctx.drawImage(photoCrop(),965,316);ctx.restore();
 }
}
function issued(){
 ++loadSequence;raw=null;offset=[0,0];zoom=1;
 render('issued','campus',`<div class="issued"><canvas id="idcard" width="1578" height="996" aria-label="我的学生证"></canvas>${reconnectBox}
 <div class="choices">${btn('edit','修改','light','')}${btn('transfer','转校码','light','')}${btn('download','下载学生证','light','down')}${btn(db.last==='home'?'home':'campus',db.last==='home'?'回到课桌':'进入校园')}</div></div>`);
 $('[data-act=download]').disabled=true;prepareCard().then(()=>{if($('[data-act=download]'))$('[data-act=download]').disabled=!cardBase.naturalWidth});
}
function download(url,file){const a=document.createElement('a');a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove()}
function studentPNG(){
 const url=$('#idcard').toDataURL('image/png');
 download(url,`IROHA-${db.pending?'draft':db.id}.png`);
 pop('STUDENT CARD','保存学生证',`<img class="savePic" alt="可保存的电子学生证" src="${url}"><p>若浏览器未自动下载，请长按上方图片保存到相册。</p>${btn('campus','进入校园')}`);
}


function campus(){
 render('campus','campus',`<button class="hotspot" data-act="board" aria-label="走近公告板"><i></i><span>学园公告板 ${icon('arrow')}</span></button>`+
 dialogue('贝扣',`${copy('欢迎入学，{0}！这五天你坐二楼窗边。',db.student.name)}<br>找找字母磁铁下的海报，社团每天都开放。`,'走近公告板','board'));
}
function rules(){
 pop('HOMEROOM','入学须知',`${tip(4,'只来一天也能集齐五枚章。一个人来，贝扣就做你的同桌！')}
 <h3>每天都有的必修课</h3><p>朝会领学生物料，国语课写生日纸条，综合测验答三道小题。放课后可以拍照、交换物料、找字母磁铁。按自己的节奏来。</p>
 <h3>选修与社团</h3><p>美术角有一张一直等着大家补完的生日拼贴，想贴就贴。摄影社、广播部、舞台研究社全天开放，不必另约。</p>
 <h3>怎样选场？</h3><p>上海 · 1 月 29 日至 2 月 2 日，每场 90 分钟、50 席。每人、每个联系方式每天限约一场。周日 15:00 单独标为生日特别场，其他场次均为普通场。</p>
 <p class="notice">当前为联网试约，名额和时间供演示，请使用测试资料。到店安排以正式公告为准。</p>
 ${db.student?btn('room','去教室选课'):btn('card','先办学生证')}`)
}
const posters=[
 ['I','rules','教务处','选课通知','每天开放预约','01.29 — 02.02'],
 ['R','photo','写真部','摄影社','拍一张同款姿势','POSE WITH ME'],
 ['O','hunt','贝扣的委托','幸运探索','找回五枚字母磁铁','LUCKY GIRL'],
 ['H','radio','放送室','广播部','给 IROHA 点一首歌','ON AIR'],
 ['A','stage','舞台研究社','星光投票','选出你的心动舞台','MY STAGE'],
 ['★','party','1.31 SUN　15:00','生日特别场','切蛋糕 · 随机舞蹈','HAPPY IROHA DAY']
];
function board(){
 const nextImage=new Image();nextImage.src=assets.desk;
 render('board','campus',`<div class="boardScene"><div class="board"><div class="flyers">${posters.map(([pin,act,tag,title,sub,en],i)=>`
 <button class="flyer sheet${i}" data-act="${act}"><span class="magnet" aria-hidden="true">${pin}</span>
 <span class="tag">${tag}</span><b>${title}</b>
 ${['<i class="minical"></i>',tigerPic(1),tigerPic(2),'<i class="vinyl"></i>','<i class="goldstar">★</i>','<img class="cakepic" src="assets/cake.png" alt="">'][i]}
 <span class="summary">${sub}</span><small>${en}</small></button>`).join('')}</div></div>
 <div class="choices">${btn('campus','回到楼下','light','back')}${btn('room','去教室坐下')}</div></div>`);
}
function party(){
 pop('BIRTHDAY PARTY','生日特别场',`${tip(6,'1 月 31 日（周日）15:00 – 16:30<br>这是唯一一场和大家一起切蛋糕的班会。')}
 <h3>15:00　签到，找同桌</h3><p>凭当场回执领取物料，拍照、交换小卡。</p>
 <h3>15:15　听前奏，猜舞台</h3><p>抽一张动作卡，猜是哪一段编舞。15:30 随机舞蹈开始，听到熟悉的副歌可以上场，也可以坐在台下应援。</p>
 <h3>16:00　生日班会</h3><p>唱生日歌、许愿、一起切蛋糕，最后留一张全班合照。</p>
 <p class="notice">与普通场同时开放，先到先得，不抽签、不需要申请。当天只能选一场，其他场次没有切蛋糕环节。</p>
 ${btn('special','查看特别场余位')}`)
}
const activities={
 photo:['摄影社','把 IROHA 的经典姿势拍成一张同桌照。去摄影角挑一张参考图，选个动作自己拍，或者和朋友一起复刻。照片由你自己保存。','今天想复刻哪个姿势？',['双手托脸','脸颊比心','对镜头眨眼'],1],
 radio:['广播部','把一首想推荐给 IROHA 的歌留在放送室。贝扣会把大家的推荐交给值日生整理成歌单。','歌曲名和歌手',null,6],
 stage:['舞台研究社','从你最喜欢的 IROHA 舞台中选一个，写下舞台名或日期，把唯一的一颗星贴给它。改选会替代上一票。','★ 我最喜欢的舞台',null,6],
 lucky:['幸运小黑板','今天哪件小事，让你忍不住觉得自己特别幸运？写下它，也可以抄到现场黑板上。','我的幸运小事',null,2],
 note:['国语课 · 生日纸条','如果这张纸条不用打分，你想对 IROHA 说些什么？','Dear IROHA,',null,3]
};
function activity(kind){
 const [title,copy,label,opts,n]=activities[kind],value=db.works[kind]?.value||'';
 pop('AFTER SCHOOL',title,`${tip(n,copy)}<form id="work"><h3>${label}</h3>
 ${opts?opts.map(x=>`<label class="radio"><input name="value" type="radio" required value="${x}" ${x===value?'checked':''}>${x}</label>`).join(''):`<textarea aria-label="${label}" name="value" rows="3" required maxlength="${kind==='note'?240:80}">${esc(value)}</textarea>`}
 <small>仅本人及校务处可见，提交后可修改。</small><button class="primary">${value?'更新记录':kind==='stage'?'贴上一颗星':'交给贝扣'}</button></form>
 ${btn(kind==='lucky'?'hunt':'clubs',kind==='lucky'?'回到集章卡':'查看全部活动','link','')}`);
 $('#work').onsubmit=e=>{e.preventDefault();const value=new FormData(e.target).get('value').trim();if(!value)return toast('请先填写内容。');submitWork(kind,{value},()=>{if(kind==='lucky')hunt();else clubs();toast('贝扣收好啦！')})}
}
function clubValue(id){
 const value=db.works[id]?.value;
 if(!value)return '去看看';
 if(id==='photo')return esc(value);
 if(id==='quiz')return plain(value.split(' · ')[0]);
 return plain(value);
}
function clubs(){
 pop('CLUB ROOM','每天开放的活动室',`${tip(1,'一个人也能完成。来任何一场都能参加，不需要额外预约。')}
 <h3>必修课</h3><p>朝会领取物料，之后按喜欢的顺序体验。</p>
 ${[['note','国语课 · 生日纸条'],['quiz','综合测验 · IROHA 小测'],['photo','摄影社 · 同款姿势'],['radio','广播部 · 推荐歌曲'],['stage','舞台研究社 · 心动舞台'],['lucky','幸运黑板 · 今日小事']].map(([id,t],i)=>`${i===2?'<h3>常驻社团</h3>':''}<button class="clubRow" data-act="${id}"><b>${t}</b><span>${clubValue(id)}</span></button>`).join('')}
 <h3>选修课 · 美术角</h3><p>在现场取一张喜欢的拼贴素材，贴进大家共创的生日画里。自由参加，跳过也不影响集章。</p>${btn('hunt','打开幸运探索集章卡')}`)
}
function quiz(){
 const qs=[['IROHA 是哪一个组合的成员？','ILLIT','贝扣合唱团'],['学园里播放的是哪首歌的纯音乐版？','My World','Magnetic'],['IROHA 的生日是？','2 月 4 日','1 月 31 日']];
 pop('QUIZ','IROHA 随堂小测',`${tip(5,'答错也没关系。把答案交给贝扣，就算完成这堂课。')}<form id="quiz">${qs.map(([s,...a],i)=>`<h3>${s}</h3>${a.map((v,k)=>`<label class="radio"><input type="radio" required name="q${i}" value="${k}">${v}</label>`).join('')}`).join('')}<button class="primary">交卷</button></form>`);
 $('#quiz').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),answers=[0,1,0].map((n,i)=>+f.get('q'+i)),score=answers.filter((n,i)=>n===[0,1,0][i]).length;
 submitWork('quiz',{value:`${score}/3 · ${answers.map((n,i)=>qs[i][n+1]).join('、')}`},()=>pop('QUIZ','测验完成',tip(6,copy('一共答对 {0} 道。答案是 ILLIT、Magnetic 和 2 月 4 日。去课桌旁盖 R 章吧！',score))+btn('hunt','查看集章卡')))}
}
const stamps=[
 ['I','学园校门','抽出今日幸运签和幸运座位号，寻找入口的贝扣，和校门拍张照。',4],
 ['R','教室课桌','做完 IROHA 小测，在课桌边寻找那只紧张得冒汗的贝扣。',5,'quiz','去答题'],
 ['O','学园公告板','找到藏着幸运物的通知纸，写下一件今天的小幸运。',2,'lucky','写幸运小事'],
 ['H','生日展示区','投递一张生日纸条，找到抱着爱心的贝扣。',3,'note','写生日纸条'],
 ['A','学园摄影角','跟着参考图复刻 IROHA 的拍照姿势，留下你的校园纪念照。',1,'photo','挑一个姿势']
];
function hunt(){
 const found=db.works.hunt?.value||'',seed=parseInt((db.pending?code:db.id).slice(-6),16);
 const wish=['今天会遇到一个同样喜欢这首歌的人。','下一张照片，记得把自己也放进去。','抬头看看，或许有一朵像贝扣的云。','把喜欢的事说出口，会得到一份小惊喜。','你来这里，就是贝扣今天的好运。'][seed%5];
 pop('LUCKY GIRL','贝扣的幸运探索',`${found.length===5?tip(6,'五枚字母磁铁都找到了！带上盖好章的纸卡，去领贝扣贴纸吧。'):tip(2,'贝扣的花篮里少了五枚字母磁铁。跟着卡片上的线索，去校园找找看吧。')}
 <div class="luckSlip"><b>${copy('今日幸运签　·　座位 {0}',String(seed%50+1).padStart(2,'0'))}</b><br>${wish}<small>纪念号码，不指定实际座位</small></div>
 <div class="stampRow">${stamps.map(([letter,,,n],i)=>`<button data-act="stop:${i}" class="${found.includes(letter)?'stamped':''}" data-stamp="${letter}">${found.includes(letter)?tigerPic(n):''}<b>${letter}</b></button>`).join('')}</div>
 <p>${copy('已找到 {0} / 5　·　一天可以全部集齐',found.length)}</p>
 ${stamps.map(([l,t],i)=>`<button class="clubRow" data-act="stop:${i}"><b><i>${l}</i>　${t}</b><span>${found.includes(l)?'已打卡':'查看线索'}</span></button>`).join('')}
 <h3>放课后 · 领小贴纸</h3>
 <p>集齐五枚现场印章，凭纸质集章卡兑换贝扣限定贴纸。在小红书或微博带 #IROHA生日学园# 发布打卡内容，向工作人员出示可再领一枚贴纸。</p>
 <small>电子卡记录探索进度，兑换以现场盖章和工作人员核验为准。发布时记得遮住个人信息。</small>`)
}
function clue(i){
 const [l,t,clue,n,act,label]=stamps[i],found=(db.works.hunt?.value||'').includes(l);
 pop('LUCKY GIRL','<i>'+l+'</i>　'+t,`${tip(n,clue)}<p>找到现场字母磁铁，完成任务后在纸卡盖章，再来这里记录。</p>
 <div class="choices">${act?btn(act,label,'light',''):''}${found?btn('hunt','已打卡 · 返回集章卡'):btn('stamp:'+i,copy('记录 {0} 章',l))}</div>`)
}

function room(){
 render('room','desk',`<div class="seat">${btn('table','坐下，展开选课表','light')}</div>`);
 pending=setTimeout(()=>{if(!modal.open)table()},1850);
}
const days=['01.29 周五','01.30 周六','01.31 周日','02.01 周一','02.02 周二'];
const periods=['11:00 – 12:30','13:00 – 14:30','15:00 – 16:30','17:00 – 18:30'];
const special=(d,p)=>d===2&&p===2;
const lesson=(d,p)=>special(d,p)?'生日特别场':'普通场';
const active=()=>db.tickets.filter(t=>!t.cancelled);
const left=(d,p)=>Math.max(0,(db.capacity||50)-(db.seats.find(s=>s.d===d&&s.p===p)?.n||0));
let day=0,period=0;
function paintSeats(){
 if(screen!=='table')return;
 stage.querySelectorAll('[data-slot]').forEach(el=>{
 const [d,p]=el.dataset.slot.split('-').map(Number);
 const mine=active().find(t=>t.d===d&&t.p===p),count=left(d,p);
 el.className=[mine?'mine':count<=5?'low':'',special(d,p)?'partyCell':''].join(' ');
 el.disabled=!synced||(!mine&&!count);
 const text=!synced?t(connectionIssue?'待联网':'同步中'):mine?t('已预约'):count?t('余 {0} 席',count):t('已约满');
 el.innerHTML=(special(d,p)?'<em>'+t('切蛋糕')+'</em>':'')+text;
 el.setAttribute('aria-label',t(days[d])+' '+periods[p]+' '+t(lesson(d,p))+' '+text)
 });
 if($('#syncState'))$('#syncState').textContent=t(synced?'上海时间 · 联网试约，不作入场凭证':'未能同步 · 点此重试')
}
function table(){
 const rows=periods.map((time,p)=>`<div class="r r${p}"><b>${time.replaceAll(' ','')}</b>${days.map((date,d)=>`<button data-slot="${d}-${p}"></button>`).join('')}</div>`).join('');
 render('table','desk',`<div class="tableScene">
 <div class="timetable"><span class="klass">IROHA</span><span class="signed">${name()}</span>
 <span class="paperLabel className">班级</span><span class="paperLabel studentName">姓名</span>
 <span class="paperLabel rollCall">朝会</span><span class="paperLabel lunchBreak">午休</span>
 <span class="paperLabel homeroom">班会</span><span class="paperLabel duty">值日</span>
 <div class="head r"><b></b>${days.map(x=>copy(x)).join('')}</div>
 <div class="advice">每场 50 席　·　每日限一场　·　先到先得</div>${rows}
 <div class="after">放课后　／　每天开放</div>
 <button class="extra row5" data-act="hunt">贝扣的幸运探索　·　集齐 I R O H A</button>
 <button class="extra row6" data-act="clubs">常驻课程　·　摄影社／广播部／舞台研究社</button>
 <button class="extra row7" data-act="party">1 月 31 日 15:00　·　生日特别场说明</button>
 <button class="extra row8" data-act="gift">值日生手册　·　申请进阶礼</button></div>
 <div class="choices">${btn('board','公告板','light','back')}${btn('home','我的课桌')}</div>
 <button class="caption" data-act="sync" id="syncState"></button>${reconnectBox}</div>`);
 paintSeats();refresh(true)
}
function ticket(t,controls=false){
 return `<article class="ticket ${t.cancelled?'old':''}"><small>${esc(t.id)}</small><strong>${t.cancelled?'已取消':'已预约'}</strong><h3>${copy(days[t.d])}　${periods[t.p]}</h3><p>${copy(lesson(t.d,t.p))} · ${copy('本人 1 位')}　${plain(t.mask)}</p>${controls&&!t.cancelled?btn('cancel:'+t.id,'取消预约','link',''):''}</article>`
}
function choose(d,p){
 day=d;period=p;
 if(!synced){refresh();return}
 const mine=active().find(t=>t.d===d);
 if(mine)return pop('COURSE RECORD','当天已有预约',ticket(mine,true)+'<p>同一天限约一次，取消后原名额会立即释放。</p>');
 if(!left(d,p))return pop('ENROLLMENT','已约满','<p>这场没有余位了，其他场次也可以参加幸运探索与常驻社团。</p>'+btn('table','查看课表'));
 pop('ENROLLMENT','确认选课',`${tip(special(d,p)?6:4,'<b>'+copy(days[d])+'　'+periods[p]+'</b><br>'+copy(lesson(d,p))+' · '+copy('余 {0} 席',left(d,p)))}
 <p>${special(d,p)?'含猜歌、自由随舞、唱生日歌和一起切蛋糕。无需额外申请。':'普通场自由体验课程、社团与集章，不含切蛋糕或集体活动。'}</p>
 <form id="book" autocomplete="off"><div class="line"><b>联系方式</b><div class="modes"><label><input type="radio" name="mode" value="mail" checked>邮箱</label><label><input type="radio" name="mode" value="sms">手机号</label></div></div>
 <input id="contact" aria-label="邮箱" maxlength="100" type="email" placeholder="iroha@example.com" required>
 <p class="fine">试约信息同步至校务处，授权审核员可查看联系方式。来信仅在学园信箱模拟送达。</p>
 <p class="notice">联网试约，请使用虚拟信息。暂不发真实邮件或短信，也不作为正式入场凭证。</p>
 <p id="error" role="alert"></p><button class="primary">确认预约 ${icon('arrow')}</button></form>`);
 const input=$('#contact');
 $('#book').onchange=e=>{if(e.target.name==='mode'){
 const sms=e.target.value==='sms';input.type=sms?'tel':'email';input.setAttribute('aria-label',sms?'手机号':'邮箱');input.value='';input.placeholder=sms?'11 位演示手机号':'iroha@example.com';input.setCustomValidity('');$('#error').textContent='';translate($('#book'))}};
 $('#book').onsubmit=e=>{
 e.preventDefault();const contact=input.value.trim();
 if(input.type==='tel'&&!/^1[3-9]\d{9}$/.test(contact))return $('#error').innerHTML=copy('请填写 11 位手机号。');
 change('book',{contact,d,p},()=>{
 const t=active().find(t=>t.d===d&&t.p===p);
 pop('CLASS PASS','选课成功',ticket(t)+tip(6,'回执已经夹进课本。下课后，记得来学园信箱看看。')+'<p class="fine">联网试约 · 请保存转校码以便换设备。</p><div class="choices">'+btn('transfer','我的转校码','light','')+btn('home','回到我的课桌')+'</div>')
 })
 }
}
const unlocked=()=>!!db.post&&Date.now()+skew>=db.post.due;

function home(){
 render('home','desk',`<div class="onDesk">
 <div class="objects">${[['table','時間割表','选课预约'],['records','履修記録','我的预约'],['mail','学園通信','学园信箱'],['gift','当番日誌','进阶礼'],['hunt','幸運手帖','探索集章']].map(([a,ja,zh],i)=>`<button class="object ob${i}" data-act="${a}"><i>${ja}</i><b>${zh}</b></button>`).join('')}</div>
 <div class="choices">${btn('board','公告板','light','back')}${btn('card','学生证','light','card')}${btn('clubs','常驻活动','light','')}</div>${reconnectBox}</div>`);
 checkPost();
}
function records(){
 const past=db.tickets.filter(t=>t.cancelled);
 pop('COURSE RECORD','我的预约',`${synced?active().map(t=>ticket(t,true)).join('')||'<p>课本还没有夹进回执。去选一节课，和 IROHA 做同学吧。</p>':reconnectBox}
 ${past.length?`<details><summary>${copy('已取消的预约（{0}）',past.length)}</summary>${past.map(t=>ticket(t)).join('')}</details>`:''}
 <p class="fine">联网试约 · 仅用于测试。</p>${btn('table','打开选课表')}`);
 connectionNotice()
}
function cancel(id,confirmed){
 const t=active().find(t=>t.id===id);if(!t)return;
 if(!confirmed)return pop('CHANGE OF PLAN','确定取消这节课？',ticket(t)+`<div class="line">${btn('records','保留预约','link','')}${btn('yes:'+t.id,'确认取消')}</div>`);
 change('cancel',{id},records);
}
const reviewPose=item=>item?.status==='已通过'?6:item?.status==='已退回'?5:item?7:3;
function gift(){
 const g=db.gift;
 pop('DUTY LOG','值日生手册 · 进阶礼',`
 ${tip(reviewPose(g),!g?'放课后，和我一起把大家的心意装订成册吧。来值日簿签个名，就可以申请纪念礼。':g.status==='已通过'?'申请通过啦！记得看看校务处的留言。':g.status==='已退回'?'值日簿退回来了。看看校务处的留言，改好后再交一次吧。':'值日簿已经交上去啦，贝扣陪你等回信。')}
 <p class="notice">校务处单独审核，礼物和具体领取条件待公布。申请结果不影响任何场次的预约。</p>
 ${g?`<article class="ticket"><strong>${esc(g.status)}</strong><h3 data-original>${esc(g.name)}</h3><p>${g.comment?plain(g.comment):'已签名'}</p><small data-original>${esc(g.reply)}</small></article>`:''}
 ${!g||g.status==='已退回'?`<form id="gift"><label>值日生签名<input maxlength="20" required value="${name()}"></label>
 <label>值日记录（选填）<textarea maxlength="150" rows="3" placeholder="我想负责装订生日班刊。">${esc(g?.comment)}</textarea></label>
 <button class="primary">${g?'重新申请':'签名并申请进阶礼'}</button></form>`:''}
 <div class="line lower">${btn('home','回到课桌','link')}${btn('checkGift','刷新审核结果','link','')}</div>`);
 if($('#gift'))$('#gift').onsubmit=e=>{
 e.preventDefault();submitWork('gift',{name:$('#gift input').value.trim(),comment:$('#gift textarea').value.trim()},gift)
 }
}
function checkPost(){
 if(!db.post){$('#arrival').hidden=true;return}
 const due=unlocked(),unread=due&&!db.opened;
 const seconds=Math.max(0,Math.ceil((db.post.due-Date.now()-skew)/1000));
 if($('#clock'))$('#clock').textContent=`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
 document.querySelectorAll('[data-act=mail]:not(#arrival)').forEach(b=>b.classList.toggle('dot',unread));
 const arrive=$('#arrival');
 if(unread&&!modal.open&&db.student){
 if(arrive.hidden)arrive.innerHTML=icon('mail')+copy('校务处有一封新'+db.post.channel+'，请查收')+icon('arrow');
 arrive.hidden=false;
 }else arrive.hidden=true;
 if(due&&modal.open&&$('#waiting'))mail();
}
function mail(){
 const m=db.post;
 if(!unlocked()){
 pop('INBOX','学园信箱',`${tip(7,'信箱里静悄悄的，贝扣正抱着枕头打盹。')}${m?`<p id="waiting">回信还在路上。先去社团逛逛，稍后再回来看看吧。</p>`:'<p>先去教室选一节课，校务处就知道该把回信送到哪里了。</p>'}${btn(m?'board':'room',m?'去公告板':'去选课')}`);return;
 }
 const sms=m.channel==='短信';
 pop('INBOX','学园信箱',`<p class="fine">${copy('模拟'+m.channel+' · 收件人 {0} · {1}',m.mask,new Date(m.due).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))}</p>
 <article class="letter"><strong>伊利特学园校务处</strong><h3>关于第 0204 号申请的回函</h3>
 <p>${sms?'【伊利特学园】生日班会申请已退回。请返回学园信箱查看退件理由，与同班同学一起补交材料。':`${copy('{0}，你好。',db.student.name)}<br>我们收到了筹备委员会的生日班会申请。很遗憾，申请表上有一项无法认定。请全班同学回到学园，查阅随信附上的退件通知书。`}</p>
 ${btn('return','查看退件通知')}</article><small>站内模拟送达，未实际发送${esc(m.channel)}。</small>`);
}
function returned(){
 if(!unlocked())return mail();
 if(!db.opened){db.opened=true;checkPost();call('opened').catch(()=>{db.opened=false})}
 pop('FILE Nº 0204','生日会申请退件通知',`<article class="letter"><b>致 IROHA 生日筹备委员会</b><div class="stamp">退 件</div>
 <p>申请事项　为 IROHA 举办生日班会</p><p>退件理由　“预期成绩”一栏留空，无法核算学分。请补充活动成果后再次申报。</p><p class="sign">伊利特学园校务处</p></article>
 ${tip(5,"贝扣在纸背上写了两行字")}
 <p>“如果一首歌唱完，大家还想留下来，再唱一遍呢？<br>我们就把这些没法打分的事，一件一件写给他们看吧。”</p>
 ${btn('material',db.entry?'查看我的申报页':'一起补交申报材料')}<div class="lower">${btn('archive','查看班级申报册','link')}</div>`);
}
function material(){
 if(!unlocked())return mail();
 const entry=db.entry;
 if(entry?.status==='已通过')return archive();
 pop('CLASS APPLICATION','不计分的活动申报表',`<p>每人写一件想为 IROHA 做的事，和一个无法用分数衡量的结果。这份材料只用于生日班刊，不影响特别场抢票。</p>
 ${entry?'<p class="notice">'+copy(entry.status)+'　'+plain(entry.reply)+'</p>':''}
 <form id="apply"><label>想和大家一起做的事<input maxlength="50" required placeholder="把全班的祝福折成纸飞机" value="${esc(entry?.plan)}"></label>
 <label>我们期待的结果<textarea required maxlength="240" rows="4" placeholder="等她拆到最后一架，还能听见大家的笑声。">${esc(entry?.result??db.note)}</textarea></label>
 <label class="radio"><input type="checkbox" name="share" ${entry?.share?'checked':''}>审核通过后，同意在班级申报册展示昵称与本页内容</label>
 <p class="fine">${copy('署名 {0} · 默认只交给校务处审核。请勿填写私人联系方式。',db.student.name)}</p><button class="primary">${entry?'更新':'提交'}我的一页</button></form>`);
 $('#apply').onsubmit=e=>{
 e.preventDefault();submitWork('entry',{plan:$('#apply input').value.trim(),result:$('#apply textarea').value.trim(),share:$('#apply [name=share]').checked},archive)
 }
}
async function archive(){
 if(!unlocked())return mail();
 pop('CLASS ALBUM','班级申报册','<p>贝扣正在收齐大家的材料…</p>');
 const tag=$('#title');
 try{
 const {pages,total}=await call('album');await refresh(true);
 if(tag!==$('#title')||!modal.open)return;
 const entry=db.entry;
 const letter=x=>`<div class="letter" data-original><h3>${esc(x.plan)}</h3><p>${esc(x.result)}</p><p class="sign">—— ${esc(x.name)}</p></div>`;
 pop('CLASS ALBUM','班级申报册',`${tip(reviewPose(entry),'本次生日，不计入总分。<br>'+copy('第 0204 号申请 · 已收到 {0} 页',total))}
 ${entry?letter({...entry,name:db.student.name})+'<p class="notice">我的一页　'+copy(entry.status)+'　'+plain(entry.reply)+'</p>':''}
 ${entry?.status!=='已通过'?btn('material',entry?'修改我的一页':'提交我的一页'):''}
 <h3>同学们的答卷</h3><p class="fine">只展示已同意公开、经校务处审核的最新 100 页。</p>${pages.map(letter).join('')}${btn('archive','刷新申报册','link','')}`)
 }catch(e){if(tag===$('#title'))pop('CLASS ALBUM','暂时无法同步',statusMessage(e.message)+btn('archive','重试'))}
}

function enter(){
 if(noMotion)return card();
 if(screen!=='invite')return;
 screen='walk';
 document.body.dataset.scene='walk';
 fade(()=>{render('arrival','campus','');pending=setTimeout(()=>{if(!modal.open)card()},1050)});
}
const actions={
 intro,skip:invite,invite,next:()=>intro(introIndex+1),enter,card,edit:()=>card(true),tiger,download:studentPNG,
 campus,board,room,home,table,records,clubs,party,quiz,rules,gift,hunt,transfer,copy:copyCode,signout,
 checkGift:async()=>{await refresh(true);if(modal.open)gift()},sync:()=>refresh(),special:()=>choose(2,2),
 map,sound:play,mail,return:returned,material,archive,
 ...Object.fromEntries(Object.keys(activities).map(k=>[k,()=>activity(k)]))
};
document.addEventListener('click',e=>{
 if(screen==='invite'&&!modal.open&&e.target===stage)return enter();
 const target=e.target.closest('[data-act],[data-slot]');if(!target||target.disabled)return;
 if(target.dataset.slot)return choose(...target.dataset.slot.split('-').map(Number));
 const [a,id]=target.dataset.act.split(':');
 if(a==='stop')return clue(+id);
 if(a==='stamp')return submitWork('hunt',{value:stamps[+id][0]},hunt);
 if(a==='cancel'||a==='yes')return cancel(id,a==='yes');
 if(a==='next'&&stage.classList.contains('leaving'))return;
 actions[a]?.();
});
async function start(){
 let old;
 try{old=JSON.parse(localStorage.getItem(key))}catch{}
 if(!old?.code||!old.student){intro();return}
 code=old.code;db.student=old.student;db.last=old.last;db.id=old.id;db.pending=!!old.pending;
 if(db.pending){
 connectionIssue='正在连接校务处。';issued();refresh(true);return
 }
 const last=['campus','board','room','home'].includes(db.last)?db.last:'home';
 render('loading','gate','<div class="caption">贝扣正在翻找你的课本…</div>');
 $('nav [data-act=map]').disabled=true;
 $('nav [data-act=mail]').disabled=true;
 await refresh(true);
 if(screen!=='loading')return;
 actions[last]();
 if(!synced)toast('尚未连上校务处，请在手册中刷新云端记录。');
 if(!modal.open&&(location.hash==='#post'||(unlocked()&&!db.opened)))mail()
}
addEventListener('hashchange',()=>{if(location.hash==='#post'&&db.student)mail()});
addEventListener('online',()=>refresh(true));
addEventListener('offline',()=>connectionFailed(new ConnectionError('当前设备已离线。')));
addEventListener('storage',e=>{if(e.key===key&&(!e.newValue||JSON.parse(e.newValue).code!==code))location.reload()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){refresh(true);checkPost()}});
setInterval(checkPost,1000);
setInterval(()=>{if(!document.hidden&&db.student)refresh(true)},18000);
start();
