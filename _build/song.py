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
def cross(x, y, end):
    return (f'M{x} {y} H{end-108} l42 -51 q41 27 66 64 '
            f'q-3 10 -24 10 H{x+9} Z')

def drop(x, y):
    return f'M{x} {y} c145 40 98 150 49 99 q-11 -55 -56 -89 Z'

glyphs = {
    '梅': [
        'M46 297 H254 L285 259 Q312 278 324 312 L313 320 H55 Z',
        'M175 58 L268 74 Q267 88 241 96 V906 Q222 930 175 930 Z',
        'M166 310 L221 316 Q184 589 38 743 L26 735 Q126 562 166 310 Z',
        'M237 392 C426 453 340 561 304 488 Q278 433 234 406 Z',
        'M477 47 L573 81 Q569 95 543 95 Q468 241 379 308 L369 296 Q427 198 477 47 Z',
        cross(460, 174, 933),
        'M454 300 L523 326 L464 780 L391 795 Q433 562 454 300 Z',
        'M488 325 H775 L814 283 L884 340 Q876 356 849 360 C835 666 818 853 755 904 Q723 931 661 931 Q658 890 562 866 L565 852 C678 864 698 866 719 828 Q766 733 782 349 H488 Z',
        drop(575, 389),
        cross(352, 540, 975),
        drop(546, 603),
        cross(426, 750, 933),
    ],
    '花': [
        cross(62, 170, 944),
        'M286 57 L386 74 Q386 87 356 95 V293 Q333 315 286 314 Z',
        'M643 56 L744 74 Q741 89 712 95 L706 275 Q686 295 637 296 Z',
        'M343 322 L438 369 Q433 381 405 380 Q270 594 57 709 L48 697 Q252 519 343 322 Z',
        'M231 550 L298 504 V903 Q277 929 231 928 Z',
        'M512 322 L613 341 Q609 356 584 361 V779 Q583 819 631 819 H783 C849 819 845 805 884 642 L899 643 L895 791 Q939 805 930 834 Q918 889 761 887 H619 Q512 887 512 802 Z',
        'M811 370 L894 445 Q886 456 857 446 Q675 586 365 676 L359 661 C554 571 705 477 811 370 Z',
    ],
    '八': [
        'M303 277 L421 307 Q417 323 386 327 C338 558 235 755 62 864 L50 851 C198 699 276 506 303 277 Z',
        'M559 123 L585 118 C618 438 755 678 963 789 L962 801 Q899 807 874 868 C672 699 587 449 559 123 Z',
    ],
    '字': [
        'M433 42 C627 97 542 224 494 147 Q477 99 425 54 Z',
        'M158 157 C179 235 180 353 102 373 C46 388 35 325 80 301 Q134 266 143 157 Z',
        'M152 208 H811 L853 164 L941 244 Q936 253 900 255 L780 350 L767 342 L823 233 H152 Z',
        'M245 382 H646 L691 342 L771 414 Q761 427 731 423 L527 532 L515 518 L650 406 H254 Z',
        'M455 488 L553 510 Q554 524 529 533 V828 C529 898 491 920 408 934 Q400 887 282 860 L284 845 Q369 854 427 854 Q455 854 455 829 Z',
        cross(60, 615, 945),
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
