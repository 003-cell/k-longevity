# 아티클 원고(JSON) -> src/content/<name>.ts 생성기.
# 원고: scripts/articles/<name>/en.json (영어) + <lang>.json (번역, ArticleTr 모양).
# 본문(body)은 HTML 조각의 배열이며 "{{FIG}}" 자리에 도해(인라인 SVG)가 들어갑니다.
# 도해는 글자만 원고에 두고 여기서 그리므로, 번역본에도 같은 도해가 글자만 바뀌어 들어갑니다.
#   python3 scripts/build_articles.py            (전체)
#   python3 scripts/build_articles.py <name> ... (일부)
import json, os, sys, unicodedata

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'scripts', 'articles')
OUT = os.path.join(ROOT, 'src', 'content')
LANGS = ['zh', 'ja', 'ko', 'vi', 'th', 'mn', 'ar']
MODEL_LANGS = {'vi', 'zh', 'ko'}  # /<lang>/model 이 있는 언어
INK, STONE, CLAY, PINE, LINE = '#2A2420', '#8C7F77', '#726055', '#3A312C', '#E6DFD9'
W = 340  # 휴대폰 폭에서 가로 스크롤 없이 거의 1:1 로 보이도록 좁게 그립니다


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')


def cw(ch, size):
    # 글자 폭 추정(넉넉하게)
    if unicodedata.combining(ch) or unicodedata.category(ch) in ('Mn', 'Me', 'Cf'):
        return 0
    o = ord(ch)
    if o >= 0x2E80 and not (0xFF61 <= o <= 0xFF9F):
        return size * 1.02  # 한중일
    if 0x0E00 <= o <= 0x0E7F:
        return size * 0.62  # 태국어
    if 0x0600 <= o <= 0x06FF:
        return size * 0.56  # 아랍어
    if 0x0400 <= o <= 0x04FF:
        return size * 0.62  # 키릴
    if ch == ' ':
        return size * 0.3
    if ch in 'ilI.,:;\'|!()[]':
        return size * 0.32
    if ch.isupper() or ch in 'mwMW%@':
        return size * 0.72
    return size * 0.56


def width(s, size):
    return sum(cw(c, size) for c in s)


TH_NOBREAK_BEFORE = set('ะาำๅๆฯ์่้๊๋็ัิีึืฺุู')
TH_NOBREAK_AFTER = set('เแโใไ')


def wrap(s, size, maxw, lang):
    if width(s, size) <= maxw:
        return [s]
    lines = []
    if lang in ('zh', 'ja', 'th'):
        cur = ''
        for i, ch in enumerate(s):
            if width(cur + ch, size) > maxw and cur:
                # 뒤로 물러나며 끊을 수 있는 자리 찾기
                cut = len(cur)
                sp = cur.rfind(' ')
                if sp > len(cur) * 0.55:
                    cut = sp
                else:
                    while cut > 1 and (
                        cur[cut - 1] in TH_NOBREAK_AFTER
                        or (cut < len(cur) and (cur[cut] in TH_NOBREAK_BEFORE or unicodedata.category(cur[cut]) == 'Mn' or cur[cut] in '、。，．：；！？）」』・ー'))
                        or cur[cut - 1] in '（「『'
                        or (cur[cut - 1].isascii() and cur[cut - 1].isalnum() and cut < len(cur) and cur[cut].isascii() and cur[cut].isalnum())
                    ):
                        cut -= 1
                # 태국어: 끊은 자리 다음 글자가 결합 모음이면 한 글자 더 물러남
                lines.append(cur[:cut].rstrip())
                cur = cur[cut:].lstrip() + ch
            else:
                cur += ch
        if cur.strip():
            lines.append(cur.strip())
        return lines
    cur = ''
    for word in s.split(' '):
        t = (cur + ' ' + word).strip()
        if width(t, size) > maxw and cur:
            lines.append(cur)
            cur = word
        else:
            cur = t
    if cur:
        lines.append(cur)
    return lines


