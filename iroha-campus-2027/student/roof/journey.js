(() => {
 'use strict';
 const bindings=new WeakMap();
 function reset(root){
  bindings.get(root)?.reset();
 }
 function bind(root){
  const button=root?.querySelector('.journeyTurn');
  if(!button)return ()=>{};
  const existing=bindings.get(root);
  if(existing)return existing.dispose;
  let timer=0;
  let waves=false;
  function clearGreeting(){
   clearTimeout(timer);
   delete button.dataset.greet;
  }
  function resetPose(){
   clearGreeting();
   waves=false;
  }
  function greet(){
   clearGreeting();
   waves=!waves;
   button.dataset.greet=waves?'wave':'love';
   timer=setTimeout(clearGreeting,1500);
  }
  function dispose(){
   resetPose();
   button.removeEventListener('click',greet);
   bindings.delete(root);
  }
  button.addEventListener('click',greet);
  bindings.set(root,{reset:resetPose,dispose});
  return dispose;
 }
 window.IrohaJourney={bind,reset};
})();
