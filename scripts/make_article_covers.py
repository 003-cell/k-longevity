# 아티클 대표 이미지(1200x630 webp) 생성 — 글자 없는 자체 제작 일러스트, 사이트 톤(paper/clay/pine).
# 실제 병원·시술·인물 사진이 아닙니다. 새 글은 MOTIFS 에 slug 와 SVG 조각을 추가한 뒤 실행합니다.
#   python3 scripts/make_article_covers.py            (전체)
#   python3 scripts/make_article_covers.py <slug> ... (일부)
# 필요: playwright(chromium), Pillow. SVG 원본은 scripts/covers/<slug>.svg 로도 저장됩니다.
import io, math, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'public', 'static', 'articles')
SRC = os.path.join(ROOT, 'scripts', 'covers')
W, H = 1200, 630
PAPER, LINE, CLAY, PINE, STONE, SAND, MIST = '#F7F4F1', '#E6DFD9', '#726055', '#3A312C', '#8C7F77', '#D9CEC6', '#EFE9E4'
S = f'fill="none" stroke="{CLAY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"'
S2 = f'fill="none" stroke="{STONE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'


def wave(y, amp=14, n=6, x0=0, x1=W):
    step = (x1 - x0) / n
    d = f'M{x0},{y}'
    for i in range(n):
        d += f' q{step/2},{-amp if i % 2 == 0 else amp} {step},0'
    return d


def skin(x0=150, x1=1050, top=300):
    # 피부 단면: 표피 / 진피 / 지방층
    band = lambda y0, y1, fill: f'<path d="{wave(y0, 10, 6, x0, x1)} L{x1},{y1} L{x0},{y1} Z" fill="{fill}"/>'
    dots = ''.join(f'<ellipse cx="{x0 + 45 + i * 58}" cy="{top + 165 + (i % 3) * 22}" rx="22" ry="15" fill="{PAPER}" opacity=".7"/>' for i in range(15))
    return (band(top, top + 240, SAND) + band(top + 34, top + 240, '#C9BAAF') + band(top + 130, top + 240, MIST) + dots
            + f'<path d="{wave(top, 10, 6, x0, x1)}" {S}/>')


def helix(x0, x1, cy, amp, turns):
    a, b, rungs = [], [], ''
    n = 120
    for i in range(n + 1):
        t = i / n
        x = x0 + (x1 - x0) * t
        ph = t * turns * 2 * math.pi
        ya, yb = cy + amp * math.sin(ph), cy - amp * math.sin(ph)
        a.append(f'{x:.1f},{ya:.1f}')
        b.append(f'{x:.1f},{yb:.1f}')
        if i % 6 == 3:
            rungs += f'<line x1="{x:.1f}" y1="{ya:.1f}" x2="{x:.1f}" y2="{yb:.1f}" stroke="{STONE}" stroke-width="3" stroke-linecap="round"/>'
    return rungs + f'<polyline points="{" ".join(a)}" {S}/><polyline points="{" ".join(b)}" fill="none" stroke="{PINE}" stroke-width="5" stroke-linecap="round"/>'


def plane(x, y, s=1.0, rot=0):
    return (f'<g transform="translate({x},{y}) rotate({rot}) scale({s})"><path d="M-46,0 L30,0 Q48,0 48,0 L30,-6 L8,-6 L-10,-34 L-22,-34 L-10,-6 L-34,-6 L-42,-18 L-50,-18 Z" fill="{PINE}"/>'
            f'<path d="M8,6 L-10,34 L-22,34 L-10,6 Z" fill="{PINE}"/><path d="M-46,0 L30,0 L48,0 L30,6 L-34,6 Z" fill="{PINE}"/></g>')


M = {}

