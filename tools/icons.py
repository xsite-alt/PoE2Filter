"""Optional local PoE2DB artwork cache. Python 3.9+, standard library only."""
import json,re,time,urllib.request,urllib.parse,html,pathlib,hashlib,os
root=pathlib.Path(__file__).resolve().parents[1]
js=root/'assets/js/data/art151.js'
header,tail=js.read_text('utf8').split('\n;(()=>',1)
links=json.loads(header.split('=',1)[1])
items=json.loads((js.parent/'item-catalog.js').read_text('utf8').split('=',1)[1].strip().rstrip(';'))
out=root/'assets/images/items'
out.mkdir(exist_ok=True)
def fetch(url):
 time.sleep(.65)
 req=urllib.request.Request(url,headers={'User-Agent':'HELLBOUND-local-icons/15.1'})
 with urllib.request.urlopen(req,timeout=12) as r:
  return r.read(2500000)
def save():
 tmp=js.with_suffix('.tmp')
 tmp.write_text('const hbArt151='+json.dumps(links,ensure_ascii=False,indent=1)+'\n;(()=>'+tail,encoding='utf8')
 os.replace(tmp,js)
failed=[]
try:
 for i,name in enumerate(items,1):
  print(i,len(items),name,flush=True)
  try:
   u=links.get(name,'')
   if u.startswith('assets/') and (root/u).is_file():continue
   if not u.startswith('https://cdn.poe2db.tw/image/'):
    slug=urllib.parse.quote(name.replace(' ', '_').replace("'",''))
    page=html.unescape(fetch('https://poe2db.tw/us/'+slug).decode('utf8','replace'))
    title=re.search(r'<title[^>]*>(.*?)</title>',page,re.I|re.S)
    if not title or not title[1].strip().lower().startswith(name.lower()):raise ValueError('title')
    urls=re.findall(r'https://cdn\.poe2db\.tw/image/Art/2DItems/[a-zA-Z0-9_./-]+\.webp',page,re.I)
    if not urls:raise ValueError('missing')
    u=urls[0]
   f=out/(hashlib.sha256(u.encode()).hexdigest()[:20]+'.webp')
   if not f.exists():
    data=fetch(u)
    if data[:4]!=b'RIFF' or data[8:12]!=b'WEBP' or len(data)<120 or len(data)>=2500000:raise ValueError('format')
    f.write_bytes(data)
   links[name]=f.relative_to(root).as_posix()
   if i%10==0:save()
  except Exception as e:
   failed.append(name)
   print(e)
   if getattr(e,'code',0) in (403,429) or len(failed)>=10 and all(x in failed for x in list(items)[i-10:i]):break
finally:
 save()
 print('Cached:',sum(x.startswith('assets/') for x in links.values()),'of',len(items))
