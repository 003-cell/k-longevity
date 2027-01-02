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

def syringe(x, y, s=1.0, rot=0):
    return (f'<g transform="translate({x},{y}) rotate({rot}) scale({s})"><rect x="-150" y="-26" width="230" height="52" rx="10" fill="#fff" stroke="{CLAY}" stroke-width="5"/>'
            f'<rect x="-150" y="-26" width="120" height="52" rx="10" fill="{SAND}"/><rect x="-36" y="-26" width="12" height="52" fill="{PINE}"/>'
            + ''.join(f'<line x1="{-10 + i * 24}" y1="-26" x2="{-10 + i * 24}" y2="-10" stroke="{STONE}" stroke-width="3"/>' for i in range(4))
            + f'<rect x="-250" y="-7" width="100" height="14" rx="4" fill="{STONE}"/><rect x="-268" y="-34" width="18" height="68" rx="6" fill="{PINE}"/>'
            f'<rect x="80" y="-12" width="26" height="24" rx="4" fill="{CLAY}"/><line x1="106" y1="0" x2="200" y2="0" stroke="{PINE}" stroke-width="4" stroke-linecap="round"/></g>')


M['korean-botulinum-toxin-products-units-resistance-safety'] = f'''
<rect x="300" y="250" width="170" height="250" rx="22" fill="#fff" stroke="{CLAY}" stroke-width="5"/>
<path d="M303,380 h164 v98 a19,19 0 0 1 -19,19 h-126 a19,19 0 0 1 -19,-19 Z" fill="{SAND}"/>
<rect x="328" y="300" width="114" height="62" rx="8" fill="{MIST}" stroke="{STONE}" stroke-width="3"/>
<rect x="344" y="318" width="60" height="9" rx="4" fill="{STONE}"/><rect x="344" y="338" width="82" height="8" rx="4" fill="{SAND}"/>
<rect x="330" y="206" width="110" height="48" rx="8" fill="{STONE}"/><rect x="318" y="176" width="134" height="38" rx="10" fill="{PINE}"/>
{syringe(790, 300, 1.25, -32)}
<circle cx="640" cy="470" r="9" fill="{SAND}"/><circle cx="700" cy="500" r="6" fill="{STONE}"/><circle cx="590" cy="520" r="5" fill="{SAND}"/>'''

M['revision-rhinoplasty-korea-how-long-to-wait-risks'] = f'''
<rect x="150" y="150" width="560" height="380" rx="20" fill="#fff" stroke="{CLAY}" stroke-width="5"/>
<path d="M150,222 h560 v-52 a20,20 0 0 0 -20,-20 h-520 a20,20 0 0 0 -20,20 Z" fill="{CLAY}"/>
<line x1="270" y1="122" x2="270" y2="182" stroke="{PINE}" stroke-width="12" stroke-linecap="round"/><line x1="590" y1="122" x2="590" y2="182" stroke="{PINE}" stroke-width="12" stroke-linecap="round"/>
{''.join(f'<rect x="{186 + c * 126}" y="{252 + r * 88}" width="100" height="66" rx="10" fill="{PINE if (r * 4 + c) == 11 else (SAND if (r * 4 + c) < 11 else MIST)}"/>' for r in range(3) for c in range(4))}
<path d="M860,170 h180 M860,490 h180" stroke="{PINE}" stroke-width="12" stroke-linecap="round"/>
<path d="M878,182 h144 q0,90 -60,148 q60,58 60,148 h-144 q0,-90 60,-148 q-60,-58 -60,-148 Z" fill="#fff" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/>
<path d="M902,210 h96 q-6,56 -48,96 q-42,-40 -48,-96 Z" fill="{SAND}"/><path d="M910,478 h80 q-4,-40 -40,-62 q-36,22 -40,62 Z" fill="{CLAY}"/>
<line x1="950" y1="316" x2="950" y2="410" stroke="{CLAY}" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>'''

