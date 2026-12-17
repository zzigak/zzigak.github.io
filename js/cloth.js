/* Portrait cloth: local NeDO/WebGPU physics with an independent XPBD fallback.
   Original WebGL renderer; photo fabrics use the user's local images. */
(() => {
  'use strict';
  function mountCloth({canvas, stage, help, status, reset, fabric, portrait}) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) {
    canvas.hidden = true;
    if(reset)reset.hidden = true;
    help.textContent = 'This cloth experiment needs a browser with WebGL 2 enabled.';
    return;
  }

  const vertex = `#version 300 es
    in vec3 aPosition; in vec3 aNormal; in vec2 aUV;
    uniform vec2 uViewport; uniform vec2 uView; uniform vec2 uYaw;
    uniform float uScale; uniform float uOffset; uniform vec2 uPan; uniform bool uShadow;
    out vec2 vUV; out vec3 vNormal; out float vHeight;
    void main() {
      vec3 p = aPosition; vHeight = p.y;
      if (uShadow) { p.x += p.y * .22; p.z += p.y * .25; p.y = 0.; }
      float x = p.x * uYaw.x - p.z * uYaw.y;
      float z = p.x * uYaw.y + p.z * uYaw.x;
      gl_Position = vec4(x * uScale * 2. / uViewport.x + uPan.x,
        (p.y * uView.x - z * uView.y - uOffset) * uScale * 2. / uViewport.y + uPan.y,
        -(p.y * uView.y + z * uView.x) / 12., 1.);
      vUV = aUV; vNormal = aNormal;
    }`;
  const fragment = `#version 300 es
    precision highp float;
    in vec2 vUV; in vec3 vNormal; in float vHeight;
    uniform bool uShadow; uniform bool uPhotoEnabled; uniform sampler2D uPhoto; uniform vec2 uPhotoCrop;
    uniform bool uFollowGaze; uniform vec2 uGaze;
    out vec4 color;
    float line(float p, float n, float w) {
      float f = abs(fract(p * n) - .5);
      float aa = fwidth(p * n);
      return 1. - smoothstep(w - aa, w + aa, f);
    }
    vec3 eye(vec3 base,vec2 uv,vec2 center,vec2 radius) {
      vec2 local=(uv-center)/radius;
      float white=1.-smoothstep(.92,1.,length(local));
      vec2 delta=(uGaze-center)/radius;
      vec2 direction=length(delta)>.001?normalize(delta):vec2(0.,1.);
      float pupil=1.-smoothstep(.36,.43,length(local-direction*.44));
      return mix(base,mix(vec3(.985),vec3(.025),pupil),white);
    }
    void main() {
      if(uShadow) { color = vec4(.20,.18,.16,.12 * exp(-vHeight * 1.6)); return; }
      vec3 cream = vec3(.88,.86,.76), blue = vec3(.28,.34,.49);
      float warp = line(vUV.x, 12., .16), weft = line(vUV.y, 9., .16);
      vec3 base = mix(cream, blue, .72 * max(warp, weft));
      base = mix(base, blue * .80, warp * weft * .48);
      float edge = min(min(vUV.x, 1.-vUV.x), min(vUV.y, 1.-vUV.y));
      base = mix(base, blue, 1. - smoothstep(.022,.027,edge));
      float stripe = (1.-smoothstep(.005,.008,abs(vUV.x-.105))) +
        (1.-smoothstep(.005,.008,abs(vUV.x-.895)));
      base = mix(base, vec3(.62,.30,.19), clamp(stripe,0.,1.));
      float hem = (1.-smoothstep(.001,.003,abs(edge-.014))) *
        step(.42,fract((vUV.x + vUV.y)*190.));
      base = mix(base, cream, hem * .7);
      if (uPhotoEnabled) {
        vec2 photoUV = (vec2(vUV.x,1.-vUV.y)-.5)*uPhotoCrop+.5;
        vec4 photo = texture(uPhoto, photoUV);
        vec3 cotton = vec3(.94,.935,.915);
        base = mix(cotton,photo.rgb,photo.a);
        if(uFollowGaze) {
          vec2 topUV=vec2(photoUV.x,1.-photoUV.y);
          base=eye(base,topUV,vec2(.407,.433),vec2(.034,.039));
          base=eye(base,topUV,vec2(.636,.426),vec2(.019,.034));
        }
        if(!gl_FrontFacing)base=mix(base,cotton,.12);
        float seam = 1. - smoothstep(.002,.004,abs(edge-.009));
        base *= 1. - seam * .12;
      }
      float weave = (line(vUV.x, 260., .13) + line(vUV.y, 190., .13)) * .035;
      vec3 n = normalize(vNormal); if(!gl_FrontFacing) n = -n;
      float light = .76 + .24 * abs(dot(n,normalize(vec3(-.25,.95,.18))));
      color = vec4((base + weave) * light, 1.);
    }`;
  function shader(type, source) {
    const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  const program = gl.createProgram();
  try {
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  } catch (error) {
    console.error('Cloth renderer:', error);
    canvas.hidden = true; help.textContent = 'The cloth renderer could not start in this browser.';
    if(reset)reset.hidden = true;
    return;
  }
  gl.useProgram(program);
  // The square is the initial layout anchor. Rendering uses a separate viewport
  // layer so the cloth can fold and move across the rest of the page.
  if(portrait){document.body.append(canvas);if(reset)document.body.append(reset);}
  const model=new ClothModel({columns:25,rows:21,width:3.6,height:2.5,bendingCompliance:portrait?6e-4:3e-4});
  const NX=model.columns,NZ=model.rows,COUNT=model.count;
  let WIDTH=model.width,DEPTH=model.height;
  const pos=model.positions,invMass=model.invMass;
  const normals=new Float32Array(COUNT*3),uv=new Float32Array(COUNT*2);
  for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){
    const i=z*NX+x;uv[i*2]=x/(NX-1);uv[i*2+1]=z/(NZ-1);
  }
  const indices=model.triangles;
  function attribute(name, data, size, dynamic) {
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, dynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return b;
  }
  const positionBuffer = attribute('aPosition', pos, 3, true);
  const normalBuffer = attribute('aNormal', normals, 3, true);
  attribute('aUV', uv, 2, false);
  const elementBuffer = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elementBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  const viewportUniform = gl.getUniformLocation(program, 'uViewport');
  const scaleUniform = gl.getUniformLocation(program, 'uScale');
  const offsetUniform = gl.getUniformLocation(program, 'uOffset');
  const shadowUniform = gl.getUniformLocation(program, 'uShadow');
  const viewUniform = gl.getUniformLocation(program, 'uView');
  const yawUniform = gl.getUniformLocation(program, 'uYaw');
  const photoUniform = gl.getUniformLocation(program, 'uPhotoEnabled');
  const cropUniform = gl.getUniformLocation(program,'uPhotoCrop');
  const panUniform = gl.getUniformLocation(program,'uPan');
  const gazeUniform = gl.getUniformLocation(program,'uGaze');
  const followUniform = gl.getUniformLocation(program,'uFollowGaze');
  gl.uniform2f(cropUniform,1,1);
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([240,239,233,255]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniform1i(gl.getUniformLocation(program,'uPhoto'),0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  let width = 1, height = 1, scale = 1, request = 0, active = false;
  let visible = false, pose = 'flat', drag = null, quietFrames = 0, steps = 0;
  const view = 'top';
  let surface = '', photoSource = '', imageRequest = 0, hasPhoto = false;
  let camera = {sy:0,sz:1,c:1,s:0,offset:0,cx:0,cy:0};
  let hitBounds=null;
  let gpu=null,gpuStarting=false,gpuFailed=false;
  canvas.dataset.backend='cpu-xpbd';
  function fallback(error) {
    gpu?.dispose();gpu=null;gpuFailed=true;
    model.previous.set(pos);model.velocities.fill(0);model.grab=null;
    model.contacts.contacts.length=0;model.needsSelfContact=true;
    canvas.dataset.backend='cpu-xpbd';
    console.warn('NeDO unavailable; using local CPU cloth.',error);
    wake();
  }
  async function startGPU() {
    if(!portrait||gpu||gpuStarting||gpuFailed||!navigator.gpu||
       new URLSearchParams(location.search).get('cloth-backend')==='cpu')return;
    gpuStarting=true;
    try {
      const {createPortraitPhysics}=await import('./cloth-nedo.js');
      const candidate=await createPortraitPhysics({positions:pos,triangles:indices,
        columns:NX,rows:NZ,width:WIDTH,height:DEPTH,floor:model.floor,onFailure:fallback});
      if(gpuFailed){candidate.dispose();return;}
      // CPU interaction may have continued while the shaders compiled.
      candidate.reset(pos);model.releaseGrab();gpu=candidate;
      canvas.dataset.backend='nedo-webgpu';wake();
    }catch(error){fallback(error);}
    finally{gpuStarting=false;}
  }

  function resize() {
    const rect = canvas.getBoundingClientRect(); width = rect.width; height = rect.height;
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const pixelsWide=Math.round(width*dpr),pixelsHigh=Math.round(height*dpr);
    if(canvas.width!==pixelsWide)canvas.width=pixelsWide;
    if(canvas.height!==pixelsHigh)canvas.height=pixelsHigh;
    gl.viewport(0, 0, canvas.width, canvas.height);
    const anchor=portrait?stage.getBoundingClientRect():rect;
    camera={sy:0,sz:1,c:1,s:0,offset:0,cx:portrait?anchor.left-rect.left+anchor.width/2:width*.68,cy:portrait?anchor.top-rect.top+anchor.height/2:height*.42};
    scale = portrait ? Math.min(anchor.width / (WIDTH + .06), anchor.height / (DEPTH + .06)) : Math.min(280/WIDTH,width*.64/WIDTH,height*.72/DEPTH);
    if(portrait&&reset) {
      const padding=anchor.width<120?2:7;
      reset.style.left=(anchor.right-reset.offsetWidth-padding)+'px';
      reset.style.top=(anchor.bottom-reset.offsetHeight-padding)+'px';
    }
    gl.uniform2f(viewportUniform, width, height); gl.uniform1f(scaleUniform, scale);
    gl.uniform2f(viewUniform,camera.sy,camera.sz);gl.uniform2f(yawUniform,camera.c,camera.s);
    gl.uniform2f(panUniform,2*camera.cx/width-1,1-2*camera.cy/height);
    render();
    if(portrait)updateVisibility(isOnscreen());
  }
  function isOnscreen() {
    return !!hitBounds&&hitBounds.right>=0&&hitBounds.left<=width&&hitBounds.bottom>=0&&hitBounds.top<=height;
  }
  function updateVisibility(on) {
    const changed=visible!==on;visible=on;
    if(!on&&request){cancelAnimationFrame(request);request=0;}
    else if(changed&&on&&active)wake();
  }
  function render() {
    gl.uniform1f(offsetUniform, camera.offset);
    gl.uniform1i(photoUniform, hasPhoto);
    gl.uniform1i(followUniform,!portrait&&surface==='meme');
    if(portrait) {
      hitBounds={left:Infinity,right:-Infinity,top:Infinity,bottom:-Infinity};
      for(let i=0;i<COUNT;i++) {
        const p=project(i);
        hitBounds.left=Math.min(hitBounds.left,p[0]);hitBounds.right=Math.max(hitBounds.right,p[0]);
        hitBounds.top=Math.min(hitBounds.top,p[1]);hitBounds.bottom=Math.max(hitBounds.bottom,p[1]);
      }
    }
    if(!portrait) {
      const target=document.querySelector('#ai-slop').getBoundingClientRect(),rect=canvas.getBoundingClientRect();
      gl.uniform2f(gazeUniform,(target.x+target.width/2-rect.x-camera.cx)/(WIDTH*scale)+.5,(target.y+target.height/2-rect.y-camera.cy)/(DEPTH*scale)+.5);
    }
    normals.fill(0);
    for (let j = 0; j < indices.length; j += 3) {
      const a = indices[j]*3, b = indices[j+1]*3, c = indices[j+2]*3;
      const ax = pos[b]-pos[a], ay = pos[b+1]-pos[a+1], az = pos[b+2]-pos[a+2];
      const bx = pos[c]-pos[a], by = pos[c+1]-pos[a+1], bz = pos[c+2]-pos[a+2];
      const nx = ay*bz-az*by, ny = az*bx-ax*bz, nz = ax*by-ay*bx;
      for (const k of [a,b,c]) { normals[k]+=nx; normals[k+1]+=ny; normals[k+2]+=nz; }
    }
    for(let k=0;k<normals.length;k+=3)if(Math.hypot(normals[k],normals[k+1],normals[k+2])<1e-10)normals[k+1]=1;
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
    gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, normals);
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST); gl.uniform1i(shadowUniform, 1);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    gl.enable(gl.DEPTH_TEST); gl.uniform1i(shadowUniform, 0);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  }
  function setPose(next) {
    release();pose=next;model.setPose(next);gpu?.reset(pos);canvas.classList.remove('grabbing');
    status.textContent=next==='flat'?'Photo laid flat.':next==='fold'?'Photo folded.':'Photo hanging.';
    wake();render();
  }
  function simulate() {
    if(drag) {
      if(model.grab?.index!==drag.index)model.grabParticle(drag.index,drag.target);
      model.moveGrab(drag.target);
    }else if(model.grab)model.releaseGrab();
    return model.step().motion;
  }
  let lastTime=null,accumulator=0;
  function tick(time) {
    request=0;
    if(!visible||document.hidden||!active){lastTime=null;accumulator=0;return;}
    if(lastTime===null)lastTime=time;
    accumulator+=Math.min((time-lastTime)/1000,1/30);lastTime=time;
    let changed=false;
    if(gpu) {
      const backend=gpu;
      backend.syncGrab(drag);
      changed=backend.consume(pos);
      // Do not build a queue of stale pointer targets on a slower GPU. Drain
      // the previous compute/readback before submitting another bounded step.
      if(!backend.pending) {
        if(backend.sleeping&&!drag)active=false;
        else backend.advance(Math.min(accumulator,1/30));
        accumulator=0;
      }else accumulator=Math.min(accumulator,1/30);
    }
    while(!gpu&&accumulator>=1/60) {
      const motion=simulate();accumulator-=1/60;changed=true;
      quietFrames=motion<2e-9&&!drag?quietFrames+1:0;
      if(quietFrames>45){active=false;break;}
    }
    if(changed)render();
    if(portrait&&!isOnscreen())visible=false;
    if(active)request=requestAnimationFrame(tick);
  }
  function wake() {
    quietFrames=0;active=true;
    if(visible&&!document.hidden&&!request){lastTime=null;accumulator=0;request=requestAnimationFrame(tick);}
  }
  new ResizeObserver(resize).observe(canvas);
  if(portrait) {
    new ResizeObserver(resize).observe(stage);
    window.addEventListener('scroll',resize,{passive:true});
    window.addEventListener('resize',resize,{passive:true});
  }
  new IntersectionObserver(entries => {
    updateVisibility(portrait?isOnscreen():entries[0].isIntersecting);
    if(visible)render();
  }, {rootMargin:'80px'}).observe(portrait?stage:canvas);
  document.addEventListener('visibilitychange', () => {
    if(document.hidden && request) {cancelAnimationFrame(request);request=0;}
    else if(active) wake();
  });
  function project(i) {
    const k=i*3, x=pos[k]*camera.c-pos[k+2]*camera.s, z=pos[k]*camera.s+pos[k+2]*camera.c;
    return [camera.cx+x*scale,camera.cy-(pos[k+1]*camera.sy-z*camera.sz-camera.offset)*scale,pos[k+1]*camera.sz+z*camera.sy];
  }
  function pick(x,y) {
    if(portrait&&hitBounds&&(x<hitBounds.left-15||x>hitBounds.right+15||y<hitBounds.top-15||y>hitBounds.bottom+15))return -1;
    const screen=Array.from({length:COUNT},(_,i)=>project(i));
    let best=-1,nearestDepth=-Infinity;
    for(let t=0;t<indices.length;t+=3) {
      const ids=[indices[t],indices[t+1],indices[t+2]], [a,b,c]=ids.map(i=>screen[i]);
      const denominator=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);
      if(Math.abs(denominator)<1e-8)continue;
      const u=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/denominator;
      const v=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/denominator,w=1-u-v;
      if(Math.min(u,v,w)<-.001)continue;
      const depth=a[2]*u+b[2]*v+c[2]*w;
      if(depth<=nearestDepth)continue;
      const movable=ids.filter(i=>invMass[i]);if(!movable.length)continue;
      nearestDepth=depth;
      best=movable.sort((i,j)=>Math.hypot(screen[i][0]-x,screen[i][1]-y)-Math.hypot(screen[j][0]-x,screen[j][1]-y))[0];
    }
    if(best>=0)return best;
    let distance=15;
    for(let i=0;i<COUNT;i++) {
      if(!invMass[i])continue;
      const d=Math.hypot(screen[i][0]-x,screen[i][1]-y);
      if(d<distance){distance=d;best=i;}
    }
    return best;
  }
  function startDrag(event) {
    if(event.button!==0 || drag) return;
    if(portrait&&event.target instanceof Element&&event.target.closest('.appearance,.cloth-reset,#ai-slop'))return;
    const rect=canvas.getBoundingClientRect(), x=event.clientX-rect.left, y=event.clientY-rect.top;
    const best=pick(x,y);
    if(best<0)return;
    event.preventDefault();if(portrait)event.stopPropagation();
    canvas.dataset.pointerFocus='true';canvas.focus({preventScroll:true}); canvas.setPointerCapture(event.pointerId);
    const k=best*3;
    const origin=Array.from(pos.slice(k,k+3));
    const projected=project(best);
    drag={index:best,id:event.pointerId,start:[event.clientX,event.clientY],origin,anchor:origin.slice(),target:origin.slice(),offset:[projected[0]-x,projected[1]-y]};
    drag.target[1]+=(view==='top'?.5:.12); canvas.classList.add('grabbing'); wake();
    if(portrait)document.documentElement.classList.add('portrait-cloth-dragging');
  }
  (portrait?document:canvas).addEventListener('pointerdown',startDrag,portrait?{capture:true}:undefined);
  canvas.addEventListener('pointermove', event => {
    if(!drag || drag.id!==event.pointerId)return;
    const dx=(event.clientX-drag.start[0])/scale, dy=-(event.clientY-drag.start[1])/scale;
    const x=portrait?(event.clientX+drag.offset[0]-camera.cx)/scale:drag.origin[0]+dx*camera.c+dy*camera.sz*camera.s;
    const z=portrait?(event.clientY+drag.offset[1]-camera.cy)/scale:drag.origin[2]-dx*camera.s-dy*camera.sz*camera.c;
    drag.target=[Math.max(-camera.cx/scale+.02,Math.min((width-camera.cx)/scale-.02,x)),
      Math.max(.08,Math.min(2.4,drag.origin[1]+dy*camera.sy+(view==='top'?.5:.12))),
      Math.max(-camera.cy/scale+.02,Math.min((height-camera.cy)/scale-.02,z))];
    wake();
  });
  function release() {
    if(!drag)return;
    model.releaseGrab();gpu?.syncGrab(null);
    const pointer=drag.id; drag=null; canvas.classList.remove('grabbing');
    if(portrait)document.documentElement.classList.remove('portrait-cloth-dragging');
    if(pointer!==undefined && canvas.hasPointerCapture(pointer))canvas.releasePointerCapture(pointer);
    wake();
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture','blur'])canvas.addEventListener(event,release);
  if(portrait) {
    document.addEventListener('pointermove',event=>{
      if(drag)return;
      const blocked=event.target instanceof Element&&event.target.closest('.appearance,.cloth-reset,#ai-slop');
      const rect=canvas.getBoundingClientRect();
      document.documentElement.classList.toggle('over-portrait-cloth',!blocked&&pick(event.clientX-rect.left,event.clientY-rect.top)>=0);
    },{passive:true});
    document.addEventListener('dblclick',event=>{
      if(event.target instanceof Element&&event.target.closest('.appearance,.cloth-reset,#ai-slop'))return;
      const rect=canvas.getBoundingClientRect();
      if(pick(event.clientX-rect.left,event.clientY-rect.top)<0)return;
      event.preventDefault();event.stopPropagation();setPose('flat');
    },{capture:true});
    document.addEventListener('touchstart',event=>{
      if(event.target instanceof Element&&event.target.closest('.appearance,.cloth-reset,#ai-slop'))return;
      const touch=event.touches[0];if(!touch)return;
      const rect=canvas.getBoundingClientRect();
      if(pick(touch.clientX-rect.left,touch.clientY-rect.top)>=0)event.preventDefault();
    },{capture:true,passive:false});
    document.addEventListener('touchmove',event=>{if(drag)event.preventDefault();},{capture:true,passive:false});
    canvas.addEventListener('focus',()=>{
      document.documentElement.classList.add('portrait-cloth-focused');
      stage.classList.toggle('cloth-keyboard-focus',canvas.dataset.pointerFocus!=='true');
    });
    canvas.addEventListener('blur',()=>{
      document.documentElement.classList.remove('portrait-cloth-focused');
      stage.classList.remove('cloth-keyboard-focus');
    });
  }
  canvas.addEventListener('keydown',event=>{
    if(event.key==='Escape'){release();return;}
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(event.key))return;
    event.preventDefault();
    if(event.key===' '){release();return;}
    if(!drag){const i=COUNT-1,k=i*3,origin=Array.from(pos.slice(k,k+3));drag={index:i,origin,anchor:origin.slice(),target:origin.slice()};drag.target[1]+=.5;}
    if(event.key==='ArrowUp'){if(view==='top')drag.target[2]=Math.max(-camera.cy/scale+.02,drag.target[2]-.15);else drag.target[1]=Math.min(2.4,drag.target[1]+.15);}
    if(event.key==='ArrowDown'){if(view==='top')drag.target[2]=Math.min((height-camera.cy)/scale-.02,drag.target[2]+.15);else drag.target[1]=Math.max(.08,drag.target[1]-.15);}
    if(event.key==='ArrowLeft')drag.target[0]=Math.max(-camera.cx/scale+.02,drag.target[0]-.15);
    if(event.key==='ArrowRight')drag.target[0]=Math.min((width-camera.cx)/scale-.02,drag.target[0]+.15);
    wake();
  });
  if(reset)reset.addEventListener('click',()=>setPose('flat'));
  canvas.addEventListener('dblclick',()=>setPose('flat'));
  document.querySelectorAll('[data-pose]').forEach(button=>button.addEventListener('click',()=>setPose(button.dataset.pose)));
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();active=false;if(request)cancelAnimationFrame(request);request=0;
    help.textContent='The graphics context paused. Reload the page to restart the cloth.';
    stage.classList.remove('cloth-ready');
    canvas.hidden=true;if(reset)reset.hidden=true;
  });
  function setFabric(next) {
    const sources={meme:'image/peef-unimpressed.png',peef:'image/peef-cloth.png',portrait:document.querySelector('#portrait').getAttribute('src')};
    const src=sources[next]||'';
    if(next===surface&&src===photoSource)return;
    surface=next;photoSource=src;
    const version=++imageRequest;
    canvas.dataset.fabricReady='loading';
    function dimensions(aspect) {
      if(next==='portrait'){WIDTH=3;DEPTH=3;gl.uniform2f(cropUniform,Math.min(1,1/aspect),Math.min(1,aspect));}
      else {WIDTH=3.6;DEPTH=WIDTH/aspect;gl.uniform2f(cropUniform,1,1);}
      model.resize(WIDTH,DEPTH);
      setPose('flat');resize();
    }
    if(!src){hasPhoto=false;dimensions(3.6/2.5);canvas.dataset.fabricReady='weave';return;}
    const img=new Image();
    img.onload=()=>{
      if(version!==imageRequest)return;
      gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.generateMipmap(gl.TEXTURE_2D);hasPhoto=true;
      dimensions(img.naturalWidth/img.naturalHeight);
      canvas.dataset.fabricReady=next;
      canvas.dataset.photoSource=src;
      canvas.hidden=false;
      stage.classList.add('cloth-ready');
      canvas.setAttribute('aria-label',`Interactive ${next==='portrait'?'portrait':next==='meme'?'unimpressed Peef':'Peef'} cloth. Drag to lift and fold it. Arrow keys move a corner; Escape releases it.`);
      render();startGPU();
    };
    img.onerror=()=>{if(version!==imageRequest)return;hasPhoto=false;canvas.dataset.fabricReady='error';stage.classList.remove('cloth-ready');canvas.hidden=true;status.textContent='The cloth photo could not load.';};
    img.src=src;
  }
  document.addEventListener('ziga-appearance',event=>{
    setFabric(portrait?'portrait':event.detail.peef);
  });
  if(new URLSearchParams(location.search).has('cloth-debug')) {
    window[portrait?'clothDebug':'peefDebug']={
      snapshot:()=>({backend:canvas.dataset.backend,positions:Array.from(pos),screen:Array.from({length:COUNT},(_,i)=>project(i)),triangles:Array.from(indices),columns:NX,pose,contacts:model.contacts.contacts.length,metrics:gpu?model.measure():model.lastMetrics,gpu:gpu?.stats()}),
      step:(n=1)=>{if(gpu)throw new Error('Use stepAsync for GPU cloth');for(let i=0;i<n;i++)simulate();render();},
      stepAsync:async(n=1)=>{
        if(request)cancelAnimationFrame(request);request=0;
        try {for(let i=0;i<n;i++){
          if(!gpu){simulate();continue;}
          const backend=gpu;
          while(backend.pending&&gpu===backend)await new Promise(resolve=>setTimeout(resolve,1));
          if(gpu!==backend)continue;
          backend.consume(pos);backend.syncGrab(drag);backend.advance(1/60);
          while(backend.pending&&gpu===backend)await new Promise(resolve=>setTimeout(resolve,1));
          if(gpu===backend)backend.consume(pos);
        }}finally{render();wake();}
      },
      diagnostics:()=>gpu?.diagnostics(),loseDevice:()=>gpu?.loseDevice(),pose:setPose};
  }
  if(!portrait)document.addEventListener('peef-gaze',render);
  setPose('flat'); resize();
  setFabric(fabric);
  }
  mountCloth({canvas:document.querySelector('#cloth'),stage:document.querySelector('#portrait-stage'),help:document.querySelector('#cloth-help'),status:document.querySelector('#cloth-status'),reset:document.querySelector('#cloth-reset'),fabric:'portrait',portrait:true});
  let peefMounted=false;
  document.addEventListener('peef-reveal',()=>{
    if(peefMounted||document.documentElement.dataset.peefEnabled!=='true')return;
    peefMounted=true;
    mountCloth({canvas:document.querySelector('#peef-cloth'),stage:document.querySelector('#peef-playground'),help:document.querySelector('#peef-help'),status:document.querySelector('#peef-status'),reset:null,fabric:document.documentElement.dataset.peef||'meme',portrait:false});
  });
})();
