import os, json, yaml, urllib.request, sys, time
from concurrent.futures import ThreadPoolExecutor
c = yaml.safe_load(open(os.path.expanduser('~/.genspark_llm.yaml')))['openai']
LANGS = {'ko':'Korean','ja':'Japanese','zh':'Simplified Chinese','mn':'Mongolian (Cyrillic)','vi':'Vietnamese','ar':'Arabic (Modern Standard)','th':'Thai'}
RULES = """You are a professional medical-tourism localiser. Translate the JSON VALUES from English into {lang}. Rules:
- Return ONLY valid JSON with exactly the same keys; translate string values only.
- Keep placeholders like {{n}}, {{nm}}, {{name}}, {{area}}, {{type}}, {{list}}, {{date}}, {{r}} unchanged and in place.
- Keys starting with r_ are Seoul neighbourhood names: give the standard local-language name or a standard transliteration (for Korean use the Hangul name, e.g. Sinsa=신사). r_x is 'Seoul'.
- Keep brand names unchanged: K-LONGEVITY, CYL, BEST, Botox. Keep 'cyl.co.kr' as is.
- Neutral, factual medical tone. No promotional superlatives. Keep disclaimers equally cautious."""
def call(lang, payload):
    body = {"model":"gpt-5.4","messages":[{"role":"system","content":RULES.format(lang=LANGS[lang])},{"role":"user","content":json.dumps(payload,ensure_ascii=False)}],"response_format":{"type":"json_object"}}
    for a in range(4):
        try:
            req = urllib.request.Request(c['base_url']+'/chat/completions', data=json.dumps(body).encode(), headers={'Authorization':'Bearer '+c['api_key'],'Content-Type':'application/json'})
            r = json.load(urllib.request.urlopen(req, timeout=240))
            out = json.loads(r['choices'][0]['message']['content'])
            if set(out)==set(payload) and all(isinstance(v,str) and v.strip() for v in out.values()):
                import re
                ph=lambda s:sorted(re.findall(r'\{\w+\}',s))
                if all(ph(out[k])==ph(payload[k]) for k in payload): return out
                print('placeholder mismatch',lang,[k for k in payload if ph(out[k])!=ph(payload[k])],file=sys.stderr)
            else: print('shape',lang,set(payload)^set(out),file=sys.stderr)
        except Exception as e:
            print('retry',lang,str(e)[:100],file=sys.stderr); time.sleep(3)
    raise RuntimeError('fail '+lang)
ui = json.load(open('scripts/cyl_ui_en.json'))
en = json.load(open('src/i18n/en.json')); en['ui'].update(ui); json.dump(en,open('src/i18n/en.json','w'),ensure_ascii=False,indent=0)
def run(l): return l, call(l, ui)
with ThreadPoolExecutor(7) as ex:
    for l,out in ex.map(run, LANGS):
        d = json.load(open(f'src/i18n/{l}.json')); d['ui'].update(out)
        json.dump(d, open(f'src/i18n/{l}.json','w'), ensure_ascii=False, indent=0); print('merged', l)
