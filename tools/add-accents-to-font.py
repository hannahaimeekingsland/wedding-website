"""Add Catalan/Spanish accented letters to Gamja Flower (OFL) as composite glyphs."""
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.boundsPen import BoundsPen

src, dst = sys.argv[1], sys.argv[2]
f = TTFont(src)
glyf, hmtx, cmap = f["glyf"], f["hmtx"], f.getBestCmap()
gs = f.getGlyphSet()
g = lambda ch: cmap[ord(ch)]

def bounds(name):
    bp = BoundsPen(gs); gs[name].draw(bp); return bp.bounds  # xMin,yMin,xMax,yMax

order = f.getGlyphOrder()
def add_glyph(name, glyph, adv, lsb=0):
    glyf.glyphs[name] = glyph
    if name not in order: order.append(name)
    hmtx.metrics[name] = (adv, lsb)

# --- helper glyphs -------------------------------------------------------
# acute = grave mirrored; build as a real outline so we can position it simply
def transformed(name, sx=1, sy=1, dx=0, dy=0):
    rec = DecomposingRecordingPen(gs); gs[name].draw(rec)
    pen = TTGlyphPen(None)
    from fontTools.pens.transformPen import TransformPen
    tp = TransformPen(pen, (sx, 0, 0, sy, dx, dy))
    rec.replay(tp)
    return pen.glyph()

gx0, gy0, gx1, gy1 = bounds(g("`"))
add_glyph("acutecomb.hand", transformed(g("`"), sx=-1, dx=gx0 + gx1), hmtx[g("`")][0])
add_glyph("gravecomb.hand", transformed(g("`")), hmtx[g("`")][0])
# diaeresis: two scaled full stops
px0, py0, px1, py1 = bounds(g("."))
pw = px1 - px0
s = 0.72
rec_pen = TTGlyphPen(None)
for i in range(2):
    rec = DecomposingRecordingPen(gs); gs[g(".")].draw(rec)
    from fontTools.pens.transformPen import TransformPen
    rec.replay(TransformPen(rec_pen, (s, 0, 0, s, -px0 * s + i * (pw * s + pw * 0.55), -py0 * s)))
add_glyph("dieresiscomb.hand", rec_pen.glyph(), int(pw * 4))
add_glyph("tildecomb.hand", transformed(g("~"), sx=0.75, sy=0.75), hmtx[g("~")][0])
add_glyph("cedillacomb.hand", transformed(g(","), sx=0.8, sy=0.8), hmtx[g(",")][0])
# dotless i: drop the highest contour (the dot) from i
rec = DecomposingRecordingPen(gs); gs[g("i")].draw(rec)
contours, cur = [], []
for op, args in rec.value:
    cur.append((op, args))
    if op in ("closePath", "endPath"): contours.append(cur); cur = []
def ctop(c): return max(p[1] for op, a in c for p in a if a)
contours.sort(key=ctop)
pen = TTGlyphPen(None)
for c in contours[:-1]:
    for op, a in c: getattr(pen, op)(*a)
add_glyph("dotlessi.hand", pen.glyph(), hmtx[g("i")][0], hmtx[g("i")][1])
gs = f.getGlyphSet()

# --- composites ----------------------------------------------------------
GAP = 60
def composite(ch, base, mark, above=True, extra=0):
    bx0, by0, bx1, by1 = bounds(base)
    mx0, my0, mx1, my1 = bounds(mark)
    dx = round((bx0 + bx1) / 2 - (mx0 + mx1) / 2)
    dy = round(by1 + GAP + extra - my0) if above else round(by0 - GAP * 0.2 - my1 + (my1 - my0) * 0.15)
    glyph = Glyph(); glyph.numberOfContours = -1; glyph.components = []
    for name, x, y in ((base, 0, 0), (mark, dx, dy)):
        c = GlyphComponent(); c.glyphName = name; c.x = x; c.y = y; c.flags = 0x4 if name == base else 0
        glyph.components.append(c)
    name = f"uni{ord(ch):04X}"
    add_glyph(name, glyph, hmtx[base][0], hmtx[base][1])
    for t in f["cmap"].tables:
        if t.isUnicode(): t.cmap[ord(ch)] = name

A, G, D, T, C, I = "acutecomb.hand", "gravecomb.hand", "dieresiscomb.hand", "tildecomb.hand", "cedillacomb.hand", "dotlessi.hand"
for ch, base, mark in [("à","a",G),("è","e",G),("ò","o",G),("é","e",A),("ó","o",A),("ú","u",A),("á","a",A),("ü","u",D),("ñ","n",T)]:
    composite(ch, g(base), mark)
for ch, mark in [("í",A),("ì",G),("ï",D)]:
    composite(ch, I, mark)
for ch, base, mark in [("À","A",G),("È","E",G),("Ò","O",G),("É","E",A),("Ó","O",A),("Ú","U",A),("Í","I",A),("Á","A",A),("Ü","U",D),("Ï","I",D),("Ñ","N",T)]:
    composite(ch, g(base), mark, extra=35)
composite("ç", g("c"), C, above=False)
composite("Ç", g("C"), C, above=False)
# en dash = hyphen stretched
hx0, hy0, hx1, hy1 = bounds(g("-"))
add_glyph("uni2013", transformed(g("-"), sx=1.3, dx=-hx0 * 0.3), int(hmtx[g("-")][0] * 1.25))
for t in f["cmap"].tables:
    if t.isUnicode(): t.cmap[0x2013] = "uni2013"

# inverted ! and ? for Spanish: rotate 180 degrees within the same box, dropped a little below the baseline
for ch, src in (("¡", "!"), ("¿", "?")):
    x0, y0, x1, y1 = bounds(g(src))
    drop = round((y1 - y0) * 0.22)
    name = f"uni{ord(ch):04X}"
    add_glyph(name, transformed(g(src), sx=-1, sy=-1, dx=x0 + x1, dy=y0 + y1 - drop), hmtx[g(src)][0], hmtx[g(src)][1])
    for t in f["cmap"].tables:
        if t.isUnicode(): t.cmap[ord(ch)] = name

f.setGlyphOrder(order)
f["maxp"].numGlyphs = len(order)
for k in ("hdmx", "LTSH", "VDMX"):
    if k in f: del f[k]
# Rename the family: this is a modified version of the font
for rec in f["name"].names:
    if rec.nameID in (1, 3, 4, 6, 16):
        s = rec.toUnicode()
        rec.string = s.replace("Gamja Flower", "Gamja Flower Wedding").replace("GamjaFlower", "GamjaFlowerWedding")
f.flavor = "woff2"
f.save(dst)
print("ok", len(order))