M['sponsored-cosmetic-treatment-korea-ftc-disclosure-rules-creators'] = f'''
<rect x="420" y="90" width="300" height="460" rx="40" fill="{PINE}"/><rect x="438" y="124" width="264" height="392" rx="18" fill="#fff"/>
<rect x="540" y="102" width="60" height="10" rx="5" fill="{STONE}"/>
<rect x="458" y="144" width="124" height="38" rx="19" fill="{CLAY}"/><rect x="476" y="158" width="88" height="10" rx="5" fill="{PAPER}"/>
<rect x="458" y="200" width="224" height="170" rx="12" fill="{MIST}"/><circle cx="520" cy="262" r="26" fill="{SAND}"/><path d="M470,370 l70,-74 l54,48 l36,-30 l52,56 Z" fill="{SAND}"/>
<rect x="458" y="392" width="200" height="10" rx="5" fill="{SAND}"/><rect x="458" y="416" width="150" height="10" rx="5" fill="{SAND}"/><rect x="458" y="440" width="176" height="10" rx="5" fill="{SAND}"/>
<path d="M330,163 h70" stroke="{CLAY}" stroke-width="5" stroke-linecap="round"/><path d="M384,147 l18,16 l-18,16" {S}/>
<circle cx="250" cy="163" r="58" {S2}/><path d="M224,165 l18,20 l38,-44" {S}/>
<g transform="rotate(-10 900 380)"><rect x="800" y="320" width="210" height="130" rx="16" fill="#fff" stroke="{CLAY}" stroke-width="5"/><path d="M800,340 l105,62 l105,-62" {S2}/></g>'''

M['laser-toning-melasma-korea-evidence-sessions-risks'] = f'''
<circle cx="250" cy="170" r="62" fill="{CLAY}"/>
{''.join(f'<line x1="{250 + 84 * math.cos(a * math.pi / 6):.0f}" y1="{170 + 84 * math.sin(a * math.pi / 6):.0f}" x2="{250 + 112 * math.cos(a * math.pi / 6):.0f}" y2="{170 + 112 * math.sin(a * math.pi / 6):.0f}" stroke="{CLAY}" stroke-width="7" stroke-linecap="round"/>' for a in range(12))}
{skin(150, 1050, 330)}
<ellipse cx="420" cy="352" rx="70" ry="13" fill="{CLAY}" opacity=".55"/><ellipse cx="640" cy="356" rx="96" ry="14" fill="{CLAY}" opacity=".55"/><ellipse cx="860" cy="350" rx="56" ry="11" fill="{CLAY}" opacity=".55"/>
<rect x="780" y="110" width="150" height="56" rx="14" fill="{PINE}"/><rect x="838" y="166" width="34" height="42" rx="6" fill="{STONE}"/>
<line x1="855" y1="212" x2="855" y2="322" stroke="{PINE}" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
<path d="M300,250 l46,58 M380,214 l34,74" stroke="{STONE}" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>'''

M['bringing-prescription-medication-to-korea-narcotics-permit'] = f'''
<rect x="470" y="230" width="430" height="290" rx="26" fill="{CLAY}"/><rect x="600" y="180" width="170" height="60" rx="18" fill="none" stroke="{PINE}" stroke-width="12"/>
<line x1="560" y1="230" x2="560" y2="520" stroke="{PINE}" stroke-width="8"/><line x1="810" y1="230" x2="810" y2="520" stroke="{PINE}" stroke-width="8"/>
<rect x="640" y="330" width="90" height="60" rx="10" fill="{PAPER}"/><path d="M685,342 v36 M667,360 h36" stroke="{CLAY}" stroke-width="9" stroke-linecap="round"/>
<rect x="250" y="300" width="150" height="220" rx="20" fill="#fff" stroke="{CLAY}" stroke-width="5"/><rect x="238" y="256" width="174" height="52" rx="12" fill="{PINE}"/>
<rect x="270" y="360" width="110" height="84" rx="8" fill="{MIST}" stroke="{STONE}" stroke-width="3"/><rect x="286" y="380" width="60" height="9" rx="4" fill="{STONE}"/><rect x="286" y="402" width="78" height="8" rx="4" fill="{SAND}"/><rect x="286" y="420" width="50" height="8" rx="4" fill="{SAND}"/>
<g transform="rotate(-28 180 500)"><rect x="140" y="482" width="80" height="36" rx="18" fill="{SAND}" stroke="{CLAY}" stroke-width="4"/><line x1="180" y1="482" x2="180" y2="518" stroke="{CLAY}" stroke-width="4"/></g>
<path d="M900,200 Q960,150 1000,130" fill="none" stroke="{STONE}" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>
{plane(1020, 120, 1.4, -30)}'''

