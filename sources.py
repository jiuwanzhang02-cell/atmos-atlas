"""Find additional publisher and repository links for editorial review."""
import datetime,json,re,sys
from urllib.parse import quote
from weekly import rows,get
known={r['doi'].lower() for r in rows}
sources={'1758-6798':'NCC','1752-0908':'NGEO','2731-6084':'NWATER','1748-9326':'ERL','0169-8095':'AR','0894-8755':'JC','2169-8996':'JGRA','0930-7575':'CD','0094-8276':'GRL','1680-7324':'ACP','2397-3722':'npj'}
start=(datetime.date.today()-datetime.timedelta(days=35)).isoformat()
def find(issn):
 query='primary_location.source.issn:'+issn+',primary_location.license:cc-by,from_publication_date:'+start
 url='https://api.openalex.org/works?filter='+query+'&select=title,doi,locations,publication_date&per_page=100'
 for o in json.loads(get(url))['results']:
  doi=(o['doi'] or '').replace('https://doi.org/','')
  if not doi or doi.lower() in known or not re.fullmatch(r'10[.]\d+/[\w./-]+',doi):continue
  links=[x['pdf_url'] for x in o['locations'] if x.get('pdf_url')]
  if issn=='0169-8095':links.insert(0,'https://api.elsevier.com/content/article/doi/'+doi)
  if issn=='1748-9326':links.insert(0,'https://iopscience.iop.org/article/'+doi)
  print(json.dumps([sources[issn],doi,o['title'],links],ensure_ascii=False))
if __name__=='__main__':
 for issn in sys.argv[1:] or sources:
  try:find(issn)
  except Exception as e:print(issn,e,file=sys.stderr)
