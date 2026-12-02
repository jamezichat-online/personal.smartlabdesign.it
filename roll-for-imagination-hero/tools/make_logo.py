"""Simbolo "&" del logo (ChatGPT) -> assets/logo-amp.webp + logo-amp-n.webp (normal map per lo shader).
Uso: python3 tools/make_logo.py [simbolo.png]"""
import sys, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else ROOT + '/source/pulsanti/logo-simbolo-chatgpt-originale.png'
im = Image.open(src).convert('RGBA'); a = np.array(im)
ys, xs = np.where(a[..., 3] > 8)
im = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
S = 512; pad = 10; k = (S - 2 * pad) / max(im.size)
im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
c = Image.new('RGBA', (S, S), (0, 0, 0, 0)); c.paste(im, ((S - im.width) // 2, (S - im.height) // 2), im)
a = np.array(c).astype(np.float32); al = a[..., 3] / 255.
lum = (a[..., 0] * .299 + a[..., 1] * .587 + a[..., 2] * .114) / 255.
dt = distance_transform_edt(al > .5)
bevel = np.clip(dt / 7., 0, 1) ** .6
h = gaussian_filter(bevel, 1.0) * 7 + gaussian_filter(lum * al, 1.2) * 9
gx = np.gradient(h, axis=1); gy = np.gradient(h, axis=0)
n = np.dstack([-gx, gy, np.ones_like(h) * .32]); n /= np.linalg.norm(n, axis=2, keepdims=True)
Image.fromarray(((n * .5 + .5) * 255).astype(np.uint8)).save(ROOT + '/assets/logo-amp-n.webp', quality=90, method=6)
c.save(ROOT + '/assets/logo-amp.webp', quality=92, method=6, alpha_quality=100)
print(c.size, os.path.getsize(ROOT + '/assets/logo-amp.webp'), os.path.getsize(ROOT + '/assets/logo-amp-n.webp'))