M['dermal-filler-korea-blood-vessel-risk-warning-signs'] = f'''
<path d="M560,560 C560,430 610,400 640,330 C670,260 650,180 700,110" fill="none" stroke="{CLAY}" stroke-width="16" stroke-linecap="round"/>
<path d="M640,330 C700,300 760,310 830,250 C870,216 880,170 930,140" fill="none" stroke="{CLAY}" stroke-width="10" stroke-linecap="round"/>
<path d="M606,410 C540,380 500,330 470,250 C456,214 430,190 400,170" fill="none" stroke="{CLAY}" stroke-width="10" stroke-linecap="round"/>
<path d="M830,250 C880,270 930,262 980,290 M470,250 C420,262 380,300 330,300" fill="none" stroke="{STONE}" stroke-width="6" stroke-linecap="round"/>
<path d="M700,110 C690,90 700,70 716,60 M930,140 q30,-6 46,-30 M400,170 q-30,-4 -50,-28" fill="none" stroke="{STONE}" stroke-width="5" stroke-linecap="round"/>
{syringe(330, 450, 1.0, 24)}
<path d="M930,380 l96,166 h-192 Z" fill="#fff" stroke="{PINE}" stroke-width="8" stroke-linejoin="round"/><line x1="930" y1="440" x2="930" y2="494" stroke="{PINE}" stroke-width="10" stroke-linecap="round"/><circle cx="930" cy="518" r="7" fill="{PINE}"/>'''

M['korea-medical-advertising-law-patient-testimonials-article-56'] = f'''
<path d="M250,290 l250,-110 v300 l-250,-110 Z" fill="{CLAY}"/><rect x="190" y="290" width="70" height="80" rx="12" fill="{PINE}"/>
<path d="M290,378 l24,96 h52 l-22,-76 Z" fill="{STONE}"/><rect x="500" y="160" width="26" height="340" rx="13" fill="{PINE}"/>
<path d="M566,270 q40,60 0,120 M604,236 q66,94 0,188" {S2}/>
<path d="M740,170 h280 a26,26 0 0 1 26,26 v170 a26,26 0 0 1 -26,26 h-150 l-56,56 v-56 h-74 a26,26 0 0 1 -26,-26 v-170 a26,26 0 0 1 26,-26 Z" fill="#fff" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/>
{''.join(f'<path d="M{790 + i * 62},228 l8,17 l19,2 l-14,13 l4,19 l-17,-10 l-17,10 l4,-19 l-14,-13 l19,-2 Z" fill="{SAND}"/>' for i in range(4))}
<rect x="776" y="300" width="196" height="10" rx="5" fill="{SAND}"/><rect x="776" y="326" width="140" height="10" rx="5" fill="{SAND}"/>
<line x1="730" y1="440" x2="1050" y2="140" stroke="{PINE}" stroke-width="10" stroke-linecap="round"/>'''


def calendar(x, y, w=300, h=250, mark=7):
    cw, ch = (w - 60) / 4, (h - 110) / 3
    cells = ''.join(f'<rect x="{x + 24 + c * (cw + 4):.0f}" y="{y + 86 + r * (ch + 4):.0f}" width="{cw:.0f}" height="{ch:.0f}" rx="8" fill="{PINE if (r * 4 + c) == mark else (SAND if (r * 4 + c) < mark else MIST)}"/>' for r in range(3) for c in range(4))
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="18" fill="#fff" stroke="{CLAY}" stroke-width="5"/>'
            f'<path d="M{x},{y + 62} h{w} v-44 a18,18 0 0 0 -18,-18 h-{w - 36} a18,18 0 0 0 -18,18 Z" fill="{CLAY}"/>'
            f'<line x1="{x + 70}" y1="{y - 22}" x2="{x + 70}" y2="{y + 26}" stroke="{PINE}" stroke-width="11" stroke-linecap="round"/><line x1="{x + w - 70}" y1="{y - 22}" x2="{x + w - 70}" y2="{y + 26}" stroke="{PINE}" stroke-width="11" stroke-linecap="round"/>' + cells)


def handpiece(x, y, beam=110):
    return (f'<rect x="{x - 75}" y="{y}" width="150" height="56" rx="14" fill="{PINE}"/><rect x="{x - 17}" y="{y + 56}" width="34" height="42" rx="6" fill="{STONE}"/>'
            f'<line x1="{x}" y1="{y + 102}" x2="{x}" y2="{y + 102 + beam}" stroke="{PINE}" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>')


