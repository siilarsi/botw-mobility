// Development only. Run against a local server or set BASE_URL to production.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const BASE=process.env.BASE_URL||'http://127.0.0.1:8765/';
const OUT=path.resolve(process.env.ARTIFACT_DIR||'test-results');
const KEY='hyrule-mobility-v1';
const legacy={done:{plateau:true,bandanna:true},shrines:{'Oman Au':true,'Ja Baij':true,'Owa Daim':true,'Keh Namut':true,'Ree Dahee':true},vessels:3,materials:{0:5,7:9},dlc:false,hideDone:true,coreOnly:true};
async function run(browser,mobile){
  const name=mobile?'mobile':'desktop';
  const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  const page=await context.newPage();page.setDefaultTimeout(10000);
  const errors=[],checks=[],terrainRequests=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
  page.on('requestfailed',request=>errors.push(`${request.url()}: ${request.failure()?.errorText}`));
  page.on('response',response=>{if(response.status()>=400)errors.push(`${response.status()} ${response.url()}`);if(/assets\/map\/\d/.test(response.url()))terrainRequests.push(response.url())});
  const activate=locator=>mobile?locator.tap():locator.click();
  const visibleBody=id=>mobile?page.locator(`#objective-${id} .objective-body`):page.locator('#desktop-detail .objective-body');
  const stored=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);
  async function check(label,work){await work();checks.push(label);console.log(`PASS ${name}: ${label}`)}
  async function tab(name){await activate(page.getByRole('tab',{name,exact:true}));await page.waitForFunction(name=>!document.querySelector(`#${name.toLowerCase()}-view`).hidden,name)}
  async function objective(id){await tab('Guide');if(!await page.locator(`#objective-${id}`).evaluate(e=>e.open))await activate(page.locator(`#objective-${id} > summary`));await page.waitForFunction(id=>document.querySelector(`#objective-${id}`).open&&selected===id,id)}
  async function stamina(){await activate(page.locator('#stamina-open'));assert.equal(await page.locator('#stamina-dialog').evaluate(e=>e.open),true)}
  const mapState=()=>page.evaluate(()=>({center:[...center],scale:mapScale}));
  try{
    const response=await page.goto(BASE);assert.equal(response.status(),200);await page.evaluate(()=>document.fonts.ready);
    await check('compact Guide, progressive disclosure and two primary views',async()=>{
      assert.equal(await page.getByRole('tab').count(),2);
      assert.equal(await page.locator('.objective').count(),25);
      assert.equal(await page.locator('.objective[open]').count(),0);
      assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-plateau');
      assert.equal(await page.locator('#route-count').innerText(),'0 / 25');
      const copy=await page.locator('body').innerText();
      for(const absent of ['Progress saved locally','Tap to expand','Core only','Include Expansion Pass','Export progress','Import progress','Drag to pan','Pinch to zoom'])assert.ok(!copy.includes(absent));
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await page.locator('#desktop-detail').isVisible(),!mobile);
      await page.screenshot({path:path.join(OUT,`${name}-guide.png`)});
      await objective('plateau');assert.equal(await visibleBody('plateau').isVisible(),true);
      await objective('bandanna');assert.equal(await page.locator('#objective-plateau').evaluate(e=>e.open),false);
      await page.screenshot({path:path.join(OUT,`${name}-objective.png`)});
    });
    await check('acquisition, automatic shrine/vessel tracking and undo',async()=>{
      await objective('plateau');await activate(visibleBody('plateau').locator('[data-obtain="plateau"]'));
      assert.equal(await page.locator('#route-count').innerText(),'1 / 25');assert.equal(await page.locator('#objective-plateau .order').innerText(),'01');assert.equal(await page.locator('#objective-plateau .row-status').count(),1);
      assert.equal(await page.locator('#wheel-count').innerText(),'1.2');
      assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-bandanna');
      const progress=await stored();assert.equal(Object.values(progress.shrines).filter(Boolean).length,4);assert.equal(progress.vessels,1);
      // Reopening an acquired row makes undo available.
      await objective('plateau');await activate(visibleBody('plateau').locator('[data-obtain="plateau"]'));
      assert.equal(await page.locator('#route-count').innerText(),'0 / 25');
      assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-plateau');
      await objective('plateau');await activate(visibleBody('plateau').locator('[data-obtain="plateau"]'));
    });
    await check('DLC integrated into route; skip, restore and saved completion',async()=>{
      assert.equal(await page.locator('.objective .dlc').count(),5);
      await objective('bridle');await activate(visibleBody('bridle').locator('[data-skip="bridle"]'));
      assert.equal((await stored()).skipped.bridle,true);
      assert.equal(await page.locator('#objective-bridle').getAttribute('class').then(x=>x.includes('is-skipped')),true);
      await page.reload();assert.equal((await stored()).skipped.bridle,true);
      await objective('bridle');await activate(visibleBody('bridle').locator('[data-skip="bridle"]'));
      assert.equal((await stored()).skipped.bridle,false);
      await objective('bridle');await activate(visibleBody('bridle').locator('[data-obtain="bridle"]'));
      assert.equal((await stored()).done.bridle,true);assert.equal((await stored()).skipped.bridle,undefined);
    });
    await check('Guide/Map tabs, keyboard navigation and preserved Guide scroll',async()=>{
      await page.locator('#objective-zora > summary').scrollIntoViewIfNeeded();
      const y=await page.evaluate(()=>scrollY);assert.ok(y>300);
      await tab('Map');assert.equal(await page.locator('#guide-view').isVisible(),false);
      await tab('Guide');assert.ok(Math.abs((await page.evaluate(()=>scrollY))-y)<2);
      await page.locator('#guide-tab').focus();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#map-view').isVisible(),true);
      await page.keyboard.press('Home');assert.equal(await page.locator('#guide-view').isVisible(),true);
      assert.equal(await page.locator('[role="tab"][tabindex="0"]').count(),1);
    });
    await check('Locate focuses the exact objective and terrain loads under the repository path',async()=>{
      await objective('fairy2');await activate(visibleBody('fairy2').locator('[data-locate="fairy2"]'));
      await page.waitForFunction(()=>view==='map'&&mapFrame===0&&tiles.size>0&&[...tiles.values()].every(t=>t.ready));
      assert.equal(await page.locator('#map-location').innerText(),'Piper Ridge · Tabantha');
      assert.equal(await page.locator('[data-map-objective="fairy2"]').isVisible(),true);
      const center=await page.locator('[data-map-objective="fairy2"]').boundingBox();
      assert.ok(center.x>0&&center.x< (mobile?390:1440));
      const coordinates=await page.evaluate(()=>DATA.steps.find(s=>s.id==='fairy2').xy);assert.deepEqual(coordinates,[-3538.73,746.06]);
      assert.ok(terrainRequests.length>0);assert.ok(terrainRequests.every(url=>url.startsWith(new URL('assets/map/',BASE).href)));
      await page.screenshot({path:path.join(OUT,`${name}-map-detail.png`)});
    });
    await check('map zoom buttons, wheel, keyboard and constrained panning',async()=>{
      const before=await mapState();await activate(page.locator('[data-zoom="in"]'));assert.ok((await mapState()).scale>before.scale);
      await activate(page.locator('[data-zoom="out"]'));assert.ok(Math.abs((await mapState()).scale-before.scale)<.001);
      await page.mouse.move(mobile?180:700,300);await page.mouse.wheel(0,-150);
      await page.waitForFunction(scale=>mapScale>scale,before.scale);
      const map=page.locator('#terrain-map');await map.focus();
      const prior=await mapState();await page.keyboard.press('+');assert.ok((await mapState()).scale>prior.scale);
      await page.keyboard.press('ArrowRight');assert.notDeepEqual((await mapState()).center,prior.center);
      const bounds=await map.boundingBox();const start=await mapState();
      await page.mouse.move(bounds.width*.55,bounds.height*.55);await page.mouse.down();
      await page.mouse.move(bounds.width*.65,bounds.height*.65,{steps:10});await page.mouse.up();
      assert.notDeepEqual((await mapState()).center,start.center);
      // Dragging a pin must pan, not navigate to an objective.
      const pin=page.locator('.map-pin:not([hidden])').first();const pinBox=await pin.boundingBox();
      await page.mouse.move(pinBox.x+22,pinBox.y+22);await page.mouse.down();await page.mouse.move(pinBox.x+70,pinBox.y+65,{steps:8});await page.mouse.up();
      assert.equal(await page.locator('#map-view').isVisible(),true);
      await activate(page.locator('[data-zoom="fit"]'));
      await page.waitForFunction(()=>mapFrame===0&&document.querySelectorAll('.map-pin:not([hidden])').length===25);
      assert.equal(await page.locator('.map-pin:not([hidden])').count(),25);
      await page.screenshot({path:path.join(OUT,`${name}-map-route.png`)});
    });
    if(mobile)await check('touch pan, two-finger pinch and one-finger continuation',async()=>{
      const cdp=await context.newCDPSession(page);const points=(...p)=>p.map(([x,y,id])=>({x,y,id,radiusX:2,radiusY:2}));
      const touch=(type,p=[])=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p});
      const initial=await mapState();
      await touch('touchStart',points([160,300,1],[230,300,2]));
      await touch('touchMove',points([100,300,1],[290,300,2]));
      await touch('touchEnd',points([100,300,1]));
      await touch('touchMove',points([135,330,1]));await touch('touchEnd');
      assert.ok((await mapState()).scale>initial.scale);
      const before=await mapState();
      await touch('touchStart',points([180,350,1]));await touch('touchMove',points([230,395,1]));await touch('touchEnd');
      assert.notDeepEqual((await mapState()).center,before.center);assert.equal(await page.locator('#map-view').isVisible(),true);
      await cdp.detach();await activate(page.locator('[data-zoom="fit"]'));
    });
    await check('every map marker opens its objective, including overlapping anchors',async()=>{
      const ids=await page.locator('.map-pin').evaluateAll(nodes=>nodes.map(n=>n.dataset.mapObjective));
      for(const id of ids){
        await activate(page.locator(`[data-map-objective="${id}"]`));
        await page.waitForFunction(id=>!document.querySelector('#guide-view').hidden&&document.querySelector(`#objective-${id}`).open,id);
        assert.equal(await visibleBody(id).isVisible(),true);
        if(!mobile)assert.equal(await page.locator('#desktop-detail h2').innerText(),await page.locator(`#objective-${id} h3`).innerText());
        await tab('Map');
      }
      await page.locator('[data-map-objective="plateau"]').focus();await page.keyboard.press('Enter');
      await page.waitForFunction(()=>!document.querySelector('#guide-view').hidden);
    });
    await check('material counters live in the objective; bounds and persistence',async()=>{
      await objective('climb2');const body=visibleBody('climb2');
      const plus=()=>body.locator('[data-material="0"][data-delta="1"]');const minus=()=>body.locator('[data-material="0"][data-delta="-1"]');
      assert.equal(await minus().isDisabled(),true);
      for(let i=0;i<9;i++)await activate(plus());assert.equal(await plus().isDisabled(),true);
      assert.equal((await stored()).materials[0],9);await activate(minus());assert.equal((await stored()).materials[0],8);
      await page.screenshot({path:path.join(OUT,`${name}-materials.png`)});
      await page.reload();assert.equal((await stored()).materials[0],8);
      await objective('climb2');assert.equal(await visibleBody('climb2').locator('[data-material-row="0"] output').innerText(),'8 / 9');
    });
    await check('stamina vessels, shrine clearing, bounds and dialog keyboard',async()=>{
      await stamina();
      for(let i=1;i<10;i++)await activate(page.locator('[data-vessel="1"]'));
      assert.equal(await page.locator('[data-vessel="1"]').isDisabled(),true);assert.equal(await page.locator('#wheel-count').innerText(),'3.0');
      for(let i=0;i<10;i++)await activate(page.locator('[data-vessel="-1"]'));
      assert.equal(await page.locator('[data-vessel="-1"]').isDisabled(),true);assert.equal(await page.locator('#wheel-count').innerText(),'1.0');
      await activate(page.locator('.shrine-disclosure summary'));
      const shrine=()=>page.locator('[data-shrine="Ree Dahee"]');await activate(shrine());assert.equal(await shrine().getAttribute('aria-pressed'),'true');
      assert.equal((await stored()).shrines['Ree Dahee'],true);
      await activate(shrine());assert.equal((await stored()).shrines['Ree Dahee'],false);
      await page.keyboard.press('Escape');assert.equal(await page.locator('#stamina-dialog').evaluate(e=>e.open),false);
      await page.reload();assert.equal(await page.locator('#wheel-count').innerText(),'1.0');
    });
    await check('existing saved progress migrates without filter or DLC gating',async()=>{
      await page.evaluate(({key,value})=>localStorage.setItem(key,JSON.stringify(value)),{key:KEY,value:legacy});
      await page.reload();assert.equal(await page.locator('#route-count').innerText(),'2 / 25');assert.equal(await page.locator('#wheel-count').innerText(),'1.6');
      assert.equal(await page.locator('.objective').count(),25);assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-horse');
      await objective('climb2');assert.equal(await visibleBody('climb2').locator('[data-material-row="0"] output').innerText(),'5 / 9');
      await stamina();await activate(page.locator('[data-vessel="1"]'));await page.keyboard.press('Escape');
      const progress=await stored();assert.equal(progress.done.bandanna,true);assert.equal(progress.vessels,4);assert.equal(progress.materials[7],9);assert.equal(progress.shrines['Ree Dahee'],true);
      for(const obsolete of ['dlc','hideDone','coreOnly'])assert.equal(progress[obsolete],undefined);
    });
    await check('returning players resume at the next incomplete objective',async()=>{
      const progress=await page.evaluate(()=>({done:Object.fromEntries(DATA.steps.slice(0,18).map(s=>[s.id,true])),shrines:{},materials:{},vessels:7}));
      await page.evaluate(({key,value})=>localStorage.setItem(key,JSON.stringify(value)),{key:KEY,value:progress});await page.reload();
      await page.waitForFunction(()=>{const box=document.querySelector('.objective.is-next').getBoundingClientRect();return box.top>=0&&box.top<150});
      assert.equal(await page.locator('.objective.is-next').getAttribute('id'),'objective-ravio');
      await page.screenshot({path:path.join(OUT,`${name}-resumed.png`)});
    });
    await check('corrupt progress, malformed counters and unavailable storage stay usable',async()=>{
      for(const value of ['{broken',JSON.stringify({done:null,shrines:{}}),JSON.stringify({done:[],shrines:[]}),JSON.stringify({done:{},shrines:{},materials:{0:'<img onerror=alert(1)>'},vessels:'NaN'})]){
        await page.evaluate(({key,value})=>localStorage.setItem(key,value),{key:KEY,value});await page.reload();
        assert.equal(await page.locator('#route-count').innerText(),'0 / 25');assert.equal(await page.locator('#wheel-count').innerText(),'1.0');
      }
      const denied=await context.newPage();denied.on('pageerror',error=>errors.push(error.message));
      await denied.addInitScript(()=>{Storage.prototype.getItem=Storage.prototype.setItem=()=>{throw new DOMException('Denied','SecurityError')}});
      await denied.goto(BASE);await denied.locator('#objective-plateau > summary').click();
      const action=mobile?denied.locator('#objective-plateau [data-obtain]'):denied.locator('#desktop-detail [data-obtain]');await action.click();
      assert.equal(await denied.locator('#route-count').innerText(),'1 / 25');assert.equal(await denied.locator('#storage-error').isVisible(),true);await denied.close();
    });
    await check('small-phone and landscape layouts, local fonts and credits',async()=>{
      for(const size of [{width:320,height:740},{width:844,height:390}]){
        await page.setViewportSize(size);await page.evaluate(()=>document.fonts.ready);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        await page.screenshot({path:path.join(OUT,`${name}-${size.width}x${size.height}.png`)});
      }
      await page.setViewportSize(mobile?{width:390,height:844}:{width:1440,height:1000});
      const credit=await page.goto(new URL('credits.html',BASE).href);assert.equal(credit.status(),200);
      assert.ok((await page.locator('main').innerText()).includes('Curious Maker'));
      await page.locator('.back-link').click();assert.equal(await page.locator('.objective').count(),25);
    });
    await check('all browser errors absent',async()=>assert.deepEqual(errors,[]));
    return {name,viewport:mobile?'390×844 touch':'1440×1000',passed:checks.length,checks,consoleErrors:errors,terrainRequests:terrainRequests.length};
  }catch(error){await page.screenshot({path:path.join(OUT,`${name}-failure.png`),fullPage:true}).catch(()=>{});throw new Error(`${name}: ${error.stack}\nBrowser errors: ${JSON.stringify(errors)}`)}
  finally{await context.close()}
}
(async()=>{
  await fs.mkdir(OUT,{recursive:true});const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',headless:true});
  try{const reports=[];for(const mobile of [false,true])reports.push(await run(browser,mobile));
    await fs.writeFile(path.join(OUT,'report.json'),JSON.stringify({baseURL:BASE,testedAt:new Date().toISOString(),reports},null,2)+'\n');
    console.log(`All ${reports.reduce((sum,r)=>sum+r.passed,0)} checks passed: ${BASE}`);
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
