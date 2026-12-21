(function(){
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
const btn=(a,t,c='primary',i='')=>`<button type="button" class="${c}" data-act="${a}">${t}${i?icon(i):''}</button>`;
const round=(a,n,t)=>`<button type="button" class="round" data-act="${a}" aria-label="${t}" title="${t}">${icon(n)}</button>`;
const assets={campus:'art/campus.webp',desk:'art/desk.webp',board:'art/board.webp',invite:'art/invite.webp',register:'art/register.webp',schedule:'art/schedule.webp',cake:'assets/cake.png',cream:'assets/cream.png',soda:'assets/soda.png'};
const schoolOrigin=location.origin;
const direct=false;
const labHost=location.origin==='https://suyouchu.github.io'||location.hostname==='127.0.0.1'||location.hostname==='localhost';
const endpoint=schoolGateway.path('/api/campus');
const alternateLink='<a class="link" rel="noreferrer noopener" href="https://iroha-campus-2027.netlify.app/model/">原联机入口</a>';
const localSchool=window.localCampus;const key=localSchool?'iroha:model:local:v2':'iroha:campus:lab:v1';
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
 el.innerHTML=`<p> ${statusMessage(connectionIssue)} ${draft}预约和提交需联网确认。</p><div>${btn('sync','重新连接','link','')}${alternateLink}</div><small>已办证的同学换入口时，请用转校码找回学籍。</small>`;translate(el)
 }
}
const reconnectBox='<aside data-connection class="connection" role="status" hidden></aside>';
function connectionFailed(e){
 synced=false;connectionIssue=e.message;paintSeats();connectionNotice()
}
// Some embedded browsers can open the school but fail to send a Fetch request.
// All transports use HTTPS POST bodies. Neither photos nor personal fields go in URLs.
const formEndpoint=schoolGateway.path('/admission');
const transportKey='iroha:connection:lab:v1';
let preferred=direct?'xhr':'fetch',reconnecting=null;
try{
 const saved=sessionStorage.getItem(transportKey);
 if(saved==='fetch'||saved==='xhr'||(saved==='form'&&direct))preferred=saved
}catch{}
async function fetchRecord(payload){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
 try{
  const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:payload,signal:ctrl.signal,credentials:'same-origin',cache:'no-store'});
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
async function call(action,body={},token=code){
 if(localSchool)return localSchool.call(action,body,token);
 if(!labHost)throw new ConnectionError('当前设备已离线。');
 try{await schoolGateway.connect()}catch{throw new ConnectionError('暂时连不上校务处，请稍后重试。')}const payload=JSON.stringify({action,...body,code:token});
 const safe=['sync','seats','register','album','lights'].includes(action);
 const ways=[...new Set([preferred,'xhr','fetch',...(direct?['form']:[])])];
 const failures=[];
 for(const method of ways){
  let status=0,raw,data;
  try{
   [status,raw]=await ({xhr:sendRecord,fetch:fetchRecord})[method](payload);
   data=JSON.parse(raw);
   if(!status||!data||typeof data!=='object'||(!data.error&&!['seats','album','erase','lights','mates'].includes(action)&&(!data.student||!data.id)))throw Error('format')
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
 save();checkPost();paintSeats();connectionNotice();
 restoreRoofStamp();restoreRadioStamp()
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
 if(prevEntry!==db.entry?.status&&modal.open&&panel.dataset.heading==='学园信箱')mail();
 if(!silent&&!wasDraft)toast('已同步最新记录。');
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
 if(done&&(form!==panel||modal.open)&&screen===currentScreen&&title===$('#title'))onDone?.();
 if(!done&&db.student)refresh(true)
}
function submitWork(kind,content,done){return change('submit',{kind,content},done)}
const prettyCode=()=>code.toUpperCase().match(/.{4}/g).join('-');
function transfer(){
 if(localSchool)return localInfo();
 if(db.pending){
 pop('TRANSFER','学生证等待同步',`<div id="pendingTransfer">${tip(7,'办证资料还在本机，连上校务处后就能领取转校码。')}${reconnectBox}</div>`);
 connectionNotice();return
 }
 pop('TRANSFER','转校手续',`${tip(4,'我是贝扣。用转校码就能在另一台设备上找回学生证、预约和申报记录。照片只留在原设备。')}
 ${db.student?`<details><summary>查看我的转校码</summary><code class="transfer">${prettyCode()}</code>${btn('copy','复制转校码','link','')}<p class="notice">持码者可以查看和修改个人记录，请勿截图公开。</p></details>`:''}
 <form id="transfer"><label>在此输入已有的转校码<input id="pin" required maxlength="56" placeholder="粘贴转校码" autocomplete="off" spellcheck="false"></label><button class="primary">找回学籍</button></form>
 <div id="transferProblem" class="connection" role="alert" hidden></div>
 ${db.student?`<hr><p class="fine">退出前请保存转校码。证件照会移除，小票仍保存在本机，可在纪念册里删除。</p>${btn('signout','退出当前学籍','link','')}`:''}`);
 $('#transfer').onsubmit=async e=>{
 e.preventDefault();
 const token=$('#pin').value.trim().replace(/[-\s]/g,'').toLowerCase();
 if(!/^[0-9a-f]{32}$/.test(token))return toast('请输入完整的 32 位转校码。');
 if(db.student&&token!==code&&!confirm(t('切换学籍会移除当前证件照。已保存原转校码吗？')))return;
 const form=e.target;form.querySelector('button').disabled=true;
 try{const data=await call('sync',{},token);if(!form.isConnected||!modal.open)return;
 revision++;applyState(data,token,token===code?db.student?.photo||'':'');home();route('classroom');toast(t('欢迎回来，{0}！',db.student.name))}
 catch(err){
 if(form.isConnected){
 const box=$('#transferProblem');box.hidden=false;
 box.innerHTML=`<p>${statusMessage(err.message)}</p>${err instanceof ConnectionError?alternateLink:''}`;translate(box)
 }
 }finally{form.querySelector('button').disabled=false}
 }
}
async function copyCode(){try{await navigator.clipboard.writeText(prettyCode());toast('转校码已复制，请妥善保管。')}catch{toast('请长按上方转校码复制。')}}
function signout(){if(!confirm(t('已保存转校码？退出会移除本机学生证和证件照，保留小票和云端记录。')))return;try{localStorage.removeItem(key)}catch{}location.reload()}

function pop(tag,title,content,style=''){
 if(modal.contains($('#status')))document.body.append($('#status'));
 modal.className=style;modal.dataset.tag=tag;
 panel.dataset.heading=title;
 $('#sectionName').innerHTML=icon('bloom')+' '+tag;
 panel.innerHTML=`<h2 tabindex="-1" id="title">${title}</h2>${content}`;
 translate(panel);
 if(!modal.open)modal.showModal();
 $('#title').focus({preventScroll:true});modal.scrollTop=0;
}
function close(){if(modal.open)modal.close()}
// A dialog's return destination is its owner, never the next activity.
function dismiss(){
 if(writing||!modal.open)return;
 const parent={
  'TRANSFER':screen==='home'?handbook:null,'LUCKY GIRL':handbook,
  'FILE Nº 0204':mail,'CLASS APPLICATION':returned,'CLASS ALBUM':returned,
  'DUTY LOG':mail,'QUIZ':clubs,
  'AFTER SCHOOL':$('#work')&&['note','lucky'].includes(panel.dataset.activity)?clubs:null
 }[modal.dataset.tag];
 if(directLesson&&['QUIZ','AFTER SCHOOL'].includes(modal.dataset.tag)){directLesson=false;close()}
 else if(parent)parent();else close()
}
$('#closeDialog').onclick=dismiss;
modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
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
 if(event.target.matches('.language'))setLanguage(event.target.value);
});
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
let screen='',pending,chapterTimer;
const music=$('#bgm'), track='ILLIT《Magnetic》· 校园纯音乐版';
music.volume=.72;
const songPreference='iroha:campus:music';
let startWithStory=true;
try{startWithStory=localStorage.getItem(songPreference)!=='off'}catch{}
function rememberSound(state){
 try{localStorage.setItem(songPreference,state)}catch{}
}
const noMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#flurry').innerHTML=Array.from({length:16},(_,i)=>`<i style="left:${(i*29)%109}%;animation-delay:-${i*2.855}s;animation-duration:${9+(i*7)%10}s;scale:${.52+i%5*.15}"></i>`).join('');
function toolbar(){
 const intro=screen==='intro';
 $('nav').innerHTML=(intro?btn('skip','跳过序章','pill','skip'):'')+
   (db.student&&!intro&&screen!=='loading'?round('mail','mail','学园信箱'):'')+
   round('sound','music','背景音乐')+round('settings','settings','设置');
 translate($('nav'));syncMusic();checkPost()
}
function settings(){
 pop('IROHA DAY','设置',`<div class="deskSettings">
  <button data-act="sound">${icon('music')}<span>背景音乐</span><b></b></button>
  ${screen==='home'?`<button data-act="replayIntro">${icon('mail')}<span>重温序章</span></button>`:''}
  </div>`);
 syncMusic();paintWeather();offerOffline()
}
function syncMusic(){
 const on=!music.paused&&!music.error;
 for(const b of document.querySelectorAll('[data-act=sound]')){
  const status=b.querySelector('b');
  if(status)status.innerHTML=copy(on?'开启':'关闭');
  b.setAttribute('aria-pressed',String(on));
  b.title=t(on?'暂停 {0}':'播放 {0}',t(track));
  b.setAttribute('aria-label',b.title);
  b.querySelector('use').setAttribute('href',on?'#music':'#muted');
 }
}
for(const event of ['play','pause','playing','ended','error'])music.addEventListener(event,syncMusic);
async function play(automatic=false){
 startWithStory=false;
 if(!music.paused&&!music.error){
  if(!automatic){music.pause();rememberSound('off')}
  return;
 }
 if(music.error)music.load();
 try{
  await music.play();
  if(!automatic&&!music.paused){rememberSound('on');toast(track)}
 }catch(err){
  if(!automatic&&err.name!=='AbortError')toast('音乐暂时无法播放，请稍后再试。');
  syncMusic()
 }
}
function render(where,bg,html){
 if(where==='intro'&&introIndex===0){const letter=new Image();letter.src=assets.invite}
 close();clearTimeout(pending);clearTimeout(chapterTimer);stage.classList.remove('leaving');
 screen=where;document.body.dataset.scene=where;
 if(where==='card'&&route&&shell.dataset.scene!=='booth'&&shell.dataset.scene!=='register')route('register');
 scene.style.backgroundImage=bg==='gate'?'var(--school-gate)':`url("${assets[bg]}")`;
 stage.innerHTML=html;translate(stage);stage.scrollTop=0;stage.focus({preventScroll:true});toolbar();
 connectionNotice();
 if(db.student&&where==='home'){db.last='home';save()}
}
function fade(fn){
 clearTimeout(pending);clearTimeout(chapterTimer);
 if(noMotion){fn();return}
 stage.classList.add('leaving');pending=setTimeout(fn,470);
}
let introIndex=0;
function prologue(i,bag){
 const words=i===0?'呜哇，快接住！我只念了句「飞快点」，你的入学信就变成纸飞机啦！':bag?'扑通！我也掉进书包啦。糟糕，给 IROHA 准备惊喜的八页手稿飞散了……等下课，一起去找吧！':'接住啦！可我给 IROHA 写的八页生日计划，全被风吹跑了。嘘，等下课偷偷找回来吧！';
 const pose=i===0?'art/airmail.webp':bag?'roof/wave.webp':'roof/love.webp';
 return `<section class="talk firstLetter" aria-labelledby="speaker">
   <img class="courier" src="${pose}" alt="" width="240" height="240">
   <span id="speaker" class="label">贝扣</span>
   <span class="chapter-mark">${heading(0)}</span><span class="words" aria-live="polite">${i===0?greeting():""}${copy(words)}</span>
   <div class="letterActions">${i===0
     ?btn('next','伸手接住')+btn('bag','张开书包','light')
     :btn('next','拆开来信','primary','mail')}</div>
 </section>`;
}
function paintWeather(){
 const b=panel.querySelector('[data-act=season]');
 if(b)b.querySelector('b').innerHTML=copy(document.body.dataset.magic==='bloom'?'樱花':'飘雪')
}
function changeSeason(bloom){
 document.body.dataset.magic=bloom?'bloom':'snow';
 paintWeather();if(window.modelReady)document.getElementById("campus3d").dispatchEvent(new CustomEvent('school-weather',{detail:bloom?'spring':'snow'}))
}
changeSeason(false);
function intro(i=0,bag=false){
 if(!i&&route)route('gate');
 if(i>1)return fade(invite);
 introIndex=i;
 render('intro','gate',prologue(i,bag));
}
function invite(){
 const nextImage=new Image();nextImage.src=assets.campus;
 render('invite','gate',`<button class="envelope" data-act="enter">
 <span class="sheet"><img src="${assets.invite}" width="1672" height="941" alt="伊利特学园入学通知书，2027年1月29日至2月2日，上海。"><span>${esc(db.id)}</span><b ${db.student?'data-original':''}>${name()}</b></span>
 <span class="noticeCaption"><strong>欢迎加入 IROHA 生日班！<small class="letter-theme" lang="en">A School Made of Little Wishes</small></strong><span>上海 · 2027.01.29 — 02.02</span></span>
 <span class="letterCTA">${db.student?'出示学生证，走进校门':'轻触屏幕，走进校门'} ${icon('arrow')}</span></button>`);
}
// The handbook holds personal belongings. It has no campus or booking shortcuts.
function handbook(){
 const full=achievements().length===5;
 const items=[['card','我的学生证','card'],['hunt','集章卡','stamp'],['lostPages','贝扣的生日手稿','pencil'],['takePhoto','拍下眼前的学园','camera'],['journal','个人纪念册','notebook'],['memories','成长档案','pencil']];
 if(full)items.push(['keepsake','电子纪念品','present']);
 pop('IROHA DAY　·　2027','学生手册',`<div class="personalIndex">
  ${items.map(([a,label,s])=>`<button type="button" data-act="${a}">${icon(s)}<span>${label}</span>${a==='hunt'?`<small>${achievements().length} / 5</small>`:''}</button>`).join('')}
 </div>${reconnectBox}
 <div class="line lower">${btn('transfer','我的转校码','link') }${btn('sync','刷新云端记录','link')}</div>`,'handbook');
 connectionNotice()
}
function backToBook(){home();handbook()}
modal.addEventListener('close',()=>{
 if(!modal.open&&!visitActive){if(screen==='arrival')card();checkPost()}
});

