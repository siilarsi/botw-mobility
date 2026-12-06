const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const BASE=process.env.BASE_URL||'http://127.0.0.1:8765/';
const OUT=path.resolve(process.env.ARTIFACT_DIR||'test-results');
async function run(browser,mobile){
 const name=mobile?'mobile':'desktop';
 const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
 const page=await context.newPage();page.setDefaultTimeout(15000);
 const errors=[],requests=[],checks=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('request',r=>requests.push(r.url()));page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 const press=l=>mobile?l.tap():l.click();
 async function check(label,fn){await fn();checks.push(label);console.log(`PASS ${name}: ${label}`)}
 async function objective(id){await page.evaluate(id=>openObjective(id),id);await page.waitForFunction(id=>selected===id&&document.querySelector('#objective-'+id).open,id);return mobile?page.locator('#objective-'+id+' .objective-body'):page.locator('#desktop-detail .objective-body')}
 async function details(body,id){const el=body.locator(`[data-walkthrough="${id}"]`).first();if(!await el.evaluate(e=>e.open))await press(el.locator(':scope > summary'));await el.evaluate(e=>new Promise(r=>requestAnimationFrame(()=>r(e.open))));assert.equal(await el.evaluate(e=>e.open),true);return el}
 try{
  assert.equal((await page.goto(BASE)).status(),200);await page.evaluate(()=>document.fonts.ready);
  await check('compact rows and native replacements for all eleven linked objectives',async()=>{
   assert.equal(await page.locator('.native-walkthrough[open]').count(),0);
   const before=await page.locator('#objective-bandanna > summary').boundingBox();
   for(const id of ['plateau','bandanna','gale','camera','boots','gear','climb2','zora','sand','snow','cycle']){
    const body=await objective(id);const roots=body.locator(':scope > .native-walkthrough');assert.ok(await roots.count()>0);
    for(const entry of await roots.all()){await press(entry.locator(':scope > summary'));assert.equal(await entry.evaluate(e=>e.open),true);assert.ok((await entry.locator(':scope > .walk-content').innerText()).length>100)}
    const required=await body.locator('a').evaluateAll(nodes=>nodes.filter(a=>!a.closest('.walk-sources')).map(a=>a.href));assert.deepEqual(required,[]);
   }
   await objective('horse');const after=await page.locator('#objective-bandanna > summary').boundingBox();assert.equal(after.height,before.height);
  });
  await check('nested solutions preserve acquisition and material state',async()=>{
   const body=await objective('cycle');await details(body,'ballad');await details(body,'revali-song');await details(body,'noe-rajee');
   assert.match(await body.locator('[data-walkthrough="noe-rajee"] .walk-content').innerText(),/four targets|rotating tower/i);
   const before=await page.evaluate(()=>JSON.stringify(state));await page.reload();assert.equal(await page.evaluate(()=>JSON.stringify(state)),before);
   const climbing=await objective('climb2');await details(climbing,'climbing-upgrades');await press(climbing.locator('[data-material="0"][data-delta="1"]'));assert.equal(await page.evaluate(()=>state.materials[0]),1);
   assert.equal(await climbing.locator('[data-walkthrough="climbing-upgrades"]').evaluate(e=>e.open),true);
  });
  await check('precise photo landmarks, distinct markers and return to native instructions',async()=>{
   let body=await objective('sand');const entry=await details(body,'highland-photos');await press(entry.locator(':scope > .walk-content > [data-walk-map]'));
   await page.waitForFunction(()=>view==='map'&&mapFrame===0);
   assert.equal(await page.locator('[data-map-place]').count(),3);assert.equal(await page.locator('.map-key li').count(),3);
   assert.deepEqual(await page.evaluate(()=>WALKTHROUGHS[mapContext.id].locations.map(p=>p.xy)),[[-3800.28,-2835.61],[-4384.37,-536.68],[-3966.65,-969.19]]);
   assert.ok(await page.locator('[data-map-place="1"]').isVisible());await page.screenshot({path:path.join(OUT,`${name}-native-map.png`)});
   await press(page.locator('[data-map-place="1"]'));await page.waitForFunction(()=>view==='guide'&&selected==='sand');
   body=mobile?page.locator('#objective-sand .objective-body'):page.locator('#desktop-detail .objective-body');assert.equal(await body.locator('[data-walkthrough="highland-photos"]').evaluate(e=>e.open),true);
  });
  await check('deep DLC map return restores its ancestors',async()=>{
   const body=await objective('cycle');await details(body,'ballad');await details(body,'revali-song');const last=await details(body,'noe-rajee');await press(last.locator(':scope > .walk-content > [data-walk-map]'));
   await page.waitForFunction(()=>view==='map'&&mapFrame===0);assert.equal(await page.locator('#map-location').innerText(),'Noe Rajee Shrine');
   await press(page.locator('#map-back'));await page.waitForFunction(()=>view==='guide');
   for(const id of ['ballad','revali-song','noe-rajee'])assert.equal(await body.locator(`[data-walkthrough="${id}"]`).evaluate(e=>e.open),true);
   await page.screenshot({path:path.join(OUT,`${name}-native-dlc.png`)});
  });
  await check('all 42 shrine solutions open from the stamina checklist',async()=>{
   await press(page.locator('#stamina-open'));await press(page.locator('.shrine-disclosure > summary'));
   const solutions=await page.locator('[data-solution]').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.solution,name:n.textContent})));
   assert.equal(solutions.length,42);
   for(const {id,name} of solutions){
    await press(page.locator(`[data-solution="${id}"]`));assert.equal(await page.locator('#walkthrough-title').innerText(),name+' Shrine');
    assert.ok((await page.locator('#walkthrough-content').innerText()).length>100);
    await press(page.locator('#walkthrough-close'));assert.equal(await page.locator('#stamina-dialog').evaluate(e=>e.open),true);
   }
   await press(page.locator('[data-solution="shee-vaneer"]'));
   const img=page.locator('#walkthrough-content img');await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());
   assert.match(await img.getAttribute('alt'),/5, 1, 2, 4, 2/);await page.screenshot({path:path.join(OUT,`${name}-native-grid.png`)});
   await press(page.locator('#walkthrough-close'));
   await press(page.locator('[data-solution="tahno-o-ah"]'));await press(page.locator('#walkthrough-content > [data-walk-map]'));
   await page.waitForFunction(()=>view==='map'&&mapFrame===0);assert.equal(await page.locator('dialog[open]').count(),0);
   await press(page.locator('#map-back'));assert.equal(await page.locator('#walkthrough-dialog').evaluate(e=>e.open),true);assert.equal(await page.locator('#stamina-dialog').evaluate(e=>e.open),true);
   await page.keyboard.press('Escape');await page.keyboard.press('Escape');assert.equal(await page.locator('dialog[open]').count(),0);
  });
  await check('all diagrams load, narrow layout and no external resource requests',async()=>{
   const ids=await page.evaluate(()=>Object.keys(WALKTHROUGHS).filter(id=>WALKTHROUGHS[id].diagram));
   for(const id of ids){await page.evaluate(id=>openWalkthrough(id),id);const img=page.locator('#walkthrough-content img');await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());assert.ok(await img.evaluate(e=>e.naturalWidth)>0);await page.keyboard.press('Escape')}
   if(mobile){await page.setViewportSize({width:320,height:740});await page.evaluate(()=>openWalkthrough('kihiro-moh'));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.equal(await page.locator('#walkthrough-dialog').evaluate(e=>e.scrollWidth<=e.clientWidth),true);await page.keyboard.press('Escape');await page.setViewportSize({width:390,height:844})}
   const origin=new URL(BASE).origin;assert.deepEqual(requests.filter(u=>!u.startsWith(origin)&&!u.startsWith('data:')),[]);
  });
  await check('complete offline cache, repository scope and persistent offline progress',async()=>{
   await page.evaluate(async()=>{await navigator.serviceWorker.ready;await new Promise(resolve=>{if(navigator.serviceWorker.controller)resolve();else navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true})})});
   const cache=await page.evaluate(async()=>{const registration=await navigator.serviceWorker.getRegistration();const names=await caches.keys();const name=names.find(n=>n.startsWith('botw-mobility-'));const c=await caches.open(name);const keys=await c.keys();return {scope:registration.scope,keys:keys.map(k=>k.url)}});
   assert.equal(cache.scope,new URL('./',BASE).href);assert.ok(cache.keys.length>=130);
   await page.evaluate(()=>{state.done.horse=true;state.materials[0]=4;state.shrines['Bosh Kala']=true;saveProgress()});
   await context.setOffline(true);await page.reload();await page.waitForFunction(()=>typeof WALKTHROUGHS==='object');
   assert.equal(await page.evaluate(()=>state.done.horse),true);assert.equal(await page.evaluate(()=>state.materials[0]),4);
   let body=await objective('cycle');await details(body,'ballad');await details(body,'final-trial');await details(body,'final-water');
   await page.evaluate(()=>showWalkthroughMap('highland-photos','sand'));await page.waitForFunction(()=>mapFrame===0&&overviewReady&&tiles.size>0&&[...tiles.values()].every(t=>t.ready));
   await press(page.locator('[data-zoom="in"]'));await page.waitForFunction(()=>mapFrame===0&&[...tiles.values()].every(t=>t.ready));
   assert.equal(await page.locator('#map-error').isVisible(),false);
   await press(page.locator('#map-back'));body=await objective('boots');await details(body,'tahno-o-ah');
   await press(body.locator('[data-obtain="boots"]'));await page.reload();assert.equal(await page.evaluate(()=>state.done.boots),true);
   assert.equal((await page.goto(new URL('credits.html',BASE).href)).status(),200);assert.match(await page.locator('h1').innerText(),/Sources/);
   await context.setOffline(false);
  });
  await check('no console, page or HTTP errors',async()=>assert.deepEqual(errors,[]));
  return {viewport:name,checks,errors};
 }finally{await context.close()}
}
(async()=>{await fs.mkdir(OUT,{recursive:true});const browser=await chromium.launch({channel:'chrome',headless:true});try{const results=[];for(const mobile of [false,true])results.push(await run(browser,mobile));await fs.writeFile(path.join(OUT,'native-report.json'),JSON.stringify({base:BASE,results},null,2));console.log('Native walkthrough tests passed.')}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
