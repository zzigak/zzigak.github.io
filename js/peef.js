(() => {
  document.addEventListener('keydown',event=>{
    if(event.key==='Tab')document.querySelectorAll('[data-pointer-focus]').forEach(el=>delete el.dataset.pointerFocus);
  });
  if(document.documentElement.dataset.peefEnabled!=='true')return;
  const tag=document.querySelector('#ai-slop'),stage=document.querySelector('#peef-playground');
  let drag=null;
  let sequence='';
  function reveal() {
    if(stage.hidden) {
      stage.hidden=false;
      document.querySelector('#peef-settings').hidden=false;
      document.dispatchEvent(new Event('peef-reveal'));
    }
    stage.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
  }
  function position(x,y) {
    tag.style.left=Math.max(8,Math.min(stage.clientWidth-tag.offsetWidth-8,x))+'px';
    tag.style.top=Math.max(8,Math.min(stage.clientHeight-tag.offsetHeight-8,y))+'px';
    document.dispatchEvent(new Event('peef-gaze'));
  }
  tag.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    event.preventDefault();tag.dataset.pointerFocus='true';tag.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:tag.offsetLeft,top:tag.offsetTop};
    tag.classList.add('dragging');
  });
  tag.addEventListener('pointermove',event=>{
    if(drag?.id!==event.pointerId)return;
    position(drag.left+event.clientX-drag.x,drag.top+event.clientY-drag.y);
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])tag.addEventListener(name,()=>{
    drag=null;tag.classList.remove('dragging');document.dispatchEvent(new Event('peef-gaze'));
  });
  tag.addEventListener('keydown',event=>{
    const move={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[event.key];
    if(!move)return;event.preventDefault();position(tag.offsetLeft+move[0],tag.offsetTop+move[1]);
  });
  document.addEventListener('keydown',event=>{
    if(event.defaultPrevented||event.isComposing||event.repeat||event.ctrlKey||event.metaKey||event.altKey) {sequence='';return;}
    const target=event.target;
    if(target instanceof Element&&(target.closest('input,textarea,select,[role="textbox"],[role="combobox"]')||target.isContentEditable)) {sequence='';return;}
    if(!/^[a-z]$/i.test(event.key)) {sequence='';return;}
    sequence=(sequence+event.key.toLowerCase()).slice(-4);
    if(sequence==='peef'){sequence='';reveal();}
  });
  new ResizeObserver(()=>{
    if(tag.style.left)position(tag.offsetLeft,tag.offsetTop);
    else document.dispatchEvent(new Event('peef-gaze'));
  }).observe(stage);
})();