M['korea-medical-visa-c-3-3-g-1-10-guide'] = f'''
<rect x="400" y="130" width="300" height="390" rx="22" fill="{CLAY}"/>
<rect x="424" y="154" width="252" height="342" rx="12" fill="none" stroke="{SAND}" stroke-width="3"/>
<circle cx="550" cy="290" r="70" fill="none" stroke="{PAPER}" stroke-width="5"/>
<ellipse cx="550" cy="290" rx="30" ry="70" fill="none" stroke="{PAPER}" stroke-width="4"/>
<line x1="480" y1="290" x2="620" y2="290" stroke="{PAPER}" stroke-width="4"/>
<rect x="490" y="410" width="120" height="12" rx="6" fill="{SAND}"/><rect x="510" y="436" width="80" height="10" rx="5" fill="{SAND}"/>
<g transform="rotate(-14 830 330)"><circle cx="830" cy="330" r="92" fill="none" stroke="{STONE}" stroke-width="5" stroke-dasharray="14 9"/>
<circle cx="830" cy="330" r="70" {S2}/><path d="M790,332 l28,28 l52,-58" {S}/></g>
<path d="M150,470 Q330,250 400,210" fill="none" stroke="{STONE}" stroke-width="3" stroke-dasharray="4 12" stroke-linecap="round"/>
{plane(180, 440, 1.2, -38)}'''

M['korea-vat-refund-ended-2026-cosmetic-surgery-cost'] = f'''
<path d="M420,110 h300 v400 l-25,-22 l-25,22 l-25,-22 l-25,22 l-25,-22 l-25,22 l-25,-22 l-25,22 l-25,-22 l-25,22 l-25,-22 l-25,22 Z" fill="#fff" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/>
<rect x="460" y="160" width="150" height="14" rx="7" fill="{CLAY}"/>
{''.join(f'<rect x="460" y="{210 + i * 44}" width="{140 - (i % 2) * 40}" height="10" rx="5" fill="{SAND}"/><rect x="630" y="{210 + i * 44}" width="50" height="10" rx="5" fill="{STONE}"/>' for i in range(5))}
<line x1="460" y1="428" x2="680" y2="428" stroke="{LINE}" stroke-width="3"/>
<rect x="460" y="446" width="90" height="14" rx="7" fill="{PINE}"/><rect x="610" y="446" width="70" height="14" rx="7" fill="{PINE}"/>
<circle cx="850" cy="250" r="96" fill="{CLAY}"/>
<line x1="812" y1="298" x2="888" y2="202" stroke="{PAPER}" stroke-width="10" stroke-linecap="round"/>
<circle cx="816" cy="216" r="19" fill="none" stroke="{PAPER}" stroke-width="9"/><circle cx="884" cy="284" r="19" fill="none" stroke="{PAPER}" stroke-width="9"/>
<line x1="770" y1="170" x2="930" y2="330" stroke="{PINE}" stroke-width="9" stroke-linecap="round" opacity=".85"/>
<circle cx="290" cy="400" r="54" {S2}/><circle cx="290" cy="400" r="34" fill="{SAND}"/>'''

M['korea-stem-cell-law-regenerative-medicine-treatment-2025'] = f'''
<circle cx="470" cy="300" r="120" fill="{SAND}" stroke="{CLAY}" stroke-width="5"/><circle cx="445" cy="285" r="44" fill="{CLAY}"/>
<circle cx="700" cy="230" r="78" fill="{MIST}" stroke="{CLAY}" stroke-width="5"/><circle cx="715" cy="240" r="28" fill="{STONE}"/>
<circle cx="740" cy="410" r="64" fill="{MIST}" stroke="{CLAY}" stroke-width="5"/><circle cx="730" cy="400" r="22" fill="{STONE}"/>
<circle cx="900" cy="320" r="46" fill="#fff" stroke="{STONE}" stroke-width="4"/><circle cx="905" cy="325" r="15" fill="{SAND}"/>
<circle cx="300" cy="180" r="34" fill="#fff" stroke="{STONE}" stroke-width="4"/><circle cx="296" cy="184" r="11" fill="{SAND}"/>
<circle cx="285" cy="450" r="26" fill="#fff" stroke="{STONE}" stroke-width="4"/>
<path d="M592,292 Q630,270 632,250 M600,340 Q650,370 684,384 M802,266 Q840,290 858,304" {S2} stroke-dasharray="3 11"/>
<circle cx="930" cy="170" r="12" fill="{CLAY}"/><circle cx="980" cy="440" r="9" fill="{STONE}"/><circle cx="210" cy="320" r="8" fill="{CLAY}"/>'''

