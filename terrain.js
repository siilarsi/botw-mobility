'use strict';
// One canvas renderer. Its camera belongs to a navigation context, never to a label.
const Terrain = (() => {
  const MAP={width:2504,height:2048,tileSize:256,west:-4896,east:5120,north:4008,south:-4180};
  const surface=document.querySelector('#terrain-map'),canvas=document.querySelector('#map-canvas'),ctx=canvas.getContext('2d');
  const markers=document.querySelector('#map-markers'),error=document.querySelector('#map-error');
  let visible=false,initialized=false,overviewReady=false,overview,frame=0,width=0,height=0,scale=1,center=[1252,1024],config={points:[]},key=null;
  const tiles=new Map(),buttons=new Map();
  const project=xy=>[(xy[0]-MAP.west)/(MAP.east-MAP.west)*MAP.width,(MAP.north-xy[1])/(MAP.north-MAP.south)*MAP.height];
  const screen=p=>[(p[0]-center[0])*scale+width/2,(p[1]-center[1])*scale+height/2];
  const minScale=()=>Math.min(width/MAP.width,height/MAP.height)*.92;
  function camera(){return {center:[...center],scale};}
  function changed(){config.onCamera?.(camera());}
  function constrain(){scale=Math.max(minScale(),Math.min(3,scale));center[0]=Math.max(0,Math.min(MAP.width,center[0]));center[1]=Math.max(0,Math.min(MAP.height,center[1]));}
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
    if(config.route){center=[MAP.width/2,MAP.height/2];scale=minScale();}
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
    const old=scale;scale=Math.max(minScale(),Math.min(3,scale*factor));
    center[0]+=(x-width/2)*(1/old-1/scale);center[1]+=(y-height/2)*(1/old-1/scale);constrain();changed();schedule();
  }
  function tile(level,x,y){
    const id=`${level}/${x}/${y}`;if(tiles.has(id))return tiles.get(id);
    const entry={image:new Image(),ready:false};tiles.set(id,entry);
    entry.image.onload=()=>{entry.ready=true;schedule()};entry.image.onerror=()=>{error.hidden=false};entry.image.src=`assets/map/${id}.webp`;return entry;
  }
  function draw(){
    if(!width||!height)return;
    const dpr=canvas.width/width;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);ctx.fillStyle='#637b76';ctx.fillRect(0,0,width,height);
    const origin=screen([0,0]);if(overviewReady)ctx.drawImage(overview,...origin,MAP.width*scale,MAP.height*scale);
    const level=Math.max(0,Math.min(2,Math.ceil(Math.log2(scale*dpr)+2))),ratio=2**(level-2),worldTile=MAP.tileSize/ratio;
    const startX=Math.max(0,Math.floor((center[0]-width/2/scale)/worldTile)),endX=Math.min(Math.ceil(MAP.width/worldTile)-1,Math.floor((center[0]+width/2/scale)/worldTile));
    const startY=Math.max(0,Math.floor((center[1]-height/2/scale)/worldTile)),endY=Math.min(Math.ceil(MAP.height/worldTile)-1,Math.floor((center[1]+height/2/scale)/worldTile));
    for(let x=startX;x<=endX;x++)for(let y=startY;y<=endY;y++){
      const entry=tile(level,x,y);if(!entry.ready)continue;const pos=screen([x*worldTile,y*worldTile]);ctx.drawImage(entry.image,...pos,entry.image.width/ratio*scale+.3,entry.image.height/ratio*scale+.3);
    }
    // Route segments show acquisition order, not invented roads. Context maps omit them.
    if(config.route){
      ctx.setLineDash([3,5]);ctx.strokeStyle='#634c2b85';ctx.lineWidth=1;
      for(let i=1;i<config.points.length;i++){ctx.beginPath();ctx.moveTo(...screen(project(config.points[i-1].xy)));ctx.lineTo(...screen(project(config.points[i].xy)));ctx.stroke()}
      ctx.setLineDash([]);
    }
    drawPlaces();positionPins();
  }
  const places=[['HEBRA',-3100,2900],['ELDIN',2000,2400],['AKKALA',3900,2600],['HYRULE FIELD',-200,100],['GERUDO',-3900,-2100],['FARON',900,-3200],['NECLUDA',3200,-1500],['LANAYRU',2800,500],['Rito Village',-3625,1830],['Kakariko',1830,-1000],['Hateno',3400,-2150],['Zora’s Domain',3300,500],['Gerudo Town',-3840,-2900],['Great Plateau',-1100,-1750],['Satori Mountain',-2350,-350]];
  function drawPlaces(){
    ctx.textAlign='center';ctx.textBaseline='middle';
    places.forEach(([text,x,y],i)=>{
      if((i<8&&scale>minScale()*5)||(i>=8&&scale<minScale()*1.5))return;
      const p=screen(project([x,y]));if(p[0]<-100||p[0]>width+100||p[1]<0||p[1]>height)return;
      ctx.font=`${i<8?'500 12':'400 13'}px "Alegreya Sans",sans-serif`;ctx.strokeStyle='#e2d5b5c9';ctx.lineWidth=3.5;ctx.strokeText(text,p[0],p[1]-23);ctx.fillStyle='#394738';ctx.fillText(text,p[0],p[1]-23);
    });
  }
  function positionPins(){
    const occupied=[],ordered=[...config.points].sort((a,b)=>(a.id===config.selected?-1:b.id===config.selected?1:0));
    for(const point of ordered){
      const button=buttons.get(point.id),anchor=screen(project(point.xy));
      if(anchor[0]<-20||anchor[0]>width+20||anchor[1]<-20||anchor[1]>height+20){button.hidden=true;continue}
      button.hidden=false;let pos=anchor;
      const clear=p=>occupied.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=42);
      if(!clear(pos)){
        search:for(let radius=44;radius<180;radius+=24)for(let k=0;k<16;k++){
          const a=-Math.PI/2+k*Math.PI/8,p=[anchor[0]+radius*Math.cos(a),anchor[1]+radius*Math.sin(a)];
          if(p[0]>22&&p[0]<width-22&&p[1]>22&&p[1]<height-22&&clear(p)){pos=p;break search}
        }
        ctx.beginPath();ctx.moveTo(...anchor);ctx.lineTo(...pos);ctx.strokeStyle='#344a3dbb';ctx.lineWidth=1;ctx.stroke();ctx.beginPath();ctx.arc(...anchor,2,0,Math.PI*2);ctx.fillStyle='#344a3d';ctx.fill();
      }
      occupied.push(pos);button.style.left=pos[0]+'px';button.style.top=pos[1]+'px';
      button.className=`map-pin ${config.route?'':'place-pin'} ${point.id===config.selected?'current':''} ${point.done?'done':''} ${point.skipped?'skipped':''}`;
      button.setAttribute('aria-pressed',String(point.id===config.selected));
    }
  }
  function init(){
    if(initialized)return;initialized=true;
    overview=new Image();overview.onload=()=>{overviewReady=true;schedule()};overview.onerror=()=>{error.hidden=false};overview.src='assets/map/overview.webp';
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
      markers.replaceChildren();buttons.clear();
      for(const point of config.points){
        const button=document.createElement('button');button.className='map-pin';button.dataset.mapPoint=point.id;button.title=point.label;button.setAttribute('aria-label',point.label);button.innerHTML=`<span>${point.mark}</span>`;
        button.onclick=()=>{config.selected=point.id;config.onSelect(point);schedule()};markers.append(button);buttons.set(point.id,button);
      }
      if(different){
        const c=next.camera;
        if(c&&Array.isArray(c.center)&&c.center.length===2&&c.center.every(Number.isFinite)&&Number.isFinite(c.scale)&&c.scale>0){center=[...c.center];scale=c.scale;constrain();changed()}
        else fit();
      }
      schedule();
    },
    hide(){visible=false;if(frame)cancelAnimationFrame(frame);frame=0;},
    camera, resize,
    // Read-only renderer diagnostics support pixel/coordinate regression tests.
    inspect:()=>({key,visible,width,height,scale,center:[...center],overviewReady,pending:frame,tilesReady:[...tiles.values()].every(t=>t.ready),anchors:config.points.map(p=>({id:p.id,xy:[...p.xy],screen:screen(project(p.xy))}))})
  };
})();
