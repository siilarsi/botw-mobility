'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=name=>`<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
// Selected, authentic editorial illustrations. Provenance lives in assets/artwork/sources.json.
const REWARDS={plateau:'paraglider',bandanna:'bandanna',bridle:'ancient-bridle',gale:'gale',boots:'climbing-boots',gear:'climbing-gear',climb2:'climbing-gear',zora:'zora-armor',helm:'zora-helm',greaves:'zora-greaves',zora2:'zora-armor',ravio:'ravio',saddle:'ancient-saddle',sand:'sand-boots',snow:'snow-boots',travel:'medallion',galeplus:'galeplus'};
const REGIONS={1:'plateau',2:'peaks',3:'rito',4:'hateno',5:'lanayru',6:'faron',7:'gerudo'};
const SCENES={
  'ree-dahee':{file:'ree-dahee',width:720,height:405,caption:'From the entrance: floor switches tilt the platforms to roll the glowing balls into their sockets.',alt:'Ree Dahee’s first tilting platform and glowing ball, viewed from the entrance.'},
  'tahno-o-ah':{file:'tahno',width:720,height:405,caption:'After blasting the rubble, the shrine stands inside the cave. The Climbing Boots chest is inside the shrine.',alt:'Tahno O’ah Shrine surrounded by the rock walls of its cave.'}
};
const regionStyle=phase=>REGIONS[phase]?` style="--region-art:url('assets/artwork/${REGIONS[phase]}.webp')"`:'';
const rewardImage=(id,kind)=>REWARDS[id]?`<span class="${kind}" aria-hidden="true"><img src="assets/artwork/${REWARDS[id]}.webp" width="72" height="72" alt="" decoding="async" ${kind==='item-art'?'loading="lazy"':''}></span>`:'';
const KEY='hyrule-mobility-v1',READING_KEY='hyrule-mobility-reading-v2';
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const stepById=id=>DATA.steps.find(s=>s.id===id);
const referenceById=id=>MAP_REFERENCES.points.find(p=>p.id===id);
const mapShrines=MAP_REFERENCES.points.filter(p=>p.kind==='shrine'&&p.walkthrough).map(p=>({...p,name:p.name.replace(/ Shrine$/,'')}));
const shrineById=id=>DATA.shrines.find(s=>s.walkthrough===id)||mapShrines.find(s=>s.walkthrough===id);
const nativeShrines=mapShrines.map(p=>p.walkthrough);
const count=(value,max)=>typeof value==='number'&&Number.isFinite(value)?Math.max(0,Math.min(max,Math.floor(value))):0;
function emptyProgress(){return {version:2,done:{},skipped:{},shrines:{},materials:{},milestones:{},vessels:0};}
function readProgress(data){
  const result=emptyProgress();if(!record(data))return result;
  for(const [field,keys] of [['done',DATA.steps.map(s=>s.id)],['skipped',DATA.steps.filter(s=>s.optional).map(s=>s.id)],['shrines',DATA.shrines.map(s=>s.name)]]){
    for(const id of keys)if(record(data[field])&&data[field][id]===true)result[field][id]=true;
  }
  result.vessels=count(data.vessels,10);DATA.materials.forEach((m,i)=>result.materials[i]=count(record(data.materials)?data.materials[i]:0,m[2]));
  // The former combined outcome implies both rewards; skipping it skips both.
  if(data.version!==2){if(result.done.cycle&&stepById('galeplus'))result.done.galeplus=true;if(result.skipped.cycle&&stepById('galeplus'))result.skipped.galeplus=true;}
  for(const step of DATA.steps){
    const milestones=step.milestones||[];
    for(const m of milestones)if(result.done[step.id]||(record(data.milestones)&&data.milestones[m.id]===true))result.milestones[m.id]=true;
    if(milestones.length&&result.milestones[milestones.at(-1).id]){result.done[step.id]=true;milestones.forEach(m=>result.milestones[m.id]=true);}
    if(result.done[step.id])delete result.skipped[step.id];
  }
  return result;
}
let state=emptyProgress();try{state=readProgress(JSON.parse(localStorage.getItem(KEY)||'null'));}catch{}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));$('#storage-error').hidden=true;}catch{$('#storage-error').hidden=false;}}
function saveProgress(){write(KEY,state);}
const nextObjective=()=>DATA.steps.find(s=>!s.optional&&!s.dlc&&!state.done[s.id]);
const shrineCount=()=>DATA.shrines.filter(s=>state.shrines[s.name]).length;
function validRef(ref){return record(ref)&&((ref.kind==='objective'&&!!stepById(ref.id))||(ref.kind==='shrine'&&!!shrineById(ref.id))||ref.kind==='stamina');}
const refKey=ref=>ref.kind+':'+(ref.id||'');
const sameRef=(a,b)=>a&&b&&refKey(a)===refKey(b);
const requiredIn=phase=>DATA.steps.filter(s=>s.phase===Number(phase)&&!s.optional&&!s.dlc);
function blankReading(){return {chapters:[String(nextObjective()?.phase||1)],shrineLists:[],routeScroll:0,readers:{},cameras:{},nav:{mode:'route'},focus:null};}
let ui=blankReading();
try{
  const stored=JSON.parse(localStorage.getItem(READING_KEY)||'null');
  if(record(stored)){
    if(Array.isArray(stored.chapters))ui.chapters=stored.chapters.filter(p=>Object.hasOwn(DATA.phases,p));
    if(Array.isArray(stored.shrineLists))ui.shrineLists=stored.shrineLists.filter(p=>Object.hasOwn(DATA.phases,p));
    ui.routeScroll=count(stored.routeScroll,100000);
    if(typeof stored.focus==='string'&&stored.focus.length<100)ui.focus=stored.focus;
    if(record(stored.readers))for(const [key,value] of Object.entries(stored.readers)){
      if(record(value)&&(['stamina:',...DATA.steps.map(s=>'objective:'+s.id),...nativeShrines.map(id=>'shrine:'+id)].includes(key)))ui.readers[key]={scroll:count(value.scroll,100000),open:Array.isArray(value.open)?value.open.filter(v=>typeof v==='string'&&v.length<100):[]};
    }
    if(record(stored.cameras))for(const [key,value] of Object.entries(stored.cameras))if(record(value)&&key.length<150&&Array.isArray(value.center)&&value.center.length===2&&value.center.every(Number.isFinite)&&Number.isFinite(value.scale)&&value.scale>0)ui.cameras[key]=value;
    if(record(stored.nav))ui.nav=stored.nav;
  }
}catch{}
let nav={mode:'route',index:0},renderedReader=null,restoring=false,saveTimer;
const desktop=matchMedia('(min-width: 900px)');
function memo(ref){return ui.readers[refKey(ref)]??=( {scroll:0,open:[]} );}
function capture(){
  if(!restoring){ui.routeScroll=$('#route-scroll').scrollTop;if(renderedReader&&nav.mode==='reader')memo(renderedReader).scroll=$('#reader-scroll').scrollTop;}
  ui.nav={mode:nav.mode,ref:nav.ref,mapWalk:nav.mapWalk,mapKey:nav.mapKey,selection:nav.selection};
}
function persist(){clearTimeout(saveTimer);capture();write(READING_KEY,ui);}
function soon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,120);}
function announce(text){$('#announcements').textContent=text;}
function sanitized(target){
  const mode=['route','reader','map'].includes(target?.mode)?target.mode:'route';
  const ref=validRef(target?.ref)?{kind:target.ref.kind,id:target.ref.id}:null;
  if(mode==='reader'&&!ref)return {mode:'route'};
  const mapWalk=WALKTHROUGHS[target?.mapWalk]?.locations.length?target.mapWalk:null;
  const mapKey=mode==='map'?(ref?(['route','shrines'].includes(target.mapKey)?target.mapKey:ref.kind==='stamina'?'shrines':refKey(ref)+'@'+(mapWalk||'main')):'route'):null;
  return {mode,ref,mapWalk,mapKey,selection:typeof target?.selection==='string'?target.selection:null};
}
function urlFor(target){
  const prefix=location.pathname+location.search;
  if(target.mode==='route')return prefix;
  if(target.mode==='reader')return prefix+'#'+target.ref.kind+'/'+encodeURIComponent(target.ref.id||'');
  return prefix+'#map'+(target.ref?'/'+target.ref.kind+'/'+encodeURIComponent(target.ref.id||'')+(target.mapWalk?'/'+target.mapWalk:''):'');
}
function navigate(target){
  persist();const next=sanitized(target);
  if(next.mode===nav.mode&&sameRef(next.ref,nav.ref)&&next.mapKey===nav.mapKey)return;
  const parent={mode:nav.mode,ref:nav.ref,mapKey:nav.mapKey,index:nav.index};
  nav={...next,index:nav.index+1,parent,mobility:2};history.pushState(nav,'',urlFor(nav));applyNavigation(true);persist();
}
function returnRoute(){persist();if(nav.index>0)history.go(-nav.index);else{nav={mode:'route',index:0,mobility:2};history.replaceState(nav,'',urlFor(nav));applyNavigation(true);persist();}}
function returnReader(){
  const reference=referenceById(nav.selection);
  if(reference?.walkthrough&&!sameRef(nav.ref,{kind:'shrine',id:reference.walkthrough})){openReader({kind:'shrine',id:reference.walkthrough});return;}
  if(!nav.ref)return;
  if(nav.parent?.mode==='reader'&&sameRef(nav.parent.ref,nav.ref)){persist();history.back();}
  else navigate({mode:'reader',ref:nav.ref});
}
function openReader(ref){if(!validRef(ref))return;if(nav.mode==='route')ui.focus=refKey(ref);navigate({mode:'reader',ref});}
function openMap(walk=null){
  if(nav.mode==='reader'&&nav.parent?.mode==='map'&&!walk){persist();history.back();return;}
  if(nav.mode!=='reader'){navigate({mode:'map'});return;}
  navigate({mode:'map',ref:nav.ref,mapWalk:walk});
}
window.addEventListener('popstate',event=>{
  persist();const incoming=event.state?.mobility===2?event.state:{mode:'route',index:0};
  nav={...sanitized(incoming),index:count(incoming.index,1000),parent:incoming.parent,mobility:2};applyNavigation(true);persist();
});
function applyNavigation(focus=false){
  restoring=true;const mode=nav.mode;document.body.dataset.mode=mode;
  $('#map-view').hidden=mode!=='map';$('#reader-view').hidden=mode!=='reader';
  const hideRoute=mode==='map'||(mode==='reader'&&!desktop.matches);$('#route-view').inert=hideRoute;$('#route-view').setAttribute('aria-hidden',String(hideRoute));
  if(mode==='reader')renderReader();
  if(mode==='map')renderMap();else Terrain.hide();
  updateSelection();
  $('#route-button span').textContent=mode==='route'?'Route':'‹ Route';$('#route-button').setAttribute('aria-current',mode==='route'?'page':'false');
  const target=mapReaderTarget(),read=mode==='map'&&target;
  $('#context-button span').textContent=read?'Read':'Map';$('#context-button use').setAttribute('href',read?'#i-guide':'#i-map');
  $('#context-button').setAttribute('aria-current',mode==='map'&&!read?'page':'false');
  $('#context-button').setAttribute('aria-label',read?'Read '+readerInfo(target).title:'Map');
  $('#context-button').disabled=mode==='map'&&!target;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    $('#route-scroll').scrollTop=ui.routeScroll;
    if(mode==='reader')$('#reader-scroll').scrollTop=memo(nav.ref).scroll;
    if(mode==='map')Terrain.resize();
    restoring=false;
    if(focus){
      if(mode==='reader')$('#reader-title').focus({preventScroll:true});
      else if(mode==='map')$('#terrain-map').focus({preventScroll:true});
      else{const button=$$('[data-open]').find(b=>b.dataset.open===ui.focus);(button||$('#route-scroll')).focus({preventScroll:true});}
    }
  }));
}
$('#route-button').onclick=()=>{if(nav.mode!=='route')returnRoute();};
$('#context-button').onclick=()=>nav.mode==='map'?returnReader():openMap();
$('.wordmark').onclick=event=>{event.preventDefault();returnRoute();};
$('#stamina-open').onclick=()=>openReader({kind:'stamina'});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.mode!=='route'){event.preventDefault();if(nav.mode==='map'&&nav.ref)returnReader();else returnRoute();}});
$('#route-scroll').addEventListener('scroll',()=>{if(!restoring)soon()},{passive:true});
$('#reader-scroll').addEventListener('scroll',()=>{if(!restoring)soon()},{passive:true});
window.addEventListener('pagehide',persist);document.addEventListener('visibilitychange',()=>{if(document.hidden)persist();});
desktop.addEventListener('change',()=>{capture();applyNavigation();});
function chapterStatus(phase){
  const required=requiredIn(phase),steps=DATA.steps.filter(s=>s.phase===Number(phase));
  if(required.length)return {done:required.filter(s=>state.done[s.id]).length,total:required.length,optional:false};
  return {done:steps.filter(s=>state.done[s.id]||state.skipped[s.id]).length,total:steps.length,optional:true};
}
function renderRoute(){
  const saved=$('#route-scroll').scrollTop,next=nextObjective();
  $('#objective-list').innerHTML=Object.entries(DATA.phases).map(([phase,title])=>{
    const steps=DATA.steps.filter(s=>s.phase===Number(phase)),status=chapterStatus(phase);
    return `<details class="chapter ${next?.phase===Number(phase)?'current-chapter':''}" data-chapter="${phase}" ${ui.chapters.includes(phase)?'open':''}>
      <summary${regionStyle(phase)}><span class="chapter-arrow">${icon('chevron')}</span><h2>${esc(title)}</h2><span class="chapter-count" aria-label="${status.done} of ${status.total} ${status.optional?'optional objectives resolved':'route objectives acquired'}">${status.optional?'Optional · ':''}${status.done}/${status.total}</span></summary>
      <div class="chapter-content">${steps.map(step=>{
        const done=!!state.done[step.id],skipped=!!state.skipped[step.id],milestones=step.milestones||[],partial=milestones.filter(m=>state.milestones[m.id]).length;
        return `<button class="objective ${next?.id===step.id?'is-next':''} ${done?'is-done':''} ${skipped?'is-skipped':''}" data-open="objective:${step.id}" id="objective-${step.id}">
          ${rewardImage(step.id,'item-art')||`<span class="order">${String(DATA.steps.indexOf(step)+1).padStart(2,'0')}</span>`}<span class="identity"><span class="title-line"><span class="objective-title">${esc(step.title)}</span>${step.optional?`<span class="optional">${step.dlc?'DLC':'Optional'}</span>`:''}</span><span class="location">${esc(step.loc)}</span>${!done&&!skipped?`<span class="benefit">${partial?`${partial}/${milestones.length} · `:''}${esc(step.benefit)}</span>`:''}</span><span class="row-status">${done?icon('check'):skipped?'—':icon('chevron')}</span></button>`;
      }).join('')}${chapterShrines(phase)}</div></details>`;
  }).join('');
  $('#route-scroll').scrollTop=saved;updateStatus();updateSelection();
}
function chapterShrines(phase){
  const shrines=DATA.shrines.filter(s=>s.phase===Number(phase));
  return `<details class="shrine-disclosure" data-shrine-list="${phase}" ${ui.shrineLists.includes(phase)?'open':''}><summary>Shrines along this leg</summary>${shrines.map(s=>`<button class="shrine-row" data-open="shrine:${s.walkthrough}"><span>${esc(s.name)}</span>${state.shrines[s.name]?icon('check'):icon('chevron')}</button>`).join('')}</details>`;
}
function updateSelection(){
  $$('.objective').forEach(button=>button.classList.toggle('selected',nav.mode!=='route'&&nav.ref?.kind==='objective'&&button.dataset.open==='objective:'+nav.ref.id));
}
function updateStatus(){
  const required=DATA.steps.filter(s=>!s.optional&&!s.dlc),done=required.filter(s=>state.done[s.id]).length;
  $('#route-count').textContent=`${done}/${required.length}`;$('#route-count').setAttribute('aria-label',`${done} of ${required.length} route objectives acquired`);
  const wheels=(1+state.vessels*.2).toFixed(1);$('#wheel-count').textContent=wheels;$('#stamina-open').setAttribute('aria-label',`Stamina: ${wheels} wheels`);
}
function readerInfo(ref){
  if(ref.kind==='objective'){const s=stepById(ref.id);return {title:s.title,context:DATA.phases[s.phase],location:s.loc};}
  if(ref.kind==='shrine'){const s=shrineById(ref.id);return {title:s.name+' Shrine',context:s.region,location:''};}
  return {title:'Stamina',context:'Mobility',location:''};
}
function materialMarkup(ids){
  if(!ids.length)return '';
  return `<div class="material-list"><p class="materials-caption">For all three pieces</p>${ids.map(i=>{
    const m=DATA.materials[i],n=state.materials[i]||0;
    return `<div class="material-row" data-material-row="${i}"><span>${esc(m[1])}</span><div class="counter"><button data-material="${i}" data-delta="-1" aria-label="Remove ${esc(m[1])}" ${n<=0?'disabled':''}>${icon('minus')}</button><output>${n}/${m[2]}</output><button data-material="${i}" data-delta="1" aria-label="Add ${esc(m[1])}" ${n>=m[2]?'disabled':''}>${icon('plus')}</button></div></div>`;
  }).join('')}</div>`;
}
const DIAGRAMS={
 'shee-vaneer':'Gate at top, viewing platform below. Rows from the gate: columns 5, 1, 2, 4, 2.',
 'shee-venath':'Gate at top, viewing platform below. Rows from the gate: columns 2, 4, 1, 3, 5.',
 windmills:'Airflow viewed from the entrance: far left right, far right toward you; interior fans left; near left right, near right away from you.',
 medoh:'From tail to beak: left wing — alcove, bomb channel, underside. Right wing — gondola and windmills. Main control on the roof.',
 'color-count':'Red slot 1, green slot 2, yellow slot 2, blue/violet slot 4. One orb per color row.',
 'final-trial':'From the entrance: near left electricity, near right fire, far left water, far right wind.'
};
function isOpen(key){return nav.ref&&memo(nav.ref).open.includes(key);}
function sourceLabel(url){const parsed=new URL(url);return parsed.hostname.replace(/^www\./,'')+' · '+decodeURIComponent(parsed.pathname.split('/').filter(Boolean).pop()).replaceAll('_',' ').replaceAll('-',' ');}
function needsMapLink(entry){
  if(!entry.locations.length)return false;
  const primary=nav.ref?.kind==='objective'?stepById(nav.ref.id)?.xy:nav.ref?.kind==='shrine'?shrineById(nav.ref.id)?.xy:null;
  return !primary||entry.locations.length>1||entry.locations.some(p=>p.xy[0]!==primary[0]||p.xy[1]!==primary[1]);
}
function walkthroughContent(id){
  const entry=WALKTHROUGHS[id];if(!entry)return '';
  const scene=SCENES[id];
  return `${entry.intro?`<p class="walk-intro">${esc(entry.intro)}</p>`:''}${entry.steps.length?`<ol class="walk-steps">${entry.steps.map(text=>`<li>${esc(text)}</li>`).join('')}</ol>`:''}
    ${scene?`<figure class="walk-scene"><img src="assets/artwork/${scene.file}.webp" width="${scene.width}" height="${scene.height}" alt="${esc(scene.alt)}" loading="lazy" decoding="async"><figcaption>${esc(scene.caption)}</figcaption></figure>`:''}
    ${entry.diagram?`<figure class="walk-diagram"><img src="assets/diagrams/${entry.diagram}.svg" width="560" height="380" alt="${esc(DIAGRAMS[entry.diagram])}" loading="lazy"><figcaption>${esc(DIAGRAMS[entry.diagram])}</figcaption></figure>`:''}
    ${needsMapLink(entry)?`<button class="walk-map" data-walk-map="${id}">${icon('pin')}Map</button>`:''}
    ${entry.children.map(walkthroughMarkup).join('')}
    ${entry.sources.length?`<details class="walk-sources" data-disclosure="sources:${id}" ${isOpen('sources:'+id)?'open':''}><summary>Sources</summary><ul>${entry.sources.map(url=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(sourceLabel(url))}</a></li>`).join('')}</ul></details>`:''}`;
}
function walkthroughMarkup(id){
  const entry=WALKTHROUGHS[id],step=nav.ref?.kind==='objective'?stepById(nav.ref.id):null;
  const milestone=step?.milestones?.find(m=>m.walkthrough===id),final=milestone&&step.milestones.at(-1)===milestone;
  // Outcome checks share their walkthrough header; no second checklist or duplicate Done button.
  return `<div class="walk-section ${milestone?'has-checkpoint':''}"><details class="native-walkthrough" data-walkthrough="${id}" data-disclosure="walk:${id}" ${isOpen('walk:'+id)?'open':''}><summary>${esc(final?milestone.label:entry.title)}</summary><div class="walk-content">${walkthroughContent(id)}</div></details>${milestone?`<button class="checkpoint ${state.milestones[milestone.id]?'checked':''}" data-complete="${milestone.id}" aria-pressed="${!!state.milestones[milestone.id]}" aria-label="${esc(milestone.label)}"><span class="check-box">${state.milestones[milestone.id]?icon('check'):''}</span></button>`:''}</div>`;
}
function completeMarkup(id,label,done){return `<button class="completion ${done?'checked':''}" data-complete="${id}" aria-pressed="${!!done}"><span class="check-box">${done?icon('check'):''}</span>${esc(label)}</button>`;}
function objectiveContent(step){
  return `${step.requires.length?`<p class="prerequisites">${esc(step.requires.join(' · '))}</p>`:''}
    <ol class="instructions">${step.tasks.map(text=>`<li>${esc(text)}</li>`).join('')}</ol>${step.cost?`<p class="price">${esc(step.cost)}</p>`:''}
    ${(step.related||[]).map(id=>`<button class="related-objective" data-open="objective:${id}">${icon('guide')}${esc(stepById(id).title)}</button>`).join('')}${materialMarkup(step.materials)}${step.tip?`<p class="game-tip">${esc(step.tip)}</p>`:''}
    ${step.walkthroughs.map(walkthroughMarkup).join('')}
    ${(!step.milestones?.length||step.optional)?`<div class="outcomes">${!step.milestones?.length?completeMarkup(step.id,'Acquired',state.done[step.id]):''}${step.optional?`<button class="skip-button" data-skip="${step.id}">${state.skipped[step.id]?'Restore objective':'Skip objective'}</button>`:''}</div>`:''}`;
}
function staminaContent(){
  const unspent=Math.max(0,shrineCount()-state.vessels*4);
  return `<div class="stamina-wheels" aria-hidden="true">${[0,1,2].map(i=>`<svg viewBox="0 0 36 36"><circle class="wheel-track" cx="18" cy="18" r="13"/><circle class="wheel-fill" cx="18" cy="18" r="13" style="stroke-dashoffset:${81.68*(1-Math.max(0,Math.min(1,1+state.vessels*.2-i)))}"/></svg>`).join('')}</div>
    <p class="stamina-total">${(1+state.vessels*.2).toFixed(1)} / 3 wheels · ${shrineCount()} shrines cleared</p>
    <div class="vessel-row"><span>Vessels redeemed</span><div class="counter"><button data-vessel="-1" aria-label="Remove stamina vessel" ${state.vessels<=0?'disabled':''}>${icon('minus')}</button><output>${state.vessels}/10</output><button data-vessel="1" aria-label="Add stamina vessel" ${state.vessels>=10?'disabled':''}>${icon('plus')}</button></div></div>
    <p class="game-tip">Four Spirit Orbs buy one vessel at a Goddess Statue. Ten vessels give three full wheels.${unspent>=4?` ${Math.floor(unspent/4)} vessel${unspent>=8?'s':''} available.`:''}</p>`;
}
function renderReader(){
  if(!validRef(nav.ref))return;const info=readerInfo(nav.ref);
  $('#reader-title').textContent=info.title;$('#reader-context').textContent=info.context;$('#reader-location').textContent=info.location;$('#reader-location').hidden=!info.location;
  const header=$('.reader-header'),step=nav.ref.kind==='objective'?stepById(nav.ref.id):null;
  header.querySelector('.reward-art')?.remove();header.classList.remove('has-reward');header.style.removeProperty('--region-art');
  if(step){
    if(REGIONS[step.phase])header.style.setProperty('--region-art',`url('assets/artwork/${REGIONS[step.phase]}.webp')`);
    if(REWARDS[step.id]){header.insertAdjacentHTML('beforeend',rewardImage(step.id,'reward-art'));header.classList.add('has-reward');}
  }
  $('#reader-content').innerHTML=nav.ref.kind==='objective'?objectiveContent(stepById(nav.ref.id)):nav.ref.kind==='shrine'?walkthroughContent(nav.ref.id)+(DATA.shrines.some(s=>s.walkthrough===nav.ref.id)?`<div class="outcomes">${completeMarkup('shrine:'+nav.ref.id,'Cleared',state.shrines[shrineById(nav.ref.id).name])}</div>`:''):staminaContent();
  renderedReader={...nav.ref};
}
function refreshProgress(button){
  capture();const focus=button?.dataset.complete?`[data-complete="${button.dataset.complete}"]`:button?.dataset.skip?`[data-skip="${button.dataset.skip}"]`:null;
  saveProgress();renderRoute();if(nav.mode==='reader'){renderReader();$('#reader-scroll').scrollTop=memo(nav.ref).scroll;if(focus)$('#reader-content').querySelector(focus)?.focus({preventScroll:true});}
  if(nav.mode==='map')renderMap();persist();
}
function setAcquired(step,done){
  state.done[step.id]=done;
  if(done){delete state.skipped[step.id];step.clears.forEach(name=>state.shrines[name]=true);if(step.id==='plateau')state.vessels=Math.max(1,state.vessels);(step.milestones||[]).forEach(m=>state.milestones[m.id]=true);}
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.open){const [kind,id]=b.dataset.open.split(':');openReader({kind,id});}
  if(b.dataset.walkMap)openMap(b.dataset.walkMap);
  if(b.dataset.complete){
    const id=b.dataset.complete;
    if(id.startsWith('shrine:')){const shrine=shrineById(id.slice(7));state.shrines[shrine.name]=!state.shrines[shrine.name];}
    else if(stepById(id))setAcquired(stepById(id),!state.done[id]);
    else{
      const step=DATA.steps.find(s=>s.milestones?.some(m=>m.id===id));if(!step)return;
      state.milestones[id]=!state.milestones[id];if(state.milestones[id])delete state.skipped[step.id];const final=step.milestones.at(-1).id;
      if(id===final)setAcquired(step,state.milestones[id]);
      else if(!state.milestones[id]){state.done[step.id]=false;state.milestones[final]=false;}
    }
    refreshProgress(b);announce('Progress updated.');
  }
  if(b.dataset.skip){const step=stepById(b.dataset.skip);if(!step?.optional)return;state.skipped[step.id]=!state.skipped[step.id];if(state.skipped[step.id]){state.done[step.id]=false;if(step.milestones?.length)state.milestones[step.milestones.at(-1).id]=false;}refreshProgress(b);}
  if(b.dataset.material!==undefined){
    const i=Number(b.dataset.material),m=DATA.materials[i];if(!m)return;
    state.materials[i]=Math.max(0,Math.min(m[2],(state.materials[i]||0)+Number(b.dataset.delta)));saveProgress();
    const row=b.closest('.material-row'),n=state.materials[i];row.querySelector('output').textContent=`${n}/${m[2]}`;row.querySelector('[data-delta="-1"]').disabled=n===0;row.querySelector('[data-delta="1"]').disabled=n===m[2];
    if(b.disabled)row.querySelector('button:not([disabled])')?.focus({preventScroll:true});
  }
  if(b.dataset.vessel){state.vessels=Math.max(0,Math.min(10,state.vessels+Number(b.dataset.vessel)));capture();saveProgress();renderRoute();renderReader();$('#reader-scroll').scrollTop=memo(nav.ref).scroll;$('#reader-content').querySelector(`[data-vessel="${b.dataset.vessel}"]:not([disabled])`)?.focus({preventScroll:true});}
});
document.addEventListener('toggle',event=>{
  const e=event.target;if(!e.isConnected)return;
  if(e.dataset.chapter){const phase=e.dataset.chapter;ui.chapters=ui.chapters.filter(p=>p!==phase);if(e.open)ui.chapters.push(phase);soon();}
  if(e.dataset.shrineList){const phase=e.dataset.shrineList;ui.shrineLists=ui.shrineLists.filter(p=>p!==phase);if(e.open)ui.shrineLists.push(phase);soon();}
  if(e.dataset.disclosure&&nav.ref&&$('#reader-content').contains(e)){
    const entry=memo(nav.ref);entry.open=entry.open.filter(k=>k!==e.dataset.disclosure);if(e.open)entry.open.push(e.dataset.disclosure);soon();
  }
},true);
function mapModel(){
  if(nav.mapKey==='shrines')return {title:'Shrines',points:DATA.shrines.map((s,i)=>({id:'shrine:'+s.walkthrough,mark:String(i+1),label:s.name+' Shrine',xy:s.xy,ref:{kind:'shrine',id:s.walkthrough},done:!!state.shrines[s.name]}))};
  if(nav.mapKey==='route')return {title:'Route map',route:true,points:DATA.steps.map((s,i)=>({id:'objective:'+s.id,mark:String(i+1),label:s.title,xy:s.xy,ref:{kind:'objective',id:s.id},focus:s.id===nextObjective()?.id,done:!!state.done[s.id],skipped:!!state.skipped[s.id]}))};
  const entry=WALKTHROUGHS[nav.mapWalk];
  if(entry?.locations.length)return {title:entry.title,points:entry.locations.map((p,i)=>({id:nav.mapWalk+':'+i,mark:String.fromCharCode(65+i),label:p.label,xy:p.xy,ref:nav.ref}))};
  if(nav.ref.kind==='objective'){const s=stepById(nav.ref.id);return {title:s.title,points:[{id:'objective:'+s.id,mark:String(DATA.steps.indexOf(s)+1),label:s.loc,xy:s.xy,ref:nav.ref}]};}
  if(nav.ref.kind==='shrine'){const s=shrineById(nav.ref.id);return {title:s.name+' Shrine',points:[{id:'shrine:'+s.walkthrough,mark:'A',label:s.region,xy:s.xy,ref:nav.ref}]};}
  return {title:'Shrines',points:DATA.shrines.map((s,i)=>({id:'shrine:'+s.walkthrough,mark:String(i+1),label:s.name+' Shrine',xy:s.xy,ref:{kind:'shrine',id:s.walkthrough},done:!!state.shrines[s.name]}))};
}
function mapReaderTarget(){const reference=referenceById(nav.selection);return nav.mode==='map'&&reference?.walkthrough?{kind:'shrine',id:reference.walkthrough}:nav.ref;}
function updateMapAction(){
  const target=mapReaderTarget();$('#context-button span').textContent=target?'Read':'Map';$('#context-button use').setAttribute('href',target?'#i-guide':'#i-map');$('#context-button').setAttribute('aria-label',target?'Read '+readerInfo(target).title:'Map');$('#context-button').disabled=!target;
}
function renderMap(){
  const model=mapModel();$('#map-location').textContent=model.title;
  const selected=referenceById(nav.selection)||model.points.find(p=>p.id===nav.selection)||(!model.route&&model.points.length===1?model.points[0]:null);
  if(selected)nav.selection=selected.id;
  $('#map-selected').textContent=selected?.name||selected?.label||'';$('#map-selected').hidden=!selected;
  $('[data-zoom="fit"]').setAttribute('aria-label',model.route?'Show Hyrule':'Show guide locations');
  Terrain.show({...model,key:nav.mapKey,selected:nav.selection,camera:ui.cameras[nav.mapKey],
    onCamera:camera=>{ui.cameras[nav.mapKey]=camera;soon();},
    onSelect:point=>{nav.selection=point.id;if(!point.reference&&(model.route||nav.mapKey==='shrines'))nav.ref=point.ref;$('#map-selected').textContent=point.name||point.label;$('#map-selected').hidden=false;history.replaceState(nav,'',urlFor(nav));updateMapAction();soon();}
  });
}
window.addEventListener('storage',event=>{if(event.key!==KEY)return;try{state=readProgress(JSON.parse(event.newValue||'null'));}catch{return;}capture();renderRoute();if(nav.mode==='reader'){renderReader();$('#reader-scroll').scrollTop=memo(nav.ref).scroll;}if(nav.mode==='map')renderMap();});
function initialTarget(){
  const bits=location.hash.slice(1).split('/').map(part=>{try{return decodeURIComponent(part);}catch{return '';}});
  if(['objective','shrine','stamina'].includes(bits[0]))return sanitized({mode:'reader',ref:{kind:bits[0],id:bits[1]}});
  if(bits[0]==='map')return sanitized({mode:'map',ref:bits[1]?{kind:bits[1],id:bits[2]}:null,mapWalk:bits[3]});
  return sanitized(ui.nav);
}
renderRoute();
if(history.state?.mobility===2){nav={...sanitized(history.state),index:count(history.state.index,1000),parent:history.state.parent,mobility:2};}
else{
  const target=initialTarget();nav={mode:'route',index:0,mobility:2};history.replaceState(nav,'',urlFor(nav));
  if(target.mode!=='route'){nav={...target,index:1,parent:{mode:'route',index:0},mobility:2};history.pushState(nav,'',urlFor(nav));}
}
applyNavigation();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{}));
