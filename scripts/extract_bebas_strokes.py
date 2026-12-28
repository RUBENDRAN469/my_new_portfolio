"""
Bebas Neue Glyph Outline & Centerline Stroke Extractor
------------------------------------------------------
Loads `scripts/fonts/BebasNeue-Regular.ttf` with fontTools & Pillow,
extracts true SVG outline paths, computes medial-axis centerline stroke
approximations via Zhang-Suen thinning + OpenCV polyline simplification,
and writes normalized stroke JSON to `src/data/bebasStrokes.json`.

If centerline extraction yields no skeleton for a tiny glyph (e.g. '.'),
it falls back cleanly to the SVG outline path.
"""

from __future__ import annotations

import json
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONT_PATH = ROOT / "scripts" / "fonts" / "BebasNeue-Regular.ttf"
OUT_PATH = ROOT / "src" / "data" / "bebasStrokes.json"

TARGET_TEXTS = [
    "PORTFOLIO",
    "RUBENDRAN P.",
    "SELECTED PROJECTS",
    "WORK THAT I BUILD WITH PASSION.",
    "ABOUT ME",
    "MORE THAN JUST CODE.",
    "TOOLS OF MY CRAFT.",
    "MY JOURNEY",
    "WHERE I'VE GROWN.",
    "MY LEARNING JOURNEY.",
    "LET'S CONNECT",
]

# Normalized coordinate height for every glyph's SVG viewBox
VIEWBOX_H = 100.0
RASTER_FONT_SIZE = 240
RASTER_PAD = 24


def zhang_suen_thinning(binary: np.ndarray) -> np.ndarray:
    """Perform Zhang-Suen thinning on a binary (0/1) foreground image."""
    img = binary.copy().astype(np.uint8)
    changing = True
    while changing:
        changing = False
        for step in (0, 1):
            p2 = img[:-2, 1:-1]
            p3 = img[:-2, 2:]
            p4 = img[1:-1, 2:]
            p5 = img[2:, 2:]
            p6 = img[2:, 1:-1]
            p7 = img[2:, :-2]
            p8 = img[1:-1, :-2]
            p9 = img[:-2, :-2]
            center = img[1:-1, 1:-1]

            neighbors = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9
            # Count 0->1 transitions in clockwise order
            seq = [p2, p3, p4, p5, p6, p7, p8, p9, p2]
            transitions = np.zeros_like(center, dtype=np.uint8)
            for a, b in zip(seq[:-1], seq[1:]):
                transitions += ((a == 0) & (b == 1)).astype(np.uint8)

            if step == 0:
                cond3 = (p2 * p4 * p6) == 0
                cond4 = (p4 * p6 * p8) == 0
            else:
                cond3 = (p2 * p4 * p8) == 0
                cond4 = (p2 * p6 * p8) == 0

            delete_mask = (
                (center == 1)
                & (neighbors >= 2)
                & (neighbors <= 6)
                & (transitions == 1)
                & cond3
                & cond4
            )
            if np.any(delete_mask):
                img[1:-1, 1:-1][delete_mask] = 0
                changing = True
    return img


