#!/usr/bin/env python3
"""Convierte una escena de Excalidraw (JSON) a SVG limpio, sin depender de la librería de Excalidraw.

Dibuja rectángulos, elipses, rombos, líneas, flechas, texto y trazos libres con trazo limpio
(sin el efecto "a mano"), adecuado para un sitio minimalista.

Uso:
  python3 excalidraw2svg.py escena.json salida.svg [--bbox x0,y0,x1,y1] [--replace replace.json]
"""
import html
import json
import re
import math
import sys

FONT = {
    1: "'Source Sans 3', Helvetica, Arial, sans-serif",   # Virgil (a mano) -> sans limpio
    2: "'Source Sans 3', Helvetica, Arial, sans-serif",
    3: "'JetBrains Mono', Menlo, monospace",
    5: "'Source Sans 3', Helvetica, Arial, sans-serif",   # Excalifont
    6: "'Source Sans 3', Helvetica, Arial, sans-serif",
    7: "'Source Sans 3', Helvetica, Arial, sans-serif",
    8: "'JetBrains Mono', Menlo, monospace",
}


def color(c):
    if not c or c == "transparent":
        return None, 1.0
    c = c.strip()
    if c.startswith("#") and len(c) == 9:
        return c[:7], int(c[7:9], 16) / 255
    if c.startswith("#") and len(c) == 5:
        return "#" + "".join(ch * 2 for ch in c[1:4]), int(c[4] * 2, 16) / 255
    return c, 1.0


def bbox_of(e):
    x, y, w, h = e["x"], e["y"], e.get("width", 0), e.get("height", 0)
    if e["type"] in ("line", "arrow", "freedraw") and e.get("points"):
        xs = [x + p[0] for p in e["points"]]
        ys = [y + p[1] for p in e["points"]]
        return min(xs), min(ys), max(xs), max(ys)
    return min(x, x + w), min(y, y + h), max(x, x + w), max(y, y + h)


def style_attrs(e, fill=True):
    sc, sa = color(e.get("strokeColor"))
    bc, ba = color(e.get("backgroundColor")) if fill else (None, 1)
    sw = max(e.get("strokeWidth", 1), 0.5)
    out = [f'stroke="{sc or "none"}"', f'stroke-width="{sw}"']
    if sa < 1:
        out.append(f'stroke-opacity="{sa:.2f}"')
    if bc:
        fa = ba * (0.55 if e.get("fillStyle") in ("hachure", "cross-hatch") else 1.0)
        out.append(f'fill="{bc}"')
        if fa < 1:
            out.append(f'fill-opacity="{fa:.2f}"')
    else:
        out.append('fill="none"')
    ss = e.get("strokeStyle")
    if ss == "dashed":
        out.append(f'stroke-dasharray="{8 + sw * 2},{6 + sw}"')
    elif ss == "dotted":
        out.append(f'stroke-dasharray="{sw},{4 + sw * 2}"')
    op = e.get("opacity", 100)
    if op < 100:
        out.append(f'opacity="{op / 100:.2f}"')
    out.append('stroke-linecap="round" stroke-linejoin="round"')
    return " ".join(out)


def rot(e, inner):
    a = e.get("angle") or 0
    if not a:
        return inner
    x0, y0, x1, y1 = bbox_of(e) if e["type"] not in ("line", "arrow", "freedraw") else (
        e["x"], e["y"], e["x"] + e.get("width", 0), e["y"] + e.get("height", 0))
    if e["type"] in ("line", "arrow", "freedraw") and e.get("points"):
        xs = [p[0] for p in e["points"]]
        ys = [p[1] for p in e["points"]]
        cx = e["x"] + (min(xs) + max(xs)) / 2
        cy = e["y"] + (min(ys) + max(ys)) / 2
    else:
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    return f'<g transform="rotate({math.degrees(a):.3f} {cx:.2f} {cy:.2f})">{inner}</g>'


