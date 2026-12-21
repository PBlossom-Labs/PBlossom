"""Build the PBCode and PBBench display lettering with fontTools and Brotli."""
from pathlib import Path
from fontTools.agl import toUnicode
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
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
        C38 621 289 796 538 691 Q585 671 601 729 Z'''),
    'o': (474, '''
        M237 -10 C-43 -10 -32 468 249 468
        C520 468 509 -10 237 -10 Z
        M237 7 C398 7 403 451 249 451
        C85 451 78 7 237 7 Z'''),
    'd': (522, '''
        M367 375 L367 629 Q367 683 279 682 L279 695
        Q380 703 458 747 L458 91 C458 12 478 21 521 77
        L532 68 C493 -9 374 -54 367 74
        C234 -103 30 4 30 208 C30 416 241 559 367 375 Z
        M367 329 C301 535 127 457 127 221
        C127 -12 275 -51 367 106 Z'''),
    'e': (407, '''
        M125 196 C125 1 270 -35 380 109 L394 98
        C263 -105 28 -4 28 205 C28 485 359 547 375 383
        C387 264 209 222 125 196 Z
        M125 215 C260 258 309 319 304 389
        C296 504 125 476 125 215 Z'''),
    'n': (520, '''
        M12 380 C59 465 167 530 167 377 L167 325
        C250 505 463 532 454 321 L446 96
        C443 9 477 27 509 77 L521 68
        C456 -45 351 -36 355 86 L363 324
        C370 505 188 415 167 259 L167 0 L76 0 L76 367
        Q76 452 24 372 Z'''),
    'c': (410, '''
        M387 108 C275 -94 28 -11 28 210
        C28 450 290 546 370 400 C417 308 277 285 291 361
        C312 492 126 486 126 228 C126 31 266 -38 374 117 Z'''),
    'h': (544, '''
        M78 0 L78 564 C78 823 305 798 270 640
        C255 569 211 507 169 463 L169 325
        C252 505 469 533 456 321 L441 112
        C426 -63 531 -71 604 45 L616 37
        C546 -112 336 -107 350 107 L365 324
        C378 505 190 415 169 259 L169 0 Z
        M169 494 C203 535 245 608 252 655
        C264 753 169 772 169 552 Z'''),
}

def build(letters, *, display=False, extra_kern=""):
    family = "PB Display" if display else "PB Initials"
    ps_name = "PBDisplay-Regular" if display else "PB-Initials"
    descent = 230 if display else 150
    font = FontBuilder(1000, isTTF=False)
    font.setupGlyphOrder(list(letters))
    font.setupCharacterMap({ord(toUnicode(c)):c for c in letters if c!=".notdef"})
    glyphs, metrics = {}, {}
    for name, (width, outline) in letters.items():
        pen = T2CharStringPen(width, None)
        parse_path(outline, TransformPen(pen, (1, 0, .177, 1, 0, 0)))
        glyphs[name] = pen.getCharString()
        metrics[name] = (width, 0)
    font.setupCFF(ps_name, {'FullName': family, 'FamilyName': family}, glyphs, {})
    for name, glyph in glyphs.items():
        bounds = glyph.calcBounds(None)
        metrics[name] = (letters[name][0], round(bounds[0]) if bounds else 0)
    font.setupHorizontalMetrics(metrics)
    font.setupHorizontalHeader(ascent=850, descent=-descent)
    font.setupNameTable(dict(familyName=family, styleName='Regular', fullName=family, psName=ps_name))
    font.setupOS2(sTypoAscender=850, sTypoDescender=-descent, usWinAscent=850, usWinDescent=descent, sCapHeight=705, sxHeight=460)
    font.setupPost(italicAngle=-10 if display else 0)
    # Optical spacing for the two names, including the paired capitals in PBBench.
    addOpenTypeFeaturesFromString(font.font, """
    feature kern {
        pos P B -48;
        pos B B -24;
        pos B C -25;
        pos C o -68;
        pos B e -25;
        pos o d -20;
        pos d e -10;
        pos e n -8;
        pos n c -13;
        pos c h -22;
    """ + extra_kern + """
    } kern;
    """)
    return font

if __name__ == "__main__":
    font = build(letters)
    font.font.flavor = 'woff2'
    font.save(Path(__file__).resolve().parents[1] / 'assets/fonts/pb-initials.woff2')
