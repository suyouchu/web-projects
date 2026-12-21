// The same analytic trajectories are used for the live show, late arrivals and stills.
function winterFestival(ctx){
 const tau=2*Math.PI,clamp=x=>Math.max(0,Math.min(1,x)),colors=['#ffb23f','#ff487b','#6dd9ff','#ba83ff','#ff8149','#ffdf89'];
 const tile=(color)=>{
  const c=document.createElement('canvas');c.width=c.height=64;
  const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'#fffdee');r.addColorStop(.1,'#fff2ce');r.addColorStop(.19,color+'df');
  r.addColorStop(.4,color+'45');r.addColorStop(1,color+'00');g.fillStyle=r;g.fillRect(0,0,64,64);return c
 };
 const sprites=colors.map(tile);
 let width=0,height=0,u=1,ratio=1,letters=[],gap=0;
 function seed(x){return (Math.sin(912.42*x+1)*42573.457%1+1)%1}
 function glow(x,y,r,i,a=1){
  if(a<=0||r<=0)return;
  ctx.globalAlpha=clamp(a);ctx.drawImage(sprites[i],x-r,y-r,r*2,r*2)
 }
 function star(x,y,r,i,a){
  glow(x,y,r,i,a);
  ctx.fillStyle='#fffbea';ctx.beginPath();
  for(let j=0;j<8;j++){
   const angle=tau*j/8,d=j%2?r*.07:r*.88;
   ctx.lineTo(x+Math.cos(angle)*d*.72,y+Math.sin(angle)*d)
  }ctx.fill()
 }
 function layout(w,h){
  if(w===width&&h===height)return;
  width=w;height=h;u=Math.min(w,h);ratio=w/h;
  // A hidden stencil is only sampled for positions, never drawn to the stage.
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
  c.width=w;c.height=h;
  const rows=ratio<1.15?['HAPPY','IROHA','DAY']:['HAPPY IROHA DAY'];
  const size=rows.length>1?Math.min(w*.188,h*.124):Math.min(w*.089,h*.145);
  g.font='900 '+size+'px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
  const space=size*.04;
  rows.forEach((row,l)=>{
   const lengths=[...row].map(s=>g.measureText(s).width+space);
   let x=(w-lengths.reduce((a,b)=>a+b,0))/2;
   const y=h*(rows.length===1?.342:.32)+(l-(rows.length-1)/2)*size*1.022;
   [...row].forEach((s,j)=>{g.fillText(s,x+lengths[j]/2,y);x+=lengths[j]})
  });
  const mask=g.getImageData(0,0,w,h).data;letters=[];gap=Math.max(1.72,Math.min(4.7,size*.054));
  let k=0;
  for(let a=0;a<h*.71;a+=gap*.92)for(let b=0;b<w;b+=gap){
   const x=b+.75*gap*seed(++k),y=a+.72*gap*seed(k+7);
   if(mask[4*(Math.floor(y)*w+Math.floor(x))+3]>85)
    letters.push([x,y,seed(k+2),seed(k+3),seed(k+4)])
  }
 }
 function chrysanthemum(x,y,r,t,color,shape,idx){
  if(t<-.87||t>2.75)return;
  const h=height,w=width;
  if(t<0){
   const p=1+t/.87;
   for(let k=0;k<34;k++){
    const m=p-k*.009;if(m<=0)break;
    glow(x+(1-m)*Math.sin(idx*9)*u*.13+Math.sin(k+idx)*k*.055,y+(h*.697-y)*(1-m)**1.45,Math.max(1,u/165)*(k===0?3:1),5,(1-k/34)**2)
   }return
  }
  const life=clamp(1.45-.63*t),span=r*(1-Math.exp(-2.7*t)),drop=u*.025*t*t;
  glow(x,y,r*.87,color,.19*life);glow(x,y,r*.57,5,Math.exp(-9*t));
  const n=ratio<1?78:122;
  for(let j=0;j<n;j++){
   const q=seed(idx*131+j),a=(j+.31*q)*tau/n,heart=shape===1;
   const len=heart?.94+q*.06:j%4===0?.46+q*.23:.78+q*.29;
   let dx=heart?Math.sin(a)**3:Math.cos(a),dy=heart?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16:Math.sin(a);
   const type=j%4===0?5:color;
   const fall=drop*(shape===2?1.6:.58)*(.7+q*.45);
   const px=x+dx*span*len,py=y+dy*span*len+fall;
   const alpha=life*(.64+q*.4)*clamp((2.05+q*.65-t)*1.36);
   const tail=shape===2?.72:.46,weight=clamp(1-t*.34);
   const tailTime=Math.max(0,t-tail),s=r*(1-Math.exp(-2.7*tailTime))*len;
   ctx.strokeStyle=colors[type];ctx.globalAlpha=.76*alpha;ctx.lineWidth=Math.max(.46,u*.00155)*weight;
   ctx.beginPath();ctx.moveTo(x+dx*s,y+dy*s+fall*(tailTime/t||0)**2);
   ctx.quadraticCurveTo(px,py-fall*Math.min(1,tail*2/Math.max(.01,t)),px,py);ctx.stroke();
   if(j%3===0&&!heart){
    const inner=span*(.18+q*.21);
    ctx.strokeStyle=colors[type];ctx.globalAlpha=.53*alpha;ctx.lineWidth=Math.max(.65,u*.00145);
    ctx.beginPath();ctx.moveTo(x+dx*inner,y+dy*inner);
    ctx.quadraticCurveTo(x+dx*(inner+span*len)*.56,y+dy*(inner+span*len)*.55,px,py);ctx.stroke();
   }
   const flicker=.78+.22*Math.cos(j*23+t*11);
   glow(px,py,Math.max(2.4,u*(.005+q*.006)),type,alpha*flicker);
   if(j%7===0)star(px,py,Math.max(3,u*.0105),type,alpha*flicker);
   if(j%2)continue;
   for(let k=1;k<=6;k++){
    const a2=t-k*.093;if(a2<0)break;
    const d=r*(1-Math.exp(-2.7*a2))*len;
    ctx.globalAlpha=alpha*(1-k/7)*(.4+.6*seed(j*k));ctx.fillStyle=k%2?'#ffeaba':colors[type];
    ctx.fillRect(x+dx*d,y+dy*d+fall*(a2/t)**2,1.4,1.5)
   }
  }
 }
 function fan(t,fade){
  const bases=[.15,.85];
  for(const base of bases)for(let j=-3;j<=3;j++){
   const p=(t*.69+Math.abs(j)*.089)%1,range=u*(.22-.025*Math.abs(j));
   for(let k=0;k<26;k++){
    const a=p-k*.012;if(a<0)break;
    const x=base*width+range*j*.245*a,y=height*.684-range*(1.95*a-.97*a*a);
    glow(x,y,Math.max(1.55,u*(k===0?.011:.004)),j%2?0:5,(1-k/27)*(1-p*p)*fade)
   }
  }
 }
 function textSparks(time){
  for(const [x,y,q,p,r] of letters){
   const step=clamp((time-.25*q-.38*x/width)/1.05);
   if(!step)continue;
   const left=(1-step)**3,dy=(.64*height-y)*left,dx=(Math.round(x/width*5)*width/5-x)*left;
   const xx=x+dx+Math.cos(p*tau)*u*.26*left*step,yy=y+dy-u*.5*left*step;
   const light=.74+.25*Math.cos(time*(4+r*5)+q*tau);
   glow(xx,yy,gap*(1.05+.58*p),r<.25?4:5,light);
   if(p>.974)star(xx,yy,gap*(1.2+2*light),0,.87*light);
   if(r<.064&&step===1){
    const phase=(time*.53+p)%1;
    glow(xx+Math.sin(q*66)*phase*9,yy+phase*phase*u*.095,gap,0,.85*(1-phase))
   }
  }
 }
 function draw(w,h,t,ending){
  layout(w,h);
  ctx.save();ctx.clearRect(0,0,w,h);
  const sky=ctx.createLinearGradient(0,0,0,h*.71);
  sky.addColorStop(0,'#030927b8');sky.addColorStop(.54,'#130d4280');sky.addColorStop(1,'#23064000');
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h*.71);
  ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(let i=1;i<116;i++){
   const x=seed(i)*w,y=seed(i*2)*h*.63;
   glow(x,y,1+seed(i*3)*2.5,i%6,.56+Math.cos(t*2+i*11)*.3)
  }
  fan(t,.92);
  const final=t-ending;
  if(final<1.4){
   const beat=.61,latest=Math.floor((t+.87)/beat);
   for(let j=Math.max(0,latest-6);j<=latest;j++){
    const age=t-j*beat;if(j*beat>ending-1.6)continue;
    const k=j%8,both=k===0||k===3||k===6;
    const x=both?.16+seed(j)*.11:.23+.54*seed(j),y=.15+.23*seed(j+10);
    const radius=(both?.154:.218)*u*(1+seed(j)*.34);
    chrysanthemum(x*w,y*h,radius,age,(j*5)%6,k===2?1:k%2?2:0,j);
    if(both)chrysanthemum((1-x)*w,(.45-y*.7)*h,radius,age-.13,(j+2)%6,0,j+32)
   }
  }
  if(final>-.95){
   const slim=ratio<1.15;
   const sides=slim?[[.13,.119,.173],[.89,.112,.18],[.112,.491,.16],[.88,.512,.157],[.50,.077,.089],[.5,.565,.082]]:
   [[.122,.145,.19],[.882,.136,.19],[.257,.501,.173],[.75,.505,.179],[.5,.132,.126],[.5,.51,.119]];
   sides.forEach(([x,y,r],i)=>{
    const age=final-[.93,1.19,1.21,.91,.68,.59][i];
    const cycle=Math.floor((age+.87)/2.92);
    if(cycle<0)return;
    chrysanthemum(x*w,y*h,u*r,age-cycle*2.92,[1,0,0,2,4,1][i],i>=4?1:i===1?2:0,i+50+cycle)
   });
   if(!slim)for(const [j,x,y,col,rad] of [[1,.31,.094,2,.085],[2,.67,.13,3,.113],[3,.049,.471,3,.108],[4,.946,.5,0,.124]]){
    const age=final-.6-j*.09;
    if(age>-.85)chrysanthemum(w*x,h*y,u*rad,(age+.85)%2.51-.85,col,0,98+j)
   }
   textSparks(final)
  }
  ctx.restore()
 }
 return {draw,at(w,h,x,y){layout(w,h);ctx.save();ctx.globalCompositeOperation='lighter';chrysanthemum(w*x,h*y,u*.19,.72,1,0,4);ctx.restore()}}
}
