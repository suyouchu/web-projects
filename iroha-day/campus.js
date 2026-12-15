'use strict';
const $=s=>document.querySelector(s);
const stage=$('#stage'),modal=$('dialog'),panel=$('#panel'),scene=$('#scenery');
const icon=n=>`<svg aria-hidden="true"><use href="#${n}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(a,t,c='primary',i='arrow')=>`<button type="button" class="${c}" data-act="${a}">${t}${i?icon(i):''}</button>`;
const round=(a,n,t)=>`<button type="button" class="round" data-act="${a}" aria-label="${t}" title="${t}">${icon(n)}</button>`;
const assets={gate:'art/gate.webp',campus:'art/campus.webp',desk:'art/desk.webp',board:'art/board.webp',invite:'art/invite.webp',register:'art/register.webp',schedule:'art/schedule.webp',cake:'assets/cake.png',cream:'assets/cream.png',soda:'assets/soda.png'};
const key='irohaday:2027:demo:v1',DELAY=300000;
let db={tickets:[],gift:null,note:''},canSave=true;
try{const data=JSON.parse(localStorage.getItem(key));if(data?.tickets)db=data}catch{canSave=false}
db.id??=`27-0204-${String(crypto.getRandomValues(new Uint32Array(1))[0]%10000).padStart(4,'0')}`;
const name=()=>esc(db.student?.name||'新同学');
let toastTimer;
function toast(s){const el=$('#status');el.textContent=s;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3400)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(db));canSave=true}
 catch{canSave=false;toast('记录无法保存在此浏览器，请在离开前下载学生证。')}
}
function pop(tag,title,content,style=''){
 modal.className=style;
 panel.innerHTML=`<div class="folio">${icon('bloom')} ${tag}</div><h2 tabindex="-1" id="title">${title}</h2>${content}`;
 if(!modal.open)modal.showModal();
 $('#title').focus({preventScroll:true});modal.scrollTop=0;
}
function close(){if(modal.open)modal.close()}
$('#closeDialog').onclick=close;
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}};
let screen='',pending,chapterTimer,music,playing=false,beat,tick=0;
const noMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#flurry').innerHTML=Array.from({length:16},(_,i)=>`<i style="left:${(i*29)%109}%;animation-delay:-${i*2.855}s;animation-duration:${9+(i*7)%10}s;scale:${.52+i%5*.15}"></i>`).join('');
function toolbar(){
 $('nav').innerHTML=(screen==='intro'?btn('skip','跳过序章','pill','skip'):'')+
 (db.student&&screen!=='intro'?round('mail','mail','学园信箱'):'')+
 round('sound',playing?'music':'muted',playing?'关闭音乐':'开启音乐')+round('map','menu','学园手册');
 $('nav [data-act=mail]')?.classList.toggle('dot',unlocked()&&!db.opened);
}
function play(){
 music??=new AudioContext();
 music.resume();playing=!playing;toolbar();clearInterval(beat);
 if(!playing){music.suspend();return}
 const melody=[76,79,81,83,0,79,76,74,72,76,79,74,0,72,71,67,69,72,76,79,0,76,74,72,67,71,74,76,0,74,72,0];
 const chime=(pitch,level)=>{
 const o=music.createOscillator(),g=music.createGain(),now=music.currentTime;
 o.frequency.value=440*2**((pitch-69)/12);
 g.gain.setValueAtTime(.00001,now);g.gain.exponentialRampToValueAtTime(level,now+.03);g.gain.exponentialRampToValueAtTime(.00001,now+2.5);
 o.connect(g);g.connect(music.destination);o.start();o.stop(now+2.6)};
 const step=()=>{const n=tick++%32;if(n%4===0)chime([48,55,53,55,45,52,53,55][n/4],.041);if(melody[n])chime(melody[n],.052)};
 step();beat=setInterval(step,440);
}
function render(where,bg,html){
 if(where==='intro'&&introIndex===0){const letter=new Image();letter.src=assets.invite}
 close();clearTimeout(pending);clearTimeout(chapterTimer);stage.classList.remove('leaving');
 screen=where;document.body.dataset.scene=where;
 scene.style.backgroundImage=`url("${assets[bg]}")`;
 stage.innerHTML=html;stage.scrollTop=0;stage.focus({preventScroll:true});toolbar();
 if(db.student&&['campus','board','room','home'].includes(where)){db.last=where;save()}
}
function fade(fn){
 clearTimeout(pending);clearTimeout(chapterTimer);
 if(noMotion){fn();return}
 stage.classList.add('leaving');pending=setTimeout(fn,470);
}
function dialogue(speaker,copy,next,act,idx=0,total=0){
 return `<button class="talk" data-act="${act}">
 <span class="portrait"><i></i></span>
 <span class="label">${speaker}</span>
 <span class="words">${copy}</span>
 <span class="foot"><span class="steps">${Array.from({length:total},(_,i)=>`<i class="${i===idx?'on':''}"></i>`).join('')}</span><span>${next} <em>▶</em></span></span></button>`;
}
const prologue=[
 '嘘，听见上课铃了吗？<br>伊利特学园里，连发呆都要记学分。',
 '可今年冬天，大家想偷偷办一场生日会。<br>寿星是你未来的同班同学，<b>IROHA</b>。',
 '把一整天送给她，能得几分呢？<br>先别急着回答。看，校门口有一封给你的信。'
];
let introIndex=0;
function intro(i=0){
 introIndex=i;
 if(i===3)return fade(invite);
 render('intro','gate',dialogue('小白虎',prologue[i],i===2?'拆开来信':'继续','next',i,3));
 chapterTimer=setTimeout(()=>{if(!modal.open)intro(i+1)},5200);
}
function invite(){
 const nextImage=new Image();nextImage.src=assets.campus;
 render('invite','gate',`<button class="envelope" data-act="enter">
 <span class="sheet"><img src="${assets.invite}" alt="伊利特学园入学通知书，2027年1月29日至2月2日，上海。"><span>${esc(db.id)}</span><b>${name()}</b></span>
 <span class="letterCTA">轻触屏幕，走进校门 ${icon('arrow')}</span></button>`);
}
function map(){
 if(screen==='arrival'||screen==='walk')return card();
 clearTimeout(chapterTimer);
 pop('SCHOOL GUIDE','学园手册',`<div class="guideHead"><div class="portrait"><i></i></div><div><b>本次生日，不计入总分</b><p>上海 · 2027.01.29 — 02.02</p></div></div>
 <div class="links">${[['intro','重温序章'],['invite','入学通知书'],['card',db.student?'我的学生证':'办理学生证'],...(db.student?[['campus','走进校园'],['board','教学楼公告板'],['room','去教室选课'],['home','我的课桌'],['gift','值日生纪念礼'],['mail','学园信箱'],['note','生日纸条']]:[])].map(([a,t])=>btn(a,t,'item')).join('')}</div>
 <p class="fine">IROHA DAY · 粉丝生日企划演示版。${canSave?'记录仅存本浏览器，不占真实名额。':'浏览器存储不可用，请保留下载的学生证。'}</p>
 <div class="line">${btn('rules','到场须知','link','')}${btn('admin','校务处演示','link','')}</div>`);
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
 <button class="link" data-act="tiger">使用小白虎</button></div>
 <div id="adjust" hidden><label>缩放 <input type="range" aria-label="头像大小" min="1" max="3" step=".02" value="1"></label><small>拖动照片调整位置</small></div>
 <div id="photoMsg" role="alert"></div></div>
 <form id="issue">${fields.map(([f,t,p])=>`<label>${t}<input type="text" id="${f}" required maxlength="${f==='name'?12:14}" placeholder="${p}" value="${esc(s?.[f]??(f==='name'?'':p))}"></label>`).join('')}
 <p class="fine">照片可选，仅保存在当前浏览器。</p><button class="primary" id="seal">领取学生证 ${icon('arrow')}</button></form></div></div>`);
 raw=null;zoom=1;offset=[0,0];loadSequence++;
 $('#issue').oninput=drawCard;
 $('#issue').onsubmit=e=>{
 e.preventDefault();const data={};
 for(const [f] of fields){
 const el=$('#'+f);if(!el.value.trim()){el.value='';el.reportValidity();return}data[f]=el.value.trim()}
 if(!cardBase.naturalWidth){toast('学生证底图正在加载，请稍后再试');return}
 db.student={...data,photo:raw?photoCrop().toDataURL('image/jpeg',.92):''};save();issued();
 };
 $('#file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 const seq=++loadSequence;
 $('#seal').disabled=true;
 try{
 if(!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)||file.size>16*1024*1024)throw Error();
 const img=new Image();const url=URL.createObjectURL(file);
 try{img.src=url;await img.decode()}finally{URL.revokeObjectURL(url)}
 if(seq!==loadSequence||screen!=='card')return;
 raw=img;zoom=1;offset=[0,0];$('#adjust input').value=1;$('#adjust').hidden=false;$('#photoMsg').textContent='';drawCard();
 }catch{if(seq===loadSequence&&$('#photoMsg'))$('#photoMsg').textContent='请选择 16 MB 以内的 JPG、PNG 或 WebP 图片。'}
 finally{if(seq===loadSequence&&$('#seal'))$('#seal').disabled=false;e.target.value=''}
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
 prepareCard();
}
async function prepareCard(){
 const seq=loadSequence;
 try{await cardBase.decode();if(db.student?.photo){const img=new Image();img.src=db.student.photo;await img.decode();if(seq===loadSequence)raw=img}
 if(seq===loadSequence)drawCard()}catch{toast('学生证图片加载失败，请刷新后重试。')}
}
function tiger(){loadSequence++;raw=null;$('#seal').disabled=false;$('#adjust').hidden=true;$('#photoMsg').textContent='';drawCard()}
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
 ctx.fillStyle='#132748';ctx.font='bold 33px Georgia, serif';ctx.fillText(db.id,460,211,340);
 ctx.font='bold 53px "Songti SC", SimSun, serif';
 fields.forEach(([f],i)=>ctx.fillText(($('#'+f)?.value??db.student?.[f]??'').trim(),322,[391,552,709][i],557));
 if(raw){
 ctx.save();ctx.beginPath();ctx.moveTo(965,316);ctx.lineTo(1494,316);ctx.lineTo(1494,865);ctx.lineTo(1034,865);ctx.lineTo(1029,800);ctx.lineTo(965,803);ctx.closePath();ctx.clip();ctx.drawImage(photoCrop(),965,316);ctx.restore();
 }
}
function issued(){
 ++loadSequence;raw=null;offset=[0,0];zoom=1;
 render('issued','campus',`<div class="issued"><canvas id="idcard" width="1578" height="996" aria-label="我的学生证"></canvas>
 <div class="choices">${btn('edit','修改','light','')}${btn('download','下载学生证','light','down')}${btn(db.last==='home'?'home':'campus',db.last==='home'?'回到课桌':'进入校园')}</div></div>`);
 $('[data-act=download]').disabled=true;prepareCard().then(()=>{if($('[data-act=download]'))$('[data-act=download]').disabled=!cardBase.naturalWidth});
}
function download(url,file){const a=document.createElement('a');a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove()}
function studentPNG(){
 const url=$('#idcard').toDataURL('image/png');
 download(url,`IROHA-${db.id}.png`);
 pop('STUDENT CARD','保存学生证',`<img class="savePic" alt="可保存的电子学生证" src="${url}"><p>若浏览器未自动下载，请长按上方图片保存到相册。</p>${btn('campus','进入校园')}`);
}


