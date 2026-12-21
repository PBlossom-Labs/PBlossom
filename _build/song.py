"""Draw PB Song's first four title glyphs. Run with fontTools and Brotli."""
from pathlib import Path
from sys import argv
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.areaPen import AreaPen
from fontTools.pens.reverseContourPen import ReverseContourPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path

# One closed contour per stroke, on a 1000 unit square with y increasing down.
# A horizontal with a gently lifted exit, shared across all four radicals.
def cross(x, y, end):
    return (f'M{x} {y} H{end-135} q72 0 108 -44 '
            f'q27 28 27 70 H{x} Z')

def drop(x, y):
    return (f'M{x} {y} c44 0 88 37 88 76 '
            'c0 48 -60 43 -66 3 q-5 -46 -22 -79 Z')

glyphs = {
    '梅': [
        cross(55, 294, 329),
        'M169 65 H235 V846 Q235 905 169 922 Z',
        'M177 310 H230 C218 512 139 661 33 733 C124 591 150 469 177 310 Z',
        'M230 403 C306 426 349 466 337 517 Q278 502 230 403 Z',
        'M480 53 H572 C526 176 454 260 354 307 Q436 202 480 53 Z',
        cross(455, 168, 931),
        'M437 310 H505 L473 784 H405 Z',
        'M477 310 H855 L834 730 Q825 922 687 922 Q665 873 572 852 C753 870 761 851 766 727 L783 336 H477 Z',
        drop(598, 380),
        cross(344, 535, 966),
        drop(582, 594),
        cross(424, 739, 930),
    ],
    '花': [
        cross(62, 171, 938),
        'M289 62 H359 V290 Q289 280 289 221 Z',
        'M641 62 H711 V221 Q711 280 641 290 Z',
        'M324 325 H423 Q301 589 46 694 Q242 519 324 325 Z',
        'M225 541 L295 478 V846 Q295 905 225 922 Z',
        'M515 325 H587 V746 C587 810 620 842 731 842 C857 842 876 787 900 646 L906 822 C911 900 814 910 720 910 C573 910 515 868 515 780 Z',
        'M813 354 L893 422 Q681 602 348 659 Q638 540 813 354 Z',
    ],
    '八': [
        'M327 218 H425 C415 507 277 782 45 868 C228 704 307 471 327 218 Z',
        'M555 125 H582 C611 454 781 710 962 783 Q908 801 876 867 C664 716 573 481 555 125 Z',
    ],
    '字': [
        'M452 109 C452 44 548 44 548 109 C548 174 452 174 452 109 Z',
        'M100 211 H900 Q900 315 806 359 L824 238 H176 Q164 332 87 359 Z',
        'M252 382 H744 Q714 461 523 537 L507 515 Q611 452 638 409 H252 Z',
        'M464 497 Q536 503 536 568 V808 Q536 922 421 922 Q411 877 288 849 C440 869 464 854 464 799 Z',
        cross(66, 611, 934),
    ],
}

names = {ord(c): f'uni{ord(c):04X}' for c in glyphs}
font = FontBuilder(1000, isTTF=False)
font.setupGlyphOrder(['.notdef', *names.values()])
font.setupCharacterMap(names)
chars, metrics = {}, {}
for char, strokes in [('', []), *glyphs.items()]:
    key = names[ord(char)] if char else '.notdef'
    pen = T2CharStringPen(1000, None)
    for stroke in strokes:
        area = AreaPen()
        parse_path(stroke, area)
        dest = pen if area.value > 0 else ReverseContourPen(pen)
        parse_path(stroke, TransformPen(dest, (1, 0, 0, -1, 0, 880)))
    chars[key] = pen.getCharString()
    metrics[key] = (1000, 0)
font.setupCFF('PBSong-Display', {'FullName':'PB Song Display', 'FamilyName':'PB Song Display'}, chars, {})
for name, glyph in chars.items():
    bounds = glyph.calcBounds(None)
    if bounds:
        metrics[name] = (1000, round(bounds[0]))
font.setupHorizontalMetrics(metrics)
font.setupHorizontalHeader(ascent=880, descent=-120)
font.setupNameTable(dict(familyName='PB Song Display', styleName='Regular', fullName='PB Song Display', psName='PBSong-Display'))
font.setupOS2(sTypoAscender=880, sTypoDescender=-120, usWinAscent=880, usWinDescent=120)
font.setupPost()
if len(argv)>1:
    font.save(Path(argv[1])/'PBSong-Display.otf')
font.font.flavor='woff2'
font.save(Path(__file__).resolve().parents[1]/'assets/fonts/pb-song-display.woff2')
