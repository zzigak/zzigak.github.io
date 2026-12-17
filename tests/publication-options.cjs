/* Actual button and computed-layout integration checks. Requires local Chrome and playwright-core. */
const assert=require('node:assert/strict');const {chromium}=require(process.env.CLOTH_PLAYWRIGHT_MODULE||'playwright-core');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});try{
 const page=await b.newPage({viewport:{width:1440,height:1050}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto((process.env.CLOTH_URL||'http://127.0.0.1:8767/')+'?cloth-debug');await page.waitForFunction(()=>document.querySelector('#cloth').dataset.fabricReady==='portrait');
 const content=()=>page.evaluate(()=>[...document.querySelectorAll('.pa .tt,.pa .au,.pa .ve,.pa .pl')].map(e=>[e.textContent,e.href]));const original=await content();
 const box=()=>page.locator('.hl').evaluate(e=>{const s=getComputedStyle(e);return [s.backgroundColor,s.border,s.borderRadius,s.padding,s.boxShadow]});const originalBox=await box();
 const styles=()=>page.evaluate(()=>{
  const row=document.querySelector('.pa:not(.hl)'),q=s=>getComputedStyle(row.querySelector(s)),r=row.querySelector('.thumb').getBoundingClientRect();
  return {shape:r.width/r.height,imageWidth:r.width,font:q('.tt').fontFamily,titleSize:q('.tt').fontSize,titleHeight:q('.tt').lineHeight,titleMargin:q('.tt').margin,authorSize:q('.au').fontSize,entryGap:getComputedStyle(row).gap,linksFont:q('.pl').fontFamily,linkColor:q('.pl').color,linkUnderline:q('.pl').textDecorationStyle,brackets:getComputedStyle(row.querySelector('.pl'),'::before').content,venue:q('.ve').fontStyle,venueColor:q('.ve').color,titleColor:q('.tt').color,authorColor:q('.au').color,authorWeight:q('.me').fontWeight,authorUnderline:q('.me').textDecorationLine,frame:q('.media').borderTopWidth,spacing:getComputedStyle(row).marginBottom,metadata:q('.publication-meta').display,thumbnailDisplay:q('.media').display};
 });
 const choose=async(key,value)=>{await page.locator(`[data-entry-option="${key}"][data-entry-value="${value}"]`).click();assert.equal(await page.locator(`[data-entry-option="${key}"][data-entry-value="${value}"]`).getAttribute('aria-pressed'),'true');};
 await page.locator('#appearance > summary').click();if(await page.locator('.publication-advanced').getAttribute('open')===null)await page.locator('.publication-advanced > summary').click();
 for(const preset of ['current','hybrid','minchen','sophie','efros','owen']){
  await page.locator(`[data-publication-choice="${preset}"]`).click();
  await choose('image','square');await choose('font','current');await choose('links','sophie');await choose('venue','italic');await choose('color','mono');
  const s=await styles();assert.ok(Math.abs(s.shape-1)<.001,JSON.stringify({preset,...s}));assert.ok(!s.font.includes('Georgia'));assert.equal(s.titleSize,'20px');assert.equal(s.titleHeight,'24px');assert.equal(s.authorSize,'16px');assert.equal(s.entryGap,'24px');assert.ok(s.linksFont.includes('monospace'));assert.equal(s.venue,'italic');assert.equal(s.linkColor,'rgb(0, 0, 0)');assert.equal(s.titleColor,'rgb(0, 0, 0)');assert.equal(s.authorColor,'rgb(0, 0, 0)');assert.equal(s.brackets,'"["');assert.equal(s.linkUnderline,'dotted');assert.deepEqual(await box(),originalBox);
 }
 // The remaining settings operate independently of the base style and each other.
 await page.locator('.entry-more-options>summary').click();
 await choose('image','wide');await choose('imageSize','large');await choose('frame','padded');await choose('spacing','airy');await choose('metadata','separate');await choose('author','both');
 let s=await styles();assert.ok(Math.abs(s.shape-16/9)<.002);assert.ok(s.imageWidth>185);assert.equal(s.frame,'1px');assert.equal(s.spacing,'36px');assert.equal(s.metadata,'block');assert.equal(s.authorWeight,'700');assert.equal(s.authorUnderline,'underline');
 await choose('color','ink');s=await styles();assert.equal(s.titleColor,'rgb(0, 0, 0)');assert.equal(s.linkColor,'rgb(0, 123, 255)');
 await choose('font','serif');assert.ok((await styles()).font.includes('Georgia'));assert.equal((await styles()).titleSize,'16px');assert.equal((await styles()).titleHeight,'22px');
 await choose('links','current');s=await styles();assert.equal(s.brackets,'none');assert.ok(!s.linksFont.includes('monospace'));
 await choose('venue','regular');assert.equal((await styles()).venue,'normal');
 await choose('links','quiet');assert.equal((await styles()).brackets,'"["');
 await choose('links','buttons');assert.equal(await page.locator('.pa:not(.hl) .pl').first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(239, 239, 239)');
 await choose('image','natural');assert.ok(Math.abs((await styles()).shape-16/9)<.01);
 await choose('frame','none');assert.equal((await styles()).frame,'0px');
 await choose('spacing','compact');assert.equal((await styles()).spacing,'16px');
 await choose('metadata','combined');assert.equal((await styles()).metadata,'flex');
 await choose('author','plain');assert.equal((await styles()).authorWeight,'400');assert.equal((await styles()).authorUnderline,'none');
 // One-click example, themes, persisted overrides, mobile, and restoration.
 await page.locator('#publication-try-mix').click();assert.equal((await styles()).imageWidth,100);assert.equal(await page.locator('html').getAttribute('data-publication-style'),'hybrid');
 await page.keyboard.press('Escape');await page.screenshot({path:'/tmp/entry-mix-desktop.png',fullPage:true});
 await page.locator('#appearance > summary').click();if(await page.locator('.publication-advanced').getAttribute('open')===null)await page.locator('.publication-advanced > summary').click();await page.locator('[data-paper-choice="black"]').click();s=await styles();assert.equal(s.titleColor,'rgb(255, 255, 255)');assert.equal(s.linkColor,'rgb(255, 255, 255)');
 assert.equal(await page.locator('.hl .pl').first().evaluate(e=>getComputedStyle(e).color),'rgb(0, 0, 0)');assert.deepEqual(await box(),originalBox);
 await page.reload();await page.locator('#appearance > summary').click();if(await page.locator('.publication-advanced').getAttribute('open')===null)await page.locator('.publication-advanced > summary').click();s=await styles();assert.equal(s.venue,'italic');assert.ok(Math.abs(s.shape-1)<.001);assert.equal(s.linkColor,'rgb(255, 255, 255)');
 await page.locator('[data-paper-choice="white"]').click();await page.setViewportSize({width:390,height:900});
 await page.locator('[data-publication-choice="sophie"]').click();s=await styles();assert.equal(s.thumbnailDisplay,'flex','explicit image choice is visible on mobile Sophie');assert.equal(s.imageWidth,72);assert.ok(Math.abs(s.shape-1)<.001);
 await page.keyboard.press('Escape');await page.screenshot({path:'/tmp/entry-mix-mobile.png',fullPage:true});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.locator('#appearance > summary').click();if(await page.locator('.publication-advanced').getAttribute('open')===null)await page.locator('.publication-advanced > summary').click();await page.locator('#publication-adjustments-reset').click();assert.equal(await page.locator('#publication-adjustments-reset').isDisabled(),true);assert.equal((await styles()).thumbnailDisplay,'none');
 await page.locator('[data-publication-choice="current"]').click();assert.equal((await styles()).imageWidth,72);assert.equal((await styles()).brackets,'none');
 await page.setViewportSize({width:1440,height:1050});assert.equal((await styles()).imageWidth,100);assert.deepEqual(await content(),original);assert.deepEqual(await box(),originalBox);
 assert.equal(await page.locator('#peef-playground').isVisible(),false);assert.deepEqual(errors,[]);
 console.log('PASS: five independent core overrides across all six presets; size, border, spacing, metadata and author emphasis; mix, dark mode, highlight, persistence, mobile images, reset, unchanged content, hidden Peef and no JS errors.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
