// Optional browser validation. Install Playwright in a temporary working copy.
// npm install --no-save --package-lock=false playwright
// npx playwright install chromium webkit
// node tests/browser-rc5.cjs https://hectortolmon.github.io/entre-nos/
// For local testing, serve repository on localhost and supply that URL.
'use strict';
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const base=new URL(process.argv[2]||'https://hectortolmon.github.io/entre-nos/');
(async()=>{
for(const browserType of [chromium,webkit]){
 const browser=await browserType.launch({headless:true});
 try{
  for(const width of [320,360,390,412,768,1440]){
   const ctx=await browser.newContext({viewport:{width,height:800},isMobile:width<600,hasTouch:width<600,serviceWorkers:'allow'});
   try{
    const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base.href);await page.locator('#welcome').waitFor();
    assert.match(await page.locator('#version').innerText(),/V4\.0 RC5/);
    const layout=await page.evaluate(()=>{const a=document.querySelector('.cover-art').getBoundingClientRect(),h=document.querySelector('.welcome h1').getBoundingClientRect();return {width:document.documentElement.scrollWidth,viewport:innerWidth,artBottom:a.bottom,headlineTop:h.top}});
    assert.ok(layout.width<=layout.viewport+1,'horizontal overflow '+JSON.stringify(layout));assert.ok(layout.artBottom<=layout.headlineTop,'cover overlaps heading');
    await page.locator('#quickCouple').click();await page.locator('#game').waitFor();assert.ok((await page.locator('#question').innerText()).trim());
    await page.locator('#skip').click();await page.waitForFunction(()=>document.querySelector('#progress').textContent.startsWith('2 /'));
    await page.locator('#finishNow').click();await page.locator('#end').waitFor();
    await page.goto(new URL('atelier.html#studio',base).href);await page.locator('#studio').waitFor();await page.locator('#customInput').fill('Primera pregunta\nSegunda pregunta');await page.locator('#customPlay').click();await page.locator('#customCard').waitFor();
    await page.locator('#customNext').click();await page.locator('#customClear').click();assert.equal(await page.locator('#customInput').inputValue(),'');
    await page.goto(base.href);await page.locator('#welcome').waitFor();await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.className),'skip-link');await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.id),'main');
    if(browserType.name()==='chromium'&&width===390){
      await page.evaluate(()=>navigator.serviceWorker.ready);
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await ctx.setOffline(true);await page.reload();await page.locator('#welcome').waitFor();assert.match(await page.locator('#version').innerText(),/V4\.0 RC5/);
      await page.goto(new URL('atelier.html#solo',base).href);await page.locator('#soloStart').click();await page.locator('#soloCard').waitFor();
      await page.goto(new URL('privacidad.html',base).href);assert.match(await page.locator('h1').innerText(),/Privacidad/);
      await ctx.setOffline(false);
    }
    assert.deepEqual(errors,[]);console.log('PASS '+browserType.name()+' '+width);
   }finally{await ctx.close()}
  }
 }finally{await browser.close()}
}
})().catch(e=>{console.error(e);process.exitCode=1});
