const $ = s => document.querySelector(s);
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const star = icon('star');
$('#ribbon').innerHTML = ('<span>A CLASS FOR IROHA</span>'+star+'<b>本日の誕生日会は、採点対象外</b>'+star+'<span>HAPPY IROHA DAY</span>'+star+'<b>这一年，我们同班</b>'+star).repeat(4);

const notices = [
 ['12.15','选课','冬季学期选课通知 · 1 月 29 日至 2 月 2 日','book'],
 ['12.12','校务','关于 IROHA 生日会申请的退件通知','story'],
 ['12.09','活动','特别活动预告 · 听证会与生日班会','special'],
 ['12.06','物料','进阶礼申请与审核说明','gift'],
 ['12.03','到场','到场须知与预约取消说明','rules']
];
function newsList(all=false){
 return notices.slice(0,all?5:3).map(([day,tag,title,page])=>`<button class="row" data-page="${page}"><time>2026.${day}</time><span>${tag}</span><strong>${title}</strong>${icon('diag')}</button>`).join('');
}
$('#feed').innerHTML=newsList();

const modal=$('dialog'), panel=$('#panel');
const days=['01.29 周五','01.30 周六','01.31 周日','02.01 周一','02.02 周二'];
const periods=['11:00 – 12:30','13:00 – 14:30','15:00 – 16:30','17:00 – 18:30'];
const capacity=50;
const sampleSeats=[[28,42,50,33],[49,50,36,17],[50,39,35,8],[12,20,10,25],[11,36,41,43]];
const key='irohaday:2027:demo:v1';
let db={tickets:[],gift:null,note:''}, persistent=true;
try{db=JSON.parse(localStorage.getItem(key))||db}catch{persistent=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(db))}catch{persistent=false}
 badge();
}
function badge(){
 $('.desk i').hidden=!db.tickets.some(t=>!t.cancelled)&&!db.gift&&!db.note;
}
badge();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const go=(page,label,primary=false)=>`<button type="button" class="${primary?'primary':'link'}" data-page="${page}">${label} ${icon('arrow')}</button>`;
const active=()=>db.tickets.filter(t=>!t.cancelled);
const left=(d,p)=>Math.max(0,capacity-sampleSeats[d][p]-active().filter(t=>t.d===d&&t.p===p).length);
const hint=()=>persistent?'演示记录仅保存在本浏览器，不占用真实名额。':'本浏览器禁用了存储，关闭页面后演示记录会丢失。';
function openPage(code,title,body){
 $('#kicker').innerHTML=star+' IROHA DAY / '+code;
 panel.innerHTML=`<h2 id="panelTitle" tabindex="-1">${title}</h2>`+body;
 if(!modal.open)modal.showModal();
 $('#panelTitle').focus({preventScroll:true});
 modal.scrollTop=0;
}
function menu(open){
 $('.hamb').setAttribute('aria-expanded',open);
 $('.hamb').setAttribute('aria-label',open?'收起导航':'展开导航');
 $('nav').classList.toggle('open',open);
}
document.addEventListener('click',e=>{
 if(e.target.closest('.hamb'))return menu(!$('nav').classList.contains('open'));
 menu(false);
 const trigger=e.target.closest('[data-page]');
 if(trigger)pages[trigger.dataset.page]();
 if(e.target===modal||e.target.closest('#close'))modal.close();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function navState(){
 const bottom=window.innerHeight+scrollY>=document.documentElement.scrollHeight-4;
 const id=(bottom&&location.hash!=='#news')||$('#guide').getBoundingClientRect().top<=115?'guide':$('#news').getBoundingClientRect().top<=115?'news':'top';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));
}
addEventListener('scroll',navState,{passive:true});
navState();
function ticket(t,controls=false){
 return `<article class="ticket ${t.cancelled?'old':''}"><div class="line"><b>CLASS PASS / ${esc(t.id)}</b><span>${t.cancelled?'已取消':'已预约'}</span></div>
 <h3>${days[t.d]}　${periods[t.p]}</h3><p>上海 · 普通课程　/　本人 1 位</p>
 <div class="line"><small>${esc(t.mask)}</small>${controls&&!t.cancelled?`<button data-cancel="${t.id}">取消预约</button>`:''}</div></article>`;
}
let day=0,period=0,mode='email';
function drawSchedule(){
 $('#days').innerHTML=days.map((label,d)=>`<button type="button" data-day="${d}" aria-pressed="${day===d}">${label.split(' ').join('<br>')}</button>`).join('');
 $('#slots').innerHTML=periods.map((time,p)=>{
 const count=left(day,p);
 return `<button type="button" data-period="${p}" aria-pressed="${period===p}" ${!count?'disabled':''}>${time}<span>${count?'余 '+count+' 席':'已约满'}</span></button>`;
 }).join('');
 $('#bookForm .primary').disabled=period<0;
 $('#bookForm .primary').innerHTML=period<0?'当天已满，请换一天':'确认预约 '+icon('arrow');
 $('#error').textContent='';
}
function setMode(next){
 mode=next;
 const phone=mode==='phone';
 $('#contact').type=phone?'tel':'email';
 $('#contact').placeholder=phone?'请输入 11 位演示手机号':'例如 iroha@example.com';
 $('#contact').setAttribute('aria-label',phone?'手机号':'邮箱');
 $('#contact').value='';
 $('#error').textContent='';
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
}
function booking(){
 period=periods.findIndex((_,p)=>left(day,p)>0);
 openPage('ENROLLMENT','课程预约',`
 <p class="muted">上海 · 2027 冬季学期　/　普通课程，每场 50 人</p>
 <p class="notice">模拟预约 · 时间和余位为示例，请填虚拟信息。</p>
 <form id="bookForm" novalidate autocomplete="off">
 <h3>01　选择日期</h3><div id="days" class="options"></div>
 <h3>02　选择场次</h3><div id="slots" class="options"></div>
 <div class="line"><h3>03　联系方式</h3><div class="modes"><button type="button" data-mode="email">邮箱</button><button type="button" data-mode="phone">手机号</button></div></div>
 <input id="contact" maxlength="100" required>
 <p id="error" role="alert"></p>
 <small>每人每天限约 1 场，提交即成功，可随时取消。</small>
 <button class="primary"></button></form>
 <div class="line bottom">${go('rules','查看预约须知')}${go('desk','我的预约')}</div>`);
 drawSchedule();setMode(mode);
 $('#bookForm').onsubmit=reserve;
}
async function reserve(e){
 e.preventDefault();
 const input=$('#contact'),error=$('#error'),form=e.currentTarget;
 const v=input.value.trim().toLowerCase(), phone=mode==='phone';
 if(phone?!/^1[3-9]\d{9}$/.test(v):!/^\S+@[^@\s]+\.[^@\s]+$/.test(v)||!input.validity.valid){
 error.textContent=phone?'请填写有效的 11 位手机号。':'请填写完整的邮箱地址。';input.focus();return;
 }
 const d=day,p=period;
 if(p<0)return;
 const mask=phone?v.slice(0,3)+'****'+v.slice(-4):v[0]+'***@'+v.split('@')[1];
 // Only keep a local comparison value and the masked label.
 const hash=crypto.subtle?Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))).join('-')
 :String(Array.from(v).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619),2166136261));
 if(!form.isConnected||!modal.open||d!==day||p!==period)return;
 if(active().some(t=>t.d===d&&t.hash===hash)){
 error.textContent='该联系方式当天已有预约，请先到「我的课桌」取消原场次。';return;
 }
 if(!left(d,p)){drawSchedule();error.textContent='该场次已满，请重新选择。';return}
 const t={d,p,hash,mask,id:'IR'+String(db.tickets.length+1).padStart(4,'0')};
 db.tickets.unshift(t);save();
 openPage('CLASS PASS','预约成功！',`<p class="muted">${hint()}</p>${ticket(t)}
 <p>课程已放到你的课桌上。想换时间，可以先取消这节课再重新预约。</p>${go('desk','查看我的课桌',true)}`);
}
function desk(){
 const past=db.tickets.filter(t=>t.cancelled);
 openPage('MY DESK','我的课桌',`
 <p class="muted">${hint()}</p>
 <div class="line"><h3>我的课表</h3>${go('book','去选课')}</div>
 ${active().map(t=>ticket(t,true)).join('')||'<p class="blank">还没有预约，选一节课来和 IROHA 做同学吧。</p>'}
 ${past.length?`<details><summary>已取消的预约（${past.length}）</summary>${past.map(t=>ticket(t)).join('')}</details>`:''}
 <div class="line sub"><h3>进阶礼 · ${db.gift?.status||'未申请'}</h3>${go('gift',db.gift?'查看申请':'去申请')}</div>
 <div class="line sub"><h3>给 IROHA 的纸条</h3>${go('note',db.note?'修改纸条':'写纸条')}</div>
 ${db.note?`<p class="paper">${esc(db.note)}</p>`:'<small>不能到现场，也可以在这里保存一张生日纸条。</small>'}`);
}
function note(){
 openPage('AFTER CLASS','给 IROHA 的纸条',`<p>如果这张纸条不用打分，你会写些什么？</p>
 <form id="note"><textarea aria-label="生日纸条" placeholder="Dear IROHA, ..." maxlength="240" rows="6">${esc(db.note)}</textarea>
 <small>最多 240 字，仅保存在此浏览器，不会对外发送。</small>
 <button class="primary">放回我的课桌</button></form>`);
 $('#note').onsubmit=e=>{e.preventDefault();db.note=$('textarea').value.trim();save();desk()};
}
function gift(){
 const g=db.gift;
 openPage('SPECIAL GIFT','进阶礼申请',`
 <p>进阶礼由校务处单独审核，不影响普通课程预约。领取条件、所需材料和礼物清单待公布。</p>
 <p class="notice">仅演示审核流程。昵称与说明为临时字段，请勿填写真实个人信息。</p>
 ${g?`<article class="paper"><h3>${esc(g.name)} · ${g.status}</h3><p>${esc(g.comment||'未附说明')}</p></article>`:''}
 ${!g||g.status==='已驳回'?`<form id="gift">
 <label>演示昵称<input maxlength="20" required pattern=".*\\S.*" placeholder="例如 同桌 0204"></label>
 <label>申请说明（选填）<textarea maxlength="150" rows="3" placeholder="可填写模拟申请内容"></textarea></label>
 <button class="primary">${g?'重新提交':'提交申请'}</button></form>`:''}
 <div class="line bottom">${go('desk','我的课桌')}${go('admin','模拟审核')}</div>`);
 if($('#gift'))$('#gift').onsubmit=e=>{
 e.preventDefault();db.gift={name:$('#gift input').value.trim(),comment:$('textarea').value.trim(),status:'待审核'};save();gift();
 };
}
function admin(){
 const g=db.gift;
 openPage('REVIEW / DEMO','校务处 · 进阶礼审核',`
 <p class="notice">这是本机的管理员视角演示，仅能操作当前浏览器里的申请。</p>
 ${g?`<article class="paper"><h3>${esc(g.name)} · ${g.status}</h3><p>${esc(g.comment||'未附说明')}</p></article>
 ${g.status==='待审核'?'<div class="line"><button class="link" data-review="已驳回">驳回申请</button><button class="primary" data-review="已通过">通过申请</button></div>':'<p>审核结果已更新到「我的课桌」。</p>'}`:'<p class="blank">还没有申请。先提交一份进阶礼申请，再回到这里审核。</p>'}
 <div class="line bottom">${go('gift','进阶礼申请')}${go('desk','我的课桌')}</div>`);
}
const pages={
 book:booking,desk,note,gift,admin,
 news:()=>openPage('NEWS','全部公告','<p class="muted">2026 冬季学期 · 演示公告</p>'+newsList(true)),
 story:()=>openPage('STORY','生日会申请被退回了！',`
 <div class="letter"><b>校务处　退件通知</b><p>事由　为 IROHA 举办生日会</p><p>退件理由　未填写预期成绩，无法核算学分。</p><strong>退 件</strong></div>
 <p>在伊利特学园，连课间休息都要交一张时间分配表。轮到给 IROHA 过生日，大家却卡在了申请表的最后一格。</p>
 <p>一起唱生日歌，算几分？在同桌的本子里偷偷夹一张祝福，又算几分？</p>
 <p>1 月 29 日到 2 月 2 日，来上海做五天同学。我们会把小测、纸条和拼贴装订成一本班刊，交给校务处一份没有分数的答卷。</p>
 <div class="line bottom">${go('note','先写张纸条')}${go('book','去选课',true)}</div>`),
 special:()=>openPage('SPECIAL EVENT','特别活动',`
 <div class="event"><img src="assets/school.png" alt=""><h3>生日申请听证会</h3><p>“大家都愿意留下来”能算生日会的成果吗？你可以上台发言，也可以匿名递纸条，一起决定生日班会的黑板标题。</p>
 <h3>生日班会 · 唯一切蛋糕场</h3><p>一起唱生日歌、切蛋糕，把最后一页生日祝福收进班刊。</p></div>
 <p class="notice">两场特别活动的时间、名额另行通知。切蛋糕场需单独预约，普通课程不含该场次。</p>${go('news','查看公告')}`),
 menu:()=>openPage('CAFÉ MENU','生咖菜单',`
 <div class="menuArt">${[['cream','蝴蝶结奶盖'],['soda','云朵气泡饮'],['cake','花朵杯子蛋糕']].map(([file,title])=>`<div><img src="assets/${file}.png" alt="">${title}</div>`).join('')}</div>
 <p>以上为设计稿示意，品名暂定。正式餐品、价格、低消和过敏原信息待店方确认。</p>${go('rules','查看到场须知')}`),
 rules:()=>openPage('INFO','到场与预约须知',`<h3>2027.01.29 — 02.02　上海</h3>
 <p>具体店址、营业时间、消费要求与预约开放时间待公布。当前页面仅供试用，演示记录不能用于入场。</p>
 <h3>普通课程</h3><p>每场上限 50 人，每人每天最多 1 场，仅限本人。填写手机号或邮箱即可提交，无需验证码。可在「我的课桌」随时取消。</p>
 <h3>特别活动与进阶礼</h3><p>切蛋糕场另行预约，进阶礼需单独提交申请并等待人工审核。</p>${go('book','体验选课',true)}`)
};
panel.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const a=b.dataset;
 if(a.day!=null){day=Number(a.day);period=periods.findIndex((_,p)=>left(day,p)>0);drawSchedule();$('#days button[aria-pressed=true]').focus({preventScroll:true})}
 if(a.period!=null){period=Number(a.period);drawSchedule();$('#slots button[aria-pressed=true]').focus({preventScroll:true})}
 if(a.mode)setMode(a.mode);
 if(a.review&&db.gift?.status==='待审核'){db.gift.status=a.review;save();admin()}
 if(a.cancel){
 const t=active().find(t=>t.id===a.cancel);
 if(t)openPage('CANCEL','确定取消这节课？',ticket(t)+`<p>确认后会释放席位，你可以重新选择当天的其他场次。</p><div class="line bottom">${go('desk','保留预约')}<button class="primary" data-confirm="${t.id}">确认取消</button></div>`);
 }
 if(a.confirm){
 const t=active().find(t=>t.id===a.confirm);
 if(t){t.cancelled=true;save();desk()}
 }
});