def smooth_path(pts):
    if len(pts) < 3:
        return "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in pts)
    d = f"M{pts[0][0]:.2f},{pts[0][1]:.2f}"
    for i in range(len(pts) - 1):
        p0 = pts[i - 1] if i > 0 else pts[i]
        p1, p2 = pts[i], pts[i + 1]
        p3 = pts[i + 2] if i + 2 < len(pts) else p2
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f" C{c1[0]:.2f},{c1[1]:.2f} {c2[0]:.2f},{c2[1]:.2f} {p2[0]:.2f},{p2[1]:.2f}"
    return d


def arrowhead(kind, tip, prev, sw, stroke):
    if not kind:
        return ""
    dx, dy = tip[0] - prev[0], tip[1] - prev[1]
    ln = math.hypot(dx, dy) or 1
    ux, uy = dx / ln, dy / ln
    size = 10 + sw * 3
    bx, by = tip[0] - ux * size, tip[1] - uy * size
    px, py = -uy, ux
    if kind in ("triangle", "triangle_outline"):
        w = size * 0.55
        pts = f"{tip[0]:.2f},{tip[1]:.2f} {bx + px * w:.2f},{by + py * w:.2f} {bx - px * w:.2f},{by - py * w:.2f}"
        fill = stroke if kind == "triangle" else "none"
        return f'<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>'
    if kind == "arrow":
        w = size * 0.6
        return (f'<path d="M{bx + px * w:.2f},{by + py * w:.2f} L{tip[0]:.2f},{tip[1]:.2f} L{bx - px * w:.2f},{by - py * w:.2f}" '
                f'fill="none" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>')
    if kind == "bar":
        w = size * 0.6
        return (f'<line x1="{tip[0] + px * w:.2f}" y1="{tip[1] + py * w:.2f}" x2="{tip[0] - px * w:.2f}" y2="{tip[1] - py * w:.2f}" '
                f'stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round"/>')
    if kind in ("dot", "circle", "circle_outline"):
        fill = "none" if kind == "circle_outline" else stroke
        return f'<circle cx="{tip[0]:.2f}" cy="{tip[1]:.2f}" r="{3 + sw:.2f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
    return ""


