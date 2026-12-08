#!/usr/bin/env python3
"""Regenerate the selected local reference dataset and aligned basemap tiles.

Usage: python3 scripts/update-map.py /path/to/source-inputs
Development only: Pillow; no deployed dependency or build step.
Input filenames and source URLs/checksums are documented in assets/map/sources.json.
Required: latest-static.txt, location-text.txt, dungeon-text.txt, basemap.png,
icon-{shrine,tower,stable,village,dlc,castle}.txt (original SVGs), objmap-license.txt.
Preserve upstream game-data records and verify their source checksums before updating.
"""
import sys
from pathlib import Path
inputs = Path(sys.argv[1]) if len(sys.argv)>1 else None
import json,pathlib,hashlib,shutil,re,collections
from PIL import Image
assert inputs and inputs.is_dir(), __doc__
root=pathlib.Path(__file__).resolve().parents[1];summary=json.loads((inputs/'latest-static.txt').read_text())['markers'];names=json.loads((inputs/'location-text.txt').read_text());names.update(json.loads((inputs/'dungeon-text.txt').read_text()))
def jsdata(name):
 s=(root/name).read_text();return json.loads(s[s.index('{'):s.rindex('}')+1])
walks=jsdata('walkthroughs.js');guide=jsdata('guide-data.js')
def norm(s):return re.sub(r'[^a-z0-9]','',s.lower())
walknames={norm(v['title']):k for k,v in walks.items()};tracked={s['walkthrough']:s for s in guide['shrines']}
points=[]
for group,kind in [('Dungeon','shrine'),('Tower','tower'),('Place','place')]:
 for e in summary[group]:
  mid=e['MessageID'];icon=e['Icon'];t=e['Translate']
  if group=='Place' and icon not in ['Village','Hatago','Castle'] and mid not in ['Oasis','Mine','SouthMine']:continue
  kind2=kind if kind!='place' else 'stable' if icon=='Hatago' else 'landmark' if icon=='Castle' else 'village'
  p=dict(id='ref:'+mid,sourceId=mid,kind=kind2,name=names[mid],xy=[round(t['X'],4),round(-t['Z'],4)])
  if kind=='shrine':
   p['dlc']=int(mid[7:])>=120
   if norm(p['name']) in walknames:
    p['walkthrough']=walknames[norm(p['name'])];p['region']=tracked.get(p['walkthrough'],{}).get('region','The Champions’ Ballad')
  points.append(p)
labels=[]
for e in summary['Location']:
 t=e['Translate'];mid=e['MessageID'];name=names.get(mid)
 if not name or not (-4896<=t['X']<=5120 and -4008<=t['Z']<=4180):continue
 labels.append(dict(name=name,xy=[round(t['X'],3),round(-t['Z'],3)],level=e['ShowLevel'],type=e.get('Type',e.get('PointerType'))))
# Preserve source-selected zoom anchors; select a single label per name at runtime.
points.sort(key=lambda p:p['id']);labels.sort(key=lambda p:(p['level'],p['name']))
(root/'map-data.js').write_text('// Selected factual game coordinates from ZeldaMods / MrCheeze. See assets/map/sources.json.\nconst MAP_REFERENCES = '+json.dumps(dict(points=points,labels=labels),separators=(',',':'),ensure_ascii=False)+';\n')
counts=collections.Counter(p['kind'] for p in points);assert counts == {'shrine':136,'tower':15,'stable':15,'village':12,'landmark':1}, counts
print('Markers',dict(counts),'native',sum('walkthrough' in p for p in points),'labels',len(labels))
# Independent agreement check with the existing shrine route, in world units.
errors=[]
for p in points:
 if p.get('walkthrough') in tracked:
  old=tracked[p['walkthrough']]['xy'];distance=sum((a-b)**2 for a,b in zip(old,p['xy']))**.5;errors.append([p['name'],round(distance,3)])
