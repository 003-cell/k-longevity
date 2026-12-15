import os, json, yaml, urllib.request, sys, time
from concurrent.futures import ThreadPoolExecutor
c = yaml.safe_load(open(os.path.expanduser('~/.genspark_llm.yaml')))['openai']
MODEL = 'gpt-5.4'
LANGS = {'ko':'Korean','ja':'Japanese','zh':'Simplified Chinese','mn':'Mongolian (Cyrillic)','vi':'Vietnamese','ar':'Arabic (Modern Standard)','th':'Thai'}
RULES = """You are a professional medical-tourism localiser. Translate the JSON VALUES from English into {lang}. Rules:
- Return ONLY valid JSON with exactly the same keys/structure; translate string values only.
- Keep placeholders like {{n}}, {{date}}, {{name}}, {{nameKo}}, {{docs}}, {{list}}, {{area}}, {{address}}, {{hours}}, {{ctx}} unchanged.
- Keep brand/product names unchanged or in their common local form: K-LONGEVITY, WhatsApp, WeChat, KakaoTalk, LINE, Botox, Ulthera, Thermage, Rejuran, ICL, LASIK, SMILE, HIFU, JCI, BG CELL, ARMT.
- Keep arrays the same length and order. Keep numbers, phone numbers, URLs and times as-is (translate weekday words).
- Do not add promotional superlatives or claims; keep a neutral, factual medical tone. Keep disclaimers equally cautious.
- Do not translate empty strings."""
def call(lang, payload, retries=3):
    body = {"model":MODEL,"messages":[{"role":"system","content":RULES.format(lang=LANGS[lang])},{"role":"user","content":json.dumps(payload,ensure_ascii=False)}],"response_format":{"type":"json_object"}}
    for a in range(retries):
        try:
            req = urllib.request.Request(c['base_url']+'/chat/completions', data=json.dumps(body).encode(), headers={'Authorization':'Bearer '+c['api_key'],'Content-Type':'application/json'})
            r = json.load(urllib.request.urlopen(req, timeout=240))
            out = json.loads(r['choices'][0]['message']['content'])
            return out
        except Exception as e:
            print('retry', lang, a, str(e)[:100], file=sys.stderr); time.sleep(3)
    raise RuntimeError('fail '+lang)
def same_shape(a, b):
    if isinstance(a, dict): return isinstance(b, dict) and set(a)==set(b) and all(same_shape(a[k], b[k]) for k in a)
    if isinstance(a, list): return isinstance(b, list) and len(a)==len(b) and all(same_shape(x,y) for x,y in zip(a,b))
    return isinstance(b, str) if isinstance(a, str) else True
ui = json.load(open('scripts/ui_en.json')); cl = json.load(open('scripts/clinics_en.json'))
jobs = []
for l in LANGS:
    jobs.append((l,'ui',None,ui))
    for slug,v in cl.items(): jobs.append((l,'clinic',slug,v))
def run(j):
    l,kind,slug,payload = j
    for _ in range(3):
        out = call(l, payload)
        if same_shape(payload, out): return (j, out)
        print('shape mismatch', l, slug, file=sys.stderr)
    raise RuntimeError('shape '+l+str(slug))
res = {l:{'ui':None,'clinics':{}} for l in LANGS}
with ThreadPoolExecutor(10) as ex:
    for j,out in ex.map(run, jobs):
        l,kind,slug,_ = j
        if kind=='ui': res[l]['ui']=out
        else: res[l]['clinics'][slug]=out
for l in LANGS:
    json.dump(res[l], open(f'src/i18n/{l}.json','w'), ensure_ascii=False, indent=0)
    print('wrote', l)