M['juvelook-pdlla-collagen-stimulator-injections-korea-evidence-risks'] = f'''
{skin(150, 1050, 330)}
{syringe(560, 210, 1.1, 38)}
{''.join(f'<circle cx="{330 + i * 82}" cy="{420 + (i % 2) * 22}" r="17" fill="#fff" stroke="{CLAY}" stroke-width="5"/><circle cx="{324 + i * 82}" cy="{415 + (i % 2) * 22}" r="4" fill="{CLAY}"/><circle cx="{337 + i * 82}" cy="{426 + (i % 2) * 22}" r="3" fill="{STONE}"/>' for i in range(8))}
<path d="M300,470 q40,-26 80,0 t80,0 M720,474 q40,-26 80,0 t80,0" {S2}/>'''

M['double-eyelid-surgery-korea-incisional-vs-non-incisional-risks'] = f'''
<path d="M210,330 Q440,150 670,330" {S}/><path d="M250,300 Q440,170 630,300" {S2}/>
<path d="M210,330 Q440,400 670,330" fill="none" stroke="{PINE}" stroke-width="7" stroke-linecap="round"/>
{''.join(f'<line x1="{290 + i * 50}" y1="{372 - abs(3 - i) * 7}" x2="{282 + i * 50 + (i - 3) * 5}" y2="{410 - abs(3 - i) * 7}" stroke="{PINE}" stroke-width="5" stroke-linecap="round"/>' for i in range(7))}
<line x1="770" y1="170" x2="940" y2="340" stroke="{STONE}" stroke-width="7" stroke-linecap="round"/><ellipse cx="785" cy="185" rx="5" ry="12" transform="rotate(-45 785 185)" fill="{PAPER}"/>
<path d="M780,180 C700,120 880,90 900,200 S760,330 860,420" fill="none" stroke="{CLAY}" stroke-width="4" stroke-dasharray="6 10" stroke-linecap="round"/>
<g transform="rotate(35 980 400)"><rect x="960" y="380" width="26" height="150" rx="10" fill="{PINE}"/><path d="M960,380 q13,-90 26,-0 Z" fill="#fff" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/></g>
<line x1="720" y1="120" x2="720" y2="520" stroke="{LINE}" stroke-width="4" stroke-dasharray="10 12" stroke-linecap="round"/>'''

M['uk-asa-cap-rules-sponsored-cosmetic-treatment-content-creators'] = f'''
<rect x="450" y="90" width="300" height="460" rx="40" fill="{PINE}"/><rect x="468" y="124" width="264" height="392" rx="18" fill="#fff"/>
<rect x="570" y="102" width="60" height="10" rx="5" fill="{STONE}"/>
<rect x="488" y="144" width="96" height="40" rx="20" fill="{CLAY}"/><rect x="506" y="159" width="60" height="10" rx="5" fill="{PAPER}"/>
<rect x="488" y="202" width="224" height="160" rx="12" fill="{MIST}"/><circle cx="548" cy="258" r="24" fill="{SAND}"/><path d="M500,362 l66,-70 l52,46 l36,-30 l50,54 Z" fill="{SAND}"/>
<rect x="488" y="386" width="200" height="10" rx="5" fill="{SAND}"/><rect x="488" y="410" width="150" height="10" rx="5" fill="{SAND}"/><rect x="488" y="434" width="176" height="10" rx="5" fill="{SAND}"/>
<path d="M250,180 l90,34 v96 q0,90 -90,130 q-90,-40 -90,-130 v-96 Z" fill="#fff" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/><path d="M212,306 l28,30 l52,-62" {S}/>
{calendar(840, 220, 230, 210, 4)}
<path d="M360,164 h70" stroke="{CLAY}" stroke-width="5" stroke-linecap="round"/><path d="M414,148 l18,16 l-18,16" {S}/>'''

M['isotretinoin-accutane-laser-skin-procedures-korea-waiting-time'] = f'''
{skin(520, 1080, 380)}
{handpiece(820, 150, 120)}
<rect x="130" y="150" width="300" height="190" rx="18" fill="#fff" stroke="{CLAY}" stroke-width="5"/>
{''.join(f'<g transform="rotate(-25 {186 + c * 64} {206 + r * 78})"><rect x="{162 + c * 64}" y="{194 + r * 78}" width="48" height="24" rx="12" fill="{SAND if (r + c) % 2 else CLAY}"/><rect x="{186 + c * 64}" y="{194 + r * 78}" width="24" height="24" rx="0" fill="{PINE}" opacity=".25"/></g>' for r in range(2) for c in range(4))}
{calendar(150, 390, 250, 190, 5)}'''

