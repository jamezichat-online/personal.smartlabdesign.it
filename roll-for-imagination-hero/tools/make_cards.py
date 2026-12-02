"""Cornice del pulsante (ChatGPT) -> assets/card-frame.webp + card-frame-n.webp (normal map per lo shader).
Uso: python3 tools/make_cards.py [cornice.png]"""
import sys, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else ROOT + '/source/pulsanti/cornice-chatgpt-originale.png'
im = Image.open(src).convert('RGBA'); a = np.array(im)
ys, xs = np.where(a[..., 3] > 8)
box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
im = im.crop(box); a = np.array(im).astype(np.float32)
print('crop', box, im.size)
al = a[..., 3] / 255.
lum = (a[..., 0] * .299 + a[..., 1] * .587 + a[..., 2] * .114) / 255.
dt = distance_transform_edt(al > .5)
bevel = np.clip(dt / 8., 0, 1) ** .6
h = gaussian_filter(bevel, 1.0) * 8 + gaussian_filter(lum * al, 1.4) * 5
gx = np.gradient(h, axis=1); gy = np.gradient(h, axis=0)
n = np.dstack([-gx, gy, np.ones_like(h) * .55]); n /= np.linalg.norm(n, axis=2, keepdims=True)
Image.fromarray(((n * .5 + .5) * 255).astype(np.uint8)).save(ROOT + '/assets/card-frame-n.webp', quality=90, method=6)
im.save(ROOT + '/assets/card-frame.webp', quality=92, method=6, alpha_quality=100)
print(im.size, os.path.getsize(ROOT + '/assets/card-frame.webp'), os.path.getsize(ROOT + '/assets/card-frame-n.webp'))

# ---- icone: foglio ChatGPT (6 icone su una riga) -> assets/icon-1..6.webp, celle quadrate di pari scala
isrc = ROOT + '/source/pulsanti/icone-chatgpt-originale.png'
if os.path.exists(isrc):
    sh = Image.open(isrc).convert('RGBA'); sa = np.array(sh)[..., 3] > 10
    cols = sa.any(axis=0); runs = []; s0 = None
    for x, v in enumerate(cols):
        if v and s0 is None: s0 = x
        if not v and s0 is not None: runs.append((s0, x)); s0 = None
    if s0 is not None: runs.append((s0, len(cols)))
    boxes = []
    for x0, x1 in runs:
        ys = np.where(sa[:, x0:x1].any(axis=1))[0]; boxes.append((x0, ys.min(), x1, ys.max() + 1))
    cell = max(max(b[2] - b[0], b[3] - b[1]) for b in boxes) + 24
    for i, b in enumerate(boxes, 1):
        c = Image.new('RGBA', (cell, cell), (0, 0, 0, 0)); ic = sh.crop(b)
        c.paste(ic, ((cell - ic.width) // 2, (cell - ic.height) // 2), ic)
        c = c.resize((224, 224), Image.LANCZOS); c.save(ROOT + f'/assets/icon-{i}.webp', quality=92, method=6, alpha_quality=100)
    print('icons', len(boxes), cell)
