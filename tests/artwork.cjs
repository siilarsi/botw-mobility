// Image delivery, provenance and layout contracts; no production dependencies.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const BASE=process.env.BASE_URL||'http://127.0.0.1:8765/';
const OUT=path.resolve(process.env.ARTIFACT_DIR||'test-results/artwork');
async function run(browser,width){
 const context=await browser.newContext({viewport:{width,height:width<900?844:1000}});
 const page=await context.newPage(),errors=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
 page.on('request',r=>{if(!r.url().startsWith(new URL(BASE).origin)&&!r.url().startsWith('data:'))external.push(r.url());});
 try{
  await page.goto(BASE);await page.waitForFunction(()=>!restoring);await page.evaluate(()=>document.fonts.ready);
  const assetCount=await page.evaluate(async()=>{
   const audit=await (await fetch('assets/artwork/sources.json')).json();
   for(const asset of audit.assets){
    if(!asset.sourceCredit||!asset.reuseBasis||!asset.editorialPurpose)throw Error('Missing provenance: '+asset.id);
    const bytes=await (await fetch(asset.local)).arrayBuffer();
    const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');
    if(digest!==asset.sha256)throw Error('Image changed without updating provenance: '+asset.id);
    const image=new Image();image.src=asset.local;await image.decode();
    if(image.naturalWidth!==asset.width||image.naturalHeight!==asset.height)throw Error('Incorrect image dimensions: '+asset.id);
   }
   return audit.assets.length;
  });
  // Compare rendered row/header geometry with the same DOM stripped of imagery.
  await page.evaluate(()=>{
   document.querySelectorAll('.chapter').forEach(e=>e.open=true);
   const measure=()=>[...document.querySelectorAll('.chapter>summary,.objective')].map(e=>e.getBoundingClientRect().height);
   const illustrated=measure();
   document.querySelectorAll('.item-art').forEach(e=>{e.className='order';e.textContent='01';});
   if(JSON.stringify(measure())!==JSON.stringify(illustrated))throw Error('Artwork changes overview geometry');
   renderRoute();
   for(const step of DATA.steps){
    nav={mode:'reader',ref:{kind:'objective',id:step.id}};applyNavigation();
    const header=document.querySelector('.reader-header'),height=header.getBoundingClientRect().height;
    header.classList.remove('has-reward');
    if(header.getBoundingClientRect().height!==height)throw Error('Artwork changes reader header height: '+step.id);
    const scroll=document.querySelector('#reader-scroll');
    if(scroll.scrollWidth>scroll.clientWidth)throw Error('Reader overflow: '+step.id);
   }
  });
  // Cache the coherent release, then exercise the actual images with no network.
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));});
  await context.setOffline(true);
  await page.goto(new URL('#objective/bandanna',BASE).href);await page.reload();await page.waitForFunction(()=>!restoring);
  await page.locator('.reward-art img').evaluate(i=>i.decode());
  await page.locator('[data-walkthrough="ree-dahee"] > summary').click();
  await page.locator('.walk-scene').scrollIntoViewIfNeeded();
  await page.locator('.walk-scene img').evaluate(i=>i.decode());
  await page.screenshot({path:path.join(OUT,`offline-reader-${width}.png`)});
  const y=await page.locator('#reader-scroll').evaluate(e=>e.scrollTop);
  await page.locator('#context-button').click();await page.waitForFunction(()=>document.body.dataset.mode==='map'&&!restoring);
  await page.locator('#context-button').click();await page.waitForFunction(()=>document.body.dataset.mode==='reader'&&!restoring);
  assert.ok(Math.abs((await page.locator('#reader-scroll').evaluate(e=>e.scrollTop))-y)<2);
  assert.equal(await page.locator('[data-walkthrough="ree-dahee"]').evaluate(e=>e.open),true);
  await page.goto(new URL('credits.html',BASE).href);assert.ok((await page.locator('body').innerText()).includes('Image sources and contributors'));
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log(`PASS artwork ${width}px: ${assetCount} verified images, unchanged geometry, offline reader/map continuity, local credits, no browser errors`);
 }finally{await context.close();}
}
(async()=>{await fs.mkdir(OUT,{recursive:true});const browser=await chromium.launch({channel:'chrome',headless:true});try{for(const width of [320,390,1440])await run(browser,width);}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