M['how-to-verify-korean-hospital-for-foreign-patients-kahf'] = f'''
<rect x="250" y="230" width="330" height="290" rx="10" fill="#fff" stroke="{CLAY}" stroke-width="5"/>
<rect x="330" y="150" width="170" height="90" rx="8" fill="{CLAY}"/>
<path d="M415,170 v50 M390,195 h50" stroke="{PAPER}" stroke-width="12" stroke-linecap="round"/>
{''.join(f'<rect x="{290 + c * 90}" y="{270 + r * 74}" width="52" height="44" rx="5" fill="{SAND}"/>' for r in range(2) for c in range(3))}
<rect x="385" y="430" width="60" height="90" rx="5" fill="{STONE}"/>
<path d="M800,130 l150,52 v120 q0,130 -150,196 q-150,-66 -150,-196 v-120 Z" fill="{PINE}"/>
<path d="M800,162 l120,42 v98 q0,106 -120,162 q-120,-56 -120,-162 v-98 Z" fill="none" stroke="{SAND}" stroke-width="3"/>
<path d="M738,318 l44,46 l84,-96" fill="none" stroke="{PAPER}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="160" y1="520" x2="1040" y2="520" stroke="{LINE}" stroke-width="4" stroke-linecap="round"/>'''

M['rejuran-polynucleotide-salmon-dna-injections-korea-evidence-safety'] = f'''
{helix(130, 760, 300, 92, 2.25)}
<path d="M930,150 C1010,270 1030,320 1030,366 a100,100 0 0 1 -200,0 C830,320 850,270 930,150 Z" fill="{SAND}" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/>
<path d="M880,372 a52,52 0 0 0 46,50" fill="none" stroke="{PAPER}" stroke-width="8" stroke-linecap="round"/>
<circle cx="800" cy="470" r="14" fill="{CLAY}"/><circle cx="846" cy="512" r="9" fill="{STONE}"/><circle cx="760" cy="520" r="7" fill="{SAND}"/>
<path d="{wave(560, 8, 8, 130, 1070)}" {S2}/>'''

M['exosome-skin-treatment-korea-approved-safe'] = f'''
<path d="M-40,90 Q520,315 -40,540 Z" fill="{SAND}" stroke="{CLAY}" stroke-width="5"/>
<circle cx="110" cy="315" r="70" fill="{CLAY}" opacity=".9"/>
{''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{CLAY}" stroke-width="5"/><circle cx="{x}" cy="{y}" r="{r - 13}" fill="none" stroke="{STONE}" stroke-width="3"/><circle cx="{x + 3}" cy="{y - 2}" r="{max(4, r // 5)}" fill="{STONE}"/>' for x, y, r in [(400, 240, 40), (470, 390, 32), (600, 300, 50), (740, 200, 34), (770, 420, 42), (910, 310, 56), (1050, 190, 30), (1060, 450, 34)])}
<path d="M300,280 Q340,262 356,252 M310,350 Q390,372 436,384 M652,304 Q700,260 712,222 M660,330 Q700,380 730,404 M968,310 Q1000,250 1030,214" {S2} stroke-dasharray="3 11"/>'''

