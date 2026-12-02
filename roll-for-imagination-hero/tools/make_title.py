import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else ROOT + '/source/titolo/titolo-chatgpt-originale.png'
out = ROOT + '/assets/'
im = Image.open(src).convert('RGBA')
a = np.array(im)
ys, xs = np.where(a[...,3] > 8)
pad = 10
box = (max(xs.min()-pad,0), max(ys.min()-pad,0), min(xs.max()+pad+1,im.width), min(ys.max()+pad+1,im.height))
im = im.crop(box); a = np.array(im).astype(np.float32)
print('crop', box, im.size)
al = a[...,3]/255.
lum = (a[...,0]*.299 + a[...,1]*.587 + a[...,2]*.114)/255.
dt = distance_transform_edt(al > .5)
bevel = np.clip(dt/9., 0, 1)**.6            # rounded edge profile
h = gaussian_filter(bevel, 1.2)*9 + gaussian_filter(lum*al, 1.6)*5.5
gx = np.gradient(h, axis=1); gy = np.gradient(h, axis=0)
n = np.dstack([-gx, gy, np.ones_like(h)*.55])   # y flipped for GL (v up)
n /= np.linalg.norm(n, axis=2, keepdims=True)
nm = ((n*.5+.5)*255).astype(np.uint8)
Image.fromarray(nm).save(out+'title-n.webp', quality=90, method=6)
im.save(out+'title.webp', quality=92, method=6, alpha_quality=100)
im.save(ROOT + '/source/titolo/titolo-ritagliato.png')
print(im.size)
