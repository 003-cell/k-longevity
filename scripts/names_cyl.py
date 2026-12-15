import os, json, yaml, urllib.request, sys, time, re
from concurrent.futures import ThreadPoolExecutor
c = yaml.safe_load(open(os.path.expanduser('~/.genspark_llm.yaml')))['openai']
d = json.load(open('scripts/cyl_norm.json'))
ko = lambda s: bool(re.search('[가-힣]', s or ''))
need = sorted({x['n'] for x in d if not x['e'] and ko(x['n'])})
docs = sorted({dd[0] for x in d for dd in x['d'] if ko(dd[0])})
SYS = """You convert Korean clinic names and Korean person names to English for an international medical-tourism directory.
Clinic names: romanize the brand part (Revised Romanization, Title Case, no hyphens inside brand words), keep Latin letters/numbers as they are, and translate generic suffixes: 성형외과의원=Plastic Surgery Clinic, 성형외과=Plastic Surgery, 피부과의원=Dermatology Clinic, 피부과=Dermatology, 외과의원=Surgery Clinic, 의원=Clinic, 병원=Hospital, 안과=Eye Clinic, 여성의원=Women's Clinic, 치과=Dental Clinic. For brand words that are ordinary words (e.g. 그날, 기쁨) romanize rather than translate. Numbers like 4월31일 -> April 31.
Person names: Revised Romanization as 'Family Given-name' e.g. 강병권 -> Kang Byeong-gwon.
Return ONLY JSON: {"map": {"<input>": "<english>", ...}} covering every input exactly."""
def call(items):
    body = {"model": "gpt-5.4", "messages": [{"role": "system", "content": SYS}, {"role": "user", "content": json.dumps(items, ensure_ascii=False)}], "response_format": {"type": "json_object"}}
    for a in range(4):
        try:
            req = urllib.request.Request(c['base_url'] + '/chat/completions', data=json.dumps(body).encode(), headers={'Authorization': 'Bearer ' + c['api_key'], 'Content-Type': 'application/json'})
            r = json.load(urllib.request.urlopen(req, timeout=240))
            m = json.loads(r['choices'][0]['message']['content'])['map']
            if all(i in m and isinstance(m[i], str) and m[i].strip() for i in items): return m
            print('incomplete', len([i for i in items if i not in m]), file=sys.stderr)
        except Exception as e:
            print('retry', str(e)[:100], file=sys.stderr); time.sleep(3)
    raise RuntimeError('fail')
chunks = [need[i:i + 50] for i in range(0, len(need), 50)] + [docs]
out = {}
with ThreadPoolExecutor(8) as ex:
    for m in ex.map(call, chunks): out.update(m)
json.dump(out, open('scripts/names_en.json', 'w'), ensure_ascii=False, indent=0)
print(len(need), len(docs), len(out))
