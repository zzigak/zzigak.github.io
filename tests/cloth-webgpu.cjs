/* Browser integration regression. Requires playwright-core and Chrome.
   CLOTH_PLAYWRIGHT_MODULE and CHROME_PATH can point to local installations. */
const assert=require('node:assert/strict');
const {chromium}=require(process.env.CLOTH_PLAYWRIGHT_MODULE||'playwright-core');
const base=process.env.CLOTH_URL||'http://127.0.0.1:8767/';
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],remote=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('request',request=>{if(new URL(request.url()).origin!==new URL(base).origin)remote.push(request.url());});
    await page.goto(base+'?cloth-debug');
    await page.waitForFunction(()=>document.querySelector('#cloth').dataset.backend==='nedo-webgpu');
    let peakStretch=1;
    for(let cycle=0;cycle<4;cycle++) {
      await page.evaluate(()=>clothDebug.pose('flat'));
      const point=await page.evaluate(()=>clothDebug.snapshot().screen[0]);
      await page.mouse.move(point[0]+3,point[1]+3);await page.mouse.down();
      assert.equal(await page.locator('#cloth').evaluate(c=>c.classList.contains('grabbing')),true);
      for(let j=0;j<8;j++) {
        await page.mouse.move(point[0]+30+j*35,point[1]+20+j*18);
        await page.waitForTimeout(25);
      }
      await page.evaluate(()=>clothDebug.stepAsync(12));
      const snapshot=await page.evaluate(()=>clothDebug.snapshot());
      assert.ok(snapshot.metrics.finite);assert.ok(snapshot.metrics.maxStretch<1.2,JSON.stringify({cycle,metrics:snapshot.metrics}));
      peakStretch=Math.max(peakStretch,snapshot.metrics.maxStretch);
      await page.mouse.up();await page.evaluate(()=>clothDebug.stepAsync(8));
    }
    const diagnostics=await page.evaluate(()=>clothDebug.diagnostics());
    assert.equal(diagnostics.nanDetected,false);assert.equal(diagnostics.vtOverflow,0);assert.equal(diagnostics.eeOverflow,0);
    // Translate the actual cloth out of the anchor, then inspect rendered pixels.
    await page.evaluate(()=>clothDebug.pose('flat'));
    const anchor=await page.locator('#portrait-stage').boundingBox();
    await page.mouse.move(anchor.x+anchor.width*.55,anchor.y+anchor.height*.55);await page.mouse.down();
    await page.mouse.move(anchor.x+anchor.width+270,anchor.y+anchor.height+120,{steps:12});
    const outside=await page.evaluate(async()=>{
      await clothDebug.stepAsync(70);
      const c=document.querySelector('#cloth'),gl=c.getContext('webgl2'),r=document.querySelector('#portrait-stage').getBoundingClientRect();
      const rgba=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
      let pixels=0;
      for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(rgba[(y*c.width+x)*4+3]>200){const sy=c.height-y-1;if(x<r.left||x>r.right||sy<r.top||sy>r.bottom)pixels++;}
      return pixels;
    });
    assert.ok(outside>2000,'cloth is rendered beyond the original square');
    await page.mouse.up();
    const displaced=await page.evaluate(()=>clothDebug.snapshot().screen.find(p=>p[0]>document.querySelector('#portrait-stage').getBoundingClientRect().right+25&&p[0]<1350&&p[1]>20&&p[1]<950));
    assert.ok(displaced);await page.mouse.move(displaced[0],displaced[1]);await page.mouse.down();
    assert.equal(await page.locator('#cloth').evaluate(c=>c.classList.contains('grabbing')),true,'re-grab outside anchor');await page.mouse.up();
    await page.evaluate(()=>{const b=document.createElement('button');b.id='hit-test';b.style.cssText='position:fixed;right:10px;top:10px';b.textContent='test';b.onclick=()=>window.clickedThrough=true;document.body.append(b);});
    await page.locator('#hit-test').click();assert.equal(await page.evaluate(()=>clickedThrough),true);await page.locator('#hit-test').evaluate(e=>e.remove());
    await page.locator('#cloth-reset').click();
    await page.evaluate(()=>clothDebug.stepAsync(3));
    assert.ok((await page.evaluate(()=>clothDebug.snapshot().metrics)).maxHeight<.04,'reset discards pending deformed snapshots');
    const highlight=()=>page.locator('.hl').evaluate(e=>{const s=getComputedStyle(e);return [s.backgroundColor,s.borderColor,s.boxShadow,s.color];});
    const originalHighlight=await highlight();
    await page.locator('#appearance > summary').click();await page.locator('[data-paper-choice="black"]').click();
    assert.equal(await page.locator('body').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(0, 0, 0)');assert.deepEqual(await highlight(),originalHighlight);
    await page.locator('[data-photo="hats"]').click();
    await page.waitForFunction(()=>document.querySelector('#cloth').dataset.photoSource==='image/ziga_hats.jpg');
    await page.evaluate(()=>clothDebug.stepAsync(4));assert.equal(await page.locator('#cloth').getAttribute('data-backend'),'nedo-webgpu');
    await page.locator('[data-paper-choice="white"]').click();
    assert.equal(await page.locator('body').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 255, 255)');
    await page.keyboard.press('Escape');await page.keyboard.type('peefPEEF');await page.evaluate(()=>document.dispatchEvent(new Event('peef-reveal')));
    assert.equal(await page.locator('#peef-playground').isVisible(),false);assert.equal(await page.evaluate(()=>typeof peefDebug),'undefined');
    for(const title of ['4DCodeBench:','MPMWorlds:'])assert.equal(await page.locator('article').filter({hasText:title}).locator('.ve').textContent(),'ICLR 2027');
    await page.setViewportSize({width:390,height:900});await page.waitForTimeout(100);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    assert.equal((await page.locator('#cloth').boundingBox()).width,390);
    // A lost device preserves a finite photo and hands control back to XPBD.
    await page.evaluate(()=>clothDebug.loseDevice());
    await page.waitForFunction(()=>document.querySelector('#cloth').dataset.backend==='cpu-xpbd');
    assert.ok(await page.evaluate(()=>clothDebug.snapshot().metrics.finite));
    // Missing WebGPU uses the local CPU solver and never downloads NeDO.
    const fallback=await browser.newPage();const fallbackRequests=[];
    fallback.on('request',r=>fallbackRequests.push(r.url()));
    await fallback.addInitScript(()=>Object.defineProperty(navigator,'gpu',{value:undefined}));
    await fallback.goto(base+'?cloth-debug');
    await fallback.waitForFunction(()=>document.querySelector('#cloth').dataset.fabricReady==='portrait');
    assert.equal(await fallback.locator('#cloth').getAttribute('data-backend'),'cpu-xpbd');
    assert.equal(fallbackRequests.some(url=>url.includes('nedo')),false);
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log(JSON.stringify({passed:'WebGPU folds, overflow/re-grab, reset, click-through, themes/highlight, photo toggle, mobile layout, hidden Peef, venues, device loss and unsupported-browser fallback',peakStretch,opaquePixelsOutsideAnchor:outside,precision:diagnostics.precision}));
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