M['health-check-up-korea-visitors-whole-body-ct-thyroid-ultrasound'] = f'''
<rect x="170" y="130" width="330" height="410" rx="20" fill="#fff" stroke="{CLAY}" stroke-width="5"/><rect x="270" y="104" width="130" height="56" rx="14" fill="{PINE}"/>
{''.join(f'<rect x="210" y="{208 + i * 76}" width="44" height="44" rx="10" fill="none" stroke="{STONE}" stroke-width="4"/><rect x="278" y="{216 + i * 76}" width="{180 - (i % 2) * 40}" height="11" rx="5" fill="{SAND}"/><rect x="278" y="{238 + i * 76}" width="{120 + (i % 2) * 30}" height="9" rx="4" fill="{MIST}"/>' for i in range(4))}
<path d="M219,228 l10,12 l18,-22 M219,304 l10,12 l18,-22 M219,456 l10,12 l18,-22" {S}/>
<circle cx="800" cy="320" r="150" fill="{CLAY}"/><circle cx="800" cy="320" r="92" fill="{PAPER}"/><circle cx="800" cy="320" r="92" {S2}/>
<rect x="620" y="330" width="360" height="26" rx="13" fill="{PINE}"/><rect x="700" y="470" width="200" height="50" rx="10" fill="{STONE}"/>
<circle cx="1010" cy="470" r="46" fill="#fff" stroke="{PINE}" stroke-width="8"/><line x1="1044" y1="504" x2="1086" y2="546" stroke="{PINE}" stroke-width="12" stroke-linecap="round"/>'''

M['laser-treatment-darker-skin-tones-korea-pigmentation-risk'] = f'''
{''.join(f'<rect x="{170 + i * 96}" y="120" width="80" height="80" rx="16" fill="{c}"/>' for i, c in enumerate(['#EBD9CC', '#D9BFA9', '#BF9A7D', '#9C7557', '#74523B', '#4A3326']))}
<path d="M150,330 q75,-10 150,0 t150,0 t150,0 t150,0 t150,0 t150,0 L1050,570 L150,570 Z" fill="#8A654A"/>
<path d="M150,364 q75,-10 150,0 t150,0 t150,0 t150,0 t150,0 t150,0 L1050,570 L150,570 Z" fill="#B89A85"/>
<path d="M150,460 q75,-10 150,0 t150,0 t150,0 t150,0 t150,0 t150,0 L1050,570 L150,570 Z" fill="{MIST}"/>
<path d="M150,330 q75,-10 150,0 t150,0 t150,0 t150,0 t150,0 t150,0" {S}/>
{handpiece(900, 110, 110)}
<circle cx="900" cy="346" r="26" fill="{PAPER}" opacity=".55"/>
<circle cx="1000" cy="250" r="30" fill="{CLAY}"/>
{''.join(f'<line x1="{1000 + 42 * math.cos(a * math.pi / 4):.0f}" y1="{250 + 42 * math.sin(a * math.pi / 4):.0f}" x2="{1000 + 58 * math.cos(a * math.pi / 4):.0f}" y2="{250 + 58 * math.sin(a * math.pi / 4):.0f}" stroke="{CLAY}" stroke-width="6" stroke-linecap="round"/>' for a in range(8))}'''

M['makeup-filming-after-skin-treatment-seoul-trip-timing'] = f'''
<circle cx="300" cy="400" r="120" fill="#fff" stroke="{CLAY}" stroke-width="5"/><circle cx="300" cy="400" r="84" fill="{SAND}"/><circle cx="270" cy="376" r="30" fill="{PAPER}" opacity=".6"/>
<g transform="rotate(28 330 210)"><rect x="318" y="110" width="24" height="170" rx="10" fill="{PINE}"/><rect x="312" y="96" width="36" height="30" rx="6" fill="{STONE}"/><path d="M308,98 q22,-110 44,0 Z" fill="{CLAY}"/></g>
{calendar(500, 200, 260, 230, 6)}
<rect x="860" y="170" width="190" height="130" rx="18" fill="{PINE}"/><circle cx="955" cy="235" r="42" fill="{PAPER}"/><circle cx="955" cy="235" r="26" fill="{CLAY}"/><rect x="890" y="150" width="56" height="26" rx="8" fill="{STONE}"/>
<path d="M955,300 v60 M955,360 l-80,190 M955,360 l80,190 M955,360 v190" fill="none" stroke="{STONE}" stroke-width="8" stroke-linecap="round"/>'''