function campus(){
 render('campus','campus',`<button class="hotspot" data-act="board" aria-label="走近公告板"><i></i><span>学园公告板 ${icon('arrow')}</span></button>`+
 dialogue('小白虎',`欢迎入学，${name()}！这五天你坐二楼窗边。<br>楼下的公告板贴满了社团招募启事。`,'走近公告板','board'));
}
const notes=[
 ['教务处','选课通知','冬季限定课表','schedule','rules'],
 ['社团招募','班刊编辑部','征集一句生日祝福','editor','editors'],
 ['放课后','轻音部','一起排练生日歌','band','band'],
 ['特别活动','生日班会','只切一次的蛋糕','party','party'],
 ['放课后','甜品研究社','限定菜单试阅','bakery','cafe'],
 ['学生会','值日生招募','进阶礼申请','duty','gift']
];
function board(){
 const nextImage=new Image();nextImage.src=assets.desk;
 render('board','campus',`<div class="boardScene">
 <div class="board"><div class="posters">${notes.map(([tag,title,sub,cls,action],i)=>`<button data-act="${action}" class="poster ${cls}"><i></i><span>${tag}</span><strong>${title}</strong><div class="drawing" aria-hidden="true">${[
 '<div class="miniTable"></div>', '<div class="booklet">IROHA<br>DAY</div>','<div class="stave">♫　♪</div>',
 `<img src="${assets.cake}" alt="">`,`<img src="${assets.cream}" alt=""><img src="${assets.soda}" alt="">`,'<div class="medal">★</div>'
 ][i]}</div><small>${sub} ↗</small></button>`).join('')}</div></div>
 <div class="choices">${btn('campus','回到楼下','light','back')}${btn('room','去教室坐下')}</div></div>`);
}
function rules(){
 pop('NOTICE · 01','冬季选课通知',`<p class="lead">2027 年 1 月 29 日 — 2 月 2 日 · 上海</p><p>把书包放好，坐到靠窗的位子。选课表上每一格，都是一次到店的时间。</p>
 <h3>怎样选课？</h3><p>普通场每场 50 人，仅限本人，每天最多选一场。手机号和邮箱任选其一，无需验证码。提交后立即生成选课回执，可在课桌随时取消、改选。</p>
 <h3>上课做什么？</h3><p>领一份生日小测，给同桌传纸条，再挑一页贴进班刊。普通场不含切蛋糕专场，社团任务可以自由参加。</p>
 <p class="notice">演示版 · 时间与余位为示例，暂不开放真实报名。店址、消费要求及特典清单待公布。</p>${btn(db.student?'room':'card',db.student?'回教室选课':'先办学生证')}`);
}
function editors(){
 pop('CLUB · PRESS','班刊编辑部',`<p class="lead">这期的题目叫《这一年，我们同班》。</p><p>我们少了一页，想借你的字迹补上。写下某次看 IROHA 跳舞时，你最想和身边人分享的那个瞬间。</p><h3>交稿办法</h3><p>五天内随时可以写，限 240 字。到场的同学可以把它抄进班刊，远方的同学可以先把纸条留在课桌里。</p>${btn('note','写一张纸条')}`);
}
function band(){
 pop('CLUB · MUSIC','轻音部',`<p class="lead">不必会弹吉他。会拍两下手，就能入部。</p><p>这次的任务是为生日班会选一个开场。上课前先选好自己负责的声部，见到同桌时一起排练。</p>
 <form id="band">${['唱第一句生日歌','拍手打节拍','在最后一拍喊 IROHA'].map(v=>`<label class="radio"><input required type="radio" name="part" value="${v}" ${db.part===v?'checked':''}>${v}</label>`).join('')}
 <p class="fine">保存在本机社团记录里，不占到店场次。</p><button class="primary">记下我的声部</button></form>`);
 $('#band').onsubmit=e=>{e.preventDefault();db.part=new FormData(e.target).get('part');save();close();toast('轻音部 · '+db.part)};
}
function party(){
 pop('HOMEROOM · 02','生日班会',`<p class="lead">五天的冬季学期，只有一场切蛋糕仪式。</p>
 <p>黑板上的第一行字由全班决定。接着，轻音部领唱，编辑部翻开最后一页，请每位同学为 IROHA 留下一句话。</p><p>不方便到场，也可以在课桌写生日纸条。</p>
 <p class="notice">班会需另约，日期、容量和消费要求待公布。普通课程不包含班会席位。</p>${btn('note','先留下祝福')}`);
}
function cafe(){
 pop('CAFÉ · MENU','甜品研究社',`<div class="drinks">${[['cream','蝴蝶结奶盖'],['soda','云朵气泡饮'],['cake','花朵杯子蛋糕']].map(([file,t])=>`<div><img src="${assets[file]}" alt="">${t}</div>`).join('')}</div>
 <p>午休铃响，来看看社员们画的菜单。挑一款你会和 IROHA 分享的甜点，再为它起个只有你们班才听得懂的名字。</p>
 <form id="flavor"><label>私藏菜单名<input maxlength="24" required value="${esc(db.flavor)}" placeholder="例如 星期五的蓝色发带"></label>
 <small>菜单示意，实际品项、价格与过敏原信息待店方确认。</small><button class="primary">收进社团记录</button></form>`);
 $('#flavor').onsubmit=e=>{e.preventDefault();db.flavor=$('#flavor input').value.trim();save();close();toast('已记在甜品研究社的笔记里')};
}
function room(){
 render('room','desk',`<div class="seat">${btn('table','坐下，展开选课表','light')}</div>`);
 pending=setTimeout(()=>{if(!modal.open)table()},1850);
}
const days=['01.29 周五','01.30 周六','01.31 周日','02.01 周一','02.02 周二'];
const periods=['11:00 – 12:30','13:00 – 14:30','15:00 – 16:30','17:00 – 18:30'];
const sampleSeats=[[28,42,50,33],[49,50,36,17],[50,39,35,8],[12,20,10,25],[11,36,41,43]];
const active=()=>db.tickets.filter(t=>!t.cancelled);
const left=(d,p)=>Math.max(0,50-sampleSeats[d][p]-active().filter(t=>t.d===d&&t.p===p).length);
let day=0,period=0;
function table(){
 const rows=periods.map((time,p)=>`<div class="r r${p}"><b>${time.replaceAll(' ','')}</b>${days.map((date,d)=>{
 const mine=active().find(t=>t.d===d&&t.p===p),count=left(d,p);
 return `<button class="${mine?'mine':count<=5?'low':''}" ${!mine&&!count?'disabled':''} data-slot="${d}-${p}" aria-label="${date} ${time} ${mine?'已预约':count?'余 '+count+' 席':'已约满'}">${mine?'已预约':count?'余 '+count+' 席':'已约满'}</button>`;
 }).join('')}</div>`).join('');
 render('table','desk',`<div class="tableScene">
 <div class="timetable"><span class="klass">IROHA</span><span class="signed">${name()}</span>
 <div class="head r"><b></b>${days.map(x=>`<span>${x.replace(' ','<br>')}</span>`).join('')}</div>
 <div class="advice">点击余位选课　·　每场 50 人　·　每天限一场</div>${rows}
 <div class="after">放课后　／　自由参加</div>
 <button class="extra row5" data-act="note">班刊编辑部　·　写一张生日纸条 ↗</button>
 <button class="extra row6" data-act="gift">值日生手册　·　申请进阶礼 ↗</button>
 <button class="extra row7" data-act="home">查看我的课桌 ↗</button>
 <button class="extra row8" data-act="board">回到公告板 ↗</button></div>
 <div class="choices">${btn('board','公告板','light','back')}${btn('home','我的课桌')}</div>
 <p class="caption">演示课表 · 上海时间 · 实际场次待公布</p></div>`);
}
function ticket(t,controls=false){
 return `<article class="ticket ${t.cancelled?'old':''}"><small>CLASS PASS　/　${esc(t.id)}</small><strong>${t.cancelled?'已取消':'已预约'}</strong><h3>${days[t.d]}　${periods[t.p]}</h3><p>普通场 · 本人 1 位　${esc(t.mask)}</p>${controls&&!t.cancelled?btn('cancel:'+t.id,'取消预约','link',''):''}</article>`;
}
function choose(d,p){
 day=d;period=p;
 const mine=active().find(t=>t.d===d);
 if(mine)return pop('COURSE RECORD','这一天已经选过课啦',ticket(mine,true)+'<p>同一天限约一次。想换时间，可以先取消，再重新选择。</p>');
 if(!left(d,p))return;
 pop('ENROLLMENT','确认选课',`<p class="lead">${days[d]}　${periods[p]}</p><p>上海 · 普通场 · 仅限本人　/　余 ${left(d,p)} 席</p>
 <form id="book" autocomplete="off"><div class="line"><b>联系方式</b><div class="modes"><label><input type="radio" name="mode" value="mail" checked>邮箱</label><label><input type="radio" name="mode" value="sms">手机号</label></div></div>
 <input id="contact" aria-label="邮箱" maxlength="100" type="email" placeholder="iroha@example.com" required>
 <p class="fine">任选一项，无需验证码。提交后可随时取消。校务来信会按所选方式在站内模拟送达。</p>
 <p class="notice">仅为演示，请使用虚拟信息。不会发送真实邮件或短信。</p>
 <p id="error" role="alert"></p><button class="primary">确认预约 ${icon('arrow')}</button></form>`);
 const input=$('#contact');
 $('#book').onchange=e=>{if(e.target.name==='mode'){
 const sms=e.target.value==='sms';input.type=sms?'tel':'email';input.setAttribute('aria-label',sms?'手机号':'邮箱');input.value='';input.placeholder=sms?'11 位演示手机号':'iroha@example.com';$('#error').textContent=''}};
 $('#book').onsubmit=reserve;
}
async function reserve(e){
 e.preventDefault();
 const input=$('#contact'),v=input.value.trim().toLowerCase(),phone=input.type==='tel',form=e.currentTarget,d=day,p=period;
 if(phone?!/^1[3-9]\d{9}$/.test(v):!/^\S+@[^@\s]+\.[^@\s]+$/.test(v)){
 $('#error').textContent=phone?'请填写 11 位手机号。':'请填写完整的邮箱地址。';return;
 }
 const mask=phone?v.slice(0,3)+'****'+v.slice(-4):v[0]+'***@'+v.split('@')[1];
 const hash=crypto.subtle?Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))).join('-'):null;
 if(!form.isConnected||!modal.open||active().some(t=>t.d===d)||!left(d,p))return;
 const at=Date.now(),t={d,p,hash,mask,at,id:'IR'+String(db.tickets.length+1).padStart(4,'0')};
 db.tickets.unshift(t);
 db.post??={due:at+DELAY,channel:phone?'短信':'邮件',mask};
 save();table();
 pop('CLASS PASS','选课成功',ticket(t)+`<p>回执已夹进课本。下课后，记得看看学园信箱。</p><p class="fine">本机演示回执，不作为入场凭证。</p>${btn('home','回到我的课桌')}`);
}


