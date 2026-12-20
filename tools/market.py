"""Build a static PoE 2 exchange snapshot using Python 3.10+."""
from pathlib import Path
import json, urllib.request,urllib.parse,time,datetime,math,os
root=Path(__file__).resolve().parents[1]
target=root/'assets/market/prices.json'
repo=os.getenv('GITHUB_REPOSITORY','xsite-alt/PoE2Filter')
def fetch(route):
 req=urllib.request.Request('https://poe.ninja/poe2/api/economy/'+route,headers={'User-Agent':f'HELLBOUND-FilterStudio/24 (+https://github.com/{repo}/issues)','Accept':'application/json'})
 with urllib.request.urlopen(req,timeout=25) as res:return json.load(res)
def identifier(x):
 return str(x.get('id','') if isinstance(x,dict) else x).lower()
def parse(data):
 core=data['core'];meta={}
 for items in (core.get('items',[]),data.get('items',[])):
  if isinstance(items,dict):items=items.values()
  for m in items or []:
   if isinstance(m,dict) and m.get('name'):meta[identifier(m)]=m['name']
 primary=identifier(core['primary'])
 if not primary:raise ValueError('Missing primary currency')
 result={}
 if primary in meta:result[meta[primary]]=1
 if primary in ('exalted','exalted-orb','ex'):result['Exalted Orb']=1
 if primary in ('divine','divine-orb','div'):result['Divine Orb']=1
 for line in data['lines']:
  name=meta.get(identifier(line)) or line.get('name')
  v=line.get('primaryValue')
  if name and isinstance(v,(float,int)) and math.isfinite(v) and v>0:result[name]=v
 return primary,result
def build(league,leagues,deadline):
 if league not in [x['id'] for x in leagues]:raise ValueError('Unknown league')
 values={};failed=[]
 for kind in 'Currency Fragments Abyss LineageSupportGems Essences SoulCores Idols Runes Ritual Expedition Delirium Breach Verisium Forgemarks'.split():
  if time.monotonic()>deadline:raise TimeoutError("Snapshot deadline")
  time.sleep(1)
  try:
   base,items=parse(fetch('exchange/current/overview?'+urllib.parse.urlencode({'league':league,'type':kind})))
   if kind=='Currency':primary=base
   if primary!=base or len(items)<2:raise ValueError('Unexpected units or empty response')
   values.update(items)
  except Exception as e:
   print(kind,e);failed.append(kind)
   if kind=='Currency' or getattr(e,'code',0)==429:raise
 ex=values.get('Exalted Orb')
 if not ex or len(values)<10:raise ValueError('Incomplete data, keeping previous snapshot')
 return dict(league=league,unit='ex',updated=datetime.datetime.now(datetime.timezone.utc).isoformat(),missing=failed,prices={k:float(format(v/ex,".8g")) for k,v in values.items() if math.isfinite(v/ex)})
def encode(data):
 return json.dumps(data,ensure_ascii=False,separators=(',',':'))
def pairs100(league):
 ids={'divine':'div','exalted':'ex','chaos':'chaos','regal':'regal','alch':'alch','vaal':'vaal','annul':'annul','gcp':'gcp','chance':'chance','artificers':'art','greater-exalted-orb':'gex','perfect-exalted-orb':'pex'}
 def get(path):
  url='https://api.poe2scout.com/poe2/Leagues/'+urllib.parse.quote(league,safe='')+'/'+path
  request=urllib.request.Request(url,headers={'User-Agent':f'HELLBOUND/2.4 (+https://github.com/{repo}/issues)'})
  with urllib.request.urlopen(request,timeout=20) as r:return json.load(r)
 epoch=int(get('ExchangeSnapshot')['Epoch'])
 rows=get('SnapshotPairs')
 if len({row['CurrencyExchangeSnapshotId'] for row in rows})!=1 or int(get('ExchangeSnapshot')['Epoch'])!=epoch:raise ValueError('Changed snapshot')
 pairs=[]
 for row in rows:
  a,b=[ids.get(row['Currency'+k]['ApiId']) for k in ('One','Two')]
  if not a or not b or a==b:continue
  x,y=[row['Currency'+k+'Data']['VolumeTraded'] for k in ('One','Two')]
  if all(type(n)==int and 0<n<10**12 for n in (x,y)):pairs.append([a,b,x,y])
 if len(pairs)<3:raise ValueError('Missing pairs')
 return dict(league=league,epoch=epoch,pairs=pairs)

def bundle():
 deadline=time.monotonic()+500
 leagues=fetch('leagues')
 primary=os.getenv('HB_LEAGUE') or leagues[0]['id']
 out=build(primary,leagues,deadline)
 try:
  out['exchange100']=pairs100(primary)
  print('PoE2Scout',len(out['exchange100']['pairs']),'historical pairs')
  if len(encode(out).encode())>93000:out.pop('exchange100')
 except Exception as err:print('No exchange history',err)
 out['leagues']=[]
 for league in dict.fromkeys([leagues[0]['id'],'Standard',*[x['id'] for x in leagues[:4]]]):
  if league==primary or len(out['leagues'])>=3 or time.monotonic()>deadline:continue
  try:
   pack=build(league,leagues,deadline)
   out['leagues'].append(pack)
   if len(encode(out).encode())>93000:
    out['leagues'].pop()
    print('Size limit, skipped',league)
   else:print(league,len(pack['prices']))
  except Exception as e:
   print('Skipped',league,e)
   if getattr(e,'code',0)==429:break
 if len(encode(out).encode())>93000:raise ValueError('Snapshot exceeds workflow limit')
 return out
if __name__=='__main__':
 out=bundle();target.parent.mkdir(exist_ok=True,parents=True)
 tmp=target.with_suffix('.tmp');tmp.write_text(encode(out),'utf8');tmp.replace(target)
 print(out['league'],len(out['prices']),target)