M['fat-dissolving-injections-korea-deoxycholic-acid-safety-risks'] = f'''
{syringe(430, 230, 1.15, 24)}
<rect x="170" y="330" width="120" height="180" rx="16" fill="#fff" stroke="{CLAY}" stroke-width="5"/><rect x="170" y="420" width="120" height="90" rx="16" fill="{SAND}"/><rect x="190" y="290" width="80" height="44" rx="8" fill="{PINE}"/><rect x="196" y="372" width="68" height="30" rx="6" fill="{MIST}"/>
<path d="M520,470 Q700,560 860,430 Q900,395 905,330" {S}/>
<path d="M545,505 Q705,600 880,462" {S2} stroke-dasharray="4 12"/>
{''.join(f'<circle cx="{640 + i * 62}" cy="{470 - abs(i - 1) * 14 + (8 if i == 1 else 0)}" r="9" fill="{CLAY}"/>' for i in range(3))}
{calendar(860, 120, 230, 200, 5)}'''

M['korea-registered-medical-tourism-agency-law-how-to-check-creators'] = f'''
<rect x="180" y="120" width="420" height="400" rx="14" fill="#fff" stroke="{CLAY}" stroke-width="5"/>
<rect x="204" y="144" width="372" height="352" rx="8" fill="none" stroke="{SAND}" stroke-width="3"/>
<rect x="290" y="184" width="200" height="16" rx="8" fill="{CLAY}"/>
{''.join(f'<rect x="{250 + (i % 2) * 20}" y="{236 + i * 34}" width="{280 - (i % 2) * 40}" height="10" rx="5" fill="{SAND}"/>' for i in range(4))}
<circle cx="480" cy="420" r="46" fill="{CLAY}"/><circle cx="480" cy="420" r="32" fill="none" stroke="{PAPER}" stroke-width="3" stroke-dasharray="5 6"/><path d="M462,420 l13,14 l24,-28" fill="none" stroke="{PAPER}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M455,458 l-14,58 l26,-16 l14,26 l8,-62 Z" fill="{PINE}"/>
<rect x="250" y="400" width="130" height="10" rx="5" fill="{STONE}"/><rect x="250" y="426" width="90" height="10" rx="5" fill="{MIST}"/>
<circle cx="720" cy="250" r="84" fill="{PAPER}" stroke="{PINE}" stroke-width="12"/><circle cx="720" cy="250" r="58" fill="none" stroke="{SAND}" stroke-width="4"/><line x1="782" y1="312" x2="850" y2="380" stroke="{PINE}" stroke-width="20" stroke-linecap="round"/>
<path d="M960,300 l100,36 v80 q0,88 -100,132 q-100,-44 -100,-132 v-80 Z" fill="{CLAY}"/><path d="M918,420 l30,32 l58,-66" fill="none" stroke="{PAPER}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>'''

M['thread-lift-korea-how-long-it-lasts-complications-who-it-suits'] = f'''
<path d="M150,470 C330,470 380,200 560,200 S760,400 900,330" {S}/>
{''.join(f'<path d="M{x},{y} l{dx},{dy}" stroke="{CLAY}" stroke-width="5" stroke-linecap="round"/>' for x, y, dx, dy in [(215,462,-4,-26),(268,436,-14,-22),(312,392,-20,-14),(350,340,-24,-6),(392,284,-24,2),(440,236,-20,12),(500,208,-12,20),(600,206,10,22),(660,244,18,16),(712,296,22,8),(770,336,18,-10),(830,344,10,-20)])}
<path d="M900,330 L1040,236" stroke="{PINE}" stroke-width="7" stroke-linecap="round"/><ellipse cx="1010" cy="256" rx="16" ry="6" transform="rotate(-34 1010 256)" fill="{PAPER}" stroke="{PINE}" stroke-width="4"/>
<path d="{wave(540, 9, 7, 150, 780)}" {S2}/>
<rect x="838" y="392" width="164" height="16" rx="8" fill="{PINE}"/><rect x="838" y="552" width="164" height="16" rx="8" fill="{PINE}"/>
<path d="M856,408 h128 q0,52 -64,72 q-64,-20 -64,-72 Z" fill="#fff" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/>
<path d="M856,552 h128 q0,-52 -64,-72 q-64,20 -64,72 Z" fill="#fff" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/>
<path d="M880,424 h80 q-6,30 -40,44 q-34,-14 -40,-44 Z" fill="{SAND}"/><path d="M872,550 q48,-46 96,0 Z" fill="{CLAY}"/><line x1="920" y1="470" x2="920" y2="520" stroke="{CLAY}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/>'''

