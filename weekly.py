"""Discover recent open journal figures, then import a reviewed selection."""
import datetime as dt,json,re,sys,subprocess,xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import quote
root=Path(__file__).resolve().parent/'docs'
index=root/'data.js'
rows=json.loads(index.read_text().split('=',1)[1].rstrip(';\n'))
journals=['Nat Clim Chang','Proc Natl Acad Sci U S A','iScience','Nat Water','Nat Geosci','Nat Commun','Sci Adv','One Earth','Environ Res Lett','Atmos Res','NPJ Clim Atmos Sci','Atmos Chem Phys','Commun Earth Environ','Geophys Res Lett','J Geophys Res Atmos','J Clim','Clim Dyn']
def get(url):
 return subprocess.check_output(['curl','--fail','--silent','--show-error','--max-time','35','--retry','1',url])
def txt(a):
 return re.sub(r'\\documentclass.*?\\end\{document\}','',' '.join(''.join(a.itertext()).split())) if a is not None else ''
def read(p):
 assert re.fullmatch('PMC[0-9]+',p)
 base='https://pmc-oa-opendata.s3.amazonaws.com/'+p+'.1/'
 x=ET.fromstring(get(base+p+'.1.xml'))
 lic=x.find('./front/article-meta/permissions/license')
 if not re.search('creativecommons.org/licenses/by/4[.]0',txt(lic)+str(getattr(lic,'attrib',{}))):return []
 j=txt(x.find('.//journal-id'))
 doi=txt(x.find('.//article-id[@pub-id-type="doi"]'))
 if j not in journals or not re.fullmatch(r'10\.\d+/[A-Za-z0-9._/-]+',doi):return []
 items=[]
 for n,fig in enumerate(x.findall('.//fig'),1):
  g=fig.find('graphic')
  if g is None or fig.find('.//permissions') is not None:continue
  file=g.get('{http://www.w3.org/1999/xlink}href','')
  m=re.fullmatch(r'(?:fig(?:ure)?\.?\s*)(\d+)\.?',txt(fig.find('label')),re.I)
  cap=txt(fig.find('caption'))
  if not m or not re.fullmatch(r'[\w.-]+\.jpg',file) or len(cap)<80 or re.search('reproduced|adapted from|permission|copyright|©',cap,re.I):continue
  label='Fig. '+m[1]
  items.append(dict(id=p+'-'+str(n),label=label,journal=j,title=txt(x.find('.//article-title')),author=txt(x.find('.//contrib/name/surname')),doi=doi,year=txt(x.find('.//pub-date/year')),license='creativecommons.org/licenses/by/4.0',caption=cap,url=base+file))
 return items
def discover():
 end=dt.date.today();start=end-dt.timedelta(days=35)
 query='OPEN_ACCESS:Y AND (FIRST_PDATE:[%s TO %s] OR FIRST_IDATE:[%s TO %s]) AND ('%(start,end,start,end)+' OR '.join('JOURNAL:"'+j+'"' for j in journals)+') AND (TITLE_ABS:atmospheric OR TITLE_ABS:climate OR TITLE_ABS:monsoon OR TITLE_ABS:precipitation OR TITLE_ABS:troposphere OR TITLE_ABS:ENSO OR TITLE_ABS:Rossby OR TITLE_ABS:heatwave OR TITLE_ABS:jet OR TITLE_ABS:stratosphere OR TITLE_ABS:cyclone OR TITLE_ABS:wildfire OR TITLE_ABS:whiplash OR TITLE_ABS:drought OR TITLE_ABS:flood)'
 url='https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&pageSize=1000&query='+quote(query)
 results=json.loads(get(url))
 print('Matches',results['hitCount'],file=sys.stderr)
 return list(dict.fromkeys(r['pmcid'] for r in results['resultList']['result'] if r.get('pmcid') and r.get('doi') not in {o['doi'] for o in rows}))
def check(data):
 assert len(set(o['id'] for o in data))==len(data)==len(set((o['doi'].lower(),o['label']) for o in data))
 for o in data:
  for key in ('topics','forms'):
   assert isinstance(o.get(key),list) and o[key] and all(t in {v for r in rows for v in r[key]} for t in o[key])
  assert all(o.values()) and o['license']=='creativecommons.org/licenses/by/4.0'
  assert (root/(o['id']+'.jpg')).read_bytes().startswith(b'\xff\xd8')
if __name__=='__main__':
 if sys.argv[1:] == ['check']:
  check(rows);print(len(rows),'verified')
 elif sys.argv[1:2]==['add']:
  from PIL import Image
  from io import BytesIO
  added=[]
  for choice in json.loads(Path(sys.argv[2]).read_text()):
   o=next(r for r in read(choice['id'].split('-')[0]) if r['id']==choice['id'])
   if any(r['id']==o['id'] or (r['doi'].lower(),r['label'])==(o['doi'].lower(),o['label']) for r in rows+added):continue
   raw=get(o['url']);im=Image.open(BytesIO(raw));im.load()
   assert im.format=='JPEG' and im.width>=600 and im.height>=200
   assert choice['name'] and choice['tags'] and all(t in {k for r in rows for k in r['tags']} for t in choice['tags'])
   o.update(name=choice['name'],tags=choice['tags'],topics=choice['topics'],forms=choice['forms'],size=im.size)
   if any((root/(r['id']+'.jpg')).read_bytes()==raw for r in rows+added):continue
   (root/(o['id']+'.jpg')).write_bytes(raw);added.append(o)
  if added:
   check(added+rows)
   temp=index.with_suffix('.tmp');temp.write_text('const figures = '+json.dumps(added+rows,ensure_ascii=False,indent=1)+';');temp.replace(index)
  print(len(added),'added')
 else:
  for p in sys.argv[1:] or discover():
   try:
    for o in read(p):print(json.dumps(o,ensure_ascii=False))
   except Exception as e:print('Skipped',p,e,file=sys.stderr)
