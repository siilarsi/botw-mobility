const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const vm=require('node:vm');
const raw=require('node:fs');
const DATA=vm.runInNewContext(raw.readFileSync(path.join(__dirname,'../guide-data.js'),'utf8')+';DATA');
const BASE=process.env.BASE_URL||'http://127.0.0.1:8765/';
const OUT=path.resolve(process.env.ARTIFACT_DIR||'test-results/native');
async function run(browser,width){
 const mobile=width<900,name=mobile?'mobile-'+width:'desktop';
 const context=await browser.newContext({viewport:{width,height:mobile?(width===320?740:844):1000},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
 const page=await context.newPage();page.setDefaultTimeout(15000);const errors=[],requests=[],checks=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('request',r=>requests.push(r.url()));page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 const press=l=>mobile?l.tap():l.click();
 const mode=value=>page.waitForFunction(v=>document.body.dataset.mode===v&&!restoring,value);
 async function check(label,fn){await fn();checks.push(label);console.log(`PASS ${name}: ${label}`);}
 async function route(){if(await page.locator('body').getAttribute('data-mode')!=='route'){await press(page.locator('#route-button'));await mode('route');}}
 async function chapter(phase){const el=page.locator(`[data-chapter="${phase}"]`);if(!await el.evaluate(e=>e.open))await press(el.locator(':scope > summary'));return el;}
 async function objective(id){await route();await chapter(DATA.steps.find(s=>s.id===id).phase);await press(page.locator('#objective-'+id));await mode('reader');}
 try{
  await page.goto(BASE);await mode('route');
  await check('all 42 chapter shrine solutions use one reader and preserve entry context',async()=>{
   for(const shrine of DATA.shrines){
    const leg=await chapter(shrine.phase),list=leg.locator('[data-shrine-list]');if(!await list.evaluate(e=>e.open))await press(list.locator(':scope > summary'));
    await press(page.locator(`[data-open="shrine:${shrine.walkthrough}"]`));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),shrine.name+' Shrine');assert.ok((await page.locator('#reader-content').innerText()).length>100);assert.equal(await page.locator('dialog').count(),0);
    for(const image of await page.locator('#reader-content img').all()){await image.scrollIntoViewIfNeeded();await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth)>0);}
    await route();assert.equal(await list.evaluate(e=>e.open),true);
   }
  });
  await check('all 91 native sections and six diagrams remain accessible without external requests',async()=>{
   for(const step of DATA.steps.filter(s=>s.walkthroughs.length)){
    await objective(step.id);await page.locator('#reader-content [data-disclosure]').evaluateAll(nodes=>nodes.forEach(n=>n.open=true));
    for(const image of await page.locator('#reader-content img').all()){await image.scrollIntoViewIfNeeded();await image.evaluate(e=>e.decode());}
    assert.equal(await page.locator('#reader-scroll').evaluate(e=>e.scrollWidth<=e.clientWidth),true);
   }
   assert.deepEqual(requests.filter(u=>!u.startsWith(new URL(BASE).origin)&&!u.startsWith('data:')),[]);
  });
  await check('offline reader, history, maps and progress survive reload under the repository scope',async()=>{
   await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));});
   const registration=await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration(),names=await caches.keys(),cache=await caches.open(names.find(n=>n.startsWith('botw-mobility-')));return {scope:r.scope,count:(await cache.keys()).length};});assert.equal(registration.scope,new URL('./',BASE).href);assert.ok(registration.count>=131);
   await objective('cycle');const water=page.locator('[data-walkthrough="final-water"]');if(!await page.locator('[data-walkthrough="final-trial"]').evaluate(e=>e.open))await press(page.locator('[data-walkthrough="final-trial"] > summary'));if(!await water.evaluate(e=>e.open))await press(water.locator(':scope > summary'));
   await water.locator('li').last().scrollIntoViewIfNeeded();const y=await page.locator('#reader-scroll').evaluate(e=>e.scrollTop);await context.setOffline(true);await page.reload();await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Master Cycle Zero');assert.equal(await water.evaluate(e=>e.open),true);assert.ok(Math.abs((await page.locator('#reader-scroll').evaluate(e=>e.scrollTop))-y)<2);
   await route();await objective('sand');const photo=page.locator('[data-walkthrough="highland-photos"]');if(!await photo.evaluate(e=>e.open))await press(photo.locator(':scope > summary'));await press(page.locator('[data-walk-map="highland-photos"]'));await mode('map');await page.waitForFunction(()=>Terrain.inspect().overviewReady&&Terrain.inspect().tilesReady&&!Terrain.inspect().pending);
   await press(page.locator('[data-zoom="in"]'));await page.waitForFunction(()=>Terrain.inspect().tilesReady&&!Terrain.inspect().pending);const cam=await page.evaluate(()=>Terrain.camera());await page.reload();await mode('map');await page.waitForFunction(()=>Terrain.inspect().tilesReady&&!Terrain.inspect().pending);assert.deepEqual(await page.evaluate(()=>Terrain.camera()),cam);assert.equal(await page.locator('#map-error').isVisible(),false);
   await press(page.locator('#context-button'));await mode('reader');await press(page.locator('[data-complete="sand"]'));await page.reload();await mode('reader');assert.equal(await page.locator('[data-complete="sand"]').getAttribute('aria-pressed'),'true');
   await page.goto(new URL('credits.html',BASE).href);assert.equal(await page.locator('h1').innerText(),'Sources & credits');await context.setOffline(false);
  });
  await check('no console, page or HTTP errors',async()=>assert.deepEqual(errors,[]));
  return {name,checks,errors};
 }finally{await context.close();}
}
async function failureCases(browser){
 const context=await browser.newContext({viewport:{width:390,height:844}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.setItem('hyrule-mobility-v1',JSON.stringify({done:{plateau:true,bogus:true},shrines:{'Oman Au':true},materials:{0:-5,1:999,2:'bad'},vessels:999}));});
 await page.goto(BASE);await page.waitForFunction(()=>!restoring);assert.equal(await page.locator('#wheel-count').innerText(),'3.0');await page.locator('[data-chapter="4"] > summary').click();await page.locator('#objective-climb2').click();await page.waitForFunction(()=>document.body.dataset.mode==='reader'&&!restoring);assert.equal(await page.locator('[data-material-row="0"] output').innerText(),'0/9');assert.equal(await page.locator('[data-material-row="1"] output').innerText(),'9/9');await context.close();
 const denied=await browser.newContext({viewport:{width:320,height:740}});await denied.addInitScript(()=>{Storage.prototype.getItem=()=>{throw new Error('Storage unavailable')};Storage.prototype.setItem=()=>{throw new Error('Storage unavailable')};});const p=await denied.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(BASE);await p.locator('#objective-plateau').click();await p.locator('[data-complete="plateau"]').click();assert.equal(await p.locator('#storage-error').isVisible(),true);await p.locator('#route-button').click();await p.waitForFunction(()=>document.body.dataset.mode==='route'&&!restoring);assert.equal(await p.locator('.objective.is-next').getAttribute('id'),'objective-bandanna');assert.deepEqual(errors,[]);await denied.close();console.log('PASS malformed progress and unavailable storage remain usable');
}
(async()=>{await fs.mkdir(OUT,{recursive:true});const browser=await chromium.launch({channel:'chrome',headless:true});try{const results=[];for(const width of [320,390,1440])results.push(await run(browser,width));await failureCases(browser);await fs.writeFile(path.join(OUT,'report.json'),JSON.stringify({base:BASE,results},null,2));console.log('Native content and offline checks passed.');}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