def trace_skeleton_chains(skel: np.ndarray) -> list[list[tuple[int, int]]]:
    """Trace connected 8-neighborhood skeleton pixels into ordered stroke polylines."""
    ys, xs = np.where(skel > 0)
    if len(xs) == 0:
        return []

    pixels = set(zip(xs.tolist(), ys.tolist()))
    offsets = [(-1, -1), (0, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (0, 1), (1, 1)]

    def neighbors(pt: tuple[int, int]) -> list[tuple[int, int]]:
        x, y = pt
        return [(x + dx, y + dy) for dx, dy in offsets if (x + dx, y + dy) in pixels]

    # Prefer starting from endpoints (degree == 1) in top-left order
    endpoints = sorted(
        [p for p in pixels if len(neighbors(p)) == 1],
        key=lambda p: (p[0], p[1]),
    )
    visited_edges: set[frozenset[tuple[int, int]]] = set()
    chains: list[list[tuple[int, int]]] = []

    def walk_from(start: tuple[int, int]):
        for nxt in neighbors(start):
            edge = frozenset((start, nxt))
            if edge in visited_edges:
                continue
            chain = [start, nxt]
            visited_edges.add(edge)
            curr = nxt
            while True:
                unvisited = [
                    n
                    for n in neighbors(curr)
                    if frozenset((curr, n)) not in visited_edges
                ]
                if not unvisited:
                    break
                # Continue straightest direction if at a junction
                if len(unvisited) > 1 and len(chain) >= 2:
                    vx = curr[0] - chain[-2][0]
                    vy = curr[1] - chain[-2][1]
                    unvisited.sort(
                        key=lambda n: -(
                            (n[0] - curr[0]) * vx + (n[1] - curr[1]) * vy
                        )
                    )
                nxt_pt = unvisited[0]
                visited_edges.add(frozenset((curr, nxt_pt)))
                chain.append(nxt_pt)
                curr = nxt_pt
                # Stop at junctions (degree >= 3) to split into clean strokes
                if len(neighbors(curr)) >= 3:
                    break
            if len(chain) >= 3:
                chains.append(chain)

    for ep in endpoints:
        walk_from(ep)

    # Walk any remaining closed loops (e.g. 'O', '0')
    for pt in sorted(pixels, key=lambda p: (p[1], p[0])):
        walk_from(pt)

    return chains


def simplify_chain_to_svg(
    chain: list[tuple[int, int]],
    scale: float,
    x_offset: float,
    y_offset: float,
) -> tuple[str, float]:
    """Simplify a pixel polyline and convert to an SVG path + approximate length."""
    pts = np.array(chain, dtype=np.float32).reshape((-1, 1, 2))
    approx = cv2.approxPolyDP(pts, epsilon=2.2, closed=False).reshape((-1, 2))
    if len(approx) < 2:
        return "", 0.0

    mapped = [
        (round((float(x) - x_offset) * scale, 2), round((float(y) - y_offset) * scale, 2))
        for x, y in approx
    ]

    # Compute path length
    length = 0.0
    for (x1, y1), (x2, y2) in zip(mapped[:-1], mapped[1:]):
        length += float(np.hypot(x2 - x1, y2 - y1))

    parts = [f"M{mapped[0][0]} {mapped[0][1]}"]
    for x, y in mapped[1:]:
        parts.append(f"L{x} {y}")
    return " ".join(parts), round(length, 2)


def extract_glyphs() -> dict:
    ttfont = TTFont(str(FONT_PATH))
    cmap = ttfont.getBestCmap()
    glyph_set = ttfont.getGlyphSet()
    hmtx = ttfont["hmtx"].metrics
    os2 = ttfont["OS/2"]
    units_per_em = float(ttfont["head"].unitsPerEm)
    ascent = float(os2.sTypoAscender)
    descent = float(os2.sTypoDescender)
    total_h = ascent - descent
    svg_scale = VIEWBOX_H / total_h

    pil_font = ImageFont.truetype(str(FONT_PATH), RASTER_FONT_SIZE)
    pil_ascent, pil_descent = pil_font.getmetrics()
    pil_total_h = float(pil_ascent + pil_descent)
    raster_to_svg = VIEWBOX_H / pil_total_h

    unique_chars = sorted(set("".join(TARGET_TEXTS)))
    glyphs_out: dict[str, dict] = {}

    for ch in unique_chars:
        if ch == " ":
            adv_units = hmtx.get("space", (260, 0))[0]
            glyphs_out[ch] = {
                "width": round(adv_units * svg_scale, 2),
                "height": VIEWBOX_H,
                "outlinePath": "",
                "strokes": [],
                "method": "space",
            }
            continue

        code = ord(ch)
        glyph_name = cmap.get(code)
        if not glyph_name:
            continue

        adv_units = float(hmtx[glyph_name][0])
        view_w = round(adv_units * svg_scale, 2)

        # 1. Exact vector outline path via fontTools SVGPathPen
        svg_pen = SVGPathPen(glyph_set)
        # Flip Y axis from font space (up) to SVG space (down)
        t_pen = TransformPen(
            svg_pen,
            (svg_scale, 0, 0, -svg_scale, 0, ascent * svg_scale),
        )
        glyph_set[glyph_name].draw(t_pen)
        outline_path = svg_pen.getCommands()

        # 2. Rasterize glyph & compute centerline skeleton strokes
        canvas_w = max(64, int(np.ceil((adv_units / units_per_em) * RASTER_FONT_SIZE)) + RASTER_PAD * 2)
        canvas_h = int(np.ceil(pil_total_h)) + RASTER_PAD * 2
        img = Image.new("L", (canvas_w, canvas_h), 0)
        draw = ImageDraw.Draw(img)
        draw.text((RASTER_PAD, RASTER_PAD), ch, fill=255, font=pil_font)

        arr = np.array(img)
        binary = (arr > 127).astype(np.uint8)
        skel = zhang_suen_thinning(binary)
        chains = trace_skeleton_chains(skel)

        strokes = []
        for chain in chains:
            path_d, length = simplify_chain_to_svg(
                chain,
                scale=raster_to_svg,
                x_offset=float(RASTER_PAD),
                y_offset=float(RASTER_PAD),
            )
            if path_d and length >= 3.5:
                strokes.append({"d": path_d, "length": length})

        # Sort strokes naturally left-to-right, top-to-bottom
        if strokes:
            method = "centerline"
        elif outline_path:
            strokes = [{"d": outline_path, "length": 80.0}]
            method = "outline-fallback"
        else:
            method = "empty"

        glyphs_out[ch] = {
            "width": view_w,
            "height": VIEWBOX_H,
            "outlinePath": outline_path,
            "strokes": strokes,
            "method": method,
        }

    return {
        "font": "Bebas Neue",
        "viewBoxHeight": VIEWBOX_H,
        "strokeWidth": 9.5,
        "glyphs": glyphs_out,
    }


def main():
    data = extract_glyphs()
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(data, indent=2), encoding="utf-8")
    methods = {}
    for ch, g in data["glyphs"].items():
        m = g["method"]
        methods[m] = methods.get(m, 0) + 1
    print(f"Wrote {len(data['glyphs'])} glyphs to {OUT_PATH} -> {methods}")


if __name__ == "__main__":
    main()