print('Existing shrine coordinate max difference:',max(errors,key=lambda e:e[1]))
# Crop the known full-world image to precisely the existing relief bounds.
# Full source: 6000x5000 pixels covers X -6000..6000, Z -5000..5000 (2 game units/pixel).
image=Image.open(inputs/'basemap.png').convert('RGB');assert image.size==(6000,5000), image.size
bounds=(-4896,5120,4008,-4180)
west,east,north,south=bounds
crop=image.crop(((west+6000)//2,(5000-north)//2,(east+6000)//2,(5000-south)//2))
folder=root/'assets/map'
for level in range(4):
 ratio=2**(level-2);scaled=crop.resize((round(2504*ratio),round(2048*ratio)),Image.Resampling.LANCZOS)
 for x in range((scaled.width+255)//256):
  for y in range((scaled.height+255)//256):
   dest=folder/str(level)/str(x);dest.mkdir(parents=True,exist_ok=True)
   scaled.crop((x*256,y*256,min(scaled.width,(x+1)*256),min(scaled.height,(y+1)*256))).save(dest/(str(y)+'.webp'),quality=78,method=6)
crop.resize((1000,818),Image.Resampling.LANCZOS).save(folder/'overview.webp',quality=78,method=6)
meta=json.loads((folder/'metadata.json').read_text());meta.update(maxLevel=3,source='Nintendo in-game basemap via MrCheeze',sourceBounds=dict(west=-6000,east=6000,north=5000,south=-5000),sourceSize=[6000,5000],sourceCrop=[552,496,5560,4590]);(folder/'metadata.json').write_text(json.dumps(meta,indent=2)+'\n')
icons=root/'assets/map/icons';icons.mkdir(exist_ok=True)
for kind,name in [('shrine','shrine'),('tower','tower'),('stable','stable'),('village','village'),('shrine-dlc','dlc'),('castle','castle')]:
 shutil.copy(inputs/('icon-'+name+'.txt'),icons/(kind+'.svg'))
shutil.copy(inputs/'objmap-license.txt',icons/'COPYING.txt')
source={'retrieved':'2026-12-08','coordinateConvention':'Source X east and Z south; local xy = [X,-Z]. No marker positions are hand-estimated. All points use in-game Static location markers, not interior shrine coordinates.','counts':dict(counts),'shrines':{'base':120,'dlc':16,'nativeWalkthroughs':sum('walkthrough' in p for p in points)},'alignment':{'existingShrines':errors,'maximumDifferenceWorldUnits':max(e[1] for e in errors),'basemap':'Source image full bounds [-6000,6000] east / [-5000,5000] north. Crop [552,496,5560,4590] maps to the existing terrain bounds [-4896,5120] / [-4180,4008]. No empirical offset or rotation. The 4094px crop is resampled to 4096px at level 3 (same north/south extent).'},'sources':[],'rights':'Game data and map imagery remain Nintendo material. Selected factual marker data and one cropped, tiled basemap are used as navigation commentary in this free unofficial fan guide. This is a limited editorial use assessment, not an open licence or express Nintendo permission; copyright and jurisdiction remain unresolved considerations. The ZeldaMods GPL covers its contributors’ code/icon artwork where applicable, not Nintendo IP. SVG icon contributions by Yoshi.noir are retained with GPL-3.0 text in icons/COPYING.txt. No ZeldaMods application code is copied.'}
urls={'static':'https://objmap.zeldamods.org/game_files/map_summary/MainField/static.json','names':'https://objmap.zeldamods.org/game_files/text/StaticMsg/LocationMarker.json','dungeonNames':'https://objmap.zeldamods.org/game_files/text/StaticMsg/Dungeon.json','basemap':'https://raw.githubusercontent.com/MrCheeze/botw-object-map/29409e7a91374ceccf3906c3e9461bc06e1c0e01/BotW-Map.png'}
for k,file in [('static','latest-static.txt'),('names','location-text.txt'),('dungeonNames','dungeon-text.txt'),('basemap','basemap.png')]:source['sources'].append(dict(role=k,url=urls[k],sha256=hashlib.sha256((inputs/file).read_bytes()).hexdigest()))
source['icons']={'source':'https://github.com/zeldamods/objmap/tree/bd701077313dee064fb261bce2d3408bc504bd6a/public/icons','credit':'Yoshi.noir / ZeldaMods; underlying symbols Nintendo','files':sorted(p.name for p in icons.glob('*.svg')),'changes':'Unmodified SVGs, displayed at reduced size with CSS contrast treatments.'}
(folder/'sources.json').write_text(json.dumps(source,indent=2)+'\n')
print('Map asset bytes',sum(p.stat().st_size for p in folder.rglob('*') if p.is_file()))
