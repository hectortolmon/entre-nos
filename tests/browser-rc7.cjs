'use strict';
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const base=new URL(process.argv[2]||'http://127.0.0.1:8765/');
(async()=>{for(const engine of [chromium,webkit]){
 const browser=await engine.launch({headless:true});
 try{for(const width of [320,390,768,1440]){
  const ctx=await browser.newContext({viewport:{width,height:850},isMobile:width<600,hasTouch:width<600,reducedMotion:'reduce',serviceWorkers:'allow'});
  try{const p=await ctx.newPage();p.setDefaultTimeout(12000);const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
   await p.goto(base.href);await p.locator('#firstMoment[open]').waitFor();await p.locator('#fmSkip').click();
   assert.match(await p.locator('#version').textContent(),/RC7/);
   await p.locator('#wizardMinor').click();await p.locator('#wizardFamily').click();
   await p.locator('.sig-stage').nth(0).waitFor();
   const tileMetrics=await p.locator('#modes .tile').evaluateAll(tiles=>tiles.map(t=>({w:Math.round(t.getBoundingClientRect().width),h:Math.round(t.getBoundingClientRect().height),selected:t.getAttribute('aria-pressed'),bg:getComputedStyle(t).background,border:getComputedStyle(t).borderColor,svg:!!t.querySelector('svg')})));assert.ok(tileMetrics.every(t=>t.svg));assert.equal(tileMetrics.filter(t=>t.selected==='true').length,1);assert.ok(Math.max(...tileMetrics.map(t=>t.w))-Math.min(...tileMetrics.map(t=>t.w))<=1);assert.ok(Math.max(...tileMetrics.map(t=>t.h))-Math.min(...tileMetrics.map(t=>t.h))<=1);const neutral=tileMetrics.filter(t=>t.selected==='false');assert.equal(new Set(neutral.map(t=>t.bg)).size,1);assert.equal(new Set(neutral.map(t=>t.border)).size,1);
   assert.equal(await p.locator('.sig-stage:visible').count(),1);
   await p.locator('.sig-actions .primary').click();await p.locator('.sig-stage').nth(1).waitFor();
   assert.equal(await p.locator('#adultLabel').isVisible(),false);
   await p.locator('.sig-actions .primary').click();await p.locator('.sig-stage').nth(2).waitFor();
   assert.ok(await p.locator('#decks .deck:visible').count()<=6);
   const more=p.locator('.sig-deck-more');if(await more.isVisible()){await more.click();assert.equal(await p.locator('#decks .deck:visible').count(),await p.locator('#decks .deck').count());await more.click()}
   await p.locator('.sig-actions .primary').click();await p.locator('.sig-stage').nth(3).waitFor();
   assert.equal(await p.locator('#historyToggle').isVisible(),false);
   await p.locator('.sig-advanced summary').click();assert.equal(await p.locator('#historyToggle').isVisible(),true);
   await p.locator('.sig-actions .primary').click();await p.locator('.sig-stage').nth(4).waitFor();
   assert.match(await p.locator('.sig-summary').innerText(),/Mazos/);
   await p.locator('.sig-actions .primary').click();await p.locator('#game').waitFor();assert.equal(await p.locator('#playing').getAttribute('data-signature'),'family');
   await p.locator('#signaturePrefs').click();await p.locator('#signatureDialog[open]').waitFor();await p.locator('#signatureMotion').uncheck();assert.equal(await p.locator('html').getAttribute('data-signature-motion'),'off');await p.locator('#signatureClose').click();
   await p.locator('#liveOpen').click();await p.locator('#liveDialog[open]').waitFor();await p.locator('#liveLight').click();assert.ok((await p.locator('#liveStatus').innerText()).trim());await p.locator('#liveClose').click();
   const q=await p.locator('#progress').innerText();await p.locator('#skip').click();await p.waitForFunction(old=>document.getElementById('progress').textContent!==old,q);
   const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);assert.equal(overflow,false);
   await p.locator('#finishNow').click();await p.locator('#end').waitFor();
   await p.goto(base.href);await p.locator('#wizardAdults').click();await p.locator('#wizardFriends').click();await p.locator('#wizardVibe [data-vibe="flirt"]').click();
   await p.locator('.sig-stage').nth(1).waitFor();assert.equal(await p.locator('#adult').isVisible(),true);assert.equal(await p.locator('#adult').isChecked(),false);
   await p.locator('#adult').click();await p.locator('#consent[open]').waitFor();await p.locator('#cancelAdult').click();assert.equal(await p.locator('#adult').isChecked(),false);
   if(engine.name()==='chromium'&&width===390){await p.evaluate(()=>Promise.race([navigator.serviceWorker.ready.then(()=>true),new Promise((_,reject)=>setTimeout(()=>reject(Error('SW activation timeout')),10000))]));await p.waitForFunction(()=>!!navigator.serviceWorker.controller);await ctx.setOffline(true);await p.reload();await p.locator('#welcome').waitFor();assert.ok(await p.locator('#openFirstMoment').isVisible());await p.goto(new URL('atelier.html#solo',base).href);await p.locator('#soloStart').click();await p.locator('#soloCard').waitFor();assert.equal(await p.locator('#customInput,#customPrint,#language').count(),0);assert.equal(await p.locator('.atelier-teaser').count(),3);await ctx.setOffline(false)}
   assert.deepEqual(errors,[]);console.log('PASS '+engine.name()+' '+width);
  }finally{await ctx.close()}
 }}finally{await browser.close()}
}})().catch(e=>{console.error(e);process.exitCode=1});
