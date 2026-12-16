"""Match a Korean building register export to surveyed interior points.
python tools/register84.py titles.csv points.csv
python tools/register84.py api points.csv   # BLD_REGISTER_KEY in environment
points.csv: mgmBldrgstPk,lon,lat,sigunguCd,bjdongCd,bun,ji,platGbCd
Use WGS84 building-interior points, never parcel centroids. Keep inputs outside the web repo.
"""
import csv,json,sys,os,io,urllib.request,urllib.parse,datetime,math
from collections import Counter
from pathlib import Path
def rows(file):
 b=Path(file).read_bytes()
 try: s=b.decode('utf-8-sig')
 except UnicodeDecodeError: s=b.decode('cp949')
 return list(csv.DictReader(io.StringIO(s),delimiter='|' if '|' in s.splitlines()[0] else ','))
def get(r,a,b):
 return str(r.get(a) or r.get(b) or '').strip()
def key(r):return get(r,'mgmBldrgstPk','관리건축물대장PK')
def fetch(points):
 token=os.environ['BLD_REGISTER_KEY']
 fields=['sigunguCd','bjdongCd','bun','ji','platGbCd']
 for place in sorted(set(tuple(r[k] for k in fields) for r in points)):
  if not all(v.isdigit() and len(v)==n for v,n in zip(place,[5,5,4,4,1])):raise ValueError('필지 코드 확인')
  for page in range(1,1001):
   q=dict(zip(fields,place),serviceKey=token,pageNo=page,numOfRows=100,_type='json')
   try:
    url='https://apis.data.go.kr/1613000/BldRgstHubService/getBrTitleInfo?'+urllib.parse.urlencode(q)
    with urllib.request.urlopen(url,timeout=25) as response:body=json.load(response)['response']['body']
   except Exception:raise RuntimeError('표제부 조회 실패. 인증·호출 제한·응답 형식을 점검하세요.') from None
   items=(body.get('items') or {}).get('item',[])
   yield from items if isinstance(items,list) else [items]
   if page*100>=int(body['totalCount']):break
  else:raise RuntimeError('페이지 한도 초과')
def match(titles,points):
 lookup={key(r):r for r in titles}
 a,b=Counter(map(key,titles)),Counter(map(key,points))
 for p in points:
  k=key(p)
  if not k or a[k]!=1 or b[k]!=1:continue
  r=lookup[k]
  try:
   lon,lat=float(p['lon']),float(p['lat'])
   height=float(get(r,'heit','높이') or 0)
   floors=int(get(r,'grndFlrCnt','지상층수') or 0)
  except (ValueError,TypeError):continue
  if not (126.49<lon<127.18 and 36.99<lat<37.33 and 0<=height<1000 and 0<=floors<=200 and (height or floors)):continue
  yield [round((lon-127.097)*88600,2),round((37.2-lat)*111195,2),height,floors,get(r,'mainPurpsCdNm','주용도코드명')[:32]]
if __name__=='__main__':
 mode,source=sys.argv[1:]
 points=rows(source);titles=list(fetch(points)) if mode=='api' else rows(mode)
 records=list(match(titles,points))
 if not records:sys.exit('일치하는 표제부 없음. 기존 자료 유지')
 out=Path('data/register84.json')
 tmp=out.with_suffix('.tmp')
 tmp.write_text(json.dumps(dict(imported=datetime.date.today().isoformat(),records=records),ensure_ascii=False,separators=(',',':')),encoding='utf8')
 tmp.replace(out)
 print('표제부 연결',len(records),'제외',len(points)-len(records))