M['ultherapy-vs-thermage-korea-ultrasound-radiofrequency-lifting'] = f'''
{skin(150, 1050, 300)}
<rect x="290" y="150" width="150" height="120" rx="16" fill="{PINE}"/><rect x="315" y="262" width="100" height="26" rx="6" fill="{STONE}"/>
{''.join(f'<path d="M{325 + i * 40},292 L{365},{400 + (i - 1) * 0} " stroke="{PINE}" stroke-width="3" opacity=".0"/>' for i in range(3))}
<path d="M325,292 L365,402 L405,292" fill="{CLAY}" opacity=".28"/><path d="M325,292 L365,402 L405,292" {S2}/>
<circle cx="365" cy="402" r="11" fill="{PINE}"/><circle cx="300" cy="402" r="8" fill="{PINE}" opacity=".55"/><circle cx="430" cy="402" r="8" fill="{PINE}" opacity=".55"/>
<rect x="760" y="150" width="150" height="120" rx="16" fill="{CLAY}"/><rect x="775" y="262" width="120" height="26" rx="6" fill="{STONE}"/>
<ellipse cx="835" cy="372" rx="120" ry="52" fill="{CLAY}" opacity=".3"/><ellipse cx="835" cy="372" rx="78" ry="32" fill="{CLAY}" opacity=".35"/>
<path d="M775,330 q15,-14 30,0 t30,0 t30,0 t30,0 M775,372 q15,-14 30,0 t30,0 t30,0 t30,0 M775,414 q15,-14 30,0 t30,0 t30,0 t30,0" {S2}/>
<line x1="600" y1="130" x2="600" y2="560" stroke="{LINE}" stroke-width="4" stroke-dasharray="10 12" stroke-linecap="round"/>'''

M['rf-microneedling-korea-acne-scars-safety'] = f'''
{skin(150, 1050, 320)}
<rect x="430" y="110" width="340" height="130" rx="20" fill="{PINE}"/><rect x="455" y="232" width="290" height="34" rx="8" fill="{STONE}"/>
{''.join(f'<line x1="{480 + i * 40}" y1="266" x2="{480 + i * 40}" y2="418" stroke="{PINE}" stroke-width="5" stroke-linecap="round"/><ellipse cx="{480 + i * 40}" cy="424" rx="15" ry="19" fill="{CLAY}" opacity=".45"/><circle cx="{480 + i * 40}" cy="424" r="6" fill="{CLAY}"/>' for i in range(7))}
<path d="M240,318 q24,26 48,2 M860,320 q26,30 52,0 M960,318 q16,18 32,0" {S2}/>'''

M['korea-operating-room-cctv-law-ghost-surgery-foreign-patients'] = f'''
<line x1="120" y1="110" x2="1080" y2="110" stroke="{LINE}" stroke-width="6" stroke-linecap="round"/>
<line x1="880" y1="110" x2="880" y2="170" stroke="{PINE}" stroke-width="10"/>
<g transform="rotate(24 880 200)"><rect x="770" y="170" width="190" height="84" rx="16" fill="{PINE}"/><rect x="742" y="186" width="34" height="52" rx="8" fill="{STONE}"/>
<circle cx="812" cy="212" r="24" fill="{PAPER}"/><circle cx="812" cy="212" r="11" fill="{CLAY}"/><circle cx="930" cy="190" r="7" fill="#C0392B"/></g>
<path d="M760,240 L420,470 L700,470 Z" fill="{SAND}" opacity=".55"/>
<line x1="420" y1="110" x2="420" y2="190" stroke="{STONE}" stroke-width="8"/>
<ellipse cx="420" cy="214" rx="110" ry="30" fill="{CLAY}"/><ellipse cx="420" cy="222" rx="80" ry="14" fill="{PAPER}"/>
<rect x="250" y="440" width="560" height="34" rx="17" fill="{CLAY}"/><rect x="290" y="406" width="150" height="38" rx="19" fill="{SAND}"/><rect x="430" y="412" width="340" height="32" rx="14" fill="{MIST}" stroke="{STONE}" stroke-width="3"/>
<rect x="500" y="474" width="60" height="70" fill="{STONE}"/><rect x="430" y="540" width="200" height="16" rx="8" fill="{PINE}"/>'''

