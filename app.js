'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const KEY = 'hyrule-mobility-v1';
const emptyProgress = () => ({done:{},skipped:{},shrines:{},materials:{},vessels:0});
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
function readProgress(data) {
  if (!record(data) || !record(data.done) || !record(data.shrines)) return emptyProgress();
  const result = emptyProgress();
  for (const [field, keys] of [
    ['done', DATA.steps.map(step => step.id)],
    ['skipped', DATA.steps.filter(step => step.optional).map(step => step.id)],
    ['shrines', DATA.shrines.map(shrine => shrine.name)]
  ]) {
    if (!record(data[field])) continue;
    for (const key of keys) if (data[field][key] === true) result[field][key] = true;
  }
  const count = (value, max) => typeof value === 'number' && Number.isFinite(value)
    ? Math.max(0, Math.min(max, Math.floor(value))) : 0;
  result.vessels = count(data.vessels, 10);
  DATA.materials.forEach((material, i) => { result.materials[i] = count(record(data.materials) ? data.materials[i] : 0, material[2]); });
  return result;
}
let state = emptyProgress();
try { const stored = localStorage.getItem(KEY); if (stored) state = readProgress(JSON.parse(stored)); } catch {}
function announce(message) { $('#announcements').textContent = message; }
function saveProgress() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); $('#storage-error').hidden=true; }
  catch { $('#storage-error').hidden=false; }
}
const nextObjective = () => DATA.steps.find(step => !state.done[step.id] && !state.skipped[step.id]);
const shrineCount = () => DATA.shrines.filter(shrine => state.shrines[shrine.name]).length;
let selected = nextObjective()?.id || DATA.steps[0].id;
let opened = null;
let view = 'guide';
let guideScroll = 0;
const desktop = matchMedia('(min-width: 850px)');
function materialMarkup(ids) {
  if (!ids.length) return '';
  return `<div class="material-list"><p class="materials-caption">For all three pieces</p>${ids.map(i => {
    const m = DATA.materials[i], count = state.materials[i] || 0;
    return `<div class="material-row ${count >= m[2] ? 'full' : ''}" data-material-row="${i}"><span>${esc(m[1])}</span><div class="counter"><button data-material="${i}" data-delta="-1" aria-label="Remove ${esc(m[1])}" ${count <= 0 ? 'disabled' : ''}>${icon('minus')}</button><output aria-label="${esc(m[1])} collected">${count} / ${m[2]}</output><button data-material="${i}" data-delta="1" aria-label="Add ${esc(m[1])}" ${count >= m[2] ? 'disabled' : ''}>${icon('plus')}</button></div></div>`;
  }).join('')}</div>`;
}
// Native solutions stay collapsed until requested. Only disclosure state is transient.
const expandedWalkthroughs = new Set();
function walkthroughContent(id, owner = '') {
  const entry = WALKTHROUGHS[id];
  if (!entry) return '';
  return `${entry.intro ? `<p class="walk-intro">${esc(entry.intro)}</p>` : ''}
    ${entry.steps.length ? `<ol class="walk-steps">${entry.steps.map(text=>`<li>${esc(text)}</li>`).join('')}</ol>` : ''}
    ${entry.diagram ? `<figure class="walk-diagram"><img src="assets/diagrams/${esc(entry.diagram)}.svg" alt="${esc(DIAGRAMS[entry.diagram])}" loading="lazy" width="560" height="380"><figcaption>${esc(DIAGRAMS[entry.diagram])}</figcaption></figure>` : ''}
    ${entry.locations.length ? `<button class="walk-map" data-walk-map="${id}" data-owner="${owner}">${icon('pin')}Show ${entry.locations.length===1?'location':'locations'} on map</button>` : ''}
    ${entry.children.map(child=>walkthroughMarkup(child,owner)).join('')}
    ${entry.sources.length ? `<details class="walk-sources"><summary>Sources · optional reading</summary><ul>${entry.sources.map(url=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(sourceLabel(url))}</a></li>`).join('')}</ul></details>` : ''}`;
}
function walkthroughMarkup(id, owner = '') {
  const entry = WALKTHROUGHS[id];
  return entry ? `<details class="native-walkthrough" data-walkthrough="${id}" ${expandedWalkthroughs.has(id)?'open':''}><summary>${esc(entry.title)}</summary><div class="walk-content">${walkthroughContent(id,owner)}</div></details>` : '';
}
function sourceLabel(url) {
  const parsed = new URL(url);
  return parsed.hostname.replace(/^www\./,'')+' · '+decodeURIComponent(parsed.pathname.split('/').filter(Boolean).pop()).replaceAll('_',' ').replaceAll('-',' ');
}
const DIAGRAMS = {
  'shee-vaneer':'Shee Vaneer solution. Gate at top, viewing platform below. Rows from the gate: columns 5, 1, 2, 4, 2.',
  'shee-venath':'Shee Venath solution. Gate at top, viewing platform below. Rows from the gate: columns 2, 4, 1, 3, 5.',
  windmills:'Fan directions viewed from the entrance: far left right, far right toward you; both interior fans left; near left right, near right away from you.',
  medoh:'Medoh orientation, looking from tail to beak. Left wing: alcove, bomb channel and underside. Right wing: gondola and windmills. Main control is on the roof.',
  'color-count':'Kihiro Moh: red slot 1, green slot 2, yellow slot 2, blue or violet slot 4. One orb per color row.',
  'final-trial':'Final Trial from the entrance, facing the locked door. Near left electricity, near right fire, far left water, far right wind. Each chamber releases one lock.'
};
document.addEventListener('toggle', event=>{
  const details=event.target;
  if(!details.isConnected || !details.matches?.('[data-walkthrough]')) return;
  if(details.open) expandedWalkthroughs.add(details.dataset.walkthrough);
  else expandedWalkthroughs.delete(details.dataset.walkthrough);
},true);
function openWalkthrough(id, owner='') {
  if(!WALKTHROUGHS[id]) return;
  const dialog=$('#walkthrough-dialog'); dialog.dataset.walkthroughId=id;dialog.dataset.owner=owner;
  $('#walkthrough-title').textContent=WALKTHROUGHS[id].title;
  $('#walkthrough-content').innerHTML=walkthroughContent(id,owner);
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
$('#walkthrough-close').onclick=()=>$('#walkthrough-dialog').close();
$('#walkthrough-dialog').addEventListener('click',event=>{
  if(event.target!==event.currentTarget)return;
  const b=event.target.getBoundingClientRect();
  if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)event.target.close();
});
function objectiveBody(step) {
  const done = !!state.done[step.id], skipped = !!state.skipped[step.id];
  return `<div class="objective-body">
    ${step.requires.length ? `<p class="prerequisites">${esc(step.requires.join(' · '))}</p>` : ''}
    <ol class="instructions">${step.tasks.map(task => `<li>${esc(task)}</li>`).join('')}</ol>
    ${step.cost ? `<p class="price">${esc(step.cost)}</p>` : ''}
    ${materialMarkup(step.materials)}
    ${step.tip ? `<p class="game-tip">${esc(step.tip)}</p>` : ''}
    <div class="objective-actions"><button class="obtain-button ${done ? 'is-obtained' : ''}" data-obtain="${step.id}" aria-pressed="${done}" aria-label="${done ? 'Undo acquisition of' : 'Obtain'} ${esc(step.title)}">${icon('check')}${done ? 'Acquired · undo' : 'Acquired'}</button><button class="locate-button" data-locate="${step.id}" aria-label="Locate ${esc(step.title)} on map">${icon('pin')}<span>Locate</span></button>${step.optional ? `<button class="skip-button" data-skip="${step.id}">${skipped ? 'Restore' : 'Skip'}</button>` : ''}</div>
    ${step.walkthroughs.map(id=>walkthroughMarkup(id,step.id)).join('')}
  </div>`;
}
function renderGuide() {
  const next = nextObjective();
  let html = next ? '' : '<p class="route-finished">Route complete.</p>';
  for (const [phase, title] of Object.entries(DATA.phases)) {
    const steps = DATA.steps.filter(step => step.phase === Number(phase));
    if (!steps.length) continue;
    html += `<section class="chapter"><h2 class="chapter-heading">${esc(title)}</h2>`;
    for (const step of steps) {
      const done = !!state.done[step.id], skipped = !!state.skipped[step.id];
      const index = DATA.steps.indexOf(step) + 1;
      html += `<details name="mobility-objectives" class="objective ${next?.id === step.id ? 'is-next' : ''} ${done ? 'is-done' : ''} ${skipped ? 'is-skipped' : ''} ${selected === step.id ? 'selected' : ''}" id="objective-${step.id}" data-objective="${step.id}" ${opened === step.id ? 'open' : ''}>
        <summary><span class="order">${String(index).padStart(2,'0')}</span><div class="identity"><div class="title-line"><h3>${esc(step.title)}</h3>${step.dlc ? '<span class="dlc">DLC</span>' : ''}${skipped ? '<span class="skipped-label">Skipped</span>' : ''}</div><p class="location">${esc(step.loc)}</p><p class="benefit">${esc(step.benefit)}</p></div>${done ? '<span class="row-status">'+icon('check')+'<span class="sr-only">Acquired</span></span>' : '<svg class="row-chevron" aria-hidden="true"><use href="#i-chevron"/></svg>'}</summary>
        ${objectiveBody(step)}</details>`;
    }
    html += '</section>';
  }
  $('#objective-list').innerHTML = html;
  $$('.objective').forEach(element => element.addEventListener('toggle', () => {
    if (!element.isConnected) return;
    if (element.open) {
      opened = selected = element.dataset.objective;
      $$('.objective').forEach(other => {
        other.classList.toggle('selected', other === element);
        if (other !== element && other.open) other.open = false;
      });
      renderDetail();
    } else if (opened === element.dataset.objective) opened = null;
  }));
  renderDetail();
  updateStatus();
}
function renderDetail() {
  const step = DATA.steps.find(item => item.id === selected) || DATA.steps[0];
  $('#desktop-detail').innerHTML = `<header class="detail-heading">${step.dlc ? '<p class="detail-order">DLC</p>' : ''}<h2>${esc(step.title)}</h2><p class="location">${esc(step.loc)}</p></header>${objectiveBody(step)}`;
}
function updateStatus() {
  $('#route-count').textContent = `${DATA.steps.filter(step => state.done[step.id]).length} / ${DATA.steps.length}`;
  const wheels = (1 + state.vessels * .2).toFixed(1);
  $('#wheel-count').textContent = wheels;
  $('#stamina-open').setAttribute('aria-label', `Stamina: ${wheels} wheels`);
  if ($('#stamina-dialog').open) renderStamina();
}
function openObjective(id) {
  if (!DATA.steps.some(step => step.id === id)) return;
  selected = opened = id;
  const fromMap = view === 'map';
  setView('guide');
  renderGuide();
  requestAnimationFrame(() => {
    const element = $('#objective-' + id);
    element.scrollIntoView({block:'start', behavior:'instant'});
    if (fromMap) element.querySelector('summary').focus({preventScroll:true});
    guideScroll = scrollY;
  });
}
function setView(name) {
  if (name === view) return;
  if (view === 'guide') guideScroll = scrollY;
  view = name;
  $('#guide-view').hidden = name !== 'guide';
  $('#map-view').hidden = name !== 'map';
  $$('[data-view]').forEach(button => {
    const active = button.dataset.view === name;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  if (name === 'guide') window.scrollTo({top:guideScroll,behavior:'instant'});
  else { initTerrain(); resizeMap(); if(!mapContext)$('#map-location').textContent=DATA.steps.find(step=>step.id===selected).loc; }
}
$$('[data-view]').forEach((button,index) => {
  button.addEventListener('click', () => setView(button.dataset.view));
  button.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const target = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1-index;
    const next = $$('[data-view]')[target]; setView(next.dataset.view); next.focus();
  });
});
$('.wordmark').addEventListener('click', event => {
  event.preventDefault(); const next = nextObjective(); if (next) openObjective(next.id);
});
function renderStamina() {
  const focusedShrine = document.activeElement?.dataset.shrine;
  const disclosureOpen = $('.shrine-disclosure')?.open || false;
  const groups = [...new Set(DATA.shrines.map(shrine => shrine.region))];
  const unspent = Math.max(0, shrineCount()-state.vessels*4);
  $('#stamina-content').innerHTML = `<div class="stamina-wheels" aria-hidden="true">${[0,1,2].map(i => {
    const fraction = Math.max(0,Math.min(1,1+state.vessels*.2-i));
    return `<svg viewBox="0 0 36 36"><circle class="wheel-track" cx="18" cy="18" r="13"/><circle class="wheel-fill" cx="18" cy="18" r="13" style="stroke-dashoffset:${81.68*(1-fraction)}"/></svg>`;
  }).join('')}</div><p class="stamina-total"><strong>${(1+state.vessels*.2).toFixed(1)} / 3 wheels</strong> · ${shrineCount()} shrines cleared</p>
    <div class="vessel-row"><span>Vessels redeemed</span><div class="counter"><button data-vessel="-1" aria-label="Remove stamina vessel" ${state.vessels<=0?'disabled':''}>${icon('minus')}</button><output id="vessel-count">${state.vessels} / 10</output><button data-vessel="1" aria-label="Add stamina vessel" ${state.vessels>=10?'disabled':''}>${icon('plus')}</button></div></div>
    <p class="stamina-game-note">Four Spirit Orbs buy one vessel at a Goddess Statue. Ten vessels give three full wheels.${unspent>=4?` ${Math.floor(unspent/4)} vessel${Math.floor(unspent/4)===1?'':'s'} available from your cleared shrines.`:''}</p>
    <details class="shrine-disclosure" ${disclosureOpen?'open':''}><summary>Nearby shrines</summary>${groups.map(region => `<h3 class="shrine-region">${esc(region)}</h3>${DATA.shrines.filter(shrine=>shrine.region===region).map(shrine=>`<div class="shrine-row"><button class="shrine-solution" data-solution="${shrine.walkthrough}" aria-label="${esc(shrine.name)} Shrine walkthrough">${esc(shrine.name)}</button><button data-shrine="${esc(shrine.name)}" aria-pressed="${!!state.shrines[shrine.name]}" aria-label="${state.shrines[shrine.name]?'Undo clearing':'Clear'} ${esc(shrine.name)} Shrine">${state.shrines[shrine.name]?icon('check')+'Cleared':'Clear shrine'}</button></div>`).join('')}`).join('')}</details>`;
  if (focusedShrine) [...$('#stamina-content').querySelectorAll('[data-shrine]')].find(button=>button.dataset.shrine===focusedShrine)?.focus({preventScroll:true});
}
$('#stamina-open').onclick = () => { renderStamina(); $('#stamina-dialog').showModal(); $('#stamina-dialog').scrollTop=0; };
$('#stamina-close').onclick = () => $('#stamina-dialog').close();
$('#stamina-dialog').addEventListener('click', event => {
  if (event.target !== $('#stamina-dialog')) return;
  const bounds = event.target.getBoundingClientRect();
  if (event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom) event.target.close();
});
document.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button || button.disabled) return;
  if (button.dataset.obtain) {
    const step = DATA.steps.find(step => step.id === button.dataset.obtain); if (!step) return;
    const done = !state.done[step.id]; state.done[step.id] = done;
    if (done) {
      delete state.skipped[step.id];
      step.clears.forEach(name => { state.shrines[name] = true; });
      if (step.id === 'plateau') state.vessels = Math.max(1,state.vessels);
    }
    const next = nextObjective();
    if (done && next) { selected = next.id; if (opened === step.id) opened = next.id; }
    saveProgress(); renderGuide();
    announce(`${step.title} ${done?'acquired':'restored'}.`);
    if (done && next && !desktop.matches) requestAnimationFrame(() => $('#objective-'+next.id)?.scrollIntoView({block:'nearest',behavior:'instant'}));
    scheduleMap();
  }
  if (button.dataset.skip) {
    const step = DATA.steps.find(step=>step.id===button.dataset.skip && step.optional); if (!step) return;
    state.skipped[step.id] = !state.skipped[step.id];
    if (state.skipped[step.id]) { delete state.done[step.id]; selected = nextObjective()?.id || step.id; if (opened === step.id) opened = selected; }
    saveProgress(); renderGuide(); scheduleMap();
  }
  if(button.dataset.solution) openWalkthrough(button.dataset.solution);
  if(button.dataset.walkMap) showWalkthroughMap(button.dataset.walkMap,button.dataset.owner||'');
  if(button.id==='map-back') returnFromMap();
  if (button.dataset.locate) {
    clearMapContext();
    selected = button.dataset.locate; setView('map'); focusObjective(selected);
  }
  if (button.dataset.material !== undefined) {
    const i = Number(button.dataset.material), material = DATA.materials[i]; if (!material) return;
    state.materials[i] = Math.max(0,Math.min(material[2],(state.materials[i]||0)+Number(button.dataset.delta)));
    saveProgress();
    $$(`[data-material-row="${i}"]`).forEach(row => {
      const count = state.materials[i];
      row.classList.toggle('full',count>=material[2]); row.querySelector('output').textContent=`${count} / ${material[2]}`;
      row.querySelector('[data-delta="-1"]').disabled=count<=0;row.querySelector('[data-delta="1"]').disabled=count>=material[2];
    });
  }
  if (button.dataset.vessel) {
    const change=Number(button.dataset.vessel);
    state.vessels=Math.max(0,Math.min(10,state.vessels+change));saveProgress();updateStatus();
    ($('#stamina-content').querySelector(`[data-vessel="${change}"]:not([disabled])`) || $('#stamina-content').querySelector('[data-vessel]:not([disabled])'))?.focus({preventScroll:true});
  }
  if (button.dataset.shrine) {
    const name=button.dataset.shrine;if(!DATA.shrines.some(shrine=>shrine.name===name))return;
    state.shrines[name]=!state.shrines[name];saveProgress();renderStamina();
  }
});
// Terrain is loaded only when the Map view is used. All assets are repository-relative.
const MAP={width:2504,height:2048,tileSize:256,maxLevel:2,west:-4896,east:5120,north:4008,south:-4180};
const mapPoint = xy => [(xy[0]-MAP.west)/(MAP.east-MAP.west)*MAP.width,(MAP.north-xy[1])/(MAP.north-MAP.south)*MAP.height];
let mapReady=false,mapWidth=0,mapHeight=0,mapScale=1,center=[MAP.width/2,MAP.height/2],mapFrame=0;
let overview=null,overviewReady=false;
const tiles=new Map(),pinButtons=new Map();
const canvas=$('#map-canvas'),ctx=canvas.getContext('2d');
const minScale=()=>Math.min(mapWidth/MAP.width,mapHeight/MAP.height)*.92;
const screenPoint = point => [(point[0]-center[0])*mapScale+mapWidth/2,(point[1]-center[1])*mapScale+mapHeight/2];
function constrainMap(){
  const halfWidth=mapWidth/2/mapScale,halfHeight=mapHeight/2/mapScale;
  center[0]=halfWidth>=MAP.width/2?MAP.width/2:Math.max(halfWidth,Math.min(MAP.width-halfWidth,center[0]));
  center[1]=halfHeight>=MAP.height/2?MAP.height/2:Math.max(halfHeight,Math.min(MAP.height-halfHeight,center[1]));
}
function scheduleMap(){if(!mapReady||view!=='map'||mapFrame)return;mapFrame=requestAnimationFrame(()=>{mapFrame=0;drawMap()});}
function resizeMap(){
  if(view!=='map')return;
  const bounds=$('#terrain-map').getBoundingClientRect(),oldMin=minScale()||0;
  mapWidth=bounds.width;mapHeight=bounds.height;
  const dpr=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.round(mapWidth*dpr);canvas.height=Math.round(mapHeight*dpr);
  if(!oldMin) {mapScale=Math.max(mapWidth/MAP.width,mapHeight/MAP.height)*1.15;center=mapPoint(DATA.steps.find(step=>step.id===selected).xy);constrainMap()}
  else mapScale=Math.max(minScale(),mapScale);
  scheduleMap();
}
function fitMap(){center=[MAP.width/2,MAP.height/2];mapScale=minScale();scheduleMap();}
function focusObjective(id){
  const step=DATA.steps.find(step=>step.id===id);if(!step)return;
  center=mapPoint(step.xy);mapScale=Math.min(2.2,Math.max(minScale()*5,.65));
  $('#map-location').textContent=step.loc;constrainMap();scheduleMap();
}
function zoomMap(factor,x=mapWidth/2,y=mapHeight/2){
  const previous=mapScale;
  mapScale=Math.max(minScale(),Math.min(Math.max(3,minScale()*20),mapScale*factor));
  center[0]+=(x-mapWidth/2)*(1/previous-1/mapScale);
  center[1]+=(y-mapHeight/2)*(1/previous-1/mapScale);
  constrainMap();scheduleMap();
}
function fetchTile(level,x,y){
  const key=`${level}/${x}/${y}`;if(tiles.has(key))return tiles.get(key);
  const entry={image:new Image(),ready:false};tiles.set(key,entry);
  entry.image.onload=()=>{entry.ready=true;scheduleMap()};
  entry.image.onerror=()=>{$('#map-error').hidden=false};
  entry.image.src=`assets/map/${key}.webp`;return entry;
}
function drawMap(){
  if(!mapWidth||!mapHeight)return;
  const dpr=canvas.width/mapWidth;ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.fillStyle='#637b76';ctx.fillRect(0,0,mapWidth,mapHeight);
  const origin=screenPoint([0,0]);
  if(overviewReady)ctx.drawImage(overview,origin[0],origin[1],MAP.width*mapScale,MAP.height*mapScale);
  const level=Math.max(0,Math.min(2,Math.ceil(Math.log2(mapScale*dpr)+2)));
  const ratio=2**(level-2),worldTile=MAP.tileSize/ratio;
  const startX=Math.max(0,Math.floor((center[0]-mapWidth/2/mapScale)/worldTile));
  const endX=Math.min(Math.ceil(MAP.width/worldTile)-1,Math.floor((center[0]+mapWidth/2/mapScale)/worldTile));
  const startY=Math.max(0,Math.floor((center[1]-mapHeight/2/mapScale)/worldTile));
  const endY=Math.min(Math.ceil(MAP.height/worldTile)-1,Math.floor((center[1]+mapHeight/2/mapScale)/worldTile));
  for(let x=startX;x<=endX;x++)for(let y=startY;y<=endY;y++){
    const tile=fetchTile(level,x,y);if(!tile.ready)continue;
    const pos=screenPoint([x*worldTile,y*worldTile]);
    ctx.drawImage(tile.image,pos[0],pos[1],tile.image.width/ratio*mapScale+.3,tile.image.height/ratio*mapScale+.3);
  }
  // Numbered straight segments indicate acquisition order, not invented roads.
  for(let i=1;i<DATA.steps.length;i++){
    const previous=DATA.steps[i-1],step=DATA.steps[i],from=screenPoint(mapPoint(previous.xy)),to=screenPoint(mapPoint(step.xy));
    ctx.beginPath();ctx.moveTo(...from);ctx.lineTo(...to);
    ctx.strokeStyle=state.done[step.id]?'#57745580':'#634c2b85';ctx.lineWidth=1.2;ctx.setLineDash([3,5]);ctx.stroke();
  }
  ctx.setLineDash([]);
  drawPlaces();positionPins();
}
const PLACES=[
  ['HEBRA',-3100,2900,'region'],['ELDIN',2000,2400,'region'],['AKKALA',3900,2600,'region'],
  ['HYRULE FIELD',-200,100,'region'],['GERUDO',-3900,-2100,'region'],['FARON',900,-3200,'region'],
  ['NECLUDA',3200,-1500,'region'],['LANAYRU',2800,500,'region'],['Rito Village',-3625,1830,'town'],
  ['Hyrule Castle',-250,1000,'town'],['Kakariko',1830,-1000,'town'],['Hateno',3400,-2150,'town'],
  ['Zora’s Domain',3300,500,'town'],['Gerudo Town',-3840,-2900,'town'],['Great Plateau',-1100,-1750,'town'],
  ['Lake Hylia',-100,-2650,'water'],['Mount Lanayru',3900,-1300,'town'],['Satori Mountain',-2350,-350,'town']
];
function drawPlaces(){
  ctx.textAlign='center';ctx.textBaseline='middle';
  for(const [text,x,y,kind] of PLACES){
    if(kind==='region'&&mapScale>minScale()*5)continue;
    if(kind==='town'&&mapScale<minScale()*1.5)continue;
    const pos=screenPoint(mapPoint([x,y]));if(pos[0]<-100||pos[0]>mapWidth+100||pos[1]<0||pos[1]>mapHeight)continue;
    ctx.font=`${kind==='water'?'italic ':''}${kind==='region'?'500 12':'400 13'}px "Alegreya Sans",sans-serif`;
    ctx.strokeStyle='#e2d5b5c9';ctx.lineWidth=3.5;ctx.strokeText(text,pos[0],pos[1]-20);
    ctx.fillStyle=kind==='water'?'#345e60':kind==='region'?'#5c6049':'#394738';ctx.fillText(text,pos[0],pos[1]-20);
  }
}
let mapContext=null;
const placeButtons=new Map();
function clearMapContext(){
  mapContext=null;placeButtons.clear();$$('[data-map-place]').forEach(button=>button.remove());
  $('#map-context').hidden=true;scheduleMap();
}
function showWalkthroughMap(id,owner=''){
  const entry=WALKTHROUGHS[id];if(!entry?.locations.length)return;
  clearMapContext();mapContext={id,owner};
  // Close modal layers before exposing the map. Their caller is restored by Back.
  const fromShrines=$('#stamina-dialog').open;
  mapContext.fromShrines=fromShrines;
  $$('dialog[open]').forEach(dialog=>dialog.close());
  if(owner)selected=owner;
  setView('map');
  entry.locations.forEach((place,index)=>{
    const button=document.createElement('button');button.className='map-pin place-pin';button.dataset.mapPlace=String(index);
    button.innerHTML=`<span>${String.fromCharCode(65+index)}</span>`;
    button.title=place.label;button.setAttribute('aria-label',place.label+' · return to walkthrough');
    button.onclick=()=>returnFromMap();$('#map-markers').append(button);placeButtons.set(index,button);
  });
  $('#map-location').textContent=entry.title;
  $('#map-context').hidden=false;
  $('#map-context').innerHTML=`<button id="map-back">Back to walkthrough</button><ol class="map-key">${entry.locations.map((place,i)=>`<li><b>${String.fromCharCode(65+i)}</b> ${esc(place.label)}</li>`).join('')}</ol>`;
  const points=entry.locations.map(p=>mapPoint(p.xy));
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const top=$('.map-heading').getBoundingClientRect().bottom+28,bottom=mapHeight-70;
  center=[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2];
  mapScale=Math.max(minScale(),Math.min(2.2,(mapWidth-110)/(Math.max(...xs)-Math.min(...xs)+150),(bottom-top)/(Math.max(...ys)-Math.min(...ys)+150)));
  center[1]+=(mapHeight/2-(top+bottom)/2)/mapScale;
  constrainMap();scheduleMap();
}
function returnFromMap(){
  if(!mapContext)return;
  const {id,owner,fromShrines}=mapContext;
  clearMapContext();
  if(owner){
    function openPath(parent){
      if(parent===id){expandedWalkthroughs.add(parent);return true}
      if(WALKTHROUGHS[parent].children.some(openPath)){expandedWalkthroughs.add(parent);return true}
      return false;
    }
    DATA.steps.find(s=>s.id===owner).walkthroughs.some(openPath);
    openObjective(owner);
    requestAnimationFrame(()=>{
      const scope=desktop.matches?$('#desktop-detail'):$('#objective-'+owner);
      const target=[...scope.querySelectorAll('[data-walkthrough]')].find(el=>el.dataset.walkthrough===id);
      target?.scrollIntoView({block:'nearest',behavior:'instant'});target?.querySelector('summary').focus({preventScroll:true});
    });
  }else{
    setView('guide');
    if(fromShrines){renderStamina();$('#stamina-dialog').showModal();}
    openWalkthrough(id);
  }
}
function positionPlaces(occupied){
  if(!mapContext)return;
  for(const [index,button] of placeButtons){
    const place=WALKTHROUGHS[mapContext.id].locations[index],anchor=screenPoint(mapPoint(place.xy));
    if(anchor[0]<0||anchor[0]>mapWidth||anchor[1]<0||anchor[1]>mapHeight){button.hidden=true;continue}
    button.hidden=false;let point=anchor;
    const clear=p=>occupied.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=44);
    if(!clear(point)){
      search:for(let radius=44;radius<180;radius+=24)for(let k=0;k<16;k++){
        const a=k*Math.PI/8,p=[anchor[0]+radius*Math.cos(a),anchor[1]+radius*Math.sin(a)];
        if(p[0]>24&&p[0]<mapWidth-24&&p[1]>24&&p[1]<mapHeight-24&&clear(p)){point=p;break search}
      }
      ctx.beginPath();ctx.moveTo(...anchor);ctx.lineTo(...point);ctx.strokeStyle='#344a3d';ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.arc(...anchor,3,0,Math.PI*2);ctx.fillStyle='#344a3d';ctx.fill();
    }
    occupied.push(point);button.style.left=point[0]+'px';button.style.top=point[1]+'px';
  }
}
function positionPins(){
  const occupied=[];
  positionPlaces(occupied);
  const ordered=[...DATA.steps].sort((a,b)=>(a.id===selected?-1:b.id===selected?1:0));
  for(const step of ordered){
    const button=pinButtons.get(step.id),anchor=screenPoint(mapPoint(step.xy));
    if(anchor[0]<-20||anchor[0]>mapWidth+20||anchor[1]<-20||anchor[1]>mapHeight+20){button.hidden=true;continue}
    button.hidden=false;let point=anchor;
    // Overlapping objectives keep their exact anchor and use short leader lines.
    const clear=candidate=>occupied.every(other=>Math.hypot(candidate[0]-other[0],candidate[1]-other[1])>=36);
    if(!clear(point)){
      search:for(let radius=40;radius<=160;radius+=24)for(let i=0;i<16;i++){
        const angle=-Math.PI/2+i*Math.PI/8,candidate=[anchor[0]+Math.cos(angle)*radius,anchor[1]+Math.sin(angle)*radius];
        if(candidate[0]>=22&&candidate[0]<=mapWidth-22&&candidate[1]>=22&&candidate[1]<=mapHeight-22&&clear(candidate)){point=candidate;break search}
      }
      ctx.beginPath();ctx.moveTo(...anchor);ctx.lineTo(...point);ctx.strokeStyle='#344a3dbb';ctx.lineWidth=1;ctx.stroke();
      ctx.beginPath();ctx.arc(...anchor,2,0,Math.PI*2);ctx.fillStyle='#344a3d';ctx.fill();
    }
    occupied.push(point);button.style.left=`${point[0]}px`;button.style.top=`${point[1]}px`;
    button.className=`map-pin ${step.id===selected?'current':''} ${state.done[step.id]?'done':''} ${state.skipped[step.id]?'skipped':''}`;
    button.setAttribute('aria-label',`${DATA.steps.indexOf(step)+1}. ${step.title}${state.done[step.id]?', acquired':''}${step.dlc?', DLC':''}`);
  }
}
function initTerrain(){
  if(mapReady)return;mapReady=true;
  overview=new Image();overview.onload=()=>{overviewReady=true;scheduleMap()};overview.onerror=()=>{$('#map-error').hidden=false};overview.src='assets/map/overview.webp';
  for(const [index,step] of DATA.steps.entries()){
    const button=document.createElement('button');button.className='map-pin';button.dataset.mapObjective=step.id;
    button.innerHTML=`<span>${index+1}</span>`;button.title=step.title;button.onclick=()=>{clearMapContext();openObjective(step.id)};
    $('#map-markers').append(button);pinButtons.set(step.id,button);
  }
  const surface=$('#terrain-map'),pointers=new Map();let start=null,dragged=false,lastDistance=0;
  surface.addEventListener('pointerdown',event=>{
    if(event.button!==0||event.target.closest('.map-controls,.map-credit,.map-error,#map-context'))return;
    if(!pointers.size){start=[event.clientX,event.clientY];dragged=false}
    pointers.set(event.pointerId,[event.clientX,event.clientY]);
    if(pointers.size===2){const [a,b]=[...pointers.values()];lastDistance=Math.hypot(a[0]-b[0],a[1]-b[1]);dragged=true}
    event.target.setPointerCapture(event.pointerId);
  });
  surface.addEventListener('pointermove',event=>{
    if(!pointers.has(event.pointerId))return;
    const old=pointers.get(event.pointerId);pointers.set(event.pointerId,[event.clientX,event.clientY]);
    if(start&&Math.hypot(event.clientX-start[0],event.clientY-start[1])>5)dragged=true;
    if(pointers.size===2){
      const [a,b]=[...pointers.values()],distance=Math.hypot(a[0]-b[0],a[1]-b[1]),bounds=surface.getBoundingClientRect();
      if(lastDistance>0&&distance>0)zoomMap(distance/lastDistance,(a[0]+b[0])/2-bounds.left,(a[1]+b[1])/2-bounds.top);
      center[0]-=(event.clientX-old[0])/2/mapScale;center[1]-=(event.clientY-old[1])/2/mapScale;
      lastDistance=distance;constrainMap();scheduleMap();
    }else if(dragged){center[0]-=(event.clientX-old[0])/mapScale;center[1]-=(event.clientY-old[1])/mapScale;constrainMap();scheduleMap()}
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,event=>{
    pointers.delete(event.pointerId);if(pointers.size<2)lastDistance=0;start=[...pointers.values()][0]||null;
  });
  surface.addEventListener('click',event=>{if(dragged&&event.detail!==0&&!event.target.closest('.map-controls,.map-credit,.map-error,#map-context')){event.preventDefault();event.stopImmediatePropagation();dragged=false}},true);
  surface.addEventListener('wheel',event=>{event.preventDefault();const bounds=surface.getBoundingClientRect();zoomMap(event.deltaY<0?1.18:1/1.18,event.clientX-bounds.left,event.clientY-bounds.top)},{passive:false});
  surface.addEventListener('keydown',event=>{
    if(event.target!==surface)return;
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(event.key))event.preventDefault();
    const distance=70/mapScale;
    if(event.key==='ArrowLeft')center[0]-=distance;if(event.key==='ArrowRight')center[0]+=distance;
    if(event.key==='ArrowUp')center[1]-=distance;if(event.key==='ArrowDown')center[1]+=distance;
    if(event.key==='+'||event.key==='=')zoomMap(1.4);if(event.key==='-')zoomMap(1/1.4);if(event.key==='Home')fitMap();
    constrainMap();scheduleMap();
  });
  $$('[data-zoom]').forEach(button=>button.onclick=()=>button.dataset.zoom==='fit'?fitMap():zoomMap(button.dataset.zoom==='in'?1.5:1/1.5));
  $('#map-retry').onclick=()=>{
    for(const [key,tile] of tiles)if(!tile.ready)tiles.delete(key);
    if(!overviewReady)overview.src='assets/map/overview.webp?retry='+Date.now();
    $('#map-error').hidden=true;scheduleMap();
  };
  new ResizeObserver(resizeMap).observe(surface);
}
window.addEventListener('resize',()=>{if(view==='map')resizeMap()});
window.addEventListener('storage',event=>{
  if(event.key!==KEY)return;
  try{state=event.newValue?readProgress(JSON.parse(event.newValue)):emptyProgress()}catch{return}
  renderGuide();scheduleMap();
});
renderGuide();

// Resume the game-facing task directly, while keeping earlier acquisitions above it.
const resume = nextObjective();
if (resume && DATA.steps.indexOf(resume) >= 4) {
  document.fonts.ready.then(() => requestAnimationFrame(() => {
    if (view === 'guide' && !opened) {
      $('#objective-' + resume.id)?.scrollIntoView({block:'start',behavior:'instant'});
      guideScroll = scrollY;
    }
  }));
}

// Everything required for a second visit is cached, including all terrain zoom levels.
// A failed/unsupported cache never prevents the ordinary static site from working.
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{}));
}
