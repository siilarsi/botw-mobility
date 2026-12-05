"""Render Curious Maker's CC BY-NC Hyrule mesh into static map tiles.

Usage: python render-terrain.py /path/to/zelda-botw-world-map.stl
Development only: numpy, scipy, Pillow. See CREDITS.md for source and license.
"""
from pathlib import Path
import sys, json
import numpy as np
from scipy.ndimage import gaussian_filter, zoom
from PIL import Image

root = Path(__file__).resolve().parents[1]
triangles = np.memmap(sys.argv[1], dtype=np.dtype([
    ('normal','<f4',(3,)),('points','<f4',(3,3)),('attr','<u2')]),mode='r',offset=84)
points = triangles['points'].reshape(-1,3)
step = float(np.unique(points[:,0])[1])
rows = np.rint(points[:,0]/step).astype(np.int32)
cols = np.rint(points[:,1]/step).astype(np.int32)
heights = np.full((rows.max()+1,cols.max()+1),-10,dtype=np.float32)
np.maximum.at(heights,(rows,cols),points[:,2])
heights = np.maximum(heights,0)
# The source crops the 3072-sample terrain at x=312..2816, y=534..2581.
# Each original sample spans four in-game units; STL vertices use a 0.5 resample.
# The first STL axis is map row (south), the second map column (east).
meta = dict(width=2504,height=2048,tileSize=256,maxLevel=2,
            west=-4896,east=5120,north=4008,south=-4180)
meta['gameUnitsPerPixelX']=(meta['east']-meta['west'])/meta['width']
meta['gameUnitsPerPixelY']=(meta['north']-meta['south'])/meta['height']
# Recover the source height scale, then use an oblique light and fine contour bands.
h = zoom(heights,2,order=3)
dy,dx = np.gradient(gaussian_filter(h,0.7))
shade = np.clip((-.55*dx-.65*dy+0.7)/np.sqrt(dx*dx+dy*dy+0.7**2),0,1)
t = np.clip(h/18,0,1)
low=np.array([173,157,113]);high=np.array([232,222,188])
rgb=low[None,None,:]*(1-t[:,:,None])+high[None,None,:]*t[:,:,None]
rgb*= (0.67+shade*.4)[:,:,None]
# Surface detail comes from the licensed mesh, never invented map geometry.
bands = np.mod(h,0.6)
contours = (bands<0.035)&(h>.3)
rgb[contours]*=.85
sea=h<0.02
rgb[sea]=[99,123,118]
# The source flattens the lowest ravines to its base plane. Do not color the
# dry Tanagar Canyon as water merely because its floor shares that elevation.
gx=np.linspace(meta['west'],meta['east'],h.shape[1])[None,:]
gy=np.linspace(meta['north'],meta['south'],h.shape[0])[:,None]
dry_canyon=sea&(gx>-4800)&(gx<-1400)&(gy>-1400)&(gy<2600)
rito_lake=(gx>-4100)&(gx<-3350)&(gy>1400)&(gy<2300)
rgb[dry_canyon&~rito_lake]=[143,142,111]
# Mild deterministic paper grain, kept below the terrain detail.
rng=np.random.default_rng(42)
rgb+=rng.normal(0,.65,(*h.shape,1))
img=Image.fromarray(np.uint8(np.clip(rgb,0,255)))
out=root/'assets/map';out.mkdir(parents=True,exist_ok=True)
img.resize((1000,818),Image.Resampling.LANCZOS).save(out/'overview.webp',quality=84)
for level in range(3):
    ratio=2**(level-2)
    width=round(meta['width']*ratio);height=round(meta['height']*ratio)
    scaled=img.resize((width,height),Image.Resampling.LANCZOS)
    for x in range((width+255)//256):
        for y in range((height+255)//256):
            target=out/str(level)/str(x);target.mkdir(parents=True,exist_ok=True)
            scaled.crop((x*256,y*256,min(width,(x+1)*256),min(height,(y+1)*256))).save(target/f'{y}.webp',quality=87)
(out/'metadata.json').write_text(json.dumps(meta,indent=2)+'\n')
print('Rendered',img.size,'from',heights.shape,'mesh grid; metadata',meta)
