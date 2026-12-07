// Real interaction scenarios; deployed site has no testing dependencies.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const vm=require('node:vm');
const raw=require('node:fs');
const DATA=vm.runInNewContext(raw.readFileSync(path.join(__dirname,'../guide-data.js'),'utf8')+';DATA');
const BASE=process.env.BASE_URL||'http://127.0.0.1:8765/';
const OUT=path.resolve(process.env.ARTIFACT_DIR||'test-results/architecture');
const KEY='hyrule-mobility-v1';
async function run(browser,width){
 const mobile=width<900,name=mobile?'mobile-'+width:'desktop';
 const context=await browser.newContext({viewport:{width,height:mobile?(width===320?740:844):1000},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
 let page=await context.newPage();page.setDefaultTimeout(15000);
 const errors=[],checks=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 const press=l=>mobile?l.tap():l.click();
 const settle=()=>page.waitForFunction(()=>!restoring);
 async function mode(value){await page.waitForFunction(v=>document.body.dataset.mode===v&&!restoring,value);}
 async function check(label,work){await work();checks.push(label);console.log(`PASS ${name}: ${label}`);}
 async function route(){if(await page.locator('body').getAttribute('data-mode')!=='route'){await press(page.locator('#route-button'));await mode('route');}}
 async function chapter(phase){const el=page.locator(`[data-chapter="${phase}"]`);if(!await el.evaluate(e=>e.open))await press(el.locator(':scope > summary'));await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));return el;}
 async function objective(id){await route();await chapter(DATA.steps.find(s=>s.id===id).phase);await press(page.locator('#objective-'+id));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),DATA.steps.find(s=>s.id===id).title);}
 async function disclosure(id){const el=page.locator(`#reader-content [data-walkthrough="${id}"]`).first();if(!await el.evaluate(e=>e.open))await press(el.locator(':scope > summary'));await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));return el;}
 const progress=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);
 async function map(){await press(page.locator('#context-button'));await mode('map');await page.waitForFunction(()=>{const t=Terrain.inspect();return t.overviewReady&&t.tilesReady&&!t.pending;});}
 async function pixels(){return page.locator('#map-canvas').evaluate(canvas=>{const {data}=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height),colors=new Set();for(let i=0;i<data.length;i+=64)colors.add(`${data[i]},${data[i+1]},${data[i+2]}`);return colors.size;});}
 try{
  assert.equal((await page.goto(BASE)).status(),200);await settle();await page.evaluate(()=>document.fonts.ready);
  await check('new-game overview is compact; browsing never advances progression',async()=>{
   assert.equal(await page.locator('.chapter').count(),8);assert.equal(await page.locator('.chapter[open]').count(),1);assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-plateau');
   assert.equal(await page.locator('dialog').count(),0);assert.equal(await page.locator('.view-switch button').count(),2);
   const height=await page.locator('.route-shell').evaluate(e=>e.scrollHeight);assert.ok(height<(mobile?950:1100),`Overview too long: ${height}`);
   await page.screenshot({path:path.join(OUT,name+'-route.png')});
   await chapter(3);await page.locator('#objective-gale').scrollIntoViewIfNeeded();const scroll=await page.locator('#route-scroll').evaluate(e=>e.scrollTop);const expanded=await page.locator('.chapter[open]').evaluateAll(nodes=>nodes.map(e=>e.dataset.chapter));
   await press(page.locator('#objective-gale'));await mode('reader');assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-plateau');
   await route();assert.ok(Math.abs((await page.locator('#route-scroll').evaluate(e=>e.scrollTop))-scroll)<2);assert.deepEqual(await page.locator('.chapter[open]').evaluateAll(nodes=>nodes.map(e=>e.dataset.chapter)),expanded);
   assert.equal(await progress(),null);
  });
  await check('deep reader dismisses from the bottom and restores exact position',async()=>{
   await objective('gale');await disclosure('medoh-terminals');await disclosure('medoh-left');await page.locator('[data-walkthrough="medoh-left"] .walk-steps li').last().scrollIntoViewIfNeeded();
   const y=await page.locator('#reader-scroll').evaluate(e=>e.scrollTop);assert.ok(y>200);assert.ok(await page.locator('#reader-title').isVisible());const bottom=await page.locator('#route-button').boundingBox();assert.ok(bottom.y>page.viewportSize().height-110);
   await page.screenshot({path:path.join(OUT,name+'-reader.png')});
   await route();await objective('gale');assert.ok(Math.abs((await page.locator('#reader-scroll').evaluate(e=>e.scrollTop))-y)<2);assert.equal(await page.locator('[data-walkthrough="medoh-left"]').evaluate(e=>e.open),true);
   await page.reload();await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Revali’s Gale');assert.ok(Math.abs((await page.locator('#reader-scroll').evaluate(e=>e.scrollTop))-y)<2);
  });
  await check('repeated map/read/back transitions preserve text, camera and terrain pixels',async()=>{
   const y=await page.locator('#reader-scroll').evaluate(e=>e.scrollTop);
   for(let i=0;i<3;i++){
    await map();assert.ok(await pixels()>100,'Terrain remained blank');assert.equal(await page.locator('[data-map-point]').count(),1);
    if(i===0)await press(page.locator('[data-zoom="in"]'));
    const camera=await page.evaluate(()=>Terrain.camera());await press(page.locator('#context-button'));await mode('reader');assert.ok(Math.abs((await page.locator('#reader-scroll').evaluate(e=>e.scrollTop))-y)<2);
    await page.goBack();await mode('route');await page.goForward();await mode('reader');await map();assert.deepEqual(await page.evaluate(()=>Terrain.camera()),camera);await press(page.locator('#context-button'));await mode('reader');
   }
  });
  await check('map marker selection stays in Map; changing objective clears old locations',async()=>{
   await objective('sand');await disclosure('highland-photos');await press(page.locator('[data-walk-map="highland-photos"]'));await mode('map');await page.waitForFunction(()=>Terrain.inspect().tilesReady&&!Terrain.inspect().pending);
   assert.equal(await page.locator('[data-map-point]').count(),3);await press(page.locator('[data-map-point="highland-photos:2"]'));assert.equal(await page.locator('body').getAttribute('data-mode'),'map');assert.match(await page.locator('#map-selected').innerText(),/Forgotten Sword/);
   await page.screenshot({path:path.join(OUT,name+'-map.png')});await press(page.locator('#context-button'));await mode('reader');assert.equal(await page.locator('[data-walkthrough="highland-photos"]').evaluate(e=>e.open),true);
   await objective('boots');await map();assert.equal(await page.locator('[data-map-point]').count(),1);assert.equal(await page.locator('[data-map-point]').getAttribute('data-map-point'),'objective:boots');assert.equal(await page.locator('#map-location').innerText(),'Climbing Boots');assert.ok(await pixels()>100);
  });
  if(process.env.STAGE==='reader'){assert.deepEqual(errors,[]);return {name,checks,errors};}
  await check('contextual shrine uses the same reader and restores its chapter and list',async()=>{
   await route();const leg=await chapter(2);const list=leg.locator('[data-shrine-list]');if(!await list.evaluate(e=>e.open))await press(list.locator(':scope > summary'));
   const shrine=page.locator('[data-open="shrine:shee-vaneer"]');await shrine.scrollIntoViewIfNeeded();const y=await page.locator('#route-scroll').evaluate(e=>e.scrollTop);
   await press(shrine);await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Shee Vaneer Shrine');assert.equal(await page.locator('dialog').count(),0);
   const image=page.locator('#reader-content img');await image.scrollIntoViewIfNeeded();await image.evaluate(e=>e.decode());
   const scroll=await page.locator('#reader-scroll').evaluate(e=>e.scrollTop);await map();assert.equal(await page.locator('[data-map-point]').count(),1);
   await page.goBack();await mode('reader');assert.ok(Math.abs((await page.locator('#reader-scroll').evaluate(e=>e.scrollTop))-scroll)<2);
   await press(page.locator('[data-complete="shrine:shee-vaneer"]'));assert.equal((await progress()).shrines['Shee Vaneer'],true);
   await route();assert.equal(await list.evaluate(e=>e.open),true);assert.ok(Math.abs((await page.locator('#route-scroll').evaluate(e=>e.scrollTop))-y)<2);assert.equal(await shrine.locator('use').getAttribute('href'),'#i-check');
  });
  await check('new-game acquisitions stay in the reader and advance only required progression',async()=>{
   await objective('plateau');await press(page.locator('[data-complete="plateau"]'));assert.equal(await page.locator('#reader-title').innerText(),'Paraglider');assert.equal((await progress()).vessels,1);assert.equal((await progress()).shrines['Oman Au'],true);
   await route();assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-bandanna');
   await objective('bandanna');await press(page.locator('[data-complete="bandanna"]'));await route();assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-kakariko');
   await objective('kakariko');await press(page.locator('[data-complete="kakariko"]'));await route();assert.equal(await page.locator('[data-chapter="2"] .chapter-count').innerText(),'2/2');assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-satori');assert.equal((await progress()).done.horse,undefined);
   await objective('bridle');await press(page.locator('[data-skip="bridle"]'));assert.equal((await progress()).skipped.bridle,true);await route();assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-satori');
   await objective('bandanna');assert.equal(await page.locator('[data-complete="bandanna"]').getAttribute('aria-pressed'),'true');await route();assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-satori');
  });
  await check('material and vessel controls preserve bounded values and reading state',async()=>{
   await objective('climb2');await disclosure('climbing-upgrades');
   const plus=page.locator('[data-material="0"][data-delta="1"]'),minus=page.locator('[data-material="0"][data-delta="-1"]');assert.equal(await minus.isDisabled(),true);
   for(let i=0;i<9;i++)await press(plus);assert.equal(await plus.isDisabled(),true);await press(minus);assert.equal((await progress()).materials[0],8);assert.equal(await page.locator('[data-walkthrough="climbing-upgrades"]').evaluate(e=>e.open),true);
   await route();await press(page.locator('#stamina-open'));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Stamina');
   for(let i=1;i<10;i++)await press(page.locator('[data-vessel="1"]'));assert.equal(await page.locator('[data-vessel="1"]').isDisabled(),true);
   for(let i=0;i<10;i++)await press(page.locator('[data-vessel="-1"]'));assert.equal(await page.locator('[data-vessel="-1"]').isDisabled(),true);
   await page.reload();await mode('reader');assert.equal((await progress()).vessels,0);assert.equal((await progress()).materials[0],8);
  });
  if(process.env.STAGE==='chapters'){assert.deepEqual(errors,[]);return {name,checks,errors};}
  await check('meaningful outcomes persist without advancing reading or awarding unfinished goals',async()=>{
   await objective('gale');await press(page.locator('[data-complete="gale.board"]'));assert.equal((await progress()).milestones['gale.board'],true);assert.ok(!(await progress()).done.gale);
   await disclosure('medoh-terminals');await disclosure('windblight');await press(page.locator('[data-complete="gale.reward"]'));assert.equal((await progress()).done.gale,true);assert.equal((await progress()).milestones['gale.terminals'],true);
   await press(page.locator('[data-complete="gale.reward"]'));assert.equal((await progress()).done.gale,false);assert.equal((await progress()).milestones['gale.board'],true);
   await objective('galeplus');await press(page.locator('[data-complete="galeplus.plateau"]'));assert.ok(!(await progress()).done.galeplus);await press(page.locator('[data-complete="galeplus.reward"]'));assert.equal((await progress()).done.galeplus,true);assert.ok(!(await progress()).done.cycle);
   await objective('cycle');await press(page.locator('[data-complete="cycle.mipha"]'));await disclosure('final-trial');await disclosure('final-water');await page.locator('[data-walkthrough="final-water"] li').last().scrollIntoViewIfNeeded();
   const y=await page.locator('#reader-scroll').evaluate(e=>e.scrollTop);await page.reload();await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Master Cycle Zero');assert.equal((await progress()).milestones['cycle.mipha'],true);assert.ok(!(await progress()).done.cycle);assert.equal(await page.locator('[data-walkthrough="final-water"]').evaluate(e=>e.open),true);assert.ok(Math.abs((await page.locator('#reader-scroll').evaluate(e=>e.scrollTop))-y)<2);
   await page.screenshot({path:path.join(OUT,name+'-milestones.png')});await route();assert.match(await page.locator('#objective-cycle').innerText(),/1\/5/);
  });
  await check('skipping all DLC remains optional after reload, including formerly acquired outcomes',async()=>{
   for(const step of DATA.steps.filter(s=>s.dlc)){await objective(step.id);if(await page.locator('[data-skip]').innerText()==='Restore objective')continue;await press(page.locator('[data-skip]'));}
   await page.reload();await mode('reader');const p=await progress();for(const step of DATA.steps.filter(s=>s.dlc))assert.equal(p.skipped[step.id],true,step.id);
   await route();assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-satori');await objective('cycle');await press(page.locator('[data-skip]'));assert.equal((await progress()).skipped.cycle,false);
  });
  await check('old saved progress migrates combined rewards, skips, shrines and counters',async()=>{
   const legacy={done:{plateau:true,bandanna:true,kakariko:true,satori:true,fairy2:true,rito:true,gale:true,cycle:true},skipped:{horse:true,bridle:true},shrines:{'Oman Au':true,'Ree Dahee':true},materials:{0:5,7:9},vessels:3,dlc:false};
   await page.close();page=await context.newPage();page.setDefaultTimeout(15000);page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(value=>{localStorage.setItem('hyrule-mobility-v1',JSON.stringify(value));localStorage.removeItem('hyrule-mobility-reading-v2');},legacy);await page.goto(BASE);await mode('route');
   assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-camera');assert.equal(await page.locator('.chapter[open]').getAttribute('data-chapter'),'4');assert.equal(await page.locator('[data-chapter="3"] .chapter-count').innerText(),'4/4');
   await objective('cycle');for(const m of DATA.steps.find(s=>s.id==='cycle').milestones)assert.equal(await page.locator(`[data-complete="${m.id}"]`).getAttribute('aria-pressed'),'true');
   await objective('galeplus');assert.equal(await page.locator('[data-complete="galeplus.reward"]').getAttribute('aria-pressed'),'true');await route();await objective('camera');await press(page.locator('[data-complete="camera"]'));const migrated=await progress();assert.equal(migrated.materials[0],5);assert.equal(migrated.materials[7],9);assert.equal(migrated.vessels,3);assert.equal(migrated.shrines['Ree Dahee'],true);assert.equal(migrated.skipped.bridle,true);assert.equal(migrated.done.galeplus,true);assert.equal(migrated.version,2);
   // A previously skipped combined reward splits into two skipped goals.
   await page.close();page=await context.newPage();page.setDefaultTimeout(15000);page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{localStorage.setItem('hyrule-mobility-v1',JSON.stringify({done:{},shrines:{},skipped:{cycle:true},vessels:0}));localStorage.removeItem('hyrule-mobility-reading-v2');});await page.goto(BASE);await mode('route');await objective('galeplus');assert.equal(await page.locator('[data-skip]').innerText(),'Restore objective');await objective('cycle');assert.equal(await page.locator('[data-skip]').innerText(),'Restore objective');
  });
  await check('map exploration, zoom, touch and keyboard keep selected markers in Map',async()=>{
   await route();await map();assert.equal(await page.locator('[data-map-point]').count(),DATA.steps.length);assert.equal(await page.locator('#map-location').innerText(),'Route map');
   const before=await page.evaluate(()=>Terrain.camera());await press(page.locator('[data-zoom="in"]'));assert.ok((await page.evaluate(()=>Terrain.camera())).scale>before.scale);
   await page.locator('#terrain-map').focus();await page.keyboard.press('ArrowRight');assert.notDeepEqual((await page.evaluate(()=>Terrain.camera())).center,before.center);
   if(mobile){const cdp=await context.newCDPSession(page);const points=(...p)=>p.map(([x,y,id])=>({x,y,id,radiusX:2,radiusY:2}));const touch=(type,p=[])=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p});const old=await page.evaluate(()=>Terrain.camera());await touch('touchStart',points([100,300,1],[220,300,2]));await touch('touchMove',points([70,300,1],[250,300,2]));await touch('touchEnd');assert.ok((await page.evaluate(()=>Terrain.camera())).scale>old.scale);await cdp.detach();}
   await press(page.locator('[data-zoom="fit"]'));await page.waitForFunction(()=>!Terrain.inspect().pending);const marker=page.locator('[data-map-point="objective:boots"]');await press(marker);assert.equal(await page.locator('body').getAttribute('data-mode'),'map');assert.equal(await page.locator('#map-selected').innerText(),'Climbing Boots');await press(page.locator('#context-button'));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Climbing Boots');await page.goBack();await mode('map');await press(page.locator('#route-button'));await mode('route');
  });
  await check('completed required route stays complete with optional chapters unfinished',async()=>{
   const done=Object.fromEntries(DATA.steps.filter(s=>!s.optional&&!s.dlc).map(s=>[s.id,true]));await page.close();page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(value=>{localStorage.setItem('hyrule-mobility-v1',JSON.stringify({done:value,shrines:{},vessels:3}));localStorage.removeItem('hyrule-mobility-reading-v2');},done);await page.goto(BASE);await mode('route');
   assert.equal(await page.locator('#route-count').innerText(),'17/17');assert.equal(await page.locator('.objective.is-next').count(),0);assert.equal(await page.locator('.current-chapter').count(),0);await objective('bandanna');assert.equal(await page.locator('[data-complete="bandanna"]').getAttribute('aria-pressed'),'true');await press(page.locator('[data-complete="bandanna"]'));await route();assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-bandanna');
  });
  await check('no overflow, nested dialogs, duplicate navigation or browser errors',async()=>{
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.equal(await page.locator('dialog').count(),0);assert.equal(await page.locator('.view-switch').count(),1);assert.deepEqual(errors,[]);
  });
  return {name,checks,errors};
 }finally{await context.close();}
}
(async()=>{await fs.mkdir(OUT,{recursive:true});const browser=await chromium.launch({channel:'chrome',headless:true});try{const results=[];for(const width of [320,390,1440])results.push(await run(browser,width));await fs.writeFile(path.join(OUT,'report.json'),JSON.stringify({base:BASE,results},null,2));console.log('Playthrough scenarios passed.');}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
