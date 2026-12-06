#!/usr/bin/env python3
"""Export all editable teaching text as one translation batch; validate and install reviewed results."""
import argparse,hashlib,json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def source():
 s=(ROOT/'html-course.js').read_text();return json.loads(s[s.index('=')+1:].strip().rstrip(';'))
def texts(c):
 out={}
 def add(path,value):out[path]=value
 add('title',c['title']);add('description',c['description'])
 for i,l in enumerate(c['lessons']):
  p=f'lessons.{i}.'
  for k in ['title','goal','outcome']:add(p+k,l[k])
  for j,s in enumerate(l['sections']):
   for k,v in enumerate(s):add(p+f'sections.{j}.{k}',v)
  for j,t in enumerate(l['tasks']):
   for k in ['prompt','hint','criteria']:add(p+f'tasks.{j}.{k}',t[k])
  for j,v in enumerate(l['checks']):add(p+f'checks.{j}',v)
  for j,q in enumerate(l['questions']):
   add(p+f'questions.{j}.0',q[0]);add(p+f'questions.{j}.3',q[3])
   for k,v in enumerate(q[1]):add(p+f'questions.{j}.1.{k}',v)
 for j,q in enumerate(c['exam']):
  add(f'exam.{j}.0',q[0]);add(f'exam.{j}.3',q[3])
  for k,v in enumerate(q[1]):add(f'exam.{j}.1.{k}',v)
 return out
c=source();base=texts(c);fingerprint=hashlib.sha256(json.dumps(c,ensure_ascii=False,sort_keys=True).encode()).hexdigest()
p=argparse.ArgumentParser(description=__doc__);p.add_argument('command',choices=['sync','export','install']);p.add_argument('--locale');p.add_argument('--file',type=Path);p.add_argument('--reviewed',action='store_true');a=p.parse_args();dest=ROOT/'course-locales';dest.mkdir(exist_ok=True)
manifest=dest/'manifest.json';m=json.loads(manifest.read_text()) if manifest.exists() else {'available':['ar-eg']}
if a.command=='sync':
 m.update(sourceLocale='ar-eg',sourceFingerprint=fingerprint,courseVersion=c['version'],lessonKeys=[l['progressKey'] for l in c['lessons']],available=['ar-eg']+[loc for loc in m['available'] if loc!='ar-eg' and (dest/f'lessons-{loc}.json').is_file() and json.loads((dest/f'lessons-{loc}.json').read_text()).get('sourceFingerprint')==fingerprint])
 manifest.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');(dest/'lessons-ar-eg.json').write_text(json.dumps({'locale':'ar-eg','status':'source','sourceFingerprint':fingerprint,'texts':base},ensure_ascii=False,indent=2)+'\n');print('Source text and manifest updated.')
elif a.command=='export':
 if not a.locale or not re.fullmatch(r'[a-z]{2}(?:-[a-z]{2,8})+',a.locale) or not a.file:p.error('export needs --locale ar-om (or ar-gulf) and --file PATH')
 a.file.write_text(json.dumps({'locale':a.locale,'status':'needs-translation','sourceFingerprint':fingerprint,'instructions':'Translate every texts value to the chosen dialect, preserving meaning, technical identifiers, URLs, option order and numbers. Do not change keys. Code and reference solutions are shared source and excluded. Review the whole batch before install.','texts':base},ensure_ascii=False,indent=2)+'\n');print('One complete batch exported. This is a source template, NOT a completed translation.')
else:
 if not a.file or not a.reviewed:p.error('install needs --file PATH and --reviewed after human dialect and technical review')
 pack=json.loads(a.file.read_text());loc=pack.get('locale','')
 if not re.fullmatch(r'[a-z]{2}(?:-[a-z]{2,8})*',loc) or loc=='ar-eg':p.error('invalid target locale')
 if pack.get('sourceFingerprint')!=fingerprint:p.error('source changed; export a new batch')
 if set(pack.get('texts',{}))!=set(base) or any(not isinstance(v,str) or not v.strip() for v in pack['texts'].values()):p.error('missing, extra or empty text keys')
 if pack['texts']==base:p.error('unchanged source is not a translation')
 pack={k:pack[k] for k in ['locale','sourceFingerprint','texts']};pack['status']='reviewed';(dest/f'lessons-{loc}.json').write_text(json.dumps(pack,ensure_ascii=False,indent=2)+'\n');m['sourceFingerprint']=fingerprint;m['available']=sorted(set(m['available']+[loc]));manifest.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');print('Reviewed overlay installed. Code and progress IDs unchanged.')
