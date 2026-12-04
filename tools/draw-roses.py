"""Hand-drawn-style English rose clusters for the Home oval (original drawing, generated from shapes).

Run:  python3 tools/draw-roses.py assets/img/decor
Writes roses-{left,right}-{colour,outline,burgundy}.svg. Colours are in PALETTES below.
"""
import math, random, sys

def cr(points, closed=False):
    """Catmull-Rom through points -> smooth cubic path."""
    pts = points[:]
    if closed: pts = [pts[-1]] + pts + [pts[0], pts[1]]
    else: pts = [pts[0]] + pts + [pts[-1]]
    d = f"M{pts[1][0]:.1f},{pts[1][1]:.1f}"
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i-1], pts[i], pts[i+1], pts[i+2]
        c1 = (p1[0] + (p2[0]-p0[0])/6, p1[1] + (p2[1]-p0[1])/6)
        c2 = (p2[0] - (p3[0]-p1[0])/6, p2[1] - (p3[1]-p1[1])/6)
        d += f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d + (" Z" if closed else "")

class Draw:
    def __init__(self, seed):
        self.rng = random.Random(seed)
        self.items = []   # drawn in order: each is (kind, fills, lines, hearts)
    def j(self, s): return self.rng.uniform(-s, s)

    def rose(self, cx, cy, r, tilt=0.0):
        """English rose seen from slightly above: guard petals, two rings of cupped petals, quartered centre."""
        def P(rad, ang, sq=0.88):
            a = ang + tilt
            return (cx + rad*math.cos(a), cy + rad*math.sin(a)*sq)
        lines, hearts = [], []
        # guard petals: scalloped outline with 8 lobes
        n = 8; outer = []
        for k in range(n):
            a0 = 2*math.pi*k/n + self.j(0.06)
            for t in (0.0, 0.2, 0.5, 0.8):
                a = a0 + t*2*math.pi/n
                bulge = math.sin(t*math.pi)
                outer.append(P(r*(0.78 + 0.22*bulge) + self.j(r*0.025), a))
        d_outer = cr(outer, closed=True)
        lines.append(d_outer)
        # overlap creases from each dip inward
        for k in range(n):
            a = 2*math.pi*k/n + self.j(0.05)
            lines.append(cr([P(r*0.80, a), P(r*0.70, a + 0.12)]))
        # ring of cupped petals (short arcs, staggered)
        for ring_r, count, span, off in ((0.62, 7, 62, 0.25), (0.44, 8, 52, 0.0), (0.29, 6, 60, 0.4)):
            for k in range(count):
                a0 = 2*math.pi*k/count + off + self.j(0.12)
                sp = math.radians(span + self.j(8))
                rr = r*ring_r + self.j(r*0.025)
                pts = [P(rr*(0.93 + 0.07*math.sin(math.pi*i/5)), a0 + sp*i/5) for i in range(6)]
                # curl the end inward a touch
                pts.append(P(rr*0.86, a0 + sp*1.05))
                lines.append(cr(pts))
        # centre: three small comma-shaped curls folding in on each other
        for k in range(3):
            a = 2*math.pi*k/3 + 0.5 + self.j(0.2)
            c = P(r*0.07, a, sq=0.9)
            rad = r*0.085
            pts = [(c[0] + rad*(1 - 0.35*i/6)*math.cos(a + 1.3*math.pi*i/6), c[1] + rad*(1 - 0.35*i/6)*math.sin(a + 1.3*math.pi*i/6)) for i in range(7)]
            hearts.append(cr(pts))
        self.items.append(("rose", [d_outer], lines, hearts))

    def leaf(self, x, y, ang, L, W):
        ca, sa = math.cos(ang), math.sin(ang)
        def T(u, v): return (x + u*ca - v*sa, y + u*sa + v*ca)
        upper = [T(L*t, W*math.sin(math.pi*t)**0.9*(1 if t < 1 else 0) + self.j(0.6)) for t in [0, .2, .4, .6, .8, 1]]
        lower = [T(L*t, -W*math.sin(math.pi*t)**0.9 + self.j(0.6)) for t in [1, .8, .6, .4, .2, 0]]
        shape = cr(upper + lower[1:-1], closed=True)
        lines = [shape, cr([T(L*0.02, 0), T(L*0.5, W*0.08), T(L*0.9, 0)])]
        for t in (0.3, 0.55):  # side veins
            lines.append(cr([T(L*t, W*0.05), T(L*(t+0.12), W*0.5)]))
            lines.append(cr([T(L*t, -W*0.02), T(L*(t+0.12), -W*0.45)]))
        self.items.append(("leaf", [shape], lines, []))

    def bud(self, x, y, ang, s):
        ca, sa = math.cos(ang), math.sin(ang)
        def T(u, v): return (x + u*ca - v*sa, y + u*sa + v*ca)
        body = [T(0, 0), T(s*0.35, s*0.32), T(s*0.85, s*0.22), T(s*1.05, 0), T(s*0.85, -s*0.22), T(s*0.35, -s*0.32)]
        d = cr(body, closed=True)
        stem = [cr([T(0, 0), T(-s*0.6, s*0.05), T(-s*1.1, -s*0.05)])]
        self.items.append(("leaf", [], stem, []))
        self.items.append(("rose", [d], [d, cr([T(s*0.2, -s*0.1), T(s*0.6, s*0.05), T(s*1.0, -s*0.02)])], []))
        sep = [cr([T(-s*0.05, 0), T(s*0.3, side*s*0.38), T(s*0.62, side*s*0.30)]) for side in (1, -1)]
        self.items.append(("leaf", [], sep, []))

    def svg(self, vb, title, C):
        g = 'stroke-linecap="round" stroke-linejoin="round"'
        out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" aria-hidden="true"><title>{title}</title>']
        for kind, fills, lines, hearts in self.items:
            fill = C["fill"] if kind == "rose" else C["leafFill"]
            line = C["rose"] if kind == "rose" else C["leaf"]
            out.append(f'<g {g}>')
            for d in fills: out.append(f'<path d="{d}" fill="{fill}" stroke="none"/>')
            for d in lines: out.append(f'<path d="{d}" fill="none" stroke="{line}" stroke-width="{1.9 if kind == "rose" else 1.7}"/>')
            for d in hearts: out.append(f'<path d="{d}" fill="none" stroke="{C["heart"]}" stroke-width="1.9"/>')
            out.append('</g>')
        return "\n".join(out) + "</svg>\n"