M['facelift-korea-deep-plane-smas-risks-recovery-timeline'] = f'''
{calendar(160, 170, 300, 250, 6)}
<g transform="rotate(-32 620 250)"><rect x="500" y="236" width="170" height="28" rx="12" fill="{PINE}"/><rect x="664" y="240" width="40" height="20" rx="4" fill="{STONE}"/><path d="M704,240 h64 q34,4 44,20 h-108 Z" fill="#fff" stroke="{CLAY}" stroke-width="4" stroke-linejoin="round"/></g>
<circle cx="610" cy="440" r="78" fill="#fff" stroke="{CLAY}" stroke-width="5"/><circle cx="610" cy="440" r="52" fill="none" stroke="{SAND}" stroke-width="8"/><circle cx="610" cy="440" r="24" fill="{SAND}"/>
<path d="M686,440 q40,10 52,70 q6,30 50,34" fill="none" stroke="{CLAY}" stroke-width="30" stroke-linecap="round"/><path d="M686,440 q40,10 52,70 q6,30 50,34" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/>
<rect x="850" y="260" width="220" height="250" rx="22" fill="{CLAY}"/><rect x="920" y="214" width="80" height="54" rx="14" fill="none" stroke="{PINE}" stroke-width="10"/>
<rect x="850" y="340" width="220" height="16" fill="{PINE}"/><rect x="940" y="328" width="40" height="40" rx="8" fill="{SAND}"/>
<circle cx="890" cy="522" r="16" fill="{PINE}"/><circle cx="1030" cy="522" r="16" fill="{PINE}"/>'''

M['mole-removal-korea-laser-vs-excision-skin-cancer-check'] = f'''
{skin(120, 720, 340)}
<ellipse cx="400" cy="334" rx="46" ry="22" fill="{PINE}"/><ellipse cx="400" cy="362" rx="34" ry="20" fill="{PINE}" opacity=".55"/>
<circle cx="400" cy="300" r="120" fill="{PAPER}" fill-opacity=".35" stroke="{PINE}" stroke-width="12"/><line x1="488" y1="386" x2="580" y2="476" stroke="{PINE}" stroke-width="22" stroke-linecap="round"/>
<rect x="830" y="500" width="250" height="26" rx="10" fill="{PINE}"/><rect x="872" y="440" width="170" height="14" rx="6" fill="{STONE}"/><rect x="930" y="428" width="56" height="12" rx="4" fill="{SAND}"/>
<path d="M1040,500 V300 q0,-90 -90,-110" fill="none" stroke="{CLAY}" stroke-width="22" stroke-linecap="round"/>
<g transform="rotate(24 930 250)"><rect x="896" y="130" width="68" height="190" rx="14" fill="{CLAY}"/><rect x="884" y="104" width="92" height="34" rx="10" fill="{PINE}"/><rect x="908" y="320" width="44" height="52" rx="8" fill="{STONE}"/><rect x="916" y="372" width="28" height="26" rx="5" fill="{PINE}"/></g>'''

