// Real map reference interaction, alignment, density, touch and offline scenarios.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const vm=require('node:vm');
const raw=require('node:fs');
const model=vm.runInNewContext(raw.readFileSync(path.join(__dirname,'../map-data.js'),'utf8')+';MAP_REFERENCES');
const BASE=process.env.BASE_URL||'http://127.0.0.1:8765/';
const OUT=path.resolve(process.env.ARTIFACT_DIR||'test-results/map-reference');
const project=xy=>[(xy[0]+4896)/10016*2504,(4008-xy[1])/8188*2048];
async function run(browser,width){
 const mobile=width<900,context=await browser.newContext({viewport:{width,height:mobile?844:1000},isMobile:mobile,hasTouch:mobile});
 const page=await context.newPage();page.setDefaultTimeout(20000);
 const errors=[],external=[],checks=[],frames=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});page.on('request',r=>{if(!r.url().startsWith(new URL(BASE).origin)&&!r.url().startsWith('data:'))external.push(r.url())});
 const mode=value=>page.waitForFunction(v=>document.body.dataset.mode===v&&!restoring,value);
 const settled=()=>page.waitForFunction(()=>Terrain.inspect().overviewReady&&Terrain.inspect().tilesReady&&!Terrain.inspect().pending);
 const press=l=>mobile?l.tap():l.click();
 const camera=()=>page.evaluate(()=>Terrain.camera());
 async function check(name,work){await work();checks.push(name);console.log(`PASS map ${width}: ${name}`);}
 try{
  await page.goto(new URL('#map',BASE).href);await mode('map');await settled();
  await check('world view is sparse, names stay in Map, and marker targets do not overlap',async()=>{
   const state=await page.evaluate(()=>Terrain.inspect());assert.ok(state.visibleReferences.length>=8);if(mobile)assert.ok(state.visibleReferences.length<=22);
   const refs=page.locator('[data-reference-point]:visible');assert.ok(await refs.count()>0);
   const marker=refs.first(),label=(await marker.getAttribute('aria-label')).replace(' · DLC',''),before=await camera();await press(marker);await settled();assert.equal(await page.locator('#map-selected').innerText(),label);assert.equal(await page.locator('body').getAttribute('data-mode'),'map');assert.deepEqual(await camera(),before);
   const boxes=await refs.evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++)assert.ok(Math.hypot(boxes[i][0]-boxes[j][0],boxes[i][1]-boxes[j][1])>=43.9);
   await page.screenshot({path:path.join(OUT,`world-${width}.png`)});
  });
  await check('progressive density exposes shrines and keeps exact anchors across zoom and pan',async()=>{
   await page.locator('#terrain-map').focus();
   for(let i=0;i<4;i++){await press(page.locator('[data-zoom="in"]'));await settled();frames.push(await page.evaluate(()=>Terrain.inspect().lastDrawMs));}
   await page.keyboard.press('ArrowRight');await settled();
   const rendered=await page.evaluate(()=>{const t=Terrain.inspect();return [...document.querySelectorAll('[data-reference-point]')].filter(n=>!n.hidden).map(n=>{const a=t.references.find(p=>p.id===n.dataset.referencePoint),r=n.getBoundingClientRect();return {id:a.id,anchor:a.screen,target:[r.x+r.width/2,r.y+r.height/2]}})});
   assert.ok(rendered.length>0);for(const r of rendered)assert.ok(Math.hypot(r.anchor[0]-r.target[0],r.anchor[1]-r.target[1])<.1);
   assert.ok(await page.locator('.reference-pin.type-shrine:visible').count()>0);
   await page.screenshot({path:path.join(OUT,`regional-${width}.png`)});
  });
  await check('a reference shrine reader returns to the original objective map and reading position',async()=>{
   await page.goto(new URL('?contextcase=bandanna#objective/bandanna',BASE).href);await mode('reader');
   const walk=page.locator('[data-walkthrough="ree-dahee"]');if(!await walk.evaluate(e=>e.open))await press(walk.locator(':scope > summary'));
   await walk.locator('.walk-scene').scrollIntoViewIfNeeded();const y=await page.locator('#reader-scroll').evaluate(e=>e.scrollTop);
   await press(page.locator('#context-button'));await mode('map');await settled();await page.locator('#terrain-map').focus();await page.keyboard.press('ArrowRight');await settled();
   const shrine=page.locator('[data-reference-point="ref:Dungeon045"]');assert.equal(await shrine.isVisible(),true);const before=await camera();await press(shrine);
   assert.equal(await page.locator('#map-location').innerText(),'Climber’s Bandanna');assert.equal(await page.locator('[data-map-point="objective:bandanna"]').evaluate(e=>e.classList.contains('current')),true);
   await press(page.locator('#context-button'));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Ha Dahamar Shrine');await press(page.locator('#context-button'));await mode('map');await settled();assert.deepEqual(await camera(),before);assert.equal(await shrine.getAttribute('aria-pressed'),'true');
   await press(page.locator('[data-map-point="objective:bandanna"]'));await press(page.locator('#context-button'));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Climber’s Bandanna');assert.equal(await walk.evaluate(e=>e.open),true);assert.ok(Math.abs((await page.locator('#reader-scroll').evaluate(e=>e.scrollTop))-y)<2);
  });
  // Deliberately cover both edges of Hyrule, every symbol type and DLC/native readers.
  const ids=['Dungeon118','Dungeon134','Tower07','FaronHatago000','Rito','HyruleCastle','Dungeon007','Dungeon044','Dungeon047','Dungeon128'];
  await check('edge shrines, towers, stables, settlements and native walkthroughs select accurately',async()=>{
   for(const sourceId of ids){
    const point=model.points.find(p=>p.sourceId===sourceId);assert.ok(point);
    // Seed a saved camera, then use the real marker and Read/Map controls.
    await page.addInitScript(({center,id})=>{if(new URL(location.href).searchParams.get('refcase')!==id||sessionStorage.getItem('seeded:'+id))return;sessionStorage.setItem('seeded:'+id,'1');localStorage.setItem('hyrule-mobility-v1',JSON.stringify({version:2,done:{},shrines:{}}));localStorage.setItem('hyrule-mobility-reading-v2',JSON.stringify({chapters:['2'],nav:{mode:'map',mapKey:'route'},cameras:{route:{center,scale:8}}}));},{center:project(point.xy),id:sourceId});
    await page.goto(new URL('?refcase='+sourceId,BASE).href);await mode('map');await settled();
    const marker=page.locator(`[data-reference-point="${point.id}"]`);assert.equal(await marker.isVisible(),true,point.name);
    const before=await camera();await press(marker);await settled();assert.equal(await page.locator('#map-selected').innerText(),point.name);assert.deepEqual(await camera(),before);assert.equal(await page.locator('body').getAttribute('data-mode'),'map');
    if(point.walkthrough){
     assert.equal(await page.locator('#context-button span').innerText(),'Read');await press(page.locator('#context-button'));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),point.name);
     await page.locator('#reader-scroll').evaluate(e=>e.scrollTop=e.scrollHeight);await page.reload();await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),point.name);
     await press(page.locator('#context-button'));await mode('map');await settled();assert.deepEqual(await camera(),before);assert.equal(await marker.getAttribute('aria-pressed'),'true');
     await press(page.locator('#context-button'));await mode('reader');await page.goBack();await mode('map');await settled();assert.deepEqual(await camera(),before);
    }
   }
  });
  await check('dragging a reference pans without selecting; mobile pinch retains the map context',async()=>{
   const marker=page.locator('[data-reference-point="ref:Dungeon128"]'),r=await marker.boundingBox(),before=await camera(),selected=await page.locator('#map-selected').innerText();
   if(mobile){
    const cdp=await context.newCDPSession(page);const points=(...p)=>p.map(([x,y,id])=>({x,y,id,radiusX:2,radiusY:2}));const send=(type,touchPoints=[])=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
    await send('touchStart',points([r.x+22,r.y+22,1]));await send('touchMove',points([r.x+72,r.y+52,1]));await send('touchEnd');await settled();assert.notDeepEqual((await camera()).center,before.center);assert.equal(await page.locator('#map-selected').innerText(),selected);
    const old=(await camera()).scale;await send('touchStart',points([90,320,1],[230,320,2]));await send('touchMove',points([115,320,1],[205,320,2]));await send('touchEnd');await settled();assert.ok((await camera()).scale<old);await cdp.detach();
   }else{await page.mouse.move(r.x+22,r.y+22);await page.mouse.down();await page.mouse.move(r.x+72,r.y+52,{steps:5});await page.mouse.up();await settled();assert.notDeepEqual((await camera()).center,before.center);assert.equal(await page.locator('#map-selected').innerText(),selected);}
   assert.equal(await page.locator('body').getAttribute('data-mode'),'map');
  });
  await check('references, names, icons and native reader/map history remain available offline',async()=>{
   await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));});
   const before=await camera();await context.setOffline(true);await page.reload();await mode('map');await settled();assert.deepEqual(await camera(),before);assert.equal(await page.locator('#map-selected').innerText(),'Kiah Toza Shrine');
   await page.locator('.reference-pin:not([hidden]) img').evaluateAll(ns=>Promise.all(ns.map(i=>i.decode())));await press(page.locator('#context-button'));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Kiah Toza Shrine');await press(page.locator('#context-button'));await mode('map');await settled();assert.deepEqual(await camera(),before);
   await page.screenshot({path:path.join(OUT,`offline-${width}.png`)});await context.setOffline(false);
   assert.ok(Math.max(...frames)<50,`Slow steady draw: ${frames}`);assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  });
  await check('the stamina map uses the same sparse world hierarchy and returns to its reader',async()=>{
   await page.goto(new URL('?staminacase=1#stamina/',BASE).href);await mode('reader');await press(page.locator('#context-button'));await mode('map');await settled();
   assert.ok((await page.evaluate(()=>Terrain.inspect())).visibleReferences.length>=8);if(mobile)assert.ok(await page.locator('[data-map-point]:visible').count()<=1);
   await press(page.locator('#context-button'));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),'Stamina');assert.deepEqual(errors,[]);
  });
  return {width,checks,errors,drawMs:frames};
 }finally{await context.close();}
}
(async()=>{await fs.mkdir(OUT,{recursive:true});const browser=await chromium.launch({channel:'chrome',headless:true});try{const results=[];for(const width of [320,390,1440])results.push(await run(browser,width));await fs.writeFile(path.join(OUT,'report.json'),JSON.stringify({base:BASE,results},null,2));}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