M['how-long-to-stay-in-korea-after-cosmetic-surgery-flying-home'] = f'''
<rect x="170" y="170" width="520" height="360" rx="20" fill="#fff" stroke="{CLAY}" stroke-width="5"/>
<path d="M170,250 h520 v-60 a20,20 0 0 0 -20,-20 h-480 a20,20 0 0 0 -20,20 Z" fill="{CLAY}"/>
<line x1="280" y1="140" x2="280" y2="200" stroke="{PINE}" stroke-width="12" stroke-linecap="round"/><line x1="580" y1="140" x2="580" y2="200" stroke="{PINE}" stroke-width="12" stroke-linecap="round"/>
{''.join(f'<rect x="{202 + c * 68}" y="{280 + r * 76}" width="48" height="52" rx="8" fill="{SAND if (r * 7 + c) in range(2, 11) else MIST}"/>' for r in range(3) for c in range(7))}
<circle cx="498" cy="382" r="40" fill="none" stroke="{PINE}" stroke-width="6"/>
<path d="M560,400 Q800,380 1010,190" fill="none" stroke="{STONE}" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>
{plane(1010, 190, 1.6, -40)}
<circle cx="900" cy="450" r="10" fill="{SAND}"/><circle cx="960" cy="400" r="7" fill="{STONE}"/>'''

M['medical-dispute-mediation-korea-foreign-patients-k-medi'] = f'''
<line x1="480" y1="150" x2="480" y2="480" stroke="{PINE}" stroke-width="12" stroke-linecap="round"/>
<line x1="270" y1="210" x2="690" y2="210" stroke="{PINE}" stroke-width="10" stroke-linecap="round"/><circle cx="480" cy="150" r="20" fill="{CLAY}"/>
<path d="M270,210 l-80,170 h160 Z M690,210 l-80,170 h160 Z" fill="none" stroke="{STONE}" stroke-width="4" stroke-linejoin="round"/>
<path d="M180,380 h180 a90,60 0 0 1 -180,0 Z" fill="{CLAY}"/><path d="M600,380 h180 a90,60 0 0 1 -180,0 Z" fill="{SAND}" stroke="{CLAY}" stroke-width="4"/>
<rect x="390" y="480" width="180" height="26" rx="13" fill="{PINE}"/>
<g transform="rotate(8 950 320)"><rect x="850" y="170" width="210" height="290" rx="14" fill="#fff" stroke="{CLAY}" stroke-width="5"/>
<rect x="882" y="210" width="110" height="14" rx="7" fill="{CLAY}"/>
{''.join(f'<rect x="882" y="{252 + i * 34}" width="{146 - (i % 3) * 26}" height="10" rx="5" fill="{SAND}"/>' for i in range(5))}
<path d="M900,424 q20,-26 40,0 t40,0" {S2}/></g>'''


def svg(slug):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'
            f'<rect width="{W}" height="{H}" fill="{PAPER}"/><circle cx="1010" cy="80" r="260" fill="{MIST}"/><circle cx="140" cy="600" r="200" fill="{MIST}"/>'
            f'{M[slug]}<rect x="14" y="14" width="{W - 28}" height="{H - 28}" rx="18" fill="none" stroke="{LINE}" stroke-width="3"/></svg>')


def main():
    slugs = sys.argv[1:] or list(M)
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(SRC, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': W, 'height': H})
        for s in slugs:
            src = svg(s)
            open(os.path.join(SRC, s + '.svg'), 'w').write(src)
            pg.set_content(f'<body style="margin:0">{src}</body>')
            png = pg.screenshot(clip={'x': 0, 'y': 0, 'width': W, 'height': H})
            Image.open(io.BytesIO(png)).convert('RGB').save(os.path.join(OUT, s + '.webp'), 'WEBP', quality=82, method=6)
            print(s, os.path.getsize(os.path.join(OUT, s + '.webp')) // 1024, 'KB')
        b.close()


if __name__ == '__main__':
    main()
