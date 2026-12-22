"""Draws the recipe illustrations in assets/recipes (needs: pip install playwright)."""
import math, pathlib, random
from playwright.sync_api import sync_playwright

OUT = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'recipes'

def circle(x, y, r, fill, extra=''):
    return f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{fill}" {extra}/>'

def scatter(colors, n, spread, size, shape='dot'):
    out = []
    for i in range(n):
        a, d = random.uniform(0, 6.283), math.sqrt(random.random()) * spread
        x, y, c = 400 + math.cos(a) * d, 250 + math.sin(a) * d, colors[i % len(colors)]
        if shape == 'dot':
            out.append(circle(x, y, size, c))
        else:
            w, h = (size * 2.6, size * .9) if shape == 'grain' else (size * 1.6, size * 1.6)
            out.append(f'<rect x="{x-w/2:.0f}" y="{y-h/2:.0f}" width="{w:.0f}" height="{h:.0f}" rx="{h/3:.0f}" '
                       f'fill="{c}" transform="rotate({random.randint(0,180)} {x:.0f} {y:.0f})"/>')
    return ''.join(out)

def omelette():
    return ('<path d="M250 260 Q270 120 420 140 Q570 160 550 270 Q520 380 390 365 Q260 360 250 260Z" fill="#f6c445"/>'
            + scatter(['#d9432f', '#3f8f3a', '#b05a9c'], 45, 115, 9, 'cube'))

def poha():
    return (circle(400, 250, 140, '#f3cf4f') + scatter(['#f9e28a', '#f0c63c'], 260, 135, 5, 'grain')
            + scatter(['#4d9a3f', '#b9773a'], 40, 125, 10))

def pancakes():
    s = ''.join(f'<ellipse cx="400" cy="{y}" rx="135" ry="58" fill="#d9912f"/><ellipse cx="400" cy="{y-10}" rx="128" ry="50" fill="#f0b654"/>'
                for y in (315, 265, 215))
    s += '<path d="M330 195 Q400 160 475 198 Q465 225 450 205 Q440 265 420 215 Q370 230 330 195Z" fill="#c9730f"/>'
    return s + ''.join(circle(x, y, 22, '#fbe9a6', 'stroke="#e5c25a" stroke-width="5"') for x, y in ((365, 190), (415, 180), (445, 198)))

def fried_rice():
    return (circle(400, 250, 145, '#f1ddb0') + scatter(['#fff3d1', '#e7c98a'], 280, 140, 6, 'grain')
            + scatter(['#ee7d2b', '#4d9a3f', '#8cc152'], 55, 130, 9, 'cube'))

def rajma():
    rice = circle(335, 250, 95, '#fbf7ec') + ''.join(
        f'<ellipse cx="{random.randint(270,400)}" cy="{random.randint(190,310)}" rx="9" ry="3" fill="#e9e1cc"/>' for _ in range(60))
    curry = circle(475, 250, 92, '#a9371f') + ''.join(
        f'<ellipse cx="{random.randint(425,525)}" cy="{random.randint(200,300)}" rx="17" ry="11" fill="#6e1f17" '
        f'transform="rotate({random.randint(0,180)} 475 250)"/>' for _ in range(16))
    return rice + curry + scatter(['#4d9a3f'], 12, 80, 5)

def salad():
    return (scatter(['#d9432f'], 14, 125, 27) + scatter(['#9fd08a'], 14, 125, 24) + scatter(['#fdfaf0'], 12, 110, 20, 'cube')
            + scatter(['#2d2a32'], 12, 120, 13) + scatter(['#a84d8f'], 14, 130, 14, 'grain'))

def sandwich():
    half = lambda pts, c: f'<polygon points="{pts}" fill="{c}" stroke="{c}" stroke-width="18" stroke-linejoin="round"/>'
    s = half('255,160 500,160 255,370', '#b9772f') + half('263,170 470,170 263,350', '#eab765')
    s += half('545,165 545,375 310,375', '#b9772f') + half('535,188 535,365 335,365', '#eab765')
    return s + ''.join(f'<path d="M{x} {y} l110 -92" stroke="#9a5a22" stroke-width="10" stroke-linecap="round"/>'
                       for x, y in ((295, 265), (320, 290), (420, 340), (445, 355)))

def samosa():
    s = ''
    for x, y in ((320, 215), (470, 220), (395, 325)):
        s += (f'<polygon points="{x},{y-75} {x+78},{y+48} {x-78},{y+48}" fill="#d8932f" stroke="#d8932f" stroke-width="28" stroke-linejoin="round"/>'
              f'<path d="M{x-62} {y+42} Q{x} {y+68} {x+62} {y+42}" fill="none" stroke="#a9641c" stroke-width="8" stroke-dasharray="6 10"/>')
    return s + circle(550, 345, 42, '#3f8f3a')

def pasta():
    s = circle(400, 250, 135, '#e8b64a')
    for _ in range(55):
        x, y = random.randint(310, 490), random.randint(170, 330)
        s += (f'<path d="M{x-45} {y} q30 {random.randint(-55,55)} 60 0 t40 {random.randint(-25,25)}" fill="none" '
              f'stroke="{random.choice(["#f7d774", "#f0c352"])}" stroke-width="9" stroke-linecap="round"/>')
    return s + scatter(['#c9341f'], 22, 105, 14) + scatter(['#2f7d32'], 10, 95, 13, 'grain')

def paneer():
    return (circle(400, 250, 150, '#e2661f') + scatter(['#fff1d6'], 18, 110, 25, 'cube')
            + '<path d="M300 230 Q360 160 420 240 T510 270" fill="none" stroke="#fbe3c4" stroke-width="13" stroke-linecap="round"/>'
            + scatter(['#3f8f3a'], 14, 125, 6))

DISHES = {
    'masala-omelette': (omelette, '#f4a261'), 'poha': (poha, '#2a9d8f'), 'banana-pancakes': (pancakes, '#8ecae6'),
    'veg-fried-rice': (fried_rice, '#457b9d'), 'rajma-chawal': (rajma, '#e9c46a'), 'greek-salad': (salad, '#219ebc'),
    'veg-sandwich': (sandwich, '#90be6d'), 'samosa': (samosa, '#bc6c7a'), 'tomato-pasta': (pasta, '#6a994e'),
    'paneer-butter-masala': (paneer, '#264653'),
}

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 800, 'height': 500})
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (draw, bg) in DISHES.items():
        random.seed(name)
        plate = (circle(408, 262, 205, '#000', 'opacity=".18"') + circle(400, 250, 205, '#fffdf8')
                 + circle(400, 250, 170, '#f1ece2'))
        page.set_content(f'<body style="margin:0"><svg width="800" height="500" style="display:block;background:{bg}">{plate}{draw()}</svg>')
        page.screenshot(path=str(OUT / f'{name}.png'))
    browser.close()
