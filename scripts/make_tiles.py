# 대표 병원 20곳 카드 이미지(워드마크 타일) 생성 — 사이트 톤앤매너(ivory/paper/clay/pine) 통일
# 실제 병원 로고/사진이 아닌 자체 제작 타이포그래피 타일. 공식 자료 수급 시 같은 파일명으로 교체.
from PIL import Image, ImageDraw, ImageFont
import json, os
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'static', 'clinics')
W, H = 1200, 900
PAPER, LINE, CLAY, PINE, STONE = '#F7F4F1', '#E6DFD9', '#726055', '#3A312C', '#8C7F77'
CG, FG = '/tmp/fonts/jost.ttf', '/tmp/fonts/fg.ttf'  # CG = headline face (Jost)
KO = '/usr/share/fonts/truetype/nanum/NanumMyeongjo.ttf'
if not os.path.exists(KO):
    KO = '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'  # index 1 = KR

def font(path, size, var=None):
    f = ImageFont.truetype(path, size, index=1 if path.endswith('.ttc') else 0)
    if var:
        f.set_variation_by_name(var)
    return f

cyl = {x['s']: x for x in json.load(open(os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'cyl.json')))}
# slug, 워드마크, 서브라인, 한글명
T = [
 ('sinsang-plastic-surgery', 'SINSANG', 'PLASTIC SURGERY', '신상성형외과'),
 ('wooa-plastic-surgery-4997e709', 'WOOA', 'PLASTIC SURGERY', '우아성형외과의원'),
 ('uvom-plastic-surgery-666aa41e', 'UVOM', 'PLASTIC SURGERY', '유봄성형외과'),
 ('wanna-plastic-surgery-3d168de8', 'WANNA', 'PLASTIC SURGERY', '워나성형외과의원'),
 ('the-pride-plastic-surgery-7bc92c15', 'THE PRIDE', 'PLASTIC SURGERY', '더프라이드성형외과'),
 ('irumi-plastic-surgery-ffe65cfc', 'IRUMI', 'PLASTIC SURGERY', '아이루미 성형외과'),
 ('note-plastic-surgery-9a0a32f1', 'NOTE', 'PLASTIC SURGERY', '노트성형외과'),
 ('mood-on-plastic-surgery-4f6bffeb', 'MOOD ON', 'PLASTIC SURGERY', '무드온성형외과의원'),
 ('restory-plastic-surgery-5a05e604', 'RESTORY', 'PLASTIC SURGERY', '리스토리 성형외과'),
 ('doy-jun-plastic-surgery-7352cf6b', 'DOY JUN', 'PLASTIC SURGERY', '도이준 성형외과의원'),
 ('log-plastic-surgery-40625f87', 'LOG', 'PLASTIC SURGERY', '로그성형외과의원'),
 ('nana-plastic-surgery', 'NANA', 'PLASTIC SURGERY', '나나성형외과'),
 ('onlymi-clinic', 'ONLYMI', 'CLINIC', '올리미성형외과'),
 ('easy-dongan-clinic', 'EASY DONGAN', 'CLINIC', '이지동안의원'),
 ('goodline-plastic-surgery', 'GOODLINE', 'PLASTIC SURGERY', '굿라인성형외과'),
 ('delight-dermatology', 'DELIGHT', 'DERMATOLOGY', '딜라이트피부과'),
 ('dr-petit-hongdae', 'DR. PETIT', 'CLINIC · HONGDAE', '홍대 닥터쁘띠의원'),
 ('renewme-dermatology-hongje', 'RENEWME', 'DERMATOLOGY · HONGJE', '리뉴미피부과의원'),
 ('cheongdam-cell-clinic', 'CHEONGDAM CELL', 'CLINIC', '청담셀의원'),
 ('seoul-bright-world-eye-clinic', 'BRIGHT WORLD', 'EYE CLINIC · SEOUL', '서울밝은세상안과'),
]

def spaced(d, xy, text, f, fill, sp):
    # 자간 적용 후 중앙 정렬
    ws = [d.textlength(ch, font=f) for ch in text]
    tot = sum(ws) + sp * (len(text) - 1)
    x = xy[0] - tot / 2
    for ch, w in zip(text, ws):
        d.text((x, xy[1]), ch, font=f, fill=fill, anchor='ls')
        x += w + sp
    return tot

for slug, mark, sub, ko in T:
    im = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((40, 40, W - 40, H - 40), radius=10, outline=LINE, width=3)
    d.rounded_rectangle((64, 64, W - 64, H - 64), radius=6, outline=LINE, width=1)
    size = 200
    while True:
        f = font(CG, size, 'Light')
        w = sum(d.textlength(c, font=f) for c in mark) + 14 * (len(mark) - 1)
        if w <= W - 300: break
        size -= 6
    cy = H // 2 - 10
    spaced(d, (W // 2, cy), mark, f, PINE, 14)
    d.line((W // 2 - 44, cy - size * 0.78 - 36, W // 2 + 44, cy - size * 0.78 - 36), fill=CLAY, width=5)
    spaced(d, (W // 2, cy + 76), sub, font(FG, 34, 'SemiBold'), CLAY, 9)
    d.text((W // 2, cy + 160), ko, font=font(KO, 44), fill=STONE, anchor='ms')
    spaced(d, (W // 2, H - 110), 'K-LONGEVITY', font(FG, 22, 'Medium'), STONE, 8)
    im = im.resize((800, 600), Image.LANCZOS)
    im.save(os.path.join(OUT, slug + '.webp'), 'WEBP', quality=86, method=6)
print(len(T), 'tiles')