let cardBase=new Image(),raw,zoom=1,offset=[0,0],loadSequence=0;
cardBase.src=assets.register;
const fields=[['subject','学科','生日企划科'],['name','姓名或昵称','想让同桌怎么称呼你？'],['club','所属','生日筹备委员会']];
function card(edit=false){
 const s=db.student;
 if(s&&!edit)return issued();
 render('card','campus',`<div class="registration paper">
 <div class="topline"><span class="folio">${icon('bloom')} ADMISSION · 01</span><h1>新生报到</h1><p>靠窗的座位给你留好啦！同桌，我该怎么叫你呀？</p></div>
 <div class="registerGrid"><div class="proof"><canvas id="idcard" width="1578" height="996" aria-label="学生证预览"></canvas>
 <div class="filebar"><label class="link">${icon('camera')} 上传大头照<input type="file" id="file" accept="image/png,image/jpeg,image/webp,image/avif"></label>
 <button class="link" data-act="tiger">使用贝扣</button></div>
 <div id="adjust" hidden><label>缩放 <input type="range" aria-label="头像大小" min="1" max="3" step=".02" value="1"></label><small>拖动照片调整位置</small></div>
 <div id="photoMsg" role="alert"></div></div>
 <form id="issue">${fields.map(([f,t,p])=>`<label>${t}<input type="text" id="${f}" required maxlength="${f==='name'?12:14}" placeholder="${p}" ${f!=='name'&&(!s||s[f]===p)?'data-auto="'+p+'"':''} value="${esc(s?.[f]??(f==='name'?'':p))}"></label>`).join('')}
 <p class="fine">昵称和学籍同步至校务处，照片仅留本机。断线时暂存新生草稿，联网后自动重试。请用测试资料。</p><button class="primary" id="seal">领取学生证</button></form></div><div class="choices">${s?btn('card','我的学生证','link'):btn('transfer','已有学生证？用转校码登录','link')}</div></div>`);
 raw=null;zoom=1;offset=[0,0];loadSequence++;
 const seal=$('#seal'),label='领取学生证';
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
let readingID=false;
function issued(){
 clearTimeout(chapterTimer);
 ++loadSequence;raw=null;offset=[0,0];zoom=1;
 render('issued','campus',`<div class="issued"><canvas id="idcard" width="1578" height="996" aria-label="我的学生证"></canvas>${reconnectBox}
  ${readingID?'':`<p class="windowNote">${copy('{0}，靠窗那张桌子是你的。课表和地图都放好了，跟我来！',db.student.name)}</p>`}
 <div class="choices">${readingID?btn('edit','修改','light'):''}${btn('download','下载学生证','light','down')}${readingID?btn('backToBook','学生手册'):btn('home','跟贝扣去教室')}</div></div>`);
 $('[data-act=download]').disabled=true;prepareCard().then(()=>{if($('[data-act=download]'))$('[data-act=download]').disabled=!cardBase.naturalWidth});
}
function download(url,file){const a=document.createElement('a');a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove()}
function studentPNG(){
 const url=$('#idcard').toDataURL('image/png');
 download(url,`IROHA-${db.pending?'draft':db.id}.png`);
 pop('STUDENT CARD','保存学生证',`<img class="savePic" alt="可保存的电子学生证" src="${url}"><p>若浏览器未自动下载，请长按上方图片保存到相册。</p>`);
}


function rules(){
 pop('HOMEROOM','入学须知',`${tip(4,'只来一天也能集齐五枚章。一个人来，贝扣就做你的同桌！')}
 <h3>每天都有的必修课</h3><p>朝会领学生物料，国语课写生日纸条，综合测验答三道小题。放课后可以拍照、交换物料、找字母磁铁。按自己的节奏来。</p>
 <h3>选修与社团</h3><p>美术角有一张一直等着大家补完的生日拼贴，想贴就贴。摄影社、广播部、舞台研究社全天开放，不必另约。</p>
 <h3>怎样选场？</h3><p>上海 · 1 月 29 日至 2 月 2 日，每场 90 分钟、50 席。每人、每个联系方式每天限约一场。周日 15:00 单独标为生日特别场，其他场次均为普通场。</p>
 <p class="notice">当前为联网试约，名额和时间供演示，请使用测试资料。到店安排以正式公告为准。</p>
 `)
}
const posters=[
 ['I','rules','教务处','选课通知','每天开放预约','01.29 — 02.02'],
 ['R','photo','写真部','摄影社','拍一张同款姿势','POSE WITH ME'],
 ['O','clubs','放课后','常驻活动','生日纸条 · 随堂小测','AFTER SCHOOL'],
 ['H','flipPoster','放送室','广播部','给 IROHA 点一首歌','ON AIR'],
 ['A','stage','舞台研究社','心动舞台','为喜欢的舞台贴一颗星','STAGE'] ,
 ['★','party','1.31 SUN　15:00','生日特别场','切蛋糕 · 随机舞蹈','HAPPY IROHA DAY']
];
function board(){
 const nextImage=new Image();nextImage.src=assets.desk;
 render('board','campus',`<div class="boardScene"><div class="board"><div class="flyers">${posters.map(([pin,act,tag,title,sub,en],i)=>`
 <button class="flyer sheet${i}" data-act="${act}"><span class="magnet" aria-hidden="true">${pin}</span>
 <span class="tag">${tag}</span><b>${title}</b>
 ${['<i class="minical"></i>',tigerPic(1),tigerPic(2),'<i class="vinyl"></i>','<i class="goldstar">★</i>','<img class="cakepic" src="assets/cake.png" alt="">'][i]}
 <span class="summary">${sub}</span><small>${en}</small></button>`).join('')}</div></div>
 <div class="choices">${btn('backToMap','返回地图','light')}</div></div>`);
 const tab=document.createElement('i');tab.className='foldedTip';tab.setAttribute('aria-hidden','true');
 stage.querySelector('.sheet3').append(tab)
}
function flipPoster(){
 const found=achievements().includes('O'),flyer=stage.querySelector('.sheet3');
 if(!flyer)return;
 flyer.classList.add('turned');
 flyer.dataset.act=found?'restorePoster':'takeO';
 flyer.innerHTML='<span class="magnet">O</span>'+tigerPic(2)+'<b>'+copy(found?'已收录':'收下 O 章')+'</b>';
 translate(stage);flyer.focus({preventScroll:true})
}
function party(){
 pop('BIRTHDAY PARTY','生日特别场',`${tip(6,'1 月 31 日（周日）15:00 – 16:30<br>只有这场一起切蛋糕。草莓那块，我盯了好久啦！')}
 <h3>15:00　签到，找同桌</h3><p>凭当场回执领取物料，拍照、交换小卡。</p>
 <h3>15:15　听前奏，猜舞台</h3><p>抽一张动作卡，猜是哪一段编舞。15:30 随机舞蹈开始，听到熟悉的副歌可以上场，也可以坐在台下应援。</p>
 <h3>16:00　生日班会</h3><p>唱生日歌、许愿、一起切蛋糕，最后留一张全班合照。</p>
 <p class="notice">与普通场同时开放，先到先得，不抽签、不需要申请。当天只能选一场，其他场次没有切蛋糕环节。</p>
 `)
}
const activities={
 photo:['摄影社','一起学 IROHA 摆个姿势吧。数到三就定格，照片自己留好哦！','今天想复刻哪个姿势？',['双手托脸','脸颊比心','对镜头眨眼'],1],
 stage:['舞台研究社','我只有一颗星！写下最爱的舞台名或日期，改选会替换上一票。','★ 我最喜欢的舞台',null,6],
 lucky:['幸运小黑板','今天我的幸运是遇见你。你的呢？','我的幸运小事',null,2],
 note:['国语课 · 生日纸条','嘘，今天不打分。你想悄悄对 IROHA 说什么？','Dear IROHA,',null,3]
};
// The rooftop stays inside the guide. No student token is sent to the iframe.
// Keep network policy in call(), shared with the rest of this student copy.
const roofGuest=key+':roof:A:guest',roofMemory=new Set();
const roofKey=()=>db.student&&!db.pending?key+':roof:A:'+db.id:roofGuest;
const cloudRoof=()=>!!db.works.hunt?.value?.includes('A');
function roofStored(id){
 try{if(localStorage.getItem(id)==='yes')return true}catch{}
 return roofMemory.has(id)
}
function storeRoof(id){
 roofMemory.add(id);
 try{localStorage.setItem(id,'yes')}catch{}
}
function hasRoofStamp(){return cloudRoof()||roofStored(roofKey())}
function paintRoofStamp(){
 if(modal.open&&panel.querySelector('.stampRow')&&
   !!panel.querySelector('.stampA.stamped')!==hasRoofStamp())hunt()
}
let roofSyncTimer;
function restoreRoofStamp(){
 const id=roofKey();
 if(id!==roofGuest&&roofStored(roofGuest)){
  storeRoof(id);roofMemory.delete(roofGuest);
  try{localStorage.removeItem(roofGuest)}catch{}
 }
 if(cloudRoof())storeRoof(id);
 paintRoofStamp();
 if(synced&&id!==roofGuest&&roofStored(id)&&!cloudRoof()){
  clearTimeout(roofSyncTimer);
  roofSyncTimer=setTimeout(()=>{
   if(id===roofKey()&&!writing&&!cloudRoof()&&synced)submitWork('hunt',{value:'A'})
  },0)
 }
}
// A single, in-page scene. Keep the classroom and the invoking menu in place for return.
let visitActive=null;
function visit(key,mount){
 if(visitActive)return;
 const host=document.createElement('div');
 const entry={host,key};visitActive=entry;
 clearTimeout(chapterTimer);clearTimeout(pending);close();
 host.id='visitStage';host.tabIndex=-1;host.dataset.original='';
 document.body.dataset.visit=key;document.body.append(host);host.focus({preventScroll:true});
 let dispose;
 function exit(){
  if(visitActive!==entry)return;
  visitActive=null;
  try{if(typeof dispose==='function')dispose()}finally{
   host.remove();delete document.body.dataset.visit;
   close();modelHome();checkPost()
  }
 }
 entry.exit=exit;
 try{dispose=mount({host,lang:CampusText.language(),onClose:()=>exit(),onLang:setLanguage});inScene(host,key)}
 catch(error){console.error(error);exit();toast('当前网络未能连接校务处。')}
}
document.addEventListener('keydown',e=>{
 const host=visitActive?.host;
 if(modal.open||!host||e.key!=='Escape'||e.defaultPrevented||host.shadowRoot?.querySelector('dialog[open]')||host.querySelector('dialog[open]'))return;
 const entry=visitActive;
 queueMicrotask(()=>{if(!e.defaultPrevented&&visitActive===entry)entry.exit()})
});
function openRoof(){
 visit('roof',({host,lang,onClose,onLang})=>{
  let app;
  const root=host.attachShadow({mode:'open'}),css=document.createElement('link'),abort=new AbortController();
  const back=document.createElement('button');back.textContent=t('返回地图');back.onclick=onClose;
  back.style.cssText='margin:20px;background:#fffaf1;min-height:44px;border:1px solid #bd936b;border-radius:30px;padding:0 16px;color:#20304b';
  root.append(back);
  const styled=localSchool?Promise.resolve():new Promise((ok,bad)=>{css.onload=ok;css.onerror=bad});
  if(localSchool){const style=document.createElement('style');style.textContent=localSchool.roofCss;root.append(style)}else{css.rel='stylesheet';css.href='roof/sky.css?v=47';root.append(css)}
  Promise.all([localSchool?localSchool.roofPage:fetch('roof/index.html?v=47',{signal:abort.signal}).then(r=>r.text()),styled]).then(([html])=>{
   if(!host.isConnected)return;
   const section=new DOMParser().parseFromString(html,'text/html').querySelector('#winter-204');
   root.append(section);const journey=roofBackdrop(root);abort.signal.addEventListener('abort',journey.dispose,{once:true});
   app=initWinter(section,{lang,onFlight:journey.takeOff,assetBase:'roof/',earned:hasRoofStamp(),onClose,onLang,onArchive:()=>openLights(),
    onSave(state){if(state.earned&&!hasRoofStamp()){storeRoof(roofKey());restoreRoofStamp()}},
    async getLights(){
     try{
      const [{total,messages,now}]=await Promise.all([call('lights',{},''),db.student&&!db.pending?refresh(true):null]);
      if(!Number.isInteger(total)||!Array.isArray(messages))throw Error('format');
      if(host.isConnected)app?.lights({total,messages,now,canSend:!!(!localSchool&&db.student&&synced&&!db.pending),status:db.works.wish?.status||'',updated:db.works.wish?.updated||0})
     }catch{if(host.isConnected)app?.lights({total:0,messages:[],canSend:false,status:'',offline:true})}
    },
    async onWish(value){
     let ok=false;
     if(synced&&db.student&&!db.pending&&value&&value.length<=64&&!['待审核','已通过'].includes(db.works.wish?.status))
       await submitWork('wish',{value,public:true},()=>{ok=true});
     if(host.isConnected)app?.sent(ok)
    }
   });
   back.remove()
  }).catch(e=>{if(host.isConnected){console.error(e);toast('当前网络未能连接校务处。')}});
  return ()=>{abort.abort();app?.destroy();paintRoofStamp()}
 })
}
// Only the connected school test service supports moderated public wishes.
async function openLights(year,page=0){
 pop('02.04','全校祝福灯','<section class="roofLights" aria-live="polite">…</section>');
 const root=panel.querySelector('.roofLights');
 try{
  const [{total,messages,year:shown,currentYear}]=await Promise.all([
   call('lights',{year,page},''),db.student&&!db.pending&&year==null?refresh(true):null
  ]);
  if(!root.isConnected||!modal.open)return;
  const form=shown!==currentYear?'<p class="fine">这一年的灯光已珍藏。</p>':'';
  const years=Array.from({length:currentYear-2026},(_,i)=>currentYear-i);
  root.innerHTML=`<div class="lightYears"><span>点灯档案</span>
   ${years.map(y=>`<button type="button" data-year="${y}" aria-pressed="${shown===y}">${y}</button>`).join('')}</div>
   <b>${copy('已点亮 {0} 扇窗',total)}</b>
   <progress max="204" value="${Math.min(204,total)}"></progress>
   <small>集齐 204 盏灯，解锁生日灯光秀。</small>${form}
   ${messages.map(message=>'<blockquote>'+plain(message)+'</blockquote>').join('')}
   ${page?'<button class="link" data-page="-1">上一页</button>':''}
   ${total>(page+1)*100?'<button class="link" data-page="1">下一页</button>':''}`;
  for(const b of root.querySelectorAll('[data-year]'))b.onclick=()=>openLights(+b.dataset.year);
  for(const b of root.querySelectorAll('[data-page]'))b.onclick=()=>openLights(shown,page+Number(b.dataset.page));
 }catch{
  root.innerHTML='<p>暂时连不上祝福墙，仍可观看烟花。</p>'
 }
 translate(root)
}

let radioEarned=false,radioSyncTimer;
const radioKey=()=>key+':radio:H:'+(db.student&&!db.pending?db.id:'guest');
function restoreRadioStamp(){
 const id=radioKey(),guest=key+':radio:H:guest';
 const cloud=!!db.works.hunt?.value?.includes('H');
 let saved=false;
 try{
  if(id!==guest&&localStorage.getItem(guest)==='yes'){
   localStorage.setItem(id,'yes');localStorage.removeItem(guest)
  }
  if(cloud)localStorage.setItem(id,'yes');
  saved=localStorage.getItem(id)==='yes'
 }catch{}
 radioEarned=saved||cloud;
 clearTimeout(radioSyncTimer);
 if(radioEarned&&synced&&!cloud&&id!==guest){
  radioSyncTimer=setTimeout(()=>{if(id===radioKey()&&!writing&&synced&&!db.works.hunt?.value?.includes('H'))submitWork('hunt',{value:'H'})},550)
 }
}
restoreRadioStamp();
function openRadio(){
 visit('radio',opts=>IrohaRadio.open({...opts,owner:radioKey(),earned:radioEarned,onStamp(){
  radioEarned=true;
  try{localStorage.setItem(radioKey(),'yes')}catch{}
  restoreRadioStamp();toast('已获得广播室 H 章！')
 }}))
}
function activity(kind){
 const [title,blurb,label,opts,n]=activities[kind],value=db.works[kind]?.value||'';
 pop('AFTER SCHOOL',title,`${tip(n,blurb)}<form id="work"><h3>${label}</h3>
 ${opts?opts.map(x=>`<label class="radio"><input name="value" type="radio" required value="${x}" ${x===value?'checked':''}>${x}</label>`).join(''):`<textarea aria-label="${label}" name="value" rows="3" required maxlength="${kind==='note'?240:80}">${esc(value)}</textarea>`}
 <small>仅本人及校务处可见，提交后可修改。</small><button class="primary">${value?'更新记录':kind==='stage'?'贴上一颗星':'交给贝扣'}</button></form>
 `);
 panel.dataset.activity=kind;
 if(opts)$('#work').onchange=e=>{const k=opts.indexOf(e.target.value);if(k>=0)panel.querySelector('.guideHead p').innerHTML=copy(['托住啦！咦，我的脸怎么比爪子大？','爱心有点歪，刚好贴着脸。','一、二……糟了，两只眼都闭上啦！'][k])}
 $('#work').onsubmit=e=>{e.preventDefault();const value=new FormData(e.target).get('value').trim();if(!value)return toast('请先填写内容。');submitWork(kind,{value},()=>{if($('#work'))$('#work button.primary').innerHTML=copy('更新记录');toast({note:'收好啦，这回可不让它飞走！',lucky:'分我一小点好运就够啦！',photo:'定格！这张我没眨眼吧？',stage:'按紧了，星星不会掉下来啦。'}[kind])})}
}
function clubValue(id){
 const value=db.works[id]?.value;
 if(!value)return '去看看';
 if(id==='photo')return esc(value);
 if(id==='quiz')return plain(value.split(' · ')[0]);
 return plain(value);
}
function clubs(){
 pop('CLUB ROOM','每天开放的活动室',`${tip(1,'我把椅子拉好啦。每场都能玩，一个人也行，不用另约。')}
 <h3>必修课</h3><p>朝会领取物料，之后按喜欢的顺序体验。</p>
 ${[['note','国语课 · 生日纸条'],['quiz','综合测验 · IROHA 小测'],['lucky','幸运黑板 · 今日小事']].map(([id,t])=>`<button class="clubRow" data-act="${id}"><b>${t}</b><span>${clubValue(id)}</span></button>`).join('')}
 <h3>选修课 · 美术角</h3><p>在现场取一张喜欢的拼贴素材，贴进大家共创的生日画里。自由参加，跳过也不影响集章。</p>`)
}
function quiz(){
 const qs=[['IROHA 是哪一个组合的成员？','ILLIT','贝扣合唱团'],['学园里播放的是哪首歌的纯音乐版？','My World','Magnetic'],['IROHA 的生日是？','2 月 4 日','1 月 31 日']];
 pop('QUIZ','IROHA 随堂小测',`${tip(5,'答完就算过关！上回我一紧张，把自己的名字也写进选项里了……')}<form id="quiz">${qs.map(([s,...a],i)=>`<h3>${s}</h3>${a.map((v,k)=>`<label class="radio"><input type="radio" required name="q${i}" value="${k}">${v}</label>`).join('')}`).join('')}<button class="primary">交卷</button></form>`);
 $('#quiz').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),answers=[0,1,0].map((n,i)=>+f.get('q'+i)),score=answers.filter((n,i)=>n===[0,1,0][i]).length;
 submitWork('quiz',{value:`${score}/3 · ${answers.map((n,i)=>qs[i][n+1]).join('、')}`},()=>pop('QUIZ','测验完成',tip(6,(answers[0]===1?copy("真有人选贝扣合唱团呀？我得练歌了！")+"<br>":score===3?copy("满分！借我抄……啊，借我鼓掌！")+"<br>":"")+copy('答对 {0} 道。答案是 ILLIT、Magnetic 和 2 月 4 日。',score))))}
}
const stampPoses=[4,5,2,6,3];
function hunt(){
 const found=achievements(),seed=parseInt((db.pending?code:db.id).slice(-6),16)||0;
 const wish=['今天会遇到一个同样喜欢这首歌的人。','下一张照片，记得把自己也放进去。','抬头看看，或许有一朵像贝扣的云。','把喜欢的事说出口，会得到一份小惊喜。','你来这里，就是贝扣今天的好运。'][seed%5];
 pop('LUCKY GIRL','集章卡',`<div class="stampRow">
 ${[...'IROHA'].map((l,i)=>`<span class="stamp${l} ${found.includes(l)?'stamped':''}">${found.includes(l)?tigerPic(stampPoses[i]):''}<b>${l}</b></span>`).join('')}</div>
 <p>${found.length===5?copy('咦……真的全部找回来了？'):copy('已找到 {0} / 5　·　一天可以全部集齐',found.length)}</p>
 <div class="luckSlip"><b>${copy('今日幸运签　·　座位 {0}',String(seed%50+1).padStart(2,'0'))}</b><br>${wish}<small>纪念号码，不指定实际座位</small></div>
 <details><summary>放课后 · 领小贴纸</summary><p>集齐五枚现场印章，凭纸质集章卡兑换贝扣限定贴纸。在小红书或微博带 #IROHA生日学园# 发布打卡内容，向工作人员出示可再领一枚贴纸。</p>
 <small>电子卡记录探索进度，兑换以现场盖章和工作人员核验为准。发布时记得遮住个人信息。</small></details>`)
}
async function collect(letter){
 if(!achievements().includes(letter))await submitWork('hunt',{value:letter});
 return achievements().includes(letter)
}
function exploreSchool(letter){
 const onFound=l=>l===letter?collect(l):false;
 visit(letter==='R'?'drawer':'gate',opts=>(letter==='R'?IrohaReplay:IrohaExplore).open({...opts,letter,onFound,onWeather:changeSeason}))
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
 const text=localSchool?(mine?'已排课':'可选'):!synced?t(connectionIssue?'待联网':'同步中'):mine?t('已预约'):count?t('余 {0} 席',count):t('已约满');
 el.innerHTML=(special(d,p)?'<em>'+t('切蛋糕')+'</em>':'')+text;
 el.setAttribute('aria-label',t(days[d])+' '+periods[p]+' '+t(lesson(d,p))+' '+text)
 });
 if($('#syncState'))$('#syncState').textContent=localSchool?'本机课表 · 仅供体验，不占现场名额':t(synced?'上海时间 · 联网试约，不作入场凭证':'未能同步 · 点此重试')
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
 <div class="extra row5">贝扣的幸运探索　·　集齐 I R O H A</div>
 <div class="extra row6">常驻课程　·　摄影社／广播部／舞台研究社</div>
 <button class="extra row7" data-act="party">1 月 31 日 15:00　·　生日特别场说明</button>
 <button class="extra row8" data-act="rules">到场须知</button></div>
 <div class="choices">${btn('home','回到课桌','light')}${btn('records','我的预约')}</div>
 <button class="caption" data-act="sync" id="syncState"></button>${reconnectBox}</div>`);
 paintSeats();refresh(true)
}
function ticket(t,controls=false){
 return `<article class="ticket ${t.cancelled?'old':''}"><small>${esc(t.id)}</small><strong>${t.cancelled?'已取消':'已预约'}</strong><h3>${copy(days[t.d])}　${periods[t.p]}</h3><p>${copy(lesson(t.d,t.p))} · ${copy('本人 1 位')}　${plain(t.mask)}</p>${controls&&!t.cancelled?btn('cancel:'+t.id,'取消预约','link',''):''}</article>`
}
function choose(d,p){
 if(localSchool)return chooseLocal(d,p);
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
 <p id="error" role="alert"></p><button class="primary">确认预约</button></form>`);
 const input=$('#contact');
 $('#book').onchange=e=>{if(e.target.name==='mode'){
 const sms=e.target.value==='sms';input.type=sms?'tel':'email';input.setAttribute('aria-label',sms?'手机号':'邮箱');input.value='';input.placeholder=sms?'11 位演示手机号':'iroha@example.com';input.setCustomValidity('');$('#error').textContent='';translate($('#book'))}};
 $('#book').onsubmit=e=>{
 e.preventDefault();const contact=input.value.trim();
 if(input.type==='tel'&&!/^1[3-9]\d{9}$/.test(contact))return $('#error').innerHTML=copy('请填写 11 位手机号。');
 change('book',{contact,d,p},()=>{
 const t=active().find(t=>t.d===d&&t.p===p);
  pop('CLASS PASS','选课成功',ticket(t)+tip(6,'回执夹好啦！我用尾巴压着。')+'<p class="fine">联网试约 · 请保存转校码以便换设备。</p>'+btn('exploreNow','跟贝扣去探索')+btn('home','回到课桌','link'))
 })
 }
}
const unlocked=()=>!!db.post&&Date.now()+skew>=db.post.due;