M['glutathione-whitening-iv-drip-korea-evidence-safety'] = f'''
<line x1="330" y1="90" x2="330" y2="540" stroke="{STONE}" stroke-width="10" stroke-linecap="round"/><path d="M250,540 h160 M330,110 h-70 q-20,0 -20,20" fill="none" stroke="{STONE}" stroke-width="10" stroke-linecap="round"/>
<rect x="170" y="150" width="140" height="210" rx="26" fill="#fff" stroke="{CLAY}" stroke-width="5"/><path d="M175,250 q65,-18 130,0 v84 a26,26 0 0 1 -26,26 h-78 a26,26 0 0 1 -26,-26 Z" fill="{SAND}"/>
<rect x="222" y="134" width="36" height="22" rx="6" fill="{PINE}"/>{''.join(f'<line x1="196" y1="{196 + i * 34}" x2="216" y2="{196 + i * 34}" stroke="{STONE}" stroke-width="4" stroke-linecap="round"/>' for i in range(4))}
<rect x="226" y="360" width="28" height="22" rx="4" fill="{STONE}"/><rect x="222" y="382" width="36" height="58" rx="10" fill="#fff" stroke="{CLAY}" stroke-width="4"/><circle cx="240" cy="420" r="7" fill="{CLAY}"/>
<path d="M240,440 v50 q0,50 60,50 h120" fill="none" stroke="{CLAY}" stroke-width="5" stroke-linecap="round"/>
<line x1="640" y1="270" x2="800" y2="200" stroke="{STONE}" stroke-width="8"/><line x1="800" y1="200" x2="960" y2="290" stroke="{STONE}" stroke-width="8"/>
<line x1="640" y1="270" x2="600" y2="390" stroke="{STONE}" stroke-width="6"/><line x1="960" y1="290" x2="1010" y2="400" stroke="{STONE}" stroke-width="6"/><line x1="800" y1="200" x2="800" y2="110" stroke="{STONE}" stroke-width="6"/>
<circle cx="640" cy="270" r="58" fill="{CLAY}"/><circle cx="800" cy="200" r="66" fill="{PINE}"/><circle cx="960" cy="290" r="58" fill="{SAND}" stroke="{CLAY}" stroke-width="5"/>
<circle cx="600" cy="390" r="24" fill="{SAND}"/><circle cx="1010" cy="400" r="24" fill="{STONE}"/><circle cx="800" cy="110" r="22" fill="{SAND}"/>
<path d="M800,400 C850,470 862,500 862,526 a62,62 0 0 1 -124,0 C738,500 750,470 800,400 Z" fill="#fff" stroke="{CLAY}" stroke-width="5" stroke-linejoin="round"/><path d="M770,530 a32,32 0 0 0 28,30" fill="none" stroke="{SAND}" stroke-width="7" stroke-linecap="round"/>'''

M['winter-seoul-trip-skin-treatment-aftercare-cold-dry-air-sun'] = f'''
<circle cx="930" cy="190" r="70" fill="{SAND}"/><circle cx="930" cy="190" r="46" fill="{CLAY}"/>
{''.join(f'<line x1="{930 + 84 * math.cos(a * math.pi / 6):.0f}" y1="{190 + 84 * math.sin(a * math.pi / 6):.0f}" x2="{930 + 104 * math.cos(a * math.pi / 6):.0f}" y2="{190 + 104 * math.sin(a * math.pi / 6):.0f}" stroke="{CLAY}" stroke-width="6" stroke-linecap="round"/>' for a in range(12))}
<g transform="translate(270,220)">{''.join(f'<g transform="rotate({a * 60})"><line x1="0" y1="0" x2="0" y2="-120" stroke="{PINE}" stroke-width="8" stroke-linecap="round"/><path d="M-26,-92 L0,-66 L26,-92 M-20,-46 L0,-26 L20,-46" fill="none" stroke="{PINE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>' for a in range(6))}<circle r="12" fill="{PINE}"/></g>
<circle cx="520" cy="130" r="9" fill="{STONE}"/><circle cx="610" cy="210" r="6" fill="{SAND}"/><circle cx="470" cy="300" r="7" fill="{SAND}"/><circle cx="700" cy="120" r="7" fill="{STONE}"/>
<rect x="470" y="400" width="220" height="140" rx="22" fill="#fff" stroke="{CLAY}" stroke-width="5"/><rect x="452" y="352" width="256" height="62" rx="16" fill="{CLAY}"/><rect x="510" y="448" width="140" height="48" rx="10" fill="{MIST}"/><path d="M548,472 q32,-22 64,0" {S2}/>
<rect x="830" y="400" width="200" height="140" rx="34" fill="{PINE}"/><rect x="880" y="366" width="100" height="40" rx="12" fill="{STONE}"/><circle cx="930" cy="474" r="22" fill="{PAPER}"/>
<path d="M906,356 q-16,-30 6,-52 M936,352 q-14,-34 10,-62 M964,356 q-10,-26 10,-48" {S2}/>
<path d="M150,470 q70,-44 150,-6 q50,24 80,70" fill="none" stroke="{CLAY}" stroke-width="44" stroke-linecap="round"/><path d="M150,470 q70,-44 150,-6 q50,24 80,70" fill="none" stroke="{SAND}" stroke-width="10" stroke-dasharray="4 26" stroke-linecap="round"/>
<path d="M376,520 v50 M352,522 v44 M400,528 v40" stroke="{CLAY}" stroke-width="7" stroke-linecap="round"/>'''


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
