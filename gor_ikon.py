#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Kökskollen. Motiv: en termometer ur spelet (grön ruta)."""
import os
from PIL import Image, ImageDraw

GRÖN = (47, 125, 91, 255)
MÖRK = (31, 90, 64, 255)
CREME = (253, 248, 236, 255)
RÖD = (192, 86, 59, 255)
HÄR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HÄR, "public")


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=GRÖN)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=GRÖN)
    k = S * safe
    m = (S - k) / 2
    cx = m + k * 0.5
    # termometerrör
    top = m + k * 0.12
    bot = m + k * 0.66
    w = k * 0.20
    d.rounded_rectangle([cx - w / 2, top, cx + w / 2, bot], radius=w / 2, fill=CREME)
    # kvicksilver
    d.rounded_rectangle([cx - w * 0.28, m + k * 0.40, cx + w * 0.28, bot], radius=w * 0.28, fill=RÖD)
    # bulb
    br = k * 0.17
    by = m + k * 0.78
    d.ellipse([cx - br, by - br, cx + br, by + br], fill=RÖD)
    # streck
    for i in range(3):
        y = top + k * (0.10 + i * 0.10)
        d.rounded_rectangle([cx + w * 0.75, y, cx + w * 1.35, y + k * 0.022], radius=k * 0.011, fill=CREME)
    return im.resize((size, size), Image.LANCZOS)


SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Kökskollen">
<rect width="512" height="512" rx="112" fill="#2f7d5b"/>
<rect x="230" y="62" width="52" height="286" rx="26" fill="#fdf8ec"/>
<rect x="241" y="180" width="30" height="168" rx="15" fill="#c0563b"/>
<circle cx="256" cy="400" r="46" fill="#c0563b"/>
<rect x="290" y="110" width="26" height="11" rx="5" fill="#fdf8ec"/>
<rect x="290" y="160" width="26" height="11" rx="5" fill="#fdf8ec"/>
<rect x="290" y="210" width="26" height="11" rx="5" fill="#fdf8ec"/>
</svg>
"""

if __name__ == "__main__":
    open(os.path.join(UT, "favicon.svg"), "w", encoding="utf-8").write(SVG)
    icon(512).save(os.path.join(UT, "icon-512.png"))
    icon(192).save(os.path.join(UT, "icon-192.png"))
    icon(512, full_bleed=True, safe=0.72).save(os.path.join(UT, "icon-maskable-512.png"))
    icon(192, full_bleed=True, safe=0.72).save(os.path.join(UT, "icon-maskable-192.png"))
    icon(180, full_bleed=True, safe=0.74).save(os.path.join(UT, "apple-touch-icon.png"))
    icon(48).save(os.path.join(UT, "favicon-48.png"))
    icon(64).save(os.path.join(UT, "favicon.png"))
    print("ikoner skrivna")
