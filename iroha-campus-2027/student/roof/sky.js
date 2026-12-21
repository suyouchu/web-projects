function initWinter(root,options){
 const $=s=>root.querySelector(s),field=$('.playfield'),night=$('.night'),pilot=$('.pilot'),msg=$('.dialogue span'),prev=$('.prev'),next=$('.next'),stamp=$('.stamp'),banner=$('.banner'),wish=$('.wish input'),share=$('.consent input'),rockets=$('.rockets'),dust=$('.dust');
 const langCodes=['zh','en','ko','ja'];let low=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const prefersStill=low;
 const dict={
  archive:['点灯档案','Light archive','점등 기록','点灯記録'],
  together:['预演灯光和烟花','Preview lights & fireworks','조명과 불꽃 미리보기','灯りと花火のプレビュー'],
  full:['看，三层窗灯拼出了 HAPPY BIRTHDAY IROHA！','The three floors spell HAPPY BIRTHDAY IROHA!','세 층의 창문에 HAPPY BIRTHDAY IROHA가 보여!','三階分の窓に HAPPY BIRTHDAY IROHA が浮かんだよ！'],
  rehearsing:['每一盏窗灯，都是一位同学的祝福。','One wish in every window.','창마다 한 명의 마음이 담겨 있어.','窓ひとつに、ひとりのお祝い。'],
  rehearse:['试亮教学楼','Test lights','점등 미리보기','点灯テスト'],
  preview:['试亮中 · 不计入全校','Preview only · Not saved','테스트 · 집계 제외','プレビュー・集計外'],
  reality:['恢复实况','Exit preview','실제 현황','実際の灯りに戻す'],
  animate:['播放动态烟花','Play fireworks','불꽃놀이 재생','花火を再生'],
  freeze:['静态烟花','Still fireworks','정지 화면','静止画に戻す'],
  greet:['跟贝扣挥挥手','Wave to Baekko','백꼬에게 손 흔들기','ベッコに手を振る'],
  rooftop:['学园屋顶','School rooftop','학교 옥상','学校の屋上'],
  night:['生日烟花场','Birthday fireworks','생일 불꽃놀이','誕生日の花火'],
  intro:["我给礼物施了隐身咒。糟糕，忘了留一角……","I made the present invisible. Oops. Even the ribbon…","선물에 투명 마법을 걸었어. 앗, 리본까지…","プレゼントに透明魔法をかけたら、リボンまで消えちゃった……。"],
  snow:['让贝扣下雪','Make it snow','눈 내리기','雪を降らせる'],
  trace:["咦，礼物藏好了，我的脚印怎么还在？","The gift disappeared. Why didn’t my paw prints?","선물은 숨겼는데 내 발자국은 왜 그대로지?","隠したのに、足あとだけ残ってる！"],
  open:['打开礼盒','Open the gift','선물 열기','箱を開ける'],
  pass:['生日限定飞行券','Birthday flight pass','생일 한정 비행권','誕生日限定フライト券'],
  dest:['目的地　·　二月的春天','To　Spring in February','목적지　2월의 봄','行き先　二月の春'],
  who:['飞行员　·　贝扣','Pilot　Baekko','조종사　백꼬','パイロット　ベッコ'],
  pre:["给 IROHA 的飞行券！副驾驶，你怕痒吗？","A flight for IROHA! Copilot, are you ticklish?","이로하의 비행권이야! 부기장님, 간지럼 타?","いろはのフライト券だよ！ 副操縦士さん、くすぐったがり？"],
  fly:['和贝扣试飞','Take off','출발하기','飛んでみる'],
  flying:["抓稳啦！翅膀蹭到你就拍拍我。","Hold tight! Tap me if my wings tickle.","꼭 잡아! 날개가 간지러우면 톡톡 해 줘.","つかまって！ 羽がくすぐったかったらトントンしてね。"],
  skip:['跳过试飞','Skip flight','건너뛰기','スキップ'],
  done:["平安降落！副驾驶的 A 章，盖好啦。","Landed! Here’s your A stamp, copilot.","착륙 성공! 부기장님 A 도장 꾹!","着陸成功！ 副操縦士さんにAスタンプ、ぽん！"],
  tip:["我把 A 章夹在飞行券里啦。","I tucked the A stamp in the flight pass.","비행권 사이에 A 도장을 끼워 뒀어.","フライト券にAスタンプを挟んだよ。"],
  light:["你写给 IROHA 的那句话，会亮成一扇窗哦。","Your words for IROHA can light a window.","이로하에게 쓴 한마디가 창문 하나를 밝혀.","いろはへの一言で、窓がひとつ灯るよ。"],
  local:['写给 IROHA　·　仅在本页点灯','To IROHA · Only on this screen','이로하에게 · 이 화면에서만','いろはへ ・ この画面のみ'],
  label:['给 IROHA 的祝福','Your wish for IROHA','이로하에게 보내는 축하','いろはへのメッセージ'],
  consent:['同意审核通过后匿名公开这句祝福','Share anonymously after review','검토 후 익명 공개에 동의해요','審査後の匿名公開に同意します'],
  fail:['没送到，祝福还在。请重试，或取消勾选在本页点灯。','Couldn’t submit. Retry or uncheck to light your window here.','보내지 못했어. 다시 시도하거나 체크를 해제해 줘.','届かなかったよ。もう一度試すか、チェックを外してね。'],
  just:['直接看烟花','Just watch','바로 보기','花火を見る'],
  begin:["三、二……啊，尾巴先开始倒数了！","Three, two… My tail started early!","셋, 둘… 앗, 꼬리가 먼저 셌어!","さん、に……あっ、しっぽが先に数えちゃった！"],
  end:["IROHA，生日快乐！这一声，咱俩喊得好齐。","Happy birthday, IROHA! We said it in sync.","이로하, 생일 축하해! 우리 목소리 딱 맞았어.","いろは、お誕生日おめでとう！ 声、ぴったりそろったね。"],
  free:['自己放烟花','Make fireworks','내 불꽃 만들기','花火で遊ぶ'],
  draw:['手绘烟花','Draw','그리기','手描き'],
  spark:['许愿仙女棒','Sparkler','스파클러','手持ち花火'],
  box:['随机烟花箱','Surprise','랜덤 상자','おまかせ'],
  sketch:["你来画，松手那一秒，魔法归我！","You draw. When you let go, I’ll add the magic!","네가 그려 줘. 손을 떼면 마법은 내 차례!","きみが描いて、手を離したらぼくの出番！"],
  sparkle:["划一下，愿望只说给星星听。","Trace the sky. Only the stars need to hear your wish.","하늘을 쓱 그어 봐. 소원은 별한테만 살짝.","空をなぞって、お願いは星にだけそっとね。"],
  random:["点一下试试，我也猜不到会开出哪朵。","Tap the sky. Even I don’t know what’ll bloom!","톡 눌러 봐. 나도 어떤 꽃이 필지 몰라!","空をタップ。どんな花が咲くか、ぼくも知らないよ。"],
  replay:['再看一次','Replay','다시 보기','もう一度'],
  back:['回到屋顶','Rooftop','옥상으로','屋上へ'],
  leave:['返回学园','Back to school','학교로','学園へ'],
  pilot:['贝扣','Baekko','백꼬','ベッコ'],language:['语言','Language','언어','言語'],
  counted:['盏祝福灯','wishes lit','개의 축하 불빛','件のお祝い'],
  approved:['你的祝福已通过审核，已计入全校灯数。','Your approved wish is counted in the school lights.','승인된 내 축하가 학교 불빛 수에 포함됐어요.','あなたのお祝いは承認され、学園の灯りに加わりました。'],
  review:['你的祝福待审核，通过后计入全校。','Your wish is in review. It counts after approval.','내 축하는 검토 중이에요. 승인 후 집계돼요.','あなたのお祝いは審査中です。承認後に集計されます。'],
  revise:['祝福已退回，可以修改后重新提交。','Your wish was returned. Edit it and try again.','축하가 반려됐어요. 수정한 뒤 다시 보내 주세요.','お祝いが差し戻されました。修正して再送できます。'],
  here:['已在本页点灯，未提交到全校。','Lit here only. Nothing was sent to the school.','이 화면에서만 불을 켰어요. 학교에 제출하지 않았어요.','この画面だけで点灯しました。学園には送信していません。'],
  school:['全校','School','전교','全校'],
  timetable:['2 月 4 日 · 北京时间每整点开场 · 平日可预览','Feb 4 · Hourly (UTC+8) · Preview anytime','2월 4일 · 매시 정각 (UTC+8) · 언제든 미리 보기','2月4日 · 毎正時（UTC+8）· いつでもプレビュー'],
  until:['下一场（北京时间）','Next show (UTC+8)','다음 공연 (UTC+8)','次の回（UTC+8）'],
  live:['同场烟花 · 北京时间','Live show · UTC+8','함께 보기 · UTC+8','同時上映 · UTC+8'],
  join:['加入同场','Join live','참여하기','途中参加'],
  ended:['今日场次已结束 · 随时可重看','Today’s shows are over · Replay anytime','오늘 공연 종료 · 언제든 다시 보기','本日の公演は終了しました · いつでも再生できます'],
  returning:['回到点灯','Back to wishes','축하로 돌아가기','点灯に戻る'],
  watching:['这一刻，一起为 IROHA 放烟花吧！','Let’s celebrate IROHA together!','함께 이로하의 생일을 축하하자!','一緒にいろはのお誕生日を祝おう！'],
  onsite:['在本页点灯','Light here','여기서 켜기','ここで点灯'],
  publish:['提交祝福','Send wish','축하 보내기','お祝いを送る'],
  air:['给 IROHA 放烟花','Fireworks for IROHA','이로하를 위한 불꽃놀이','いろはへの花火'],
  waveHi:["收到！翅膀往旁边挪了半厘米。","Got it! Wing moved half an inch.","알겠어! 날개를 딱 요만큼 옮겼어.","了解！ 羽をほんのちょっとずらしたよ。"],
  wingLove:["还痒？那我用爪爪给你比个心。","Still ticklish? Here’s a paw heart!","아직 간지러워? 그럼 발하트!","まだくすぐったい？ 肉球でハート！"],
  lit:["亮啦！连我爪尖都映得暖呼呼的。","Look! Even my paws are glowing.","불이 켜졌어! 내 발끝까지 따뜻해.","灯った！ 肉球までぽかぽかだよ。"],
  drew:["看，刚才那一笔在发光！","Look, your line is glowing!","네가 그린 선이 반짝여!","今の線、光ってるよ！"],
  secret:["我捂住耳朵啦，没偷听。","Paws over my ears. I didn’t listen!","귀 막았어. 진짜 안 들었어!","耳ふさいだよ。聞いてないもん。"],
  surprise:["哇！这一朵差点把我吓成炸毛球。","Whoa! That one fluffed up all my fur.","우와! 깜짝 놀라서 털이 다 섰어.","わっ、びっくりして毛がふわっふわ！"]
 };
 let lang=langCodes.includes(options.lang)?options.lang:'zh',part=options.show?4:0,earned=!!options.earned,mode='draw',seen=false,approval='',total=0,allowed=false,waiting=false,timer,ajaxTimer,frame,born=0,points=[],beams=[],trails=[],drag=null;
 const t=k=>dict[k][langCodes.indexOf(lang)],rand=Math.random,pi=Math.PI,save=()=>options.onSave?.({part,lang,earned,mode});
 const ctx=rockets.getContext('2d'),fx=dust.getContext('2d');
 const schedule=$('.schedule'),session=$('.session'),join=$('.join'),lanterns=$('.lanterns'),status=$('.lightStatus');
 const locked=()=>approval==='待审核'||approval==='已通过';
 let clockOffset=0,watching=null,clockTimer,localLit=false,knownTotal=false,lastStatusAt=0,lastRead=0,serverClock=0;
 const festival=winterFestival(ctx),rehearse=$('.rehearse'),motion=$('.animate');
 const disposeFlight=window.IrohaJourney.bind(root);
 const ac=new AbortController();
 let reaction='';
 function react(key){reaction=key;msg.textContent=t(key)}
 $('.journeyTurn').addEventListener('click',e=>{
  if(part===3)react(e.currentTarget.dataset.greet==='wave'?'waveHi':'wingLove')
 },{signal:ac.signal});
 let preview=null,previewTimer;
 function stopTest(){clearTimeout(previewTimer);preview=null}
 rehearse.onclick=()=>{
  if(preview!==null){stopTest();if(part===5)step(4);else labels();return}
  const levels=low?[204]:[1,16,43,87,132,169,204];
  function light(){preview=levels.shift();labels();if(levels.length)previewTimer=setTimeout(light,540)}
  light()
 };
 motion.onclick=()=>{low=!low;render()};
 let failed=false,resumeDraft=false,greeting='';
 const hour=3600000,run=60000,pad=n=>String(n).padStart(2,'0');
 const nowMs=()=>Date.now()+clockOffset;
 function slot(){
  const now=nowMs(),local=new Date(now+8*hour),elapsed=local.getTime()%hour;
  const birthday=local.getUTCMonth()===1&&local.getUTCDate()===4;
  const h=local.getUTCHours(),live=birthday&&elapsed<run;
  return {now,live,h,birthday,elapsed,started:now-elapsed}
 }
 function clock(){
  clearTimeout(clockTimer);
  schedule.hidden=part<4;
  if(part<4||!root.isConnected)return;
  const s=slot();
  if(watching!==null&&s.now>=watching+run){
   watching=null;seen=true;born=performance.now()-15600;$('.countdown').hidden=true;
   labels();return
  }
  const inShow=watching!==null;
  const seconds=Math.ceil((hour-s.elapsed)/1000);
  const time=pad(Math.floor(seconds/60))+':'+pad(seconds%60);
  const info=preview!==null?t('preview')+' · '+preview+' / 204':s.live?t('live')+' '+pad(s.h)+':00  ·  '+Math.floor(s.elapsed/1000)+' / 60 s'
   :!s.birthday?t('timetable'):s.h===23?t('ended'):t('until')+' '+pad(s.h+1)+':00  ·  '+time;
  rehearse.hidden=part!==4&&preview===null;rehearse.disabled=waiting;
  rehearse.setAttribute('aria-pressed',String(preview!==null));rehearse.textContent=t(preview===null?'rehearse':'reality');
  motion.hidden=!prefersStill||part!==5;motion.textContent=t(low?'animate':'freeze');
  if(session.textContent!==info)session.textContent=info;
  join.hidden=!s.live||inShow||preview!==null;
  join.textContent=t('join');join.disabled=waiting;
  clockTimer=setTimeout(clock,s.birthday?1000-s.elapsed%1000:Math.min(60000,hour-s.elapsed));
  if(!document.hidden&&!waiting&&Date.now()-lastRead>=60000)readLights()
 }
 join.onclick=()=>{
  const s=slot();
  if(!s.live||waiting)return clock();
  if(part===4&&!locked())resumeDraft=true;
  watching=s.started;step(5)
 };
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&part>=4){clock();readLights()}
 },{signal:ac.signal});
 function readLights(force=false){
  if(!options.getLights||(!force&&Date.now()-lastRead<15000))return;
  lastRead=Date.now();options.getLights()
 }
 function personal(){
  const state=approval==='已通过'?'approved':approval==='待审核'?'review':localLit?'here':approval==='已退回'?'revise':'';
  status.hidden=part<4||!state;
  status.textContent=state?t(state):'';
  $('.dialogue b').textContent=t('pilot')+(part>=4&&knownTotal?'　·　'+t('school')+' '+total+' '+t('counted'):'');
  $('.souvenir').hidden=true;
  const illuminated=preview??Math.min(204,(knownTotal?total:0)+(localLit?1:0));
  night.classList.toggle('lit',illuminated>=204);
  if(part>=4)paintWindows(illuminated);
  showLamps()
 }
 function showLamps(){
  const display=(part===4||part===5)&&(preview===null?knownTotal&&total>=204:preview>=204);
  lanterns.hidden=!display;
  field.classList.toggle('milestone',display);
  if(!display||lanterns.childElementCount)return;
  // Each row follows the windows on one floor. Never draw letters in the sky.
  const font={B:[30,17,17,30,17,17,30],T:[31,4,4,4,4,4,4],H:[17,17,17,31,17,17,17],A:[14,17,17,31,17,17,17],P:[30,17,17,30,16,16,16],Y:[17,17,10,4,4,4,4],I:[31,4,4,4,4,4,31],R:[30,17,17,30,20,18,17],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],'♥':[10,31,31,31,14,4,0],'★':[4,4,31,14,14,17,0]};
  const centers=[177.5,332,492,653,836,1020,1180.5,1340,1494];
  const words=[' ★HAPPY★ ','BIRTHDAY♥',' ♥IROHA♥ '];
  let groups='';
  words.forEach((row,floor)=>{
   const base=[721,777,832][floor];
   [...row].forEach((letter,col)=>{
    if(letter===' ')return;
    const x=centers[col],y=base+(col===4?(floor===2?6:-3):0);
    const sign=letter==='♥'||letter==='★',fill=sign?(letter==='♥'?'#ff869c':'#ffcf4f'):'#ffef9e';
    let dots='';
    font[letter].forEach((bits,b)=>{
     for(let i=0;i<5;i++)if(bits&(16>>i)){
      const dx=x+(i-2)*7.3,dy=y+16.8+(b-3)*4.68;
      dots+='<path fill="'+fill+'" d="M'+(dx-3.53)+' '+(dy-2.17)+'h7.06v4.34h-7.06z"/>';
     }
    });
    groups+='<g style="animation-delay:'+((col*.074+floor*.29).toFixed(2))+'s">'+dots+'</g>'
   })
  });
  lanterns.innerHTML='<svg viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">'+groups+'</svg>'
 }
 const palette=['#ffb7bb','#fff39f','#b1fafa','#fec3f9','#ffd781','#fffdd8'];
 const poses=['wave.webp','love.webp','fly.webp'];
 const archive=document.createElement('button');
 archive.type='button';archive.className='archive';archive.hidden=true;archive.onclick=()=>options.onArchive?.();
 schedule.append(archive);
 $('.return').hidden=!options.onClose;
 $('.return').onclick=()=>options.onClose?.();
 $('select').onchange=e=>{lang=e.target.value;labels();options.onLang?.(lang);save()};
 for(const [i,[x,y,a]] of [[31,95,40],[38,86,59],[45,88,61],[51,80,50],[57,82,64],[62,76,33],[68,74,56]].entries()){
  const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
  el.setAttribute('viewBox','0 0 30 27');el.style.cssText='left:'+x+'%;top:'+y+'%;rotate:'+a+'deg;animation-delay:'+i*.15+'s';
  el.innerHTML='<g fill="currentColor"><ellipse cx="4" cy="10" rx="3" ry="4"/><ellipse cx="11" cy="5" rx="3.3" ry="4.6"/><ellipse cx="19" cy="5" rx="3.3" ry="4.6"/><ellipse cx="26" cy="10" rx="3" ry="4"/><path d="M4 21Q4 18 12 12Q15 9 18 12Q26 18 26 21Q25 27 19 25Q15 23 11 25Q5 27 4 21Z"/></g>';
  $('.traces').append(el)
 }
 // Windowpanes are anchored to the illustration. Matching background-size:
 // cover keeps the light mask in register even on tall phone screens.
 function paintWindows(count){
  if(night.dataset.count===String(count))return;
  night.dataset.count=String(count);
  if(!night.firstElementChild){
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 1672 941');
   svg.setAttribute('preserveAspectRatio','none');
   svg.setAttribute('aria-hidden','true');
   const bays=[[112,243,6],[262,402,8],[422,562,8],[583,723,9],[778,895,6],[950,1090,9],[1110,1251,8],[1270,1410,8],[1429,1559,6]];
   const panes=[];
   for(const y of [721,777,832])for(const [left,right,n] of bays){
    const middle=left===778,door=middle&&y===832;
    const x=door?758:left,width=((door?914:right)-x)/n;
    for(let k=0;k<n;k++){
     const pane=document.createElementNS(svg.namespaceURI,'rect');
     pane.setAttribute('x',x+k*width-.2);
     pane.setAttribute('y',middle&&!door?y-3:y);
     pane.setAttribute('width',width+.4);
     pane.setAttribute('height',door?46:34);
     panes.push(pane);
    }
   }
   // A permutation of the 204 panes, starting in the centre.
   for(let i=0;i<204;i++)svg.append(panes[(i*79+102)%204]);
   night.append(svg);
  }
  Array.from(night.firstElementChild.children).forEach((pane,i)=>pane.classList.toggle('on',i<count));
  night.style.setProperty('--dusk',String(.49*(1-count/204)));
 }
 function labels(){
  root.lang=lang==='zh'?'zh-CN':lang;
  $('select').value=lang;$('select').setAttribute('aria-label',t('language'));
  $('.return').setAttribute('aria-label',t('leave'));$('.parcel').setAttribute('aria-label',t('open'));
  stamp.setAttribute('aria-label',earned?t('done'):t('tip'));stamp.classList.toggle('collected',earned);
  $('h2').textContent=t(part<4?'rooftop':'night');
  personal();
  $('.pass h3').textContent=t('pass');$('.dest').textContent=t('dest');$('.driver').textContent=t('who');
  $('.souvenir span').textContent=t('done');pilot.alt=t('pilot');
  $('.wish span').textContent=t(allowed&&share.checked?'label':'local');$('.consent span').textContent=t('consent');
  archive.hidden=part!==4||!options.onArchive;archive.textContent=t('archive');
  const editable=part===4&&!locked()&&!localLit&&preview===null;
  $('.wish').hidden=!editable;$('.consent').hidden=!editable||!allowed;
  $('.toys').hidden=part!==6;rockets.setAttribute('aria-label',t('air'));
  for(const btn of root.querySelectorAll('[data-tool]')){
    btn.textContent=t(btn.dataset.tool);btn.setAttribute('aria-pressed',btn.dataset.tool===mode)
  }
  const hint=mode==='draw'?'sketch':mode==='spark'?'sparkle':'random';
  msg.textContent=t(reaction||['intro','trace','pre','flying',locked()||localLit?'lit':failed?'fail':'light',watching!==null?'watching':seen?'end':'begin',hint][part]);
  if(part===4&&approval==='已通过'&&greeting)msg.textContent='“'+greeting+'”';
  const action=['snow','open','fly','skip',locked()||localLit?'just':allowed&&share.checked?'publish':'onsite','free','replay'][part];
  prev.hidden=part>0&&part<4;
  prev.textContent=t(part===0?'night':editable?'just':part>=5&&resumeDraft?'returning':'back');
  next.textContent=waiting?'…':t(action);
  next.disabled=prev.disabled=wish.disabled=share.disabled=waiting;
  if(preview!==null){
   status.hidden=true;$('.souvenir').hidden=true;
   msg.textContent=t(preview===204?'full':'rehearsing');
   prev.hidden=part===4;
   if(part===4)next.textContent=t('together')
  }
  if(part===5)rockets.setAttribute('aria-label',t('air')+' · HAPPY IROHA DAY');
  $('.journeyTurn').setAttribute('aria-label',t('greet'));
  clock()
 }
 share.onchange=labels;
 wish.oninput=()=>{if(failed){failed=false;labels()}};
 function render(){
  reaction='';
  if(part!==5)stopTest();clearTimeout(timer);cancelAnimationFrame(frame);beams=[];trails=[];points=[];drag=null;seen=false;
  field.dataset.part=String(part);
  $('.panorama').hidden=part>3;$('.skyjourney').hidden=part!==3;
  night.hidden=part<4;
  $('.traces').hidden=$('.parcel').hidden=part!==1;
  $('.pass').hidden=part!==2;pilot.hidden=part>=4;
  if(part===3){
    window.IrohaJourney.reset(root);
    $('.skyjourney').dataset.season=document.body.dataset.magic||'snow'
  }
  if(part===2||part===3)for(const img of root.querySelectorAll('img[data-src]'))if(!img.hasAttribute('src'))img.src=(options.assetBase||'')+img.dataset.src;
  pilot.src=(options.assetBase||'')+poses[part===2?1:part===3?2:0];
  banner.hidden=part!==6;$('.countdown').hidden=true;
  dust.hidden=part>=4;rockets.hidden=part<5;
  labels();born=performance.now();
  if(part===3)timer=setTimeout(land,low?5000:9000);
  if(part===4)readLights();
  if(part===5&&low){seen=true;labels()}
  resize();draw(born)
 }
 function step(p){if(p!==5)watching=null;if(p<=4)resumeDraft=false;part=p;render();save()}
 function land(){earned=true;step(0);react('done')}
 function send(){
  if(preview!==null){clearTimeout(previewTimer);preview=204;return step(5)}
  if(locked()||localLit)return step(5);
  if(!wish.value.trim()){wish.value='';wish.reportValidity();return}
  if(!allowed||!share.checked){localLit=true;labels();return}
  waiting=true;failed=false;labels();
  ajaxTimer=setTimeout(()=>sent(false),18000);
  options.onWish(wish.value.trim())
 }
 function sent(ok){
  if(!waiting)return;
  waiting=false;clearTimeout(ajaxTimer);
  if(ok||locked()){
   if(!locked())approval='待审核';
   localLit=false;labels();readLights(true)
  }else{failed=true;labels();readLights(true)}
 }
 function lights(info){
  if(!info||typeof info!=='object')return;
  if(Number.isSafeInteger(info.now)&&info.now>0){
   if(info.now<serverClock)return;
   const cycle=at=>Math.max(2027,new Date(at+28800000).getUTCFullYear());
   if(serverClock&&cycle(serverClock)!==cycle(info.now)){
    approval='';lastStatusAt=0;localLit=false
   }
   serverClock=info.now;clockOffset=info.now-Date.now()
  }
  if(info.offline)knownTotal=false;
  else if(Number.isSafeInteger(info.total)&&info.total>=0){
   total=info.total;knownTotal=true
  }
  if(Array.isArray(info.messages)){
   const approved=info.messages.filter(x=>typeof x==='string'&&x.trim()).slice(0,100);
   greeting=approved.length?approved[Math.floor(rand()*approved.length)].slice(0,64):''
  }
  if(typeof info.canSend==='boolean'&&!info.offline)allowed=info.canSend&&!!options.onWish;
  const update=Number(info.updated)||0;
  const state=info.status;
  if(['已通过','待审核','已退回'].includes(state)&&(!update||update>=lastStatusAt)){
   // Do not undo a confirmed submission when an older request finishes later.
   if(state==='已通过'||(approval!=='已通过'&&(state!=='已退回'||approval!=='待审核'||update>lastStatusAt||!lastStatusAt))){
    approval=state;lastStatusAt=update||lastStatusAt;
    if(locked())localLit=false
   }
  }
  if(waiting&&locked())return sent(true);
  if(part>=4)labels()
 }
 next.onclick=()=>{if(waiting)return;if(part===3)return land();if(part===4)return send();step(part===6?5:part+1)};
 prev.onclick=()=>{
  if(preview!==null)return step(4);
  if(part===4&&!locked()&&!localLit){
   resumeDraft=!!wish.value.trim();step(5)
  }else step(part===0||resumeDraft?4:0)
 };
 $('.parcel').onclick=()=>step(2);
 stamp.onclick=()=>{msg.textContent=t(earned?'done':'tip')};
 const changeTool=k=>{reaction='';mode=k;labels();save()};
 for(const b of root.querySelectorAll('[data-tool]'))b.onclick=()=>{
  changeTool(b.dataset.tool);
  if(mode==='box')burst(.18+rand()*.64,.17+rand()*.3,Math.floor(rand()*4),true)
 };
 let W=1,H=1;
 function resize(){
  const rect=field.getBoundingClientRect(),scale=Math.min(2,devicePixelRatio||1);
  W=Math.max(1,Math.round(rect.width));H=Math.max(1,Math.round(rect.height));
  const ratio=W/H;
  field.classList.toggle('portrait',ratio<1.32);
  night.style.height=Math.min(H,W*.85)+'px';
  night.style.width=Math.max(W,Math.min(H,W*.85)*1.22)+'px';
  lanterns.style.width=night.style.width;lanterns.style.height=night.style.height;
  for(const canvas of [rockets,dust]){
   canvas.width=W*scale;canvas.height=H*scale;canvas.getContext('2d').setTransform(scale,0,0,scale,0,0)
  }
 }
 const ro=new ResizeObserver(()=>{resize();if(low)still()});ro.observe(field);
 function weather(now){
  const sec=(now-born)/1000;
  fx.clearRect(0,0,W,H);
  if(part===2)return;
  const pink=part===0||part===3&&sec>4.2;
  if(part===3&&!pink)return;
  const n=part===0?10:part===1?76:115;
  for(let i=0;i<n;i++){
   const y=((i*.618034+sec*(.05+i%8*.011))%1)*H;
   const x=((i*.423+sec*(pink?.102:.019))%1)*W+Math.sin(sec+i)*9;
   fx.save();fx.translate(x,y);fx.rotate(sec*1.34+i);
   if(pink){
    const a=1+i%3;
    fx.scale(a,a);fx.fillStyle=i%2?'#ffc4dce8':'#fff0f5ee';
    fx.beginPath();fx.moveTo(0,-2);fx.bezierCurveTo(3,-1,1,2,0,2);fx.bezierCurveTo(-2,1,-2,-2,0,-2);fx.fill()
   }else{fx.fillStyle='#fffef5df';fx.beginPath();fx.arc(0,0,.6+i%4*.5,0,pi*2);fx.fill()}
   fx.restore()
  }
 }
 function dot(x,y,vx,vy,color,duration,size,gravity=61){
  beams.push({x,y,vx,vy,color,age:0,duration,size,gravity});
  if(beams.length>1300)beams.splice(0,200)
 }
 function burst(x,y,shape=0,manual=false){
  const count=low?50:105,base=Math.min(W,H)*.29,k=Math.floor(rand()*6);
  for(let i=0;i<count;i++){
   const a=pi*2*i/count,d=base*(.91+.17*rand());
   let vx=Math.cos(a)*d,vy=Math.sin(a)*d;
   if(shape===1){vx=d*Math.sin(a)**3;vy=-d*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16}
   if(shape===2){const m=.72+.27*Math.cos(5*a);vx*=m;vy*=m}
   if(shape===3){const m=i%2?.52:1;vx*=m;vy*=m}
   if(low&&manual){vx*=.05;vy*=.05}
   dot(x*W,y*H,vx,vy-12,shape===1?'#ff9dbd':palette[(i%7?k:k+1)%6],1.5+rand()*.75,.9+rand()*.95,32)
  }
  if(low&&manual){still();beams=[];staticBurst(x,y)}
 }
 function staticBurst(x,y){festival.at(W,H,x,y)}
 function still(){
  if(part<4)weather(born+1);
  if(part===5)festival.draw(W,H,14.72,13);
  if(part===6)ctx.clearRect(0,0,W,H)
 }
 function show(now,dt){
  if(part===5){
   const live=watching!==null;
   const sec=live?Math.max(0,(nowMs()-watching)/1000):(now-born)/1000;
   const ending=live?52:12.5;
   const timer=$('.countdown');timer.hidden=sec>=3;
   if(sec<3)timer.textContent=String(3-Math.floor(sec));
   if(sec>ending+1.2&&!seen){seen=true;labels()}
   festival.draw(W,H,sec,ending);return
  }
  ctx.clearRect(0,0,W,H);
  ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const p of beams){
   p.age+=dt;
   const ox=p.x,oy=p.y;
   p.vx*=Math.exp(-1.08*dt);p.vy=p.vy*Math.exp(-1.08*dt)+p.gravity*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
   ctx.globalAlpha=Math.max(0,1-p.age/p.duration);ctx.strokeStyle=p.color;ctx.lineWidth=p.size;
   ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(p.x+p.vx*.026,p.y+p.vy*.026);ctx.stroke()
  }
  beams=beams.filter(p=>p.age<p.duration);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  if(points.length)path(points);
  for(const tr of trails){ctx.globalAlpha=Math.max(0,1-(now-tr.time)/1700);path(tr.line)}
  trails=trails.filter(t=>now-t.time<1700);ctx.globalAlpha=1
 }
 function path(line){
  ctx.save();ctx.lineWidth=2.5;ctx.strokeStyle='#fff2ab';ctx.shadowColor='#ffcd6d';ctx.shadowBlur=8;
  ctx.beginPath();for(const [x,y] of line)ctx.lineTo(x,y);ctx.stroke();ctx.restore()
 }
 function draw(now){
  if(low)return still();
  const dt=Math.min(.04,Math.max(.001,(now-(draw.time||now))/1000));draw.time=now;
  if(part<4)weather(now);if(part>=5)show(now,dt);
  if(part!==4&&part!==2&&part!==3)frame=requestAnimationFrame(draw)
 }
 function pick(e){
  const box=rockets.getBoundingClientRect();
  return [e.clientX-box.left,e.clientY-box.top]
 }
 function stroke(e){
  const [x,y]=pick(e);
  if(mode==='draw'){
   if(points.length<900)points.push([x,y]);
   if(low){still();path(points)}
  }else if(mode==='spark'){
   for(let i=0;i<10;i++)dot(x,y,rand()*130-65,rand()*110-70,'#ffdb81',.35+rand()*.33,1.8,127);
   if(low)staticBurst(x/W,y/H)
  }
 }
 rockets.onpointerdown=e=>{
  if(part!==6||drag!==null)return;
  const [x,y]=pick(e);
  banner.hidden=true;
  if(mode==='box'){react('surprise');return burst(x/W,y/H,Math.floor(rand()*4),true);}
  drag=e.pointerId;rockets.setPointerCapture(drag);points=[];stroke(e)
 };
 rockets.onpointermove=e=>{if(e.pointerId===drag)stroke(e)};
 rockets.onlostpointercapture=rockets.onpointercancel=rockets.onpointerup=e=>{
  if(e.pointerId!==drag)return;drag=null;
  if(e.type==='pointerup')react(mode==='draw'?'drew':'secret');
  if(mode==='draw'&&points.length){
   const line=points;points=[];
   if(line.length<3){burst(line[0][0]/W,line[0][1]/H,1,true);return}
   if(low)return;
   trails.push({line,time:performance.now()});
   for(let i=0;i<line.length;i+=Math.ceil(line.length/125)){
    const [x,y]=line[i];dot(x,y,rand()*33-17,rand()*36-23,'#fff6a8',1+rand(),2.2,39)
   }
  }
 };
 function restore(z){
  if(!z||!Number.isInteger(z.part)||z.part<0||z.part>6)return;
  if(langCodes.includes(z.lang))lang=z.lang;
  earned=z.earned===true;part=z.part;watching=null;
  if(['draw','spark','box'].includes(z.mode))mode=z.mode;
  render()
 }
 render();
 return {lights,sent,restore,destroy(){stopTest();disposeFlight();ro.disconnect();ac.abort();clearTimeout(timer);clearTimeout(clockTimer);clearTimeout(ajaxTimer);cancelAnimationFrame(frame)}}
}
