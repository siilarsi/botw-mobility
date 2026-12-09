import json,pathlib,xml.etree.ElementTree as E,hashlib
import sys
folder=pathlib.Path(sys.argv[1])
ps=sorted(folder.glob('[A-J]-[1-8]_Static.xml'));assert len(ps)==80,'Supply all eighty MainField static units'
rails={};sources=[]
def xyz(el):return [float((v.text or '0').rstrip('f')) for v in el]
for p in ps:
 root=E.parse(p).getroot();r=root.find('Rails')
 if r is None:continue
 sources.append({'file':p.name,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
 for rail in r:
  rp=rail.find('RailPoints');params=rail.find('_Parameters')
  if rp is None or params is None or params.get('DisableRenderMap')=='true':continue
  if not any(n.findtext('UnitConfigName')=='RoutePoint' for n in rp):continue
  ident=int(rail.get('HashId'))%(2**32)
  points=[]
  for n in rp:
   t=n.find('Translate');cs=n.find('ControlPoints');js=n.find('Junctions')
   if t is None:continue
   points.append({'xyz':xyz(t),'controls':[xyz(x) for x in cs] if cs is not None else [[0,0,0],[0,0,0]],'junctions':[[int(x.get('HashId'))%(2**32),int(x.get('Index'))] for x in js] if js is not None else []})
  rails[ident]={'points':points,'closed':rail.get('IsClosed')=='true','source':p.name,'walkable':params.get('IsWalkable'),'horse':params.get('IsEnableHorseTrace')}
pathlib.Path(sys.argv[2]).write_text(json.dumps({'rails':rails,'sources':sources}))
print('Road sources',len(ps),'rails',len(rails),'points',sum(len(r['points']) for r in rails.values()))
