/* Author controls are available only on a local preview, never the live site. */
if(['localhost','127.0.0.1','[::1]'].includes(location.hostname)) {
  try {
    const response=await fetch(new URL('../dev/appearance-panel.html?v=85ba6337e5fd',import.meta.url));
    if(!response.ok)throw new Error('Local appearance controls could not load');
    const template=document.createElement('template');
    template.innerHTML=await response.text();
    const panel=template.content.firstElementChild;
    panel.hidden=true;document.body.append(panel);
    try {
      await import('./appearance.js?v=e36db4f065a1');
      panel.hidden=false;
    }catch(error){panel.remove();throw error;}
  }catch(error){console.warn('Local preview controls:',error);}
}
