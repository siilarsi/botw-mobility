// Native content integrity. Uses only Node's standard library.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const model=vm.runInNewContext(read('guide-data.js')+'\n'+read('walkthroughs.js')+'\n({DATA,WALKTHROUGHS})');
const {DATA,WALKTHROUGHS}=model;
const references=vm.runInNewContext(read('map-data.js')+';MAP_REFERENCES');
const refs=references.points;
assert.equal(refs.filter(p=>p.kind==='shrine'&&!p.dlc).length,120);
assert.equal(refs.filter(p=>p.kind==='shrine'&&p.dlc).length,16);
assert.equal(refs.filter(p=>p.kind==='tower').length,15);
assert.equal(refs.filter(p=>p.kind==='stable').length,15);
assert.equal(refs.filter(p=>p.kind==='village').length,12);
assert.equal(new Set(refs.map(p=>p.id)).size,refs.length);
for(let i=0;i<136;i++)assert.ok(refs.some(p=>p.sourceId==='Dungeon'+String(i).padStart(3,'0')));
for(const p of refs){assert.ok(p.name&&p.xy.every(Number.isFinite));if(p.walkthrough)assert.ok(WALKTHROUGHS[p.walkthrough]);}
for(const s of DATA.shrines){const r=refs.find(p=>p.walkthrough===s.walkthrough);assert.ok(r);assert.ok(Math.hypot(r.xy[0]-s.xy[0],r.xy[1]-s.xy[1])<=1.1,'Shrine misaligned: '+s.name);}
assert.equal(refs.filter(p=>p.walkthrough).length,58);
const mapMeta=JSON.parse(read('assets/map/metadata.json'));
assert.deepEqual(mapMeta.sourceCrop,[552,496,5560,4590]);
assert.deepEqual([mapMeta.west,mapMeta.east,mapMeta.north,mapMeta.south],[-4896,5120,4008,-4180]);
const linked=['plateau','bandanna','gale','camera','boots','gear','climb2','zora','sand','snow','cycle'];
for(const id of linked){const s=DATA.steps.find(s=>s.id===id);assert.ok(s.walkthroughs.length>0,`Missing native replacement: ${id}`);assert.ok(s.source?.startsWith('https://'));assert.equal(s.link,undefined)}
const visited=new Set();
function visit(id,ancestors=[]){
  assert.ok(WALKTHROUGHS[id],`Unknown walkthrough ${id}`);assert.ok(!ancestors.includes(id),`Cycle ${id}`);
  const entry=WALKTHROUGHS[id];visited.add(id);
  assert.ok(entry.steps.length||entry.children.length,`Empty walkthrough ${id}`);
  for(const text of entry.steps)assert.ok(text.length>30,`Unhelpful step ${id}`);
  for(const url of entry.sources)assert.equal(new URL(url).protocol,'https:');
  for(const place of entry.locations){assert.equal(place.xy.length,2);assert.ok(place.label.length>3);assert.ok(place.xy.every(Number.isFinite));assert.ok(place.xy[0]>=-4896&&place.xy[0]<=5120&&place.xy[1]>=-4180&&place.xy[1]<=4008)}
  if(entry.diagram){assert.match(entry.diagram,/^[a-z-]+$/);const svg=read(`assets/diagrams/${entry.diagram}.svg`);assert.ok(svg.includes('<title'));assert.ok(!/<image|<script|https?:\/\//.test(svg.replace('http://www.w3.org/2000/svg','')))}
  entry.children.forEach(child=>visit(child,[...ancestors,id]));
}
DATA.steps.forEach(step=>step.walkthroughs.forEach(id=>visit(id)));
assert.equal(DATA.shrines.length,42);
assert.equal(DATA.steps.length,26);
const milestoneIds=new Set();
for(const step of DATA.steps)for(const m of step.milestones||[]){assert.ok(!milestoneIds.has(m.id));milestoneIds.add(m.id);assert.ok(WALKTHROUGHS[m.walkthrough]);}
for(const shrine of DATA.shrines)assert.ok(DATA.phases[shrine.phase]);
DATA.shrines.forEach(shrine=>{assert.ok(shrine.walkthrough);visit(shrine.walkthrough);assert.ok(WALKTHROUGHS[shrine.walkthrough].locations.some(p=>JSON.stringify(p.xy)===JSON.stringify(shrine.xy)))});
assert.equal(visited.size,Object.keys(WALKTHROUGHS).length,'Unreachable native section');
for(const id of ['yowaka-ita','rohta-chigah','ruvo-korbah','etsu-korima','shira-gomar','kiah-toza','noe-rajee','kee-dafunia','sato-koda','mah-eliya','kamia-omuna','sharo-lun','rinu-honika','keive-tala','takama-shiri','kihiro-moh'])assert.ok(visited.has(id));
assert.deepEqual(Array.from(WALKTHROUGHS['climbing-upgrades'].locations[1].xy),[-3538.73,746.06]);
assert.deepEqual(Array.from(WALKTHROUGHS['highland-photos'].locations[2].xy),[-3966.65,-969.19]);
const offline=vm.runInNewContext(read('offline-manifest.js')+'\n({OFFLINE_VERSION,OFFLINE_FILES})');
const listed=new Set(offline.OFFLINE_FILES);let bytes=0;
for(const name of listed){assert.ok(!name.startsWith('/')&&!name.includes('..')&&!name.includes('://'));if(name==='./')continue;bytes+=fs.statSync(path.join(root,name)).size;}
for(const name of ['index.html','app.js','terrain.js','style.css','guide-data.js','walkthroughs.js','reference-data.js','route-data.js','credits.html','WALKTHROUGHS.md'])assert.ok(listed.has(name));
function assets(dir){for(const file of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){const n=dir+'/'+file.name;if(file.isDirectory())assets(n);else if(!file.name.startsWith('.'))assert.ok(listed.has(n),`Offline asset missing: ${n}`)}}assets('assets');
const digest=crypto.createHash('sha256');for(const name of ['sw.js',...offline.OFFLINE_FILES.filter(n=>n!=='./')]){digest.update(name);digest.update(fs.readFileSync(path.join(root,name)))}assert.equal(offline.OFFLINE_VERSION,digest.digest('hex').slice(0,16),'Regenerate offline-manifest.js');
// Four tiled detail levels now include the authentic road/waterway basemap.
assert.ok(bytes<3_800_000,`Offline payload unexpectedly large: ${bytes}`);
assert.ok(!/https?:\/\//.test(read('index.html').replace('http://www.w3.org/2000/svg','')));
assert.ok(!/url\(['"]?https?:/.test(read('style.css')));
console.log(`PASS content: ${linked.length} replacements, ${visited.size} reachable sections, 42 shrine solutions, 16 DLC shrines, ${listed.size} offline resources (${bytes} bytes)`);

// Shared references and route geometry are committed data, never runtime services.
const support=vm.runInNewContext(read('reference-data.js')+';REFERENCE_DATA');
const routeData=vm.runInNewContext(read('route-data.js')+';ROUTE_DATA');
assert.equal(Object.keys(support.entries).length,51);assert.equal(support.categories.length,5);
function route(key,chain=[]){const e=routeData.routes[key];assert.ok(e,'Missing route: '+key);assert.ok(!chain.includes(key),'Route alias cycle');return e.alias?route(e.alias,[...chain,key]):e;}
for(const step of DATA.steps)assert.ok(route('objective:'+step.id).stops.length>0);
for(const [key,value] of Object.entries(routeData.routes)){
 const e=route(key);assert.equal(new Set(e.stops.map(p=>p.id)).size,e.stops.length,'Duplicate stop: '+key);
 for(const p of e.stops){assert.ok(p.label&&p.instruction);assert.equal(p.xy.length,2);assert.ok(p.xy.every(Number.isFinite));if(p.readerRef)assert.ok(p.readerRef.kind==='reference'?support.entries[p.readerRef.id]:WALKTHROUGHS[p.readerRef.id]);}
 for(const s of e.segments){const a=e.stops.find(p=>p.id===s.from),b=e.stops.find(p=>p.id===s.to),points=routeData.paths[s.pathId];assert.ok(a&&b&&points?.length>=2);assert.deepEqual(points[0],a.xy);assert.deepEqual(points.at(-1),b.xy);assert.ok(['road','approach','climb','glide','warp'].includes(s.mode));if(['approach','climb'].includes(s.mode))assert.equal(s.approximate,true);}
}
const validRef=ref=>ref.kind==='reference'?!!support.entries[ref.id]:ref.kind==='objective'?DATA.steps.some(s=>s.id===ref.id):['shrine','walkthrough'].includes(ref.kind)?!!WALKTHROUGHS[ref.id]:false;
const seenRefs=new Set();function visitRef(ref){assert.ok(validRef(ref),'Invalid reference '+JSON.stringify(ref));if(ref.kind!=='reference'||seenRefs.has(ref.id))return;seenRefs.add(ref.id);const e=support.entries[ref.id];assert.ok(e.intro&&e.sources.length);for(const source of e.sources)assert.equal(new URL(source).protocol,'https:');for(const related of e.related||[])visitRef(related);for(const m of JSON.stringify(e).matchAll(/\[\[(reference|walkthrough|shrine|objective):([^|\]]+)\|/g))visitRef({kind:m[1],id:m[2]});}
for(const c of support.categories)for(const e of c.entries)visitRef(e.ref);
for(const t of support.terms)visitRef(t.ref);
assert.equal(seenRefs.size,51,'Unreachable supporting reference');
for(const p of Object.values(support.entries).flatMap(e=>e.locations||[])){assert.ok(p.xy.every(Number.isFinite));if(p.sourceActor)assert.ok(p.sourceActor.length>5);}
const road=route('objective:zora').segments.find(s=>s.mode==='road'&&routeData.paths[s.pathId].length>30);assert.ok(road,'Zora road geometry lost');
const audit=JSON.parse(read('assets/data/content-audit.json'));assert.equal(audit.walkthroughs.length,93);assert.equal(audit.references.length,51);
console.log(`PASS shared content: 51 reachable references, ${Object.keys(routeData.routes).length} routes/aliases, validated paths and research audit`);
