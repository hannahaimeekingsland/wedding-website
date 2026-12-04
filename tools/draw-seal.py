"""Wax seal used behind the H & E monogram (hannah-design). Run: python3 tools/draw-seal.py assets/img/decor"""
import math, random, sys
rng = random.Random(7)
cx = cy = 110
pts = []
N = 28
for i in range(N):
    a = 2 * math.pi * i / N
    r = 96 + rng.uniform(-4, 4) + (7 if i % 7 == 3 else 0)   # a few soft bulges where the wax spread
    pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
def smooth(p):
    d = f"M{p[0][0]:.1f},{p[0][1]:.1f}"
    n = len(p)
    for i in range(n):
        p0, p1, p2, p3 = p[i - 1], p[i], p[(i + 1) % n], p[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d + " Z"
COLOURS = {"burgundy": ("#8E2D41", "#5C1323", "#43091A", "#B5566A"),
           "sage":     ("#9DA886", "#6F7D5C", "#55623F", "#C3CCB0")}
out = sys.argv[1] if len(sys.argv) > 1 else "."
for name, (light, mid, dark, rim) in COLOURS.items():
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" aria-hidden="true">
<defs><radialGradient id="g" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="{light}"/><stop offset=".55" stop-color="{mid}"/><stop offset="1" stop-color="{dark}"/></radialGradient>
<radialGradient id="p" cx="50%" cy="50%" r="50%"><stop offset=".78" stop-color="{dark}" stop-opacity="0"/><stop offset="1" stop-color="{dark}" stop-opacity=".55"/></radialGradient></defs>
<path d="{smooth(pts)}" fill="url(#g)"/>
<circle cx="110" cy="110" r="72" fill="url(#p)"/>
<circle cx="110" cy="110" r="72" fill="none" stroke="{dark}" stroke-width="3" stroke-opacity=".6"/>
<circle cx="110" cy="110" r="74.5" fill="none" stroke="{rim}" stroke-width="1.5" stroke-opacity=".7"/>
<path d="M70,62 C84,50 104,46 122,49" fill="none" stroke="#FFFFFF" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/>
</svg>
'''
    open(f"{out}/seal-{name}.svg", "w").write(svg)
print("ok")
