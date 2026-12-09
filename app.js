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
function validRef(ref){return record(ref)&&((ref.kind==='objective'&&!!stepById(ref.id))||(ref.kind==='shrine'&&!!shrineById(ref.id))||(ref.kind==='walkthrough'&&!!WALKTHROUGHS[ref.id])||(ref.kind==='reference'&&!!REFERENCE_DATA.entries[ref.id])||ref.kind==='stamina');}
const walkRef=id=>nativeShrines.includes(id)?{kind:'shrine',id}:{kind:'walkthrough',id};
const refKey=ref=>ref.kind+':'+(ref.id||'');
const sameRef=(a,b)=>a&&b&&refKey(a)===refKey(b);
const requiredIn=phase=>DATA.steps.filter(s=>s.phase===Number(phase)&&!s.optional&&!s.dlc);
function blankReading(){return {chapters:[String(nextObjective()?.phase||1)],shrineLists:[],routeScroll:0,referenceScroll:0,referenceGroups:[],readers:{},cameras:{},nav:{mode:'route'},focus:null};}
let ui=blankReading();
const readerKeys=['stamina:',...DATA.steps.map(s=>'objective:'+s.id),...nativeShrines.map(id=>'shrine:'+id),...Object.keys(WALKTHROUGHS).map(id=>'walkthrough:'+id),...Object.keys(REFERENCE_DATA.entries).map(id=>'reference:'+id)];
try{
 const stored=JSON.parse(localStorage.getItem(READING_KEY)||'null');
 if(record(stored)){
  if(Array.isArray(stored.chapters))ui.chapters=stored.chapters.filter(p=>Object.hasOwn(DATA.phases,p));
  if(Array.isArray(stored.shrineLists))ui.shrineLists=stored.shrineLists.filter(p=>Object.hasOwn(DATA.phases,p));
  if(Array.isArray(stored.referenceGroups))ui.referenceGroups=stored.referenceGroups.filter(p=>REFERENCE_DATA.categories.some(c=>c.id===p));
  ui.routeScroll=count(stored.routeScroll,100000);ui.referenceScroll=count(stored.referenceScroll,100000);
  if(typeof stored.focus==='string')ui.focus=stored.focus;
  if(record(stored.readers))for(const [key,value] of Object.entries(stored.readers))if(record(value)&&readerKeys.includes(key))ui.readers[key]={scroll:count(value.scroll,100000),open:Array.isArray(value.open)?value.open.filter(v=>typeof v==='string'&&v.length<100):[]};
  if(record(stored.cameras))for(const [key,value] of Object.entries(stored.cameras))if(record(value)&&key.length<150&&Array.isArray(value.center)&&value.center.length===2&&value.center.every(Number.isFinite)&&Number.isFinite(value.scale)&&value.scale>0)ui.cameras[key]=value;
  if(record(stored.nav))ui.nav=stored.nav;
 }
}catch{}
let nav={mode:'route',trail:[],mobility:3},renderedReader=null,restoring=false,saveTimer;
const copy=value=>JSON.parse(JSON.stringify(value));
function memo(ref){return ui.readers[refKey(ref)]??={scroll:0,open:[]};}
function capture(){
 if(!restoring){
  if(nav.mode==='route')ui.routeScroll=$('#route-scroll').scrollTop;
  if(nav.mode==='reference')ui.referenceScroll=$('#reference-scroll').scrollTop;
  if(nav.mode==='reader'&&renderedReader){nav.view={scroll:$('#reader-scroll').scrollTop,open:$$('#reader-content [data-disclosure][open]').map(e=>e.dataset.disclosure)};ui.readers[refKey(renderedReader)]=copy(nav.view);}
  if(nav.mode==='map'&&Terrain.inspect().visible)nav.camera=Terrain.camera();
 }
 if(['route','reference'].includes(nav.mode))nav.shell={chapters:[...ui.chapters],shrineLists:[...ui.shrineLists],routeScroll:ui.routeScroll,referenceScroll:ui.referenceScroll,referenceGroups:[...ui.referenceGroups]};
 ui.nav=copy(nav);
}
function persist(){clearTimeout(saveTimer);capture();write(READING_KEY,ui);if(history.state?.mobility===3)history.replaceState(copy(nav),'',urlFor(nav));}
function soon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,120);}
function announce(text){$('#announcements').textContent=text;}
function cleanFrame(target){
 const mode=['route','reference','reader','map'].includes(target?.mode)?target.mode:'route',ref=validRef(target?.ref)?{kind:target.ref.kind,id:target.ref.id}:null;
 if(mode==='reader'&&!ref)return {mode:'route'};
 const result={mode,entry:typeof target?.entry==='string'?target.entry:crypto.randomUUID()};if(ref)result.ref=ref;
 if(mode==='reader')result.view=record(target?.view)?{scroll:count(target.view.scroll,100000),open:Array.isArray(target.view.open)?target.view.open.filter(x=>typeof x==='string'):[]}:copy(memo(ref));
 if(mode==='map'){
  result.mapWalk=WALKTHROUGHS[target?.mapWalk]?target.mapWalk:null;
  result.mapRoute=typeof target?.mapRoute==='string'?target.mapRoute:ref?(result.mapWalk?'walkthrough:'+result.mapWalk:refKey(ref)):'world';
  result.mapKey=typeof target?.mapKey==='string'?target.mapKey:result.mapRoute;
  result.selection=typeof target?.selection==='string'?target.selection:null;
  if(record(target?.camera)&&Array.isArray(target.camera.center)&&target.camera.center.every(Number.isFinite)&&Number.isFinite(target.camera.scale))result.camera=target.camera;
  if(typeof target?.focusStop==='string')result.focusStop=target.focusStop;
 }
 if(record(target?.shell))result.shell=target.shell;
 if(typeof target?.focus==='string')result.focus=target.focus;
 return result;
}
function cleanNavigation(target){return {...cleanFrame(target),trail:Array.isArray(target?.trail)?(target.trail.length>200?[target.trail[0],...target.trail.slice(-199)]:target.trail).map(cleanFrame):[],mobility:3};}
function frame(){const result=copy(nav);delete result.trail;delete result.mobility;if(['route','reference'].includes(nav.mode))result.shell={chapters:[...ui.chapters],shrineLists:[...ui.shrineLists],routeScroll:ui.routeScroll,referenceScroll:ui.referenceScroll,referenceGroups:[...ui.referenceGroups]};const active=document.activeElement;result.focus=active?.id||active?.dataset.focus||null;return result;}
function urlFor(target){const prefix=location.pathname+location.search;if(target.mode==='route')return prefix;if(target.mode==='reference')return prefix+'#reference';if(target.mode==='reader')return prefix+'#'+target.ref.kind+'/'+encodeURIComponent(target.ref.id||'');return prefix+'#map'+(target.ref?'/'+target.ref.kind+'/'+encodeURIComponent(target.ref.id||'')+(target.mapWalk?'/'+target.mapWalk:''):'');}
function navigate(target){persist();const origin=frame(),next=cleanFrame(target);if(next.mode==='reader'&&nav.mode==='reader'&&sameRef(next.ref,nav.ref))return;history.replaceState({...origin,trail:copy(nav.trail),mobility:3},'',urlFor(nav));nav={...next,trail:[...nav.trail,origin],mobility:3};history.pushState(copy(nav),'',urlFor(nav));applyNavigation(true);persist();}
function goTab(mode){if(nav.mode===mode&&!nav.trail.length)return;persist();history.replaceState({...frame(),trail:copy(nav.trail),mobility:3},'',urlFor(nav));nav={mode,entry:crypto.randomUUID(),trail:[],mobility:3,...(mode==='map'?{mapRoute:'world',mapKey:'world'}:{})};history.pushState(copy(nav),'',urlFor(nav));applyNavigation(true);persist();}
function closeView(){if(nav.trail.length){persist();history.back();}}
function openReader(ref){if(validRef(ref))navigate({mode:'reader',ref});}
function openMap(routeKey=null,stop=null){
 const ref=nav.mode==='reader'?nav.ref:null;if(!ref){goTab('map');return;}
 // Re-enter the actual parent map rather than reconstructing it from the article.
 if(!routeKey&&nav.trail.at(-1)?.mode==='map'){closeView();return;}
 const key=routeKey||refKey(ref);navigate({mode:'map',ref,mapRoute:key,mapKey:key,selection:stop,focusStop:stop});
}
window.addEventListener('popstate',event=>{capture();nav=cleanNavigation(event.state?.mobility===3?event.state:event.state?.mobility===2?{...event.state,trail:defaultTrail(event.state)}:{mode:'route'});applyNavigation(true);persist();});
function applyNavigation(focus=false){
 restoring=true;const mode=nav.mode,overlay=mode==='reader'||(mode==='map'&&nav.trail.length>0);document.body.dataset.mode=mode;
 if(nav.shell&&['route','reference'].includes(mode)){Object.assign(ui,nav.shell);renderRoute();renderLibrary();}
 for(const name of ['route','reference','reader','map']){const el=$('#'+name+'-view');el.hidden=mode!==name;el.inert=mode!==name;el.setAttribute('aria-hidden',String(mode!==name));}
 $('#reader-view').removeAttribute('aria-owns');$('#map-view').removeAttribute('aria-owns');if(overlay)$('#'+mode+'-view').setAttribute('aria-owns','context-nav');
 $('#map-view').setAttribute('role',overlay?'dialog':'region');$('#map-view').setAttribute('aria-modal',String(!!overlay));
 $('#primary-nav').hidden=overlay;$('#context-nav').hidden=!overlay;$('#map-close').hidden=!(mode==='map'&&overlay);
 for(const [id,value] of [['route-button','route'],['reference-button','reference'],['world-button','map']])$('#'+id).setAttribute('aria-current',mode===value&&!overlay?'page':'false');
 const parent=nav.trail.at(-1),back=parent?.mode==='route'?'Route':parent?.mode==='reference'?'Reference':parent?.mode==='map'?'Map':'Back';$('#dismiss-button span').textContent=back;$('#dismiss-button').setAttribute('aria-label','Back to '+(parent?.ref?readerInfo(parent.ref).title:back));
 if(mode==='reader')renderReader();if(mode==='map')renderMap();else Terrain.hide();updateSelection();updateContextAction();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  $('#route-scroll').scrollTop=ui.routeScroll;$('#reference-scroll').scrollTop=ui.referenceScroll;
  if(mode==='reader')$('#reader-scroll').scrollTop=nav.view?.scroll||0;
  if(mode==='map')Terrain.resize();restoring=false;
  if(focus){const remembered=nav.focus&&($('[data-focus="'+CSS.escape(nav.focus)+'"]')||document.getElementById(nav.focus));if(remembered&&!remembered.closest('[hidden]'))remembered.focus({preventScroll:true});else(mode==='reader'?$('#reader-title'):mode==='map'?$('#terrain-map'):mode==='reference'?$('#reference-scroll'):$('#route-scroll')).focus({preventScroll:true});}
 }));
}
$('#route-button').onclick=()=>goTab('route');$('#reference-button').onclick=()=>goTab('reference');$('#world-button').onclick=()=>goTab('map');
$('#dismiss-button').onclick=closeView;$('#reader-close').onclick=closeView;$('#map-close').onclick=closeView;
$('#context-button').onclick=()=>{if(nav.mode==='reader')openMap();else{const ref=mapReaderTarget();if(ref)openReader(ref);}};
$('.wordmark').onclick=event=>{event.preventDefault();goTab('route');};$('#stamina-open').onclick=()=>openReader({kind:'stamina'});
document.addEventListener('keydown',event=>{if(event.key==='Tab'&&nav.trail.length){const surface=$('#'+nav.mode+'-view'),stops=[...surface.querySelectorAll('a[href],button:not(:disabled),summary,[tabindex="0"]'),...$('#context-nav').querySelectorAll('button:not(:disabled)')].filter(e=>e.getClientRects().length&&!e.closest('[hidden]')&&!e.closest('details:not([open]) > :not(summary)'));const first=stops[0],last=stops.at(-1);if(event.shiftKey&&(document.activeElement===first||!stops.includes(document.activeElement))){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}}if(event.key==='Escape'&&nav.trail.length){event.preventDefault();closeView();}});
for(const id of ['route-scroll','reference-scroll','reader-scroll'])$('#'+id).addEventListener('scroll',()=>{if(!restoring)soon()},{passive:true});
window.addEventListener('pagehide',persist);document.addEventListener('visibilitychange',()=>{if(document.hidden)persist();});
function defaultTrail(target){if(target.mode==='reader')return [{mode:target.ref?.kind==='reference'?'reference':'route'}];if(target.mode==='map'&&target.ref)return [{mode:'route'},{mode:'reader',ref:target.ref}];return [];}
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
 if(ref.kind==='walkthrough')return {title:WALKTHROUGHS[ref.id].title,context:'Walkthrough',location:''};
 if(ref.kind==='reference'){const e=REFERENCE_DATA.entries[ref.id];return {title:e.title,context:e.category,location:e.subtitle||''};}
 return {title:'Stamina',context:'Mobility',location:''};
}
const refHref=ref=>'#'+ref.kind+'/'+encodeURIComponent(ref.id||'');
function readerLink(ref,label,classes='context-link'){linkedTargets.add(refKey(ref));return `<a class="${classes}" href="${refHref(ref)}" data-open="${esc(refKey(ref))}">${esc(label)}</a>`;}
let linkedTargets=new Set();
function textMarkup(text){
 const explicit=/\[\[(reference|walkthrough|shrine|objective|location):([^|\]]+)\|([^\]]+)\]\]/g;
 const automatic=value=>{
  const route=nav.mode==='reader'?routeRecord(refKey(nav.ref)):null;
  const terms=[...(REFERENCE_DATA.terms||[]),...mapShrines.flatMap(s=>[...new Set([s.name,s.name+' Shrine',s.name.replaceAll("'",'’'),s.name.replaceAll("'",'’')+' Shrine'])].map(text=>({text,ref:{kind:'shrine',id:s.walkthrough}}))),...(route?.stops||[]).flatMap(p=>(p.mentions||[p.label]).map(text=>({text,route:refKey(nav.ref),stop:p.id})))].filter(t=>t.route||(validRef(t.ref)&&!sameRef(t.ref,nav.ref))).sort((a,b)=>b.text.length-a.text.length);
  if(!terms.length)return esc(value);let output='',position=0,links=0;const seen=new Set();
  const pattern=new RegExp(terms.map(t=>t.text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gi');
  for(const match of value.matchAll(pattern)){
   if(links>=3)break;const before=value[match.index-1]||'',after=value[match.index+match[0].length]||'';if(/[a-z]/i.test(before)||/[a-z]/i.test(after))continue;
   const term=terms.find(t=>t.text.toLowerCase()===match[0].toLowerCase()),target=term.route?term.route+'~'+term.stop:refKey(term.ref);if(seen.has(target))continue;seen.add(target);output+=esc(value.slice(position,match.index))+(term.route?`<a class="context-link location-link" href="#map" data-route-map="${esc(term.route)}" data-route-stop="${esc(term.stop)}">${esc(match[0])}</a>`:readerLink(term.ref,match[0]));position=match.index+match[0].length;links++;
  }
  return output+esc(value.slice(position));
 };
 let output='',position=0;
 for(const match of String(text).matchAll(explicit)){
  output+=automatic(String(text).slice(position,match.index));const [,kind,id,label]=match;
  if(kind==='location'){const [route,stop]=id.split('~');output+=`<a class="context-link location-link" href="#map" data-route-map="${esc(route)}" data-route-stop="${esc(stop||'')}">${esc(label)}</a>`;}
  else{const ref=kind==='walkthrough'?walkRef(id):{kind,id};output+=validRef(ref)?readerLink(ref,label):esc(label);}
  position=match.index+match[0].length;
 }
 return output+automatic(String(text).slice(position));
}
function renderLibrary(){
 $('#reference-list').innerHTML=REFERENCE_DATA.categories.map(category=>`<details class="reference-group chapter" data-reference-group="${esc(category.id)}" ${ui.referenceGroups.includes(category.id)?'open':''}><summary><span class="chapter-arrow">${icon('chevron')}</span><h2>${esc(category.title)}</h2></summary><div>${category.entries.map(item=>readerLink(item.ref,item.label||readerInfo(item.ref).title,'library-entry')).join('')}</div></details>`).join('');
 $$('#reference-list [data-open]').forEach(el=>el.dataset.focus='library-'+el.dataset.open);
}
function materialMarkup(ids){
  if(!ids.length)return '';
  return `<div class="material-list"><p class="materials-caption">For all three pieces</p>${ids.map(i=>{
    const m=DATA.materials[i],n=state.materials[i]||0;
    return `<div class="material-row" data-material-row="${i}"><span>${textMarkup(m[1])}</span><div class="counter"><button data-material="${i}" data-delta="-1" aria-label="Remove ${esc(m[1])}" ${n<=0?'disabled':''}>${icon('minus')}</button><output>${n}/${m[2]}</output><button data-material="${i}" data-delta="1" aria-label="Add ${esc(m[1])}" ${n>=m[2]?'disabled':''}>${icon('plus')}</button></div></div>`;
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
function isOpen(key){return (nav.view?.open||memo(nav.ref).open).includes(key);}
function sourceLabel(url){const parsed=new URL(url);return parsed.hostname.replace(/^www\./,'')+' · '+decodeURIComponent(parsed.pathname.split('/').filter(Boolean).pop()).replaceAll('_',' ').replaceAll('-',' ');}
function sourceMarkup(sources,id){return sources?.length?`<details class="walk-sources" data-disclosure="sources:${esc(id)}" ${isOpen('sources:'+id)?'open':''}><summary>Sources</summary><ul>${sources.map(url=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(sourceLabel(url))}</a></li>`).join('')}</ul></details>`:'';}
function walkthroughContent(id){
 const entry=WALKTHROUGHS[id];if(!entry)return '';const scene=SCENES[id];
 return `${entry.intro?`<p class="walk-intro">${textMarkup(entry.intro)}</p>`:''}${entry.steps.length?`<ol class="walk-steps">${entry.steps.map(text=>`<li>${textMarkup(text)}</li>`).join('')}</ol>`:''}
 ${scene?`<figure class="walk-scene"><img src="assets/artwork/${scene.file}.webp" width="${scene.width}" height="${scene.height}" alt="${esc(scene.alt)}" loading="lazy" decoding="async"><figcaption>${textMarkup(scene.caption)}</figcaption></figure>`:''}
 ${entry.diagram?`<figure class="walk-diagram"><img src="assets/diagrams/${entry.diagram}.svg" width="560" height="380" alt="${esc(DIAGRAMS[entry.diagram])}" loading="lazy"><figcaption>${esc(DIAGRAMS[entry.diagram])}</figcaption></figure>`:''}
 ${entry.children.length?`<div class="reader-sections">${entry.children.map(walkthroughMarkup).join('')}</div>`:''}${sourceMarkup(entry.sources,id)}`;
}
function walkthroughMarkup(id){
 const entry=WALKTHROUGHS[id],step=nav.ref?.kind==='objective'?stepById(nav.ref.id):null;
 const milestone=step?.milestones?.find(m=>m.walkthrough===id);if(!milestone&&linkedTargets.has(refKey(walkRef(id))))return '';const final=milestone&&step.milestones.at(-1)===milestone;
 return `<div class="walk-section ${milestone?'has-checkpoint':''}">${readerLink(walkRef(id),final?milestone.label:entry.title,'section-link')}${milestone?`<button class="checkpoint ${state.milestones[milestone.id]?'checked':''}" data-complete="${milestone.id}" aria-pressed="${!!state.milestones[milestone.id]}" aria-label="${esc(milestone.label)}"><span class="check-box">${state.milestones[milestone.id]?icon('check'):''}</span></button>`:''}</div>`;
}
function referenceContent(id){const e=REFERENCE_DATA.entries[id];return `${e.intro?`<p class="walk-intro">${textMarkup(e.intro)}</p>`:''}${(e.sections||[]).map(section=>`<section class="reference-section"><h3>${esc(section.title)}</h3>${section.body?`<p>${textMarkup(section.body)}</p>`:''}${section.items?`<ul>${section.items.map(t=>`<li>${textMarkup(t)}</li>`).join('')}</ul>`:''}</section>`).join('')}${e.steps?.length?`<ol class="walk-steps">${e.steps.map(t=>`<li>${textMarkup(t)}</li>`).join('')}</ol>`:''}${(e.related||[]).filter(ref=>!linkedTargets.has(refKey(ref))).map(ref=>readerLink(ref,readerInfo(ref).title,'section-link')).join('')}${sourceMarkup(e.sources,'reference:'+id)}`;}
function completeMarkup(id,label,done){return `<button class="completion ${done?'checked':''}" data-complete="${id}" aria-pressed="${!!done}"><span class="check-box">${done?icon('check'):''}</span>${esc(label)}</button>`;}
function objectiveContent(step){
  return `${step.requires.length?`<p class="prerequisites">${textMarkup(step.requires.join(' · '))}</p>`:''}
    <ol class="instructions">${step.tasks.map(text=>`<li>${textMarkup(text)}</li>`).join('')}</ol>${step.cost?`<p class="price">${esc(step.cost)}</p>`:''}
    ${step.tip?`<p class="game-tip">${textMarkup(step.tip)}</p>`:''}
    ${[...new Set([...step.walkthroughs,...(step.milestones||[]).map(m=>m.walkthrough)])].map(walkthroughMarkup).join('')}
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
 if(!validRef(nav.ref))return;const info=readerInfo(nav.ref),parent=nav.trail.at(-1);
 $('#reader-title').textContent=info.title;$('#reader-context').textContent=parent?.ref?readerInfo(parent.ref).title:info.context;$('#reader-location').textContent=info.location;$('#reader-location').hidden=!info.location;
 const header=$('.reader-header'),step=nav.ref.kind==='objective'?stepById(nav.ref.id):null;
 header.querySelector('.reward-art')?.remove();header.classList.remove('has-reward');header.style.removeProperty('--region-art');
 if(step){if(REGIONS[step.phase])header.style.setProperty('--region-art',`url('assets/artwork/${REGIONS[step.phase]}.webp')`);if(REWARDS[step.id]){header.insertAdjacentHTML('beforeend',rewardImage(step.id,'reward-art'));header.classList.add('has-reward');}}
 if(nav.ref.kind==='reference'&&REFERENCE_DATA.entries[nav.ref.id].art){header.insertAdjacentHTML('beforeend',`<span class="reward-art" aria-hidden="true"><img src="assets/artwork/${esc(REFERENCE_DATA.entries[nav.ref.id].art)}.webp" width="72" height="72" alt=""></span>`);header.classList.add('has-reward');}
 linkedTargets=new Set();let content='';
 if(nav.ref.kind==='objective')content=objectiveContent(step);
 else if(['shrine','walkthrough'].includes(nav.ref.kind)){
  content=walkthroughContent(nav.ref.id);const shrine=DATA.shrines.find(s=>s.walkthrough===nav.ref.id);
  const upgrade={ 'climbing-upgrades':'climb2','zora-upgrades':'zora2','stealth-upgrades':'stealth'}[nav.ref.id];if(upgrade)content+=materialMarkup(stepById(upgrade).materials);
  if(shrine)content+=`<div class="outcomes">${completeMarkup('shrine:'+nav.ref.id,'Cleared',state.shrines[shrine.name])}</div>`;
  const owner=DATA.steps.find(s=>s.milestones?.some(m=>m.walkthrough===nav.ref.id)),milestone=owner?.milestones.find(m=>m.walkthrough===nav.ref.id);if(milestone)content+=`<div class="outcomes">${completeMarkup(milestone.id,milestone.label,state.milestones[milestone.id])}</div>`;
 }else if(nav.ref.kind==='reference')content=referenceContent(nav.ref.id);else content=staminaContent();
 $('#reader-content').innerHTML=content;$$('#reader-content a,#reader-content button').forEach((el,i)=>el.dataset.focus='reader-link-'+i);renderedReader={...nav.ref};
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
  const link=event.target.closest('a[data-open],a[data-route-map]');if(link&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();link.focus({preventScroll:true});if(link.dataset.open){const [kind,id]=link.dataset.open.split(':');openReader({kind,id});}else openMap(link.dataset.routeMap,link.dataset.routeStop||null);return;}
  const b=event.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.open){b.focus({preventScroll:true});const [kind,id]=b.dataset.open.split(':');openReader({kind,id});}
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
  if(e.dataset.referenceGroup){const id=e.dataset.referenceGroup;ui.referenceGroups=ui.referenceGroups.filter(p=>p!==id);if(e.open)ui.referenceGroups.push(id);soon();}
  if(e.dataset.disclosure&&nav.ref&&$('#reader-content').contains(e)){
    const entry=nav.view||memo(nav.ref);entry.open=entry.open.filter(k=>k!==e.dataset.disclosure);if(e.open)entry.open.push(e.dataset.disclosure);soon();
  }
},true);
function routeRecord(key){let entry=ROUTE_DATA.routes?.[key],guard=0;while(entry?.alias&&guard++<5)entry=ROUTE_DATA.routes[entry.alias];return entry;}
function locationsFor(ref){
 if(ref.kind==='objective')return [{label:stepById(ref.id).loc,xy:stepById(ref.id).xy}];
 if(ref.kind==='shrine')return [{label:readerInfo(ref).title,xy:shrineById(ref.id).xy,readerRef:ref}];
 if(ref.kind==='walkthrough')return WALKTHROUGHS[ref.id].locations;
 if(ref.kind==='reference')return REFERENCE_DATA.entries[ref.id].locations||[];
 return [];
}
function hasMap(ref){if(ref.kind==='stamina')return true;const entry=routeRecord(refKey(ref));return !!entry?.stops?.length||locationsFor(ref).length>0;}
function mapModel(){
 if(!nav.ref)return {title:'Hyrule',route:true,points:[],segments:[]};
 if(nav.ref.kind==='stamina')return {title:'Shrines',route:true,points:[],segments:[]};
 const entry=routeRecord(nav.mapRoute||refKey(nav.ref));
 const stops=entry?.stops||locationsFor(nav.ref).map((p,i)=>({...p,id:'location-'+i}));
 const points=stops.map((p,i)=>({...p,id:p.id,mark:String.fromCharCode(65+i),label:p.label,focus:false,start:i===0,finish:i===stops.length-1,readerRef:p.readerRef}));
 const segments=(entry?.segments||[]).map(segment=>({...segment,path:segment.path||ROUTE_DATA.paths?.[segment.pathId]||[]}));
 return {title:entry?.title||readerInfo(nav.ref).title,points,segments,focused:true};
}
function mapReaderTarget(){
 if(nav.mode!=='map')return null;const eligible=ref=>sameRef(ref,nav.ref)?null:ref;const reference=referenceById(nav.selection);if(reference?.walkthrough)return eligible({kind:'shrine',id:reference.walkthrough});const tower={Tower02:'tabantha-tower',Tower03:'gerudo-tower'}[reference?.sourceId];if(tower)return eligible({kind:'reference',id:tower});
 const point=mapModel().points.find(p=>p.id===nav.selection);return validRef(point?.readerRef)?eligible(point.readerRef):null;
}
function updateContextAction(){
 const target=nav.mode==='map'?mapReaderTarget():null,available=nav.mode==='reader'?hasMap(nav.ref):!!target;
 $('#context-button').hidden=!available;$('#context-nav>div').classList.toggle('single-action',!available);
 $('#context-button span').textContent=nav.mode==='reader'?'Map':'Read';$('#context-button use').setAttribute('href',nav.mode==='reader'?'#i-map':'#i-guide');$('#context-button').setAttribute('aria-label',nav.mode==='reader'?'Map for '+readerInfo(nav.ref).title:target?'Read '+readerInfo(target).title:'Read');
}
function describeMapSelection(point,model){
 const name=point?.name||point?.label||'',native=mapReaderTarget();
 $('#map-selected').innerHTML=native&&!nav.trail.length?readerLink(native,name):esc(name);$('#map-selected').hidden=!point;
 const incoming=model.segments.find(s=>s.to===point?.id),mode=incoming?.mode;
 const endpoint=point?.start?'Start · ':point?.finish?'Finish · ':'';
 const travel=mode==='warp'?'Fast travel · ':mode==='approach'?'Approximate approach · ':mode==='glide'?'Glide · ':mode==='climb'?'Approximate climb · ':mode==='road'&&incoming.approximate?'Road & approximate approach · ':'';
 $('#map-instruction').innerHTML=point?.instruction?textMarkup(endpoint+travel+point.instruction):'';$('#map-instruction').hidden=!point?.instruction;
 updateContextAction();
}
function renderMap(){
 const model=mapModel();$('#map-location').textContent=model.title;
 const selected=referenceById(nav.selection)||model.points.find(p=>p.id===nav.selection)||model.points[0];if(selected)nav.selection=selected.id;
 describeMapSelection(selected,model);$('[data-zoom="fit"]').setAttribute('aria-label',model.route?'Show Hyrule':'Show objective route');
 Terrain.show({...model,key:nav.mapKey||'world',selected:nav.selection,camera:nav.camera||(!nav.focusStop?ui.cameras[nav.mapKey]:null),focusPoint:nav.focusStop,
  onCamera:camera=>{nav.camera=camera;ui.cameras[nav.mapKey||'world']=camera;soon();},
  onSelect:point=>{nav.selection=point.id;describeMapSelection(point,model);history.replaceState(copy(nav),'',urlFor(nav));soon();}
 });delete nav.focusStop;
}
window.addEventListener('storage',event=>{if(event.key!==KEY)return;try{state=readProgress(JSON.parse(event.newValue||'null'));}catch{return;}capture();renderRoute();if(nav.mode==='reader'){renderReader();$('#reader-scroll').scrollTop=memo(nav.ref).scroll;}if(nav.mode==='map')renderMap();});
function initialTarget(){
 const bits=location.hash.slice(1).split('/').map(part=>{try{return decodeURIComponent(part);}catch{return '';}});
 if(bits[0]==='reference'&&!bits[1])return {mode:'reference'};
 if(['objective','shrine','walkthrough','reference','stamina'].includes(bits[0]))return {mode:'reader',ref:{kind:bits[0],id:bits[1]}};
 if(bits[0]==='map')return {mode:'map',ref:bits[1]?{kind:bits[1],id:bits[2]}:null,mapWalk:bits[3]};
 return ui.nav;
}
renderRoute();renderLibrary();
if(history.state?.mobility===3){
 // Chrome restores the pre-pagehide history snapshot on reload. The final local
 // snapshot belongs to this exact entry, so it can safely restore its newer view.
 const reload=performance.getEntriesByType('navigation')[0]?.type==='reload';
 nav=cleanNavigation(reload&&ui.nav.entry===history.state.entry?ui.nav:history.state);
}
else{
 const target=cleanNavigation(initialTarget());if(!target.trail.length)target.trail=defaultTrail(target);
 const frames=[...target.trail,cleanFrame(target)];
 frames.forEach((f,i)=>{const entry={...cleanFrame(f),trail:frames.slice(0,i).map(cleanFrame),mobility:3};if(!i)history.replaceState(copy(entry),'',urlFor(entry));else history.pushState(copy(entry),'',urlFor(entry));nav=entry;});
}
applyNavigation();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{}));
