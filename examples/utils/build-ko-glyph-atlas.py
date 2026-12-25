#!/usr/bin/env python3
"""Append SDF Hangul pages to the original Roboto assets for translated canvas demos.

Run with Pillow, numpy, scipy, and fontTools[woff] installed after editing the examples.
The original font assets and glyph metrics are untouched. The additional pages use one
signed distance per pixel, stored identically in R, G, and B for the MSDF text shader.
"""
from io import BytesIO
from pathlib import Path
import json
import re
import shutil

from fontTools.ttLib import TTFont
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt

examples = Path(__file__).resolve().parent.parent
static_fonts = examples / 'src/static/fonts'
assets = examples / 'assets/fonts'

# KRW is produced by Intl.NumberFormat rather than written in the source.
listed = {'₩'}
for f in (examples / 'src/examples').rglob('*'):
    if f.suffix in ('.mjs', '.json', '.txt'):
        source = f.read_text(encoding='utf-8')
        # Gallery descriptions are HTML in the outer app, not glyphs drawn by the engine.
        source = re.sub(r'^\s*// @config[^\n]*(?:\n[ \t]*//[^\n]*)*\n?', '', source)
        listed.update(re.findall('[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3]', source))
chars = sorted(listed)
if len(chars) < 2:
    raise RuntimeError('No Hangul found in examples')

OUTSIDE = 4
SIZE = 64
PAGE = 1024
BASELINE = 44
ORIGIN_X = 15
SUPERSAMPLE = 4
CELLS = PAGE // SIZE
CAPACITY = CELLS**2
source_font = TTFont(static_fonts / 'NotoSansKR.woff2')
source_font.flavor = None
out = BytesIO()
source_font.save(out)
source_data = out.getvalue()
cmap = source_font.getBestCmap()
for c in chars:
    if ord(c) not in cmap:
        raise ValueError(f'Bundled Korean font does not cover {c!r}')

for name, weight in (('regular',400),('bold',700)):
    original = assets / f'roboto-{name}'
    base = assets / f'roboto-hangul-{name}'
    data = json.loads(original.with_suffix('.json').read_text())
    data['info']['face'] += ' + Noto Sans KR'
    maps = data['info']['maps']
    font = ImageFont.truetype(BytesIO(source_data), 32 * SUPERSAMPLE)
    font.set_variation_by_axes([weight])
    for page_number in range(len(maps)):
        suffix = (str(page_number) if page_number else '') + '.png'
        shutil.copyfile(assets / (original.name + suffix), assets / (base.name + suffix))
    pages = []
    for index, char in enumerate(chars):
        if index % CAPACITY == 0:
            pages.append(Image.new('L', (PAGE, PAGE)))
            maps.append({'width': PAGE,'height': PAGE})
        page = pages[-1]
        row,col = divmod(index % CAPACITY, CELLS)
        left, top = col * SIZE, row * SIZE
        raster = Image.new('L',(SIZE*SUPERSAMPLE, SIZE*SUPERSAMPLE))
        ImageDraw.Draw(raster).text((ORIGIN_X*SUPERSAMPLE, BASELINE*SUPERSAMPLE), char,
                                    font=font, fill=255, anchor='ls')
        binary = np.asarray(raster) >= 128
        if not binary.any() or binary[0].any() or binary[-1].any() or binary[:,0].any() or binary[:,-1].any():
            raise ValueError(f'Missing or clipped glyph: {char!r}')
        sdist = distance_transform_edt(binary) - distance_transform_edt(~binary)
        # Center the distance at the glyph edge, halfway between sampled inside/outside pixels.
        sdist -= np.sign(sdist) * 0.5
        sdf = np.rint(np.clip(0.5 + sdist / (2*OUTSIDE*SUPERSAMPLE), 0, 1) * 255).astype('uint8')
        page.paste(Image.fromarray(sdf).resize((SIZE,SIZE), Image.Resampling.BOX), (left,top))
        x0, y0, x1, y1 = [a/SUPERSAMPLE for a in font.getbbox(char, anchor='ls')]
        data['chars'][char] = dict(id=ord(char), letter=char, x=left, y=top,
                                  width=SIZE, height=SIZE, map=len(maps)-1,
                                  xadvance=font.getlength(char)/SUPERSAMPLE, xoffset=ORIGIN_X,
                                  yoffset=SIZE-BASELINE, scale=1, range=2*OUTSIDE,
                                  bounds=[x0,-y1,x1,-y0])
    base.with_suffix('.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',',':'))+'\n')
    for i, page in enumerate(pages, len(maps)-len(pages)):
        # Grayscale PNG is accepted as RGB by WebGL/WebGPU's normal image loader.
        page.save(assets / f'{base.name}{i}.png', optimize=True)
    for file in assets.glob(f'{base.name}[0-9]*.png'):
        index = int(file.stem.removeprefix(base.name))
        if index >= len(maps): file.unlink()

shutil.copyfile(static_fonts / 'NotoSansKR-OFL.txt', assets / 'NotoSansKR-OFL.txt')
print(f'{len(chars)} Korean characters in each atlas')
