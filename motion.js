// Each score is synchronized with media time, not the display frame rate.
let envelope='',envelopeId=-1,accent=0,level=0,treble=0,bottomBand=0,phrase=0,clockPhase=0
function readPerformance(dt,live){
 const id=activeMidi?-1:song
 if(envelopeId!==id||(!envelope&&id!==-1&&typeof performanceData!=='undefined')){
  envelopeId=id
  envelope=activeMidi||typeof performanceData==='undefined'?'':atob(performanceData[library[id].pid]||'')
  level=accent=bottomBand=treble=phrase=clockPhase=0
 }
 const running=live&&(activeMidi||(!player.paused&&player.readyState>=2))
 const time=player.currentTime*20,idx=Math.min(Math.floor(time)*5,envelope.length-5)
 const feature=k=>running&&idx>=0?(envelope.charCodeAt(idx+k)*(1-time%1)+(envelope.charCodeAt(idx+k+5)||0)*(time%1))/255:0
 const blend=(a,b,s)=>a+(b-a)*(1-Math.exp(-dt*s))
 const instant=running?(activeMidi?Math.exp(-Math.abs(performance.now()-beatAt)/230):signal()):0
 const attack=feature(1),dyn=feature(0)
 accent=Math.max(attack,accent*Math.exp(-dt*6.4),instant*.35)
 level=blend(level,envelope?dyn*.88+instant*.12:instant,8)
 treble=blend(treble,feature(2),6)
 bottomBand=blend(bottomBand,feature(3),5)
 phrase=blend(phrase,feature(4),1.5)
 if(running)clockPhase+=dt*prefs.speed*(.32+level*.45+phrase*.54+accent*.24)
 return Math.min(1,.48*accent+.42*level+.1*instant)
}
// A dedicated scene and palette for each recording, in library order.
const paintings=[
 ['琥珀琴弦','23477a','101c43','ffe1a5','70d8fc'],
 ['银月湖光','584187','1b1647','ffe7ac','c7a8ff'],
 ['山谷回音','417b88','0a2a48','ffebc1','80eee2'],
 ['秋枫来信','924a65','301d43','ffd3a4','ff9468'],
 ['听雨','416883','101f41','b8e5ff','86ccff'],
 ['流苏舞裙','965677','401938','ffd680','ff8fa4'],
 ['金色麦田','807346','203544','ffe7ad','f9be6b'],
 ['蓝色河谷','226b80','0c234a','c8f5ed','5dcdff'],
 ['彗星漩涡','6947ac','241d57','ffdfa1','cb9bff'],
 ['剧场开幕','a34559','401b3c','ffdd91','ff9083'],
 ['窗边飞雪','51658f','172143','dcf2ff','9cc8ff'],
 ['拱廊','347c82','132d42','ffe6b1','78f0ce'],
 ['三叶圆舞','86507a','33204d','ffd1cb','f997cc'],
 ['远山日落','a35957','332547','ffe2a2','ffab70'],
 ['粉色花雨','aa5a78','42244c','ffdcbb','ff96bd'],
 ['帆影','407b98','173553','ffeecc','92efff'],
 ['纸燕追逐','488569','15394d','ffefae','91ffac'],
 ['萤火花园','31695e','122a40','fff4ac','c4fa6f'],
 ['北方极光','325d7d','111934','d8f1f5','61f5c6'],
 ['低音涟漪','654b70','271e3c','ffe2bd','dd9daf'],
 ['水晶吊灯','8b5477','30224f','ffedbf','fcb4ee'],
 ['魔法星杖','5157a3','211747','ffe7a7','7befff'],
 ['流沙','715774','261e40','fedbbb','efb385'],
 ['云梯','537fa6','202c5e','ffecbe','94e8fc'],
 ['风车','8a6747','40294c','ffe4a1','ffb189'],
 ['月相','4a5388','121737','ede3ff','a5b5ff'],
 ['深海水母','286685','101e51','b6f7ff','5ee4ef'],
 ['蝴蝶谷','3d7f6b','122e40','ffedba','fbaccd'],
 ['日光花园','aa614c','482345','ffdf94','ffaf67'],
 ['泡泡上升','387387','182553','d2f4ff','6cf3da'],
 ['山城灯火','985951','382342','ffe2a0','ffb475'],
 ['墨色年轮','356766','162d43','c7f6ed','65c6b8'],
 ['孤舟与星','48447c','161735','ffdfb8','9dabea'],
 ['潮汐','236b78','102842','d7f7ed','7bddda'],
 ['彩带华尔兹','9c5079','39214c','ffd5b4','fb8fd4'],
 ['万花镜','6649a4','1e1a51','ffda97','9cd7ff'],
 ['晚樱','975a7b','382149','ffddcf','ffb5cb'],
 ['松林薄雾','396860','132437','f0e6ba','96cabc'],
 ['蒲公英','79804c','233a43','fff5cb','e8fda6'],
 ['星轨回旋','4e63aa','181946','ffdf9f','90bfff'],
 ['远方雁阵','535f86','25243e','ffe5be','afbddc'],
 ['夏日风筝','458491','15355b','ffebae','ff9479'],
 ['睡莲','436184','16243f','efdcff','edb7ff'],
 ['行星环','544b8c','14183e','ffe4b9','bdacfa'],
 ['八音盒','835679','34204a','ffda9c','fe9cbc'],
 ['光的织锦','3c637e','121f40','d7edff','95ffdd'],
 ['长夜流星','524381','151b3e','ffdfba','b4a5ff'],
 ['跃动烟花','9a524d','3a1d41','ffe4a4','ff8b90'],
 ['灯笼漫游','9a5e48','3e2342','ffe499','ffa17b'],
 ['夜幕合拢','324b78','111936','ffdcb8','96a5f2'],
 ['星弧','425480','202647','d8ffee','bdf1e5']
]
const frac=x=>x-Math.floor(x)
const scatter=Array.from({length:200},(_,i)=>[frac(.37+i*.618034),frac(.41+i*.75487766),frac(.19+i*.41421356)])
function renderScene(time,pulse){
 const g=brush,k=sceneIndex
 g.clearRect(0,0,W,H)
 if(k<0||!W||!H)return
 const t=clockPhase+(time*.08),v=level,a=accent,b=bottomBand,r=treble,q=phrase
 const light='#'+paintings[k][3],ink='#'+paintings[k][4],S=Math.min(W,H),R=Math.hypot(W,H)
 const m=Math.max(.72,Math.min(1.55,S/420)),power=(dark?.7:1)*(.42+.58*energy)
 const c=compact.matches?1:1.35
 const color=(col,opacity,width=1)=>{g.fillStyle=g.strokeStyle=col;g.lineWidth=width;g.globalAlpha=Math.min(1,Math.max(0,opacity*power))}
 const disk=(x,y,size)=>{g.beginPath();g.arc(x,y,Math.max(.01,size),0,tau);g.fill()}
 const oval=(x,y,rx,ry,angle=0,fill=false)=>{g.beginPath();g.ellipse(x,y,Math.abs(rx)+.01,Math.abs(ry)+.01,angle,0,tau);fill?g.fill():g.stroke()}
 const at=(x,y,angle,draw)=>{g.save();g.translate(x,y);g.rotate(angle);draw();g.restore()}
 function line(x,y,X,Y){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 function path(n,coords,fill=false){
  g.beginPath();for(let i=0;i<=n;i++){const [x,y]=coords(i/n,i);g.lineTo(x,y)}
  if(fill){g.closePath();g.fill()}else g.stroke()
 }
 function star(x,y,size,points=4,rot=0){
  path(points*2,(f,i)=>[x+cos(rot+f*tau)*size*(i%2?.29:1),y+sin(rot+f*tau)*size*(i%2?.29:1)],true)
 }
 function each(n,fn){for(let i=0;i<n;i++){const [u,y,z]=scatter[i];fn(i,u,y,z)}}
 function leaf(x,y,d,ang){at(x,y,ang,()=>{g.beginPath();g.moveTo(-d,0);g.quadraticCurveTo(0,-d,d,0);g.quadraticCurveTo(0,d,-d,0);g.fill()})}
 function hills(n,base,speed,size){
  each(n,(i,u,y,z)=>{
   color(i%2?ink:light,.08+i*.022)
   path(66,(f,j)=>[f*W,j===0||j===66?H:H*(base+i*.043)+size*(sin(f*6+i+t*speed)*.7+cos(f*10+i*1.4-t*speed)*.32)])
  })
 }
 function lake(y0){
  each(55,(i,u,y,z)=>{
   const x=W*u+sin(i+t)*11,Y=H*(y0+y*(1-y0))
   color(i%3?ink:light,.18+.25*z);line(x,Y,x+(10+sin(i+t)*7+v*8)*m,Y)
  })
 }
 g.save();g.lineCap='round';g.lineJoin='round'
 const glow=g.createRadialGradient(cx,cy,0,cx,cy,R*.62)
 glow.addColorStop(0,light);glow.addColorStop(.46,ink);glow.addColorStop(1,ink+'00')
 color(glow,.08+.2*q+.07*b);g.fillRect(0,0,W,H)
 switch(k){
 case 0: // Arpeggios rise on bowed strings
  each(Math.floor(28*c),(i,u,y,z)=>{
   const x=(i+.5)*W/Math.floor(28*c),f=frac(y+t*(.05+z*.062)),bend=(14+v*46)*sin(t*.8+i*.35)
   color(i%4?ink:light,.22+.16*z)
   path(36,s=>[x+bend*sin(s*Math.PI),H*s])
   color(light,.55+.3*r);disk(x+bend*sin(f*Math.PI),H*(1-f),m*(1.4+2*z+3*a))
  });break
 case 1:
  lake(.54);each(12,(i,u,y,z)=>{const f=frac(u+t*.087);color(i%3?ink:light,.55*(1-f));oval(W*.5,H*.64,(.08+.85*f)*W,(.02+.18*f)*H,0)})
  each(7,(i,u,y,z)=>{color(light,.56);star(W*u,H*(.15+.38*y),m*(5+6*z+6*r),4,t*.15)});break
 case 2:
  hills(9,.53,.21,55+30*q);each(11,(i,u)=>{const f=frac(u+t*.05);color(ink,.5*(1-f));oval(cx,cy,S*(.27+f),S*(.2+f*.43),-.2)});break
 case 3:
  each(38,(i,u,y,z)=>{const x=u*W+cos(t*.65+i)*45,Y=frac(y+t*(.025+z*.046))*H
   color(i%3?ink:light,.39+z*.36);at(x,Y,i+t*(.45+z),()=>{const d=(6+z*12+a*2)*m;star(0,0,d,7);line(0,0,0,d*1.38)})});break
 case 4:
  each(58,(i,u,y,z)=>{let f=frac(y+t*(.12+z*.18)),floor=(.22+.78*z)*H
   color(i%4?ink:light,.28+.28*z,1.15)
   if(f<.66){const Y=f/.66*floor;line(u*W,Y,u*W+3,Y-14-22*v)}
   else{f=(f-.66)/.34;g.globalAlpha*=1-f;oval(u*W,floor,f*(42+a*15),f*12)}
  });break
 case 5:
  each(27,(i,u,y,z)=>{const x=i*W/26,Y=H*(.15+.34*(.5+.5*sin(i*.46+t*1.4)))+b*34
   color(ink,.5);line(x,0,x+15*sin(t+i*.4),Y)
   color(light,.73);star(x+15*sin(t+i*.4),Y,5+6*r,4,t+i);disk(x+15*sin(t+i*.4),Y-17,2.4)});break
 case 6:
  each(60,(i,u,y,z)=>{const x=u*W,L=(.16+.39*y)*H,d=(26+q*40)*cos(4*u+t*.8)
   color(i%3?ink:light,.23+z*.3);g.beginPath();g.moveTo(x,H);g.quadraticCurveTo(x,H-L*.6,x+d,H-L);g.stroke()
   for(let j=0;j<6;j++)leaf(x+d-j*.6,H-L+j*6,m*(4+z*3),j%2?1:-1)});break
 case 7:
  each(22,(i,u,y,z)=>{const bank=s=>cx+sin(s*8+t*.32)*W*.27+(i-11)*W*.021*(.4+s)+cos(s*13+t*.6)*32
   color(i%5?ink:light,.16+.18*z,1+z*2);path(70,f=>[bank(f),f*H]);const f=frac(u+t*.08);color(light,.8);disk(bank(f),f*H,1.5+r*3)});break
 case 8:
  each(9,(i,u,y,z)=>{color(i%2?light:ink,.48,1.6);path(90,f=>{const angle=f*4+t*.52+i*tau/9,rad=S*.18+R*f*.7;return[cx+cos(angle)*rad,cy+sin(angle)*rad]})
   const f=frac(u+t*.18),d=S*.18+R*f*.7,ang=f*4+t*.52+i*tau/9;star(cx+d*cos(ang),cy+d*sin(ang),6+a*8)});break
 case 9:
  each(26,(i,u,y,z)=>{const side=i%2?-1:1,d=.04+Math.floor(i/2)*.034
   color(i%3?ink:light,.12+z*.19,2.5);path(42,f=>[W*(.5+side*(d+(.13+q*.15)*sin(f*3.6)))+sin(t*1.2+i)*13,f*H])
   color(light,.7);star(u*W,H*frac(y+t*.08),3+z*6,5,t+u)});break
 case 10:
  each(85,(i,u,y,z)=>{const x=u*W+sin(t*.6+i)*18,Y=H*frac(y+t*(.024+z*.05));color(i%2?light:ink,.52);if(i%4)disk(x,Y,1+z*2);else at(x,Y,t*.3+i,()=>{for(let j=0;j<3;j++){g.rotate(Math.PI/3);line(-7-z*4,0,7+z*4,0)}})});break
 case 11:
  each(12,(i,u)=>{const f=frac(i/12+t*.05),d=R*f*.68
   color(i%3?ink:light,.58*(1-f),1+v);g.beginPath();g.moveTo(cx-d,H);g.lineTo(cx-d,cy);g.arc(cx,cy,d,Math.PI,tau);g.lineTo(cx+d,H);g.stroke()});break
 case 12:
  each(15,(i,u,y,z)=>{const ang=i*tau/3+t*.26+i*.048,d=(.23+.042*i+v*.03)*S
   color(i%3?ink:light,.4);oval(cx+d*cos(ang)*.7,cy+d*sin(ang)*.7,d,d*.39,ang)})
  break
 case 13:
  hills(7,.46,.12,34+v*25);each(20,(i,u,y,z)=>{color(light,.17+.13*z);const f=frac(i/20+t*.018);line(0,cy-f*cy,W,cy-f*cy)});break
 case 14:
  each(45,(i,u,y,z)=>{const f=frac(y+t*(.035+.04*z));color(i%3?ink:light,.43+z*.28);leaf(u*W+sin(t*1.2+i)*52,f*H,m*(5+10*z),i+t*.86+sin(f*8))});break
 case 15:
  lake(.49);each(6,(i,u,y,z)=>{const x=frac(u+t*.03)*(W+120)-60,Y=H*(.5+.31*y)+6*sin(i+t);color(i%2?ink:light,.62)
   at(x,Y,sin(i+t)*.08,()=>{const d=18+z*26;path(3,f=>[[0,-d],[0,0],[d*.64,0],[0,-d]][Math.round(f*3)],true);line(-d*.33,5,d*.7,5)})});break
 case 16:
  each(14,(i,u,y,z)=>{const f=frac(u+t*.08),x=(W+120)*(i%2?f:1-f)-60,Y=y*H+sin(t*1.5+i)*45
   color(i%2?light:ink,.62);at(x,Y,sin(t+i)*.5,()=>{path(4,(s,j)=>[[24,0],[-14,-9],[0,1],[-10,13],[24,0]][j],true);line(-17,0,-45,4)})});break
 case 17:
  each(62,(i,u,y,z)=>{const x=u*W+sin(i+t*.58)*45,Y=y*H+sin(i*4+t*.45)*60,d=m*(1+2*z+r*2)
   color(i%3?ink:light,.52+.32*cos(i+t));disk(x,Y,d);g.globalAlpha*=.24;disk(x,Y,d*2.6);g.globalAlpha*=.5;disk(x,Y,d*5)});break
 case 18:
  each(42,(i,u,y,z)=>{color(i%6?ink:light,.1+.12*z,2)
   path(52,f=>[f*W,H*(.08+i*.011+sin(f*6+t*.53+i*.053)*(.13+q*.08)+.06*cos(f*13-t*.71))])});break
 case 19:
  each(12,(i,u,y,z)=>{const f=frac(i/12+t*.072);color(i%2?ink:light,.38*(1-f),1+3*b)
   oval(i%2?W:0,H*.53,f*W*.94,f*H*.58)});break
 case 20:
  each(9,(i,u,y,z)=>{const X=(i-.1)*W/8,L=H*(.19+.26*Math.abs(cos(i*.84))),ang=sin(t+i*.28)*.14
   at(X,0,ang,()=>{color(light,.44);line(0,0,0,L);for(let j=1;j<10;j++)disk(0,L*j/10,j%2?2:3);star(0,L,15+v*9);color(ink,.69);star(0,L,9+4*a)})});break
 case 21:
  each(5,(i,u,y,z)=>{for(let j=0;j<22;j++){const f=t*1.05+i*4-j*.025,X=cx+cos(f*.73)*W*.46,Y=H*(.5+.4*sin(f+i))
   color(i%2?ink:light,.75*(1-j/22));if(j)disk(X,Y,3-j*.1);else star(X,Y,12+a*8,4,f)}});break
 case 22:
  each(140,(i,u,y,z)=>{const f=frac(y+t*(.055+z*.05));color(i%3?ink:light,.3+.4*z);disk(cx+(u-.5)*W*(.06+2.1*Math.abs(.5-f)),f*H,1+z*2)})
  hills(3,.88,.16,22);break
 case 23:
  each(12,(i,u,y,z)=>{const f=frac(i/12+t*.045),x=(.48+.47*sin(f*7))*W,Y=H*(1-f)
   color(i%3?ink:light,.24);oval(x,Y,65*m,14*m,0,true);disk(x-24*m,Y-5*m,18*m);disk(x+8*m,Y-9*m,26*m)});break
 case 24:
  each(7,(i,u,y,z)=>{let d=m*(26+z*45);color(i%2?ink:light,.42);line(u*W,y*H,u*W,H)
   at(u*W,y*H,t*(.5+z)+i,()=>{for(let n=0;n<4;n++){g.rotate(tau/4);path(3,(s,j)=>[[0,0],[d,0],[d*.62,d*.3],[0,0]][j],true)}})});break
 case 25:
  each(14,(i,u,y,z)=>{const ang=t*.12+i*tau/14,x=cx+W*.435*cos(ang),Y=H*(.47+.385*sin(ang)),d=m*(12+7*z+r*6)
   at(x,Y,ang,()=>{color(light,.76);g.beginPath();g.arc(0,0,d,-Math.PI/2,Math.PI/2);g.bezierCurveTo(d*sin(ang)*1.3,d*.62,d*sin(ang)*1.3,-d*.62,0,-d);g.fill()})});break
 case 26:
  each(8,(i,u,y,z)=>{let f=frac(y+t*.03),x=W*u+25*cos(i+t*.6),Y=H*(1-f),d=(16+z*21+3*sin(t*2+i))*m
   color(i%3?ink:light,.33);g.beginPath();g.ellipse(x,Y,d,d*.8,0,Math.PI,tau);g.fill()
   for(let j=-2;j<=2;j++)path(16,s=>[x+d*j/3+sin(t*2+s*6+i)*7,Y+d*s*2.2])});break
 case 27:
  each(18,(i,u,y,z)=>{const f=t*.8+i,x=u*W+cos(f)*50,Y=y*H+sin(f*1.4)*43,d=m*(6+z*6)
   at(x,Y,cos(f)*.55,()=>{for(let s of [-1,1]){color(i%2?light:ink,.7);const wing=d*(.23+.76*Math.abs(cos(t*3+i)))
    oval(s*wing,-d*.4,wing,d,-s*.5,true);oval(s*wing*.74,d*.55,wing*.7,d*.62,s*.6,true)}})});break
 case 28:
  each(24,(i,u,y,z)=>{const f=frac(u+t*.033),d=(.23+.91*f)*R,ang=i*2.4+t*.06
   color(i%2?ink:light,.45*(1-f));at(cx,cy,ang,()=>{leaf(d*.53,0,m*(40+35*v),0);line(d*.53,0,d*.74,0)})})
  break
 case 29:
  each(39,(i,u,y,z)=>{let d=m*(5+z*25+b*6),x=W*u+20*sin(t+i),Y=H*(1-frac(y+t*(.03+.055*z)))
   color(i%3?ink:light,.56);oval(x,Y,d,d);g.beginPath();g.arc(x,Y,d*.8,3.65,4.45);g.stroke();g.globalAlpha*=.13;disk(x,Y,d)});break
 case 30:
  each(35,(i,u,y,z)=>{const x=i*W/34,Y=H*(.62+.22*y)+12*sin(i+t*.3),d=W/34
   color(ink,.23);g.fillRect(x,Y,d,H-Y);path(3,(f,j)=>[[x,Y],[x+d*.5,Y-18],[x+d,Y],[x,Y]][j],true)
   color(light,.44+.34*cos(t+i));for(let j=1;j<=4;j++)g.fillRect(x+d*.28,Y+12*j,d*.26,5)})
  break
 case 31:
  each(20,(i,u,y,z)=>{color(i%4?ink:light,.33);const d=(i+4)*S*.052
   path(90,f=>{const angle=f*tau,rad=d*(1+.06*cos(5*angle+t+i*.4)+.035*sin(9*angle-t+v))
    return[W*.18+rad*cos(angle),H*.62+rad*sin(angle)]})});break
 case 32:
  lake(.64)
  at(W*(.5+.37*sin(t*.18)),H*.655+sin(t*1.3)*8,.07*sin(t),()=>{
   color(light,.69);path(34,s=>[(s-.5)*100,Math.sin(s*Math.PI)*22],true);line(0,0,0,-34);star(0,-37,8+a*6)
   color(ink,.5);oval(0,23,55+8*v,6)})
  break
 case 33:
  each(14,(i,u,y,z)=>{color(i%4?ink:light,.12+z*.17,1+v*2)
   path(90,f=>[W*f,H*(.57+i*.019)+sin(f*8+t*.65+i*.17)*(28+q*50)+Math.pow(sin(f*6-t*.44),5)*34])});break
 case 34:
  each(3,(i,u,y,z)=>{for(let j=0;j<7;j++){
   color([ink,light,'#ffac8d'][i],.32,1.5)
   path(80,f=>[W*(.5+.46*cos(f*8+t+i*tau/3+j*.045)),H*f+22*sin(f*11+t)])
  }});break
 case 35:
  at(cx,cy,t*.11,()=>{for(let j=0;j<12;j++){g.rotate(tau/12)
   for(let i=0;i<6;i++){const d=S*(.19+i*.136+.04*sin(t+i))
    color(i%2?ink:light,.4);path(4,(f,n)=>[[d,0],[d*1.21,-.15*d],[d*1.45,0],[d*1.21,.15*d],[d,0]][n]);disk(d,0,2+a*4)
   }
  }});break
 case 36:
  for(let side of [-1,1])at(side<0?W:0,H*.68,0,()=>{
   for(let i=0;i<5;i++){
    const X=side*(.09+i*.051)*W,Y=-H*(.18+i*.072)+sin(t*.6+i)*12
    color(ink,.43,2);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(side*W*.06,Y*.77,X,Y);g.stroke()
    for(let j=0;j<6;j++){color(j%2?ink:light,.66);leaf(X+cos(j*tau/6)*10,Y+sin(j*tau/6)*10,8+3*r,j*tau/6)}
   }
  });break
 case 37:
  hills(5,.5,.12,43)
  each(24,(i,u,y,z)=>{const x=W*u,Y=H*(.55+.33*y),d=22+36*z
   color(i%4?ink:light,.15+.17*z);for(let j=0;j<3;j++)path(3,(f,n)=>[[x+sin(i+t)*4,Y-d+j*17],[x-d*.49,Y+j*17],[x+d*.49,Y+j*17],[x,Y-d+j*17]][n],true)})
  break
 case 38:
  each(28,(i,u,y,z)=>{const x=frac(u+t*.038)*W,Y=H*(1-frac(y+t*.041))+sin(t+i)*17
   at(x,Y,sin(t+i)*.7,()=>{color(light,.66);line(0,0,0,25);for(let j=-4;j<=4;j++){line(0,0,14*sin(j*.33),-14*cos(j*.33));disk(14*sin(j*.33),-14*cos(j*.33),1.4)}})});break
 case 39:
  each(18,(i,u,y,z)=>{const ang=t*(i%2?.42:-.33)+i*3,d=S*(.25+i*.042)
   color(i%3?ink:light,.49,1+z);g.beginPath();g.arc(cx,cy,d,ang,ang+1.25+v);g.stroke()
   star(cx+d*cos(ang),cy+d*sin(ang),5+6*a,4,ang)});break
 case 40:
  each(21,(i,u,y,z)=>{const x=(W+120)*frac(.5+Math.abs(i-10)*.031+t*.032)-60,Y=H*.12+H*.047*i+18*sin(t*.42+i*.5)
   color(i%3?ink:light,.64,1.75);const L=(9+7*z)*m
   g.beginPath();g.moveTo(x-L,Y-8*sin(t*2+i*.5));g.quadraticCurveTo(x-L*.4,Y-6,x,Y+2);g.quadraticCurveTo(x+L*.4,Y-6,x+L,Y-8*sin(t*2+i*.5));g.stroke()});break
 case 41:
  each(10,(i,u,y,z)=>{const X=W*u+sin(t*.9+i)*37,Y=H*frac(y+t*.041),d=m*(10+9*z)
   at(X,Y,sin(t+i)*.46,()=>{color(i%2?ink:light,.8);path(3,(s,j)=>[[0,-d],[-d*.8,0],[0,d*1.5],[0,-d]][j],true);color(i%2?light:ink,.72)
    path(3,(s,j)=>[[0,-d],[d*.8,0],[0,d*1.5],[0,-d]][j],true);path(32,f=>[sin(7*f-t*1.6)*f*22,d*1.5+75*f])})
  });break
 case 42:
  each(10,(i,u,y,z)=>{const x=W*u,Y=H*(.38+.56*y)+8*sin(t+i)
   color(ink,.5);oval(x,Y,45+12*b,10)
   for(let j=0;j<7;j++){let ang=j*.46-1.38; color(j%2?light:ink,.63);leaf(x+sin(ang)*15,Y-cos(ang)*14,15+q*6,ang-Math.PI/2)}});break
 case 43:
  at(cx,cy,-.42+sin(t*.19)*.12,()=>{each(13,(i,u,y,z)=>{const d=S*(.37+i*.052)
   color(i%3?ink:light,.38,1+z*1.4);oval(0,0,d,d*.39)
   disk(d*cos(i+t*.33),d*.39*sin(i+t*.33),2+z*6+a*3)})});break
 case 44:
  each(19,(i,u,y,z)=>{const x=i*W/18,f=frac(t*.55+i*.112),Y=H*(.65+.16*cos(t+i*.46))-Math.pow(1-f,3)*H*.23
   color(ink,.43,2);line(x,H,x,Y);color(light,.8);star(x,Y,7+z*4+5*a,5,t+i)});break
 case 45:
  for(let i=0;i<20;i++){
   color(i%2?ink:light,.34);path(52,f=>[f*W,(i+.5)*H/20+23*sin(f*10+i*.3+t)])
   path(52,f=>[(i+.5)*W/20+23*cos(f*10+i*.3-t),f*H])
  }break
 case 46:
  each(15,(i,u,y,z)=>{const f=frac(u+t*(.083+.008*(i%4))),x=vary(y,f),Y=H*(f*1.35-.12)
   color(i%3?light:ink,.91*sin(f*Math.PI));star(x,Y,5+6*a)
   for(let j=1;j<=18;j++){g.globalAlpha*=.91;disk(x+j*4,Y-j*5,1.8-j*.08)}
  });break
 case 47:
  each(8,(i,u,y,z)=>{const f=frac(u+t*.28),d=(1-(1-f)**3)*S*.26
   color(i%2?ink:light,.82*(1-f))
   for(let j=0;j<18;j++){const angle=j*tau/18,X=W*y+cos(angle)*d,Y=H*z+sin(angle)*d+f*f*50
    line(X,Y,X-8*cos(angle),Y-8*sin(angle));disk(X,Y,1.5+2*a)}});break
 case 48:
  each(19,(i,u,y,z)=>{const x=W*u+24*sin(t+i),Y=H*(1-frac(y+t*(.02+z*.033))),d=m*(7+z*11)
   color(ink,.65);oval(x,Y,d,d*1.18,0,true);color(light,.9);oval(x,Y,d*.5,d*1.16);line(x-d*.55,Y+d,x+d*.55,Y+d);line(x,Y+d,x,Y+d*1.8);disk(x,Y,d*.33+r*2)});break
 case 49:
  each(21,(i,u,y,z)=>{for(const side of [-1,1]){
   color(i%4?ink:light,.21+z*.16,1.4);path(56,f=>[cx+side*(W*(.52-i*.018)+sin(f*5+t*.28+i*.14)*(32+q*42)),f*H])
  }});break
 default:
  each(30,(i,u)=>{color(ink,.56);g.beginPath();g.arc(cx,cy,u*R,t*.24+i,t*.24+i+1.4);g.stroke()})
 }
 g.restore()
 function vary(y,f){return (y*W*1.5+W*.17)-f*H*.93}
}
