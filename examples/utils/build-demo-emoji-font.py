#!/usr/bin/env python3
"""Make a renamed eight-glyph demo subset of Noto-COLRv1-noflags.ttf from 3f09871."""
import sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

font = TTFont(sys.argv[1]); options = subset.Options()
options.name_IDs = ['*']
chars = {ord(c) for c in '🎉😱👏🔥👍❤️😂🦄'}
assert chars - {0xFE0F} <= set(font.getBestCmap())
subsetter = subset.Subsetter(options=options)
subsetter.populate(unicodes=chars)
subsetter.subset(font)
assert chars - {0xFE0F} <= set(font.getBestCmap()) and 'COLR' in font
names = {1:'Demo Color Emoji', 2:'Regular', 3:'PlayCanvas Demo Color Emoji subset',
         4:'Demo Color Emoji', 6:'DemoColorEmoji', 16:'Demo Color Emoji', 17:'Regular',
         18:'Demo Color Emoji', 21:'Demo Color Emoji', 22:'Regular'}
for record in font['name'].names:
    if record.nameID in names:
        record.string = names[record.nameID].encode(record.getEncoding())
font.flavor = 'woff2'
font.save(Path(__file__).resolve().parent.parent/'assets/fonts/DemoColorEmoji.woff2')
