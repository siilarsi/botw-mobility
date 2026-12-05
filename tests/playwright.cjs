// Development-only checks. The deployed page has no dependencies.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:8765/';
const artifacts = path.resolve(process.env.ARTIFACT_DIR || 'test-results');
const KEY = 'hyrule-mobility-v1';

async function run(browser, mobile) {
  const name = mobile ? 'mobile' : 'desktop';
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
    isMobile: mobile, hasTouch: mobile, acceptDownloads: true,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('requestfailed', request => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
  const results = [];
  async function check(label, fn) { await fn(); results.push(label); console.log(`PASS ${name}: ${label}`); }
  async function activate(locator) { if (mobile) await locator.tap(); else await locator.click(); }
  async function tab(id) {
    await activate(page.locator(`[data-tab="${id}"]`));
    assert.equal(await page.locator(`#view-${id}`).isVisible(), true);
    assert.equal(await page.locator(`[data-tab="${id}"]`).getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('.view:visible').count(), 1);
  }
  async function text(selector, expected) {
    await page.waitForFunction(({selector, expected}) => document.querySelector(selector)?.textContent === expected, {selector, expected});
  }
  async function persisted() { return page.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY); }
  async function importJSON(value) {
    const chooser = page.waitForEvent('filechooser');
    await activate(page.locator('#import'));
    await (await chooser).setFiles({ name: 'progress.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(value)) });
  }
  async function reset() {
    page.once('dialog', dialog => dialog.accept());
    await activate(page.locator('#reset'));
    await text('#stat-route', '0 / 20');
  }
  function box() { return page.locator('#svg-full').getAttribute('viewBox'); }
  try {
    const response = await page.goto(baseURL);
    assert.equal(response.status(), 200);
    await check('initial render and responsive layout', async () => {
      await text('#stat-route', '0 / 20');
      assert.equal(await page.locator('.step').count(), 20);
      assert.equal(await page.locator('#side-map').isVisible(), !mobile);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.screenshot({path: path.join(artifacts, `${name}-route.png`), fullPage: true});
    });
    await check('tabs, navigation and keyboard tab controls', async () => {
      for (const id of ['map','stamina','supplies','route']) await tab(id);
      await page.locator('[data-tab="route"]').focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('#view-map').isVisible(), true);
      await page.keyboard.press('End');
      assert.equal(await page.locator('#view-supplies').isVisible(), true);
      await page.keyboard.press('Home');
      assert.equal(await page.locator('#view-route').isVisible(), true);
      assert.equal(await page.locator('.tab[tabindex="0"]').count(), 1);
    });
    await check('expand/collapse, next objective and stable selected objective', async () => {
      await activate(page.locator('#step-plateau summary'));
      assert.equal(await page.locator('#step-plateau').getAttribute('open'), '');
      await activate(page.locator('#step-plateau summary'));
      assert.equal(await page.locator('#step-plateau').getAttribute('open'), null);
      await activate(page.locator('#next-btn'));
      assert.equal(await page.locator('#step-plateau').getAttribute('open'), '');
      await activate(page.locator('#step-bandanna summary'));
      await activate(page.locator('#step-plateau [data-locate]'));
      await page.waitForFunction(() => document.querySelector('#mapcard-full h3').textContent.includes('Paraglider'));
      assert.equal(await page.locator('#pins-full [data-id="plateau"]').getAttribute('class').then(x=>x.includes('current')), true);
      await activate(page.locator('#mapcard-full [data-open]'));
      assert.equal(await page.locator('#view-route').isVisible(), true);
    });
    await check('completion, automatic shrine/vessel tracking and route filters', async () => {
      await activate(page.locator('[data-done="plateau"]'));
      await text('#stat-route','1 / 20'); await text('#stat-shrines','4 / 40'); await text('#stat-stamina','1.2');
      assert.equal(await page.locator('#next-title').innerText(), 'Climber’s Bandanna');
      await activate(page.locator('#hide-done'));
      assert.equal(await page.locator('#step-plateau').count(), 0);
      await activate(page.locator('#hide-done'));
      await activate(page.locator('#core-only'));
      assert.equal(await page.locator('#route-list .tag').count(), 0);
      await activate(page.locator('#core-only'));
    });
    await check('DLC toggle, marker visibility and persistence', async () => {
      await activate(page.locator('#dlc')); await text('#stat-route','1 / 25');
      assert.equal(await page.locator('#step-cycle').count(), 1);
      await page.reload(); await text('#stat-route','1 / 25');
      assert.equal(await page.locator('#dlc').isChecked(), true);
      await activate(page.locator('#dlc')); await text('#stat-route','1 / 20');
      assert.equal(await page.locator('#step-cycle').count(), 0);
      assert.equal(await page.locator('#pins-full [data-id="cycle"]').count(), 0);
    });
    await check('map markers, zoom, reset, wheel, drag and marker keyboard activation', async () => {
      await tab('map');
      await activate(page.locator('#frame-full [data-zoom="home"]'));
      const initial = await box(); assert.equal(initial,'0 0 1000 800');
      await activate(page.locator('#frame-full [data-zoom="in"]'));
      assert.ok(Number((await box()).split(' ')[2]) < 1000);
      await activate(page.locator('#frame-full [data-zoom="out"]'));
      assert.ok(Number((await box()).split(' ')[2]) > 720);
      await activate(page.locator('#frame-full [data-zoom="home"]'));
      await activate(page.locator('#pins-full [data-id="bandanna"]'));
      assert.equal(await page.locator('#mapcard-full h3').innerText(),'Climber’s Bandanna');
      const marker=page.locator('#pins-full [data-id="horse"]');
      await marker.focus(); await marker.press('Enter');
      assert.ok((await page.locator('#mapcard-full h3').innerText()).includes('horse'));
      await page.locator('#svg-full').scrollIntoViewIfNeeded();
      const bounds=await page.locator('#svg-full').boundingBox();
      await page.mouse.move(bounds.x+bounds.width*.5,bounds.y+bounds.height*.5);
      await page.mouse.wheel(0,-120);
      await page.waitForFunction(() => +document.querySelector('#svg-full').getAttribute('viewBox').split(' ')[2]<1000);
      const before=await box();
      await page.mouse.move(bounds.x+bounds.width*.5,bounds.y+bounds.height*.5);
      await page.mouse.down();
      await page.mouse.move(bounds.x+bounds.width*.6,bounds.y+bounds.height*.6,{steps:10});
      // Continue outside the SVG: pointer capture keeps the map moving.
      await page.mouse.move(bounds.x+bounds.width+15,bounds.y+bounds.height*.6,{steps:5});
      await page.mouse.up();
      assert.notEqual(await box(), before);
      await activate(page.locator('#frame-full [data-zoom="home"]'));
      assert.equal(await box(),initial);
    });
    if(mobile) await check('touch drag and two-finger pinch zoom', async () => {
      await page.locator('#svg-full').scrollIntoViewIfNeeded();
      const b=await page.locator('#svg-full').boundingBox();
      const cdp=await context.newCDPSession(page);
      const cx=b.x+b.width*.5,cy=b.y+b.height*.5;
      const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y,id])=>({x,y,id,radiusX:2,radiusY:2}))});
      const before=await box();
      await touch('touchStart',[[cx,cy,1]]);
      await touch('touchMove',[[cx+35,cy+25,1]]);
      await touch('touchEnd',[]);
      assert.notEqual(await box(),before);
      await activate(page.locator('#frame-full [data-zoom="home"]'));
      await touch('touchStart',[[cx-35,cy,1],[cx+35,cy,2]]);
      await touch('touchMove',[[cx-70,cy,1],[cx+70,cy,2]]);
      await touch('touchEnd',[]);
      assert.ok(Number((await box()).split(' ')[2])<1000);
      await cdp.detach();
      await activate(page.locator('#frame-full [data-zoom="home"]'));
    });
    await check('shrine/completed map pins and map completion tracking', async () => {
      await activate(page.locator('#full-map [data-complete-pins]'));
      assert.equal(await page.locator('#pins-full [data-id="plateau"]').count(),0);
      await activate(page.locator('#full-map [data-complete-pins]'));
      assert.equal(await page.locator('#pins-full [data-id="plateau"]').count(),1);
      await activate(page.locator('#full-map [data-shrine-pins]'));
      assert.equal(await page.locator('#pins-full [data-kind="shrine"]').count(),41);
      await activate(page.locator('#pins-full [data-id="shrine:Shee Venath"]'));
      await activate(page.locator('#mapcard-full [data-shrine-select="Ree Dahee"]'));
      assert.equal(await page.locator('#mapcard-full h3').innerText(),'Ree Dahee Shrine');
      await activate(page.locator('#mapcard-full [data-shrine-done]'));
      await text('#stat-shrines','5 / 40');
      await activate(page.locator('#mapcard-full [data-shrine-done]'));
      await text('#stat-shrines','4 / 40');
      await activate(page.locator('#full-map [data-shrine-pins]'));
      await page.screenshot({path:path.join(artifacts,`${name}-map.png`),fullPage:true});
    });
    await check('stamina bounds, shrine search and cleared filter', async () => {
      await tab('stamina');
      await activate(page.locator('#vessel-plus')); await text('#stat-stamina','1.4');
      await activate(page.locator('#vessel-minus')); await text('#stat-stamina','1.2');
      await activate(page.locator('#vessel-minus')); await text('#stat-stamina','1.0');
      assert.equal(await page.locator('#vessel-minus').isDisabled(),true);
      for(let i=0;i<10;i++) await activate(page.locator('#vessel-plus'));
      assert.equal(await page.locator('#vessel-plus').isDisabled(),true); await text('#stat-stamina','3.0');
      await page.locator('#shrine-search').fill('Ree Dahee');
      assert.equal(await page.locator('#shrine-list input').count(),1);
      await activate(page.locator('#shrine-list input')); await text('#stat-shrines','5 / 40');
      await activate(page.locator('#shrine-hide'));
      assert.equal(await page.locator('#shrine-list input').count(),0);
      await activate(page.locator('#shrine-hide'));
      assert.equal(await page.locator('#shrine-list input').count(),1);
      await page.locator('#shrine-search').fill('no such shrine');
      assert.equal(await page.locator('#shrine-list input').count(),0);
      await page.locator('#shrine-search').fill('');
    });
    await check('material counters, lower and upper bounds', async () => {
      await tab('supplies');
      const plus=()=>page.locator('[data-m="0"][data-delta="1"]');
      const minus=()=>page.locator('[data-m="0"][data-delta="-1"]');
      assert.equal(await minus().isDisabled(),true);
      for(let i=0;i<9;i++) await activate(plus());
      assert.equal(await plus().isDisabled(),true);
      assert.equal(await page.locator('.counter').first().innerText().then(x=>x.includes('9/9')),true);
      await activate(minus());
      assert.equal((await persisted()).materials[0],8);
    });
    await check('localStorage reload and export/import round trip', async () => {
      const before=await persisted();
      await page.reload(); assert.deepEqual(await persisted(),before);
      const download=page.waitForEvent('download'); await activate(page.locator('#export'));
      const file=await download; assert.equal(file.suggestedFilename(),'hyrule-mobility-progress.json');
      const destination=path.join(artifacts,`${name}-progress.json`);await file.saveAs(destination);
      const exported=JSON.parse(await fs.readFile(destination,'utf8')); assert.deepEqual(exported,before);
      await reset(); await text('#stat-stamina','1.0'); await text('#stat-shrines','0 / 40');
      const chooser=page.waitForEvent('filechooser');await activate(page.locator('#import'));await (await chooser).setFiles(destination);
      await text('#stat-stamina','3.0'); await text('#stat-shrines','5 / 40');await text('#stat-route','1 / 20');
      assert.deepEqual(await persisted(),exported);
      await page.reload(); assert.deepEqual(await persisted(),exported);
    });
    await check('invalid import rejected without changing progress', async () => {
      const before=await persisted();
      for(const value of [{done:null,shrines:{}},{done:[],shrines:{}},{done:{},shrines:{},materials:{0:'<img src=x onerror=alert(1)>'}},{done:{},shrines:{},vessels:'NaN'}]){
        const dialog=page.waitForEvent('dialog');
        await importJSON(value);
        const alert=await dialog; assert.equal(alert.message(),'This is not a valid progress export.');await alert.accept();
        assert.deepEqual(await persisted(),before);
      }
      // Cancelling the file picker must leave progress intact.
      await page.locator('#import-file').setInputFiles([]);
      assert.deepEqual(await persisted(),before);
    });
    await check('malformed localStorage recovers and unavailable storage stays usable', async () => {
      for(const value of ['{broken',JSON.stringify({done:null,shrines:{}}),JSON.stringify({done:{},shrines:[],materials:{}})]){
        await page.evaluate(({key,value})=>localStorage.setItem(key,value),{key:KEY,value});
        await page.reload();await text('#stat-route','0 / 20');assert.equal(await page.locator('.step').count(),20);
      }
      const denied=await context.newPage();
      denied.on('pageerror',e=>errors.push(e.message));
      await denied.addInitScript(()=>{Storage.prototype.getItem=Storage.prototype.setItem=()=>{throw new DOMException('Denied','SecurityError')}});
      await denied.goto(baseURL);
      assert.equal(await denied.locator('#save-status').innerText(),'Storage unavailable · export progress');
      await denied.locator('#next-btn').click();await denied.locator('[data-done="plateau"]').click();
      assert.equal(await denied.locator('#stat-route').innerText(),'1 / 20');
      await denied.close();
    });
    await check('resource paths and no browser console errors', async () => {
      const resources=await page.locator('[src],link[href]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('src')||n.getAttribute('href')));
      assert.ok(resources.every(url=>url.startsWith('data:')||!url.startsWith('/')));
      assert.deepEqual(errors,[]);
    });
    return {name,viewport:mobile?'390x844 touch':'1440x1000',passed:results.length,checks:results,consoleErrors:errors};
  } catch(error) {
    await page.screenshot({path:path.join(artifacts,`${name}-failure.png`),fullPage:true}).catch(()=>{});
    throw new Error(`${name}: ${error.stack}\nBrowser errors: ${JSON.stringify(errors)}`);
  } finally { await context.close(); }
}
(async()=>{
  await fs.mkdir(artifacts,{recursive:true});
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',headless:true});
  try{
    const reports=[];
    for(const mobile of [false,true])reports.push(await run(browser,mobile));
    await fs.writeFile(path.join(artifacts,'report.json'),JSON.stringify({baseURL,testedAt:new Date().toISOString(),reports},null,2)+'\n');
    console.log(`All ${reports.reduce((n,r)=>n+r.passed,0)} checks passed: ${baseURL}`);
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
