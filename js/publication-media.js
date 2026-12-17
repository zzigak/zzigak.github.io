/* Dedicated publication previews. Choose the authored framing for the requested
   image shape; typography and color changes leave video playback intact. */
(() => {
  'use strict';
  const root=document.documentElement;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const assets={
    '4dcodebench':{
      square:{type:'video',src:'video/4dcodebench.mp4',poster:'image/publications/4dcodebench-square.jpg?v=c42840e6c1',width:600,height:600,alt:'4DCodeBench: video and reconstructed geometry of moving pasta'},
      wide:{type:'img',src:'image/publications/4dcodebench-bunny.png?v=c14e9200f6',width:1200,height:600,bunny:true,alt:'4DCodeBench bunny shown as rendered geometry, wireframe, and code'}
    },
    mpmworlds:{
      square:{type:'video',src:'image/publications/mpmworlds-square.mp4?v=089093285f',poster:'image/publications/mpmworlds-square.jpg?v=59fa08804f',width:256,height:256,alt:'MPMWorlds simulation showing colored materials interacting with rotating colliders'},
      wide:{type:'video',src:'image/publications/mpmworlds-wide.mp4?v=d6ec7adc05',poster:'image/publications/mpmworlds-wide.jpg?v=8542f3bfee',width:512,height:288,alt:'Two MPMWorlds simulations showing fluid and deformable material dynamics'}
    },
    librarian:{
      square:{type:'img',src:'image/publications/librarian-square.png?v=9ed02d6599',width:600,height:600,alt:'Librarian: shared functions and classes reused by three source files'},
      wide:{type:'img',src:'image/publications/librarian-wide.png?v=88d94a56ac',width:960,height:540,alt:'Librarian: duplicated code refactored into a shared library and shorter source files'}
    }
  };
  const visible=new WeakMap();
  function playback(video) {
    const shouldPlay=!motion.matches&&!document.hidden&&visible.get(video)!==false;
    video.autoplay=shouldPlay;
    if(shouldPlay)video.play().catch(()=>{});else video.pause();
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){visible.set(entry.target,entry.isIntersecting);playback(entry.target);}
  },{rootMargin:'80px'});
  function update() {
    const variant=root.dataset.entryResolvedImage==='square'?'square':'wide';
    for(const anchor of document.querySelectorAll('[data-publication-media]')) {
      const key=anchor.dataset.publicationMedia,source=assets[key]?.[variant];
      if(!source)continue;
      let media=anchor.querySelector('.thumb');
      if(media?.dataset.figureKey===key+'-'+variant)continue;
      if(media?.tagName==='VIDEO'){observer.unobserve(media);media.pause();}
      if(!media||media.tagName.toLowerCase()!==source.type){
        const next=document.createElement(source.type);next.className='thumb';
        if(media)media.replaceWith(next);else anchor.append(next);media=next;
      }
      media.dataset.figureKey=key+'-'+variant;
      media.dataset.figureVariant=variant;
      media.classList.toggle('figure-bunny',!!source.bunny);
      media.width=source.width;media.height=source.height;
      if(source.type==='video') {
        media.muted=true;media.loop=true;media.playsInline=true;
        media.preload='metadata';media.poster=source.poster;
        media.setAttribute('aria-label',source.alt);
        if(media.getAttribute('src')!==source.src){media.src=source.src;media.load();}
        observer.observe(media);playback(media);
      }else {
        media.alt=source.alt;media.decoding='async';media.loading='lazy';media.src=source.src;
      }
    }
  }
  function refreshPlayback(){document.querySelectorAll('[data-publication-media] video').forEach(playback);}
  document.addEventListener('ziga-appearance',update);
  document.addEventListener('visibilitychange',refreshPlayback);
  motion.addEventListener('change',refreshPlayback);
  update();
})();