def el_svg(e, repl):
    t = e["type"]
    x, y, w, h = e["x"], e["y"], e.get("width", 0), e.get("height", 0)
    if t == "rectangle":
        r = 0
        rd = e.get("roundness") or {}
        if rd.get("type") == 3:
            r = min(32, 0.25 * min(abs(w), abs(h)))
        elif rd.get("type") == 2:
            r = 0.25 * min(abs(w), abs(h))
        return rot(e, f'<rect x="{min(x, x + w):.2f}" y="{min(y, y + h):.2f}" width="{abs(w):.2f}" height="{abs(h):.2f}" rx="{r:.2f}" {style_attrs(e)}/>')
    if t == "ellipse":
        return rot(e, f'<ellipse cx="{x + w / 2:.2f}" cy="{y + h / 2:.2f}" rx="{abs(w) / 2:.2f}" ry="{abs(h) / 2:.2f}" {style_attrs(e)}/>')
    if t == "diamond":
        pts = f"{x + w / 2:.2f},{y:.2f} {x + w:.2f},{y + h / 2:.2f} {x + w / 2:.2f},{y + h:.2f} {x:.2f},{y + h / 2:.2f}"
        return rot(e, f'<polygon points="{pts}" {style_attrs(e)}/>')
    if t in ("line", "arrow", "freedraw"):
        pts = [(x + p[0], y + p[1]) for p in e.get("points") or []]
        if len(pts) < 2:
            return ""
        closed = t == "line" and len(pts) > 2 and math.hypot(pts[0][0] - pts[-1][0], pts[0][1] - pts[-1][1]) < 1
        if t == "freedraw":
            d = smooth_path(pts)
            return rot(e, f'<path d="{d}" {style_attrs(e, fill=False)}/>')
        d = smooth_path(pts) if e.get("roundness") else "M" + " L".join(f"{px:.2f},{py:.2f}" for px, py in pts)
        if closed:
            d += " Z"
        body = f'<path d="{d}" {style_attrs(e, fill=closed)}/>'
        sc, _ = color(e.get("strokeColor"))
        sw = max(e.get("strokeWidth", 1), 0.5)
        body += arrowhead(e.get("endArrowhead"), pts[-1], pts[-2], sw, sc or "#000")
        body += arrowhead(e.get("startArrowhead"), pts[0], pts[1], sw, sc or "#000")
        return rot(e, body)
    if t == "text":
        txt = e.get("text", "")
        for a, b in repl.items():
            txt = txt.replace(a, b)
        txt = re.sub(r"\b\d{12}\b", "<account-id>", txt)  # IDs de cuenta AWS
        fs = e.get("fontSize", 20)
        lh = (e.get("lineHeight") or 1.25) * fs
        sc, sa = color(e.get("strokeColor"))
        align = e.get("textAlign", "left")
        anchor = {"left": "start", "center": "middle", "right": "end"}.get(align, "start")
        tx = x if align == "left" else (x + w / 2 if align == "center" else x + w)
        fam = FONT.get(e.get("fontFamily"), FONT[2])
        lines = txt.split("\n")
        spans = []
        for i, line in enumerate(lines):
            by = y + i * lh + lh / 2 + fs * 0.35
            spans.append(f'<text x="{tx:.2f}" y="{by:.2f}">{html.escape(line) if line else "&#8203;"}</text>')
        op = e.get("opacity", 100)
        g = (f'<g font-family="{fam}" font-size="{fs}" fill="{sc or "#000"}" text-anchor="{anchor}"'
             f'{f" opacity={chr(34)}{op / 100:.2f}{chr(34)}" if op < 100 else ""}'
             f'{f" fill-opacity={chr(34)}{sa:.2f}{chr(34)}" if sa < 1 else ""}>' + "".join(spans) + "</g>")
        return rot(e, g)
    return ""  # image (sin archivo), frame, etc.


def render(elements, bbox=None, repl=None, pad=40, drop_ids=()):
    repl = repl or {}
    els = [e for e in elements if not e.get("isDeleted") and e.get("id") not in drop_ids]
    if bbox:
        X0, Y0, X1, Y1 = bbox
        def inside(e):
            a, b, c, d = bbox_of(e)
            cx, cy = (a + c) / 2, (b + d) / 2
            return X0 <= cx <= X1 and Y0 <= cy <= Y1
        els = [e for e in els if inside(e)]
    if not els:
        return None
    boxes = [bbox_of(e) for e in els]
    x0 = min(b[0] for b in boxes) - pad
    y0 = min(b[1] for b in boxes) - pad
    x1 = max(b[2] for b in boxes) + pad
    y1 = max(b[3] for b in boxes) + pad
    body = "\n".join(s for s in (el_svg(e, repl) for e in els) if s)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.0f} {y0:.0f} {x1 - x0:.0f} {y1 - y0:.0f}" '
            f'width="{x1 - x0:.0f}" height="{y1 - y0:.0f}">\n'
            f'<rect x="{x0:.0f}" y="{y0:.0f}" width="{x1 - x0:.0f}" height="{y1 - y0:.0f}" fill="#ffffff"/>\n{body}\n</svg>\n'), len(els)


if __name__ == "__main__":
    scene = json.load(open(sys.argv[1]))
    out = sys.argv[2]
    bbox = None
    repl = {}
    args = sys.argv[3:]
    if "--bbox" in args:
        bbox = [float(v) for v in args[args.index("--bbox") + 1].split(",")]
    if "--replace" in args:
        repl = json.load(open(args[args.index("--replace") + 1]))
    svg, n = render(scene["elements"], bbox, repl)
    open(out, "w").write(svg)
    print(out, n, "elementos")