def left_cluster(seed=3):
    D = Draw(seed)
    D.leaf(118, 178, math.radians(160), 70, 18)
    D.leaf(170, 205, math.radians(115), 62, 16)
    D.leaf(225, 168, math.radians(15), 66, 17)
    D.leaf(98, 120, math.radians(215), 58, 15)
    D.bud(232, 70, math.radians(-40), 38)
    D.rose(150, 132, 68, 0.2)
    D.rose(222, 120, 40, 1.1)
    D.rose(88, 168, 30, 2.0)
    return D

def right_cluster(seed=11):
    D = Draw(seed)
    D.leaf(120, 110, math.radians(-150), 60, 16)
    D.leaf(150, 140, math.radians(70), 56, 15)
    D.leaf(172, 92, math.radians(-30), 58, 15)
    D.bud(60, 150, math.radians(160), 32)
    D.rose(130, 100, 50, 0.7)
    D.rose(80, 70, 30, 2.4)
    return D

SAGE = "#8F9A78"
PALETTES = {
    # A: line only, blush roses and cream leaves; the sage fill just hides lines behind each flower
    "A": dict(rose="#F6E6E1", heart="#F6E6E1", leaf="#F8F3E6", fill=SAGE, leafFill=SAGE),
    # B: soft pink roses with blush lines, forest-green leaves, a touch of gold at the heart
    "B": dict(rose="#FBEFEA", heart="#C9AE6E", leaf="#EEF0E4", fill="#D4A39C", leafFill="#5E7050"),
    # C (hannah-design): burgundy roses with blush petal lines and deep sage leaves, for the sage hero
    "C": dict(rose="#F1D9D4", heart="#F1D9D4", leaf="#DDE3D0", fill="#7A2235", leafFill="#4A5A3A"),
}
if __name__ == "__main__":
    out = sys.argv[1]
    names = {"A": "outline", "B": "colour", "C": "burgundy"}
    for k, pal in PALETTES.items():
        open(f"{out}/roses-left-{names[k]}.svg", "w").write(left_cluster().svg("0 0 300 260", "English roses", pal))
        open(f"{out}/roses-right-{names[k]}.svg", "w").write(right_cluster().svg("0 0 220 200", "English roses", pal))
    print("ok")