def figure(fig, tr, lang):
    """fig: 영어 원고의 도해 정의(style, rows[mark/head]), tr: 해당 언어 글자(aria, caption, rows[t,s])."""
    rtl = lang == 'ar'
    style = fig['style']
    rows = fig['rows']
    trs = tr['rows']
    assert len(rows) == len(trs), 'figure rows mismatch'
    pad, gut = 14, 44
    tx = (W - pad - gut) if rtl else (pad + gut)  # 글자 시작 x
    mx = (W - pad - 15) if rtl else (pad + 15)  # 표식 중심 x
    maxw = W - 2 * pad - gut - 4
    anchor = ' direction="rtl" text-anchor="start"' if rtl else ''  # rtl 에서는 start 가 오른쪽 끝
    out, y, n, marks = [], 18, 0, []
    for r, t in zip(rows, trs):
        if r.get('head'):
            y += 6 if y > 18 else 0
            hx = (W - pad) if rtl else pad
            for ln in wrap(t['t'], 15, W - 2 * pad, lang):
                out.append(f'<text x="{hx}" y="{y + 14}" fill="{CLAY}" font-weight="600"{anchor}>{esc(ln)}</text>')
                y += 21
            out.append(f'<line x1="{pad}" y1="{y + 2}" x2="{W - pad}" y2="{y + 2}" stroke="{LINE}" stroke-width="1"/>')
            y += 14
            continue
        n += 1
        top = y
        for ln in wrap(t['t'], 15, maxw, lang):
            out.append(f'<text x="{tx}" y="{y + 15}" fill="{INK}" font-weight="600"{anchor}>{esc(ln)}</text>')
            y += 21
        if t.get('s'):
            for ln in wrap(t['s'], 13, maxw, lang):
                out.append(f'<text x="{tx}" y="{y + 13}" fill="{STONE}" font-size="13"{anchor}>{esc(ln)}</text>')
                y += 18
        cy = top + 11
        mark = r.get('mark') or {'steps': 'num', 'timeline': 'dot', 'check': 'ok'}[style]
        marks.append((cy, mark))
        if mark == 'num':
            out.append(f'<circle cx="{mx}" cy="{cy}" r="13" fill="{CLAY}"/><text x="{mx}" y="{cy + 5}" fill="#fff" font-size="14" font-weight="600" text-anchor="middle">{n}</text>')
        elif mark == 'dot':
            out.append(f'<circle cx="{mx}" cy="{cy}" r="7" fill="{PINE if r.get("strong") else CLAY}"/>')
        elif mark == 'ok':
            out.append(f'<circle cx="{mx}" cy="{cy}" r="12" fill="none" stroke="{CLAY}" stroke-width="2"/><path d="M{mx - 6},{cy} l4,5 l8,-9" fill="none" stroke="{CLAY}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>')
        elif mark == 'no':
            out.append(f'<circle cx="{mx}" cy="{cy}" r="12" fill="none" stroke="{PINE}" stroke-width="2"/><path d="M{mx - 5},{cy - 5} l10,10 M{mx + 5},{cy - 5} l-10,10" fill="none" stroke="{PINE}" stroke-width="2.4" stroke-linecap="round"/>')
        elif mark == 'warn':
            out.append(f'<path d="M{mx},{cy - 12} l13,23 h-26 Z" fill="none" stroke="{PINE}" stroke-width="2" stroke-linejoin="round"/><path d="M{mx},{cy - 3} v7" stroke="{PINE}" stroke-width="2.4" stroke-linecap="round"/><circle cx="{mx}" cy="{cy + 8}" r="1.5" fill="{PINE}"/>')
        y += 16
    if style in ('timeline', 'steps') and len(marks) > 1:
        r0 = 9 if style == 'timeline' else 15
        segs = ''.join(f'<line x1="{mx}" y1="{a[0] + r0}" x2="{mx}" y2="{b[0] - r0}" stroke="{LINE}" stroke-width="2"/>' for a, b in zip(marks, marks[1:]))
        out.insert(0, segs)
    h = y + 2
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" style="min-width:0;max-width:420px" role="img" aria-label="{esc(tr["aria"])}" font-family="inherit" font-size="15">' + ''.join(out) + '</svg>')
    return f'<figure class="fig">{svg}<figcaption>{tr["caption"]}</figcaption></figure>'


def body_html(parts, fig, figtr, lang):
    html = '\n'.join(parts)
    assert html.count('{{FIG}}') == 1, 'body needs exactly one {{FIG}}'
    html = html.replace('{{FIG}}', figure(fig, figtr, lang))
    if lang in MODEL_LANGS:
        html = html.replace("href='/model'", f"href='/{lang}/model'")
    return '\n' + html + '\n'


def words(parts):
    import re
    return len(re.sub(r'<[^>]+>|\{\{FIG\}\}', ' ', ' '.join(parts)).split())


def J(v):
    return json.dumps(v, ensure_ascii=False)


def build(name):
    d = os.path.join(SRC, name)
    en = json.load(open(os.path.join(d, 'en.json'), encoding='utf-8'))
    wc = words(en['body'])
    o = ["import type { Article } from '../types'", '', '// 이 파일은 scripts/build_articles.py 가 scripts/articles/' + name + '/*.json 에서 만듭니다. 원고(JSON)를 고친 뒤 다시 생성하세요.',
         f'export const {name}: Article = {{']
    o += [f'  slug: {J(en["slug"])},', f'  title: {J(en["title"])},', f'  description: {J(en["description"])},', f'  date: {J(en["date"])},', f'  updated: {J(en.get("updated", en["date"]))},',
          f'  category: {J(en["category"])},', f'  readMins: {max(1, round(wc / 200))},',
          f'  cover: {{ src: {J("/static/articles/" + en["slug"] + ".webp")}, alt: {J(en["coverAlt"])} }},',
          f'  keywords: {J(en["keywords"])},', f'  takeaways: {J(en["takeaways"])},',
          f'  body: {J(body_html(en["body"], en["fig"], en["fig"], "en"))},', f'  faq: {J(en["faq"])},', f'  sources: {J(en["sources"])},']
    trs = []
    for lang in LANGS:
        p = os.path.join(d, lang + '.json')
        if not os.path.exists(p):
            continue
        t = json.load(open(p, encoding='utf-8'))
        assert len(t['body']) == len(en['body']), f'{name}/{lang}: body blocks {len(t["body"])} != {len(en["body"])}'
        assert len(t['takeaways']) == len(en['takeaways']) and len(t['faq']) == len(en['faq']), f'{name}/{lang}: takeaways/faq count'
        trs.append(f'    {lang}: {{ title: {J(t["title"])}, description: {J(t["description"])}, category: {J(t["category"])}, coverAlt: {J(t["coverAlt"])}, takeaways: {J(t["takeaways"])}, '
                   f'body: {J(body_html(t["body"], en["fig"], t["fig"], lang))}, faq: {J(t["faq"])} }},')
    if trs:
        o += ['  tr: {'] + trs + ['  },']
    o += ['}', '']
    open(os.path.join(OUT, name + '.ts'), 'w', encoding='utf-8').write('\n'.join(o))
    print(name, en['date'], wc, 'words', 'tr:', ','.join(l for l in LANGS if os.path.exists(os.path.join(d, l + '.json'))) or '-')


if __name__ == '__main__':
    for n in (sys.argv[1:] or sorted(os.listdir(SRC))):
        build(n)
