"""Build the three original PB initials with fontTools and Brotli."""
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path

# Capitals in a 1000-unit em. A shared lean keeps the bowls parallel.
letters = {
    '.notdef': (500, ''),
    'P': (592, '''
        M 4 0 C 86 8 107 30 107 111 L107 593
        C107 660 98 681 19 690 L19 705 Q144 698 301 708
        C683 733 645 281 241 307 L241 323
        C526 320 529 719 209 688 L209 114
        C209 29 224 21 339 15 L339 0 Z'''),
    'B': (623, '''
        M 10 0 L10 15 Q103 18 103 99 L103 607
        Q103 685 10 689 L10 705 C146 696 194 710 310 710
        C604 710 632 414 347 383
        C693 368 666 -15 299 -7 Q158 0 10 0 Z
        M204 688 L204 104 C204 32 220 12 302 12
        C520 12 549 367 243 372 L243 387
        C523 393 503 727 204 688 Z'''),
    'C': (674, '''
        M615 729 L615 501 L599 501
        C578 765 172 805 158 354
        C148 -26 486 -123 610 153 L628 144
        C511 -129 38 -46 38 340
        C38 621 289 796 538 691 Q585 671 601 729 Z''')
}
font = FontBuilder(1000, isTTF=False)
font.setupGlyphOrder(list(letters))
font.setupCharacterMap({ord(c): c for c in 'PBC'})
glyphs, metrics = {}, {}
for name, (width, outline) in letters.items():
    pen = T2CharStringPen(width, None)
    parse_path(outline, TransformPen(pen, (1, 0, .177, 1, 0, 0)))
    glyphs[name] = pen.getCharString()
    metrics[name] = (width, 0)
font.setupCFF('PB-Initials', {'FullName': 'PB Initials', 'FamilyName': 'PB Initials'}, glyphs, {})
for name, glyph in glyphs.items():
    bounds = glyph.calcBounds(None)
    metrics[name] = (letters[name][0], round(bounds[0]) if bounds else 0)
font.setupHorizontalMetrics(metrics)
font.setupHorizontalHeader(ascent=850, descent=-150)
font.setupNameTable(dict(familyName='PB Initials', styleName='Regular', fullName='PB Initials', psName='PB-Initials'))
font.setupOS2(sTypoAscender=850, sTypoDescender=-150, usWinAscent=850, usWinDescent=150, sCapHeight=705)
font.setupPost()
font.font.flavor = 'woff2'
font.save(Path(__file__).resolve().parents[1] / 'assets/fonts/pb-initials.woff2')