function home(){modelHome()}
function records(){
 const past=db.tickets.filter(t=>t.cancelled);
 pop('COURSE RECORD','我的预约',`${synced?active().map(t=>ticket(t,true)).join('')||'<p>夹回执的这一页，还是空的。</p>':reconnectBox}
 ${past.length?`<details><summary>${copy('已取消的预约（{0}）',past.length)}</summary>${past.map(t=>ticket(t)).join('')}</details>`:''}
 <p class="fine">联网试约 · 仅用于测试。</p>${btn('dismiss','回到课表')}`);
 connectionNotice()
}
function cancel(id,confirmed){
 const t=active().find(t=>t.id===id);if(!t)return;
 if(!confirmed)return pop('CHANGE OF PLAN','确定取消这节课？',ticket(t)+`<div class="line">${btn('records','保留预约','link','')}${btn('yes:'+t.id,'确认取消')}</div>`);
 change('cancel',{id},records);
}
const reviewPose=item=>item?.status==='已通过'?6:item?.status==='已退回'?5:item?7:3;
function gift(){
 if(db.entry?.status!=='已通过')return pop('DUTY LOG','值日生手册 · 进阶礼',
  tip(5,'活动申报通过后才可申请进阶礼。')+btn('mail','学园信箱')+btn('checkGift','刷新审核结果','link',''));
 const g=db.gift;
 pop('DUTY LOG','值日生手册 · 进阶礼',`
 ${tip(reviewPose(g),!g?'帮我按住这摞纸，风又来啦！在值日簿签名，就能申请纪念礼。':g.status==='已通过'?'通过啦！我高兴得尾巴都翘起来了。校务处也留了话哦。':g.status==='已退回'?'值日簿退回来了。看看校务处的留言，改好后再交一次吧。':'值日簿交好啦。我陪你等，尾巴都坐麻了。')}
 <p class="notice">校务处单独审核，礼物和具体领取条件待公布。申请结果不影响任何场次的预约。</p>
 ${g?`<article class="ticket"><strong>${esc(g.status)}</strong><h3 data-original>${esc(g.name)}</h3><p>${g.comment?plain(g.comment):'已签名'}</p><small data-original>${esc(g.reply)}</small></article>`:''}
 ${!g||g.status==='已退回'?`<form id="gift"><label>值日生签名<input maxlength="20" required value="${name()}"></label>
 <label>值日记录（选填）<textarea maxlength="150" rows="3" placeholder="我想负责装订生日班刊。">${esc(g?.comment)}</textarea></label>
 <button class="primary">${g?'重新申请':'签名并申请进阶礼'}</button></form>`:''}
 <div class="line lower">${btn('mail','学园信箱','link')}${btn('checkGift','刷新审核结果','link')}</div>`);
 if($('#gift'))$('#gift').onsubmit=e=>{
 e.preventDefault();submitWork('gift',{name:$('#gift input').value.trim(),comment:$('#gift textarea').value.trim()},gift)
 }
}
function checkPost(){
 const unread=unlocked()&&!db.opened;
 const b=$('nav [data-act=mail]');
 if(b){b.classList.toggle('dot',!!unread);b.setAttribute('aria-label',t(unread?'学园信箱 · 有新信':'学园信箱'))}
 const hint=$('#waiting');
 if(hint&&modal.open&&unlocked())mail()
}
function mail(){
 const m=db.post;
 if(!unlocked()){
 pop('INBOX','学园信箱',`${tip(7,'呼噜……啊，我在等信呢。才没有趴在信箱上睡着！')}${m?'<span id="waiting"></span>':'<p class="fine">线上入班不占现场名额。</p>'+btn('joinOnline','加入线上班级')}`);return;
 }
 const sms=m.channel==='短信';
 pop('INBOX','学园信箱',`<p class="fine">${m.channel==='学园信箱'?t('校务处来信'):copy('模拟'+m.channel+' · 收件人 {0} · {1}',m.mask,new Date(m.due).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))}</p>
 <article class="letter"><strong>伊利特学园校务处</strong><h3>关于第 0204 号申请的回函</h3>
 <p>${sms?'【伊利特学园】生日班会申请已退回。请返回学园信箱查看退件理由，与同班同学一起补交材料。':`${copy('{0}，你好。',db.student.name)}<br>我们收到了筹备委员会的生日班会申请。很遗憾，申请表上有一项无法认定。请全班同学回到学园，查阅随信附上的退件通知书。`}</p>
 ${btn('return','查看退件通知')}</article>${db.entry?.status==='已通过'?`<article class="letter"><strong>伊利特学园校务处</strong><h3>值日生手册 · 进阶礼</h3>${btn('gift','值日生纪念礼')}</article>`:''}${m.channel==='学园信箱'?'':'<small>'+t('仅在站内模拟送达。')+'</small>'}`);
}
function returned(){
 if(!unlocked())return mail();
 if(!db.opened){db.opened=true;checkPost();call('opened').catch(()=>{db.opened=false})}
 pop('FILE Nº 0204','生日会申请退件通知',`<article class="letter"><b>致 IROHA 生日筹备委员会</b><div class="stamp">退 件</div>
 <p>申请事项　为 IROHA 举办生日班会</p><p>退件理由　“预期成绩”一栏留空，无法核算学分。请补充活动成果后再次申报。</p><p class="sign">伊利特学园校务处</p></article>
 ${tip(5,"贝扣在纸背上写了两行字")}
 <p>“一首歌唱完了，大家还舍不得走，这算几分呀？<br>我算不出来。你愿意和我一起，把它写下来吗？”</p>
 ${btn('material',db.entry?'查看我的申报页':'一起补交申报材料')}<div class="lower">${btn('archive','查看班级申报册','link')}</div>`);
}
function material(){
 if(!unlocked())return mail();
 const entry=db.entry;
 if(entry?.status==='已通过')return pop('CLASS APPLICATION','不计分的活动申报表',`<article class="letter">${plain(entry.plan)}<p>${plain(entry.result)}</p></article><p>${copy(entry.status)}　${plain(entry.reply)}</p>`);
 pop('CLASS APPLICATION','不计分的活动申报表',`<p>每人写一件想为 IROHA 做的事，和一个无法用分数衡量的结果。这份材料只用于生日班刊，不影响特别场抢票。</p>
 ${entry?'<p class="notice">'+copy(entry.status)+'　'+plain(entry.reply)+'</p>':''}
 <form id="apply"><label>想和大家一起做的事<input maxlength="50" required placeholder="把全班的祝福折成纸飞机" value="${esc(entry?.plan)}"></label>
 <label>我们期待的结果<textarea required maxlength="240" rows="4" placeholder="等她拆到最后一架，还能听见大家的笑声。">${esc(entry?.result??db.note)}</textarea></label>
 <label class="radio"><input type="checkbox" name="share" ${entry?.share?'checked':''}>审核通过后，同意在班级申报册展示昵称与本页内容</label>
 <p class="fine">${copy('署名 {0} · 默认只交给校务处审核。请勿填写私人联系方式。',db.student.name)}</p><button class="primary">${entry?'更新':'提交'}我的一页</button></form>`);
 $('#apply').onsubmit=e=>{
  e.preventDefault();submitWork('entry',{plan:$('#apply input').value.trim(),result:$('#apply textarea').value.trim(),share:$('#apply [name=share]').checked},material)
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
 <h3>同学们的答卷</h3><p class="fine">只展示已同意公开、经校务处审核的最新 100 页。</p>${pages.map(letter).join('')}${btn('archive','刷新申报册','link','')}`)
 }catch(e){if(tag===$('#title'))pop('CLASS ALBUM','暂时无法同步',statusMessage(e.message)+btn('archive','重试'))}
}

function enter(){
 if(screen!=='invite')return;
 if(db.student){readingID=false;route('register');return issued()}
 if(noMotion){route('register');return card()}shell.dispatchEvent(new Event('school-arrival'));
 screen='walk';
 document.body.dataset.scene='walk';
 fade(()=>{render('arrival','campus','');pending=setTimeout(()=>{if(!modal.open)card()},970)});
}
function openCafe(){
 const owner=bookOwner();
 visit('cafe',opts=>IrohaCafe.open({...opts,owner,onReceipt:v=>saveReceipt(v,owner)}))
}
function receiptStore(mode,op){
 return new Promise((ok,bad)=>{
  const req=indexedDB.open('iroha-handbook-2027',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('receipts',{keyPath:'uid'});
  req.onerror=()=>bad(req.error);
  req.onsuccess=()=>{
   const base=req.result,tx=base.transaction('receipts',mode),result=op(tx.objectStore('receipts'));
   tx.oncomplete=()=>{base.close();ok(result.result)};
   tx.onabort=()=>{base.close();bad(tx.error)}
  }
 })
}
const bookOwner=()=>db.student&&!db.pending?db.id:'guest';
async function saveReceipt(v,source){
 if(source!==bookOwner())return false;
 if(!v||typeof v!=='object'||v.id==null)return;
 const safe=(s,n)=>typeof s==='string'?s.slice(0,n):'';
 const image=safe(v.image,1300000);
 if(image&&(!/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(image)||v.image.length!==image.length))return;
 const owner=bookOwner(),uid=owner+':'+String(v.id).slice(0,140);
 try{
  await receiptStore('readwrite',s=>s.put({uid,owner,image,at:Date.now(),title:safe(v.title,80),text:safe(v.text,400),date:safe(v.date,60),peer:safe(v.peer,40)}));
  deskFlag('ticket',true);notifyModel();toast('小票已收进本机手册。');return true
 }catch{toast('请保留食堂下载的小票。');return false}
}
function achievements(){
 const got=(db.works.hunt?.value||'')+(radioEarned?'H':'')+(hasRoofStamp()?'A':'');
 return [...'IROHA'].filter(m=>got.includes(m)).join('')
}
function handout(){return {lang:CampusText.language(),marks:achievements(),student:!!db.student}}
function backToMap(){home()}
function guide(){schoolMap()}
// A separate notebook or shop dialog replaces its parent, then returns to it.
function openLeaf(show,parent=handbook){
 close();show();
 const leaf=document.querySelector('dialog[open]');
 leaf?.addEventListener('close',()=>{if(!modal.open&&!visitActive&&screen==='home'&&!document.querySelector('dialog[open]'))parent()},{once:true})
}
function keepsake(){
 if(achievements().length===5)openLeaf(()=>IrohaKeepsake.open({...handout(),db}))
}
function mapUnavailable(){
 guide();const m=$('#iroha-guide');
 const r=m?.querySelector('.ig-route>span');if(r)r.textContent=t('尚未连上校务处，请在手册中刷新云端记录。')
}
function shop(){
 if(!db.student)return card();
 if(!synced||!db.wallet)return mapUnavailable()
 const owner=code;
 visit('shop',opts=>IrohaStore.scene({...opts,getWallet:()=>db.wallet,async redeem(item){
  if(writing||owner!==code||!synced)throw Error(t('尚未提交，请重试。'));
  writing=true;revision++;
  try{
   const state=await call('redeem',{item},owner);
   if(code!==owner)throw Error();
   applyState(state);return state.wallet
  }catch(err){
   throw Error(t(err.message||'尚未提交，请重试。'))
  }finally{writing=false}
 }}))
}
function mates(){
 if(!db.student)return card();
 if(!synced)return mapUnavailable()
 visit('mates',opts=>IrohaMates.open({...handout(),...opts,wallet:db.wallet,api:peerUpdate}))
}
async function journal(){
 const owner=bookOwner(),from=$('#title');let extras=[];
 try{extras=(await receiptStore('readonly',s=>s.getAll())).filter(a=>a.owner===owner).sort((a,b)=>b.at-a.at)}catch{}
 if(db.student&&synced)try{
  const data=await call('mates',{op:'state'});
  for(const row of data.diaries||[]){
   if(row.state==='pass')extras.push({kind:'mates',title:t('交换日记'),text:row.text,date:row.day})
  }
 }catch{}
 if(owner!==bookOwner()||!modal.open||$('#title')!==from)return;
 openLeaf(()=>IrohaJournal.open({...handout(),db,extras,async removeReceipt(item){
  if(owner!==bookOwner()||item.owner!==owner||!item.uid||!extras.includes(item))return false;
  await receiptStore('readwrite',s=>s.delete(item.uid));deskFlag('ticket',extras.some(x=>x.uid&&x.uid!==item.uid));notifyModel();return true
 }}))
}
function memories(){
 if(!db.student)return card();
 if(!synced)return toast('尚未连上校务处，请在手册中刷新云端记录。');
 const owner=code;
 openLeaf(()=>IrohaMemories.open({lang:CampusText.language(),async request(op,payload={}){
  if(localSchool)return localSchool.memory(op,payload);
  if(owner!==code||!labHost)throw Error(t('尚未提交，请重试。'));
  await schoolGateway.connect();const body=new FormData();body.set('code',owner);body.set('op',op);
  for(const name of ['id','kind','text','image','share','print']){
   const v=payload[name];
   if(v!=null)body.set(name,typeof v==='boolean'?v?'1':'0':v)
  }
  const res=await fetch(schoolGateway.path('/api/memories'),{method:'POST',body,cache:'no-store',credentials:'same-origin'});
  if(!res.ok)throw Error(t((await res.json()).error||'尚未提交，请重试。'));
  return op==='image'?res.blob():res.json()
 }}))
}
const actions={
 guide,handbook,backToMap,backToBook,settings,season:()=>changeSeason(document.body.dataset.magic!=='bloom'),
 memories,journal,keepsake,joinOnline:()=>change('online',{},()=>{mail();toast('已加入线上班级')}),
 flipPoster,restorePoster:board,takeO:async()=>{if(await collect('O')&&screen==='board')flipPoster()},
 replayIntro:()=>intro(),bag:()=>intro(1,true),skip:invite,next:()=>intro(introIndex+1),enter,card:()=>{readingID=true;card()},edit:()=>card(true),tiger,download:studentPNG,
 home,table,records,clubs,party,quiz,rules,gift,hunt,transfer,copy:copyCode,signout,dismiss:close,
 checkGift:async()=>{await refresh(true);if(modal.open)gift()},sync:()=>refresh(),
 sound:play,mail,return:returned,material,archive,
 ...Object.fromEntries(Object.keys(activities).map(k=>[k,()=>activity(k)]))
};
document.addEventListener('click',e=>{
 if(visitActive&&!modal.open)return;
 if(screen==='invite'&&!modal.open&&e.target===stage)return enter();
 const target=e.target.closest('[data-act],[data-slot]');if(!target||target.disabled)return;
 if(target.dataset.slot)return choose(...target.dataset.slot.split('-').map(Number));
 const [a,id]=target.dataset.act.split(':');
 if(a==='cancel'||a==='yes')return cancel(id,a==='yes');
 // Start only on the student's first interaction, never on page load or after a manual pause.
 if(startWithStory&&['next','bag','enter','skip','table','guide','handbook'].includes(target.dataset.act))play(true);
 if(a==='next'&&stage.classList.contains('leaving'))return;
 actions[a]?.();
});
addEventListener('online',()=>refresh(true));
addEventListener('offline',()=>connectionFailed(new ConnectionError('当前设备已离线。')));
addEventListener('storage',e=>{if(e.key===key&&(!e.newValue||JSON.parse(e.newValue).code!==code))location.reload()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){refresh(true);checkPost()}});
setInterval(()=>{checkPost();notifyModel()},1000);
setInterval(()=>{if(!document.hidden&&db.student)refresh(true)},18000);

// Executed in the existing school's closure. Only actions and safe summary state
// cross into the 3D view. The student ID, token and contact data stay here.
const newArrival=!location.hash
const shell=document.getElementById('campus3d')
let directLesson=false
let pushedHash='',launched=false,route=null,init=null,lastNotified='',lastLayer=false
function notifyModel(){
 const flags=JSON.stringify(operations.summary())
 if(flags!==lastNotified){
  lastNotified=flags;shell.dispatchEvent(new Event('school-change'))
 }
}
function layerChanged(){
 const full=screen!=='home'&&screen!==''
 const back=$('#return-model b')
 const text=screen==='table'?line('回到课桌','My desk','내 책상','机に戻る'):screen==='intro'||screen==='invite'?line('自由漫游','Explore','자유 탐험','自由に歩く'):line('回到学园','Back to school','학원으로','学園に戻る')
 if(back.textContent!==text)back.textContent=text
 const blocked=!!(full||visitActive||document.querySelector('dialog[open]'))
 if(blocked!==shell.inert)shell.inert=blocked
 document.body.toggleAttribute('data-on-campus',!full)
 shell.toggleAttribute('data-document',full||!!visitActive)
 const inside=!!(full||visitActive||document.querySelector('dialog[open]'))
 if(launched&&inside&&!lastLayer&&!history.state?.inSchool){
  try{pushedHash=location.hash;history.pushState({inSchool:true},'',location.href)}catch{}
 }
 if(!inside&&lastLayer&&history.state?.inSchool){
  try{
   if(pushedHash===location.hash)history.back()
   else history.replaceState(null,'',location.href)
  }catch{}
 }
 if(lastLayer!==inside||shell.dataset.page!==screen){
  shell.dataset.page=screen
  lastLayer=inside
  shell.dispatchEvent(new Event('school-layer'))
 }
 notifyModel()
}
function modelHome(){
 clearTimeout(chapterTimer);clearTimeout(pending)
 if(screen==='intro'||screen==='invite')introIndex=0
 const sit=screen==='issued'&&!readingID
 const toDesk=screen==='table'||(screen==='invite'&&db.student)
 readingID=false;loadSequence++;raw=null
 close()
 screen='home';document.body.dataset.scene=screen
 stage.classList.remove('leaving');stage.replaceChildren()
 if(db.student){db.last='home';save()}
 toolbar()
 if(toDesk&&route&&shell.dataset.scene!=='classroom')route('classroom')
 if(sit&&route){homeroom();return}
 // Allow a successor dialog to open before deciding to pop the previous history entry.
 queueMicrotask(layerChanged)
}
function leavePaper(){
 if(writing)return
 const other=$('dialog[open]:not([aria-labelledby="title"])')
 if(modal.open)dismiss()
 else if(other){if(other.requestClose)other.requestClose();else other.close()}
 else if(visitActive)visitActive.exit()
 else if(readingID&&screen==='card'&&db.student)issued()
 else if(screen!=='home'){readingID=true;modelHome()}
}
function schoolMap(){
 IrohaGuide.open({...handout(),go(id){
  const dest={campus:'gate',room:'school',library:'library',track:'track',roof:'roof',cafe:'cafe',shop:'shop',walk:'walk',bird:'bird'}[id]
  if(dest)route(dest)
 }})
}
function schoolInit(){
 let old
 try{old=JSON.parse(localStorage.getItem(key))}catch{}
 if(old?.student&&/^[a-f0-9]{32}$/.test(old.code)){
  code=old.code;db.student=old.student;db.last=old.last;db.id=old.id;db.pending=!!old.pending
 }
 modelHome()
 if(db.student)return refresh(true).then(()=>{
  if(!db.student||!synced)return
  // Reconcile the two keepsakes without blocking the desk or requesting any writes.
  const owner=bookOwner()
  receiptStore('readonly',s=>s.getAll()).then(entries=>{
   if(owner===bookOwner()){deskFlag('ticket',entries.some(x=>x.owner===owner));notifyModel()}
  }).catch(()=>{})
  if(!localSchool)peerUpdate({op:'state'}).catch(()=>{})
 })
}
function stampPoster(){
 const stamped=achievements().includes('O')
 pop('BROADCAST  ·  FM 02.04','广播部',tip(2,stamped?'已收录':'给 IROHA 点一首歌')+
 '<button class="stamp-back" id="pin-O"><b>O</b><span>'+copy(stamped?'已收录':'收下 O 章')+'</span></button>')
 const pin=$('#pin-O')
 pin.disabled=stamped
 pin.onclick=async()=>{
  pin.disabled=true
  if(await collect('O')){pin.querySelector('span').textContent=t('已收录');notifyModel()}
  else pin.disabled=false
 }
}
const actions3d={
 first:()=>intro(),admit:()=>{readingID=!!db.student;card()},trail:()=>fieldNotes(),course:homeroom,
 booth:()=>{readingID=!!db.student;card(true)},desk:()=>{if(!['classroom','seat'].includes(shell.dataset.scene))route('classroom');table()},book:handbook,post:mail,journal:()=>{handbook();journal()},
 gate:()=>{route('gate');exploreSchool('I')},drawer:()=>{route('drawer');exploreSchool('R')},cafe:openCafe,radio:openRadio,
 roof:openRoof,wall:openLights,mates,shop,map:schoolMap,sound:play,settings,
 rules,clubs,photo:()=>activity('photo'),stage:()=>activity('stage'),party,
 poster:stampPoster,transfer
}
Object.assign(actions3d,{quiz,note:actions.note,lucky:actions.lucky})
const needsStudent=new Set(['course','desk','book','journal','post','gate','drawer','shop','mates','photo','stage','clubs','poster','note','quiz','lucky'])
function registration(action){
 pop('IROHA DAY　·　2027','新生报到',tip(4,'靠窗的座位给你留好啦！同桌，我该怎么叫你呀？')+
 '<div class="choices">'+btn('beginCard','领取学生证')+(localSchool?'':btn('transfer','已有学生证？','light'))+'</div>')
}
actions.beginCard=()=>{readingID=false;card()}
const operations={
 async run(v){
  if(!Object.prototype.hasOwnProperty.call(actions3d,v)||writing)return
  if(needsStudent.has(v)&&!db.student){registration(v);return}
  if(['mates','shop','desk'].includes(v)&&db.student&&!synced){
   if(init)await init
   if(!synced)await refresh(true)
   if(!synced&&v!=='desk'){toast('尚未连上校务处，请在手册中刷新云端记录。');return}
  }
  directLesson=['note','quiz','lucky'].includes(v)
  actions3d[v]()
  layerChanged()
 },
 summary:()=>({...deskState(),student:!!db.student,marks:achievements(),mail:!!(unlocked()&&!db.opened),sound:!music.paused,synced,local:!!localSchool,lang:CampusText.language()}),
 attach(go){
  route=go;launched=true
  $('#loading-school')?.remove()
  if(!localSchool&&/^[a-f0-9]{32}$/.test(new URLSearchParams(location.search).get('join')||'')){
   go('cafe');openCafe()
  }else if(new URLSearchParams(location.search).get('story')==='1'||(!db.student&&(newArrival||location.hash==='#gate'))){
   intro()
  }else if(db.student&&newArrival){
   if(shell.dataset.scene!=='classroom')route('classroom')
  }
  layerChanged()
 },
 get lang(){return CampusText.language()},
 async getLights(){
  const [q]=await Promise.all([call('lights',{},''),db.student&&!db.pending?refresh(true):null])
  return {...q,canSend:!!(!localSchool&&db.student&&synced&&!db.pending),status:db.works.wish?.status||'',value:db.works.wish?.value||'',updated:db.works.wish?.updated||0}
 },
 async onWish(value,year){
  let ok=false
  if(synced&&db.student&&!db.pending&&value&&value.length<=64&&!['待审核','已通过'].includes(db.works.wish?.status))
   await submitWork('wish',{value,public:true,year},()=>{ok=true})
  return ok
 }
}
const modelObserver=new MutationObserver(layerChanged)
modelObserver.observe(document.body,{childList:true,attributes:true,attributeFilter:['data-scene','data-visit','open'],subtree:true})
document.querySelector('#return-model').onclick=leavePaper
addEventListener('popstate',()=>{if(shell.inert)leavePaper()})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&screen!=='home'&&!event.defaultPrevented&&!document.querySelector('dialog[open]')&&!visitActive)leavePaper()
})
for(const event of ['playing','pause','ended'])music.addEventListener(event,notifyModel)
shell.school=operations
function deskState(){
 const today=new Date(Date.now()+skew+8*3600000)
 const lessons=active().map(({d,p})=>[d,p])
 return {lessons,receipt:deskFlag('ticket'),note:deskFlag('note'),birthday:today.getUTCMonth()===1&&today.getUTCDate()===4}
}
function deskFlag(type,set){
 if(!db.student)return false
 const k='iroha:model:'+bookOwner()+':'+type
 try{if(set!==undefined)localStorage.setItem(k,set?'1':'0');return localStorage.getItem(k)==='1'}catch{return false}
}
async function peerUpdate(payload){
 const owner=bookOwner(),data=await call('mates',payload)
 if(owner===bookOwner()&&data.diaries){
  deskFlag('note',data.diaries.some(x=>x.state==='pass'&&(x.received||x.otherId)))
  notifyModel()
 }
 return data
}
init=Promise.resolve(schoolInit()).finally(()=>{init=null;notifyModel()})


// This script runs inside the original student closure, alongside student-adapter.
function line(zh,en,ko,ja){
 return [zh,en,ko,ja][['zh','en','ko','ja'].indexOf(CampusText.language())]||zh
}
function heading(n){
 return '<i>0'+(n+1)+'</i>　'+[
  line('开学日','First day','개학 날','始業式'),
  line('靠窗的课桌','By the window','창가 자리','窓際の席'),
  line('自由探索','After class','쉬는 시간','休み時間')
 ][n]
}
function greeting(){
 return '<b class="school-welcome">'+line('开学啦！贝扣欢迎你来伊利特学园！','Welcome to ILLIT School! I’m Baekko.','아일릿 학원에 온 걸 환영해! 나는 백꼬야.','イリット学園へようこそ！ベッコだよ。')+'</b>'
}
function dialogue(chapter,pose,words,buttons){
 const picture=pose===6?'roof/love.webp':pose===2?'roof/wave.webp':'art/airmail.webp'
 render('conversation','desk','<section class="talk firstLetter homeroom" aria-labelledby="speaker"><img class="courier" alt="" src="'+picture+'"><span id="speaker" class="label">贝扣</span><span class="chapter-mark">'+heading(chapter)+'</span><span class="words" aria-live="polite">'+words+'</span><div class="letterActions">'+buttons+'</div></section>')
}
function homeroom(){
 route('classroom')
 const note=localSchool?'左边的课表能试排一节课，只记在本机。':'想在上海见面，先翻左边的课表试约吧！'
 dialogue(1,2,plain(db.student.name)+'，'+line('给你留了靠窗的座位！'+note+'也可以点「自由探索」，我在路标旁等你，一起去天台试飞！','This window seat is yours! Pick a class on the left, unfold the map or open your handbook.','창가 자리야! 왼쪽 시간표로 수업을 고르고 지도와 수첩도 열어 봐.','窓際の席だよ。左の時間割で授業を選んで、地図と手帳も見てね。'),
 btn('sitDown',line('坐到我的课桌','Take my seat','자리에 앉기','席に着く')))
}
function fieldNotes(){
 modelHome()
 schoolMap()
}
actions.sitDown=modelHome
actions.lostPages=()=>modelAction('trail')
actions.takePhoto=()=>modelAction('camera')
function modelAction(action){
 modelHome()
 shell.dispatchEvent(new CustomEvent('school-action',{detail:action}))
}
actions.exploreNow=fieldNotes
actions.charm=()=>modelAction('seat')
actions.clues=()=>modelAction('trail')
actions.roam=()=>{modelHome();route('walk')}
actions.desk=homeroom
function localInfo(){
 pop('IROHA DAY　·　LOCAL','我的本机手册',tip(4,'课表、集章、来信和小物都保存在当前浏览器。本机体验不提交预约、不公开留言，也不会自动转成线上记录。')+btn('dismiss','知道啦'))
}
function offerOffline(){
 const area=panel.querySelector('.deskSettings')
 if(!area)return
 if(localSchool){
  const info=document.createElement('button')
  info.innerHTML=icon('notebook')+'本机体验说明'
  info.onclick=localInfo;area.append(info)
  return
 }
 if(!navigator.serviceWorker||!window.caches)return
 const key='iroha-model-offline-v1',url=new URL('./day.bin',location.href).href
 const button=document.createElement('button')
 button.id='pack-school'
 button.innerHTML=icon('down')+'<span>保存离线学园</span><b>约 24 MB</b>'
 const label=button.querySelector('span'),status=button.querySelector('b')
 const note=document.createElement('p');note.className='fine';note.setAttribute('role','status')
 note.textContent='保存后，断网再打开这个网址也能玩。离线课表只作体验，和联网预约分开保存。'
 area.append(button,note)
 function ready(){
  label.textContent='更新离线学园';status.textContent='已保存'
  note.textContent='已保存在这个浏览器。断网时重新打开学园即可体验，联网预约与本机课表分开保存。'
 }
 caches.match(url,{cacheName:key}).then(r=>{if(r&&!button.disabled)ready()}).catch(()=>{})
 button.onclick=async()=>{
  button.disabled=true;status.textContent='正在保存…'
  try{
   const manifest=await fetch('./offline/template.json?v=7837559a54',{cache:'no-cache',credentials:'omit'})
   if(!manifest.ok||manifest.redirected)throw Error('download')
   const parts=await manifest.json()
   const total=(parts.length-1)/2
   let cursor=1,completed=0
   async function worker(){
    while(cursor<parts.length){
     const i=cursor;cursor+=2
     const {file,b64}=parts[i]
     if(!/^(?:[a-z0-9-]+\/)*[\w-]+\.(?:webp|mp3|png|woff2|js)$/i.test(file))throw Error('unsafe asset')
     const res=await fetch('./'+file,{credentials:'omit'})
     if(!res.ok||res.redirected)throw Error('download')
     if(b64){
      const blob=await res.blob()
      parts[i]=await new Promise((ok,bad)=>{
       const reader=new FileReader()
       reader.onload=()=>ok(reader.result.split(',')[1])
       reader.onerror=()=>bad(reader.error)
       reader.readAsDataURL(blob)
      })
     }else parts[i]=(await res.text()).replaceAll('\r','').replace(/<\/script/gi,'<\\/script')
     status.textContent=++completed+' / '+total
    }
   }
   await Promise.all([worker(),worker(),worker(),worker()])
   const bytes=await new Blob(parts).arrayBuffer()

   const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('')
   if(hash!=='eac90d857049949cd8aecee414efae6d54268da48bd3e3238995d1d2bc8bfecd')throw Error('wrong version')
   await navigator.serviceWorker.register('./model-sw.js?v=7837559a54',{scope:'./',updateViaCache:'none'})
   await navigator.serviceWorker.ready
   const cache=await caches.open(key)
   await cache.put(url,new Response(bytes))
   ready()
  }catch{status.textContent='重试';note.textContent='未能保存，请检查网络和浏览器可用空间，刷新后再试。'}
  finally{button.disabled=false}
 }
}
function chooseLocal(d,p){
 const mine=active().find(row=>row.d===d)
 if(mine)return pop('TIMETABLE','这天已经排好课啦',ticket(mine,true)+'<p>想换时间的话，先取消这节课。</p>')
 pop('TIMETABLE','确认排课',tip(special(d,p)?6:4,'<b>'+days[d]+'　'+periods[p]+'</b><br>'+lesson(d,p))+
  '<p>'+(special(d,p)?'这节课要猜歌、跳舞、唱生日歌，还要一起切蛋糕！':'一起写生日纸条、拍照、找印章。')+'</p><p class="notice">仅保存在本机，不提交预约，不占现场名额。</p>'+btn('saveLesson','记入我的课表'))
 $('[data-act=saveLesson]').onclick=()=>change('book',{d,p},()=>{
  pop('TIMETABLE','已记入本机课表',ticket(active().find(x=>x.d===d&&x.p===p))+tip(6,'课表圈好啦！要不要摊开地图，去找找被风吹走的手稿？')+btn('exploreNow','跟贝扣去探索')+btn('home','回到课桌','link'))
 })
}
// Unlock audio on a gesture even when the user enters via a room link.
document.addEventListener('click',event=>{
 if(!startWithStory)return
 const target=event.composedPath().find(el=>el.tagName==='BUTTON')
 if(!target||target.matches('[data-act=sound],.bgm-btn,[data-track],[data-action=music],[data-object=music]'))return
 play(true)
},true)
function inScene(host,id){
 const root=host.shadowRoot
 if(id==='radio'&&root){
  const style=document.createElement('style')
  style.textContent=':host,main,.scene,.radio-surface{background:transparent!important}.scene .room,.scene .spot{display:none!important}'
  root.append(style)
 }
 if(localSchool)localSchool.decorate(host,id)
}
function roofBackdrop(root){
 const style=document.createElement('style')
 style.textContent='#winter-204,#winter-204 .playfield,#winter-204 .playfield[data-part]{background:transparent!important}#winter-204 .day,#winter-204 .night{display:none!important}#winter-204 header,#winter-204 footer{background:#fffaf0f7}#winter-204 .dialogue{background:#fffaf0ed}'
 root.append(style)
 const field=root.querySelector('.playfield'),night=root.querySelector('.night')
 const paint=()=>{
  if(!field.isConnected)return
  if(field.dataset.part!=='3')stop()
  const dark=+field.dataset.part>=4
  if((shell.dataset.scene==='party')!==dark)route(dark?'party':'roof')
  if(dark)shell.dispatchEvent(new CustomEvent('window-count',{detail:Number(night.dataset.count)||0}))
 }
 let flying=false
 function stop(){
  if(!flying)return
  flying=false
  field.querySelector('.tryMotion')?.remove()
  shell.dispatchEvent(new Event('school-land'))
 }
 const watcher=new MutationObserver(paint)
 watcher.observe(field,{attributes:true,attributeFilter:['data-part']})
 watcher.observe(night,{attributes:true,attributeFilter:['data-count']})
 return {
  takeOff(land,low){
   if(low){
    const animate=document.createElement('button')
    animate.type='button'
    animate.className='tryMotion'
    animate.textContent=line('播放飞行动画','Play flight','비행 재생','飛行を再生')
    animate.style.cssText='position:absolute;bottom:14px;left:50%;translate:-50%;pointer-events:auto;background:#fffbef;color:#22334f;border:1px solid #be966d;white-space:nowrap;border-radius:22px;padding:7px 16px'
    field.querySelector('.skyjourney').append(animate)
    animate.onclick=()=>{
     animate.remove()
     shell.dispatchEvent(new CustomEvent('school-flight',{detail:{field,turn:field.querySelector('.journeyTurn'),land,low:false}}))
    }
   }
   flying=true
   const turn=field.querySelector('.journeyTurn')
   shell.dispatchEvent(new CustomEvent('school-flight',{detail:{field,turn,land,low}}))
  },
  dispose(){watcher.disconnect();stop()}
 }
}

})()