const unlocked=()=>!!db.post&&Date.now()>=db.post.due;
function home(){
 render('home','desk',`<div class="onDesk">
 <div class="objects">${[['table','時間割表','选课预约'],['records','履修記録','我的预约'],['mail','学園通信','学园信箱'],['gift','当番日誌','进阶礼'],['note','手紙','写纸条']].map(([a,ja,zh],i)=>`<button class="object ob${i}" data-act="${a}"><i>${ja}</i><b>${zh}</b></button>`).join('')}</div>
 <div class="choices">${btn('board','公告板','light','back')}${btn('card','学生证','light','card')}${btn('clubs','社团记录','light','')}</div></div>`);
 checkPost();
}
function records(){
 const past=db.tickets.filter(t=>t.cancelled);
 pop('COURSE RECORD','我的预约',`${active().map(t=>ticket(t,true)).join('')||'<p>课本还没有夹进回执。去选一节课，和 IROHA 做同学吧。</p>'}
 ${past.length?`<details><summary>已取消的预约（${past.length}）</summary>${past.map(t=>ticket(t)).join('')}</details>`:''}
 <p class="fine">仅本机可见 · 演示记录不作为入场凭证。</p>${btn('table','打开选课表')}`);
}
function cancel(id,confirmed){
 const t=active().find(t=>t.id===id);if(!t)return;
 if(!confirmed)return pop('CHANGE OF PLAN','确定取消这节课？',ticket(t)+`<div class="line">${btn('records','保留预约','link','')}${btn('yes:'+t.id,'确认取消')}</div>`);
 t.cancelled=true;save();if(screen==='table')table();records();
}
function clubs(){
 pop('CLUB NOTES','社团记录',`<p class="lead">${name()} · ${esc(db.student.club)}</p>
 <h3>轻音部</h3><p>${esc(db.part||'还没有选择声部。')}</p>${btn('band','去排练','link')}
 <h3>甜品研究社</h3><p>${esc(db.flavor||'给你喜欢的甜点取个名字吧。')}</p>${btn('cafe','看菜单','link')}
 <h3>班刊编辑部</h3><p>${esc(db.note||'还有一页留白，等你写下祝福。')}</p>${btn('note','写纸条','link')}`);
}
function note(){
 pop('CLASS JOURNAL','给 IROHA 的纸条',`<p>如果这张纸条不用打分，你想写下什么？</p>
 <form id="note"><textarea aria-label="生日纸条" placeholder="Dear IROHA, ..." maxlength="240" rows="6">${esc(db.note)}</textarea>
 <small>最多 240 字，保存在这台设备的课桌里。</small>
 <button class="primary">夹进课本</button></form>`);
 $('#note').onsubmit=e=>{e.preventDefault();db.note=$('textarea').value.trim();save();home();toast('课本合上了。纸条可以随时再翻出来。')};
}
function gift(){
 const g=db.gift;
 pop('DUTY LOG','值日生手册 · 进阶礼',`
 <p>最后一节课结束了，谁愿意和小白虎一起留下来，把散落的心意装订成册？在值日簿签个名，向学生会申领一份纪念礼。</p>
 <p class="notice">进阶礼由校务处单独审核，不影响选课。具体条件和礼物待公布，当前只演示流程。</p>
 ${g?`<article class="ticket"><strong>${esc(g.status)}</strong><h3>${esc(g.name)}</h3><p>${esc(g.comment||'已签名')}</p></article>`:''}
 ${!g||g.status==='已驳回'?`<form id="gift">
 <label>值日生签名<input maxlength="20" required pattern=".*\\S.*" value="${name()}"></label>
 <label>值日记录（选填）<textarea maxlength="150" rows="3" placeholder="例如 我想负责装订生日班刊。">${esc(g?.comment)}</textarea></label>
 <button class="primary">${g?'重新申请':'签名并申请进阶礼'}</button></form>`:''}
 <div class="line lower">${btn('home','回到课桌','link')}${btn('admin','模拟审核','link')}</div>`);
 if($('#gift'))$('#gift').onsubmit=e=>{
 e.preventDefault();db.gift={name:$('#gift input').value.trim(),comment:$('textarea').value.trim(),status:'待审核'};save();gift();
 };
}
function admin(){
 const g=db.gift;
 pop('FACULTY OFFICE','校务处 · 本机演示',`
 <h3>进阶礼审核</h3>
 ${g?`<article class="ticket"><strong>${esc(g.status)}</strong><h3>${esc(g.name)}</h3><p>${esc(g.comment||'已签名')}</p></article>
 ${g.status==='待审核'?'<div class="line"><button class="link" data-act="reject">驳回申请</button><button class="primary" data-act="approve">通过申请</button></div>':btn('gift','查看结果','link')}`:'<p>值日簿上还没有申请。</p>'}
 <h3>学园通信</h3><p>${db.post?`首份回执已登记。${unlocked()?'来信已送达。':'距离来信还有 <span id="clock"></span>。'}`:'第一次选课后，信箱会在五分钟后收到校务来信。'}</p>
 ${unlocked()?btn('mail','查看信箱','link'):''}
 <p class="fine">这里的操作仅作用于本浏览器。没有连接真实收件人或通知服务。</p>`);
 checkPost();
}
function review(status){
 if(db.gift?.status==='待审核'){db.gift.status=status;save();admin()}
}
function checkPost(){
 if(!db.post)return;
 const due=unlocked(),unread=due&&!db.opened;
 const seconds=Math.max(0,Math.ceil((db.post.due-Date.now())/1000));
 if($('#clock'))$('#clock').textContent=`${Math.floor(seconds/60)} 分 ${seconds%60} 秒`;
 document.querySelectorAll('[data-act=mail]:not(#arrival)').forEach(b=>b.classList.toggle('dot',unread));
 const arrive=$('#arrival');
 if(unread&&!modal.open&&db.student){
 if(arrive.hidden)arrive.innerHTML=icon('mail')+`校务处有一封新${esc(db.post.channel)}，请查收 `+icon('arrow');
 arrive.hidden=false;
 }else arrive.hidden=true;
 if(due&&modal.open&&$('#waiting'))mail();
}
function mail(){
 const m=db.post;
 if(!unlocked()){
 pop('INBOX','学园信箱',`<p class="lead">还没有新信件。</p>${m?`<p id="waiting">小白虎正沿着走廊送信。你可以先去社团逛逛，稍后回到这里。</p>`:'<p>先去教室选一节课，校务处就知道该把回信送到哪里了。</p>'}${btn(m?'board':'room',m?'去公告板':'去选课')}`);return;
 }
 const sms=m.channel==='短信';
 pop('INBOX','学园信箱',`<p class="fine">模拟${esc(m.channel)} · 收件人 ${esc(m.mask)} · ${new Date(m.due).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})}</p>
 <article class="letter"><strong>伊利特学园校务处</strong><h3>关于第 0204 号申请的回函</h3>
 <p>${sms?'【伊利特学园】生日班会申请已退回。请返回学园信箱查看退件理由，与同班同学一起补交材料。':`${name()}，你好。<br>我们收到了筹备委员会的生日班会申请。很遗憾，申请表上有一项无法认定。请全班同学回到学园，查阅随信附上的退件通知书。`}</p>
 ${btn('return','查看退件通知')}</article><small>站内模拟送达，未实际发送${esc(m.channel)}。</small>`);
}
function returned(){
 if(!unlocked())return mail();
 db.opened=true;save();checkPost();
 pop('FILE Nº 0204','生日会申请退件通知',`<article class="letter"><b>致 IROHA 生日筹备委员会</b><div class="stamp">退 件</div>
 <p>申请事项　为 IROHA 举办生日班会</p><p>退件理由　“预期成绩”一栏留空，无法核算学分。请补充活动成果后再次申报。</p><p class="sign">伊利特学园校务处</p></article>
 <h3>小白虎在纸背上写了两行字</h3>
 <p>“如果一首歌唱完，大家还想留下来，再唱一遍呢？<br>我们就把这些没法打分的事，一件一件写给他们看吧。”</p>
 ${btn('material',db.entry?'查看我的申报页':'一起补交申报材料')}<div class="lower">${btn('archive','查看班级申报册','link')}</div>`);
}
function material(){
 if(!unlocked())return mail();
 const entry=db.entry;
 pop('CLASS APPLICATION','不计分的活动申报表',`<p>全班一起补齐第 0204 号申请。每人写一件想为 IROHA 做的事，和一个无法用分数衡量的结果。</p>
 <form id="apply"><label>想和大家一起做的事<input maxlength="50" required placeholder="例　把全班的祝福折成纸飞机" value="${esc(entry?.plan)}"></label>
 <label>我们期待的结果<textarea required maxlength="240" rows="4" placeholder="例　等她拆到最后一架，还能听见大家的笑声。">${esc(entry?.result??db.note)}</textarea></label>
 <p class="fine">署名 ${name()} · 演示版先收进本机申报册。可导出这一页交给筹备组汇编。</p><button class="primary">${entry?'更新':'提交'}我的一页</button></form>`);
 $('#apply').onsubmit=e=>{
 e.preventDefault();
 const plan=$('#apply input').value.trim(),result=$('#apply textarea').value.trim();if(!plan||!result)return;
 db.entry={plan,result,name:db.student.name,id:db.id};save();archive();
 };
}
function archive(){
 if(!unlocked())return mail();
 const entries=[...(db.entry?[db.entry]:[]),...(db.imports||[])];
 pop('CLASS ALBUM','班级申报册',`<p class="lead">本次生日，不计入总分。</p><p>第 0204 号申请 · 本机已收录 ${entries.length} 页</p>
 ${entries.map(x=>`<div class="letter"><h3>${esc(x.plan)}</h3><p>${esc(x.result)}</p><p class="sign">—— ${esc(x.name)}</p></div>`).join('')}
 <div class="choices">${btn('material',db.entry?'修改我的一页':'提交我的一页')}${db.entry?btn('export','导出我的一页','light','down'):''}</div>
 <p class="fine">暂不跨设备同步。导出文件只含署名、学号和两项申报内容。筹备组可将大家分享的文件在此合并。</p>
 <label class="link">${icon('card')}合并同学的申报页<input id="imports" type="file" multiple accept="application/json,.json"></label>
 <p id="report" role="status"></p>`);
 $('#imports').onchange=async e=>{
 const list=db.imports??=[];let n=0;
 for(const f of e.target.files){
 try{if(f.size>10000||list.length>=250)continue;
 const {plan,result,name,id}=JSON.parse(await f.text());
 if(!/^27-0204-\d{4}$/.test(id)||![plan,result,name,id].every((x,i)=>typeof x==='string'&&x.trim()&&x.length<=[50,240,12,16][i])||id===db.id)continue;
 const at=list.findIndex(v=>v.id===id&&v.name===name);list[at===-1?list.length:at]={plan,result,name,id};n++;
 }catch{}
 }
 save();archive();$('#report').textContent=`合并了 ${n} 份申报材料。`;
 };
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
 campus,board,room,home,table,records,clubs,editors,band,cafe,party,note,rules,gift,admin,
 approve:()=>review('已通过'),reject:()=>review('已驳回'),map,sound:play,mail,return:returned,material,archive,
 export:()=>{if(db.entry&&unlocked())download('data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(db.entry)),db.id+'.json')}
};
document.addEventListener('click',e=>{
 if(screen==='invite'&&!modal.open&&e.target===stage)return enter();
 const target=e.target.closest('[data-act],[data-slot]');if(!target||target.disabled)return;
 if(target.dataset.slot)return choose(...target.dataset.slot.split('-').map(Number));
 const [a,id]=target.dataset.act.split(':');
 if(a==='cancel'||a==='yes')return cancel(id,a==='yes');
 if(a==='next'&&stage.classList.contains('leaving'))return;
 actions[a]?.();
});
function start(){
 save();
 if(db.student){
 const last=['campus','board','room','home'].includes(db.last)?db.last:'home';
 actions[last]();
 if(location.hash==='#post'||(unlocked()&&!db.opened))mail();
 }else intro();
 checkPost();
}
addEventListener('hashchange',()=>{if(location.hash==='#post'&&db.student)mail()});
addEventListener('storage',e=>{if(e.key===key&&e.newValue){db=JSON.parse(e.newValue);checkPost()}});
addEventListener('pageshow',checkPost);
document.addEventListener('visibilitychange',checkPost);
setInterval(checkPost,1000);
start();




