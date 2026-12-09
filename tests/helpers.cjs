const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const BASE=process.env.BASE_URL||'http://127.0.0.1:8765/';
const KEY='hyrule-mobility-v1',READING='hyrule-mobility-reading-v2';
async function fixture(browser,width,offline=false){
 const mobile=width<900,context=await browser.newContext({viewport:{width,height:mobile?844:1000},isMobile:mobile,hasTouch:mobile,serviceWorkers:offline?'allow':'block'}),page=await context.newPage();page.setDefaultTimeout(15000);
 const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});page.on('request',r=>{if(!r.url().startsWith(new URL(BASE).origin)&&!r.url().startsWith('data:'))external.push(r.url())});
 const mode=value=>page.waitForFunction(v=>document.body.dataset.mode===v&&!restoring,value);
 const settled=()=>page.waitForFunction(()=>Terrain.inspect().overviewReady&&Terrain.inspect().tilesReady&&!Terrain.inspect().pending);
 const press=l=>mobile?l.tap():l.click();
 const scroll=()=>page.locator('#reader-scroll').evaluate(e=>e.scrollTop);
 const title=()=>page.locator('#reader-title').innerText();
 async function close(){await press(page.locator('#dismiss-button'));await page.waitForFunction(()=>!restoring);}
 async function root(tab='route'){while(await page.locator('#context-nav').isVisible())await close();if(await page.locator('body').getAttribute('data-mode')!==tab){await press(page.locator(tab==='map'?'#world-button':'#'+tab+'-button'));await mode(tab);}}
 async function objective(id){await root();const phase=await page.evaluate(id=>stepById(id).phase,id),el=page.locator(`[data-chapter="${phase}"]`);if(!await el.evaluate(e=>e.open))await press(el.locator(':scope > summary'));await press(page.locator('#objective-'+id));await mode('reader');}
 async function follow(selector){const el=page.locator('#reader-content '+selector).first();await el.scrollIntoViewIfNeeded();const y=await scroll();await press(el);await page.waitForFunction(()=>!restoring);return y;}
 async function backTo(expected,y,method='footer'){if(method==='browser')await page.goBack();else if(method==='escape')await page.keyboard.press('Escape');else if(method==='header')await press(page.locator('#reader-close'));else await close();await mode('reader');assert.equal(await title(),expected);if(y!==undefined)assert.ok(Math.abs((await scroll())-y)<2,`Scroll lost in ${expected}: ${await scroll()} vs ${y}`);}
 async function map(){await press(page.locator('#context-button'));await mode('map');await settled();}
 async function goto(hash='',query='case'){assert.equal((await page.goto(new URL('?'+query+'#'+hash,BASE).href)).status(),200);await page.waitForFunction(()=>!restoring);}
 async function shot(name){const folder=path.resolve(process.env.ARTIFACT_DIR||'test-results/current');await fs.mkdir(folder,{recursive:true});await page.screenshot({path:path.join(folder,`${name}-${page.viewportSize().width}.png`)});}
 async function check(name,work){await work();console.log(`PASS ${width}px: ${name}`);}
 return {context,page,errors,external,mobile,mode,settled,press,scroll,title,close,root,objective,follow,backTo,map,goto,shot,check};
}
async function suite(run){const b=await chromium.launch({channel:'chrome',headless:true});try{for(const width of (process.env.WIDTHS||'320,390,1440').split(',').map(Number))await run(b,width);}finally{await b.close();}}
module.exports={fixture,suite,assert,BASE,KEY,READING};
