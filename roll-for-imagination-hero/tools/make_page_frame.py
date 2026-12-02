"""Angolo cornice di pagina (ChatGPT, top-left) -> assets/frame-corner.webp, frame-edge-h.webp, frame-edge-v.webp.
Il resto della cornice e' ricomposto in CSS: 4 angoli specchiati + bordi ripetuti (tile speculare, senza giunture).
Uso: python3 tools/make_page_frame.py [angolo.png]"""
import sys, os
from PIL import Image, ImageOps
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else ROOT + '/source/pulsanti/cornice-pagina-angolo-chatgpt-originale.png'
im = Image.open(src).convert('RGBA')
C, T, K = 660, 170, 0.6            # lato angolo (px sorgente), spessore bordo, scala texture
def save(img, name): img.save(f'{ROOT}/assets/{name}.webp', quality=92, method=6, alpha_quality=100); print(name, img.size, os.path.getsize(f'{ROOT}/assets/{name}.webp'))
sc = lambda i: i.resize((round(i.width * K), round(i.height * K)), Image.LANCZOS)
save(sc(im.crop((0, 0, C, C))), 'frame-corner')
w = im.width
h = sc(im.crop((C, 0, w, T)));  hh = Image.new('RGBA', (h.width * 2, h.height)); hh.paste(h, (0, 0)); hh.paste(ImageOps.mirror(h), (h.width, 0)); save(hh, 'frame-edge-h')
v = sc(im.crop((0, C, T, w)));  vv = Image.new('RGBA', (v.width, v.height * 2)); vv.paste(v, (0, 0)); vv.paste(ImageOps.flip(v), (0, v.height)); save(vv, 'frame-edge-v')
