'use strict';
// One canvas renderer. Its camera belongs to a navigation context, never to a label.
const Terrain = (() => {
  const MAP={width:2504,height:2048,tileSize:256,west:-4896,east:5120,north:4008,south:-4180};
  const surface=document.querySelector('#terrain-map'),canvas=document.querySelector('#map-canvas'),ctx=canvas.getContext('2d');
  const markers=document.querySelector('#map-markers'),error=document.querySelector('#map-error');
  let visible=false,initialized=false,overviewReady=false,overview,frame=0,width=0,height=0,scale=1,center=[1252,1024],config={points:[]},key=null;
  const tiles=new Map(),buttons=new Map(),referenceButtons=new Map();
  const references=MAP_REFERENCES.points.map(p=>({...p,reference:true,label:p.name}));
  const referenceOrder=[...references].sort((a,b)=>({village:0,landmark:1,tower:2,stable:3,shrine:4}[a.kind]-{village:0,landmark:1,tower:2,stable:3,shrine:4}[b.kind])||a.id.localeCompare(b.id));
  let visibleReferences=[],lastDrawMs=0;
  const project=xy=>[(xy[0]-MAP.west)/(MAP.east-MAP.west)*MAP.width,(MAP.north-xy[1])/(MAP.north-MAP.south)*MAP.height];
  const screen=p=>[(p[0]-center[0])*scale+width/2,(p[1]-center[1])*scale+height/2];
  const minScale=()=>Math.min(width/MAP.width,height/MAP.height)*.92;
  function camera(){return {center:[...center],scale};}
  function changed(){config.onCamera?.(camera());}
  function constrain(){scale=Math.max(minScale(),Math.min(8,scale));center[0]=Math.max(0,Math.min(MAP.width,center[0]));center[1]=Math.max(0,Math.min(MAP.height,center[1]));}
  function schedule(){if(!visible||frame)return;frame=requestAnimationFrame(()=>{frame=0;if(visible)draw()});}
  function resize(){
    if(!visible)return;
    const bounds=surface.getBoundingClientRect();if(bounds.width<1||bounds.height<1)return;
    width=bounds.width;height=bounds.height;
    const dpr=Math.min(devicePixelRatio||1,2),w=Math.round(width*dpr),h=Math.round(height*dpr);
    // Setting either canvas dimension clears its bitmap, even if it is unchanged.
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    constrain();schedule();
  }
  function fit(){
    if(config.route||!config.points.length){center=[MAP.width/2,MAP.height/2];scale=minScale();}
    else{
      const points=config.points.map(p=>project(p.xy)),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
      const top=document.querySelector('.map-heading').getBoundingClientRect().bottom+24,bottom=height-65;
      center=[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2];
      scale=Math.max(minScale(),Math.min(1.8,(width-90)/(Math.max(...xs)-Math.min(...xs)+100),Math.max(100,bottom-top)/(Math.max(...ys)-Math.min(...ys)+100)));
      center[1]+=(height/2-(top+bottom)/2)/scale;
    }
    constrain();changed();schedule();
  }
  function zoom(factor,x=width/2,y=height/2){
    const old=scale;scale=Math.max(minScale(),Math.min(8,scale*factor));
    center[0]+=(x-width/2)*(1/old-1/scale);center[1]+=(y-height/2)*(1/old-1/scale);constrain();changed();schedule();
  }
  function tile(level,x,y){
    const id=`${level}/${x}/${y}`;if(tiles.has(id))return tiles.get(id);
    const entry={image:new Image(),ready:false};tiles.set(id,entry);
    entry.image.onload=()=>{entry.ready=true;schedule()};entry.image.onerror=()=>{error.hidden=false};entry.image.src=`assets/map/${id}.webp`;return entry;
  }
  function draw(){
    if(!width||!height)return;
    const started=performance.now();
    const dpr=canvas.width/width;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);ctx.fillStyle='#232d31';ctx.fillRect(0,0,width,height);
    const origin=screen([0,0]);if(overviewReady)ctx.drawImage(overview,...origin,MAP.width*scale,MAP.height*scale);
    const level=Math.max(0,Math.min(3,Math.ceil(Math.log2(scale*dpr)+2))),ratio=2**(level-2),worldTile=MAP.tileSize/ratio;
    const startX=Math.max(0,Math.floor((center[0]-width/2/scale)/worldTile)),endX=Math.min(Math.ceil(MAP.width/worldTile)-1,Math.floor((center[0]+width/2/scale)/worldTile));
    const startY=Math.max(0,Math.floor((center[1]-height/2/scale)/worldTile)),endY=Math.min(Math.ceil(MAP.height/worldTile)-1,Math.floor((center[1]+height/2/scale)/worldTile));
    for(let x=startX;x<=endX;x++)for(let y=startY;y<=endY;y++){
      const entry=tile(level,x,y);if(!entry.ready)continue;const pos=screen([x*worldTile,y*worldTile]);ctx.drawImage(entry.image,...pos,entry.image.width/ratio*scale+.3,entry.image.height/ratio*scale+.3);
    }
    // Physical roads use game-authored curves; approximate legs remain visibly dotted.
    // Blue long dashes denote a menu warp, never a traversable trail.
    for(const segment of config.segments||[]){
      const points=segment.path||[];if(points.length<2)continue;
      ctx.beginPath();points.forEach((xy,i)=>i?ctx.lineTo(...screen(project(xy))):ctx.moveTo(...screen(project(xy))));
      ctx.lineWidth=segment.mode==='warp'?1.5:2;ctx.strokeStyle=segment.mode==='warp'?'#86b7c8b3':'#f0d195d9';
      ctx.setLineDash(segment.mode==='warp'?[9,7]:[2,5]);ctx.lineCap='round';ctx.stroke();
    }
    ctx.setLineDash([]);
    const occupied=positionPins();drawPlaces(occupied);lastDrawMs=performance.now()-started;
  }
  function drawPlaces(occupied){
    ctx.textAlign='center';ctx.textBaseline='middle';
    const boxes=occupied.map(p=>[p[0]-16,p[1]-16,p[0]+16,p[1]+16]),names=new Set();
    const heading=document.querySelector('.map-heading').getBoundingClientRect();boxes.push([heading.left-8,heading.top-8,heading.right+8,heading.bottom+8]);
    function label(text,xy,major=false,offset=0){
      if(names.has(text))return;const p=screen(project(xy));p[1]+=offset;
      ctx.font=`${major?'500 11':'400 12'}px "Alegreya Sans",sans-serif`;
      const half=ctx.measureText(text).width/2+6,box=[p[0]-half,p[1]-9,p[0]+half,p[1]+9];
      if(box[0]<4||box[2]>width-4||box[1]<4||box[3]>height-22||boxes.some(b=>box[0]<b[2]&&box[2]>b[0]&&box[1]<b[3]&&box[3]>b[1]))return;
      ctx.strokeStyle='#263a31d9';ctx.lineWidth=3;ctx.strokeText(text,...p);ctx.fillStyle=major?'#e7dcbaba':'#e7dcbacf';ctx.fillText(text,...p);boxes.push(box);names.add(text);
    }
    if(scale>=.28)visibleReferences.filter(p=>p.kind==='village'||p.kind==='landmark').forEach(p=>label(p.name,p.xy,false,29));
    for(const place of MAP_REFERENCES.labels){
      const allowed=place.level===1?scale<.4:place.level===2?scale>=.2&&scale<1.6:place.level===4?scale>=.8:scale>=2.4;
      if(allowed)label(place.level<=2?place.name.toUpperCase():place.name,place.xy,place.level<=2);
    }
  }
  function positionPins(){
    const reserved=references.find(p=>p.id===config.selected),occupied=reserved?[screen(project(reserved.xy))]:[];
    const dense=config.route;
    const ordered=[...config.points].sort((a,b)=>(a.id===config.selected?-1:b.id===config.selected?1:0)||(Number(!!b.focus)-Number(!!a.focus)));
    for(const point of ordered){
      const button=buttons.get(point.id),anchor=screen(project(point.xy));
      if(anchor[0]<-20||anchor[0]>width+20||anchor[1]<-20||anchor[1]>height+20){button.hidden=true;continue}
      // The world view prioritizes orientation and the current route goal.
      if(dense&&scale<.42&&point.id!==config.selected&&!point.focus){button.hidden=true;continue}
      if(config.route&&scale>=.52&&point.id!==config.selected&&!point.focus&&references.some(p=>Math.hypot(p.xy[0]-point.xy[0],p.xy[1]-point.xy[1])*scale/4<44)){button.hidden=true;continue}
      button.hidden=false;let pos=anchor;
      const clear=p=>occupied.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=42);
      if(dense&&!clear(pos)&&point.id!==config.selected&&!point.focus){button.hidden=true;continue}
      if(!clear(pos)){
        search:for(let radius=48;radius<180;radius+=24)for(let k=0;k<16;k++){
          const a=-Math.PI/2+k*Math.PI/8,p=[anchor[0]+radius*Math.cos(a),anchor[1]+radius*Math.sin(a)];
          if(p[0]>22&&p[0]<width-22&&p[1]>22&&p[1]<height-22&&clear(p)){pos=p;break search}
        }
        ctx.beginPath();ctx.moveTo(...anchor);ctx.lineTo(...pos);ctx.strokeStyle='#344a3dbb';ctx.lineWidth=1;ctx.stroke();ctx.beginPath();ctx.arc(...anchor,2,0,Math.PI*2);ctx.fillStyle='#344a3d';ctx.fill();
      }
      occupied.push(pos);button.style.left=pos[0]+'px';button.style.top=pos[1]+'px';
      button.className=`map-pin ${config.route?'':'place-pin'} ${point.id===config.selected||point.focus||(!config.route&&config.points.length===1)?'current':''} ${point.done?'done':''} ${point.skipped?'skipped':''} ${point.start?'route-start':''} ${point.finish?'route-finish':''}`;
      button.setAttribute('aria-pressed',String(point.id===config.selected));
    }
    if(reserved)occupied.shift();
    visibleReferences=[];
    const heading=document.querySelector('.map-heading').getBoundingClientRect(),controls=document.querySelector('.map-controls').getBoundingClientRect();
    const forbidden=p=>(p[0]>heading.left-22&&p[0]<heading.right+22&&p[1]>heading.top-22&&p[1]<heading.bottom+22)||(p[0]>controls.left-22&&p[1]>controls.top-22);
    const candidates=reserved?[reserved,...referenceOrder.filter(p=>p.id!==reserved.id)]:referenceOrder;
    for(const point of candidates){
      const button=referenceButtons.get(point.id),anchor=screen(project(point.xy)),selected=point.id===config.selected;
      const threshold=point.kind==='shrine'?.52:point.kind==='stable'?.28:0;
      // References stay on their exact anchor. Hide collisions; never imply a new location.
      const hidden=(!selected&&scale<threshold)||anchor[0]<22||anchor[0]>width-22||anchor[1]<22||anchor[1]>height-22||forbidden(anchor)||occupied.some(p=>Math.hypot(anchor[0]-p[0],anchor[1]-p[1])<44);
      button.hidden=hidden;if(hidden)continue;
      occupied.push(anchor);visibleReferences.push(point);button.style.left=anchor[0]+'px';button.style.top=anchor[1]+'px';button.classList.toggle('current',selected);button.setAttribute('aria-pressed',String(selected));
    }
    return occupied;
  }
  function init(){
    if(initialized)return;initialized=true;
    overview=new Image();overview.onload=()=>{overviewReady=true;schedule()};overview.onerror=()=>{error.hidden=false};overview.src='assets/map/overview.webp';
    for(const point of references){
      const button=document.createElement('button');button.className=`reference-pin type-${point.kind}`;button.dataset.referencePoint=point.id;button.title=point.name;button.setAttribute('aria-label',point.name+(point.dlc?' · DLC':''));button.hidden=true;
      const icon=point.kind==='landmark'?'castle':point.kind==='shrine'&&point.dlc?'shrine-dlc':point.kind;
      button.innerHTML=`<img src="assets/map/icons/${icon}.svg" width="40" height="40" alt="" draggable="false">`;
      button.onclick=()=>{config.selected=point.id;config.onSelect(point);schedule()};markers.append(button);referenceButtons.set(point.id,button);
    }
    const pointers=new Map();let start=null,dragged=false,lastDistance=0;
    surface.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      if(!pointers.size){start=[event.clientX,event.clientY];dragged=false}
      pointers.set(event.pointerId,[event.clientX,event.clientY]);
      if(pointers.size===2){const [a,b]=[...pointers.values()];lastDistance=Math.hypot(a[0]-b[0],a[1]-b[1]);dragged=true}
      event.target.setPointerCapture(event.pointerId);
    });
    surface.addEventListener('pointermove',event=>{
      if(!pointers.has(event.pointerId))return;const old=pointers.get(event.pointerId);pointers.set(event.pointerId,[event.clientX,event.clientY]);
      if(start&&Math.hypot(event.clientX-start[0],event.clientY-start[1])>5)dragged=true;
      if(pointers.size===2){
        const [a,b]=[...pointers.values()],distance=Math.hypot(a[0]-b[0],a[1]-b[1]),bounds=surface.getBoundingClientRect();
        if(lastDistance>0&&distance>0)zoom(distance/lastDistance,(a[0]+b[0])/2-bounds.left,(a[1]+b[1])/2-bounds.top);
        center[0]-=(event.clientX-old[0])/2/scale;center[1]-=(event.clientY-old[1])/2/scale;lastDistance=distance;constrain();changed();schedule();
      }else if(dragged){center[0]-=(event.clientX-old[0])/scale;center[1]-=(event.clientY-old[1])/scale;constrain();changed();schedule()}
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,event=>{pointers.delete(event.pointerId);if(pointers.size<2)lastDistance=0;start=[...pointers.values()][0]||null});
    surface.addEventListener('click',event=>{if(dragged&&event.detail!==0){event.preventDefault();event.stopImmediatePropagation();dragged=false}},true);
    surface.addEventListener('wheel',event=>{event.preventDefault();const bounds=surface.getBoundingClientRect();zoom(event.deltaY<0?1.18:1/1.18,event.clientX-bounds.left,event.clientY-bounds.top)},{passive:false});
    surface.addEventListener('keydown',event=>{
      if(event.target!==surface)return;
      if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(event.key))event.preventDefault();
      const distance=70/scale;
      if(event.key==='ArrowLeft')center[0]-=distance;if(event.key==='ArrowRight')center[0]+=distance;if(event.key==='ArrowUp')center[1]-=distance;if(event.key==='ArrowDown')center[1]+=distance;
      if(event.key==='+'||event.key==='=')zoom(1.4);if(event.key==='-')zoom(1/1.4);if(event.key==='Home')fit();constrain();changed();schedule();
    });
    document.querySelectorAll('[data-zoom]').forEach(button=>button.onclick=()=>button.dataset.zoom==='fit'?fit():zoom(button.dataset.zoom==='in'?1.5:1/1.5));
    document.querySelector('#map-retry').onclick=()=>{for(const [id,t] of tiles)if(!t.ready)tiles.delete(id);if(!overviewReady)overview.src='assets/map/overview.webp?retry='+Date.now();error.hidden=true;schedule()};
    new ResizeObserver(resize).observe(surface);document.fonts.ready.then(schedule);
  }
  return {
    show(next){
      init();visible=true;const different=key!==next.key;key=next.key;config=next;resize();
      for(const button of buttons.values())button.remove();buttons.clear();
      for(const point of config.points){
        const button=document.createElement('button');button.className='map-pin';button.dataset.mapPoint=point.id;button.title=point.label;button.setAttribute('aria-label',point.label);button.innerHTML=`<span>${point.mark}</span>`;
        button.onclick=()=>{config.selected=point.id;config.onSelect(point);schedule()};markers.append(button);buttons.set(point.id,button);
      }
      const c=next.camera;
      if(c&&Array.isArray(c.center)&&c.center.length===2&&c.center.every(Number.isFinite)&&Number.isFinite(c.scale)&&c.scale>0){center=[...c.center];scale=c.scale;constrain();changed()}
      else if(different||next.focusPoint)fit();
      if(next.focusPoint){
        const point=config.points.find(p=>p.id===next.focusPoint);
        if(point){center=project(point.xy);scale=Math.max(scale,1.2);center[1]-=Math.min(70,height*.1)/scale;constrain();changed();}
      }
      schedule();
    },
    hide(){visible=false;if(frame)cancelAnimationFrame(frame);frame=0;},
    camera, resize,
    // Read-only renderer diagnostics support pixel/coordinate regression tests.
    inspect:()=>({key,visible,width,height,scale,center:[...center],overviewReady,pending:frame,tilesReady:[...tiles.values()].every(t=>t.ready),lastDrawMs,segments:(config.segments||[]).map(s=>({mode:s.mode,points:s.path?.length,approximate:s.approximate})),visibleReferences:visibleReferences.map(p=>p.id),references:references.map(p=>({id:p.id,xy:[...p.xy],screen:screen(project(p.xy))})),anchors:config.points.map(p=>({id:p.id,xy:[...p.xy],screen:screen(project(p.xy))}))})
  };
})();
