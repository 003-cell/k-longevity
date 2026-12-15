import os, json, yaml, urllib.request, sys, time
from concurrent.futures import ThreadPoolExecutor
c = yaml.safe_load(open(os.path.expanduser('~/.genspark_llm.yaml')))['openai']
d = json.load(open('scripts/cyl_norm.json'))
addrs = sorted({x['a'] for x in d})
SYS = """Convert Korean street addresses of clinics in Seoul to concise English postal format for international visitors.
Style: '<building number> <Road-name>, <District-gu>, Seoul' e.g. '서울특별시 강남구 도산대로 142' -> '142 Dosan-daero, Gangnam-gu, Seoul'. Use Revised Romanization with hyphen before road suffix (-daero, -ro, -gil). Keep floor info as '3F, 4F' or 'Floors 3-12' and building/dong names in parentheses romanized, e.g. '(Yeoksam-dong, Hanwell Bldg.)'. Drop bracketed notes like '[접수 : 9층]' into '(reception: 9F)'. Return ONLY JSON {"map": {"<input>": "<english>"}} with every input exactly once."""
def call(items):
    body = {"model": "gpt-5.4", "messages": [{"role": "system", "content": SYS}, {"role": "user", "content": json.dumps(items, ensure_ascii=False)}], "response_format": {"type": "json_object"}}
    for a in range(4):
        try:
            req = urllib.request.Request(c['base_url'] + '/chat/completions', data=json.dumps(body).encode(), headers={'Authorization': 'Bearer ' + c['api_key'], 'Content-Type': 'application/json'})
            r = json.load(urllib.request.urlopen(req, timeout=240))
            m = json.loads(r['choices'][0]['message']['content'])['map']
            if all(i in m and isinstance(m[i], str) and m[i].strip() for i in items): return m
        except Exception as e:
            print('retry', str(e)[:100], file=sys.stderr); time.sleep(3)
    raise RuntimeError('fail')
chunks = [addrs[i:i+40] for i in range(0, len(addrs), 40)]
out = {}
with ThreadPoolExecutor(8) as ex:
    for m in ex.map(call, chunks): out.update(m)
json.dump(out, open('scripts/addr_en.json', 'w'), ensure_ascii=False, indent=0)
print(len(addrs), len(out))
