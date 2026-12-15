import json, re, os, sys, time, yaml, urllib.request
from concurrent.futures import ThreadPoolExecutor
raw = json.load(open('scripts/cyl_raw.json'))['clinics']
MAP_EXISTING = {'clinic-17d706d7':'sinsang-plastic-surgery','clinic-44d13041':'nana-plastic-surgery','clinic-10df1f80':'easy-dongan-clinic'}
TF = {'Eyes':'eyes','Nose':'nose','Liposuction/Fat Transfer':'lipo','Lifting':'lifting','Other Plastic Surgery':'other','Volume Injection':'volume','Wrinkle Relaxer':'relaxer','Fat Dissolving/Contouring Injection':'fatdissolve','Petit/Skin Procedures':'petit','Male Plastic Surgery':'male','Breast':'breast','Facial Contouring/Jaw Surgery':'contour','Skin':'skin','Hair Loss':'hairloss','Hair Removal':'hairremoval','Dental':'dental','Scalp':'scalp','눈':'eyes','코':'nose','안면윤곽/양악':'contour','지방흡입/이식':'lipo','가슴':'breast','볼륨 주사':'volume','주름 개선 주사':'relaxer'}
MF = {'eye':'eyes','nose':'nose','filler-botox':'injectables','lifting':'lifting','liposuction':'lipo','contour':'contour','skin':'skin','breast':'breast','stemcell':'stemcell','리프팅':'lifting','거상':'lifting','안티에이징':'lifting'}
def spec(s):
    s=(s or '').strip()
    if s.startswith('성형외과') or s=='Plastic Surgery': return 'plastic'
    if s.startswith('마취통증') or s.startswith('Anesthesiology'): return 'anesth'
    if s in ('ENT',) or s.startswith('Otolaryngology'): return 'ent'
    if s in ('외과','General Surgery'): return 'surgery'
    if s in ('OB/GYN',) or s.startswith('Obstetrics'): return 'obgyn'
    if s=='Family Medicine': return 'family'
    if s in ('피부과','Dermatology'): return 'derm'
    if s.startswith('구강악안면') or s.startswith('Oral'): return 'oms'
    return ''
POS = {'Director':'director','원장':'director','Chief Director':'chief','대표원장':'chief','교육원장':'edu'}
unk=set()
out=[]
for c in raw:
    reg=c['region'].replace('서울','').strip()
    mf=[]
    for k in (c['mainFields'] or '').split(','):
        k=k.strip()
        if not k: continue
        v=MF.get(k)
        if v is None: unk.add(('mf',k)); continue
        if v not in mf: mf.append(v)
    docs=[]
    for d in c['doctors']:
        tfs=[]
        for k in (d['treatmentFields'] or '').split(','):
            k=k.strip()
            if not k: continue
            v=TF.get(k)
            if v is None: unk.add(('tf',k)); continue
            if v not in tfs: tfs.append(v)
        if d['position'] not in POS: unk.add(('pos',d['position']))
        docs.append([d['name'].strip(), POS.get(d['position'],'director'), spec(d['specialty']), tfs])
        if not spec(d['specialty']): unk.add(('spec',d['specialty']))
    out.append({'s':MAP_EXISTING.get(c['slug'],c['slug']),'cyl':c['slug'],'n':c['name'].strip(),'e':(c['nameEn'] or '').strip(),'r':reg,'a':c['address'].strip(),'c':'derm' if c['classification']=='피부과' else 'plastic','m':mf,'d':docs,'b':c['bestSortOrder'] if c['isBest'] else -1})
print('unmapped:',unk)
json.dump(out,open('scripts/cyl_norm.json','w'),ensure_ascii=False)
print(len(out), sorted({o['r'] for o in out}))
