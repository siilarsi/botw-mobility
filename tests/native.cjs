// Coverage of the complete shared content model, with real chapter shrine entry.
const {fixture,suite,assert}=require('./helpers.cjs');
suite(async(browser,width)=>{const f=await fixture(browser,width),{page,context,press,mode,check,goto,close,shot}=f;try{
 await goto();await mode('route');
 await check('all 42 chapter shrine solutions enter and dismiss through the same reader',async()=>{
  const shrines=await page.evaluate(()=>DATA.shrines);
  for(const s of shrines){const chapter=page.locator(`[data-chapter="${s.phase}"]`);if(!await chapter.evaluate(e=>e.open))await press(chapter.locator(':scope > summary'));const list=chapter.locator('[data-shrine-list]');if(!await list.evaluate(e=>e.open))await press(list.locator(':scope > summary'));const trigger=chapter.locator(`[data-open="shrine:${s.walkthrough}"]`);await trigger.scrollIntoViewIfNeeded();const y=await page.locator('#route-scroll').evaluate(e=>e.scrollTop);await press(trigger);await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),s.name+' Shrine');assert.ok((await page.locator('#reader-content').innerText()).length>100);await close();await mode('route');assert.equal(await list.evaluate(e=>e.open),true);assert.ok(Math.abs((await page.locator('#route-scroll').evaluate(e=>e.scrollTop))-y)<2);}
 });
 await check('all 93 walkthroughs and 51 references render with valid inline destinations',async()=>{
  const refs=await page.evaluate(()=>[...Object.keys(WALKTHROUGHS).map(walkRef),...Object.keys(REFERENCE_DATA.entries).map(id=>({kind:'reference',id}))]);
  for(const ref of refs){await page.evaluate(ref=>openReader(ref),ref);await mode('reader');const text=await page.locator('#reader-content').innerText();assert.ok(text.length>80,ref.id);assert.ok(!text.includes('[['),`Unparsed link ${ref.id}`);assert.equal(await page.locator('.native-walkthrough').count(),0);assert.equal(await page.locator('#reader-scroll').evaluate(e=>e.scrollWidth>e.clientWidth),false,ref.id);
   const invalid=await page.locator('#reader-content [data-open]').evaluateAll(ns=>ns.filter(n=>{const [kind,id]=n.dataset.open.split(':');return !validRef({kind,id})}).map(n=>n.dataset.open));assert.deepEqual(invalid,[],ref.id);
   for(const img of await page.locator('#reader-content img,.reward-art img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());assert.ok(await img.evaluate(e=>e.naturalWidth)>0);}
   await close();await mode('route');
  }
  await page.evaluate(()=>openReader({kind:'shrine',id:'shee-vaneer'}));await mode('reader');await shot('shrine');await close();await mode('route');assert.deepEqual(f.errors,[]);assert.deepEqual(f.external,[]);
 });
}finally{await context.close();}}).catch(e=>{console.error(e);process.exit(1)});
