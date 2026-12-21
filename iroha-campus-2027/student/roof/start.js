(()=>{
 const qs=new URLSearchParams(location.search), embedded=parent!==window;
 const target=location.protocol==='file:'?'*':location.origin;
 function emit(type,detail={}){if(embedded)parent.postMessage({type:'iroha-roof-'+type,...detail},target)}
 const key='iroha:roof:solo:2027';
 let earned=qs.get('earned')==='1';
 if(!embedded)try{earned=localStorage.getItem(key)==='yes'}catch{}
 const app=initWinter(document.getElementById('winter-204'),{
  lang:qs.get('lang'),earned,show:qs.get('show')==='1',
  onClose:embedded?()=>emit('close'):null,
  onSave:state=>{
   if(state.earned&&!earned){
    earned=true;
    if(embedded)emit('stamped',{stamp:'A'});
    else try{localStorage.setItem(key,'yes')}catch{}
   }
  },
  onLang:lang=>emit('lang',{lang}),
  onWish:value=>emit('wish',{value,public:true}),
  getLights:()=>emit('lights')
 });
 window.addEventListener('message',e=>{
  if(!embedded||e.source!==parent||e.origin!==location.origin)return;
  if(e.data?.type==='iroha-roof-lights-result')app.lights(e.data);
  if(e.data?.type==='iroha-roof-wish-result')app.sent(e.data.ok===true)
 });
 if(embedded){
  if(qs.get('show')!=='1')emit('lights');
  document.addEventListener('keydown',e=>{if(e.key==='Escape')emit('close')});
 }
})();
