const {fixture,suite,assert,READING}=require('./helpers.cjs');
const raw=require('node:fs'),vm=require('node:vm');
const model=vm.runInNewContext(raw.readFileSync(require('node:path').join(__dirname,'../map-data.js'),'utf8')+';MAP_REFERENCES');
const project=xy=>[(xy[0]+4896)/4,(4008-xy[1])/4];
suite(async(browser,width)=>{const f=await fixture(browser,width),{page,context,press,mode,settled,check,goto,shot}=f;const times=[];try{
 await goto('map');await mode('map');await settled();
 await check('world map is sparse, exact reference targets do not overlap, and names stay in Map',async()=>{
  assert.equal(await page.locator('[data-map-point]').count(),0);let t=await page.evaluate(()=>Terrain.inspect());assert.ok(t.visibleReferences.length>=8);if(width<900)assert.ok(t.visibleReferences.length<=22);assert.equal(t.segments.length,0);
  const marker=page.locator('[data-reference-point]:visible').first(),name=(await marker.getAttribute('aria-label')).replace(' · DLC',''),before=await page.evaluate(()=>Terrain.camera());await press(marker);await settled();assert.equal(await page.locator('#map-selected').innerText(),name);assert.deepEqual(await page.evaluate(()=>Terrain.camera()),before);
  const boxes=await page.locator('[data-reference-point]:visible').evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++)assert.ok(Math.hypot(boxes[i][0]-boxes[j][0],boxes[i][1]-boxes[j][1])>=43.9);await shot('world-map');
 });
 await check('zoom exposes shrine detail and retains basemap pixels and exact geographic anchors',async()=>{
  for(let i=0;i<4;i++){await press(page.locator('[data-zoom="in"]'));await settled();times.push(await page.evaluate(()=>Terrain.inspect().lastDrawMs));}
  await page.locator('#terrain-map').focus();await page.keyboard.press('ArrowRight');await settled();assert.ok(await page.locator('.type-shrine:visible').count()>0);
  const distances=await page.locator('[data-reference-point]:visible').evaluateAll(ns=>{const t=Terrain.inspect();return ns.map(n=>{const a=t.references.find(p=>p.id===n.dataset.referencePoint),r=n.getBoundingClientRect();return Math.hypot(a.screen[0]-r.x-r.width/2,a.screen[1]-r.y-r.height/2)})});assert.ok(distances.length);distances.forEach(d=>assert.ok(d<.1));
  assert.ok(await page.locator('#map-canvas').evaluate(c=>{const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data,s=new Set();for(let i=0;i<a.length;i+=64)s.add(a[i]+','+a[i+1]+','+a[i+2]);return s.size})>100);await shot('regional-map');
 });
 await check('edge shrines, towers, stables, settlements and native readers preserve inspection context',async()=>{
  for(const id of ['Dungeon118','Dungeon134','Tower07','Tower02','FaronHatago000','Rito','HyruleCastle','Dungeon007','Dungeon044','Dungeon047','Dungeon128']){
   const p=model.points.find(p=>p.sourceId===id);assert.ok(p);await page.addInitScript(({key,center,id})=>{if(location.search!=='?edge='+id||sessionStorage.getItem('seeded:'+id))return;sessionStorage.setItem('seeded:'+id,'1');localStorage.setItem(key,JSON.stringify({nav:{mode:'map'},cameras:{world:{center,scale:8}}}));},{key:READING,center:project(p.xy),id});await goto('map','edge='+id);await mode('map');await settled();const marker=page.locator(`[data-reference-point="${p.id}"]`);assert.equal(await marker.isVisible(),true,p.name);await press(marker);assert.equal(await page.locator('#map-selected').innerText(),p.name);const camera=await page.evaluate(()=>Terrain.camera());
   if(p.walkthrough||id==='Tower02'){await press(page.locator('#map-selected [data-open]'));await mode('reader');assert.equal(await page.locator('#reader-title').innerText(),id==='Tower02'?'Tabantha Tower · malice approach':p.name);await page.locator('#reader-scroll').evaluate(e=>e.scrollTop=e.scrollHeight);await page.reload();await mode('reader');await press(page.locator('#context-button'));await mode('map');await settled();assert.deepEqual(await page.evaluate(()=>Terrain.camera()),camera);assert.equal(await marker.getAttribute('aria-pressed'),'true');}
  }
 });
 await check('drag and mobile pinch change the camera without selecting a marker',async()=>{
  const marker=page.locator('[data-reference-point="ref:Dungeon128"]'),r=await marker.boundingBox(),before=await page.evaluate(()=>Terrain.camera()),selected=await page.locator('#map-selected').innerText();assert.ok(r);
  if(f.mobile){const cdp=await context.newCDPSession(page),ps=(...p)=>p.map(([x,y,id])=>({x,y,id,radiusX:2,radiusY:2})),send=(type,touchPoints=[])=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});await send('touchStart',ps([r.x+22,r.y+22,1]));await send('touchMove',ps([r.x+72,r.y+52,1]));await send('touchEnd');await settled();assert.notDeepEqual((await page.evaluate(()=>Terrain.camera())).center,before.center);const old=(await page.evaluate(()=>Terrain.camera())).scale;await send('touchStart',ps([90,320,1],[230,320,2]));await send('touchMove',ps([115,320,1],[205,320,2]));await send('touchEnd');await settled();assert.ok((await page.evaluate(()=>Terrain.camera())).scale<old);await cdp.detach();}
  else{await page.mouse.move(r.x+22,r.y+22);await page.mouse.down();await page.mouse.move(r.x+72,r.y+52,{steps:5});await page.mouse.up();await settled();assert.notDeepEqual((await page.evaluate(()=>Terrain.camera())).center,before.center);}
  assert.equal(await page.locator('#map-selected').innerText(),selected);assert.equal(await page.locator('body').getAttribute('data-mode'),'map');assert.ok([...times].sort((a,b)=>a-b)[1]<50,`Slow draw: ${times}`);assert.deepEqual(f.errors,[]);assert.deepEqual(f.external,[]);
 });
}finally{await context.close();}}).catch(e=>{console.error(e);process.exit(1)});
