// Author defaults. Visitor choices are stored per browser.
const DEFAULT_APPEARANCE = { photo: 'hats', paper: 'white', peef: 'meme', publications: 'hybrid', publicationPreset: 'square-muted' };
(() => {
  if(!document.querySelector('#appearance'))return;
  const photos = { graduation: 'image/ziga_graduation_narrow.png', hats: 'image/ziga_hats.jpg' };
  const publicationStyles = {
    current: {description:'Square thumbnails, four text rows, blue links.'},
    hybrid: {description:'Current type and blue links, wider uncropped images, and venue + resources together.'},
    minchen: {description:'Framed teasers, bold sans titles, italic venue and small link buttons.',source:'https://www.cs.cmu.edu/~minchenl/'},
    sophie: {description:'Serif titles, unframed images, italic venue and bracketed links in the theme color. Text only on phones.',source:'https://www.sophielwang.com/research'},
    efros: {description:'Large unframed teasers, compact text and bold blue linked titles.',source:'https://people.eecs.berkeley.edu/~efros/'},
    owen: {description:'Small framed teasers, quiet metadata and a short summary under each paper.',source:'https://owenoertell.com/'}
  };
  const publicationOptions = {
    image: ['preset','square','wide','natural'],
    font: ['preset','current','serif'],
    links: ['preset','current','bracketed','sophie','quiet','buttons'],
    underline: ['preset','none','solid','dotted'],
    venue: ['preset','regular','italic'],
    color: ['preset','ink','mono'],
    imageSize: ['preset','current','medium','large'],
    frame: ['preset','none','thin','padded'],
    spacing: ['preset','compact','normal','airy'],
    metadata: ['preset','combined','separate'],
    author: ['preset','plain','bold','underline','both']
  };
  const defaultPublicationOptions=()=>Object.fromEntries(Object.keys(publicationOptions).map(key=>[key,'preset']));
  const savedPublicationStyles = {
    original: {base:'current',options:{}},
    'square-dark': {base:'hybrid',options:{image:'square',imageSize:'current',font:'current',links:'bracketed',underline:'preset',venue:'italic',color:'ink'}},
    'square-muted': {base:'hybrid',options:{image:'square',imageSize:'current',font:'current',links:'bracketed',underline:'preset',venue:'italic',color:'preset'}},
    'wide-dark': {base:'hybrid',options:{image:'wide',imageSize:'large',font:'current',links:'bracketed',underline:'preset',venue:'italic',color:'ink'}},
    'wide-muted': {base:'hybrid',options:{image:'wide',imageSize:'large',font:'current',links:'bracketed',underline:'preset',venue:'italic',color:'preset'}}
  };
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('ziga-appearance') || '{}') || {}; } catch {}
  if(saved.publicationOptions?.imageSize==='small')saved.publicationOptions.imageSize='current';
  const hasSavedPublications=Object.hasOwn(publicationStyles,saved.publications);
  const initialPublicationOptions={...defaultPublicationOptions(),...(hasSavedPublications?{}:savedPublicationStyles[DEFAULT_APPEARANCE.publicationPreset].options)};
  const state = {
    photo: Object.hasOwn(photos, saved.photo) ? saved.photo : DEFAULT_APPEARANCE.photo,
    paper: ['white', 'black'].includes(saved.paper) ? saved.paper : DEFAULT_APPEARANCE.paper,
    publicationOptions: Object.fromEntries(Object.entries(publicationOptions).map(([key,values])=>[key,values.includes(saved.publicationOptions?.[key])?saved.publicationOptions[key]:initialPublicationOptions[key]])),
    publications: hasSavedPublications ? saved.publications : DEFAULT_APPEARANCE.publications,
    peef: ['meme', 'peef'].includes(saved.peef) ? saved.peef : DEFAULT_APPEARANCE.peef
  };
  function apply() {
    const portrait = document.querySelector('#portrait');
    portrait.src = photos[state.photo];
    portrait.alt = state.photo === 'hats' ? 'Žiga Kovačič wearing a stack of hats' : 'Žiga Kovačič';
    document.documentElement.dataset.paper = state.paper;
    document.documentElement.dataset.publicationStyle = state.publications;
    document.querySelectorAll('[data-publication-choice]').forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.publicationChoice===state.publications));
    });
    for(const [key,value] of Object.entries(state.publicationOptions)) {
      document.documentElement.setAttribute('data-entry-'+key.replace(/[A-Z]/g,letter=>'-'+letter.toLowerCase()),value);
    }
    const savedStyle=Object.keys(savedPublicationStyles).find(key=>{
      const style=savedPublicationStyles[key],options={...defaultPublicationOptions(),...style.options};
      return state.publications===style.base&&Object.keys(options).every(option=>state.publicationOptions[option]===options[option]);
    });
    document.documentElement.dataset.savedPublicationStyle=savedStyle||'custom';
    document.querySelectorAll('[data-saved-publication]').forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.savedPublication===savedStyle));
    });
    const customImages=state.publicationOptions.image!=='preset'||state.publicationOptions.imageSize!=='preset';
    document.documentElement.dataset.entryCustomImages=String(customImages);
    document.documentElement.dataset.entryResolvedImage=state.publicationOptions.image==='preset'?(state.publications==='current'?'square':'natural'):state.publicationOptions.image;
    document.querySelectorAll('[data-entry-option]').forEach(button=>{
      button.setAttribute('aria-pressed',String(state.publicationOptions[button.dataset.entryOption]===button.dataset.entryValue));
    });
    const adjusted=Object.values(state.publicationOptions).some(value=>value!=='preset');
    document.querySelector('#publication-adjustments-state').textContent=adjusted?'Custom adjustments applied':'Using preset values';
    document.querySelector('#publication-adjustments-reset').disabled=!adjusted;
    const publicationStyle=publicationStyles[state.publications];
    document.querySelector('#publication-style-description').textContent=publicationStyle.description;
    const source=document.querySelector('#publication-style-source');
    source.hidden=!publicationStyle.source;
    if(publicationStyle.source)source.href=publicationStyle.source;
    else source.removeAttribute('href');
    document.documentElement.dataset.fabric = 'portrait';
    document.documentElement.dataset.peef = state.peef;
    document.querySelector('#peef-image').value = state.peef;
    document.querySelector('.peef-fallback').src = state.peef === 'meme' ? 'image/peef-unimpressed.png' : 'image/peef-cloth.png';
    document.querySelector('.peef-fallback').alt = state.peef === 'meme' ? 'Unimpressed Peef' : 'Peef with paws raised';
    document.querySelectorAll('[data-photo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.photo === state.photo));
    document.querySelectorAll('[data-paper-choice]').forEach(b => b.setAttribute('aria-pressed', b.dataset.paperChoice === state.paper));
    document.dispatchEvent(new CustomEvent('ziga-appearance', {detail: {...state}}));
  }
  document.querySelectorAll('[data-photo], [data-paper-choice]').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.photo) state.photo = button.dataset.photo;
    if (button.dataset.paperChoice) state.paper = button.dataset.paperChoice;
    apply();
    try { localStorage.setItem('ziga-appearance', JSON.stringify(state)); } catch {}
  }));
  function choosePublicationStyle(value) {
    if(!Object.hasOwn(publicationStyles,value))return;
    state.publications=value;apply();
    try { localStorage.setItem('ziga-appearance', JSON.stringify(state)); } catch {}
  }
  document.querySelectorAll('[data-publication-choice]').forEach(button=>button.addEventListener('click',()=>{
    choosePublicationStyle(button.dataset.publicationChoice);
  }));
  function saveAppearance() {
    apply();
    try { localStorage.setItem('ziga-appearance',JSON.stringify(state)); } catch {}
  }
  document.querySelectorAll('[data-saved-publication]').forEach(button=>button.addEventListener('click',()=>{
    const style=savedPublicationStyles[button.dataset.savedPublication];
    if(!style)return;
    state.publications=style.base;
    state.publicationOptions={...defaultPublicationOptions(),...style.options};
    saveAppearance();
  }));
  document.querySelectorAll('[data-entry-option]').forEach(button=>button.addEventListener('click',()=>{
    const key=button.dataset.entryOption,value=button.dataset.entryValue;
    if(!publicationOptions[key]?.includes(value))return;
    state.publicationOptions[key]=value;saveAppearance();
  }));
  document.querySelector('#publication-adjustments-reset').addEventListener('click',()=>{
    state.publicationOptions=defaultPublicationOptions();saveAppearance();
  });
  document.querySelector('#publication-try-mix').addEventListener('click',()=>{
    state.publications='hybrid';
    state.publicationOptions={...defaultPublicationOptions(),image:'square',imageSize:'current',font:'current',links:'bracketed',underline:'none',venue:'italic',color:'mono'};
    saveAppearance();
  });
  document.querySelector('#peef-image').addEventListener('change', event => {
    state.peef=event.target.value;
    apply();
    try { localStorage.setItem('ziga-appearance', JSON.stringify(state)); } catch {}
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') document.querySelector('#appearance').open = false;
  });
  apply();
})();
