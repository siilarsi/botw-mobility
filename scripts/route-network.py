import json,math,heapq,collections,os
raw=json.load(open(os.environ['BOTW_ROAD_RAILS']));rails=raw['rails'];nodes={};graph=collections.defaultdict(list);curves={}
for rid,r in rails.items():
 for i,p in enumerate(r['points']):nodes[(int(rid),i)]=p
for rid,r in rails.items():
 rid=int(rid);ps=r['points']
 for i,p in enumerate(ps):
  a=(rid,i)
  if i+1<len(ps) or r['closed']:
   b=(rid,(i+1)%len(ps));q=nodes[b];cost=math.dist(p['xyz'],q['xyz']);graph[a].append((b,cost));graph[b].append((a,cost))
  for target,index in p['junctions']:
   b=(target,index)
   if b in nodes:
    cost=math.dist(p['xyz'],nodes[b]['xyz']);graph[a].append((b,cost));graph[b].append((a,cost))
def xy(k):p=nodes[k]['xyz'];return [p[0],-p[2]]
def nearest(point):return sorted(nodes,key=lambda k:math.dist(xy(k),point))[:24]
def road_path(start,end):
 starts=nearest(start);ends=nearest(end);dist={};parents={};queue=[]
 for a in starts:
  d=math.dist(xy(a),start)
  if d<240:dist[a]=d*3;heapq.heappush(queue,(d*3,a))
 targets={x for x in ends if math.dist(xy(x),end)<240}
 if not queue or not targets:return None
 best=None
 while queue:
  d,a=heapq.heappop(queue)
  if d!=dist[a]:continue
  if a in targets:best=a;break
  for b,w in graph[a]:
   nd=d+w
   if nd<dist.get(b,float('inf')):dist[b]=nd;parents[b]=a;heapq.heappush(queue,(nd,b))
 if best is None:return None
 path=[best]
 while path[-1] in parents:path.append(parents[path[-1]])
 path.reverse();coords=[list(start)]
 for a,b in zip(path,path[1:]):
  p,q=nodes[a],nodes[b]
  if a[0]==b[0] and abs(a[1]-b[1])==1:
   forward=b[1]>a[1];c1=[p['xyz'][j]+p['controls'][1 if forward else 0][j] for j in range(3)];c2=[q['xyz'][j]+q['controls'][0 if forward else 1][j] for j in range(3)];samples=max(2,min(12,math.ceil(math.dist(p['xyz'],q['xyz'])/12)))
   for n in range(samples):
    t=n/samples;pos=[(1-t)**3*p['xyz'][j]+3*(1-t)**2*t*c1[j]+3*(1-t)*t*t*c2[j]+t**3*q['xyz'][j] for j in range(3)];coords.append([round(pos[0],2),round(-pos[2],2)])
  else:coords.append(xy(a))
 coords+=[xy(path[-1]),list(end)]
 # Simplify near-collinear samples while retaining source geometry.
 def simplify(ps,tol=3):
  if len(ps)<3:return ps
  a,b=ps[0],ps[-1];dx,dy=b[0]-a[0],b[1]-a[1];den=dx*dx+dy*dy
  ds=[]
  for p in ps[1:-1]:
   t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/den)) if den else 0;ds.append(math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy))
  m=max(ds,default=0)
  if m<=tol:return [a,b]
  i=ds.index(m)+1;return simplify(ps[:i+1],tol)[:-1]+simplify(ps[i:],tol)
 return {'path':simplify(coords),'sourceRails':sorted(set(a[0] for a in path)),'connectors':[round(math.dist(start,xy(path[0])),1),round(math.dist(end,xy(path[-1])),1)]}
if __name__=='__main__':
 for a,b in [([1761,-1926],[1806,-984]),([2250,260],[3271,401]),([-2931,547],[-3255,1757]),([1806,-984],[3592,-2121])]:
  p=road_path(a,b);print(a,b,('points '+str(len(p['path']))+' connectors '+str(p['connectors'])) if p else 'NO PATH')
