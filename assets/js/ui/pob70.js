function setup70({go45,parse44,tags61,fmt,rate,snapshot,chosen61,analyze}){
 const page=$('page49'),store='hb70.characters',num=x=>Number.isFinite(x)?fmt(+x.toFixed(2)):'—'
 const button=(title,fn)=>{const b=el('button',title);b.onclick=fn;return b}
 const start=button('Импорт PoB',()=>go45(49))
 $('intro30').querySelector('.row').append(start)
 $('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>Персонаж PoB</h3><p>Импортируй своего персонажа, сравни вещи, собери список покупок и скачай персональную копию фильтра.</p>')
 page.innerHTML=`<div class=line45><h2 class=grow>Персонаж PoB</h2><select id=who70 aria-label="Сохранённые персонажи"></select><button id=export110 hidden>Скачать исходный XML</button><button id=delete70>Удалить</button></div>
 <details class=box45 id=import70 open><summary>Импорт из Path of Building 2</summary><p>Выбери XML или вставь длинный код экспорта из PoB. Для гайда Mobalytics открой раздел ниже. Сохранённые персонажи остаются в этом браузере.</p>
 <textarea id=code70 rows=3 placeholder="Код экспорта или XML" aria-label="Код PoB" maxlength=3000000></textarea>
 <div class=line45><input class=grow id=name70 maxlength=48 placeholder="Название персонажа (необязательно)"><button id=file70>Выбрать XML</button><input type=file hidden accept=".xml,.txt" id=xml70><button class=main id=read70>Импортировать</button></div></details>
 <details id=guide110 class=box45><summary>Гайд Mobalytics · рядом с билдом</summary>
<p>Открой нужный вариант на Mobalytics, раскрой разделы и скопируй текст страницы (Ctrl+A, Ctrl+C). Вставь его сюда или выбери сохранённый HTML. Сохраняется один текстовый гайд в этом браузере. Картинки и интерактивное дерево сайта не переносятся.</p>
<input type=url id=url110 placeholder="Ссылка на гайд (по желанию)"><input id=html110 type=file accept=".html,.htm,.txt"><textarea id=paste110 placeholder="Текст гайда"></textarea>
<div class=line45><button id=keep110>Сохранить гайд</button><button id=clear110>Удалить гайд</button><a id=link110 target=_blank rel=noopener hidden>Открыть оригинал ↗</a></div>
<p id=status110 role=status></p><input id=find110 placeholder="Поиск по строкам гайда"><div id=notes110></div></details>
<p role=status id=msg70></p><div id=body70 hidden>
 <div class=box45><div class=line45><h3 id=class70 class=grow></h3><select id=set70 aria-label="Комплект экипировки"></select><select id=skill70 aria-label="Умение"></select></div>
 <div id=stats70></div><small id=info70></small></div>
 <nav id=tabs70 class=line45></nav>
 <div id=tree110 hidden class=box45></div><div id=more110 hidden></div><div id=overview70><div id=levels70 class=box45></div><div class=split45><div class=box45><h3>Сопротивления</h3><div id=res70></div><p id=tip70></p><label>Цель для стихий, % <input type=number min=0 max=100 id=goal70></label><p><small>Значения из экспорта PoB. Цель можно изменить. Хаос показан отдельно.</small></p></div>
 <div class=box45><h3>Умения и поддержка</h3><div id=gems70></div></div></div><h3>Экипировка</h3><div id=gear70></div></div>
 <div id=replace70 hidden><div class=box45><div class=line45><h3 class=grow>Проверить замену</h3><select id=slot70 aria-label="Слот предмета"></select></div>
 <div class=split45><div><small>A · Из PoB</small><pre id=old70></pre></div><div><small>B · Кандидат</small><textarea id=item70 maxlength=18000 rows=8 placeholder="В игре наведи курсор на вещь, нажми Ctrl+C и вставь сюда"></textarea></div></div>
 <div id=tag70></div><h3 id=verdict70></h3><div id=diff70></div><p id=limits70></p>
 <div class=line45><button id=send70>В анализатор →</button><input id=cost70 type=number min=0 step=any placeholder="Цена"><select id=currency70 aria-label="Валюта"><option>ex</option><option>div</option><option>chaos</option></select><button id=add70 class=main>В план покупок</button></div></div></div>
 <div id=plan70 hidden class=box45><div class=line45><h3 class=grow>План покупок</h3><label>В наличии, ex <input id=wallet70 type=number min=0 step=any></label><button id=market70>К рынку →</button></div><div id=shopping70></div><p id=total70></p><small id=quote70></small></div>
 <div id=filter70 hidden class=box45><h3>Персональная подсветка</h3><p>Отметь нужные базы или классы. Будут выделены редкие предметы от выбранного уровня. Эти правила стоят первыми в копии фильтра и могут перекрыть скрытие и звуки для совпавших вещей.</p>
 <div class=line45><label>Профиль <b id=profile70></b></label><label>Мин. уровень предмета <input id=ilvl70 type=number min=1 max=100></label><button id=reset70>Снять отметки</button></div><div id=bases70></div><pre id=rules70></pre><button class=main id=export70>Скачать отдельный ZIP</button><p><small>Редактор и его обычный экспорт сохранят прежние настройки. Внешние .filter не изменяются.</small></p></div>
 </div>`
 const attr=(n,key)=>n?.getAttribute(key)||'',pick=(root,sel,id)=>[...root.querySelectorAll(sel)].find(x=>attr(x,'id')===id)||root.querySelector(sel)
 const slots={'Helmet':'Шлем','Body Armour':'Нагрудник',Gloves:'Перчатки',Boots:'Обувь',Amulet:'Амулет',Belt:'Пояс','Ring 1':'Кольцо 1','Ring 2':'Кольцо 2','Weapon 1':'Оружие 1','Weapon 2':'Оружие 2'}
 const cls={'Helmet':'Helmets','Body Armour':'Body Armours',Gloves:'Gloves',Boots:'Boots',Amulet:'Amulets',Belt:'Belts','Ring 1':'Rings','Ring 2':'Rings'}
 const label=s=>(slots[s.replace(/ (Swap|Set \d+)$/,'')]||s)+(s.endsWith(' Swap')?' · II':s.match(/ Set \d+$/)?.[0]||'')
 const resist=['Огонь','Холод','Молния','Хаос'],keys=['Fire','Cold','Lightning','Chaos']
 const attrStats=[['Life','Здоровье'],['Mana','Мана'],['EnergyShield','Энергощит'],['Armour','Броня'],['Evasion','Уклонение'],['CombinedDPS','DPS в PoB']]
 const originals=new WeakMap()
 async function decode(input){
  let text=input.trim()
  if(!text.startsWith('<')){
   if(!globalThis.DecompressionStream)throw Error('Для этого браузера загрузи XML.')
   try{
    const binary=bytes(text.replace(/\s/g,'').replace(/-/g,'+').replace(/_/g,'/'))
    const reader=new Blob([binary]).stream().pipeThrough(new DecompressionStream('deflate')).getReader()
    let size=0,parts=[]
    while(true){const {done,value}=await reader.read();if(done)break
     if((size+=value.length)>3000000){await reader.cancel();throw Error()}
     parts.push(value)
    }
    text=await new Blob(parts).text()
   }catch{throw Error('Код не читается. Скопируй его целиком или загрузи XML до 3 МБ.')}
  }
  if(/<!DOCTYPE|<!ENTITY/i.test(text)||text.length>3000000)throw Error('Нужен обычный XML PoB до 3 МБ.')
  const doc=new DOMParser().parseFromString(text,'application/xml'),root=doc.documentElement,b=root.querySelector('Build')
  if(root.nodeName!=='PathOfBuilding2'||!b||doc.querySelector('parsererror'))throw Error('Файл не похож на экспорт Path of Building 2.')
  const items=root.querySelector('Items'),skills=root.querySelector('Skills'),ss=skills&&pick(skills,'SkillSet',attr(skills,'activeSkillSet'))
  const stats={}
  for(const t of b.querySelectorAll('PlayerStat')){
   const name=attr(t,'stat'),v=attr(t,'value')
   if(/^[A-Za-z0-9:_]+$/.test(name)&&v&&Number.isFinite(+v))stats[name]=+v
  }
  const all=new Map()
  for(const t of items?.querySelectorAll('Item')||[]){
   const raw=t.textContent.trim().split(/\r?\n/).filter(l=>!/^\s*(Unique ID|Source|Crafted|Item ID):/i.test(l)).join('\n').slice(0,14000)
   const names=raw.split('\n').slice(1,3).filter(l=>l&&!l.includes(':'))
   if(names.length)all.set(attr(t,'id'),{raw,title:names[0],base:names.at(-1)})
  }
  const sets=[]
  for(const set of items?.querySelectorAll('ItemSet')||[]){
   const gear=[]
   for(const slot of set.querySelectorAll('Slot')){
    const item=all.get(attr(slot,'itemId')),name=attr(slot,'name')
    if(item&&name&&attr(slot,'itemId')!=='0')gear.push({...item,slot:name})
   }
   const active=attr(set,'id')===attr(items,'activeItemSet')
   sets.push({active,title:attr(set,'title')||'Комплект '+(sets.length+1),weapon:attr(set,'weaponSet')||attr(items,'weaponSet')||'1',gear})
  }
  if(!sets.length)sets.push({title:'Без экипировки',active:true,gear:[],weapon:'1'})
  const groups=[]
  ;[...(ss||skills)?.querySelectorAll('Skill')||[]].forEach((skill,i)=>{
   if(attr(skill,'enabled')==='false')return
   const gems=[...skill.querySelectorAll('Gem')].filter(g=>attr(g,'enabled')!=='false'&&attr(g,'nameSpec')).map(g=>({name:attr(g,'nameSpec'),level:+attr(g,'level')||0}))
   if(gems.length)groups.push({gems,main:i+1===+attr(b,'mainSocketGroup'),sets:[1,2,3].filter(k=>attr(skill,'set'+k)==='true')})
  })
  const title=[attr(b,'className'),attr(b,'ascendClassName')].filter(x=>x&&x!=='None').join(' · ')||'PoB'
  if(!all.size&&!groups.length&&!Object.keys(stats).length)throw Error('Нет данных персонажа.')
  const specs=Array.from(root.querySelectorAll('Tree > Spec'),s=>{
   const changes={}
   for(const kind of ['dex','str','int'])for(const id of (s.querySelector('AttributeOverride')?.getAttribute(kind+'Nodes')||'').split(','))if(id)changes[id]=kind
   return {version:attr(s,'treeVersion'),title:attr(s,'title'),ids:[...new Set(attr(s,'nodes').split(',').filter(Boolean).map(Number).filter(Number.isInteger))],changes}
  })
  const result={specs,activeSpec:Number(root.querySelector('Tree')?.getAttribute('activeSpec'))||1,title,name:$('name70').value.trim()||title,level:+attr(b,'level')||1,league:attr(root.querySelector('Import'),'lastLeague'),stats,sets,groups,set:Math.max(0,sets.findIndex(s=>s.active)),skill:Math.max(0,groups.findIndex(g=>g.main)),goal:75,cart:[],wallet:0,targets:[],tags:{},ilvl:1}
  originals.set(result,text);return result
 }
 let data=read10(store,{list:[],pos:0}),c,gear,selected,tab=0
 const msg=t=>$('msg70').textContent=t
 function save(){
  try{localStorage.setItem(store,JSON.stringify(data))}catch{msg('Локальное хранилище заполнено. Эта сессия не сохранится после перезагрузки.')}
 }
 async function load(text){
  msg('Читаю экспорт…')
  try{
   const character=await decode(text)
   data.list.push(character);window.dispatchEvent(new Event('hb120-ready'));data.pos=data.list.length-1;msg('');save()
   $('code70').value=$('name70').value='';$('import70').open=false;tab=0;render()
  }catch(e){msg(e.message)}
 }
 $('file70').onclick=()=>$('xml70').click()
 $('xml70').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>3000000)return msg('Файл больше 3 МБ.');await load(await f.text())}
 $('read70').onclick=()=>load($('code70').value)
 $('export110').onclick=()=>{
  if(!originals.has(c))return
  const a=document.createElement('a');a.download='HELLBOUND-PoB.xml';a.href=URL.createObjectURL(new Blob([originals.get(c)],{type:'application/xml'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 $('delete70').onclick=()=>{if(c&&confirm('Удалить «'+c.name+'» и его план из браузера?')){data.list.splice(data.pos,1);data.pos=0;save();render()}}
 const tabs=['overview70','replace70','plan70','filter70','tree110','more110']
 function open(i){
  tab=i;tabs.forEach((id,j)=>{$(id).hidden=i!==j;$('tabs70').children[j].setAttribute('aria-pressed',String(j===i))})
  if(c&&i===4)mapView()
  if(c&&i===5)statView()
  if(i===2)cart()
  if(i===3)filter()
 }
 ;['Персонаж','Замена вещи','Покупки','Лутфильтр','Дерево','Статистика'].forEach((s,i)=>$('tabs70').append(button(s,()=>open(i))))
 let syncPage=0,localPic=null
 const synced=document.createElement('details')
 synced.className='box45';synced.id='sync120'
 synced.innerHTML='<summary>HELLBOUND Sync · Mobalytics</summary><div></div>'
 $('import70').before(synced)
 const panel=synced.lastElementChild
 panel.textContent='Установи расширение HELLBOUND Sync и обнови вкладку.'
 const ru120=['Скорость передвижения','Редкость предметов','Здоровье','Энергощит','Рунический оберег','Мана','Дух','Броня','Уклонение','Рейтинг отражения','Шанс уклонения','Шанс отражения','Снижение физ. урона','Эффективное здоровье','Максимальный удар','Регенерация здоровья','Регенерация маны','Регенерация энергощита','Сила','Ловкость','Интеллект','Огонь','Холод','Молния','Хаос','Блок']
 const en120=['Movement Speed','Item Rarity','Life','Energy Shield','Runic Ward','Mana','Spirit','Armour','Evasion Rating','Deflection Rating','Evade Chance','Deflect Chance','Physical Damage Reduction','Effective Health Pool','Max Hit','Life Regeneration','Mana Regeneration','Energy Shield Regeneration','Strength','Dexterity','Intelligence','Fire Resistance','Cold Resistance','Lightning Resistance','Chaos Resistance','Block Chance']
 window.addEventListener('message',e=>{
  if(e.origin!==location.origin||e.source!==window||e.data?.kind!=='hb120')return
  const h=e.data.hero
  if(!h){
   localPic=null;panel.querySelector('#tree121')?.cleanup?.()
   synced.firstChild.textContent='HELLBOUND Sync · нет привязки'
   panel.textContent='Открой персонажа на Mobalytics, нажми значок расширения и выбери «Привязать и синхронизировать».'
   return
  }
  if(typeof h.name!=='string'||!Number.isInteger(h.level)||typeof h.path!=='string'||!/^\/poe-2\/profile\/[^/?#]+\/characters\/[^/?#]+$/.test(h.path)||![h.gear,h.stats,h.gems].every(Array.isArray))return
  synced.firstChild.textContent='Sync　·　'+h.name.slice(0,80)+'　/　ур. '+h.level
  panel.querySelector('#tree121')?.cleanup?.();panel.replaceChildren()
  const link=el('a','Открыть персонажа ↗');link.href='https://mobalytics.gg'+h.path;link.target='_blank';link.rel='noopener noreferrer'
  panel.append(el('p','Снимок Mobalytics · '+(h.snapshot||'дата неизвестна')+'　/　Считано '+new Date(h.time).toLocaleString('ru')),link)
  panel.append(el('p','На странице персонажа нажми Refresh. Держи обе вкладки открытыми. Здесь показаны только распознанные данные текущего режима.'))
  const bar=el('div',''),area=el('div',''),source=document.createElement('select')
  bar.className='line45';bar.style.margin='16px 0';panel.append(bar,area)
  source.add(new Option('Mobalytics','-1'))
  data.list.forEach((v,i)=>source.add(new Option('PoB · '+v.name+' · ур. '+v.level,String(i))))
  source.setAttribute('aria-label','Источник билда')
  bar.append(source)
  function draw(i){
   syncPage=i
   const old=area.querySelector('#tree121');old?.cleanup?.()
   area.replaceChildren()
   const pob=data.list[+source.value]
   Array.from(bar.querySelectorAll('button')).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   source.hidden=i===3
   if(i===3){
    for(const row of h.stats.slice(0,40)){
     if(!Array.isArray(row)||typeof row[1]!=='string')continue
     const j=en120.indexOf(row[0]);if(j>=0)line(area,ru120[j],row[1].slice(0,40))
    }
    if(!h.stats.length)area.append(el('p','Открой Stats на странице персонажа.'))
    return
   }
   if(pob)area.append(el('p','Отдельный снимок PoB · '+pob.name+' · ур. '+pob.level+' · Без автообновления'))
   if(i===0){
    const ids=Array.isArray(h.ids)?h.ids.filter(Number.isInteger).slice(0,300):[]
    if(pob||ids.length){
     if(!pob)area.append(el('p','Узлы со страницы · карта 1.0 · выбор может быть неполным'))
     const box=el('div','');box.id='tree121';area.append(box)
     mapView(pob||{specs:[{version:'1_0',ids,changes:{}}],activeSpec:1},box)
    }
    if(pob)return
    if(!ids.length)area.append(el('p','Mobalytics не передал номера узлов. Для интерактивной карты выбери сохранённый PoB в списке источников.'))
    area.append(el('p','Для изображения открой Passive Tree на Mobalytics и нажми «Снять видимую карту дерева» в расширении. Или выдели карту через Win + Shift + S и вставь сюда.'))
    const paste=el('button','Нажми здесь и вставь картинку · Ctrl+V'),viewer=el('div','')
    viewer.style.cssText='overflow:auto;max-height:60vh;margin-top:12px;background:#101115'
    area.append(paste,viewer)
    function picture(src,title){
     const img=new Image();img.src=src;img.alt=title;img.style.cssText='width:100%;max-width:none;cursor:zoom-in'
     img.onclick=()=>{img.style.width=img.style.width==='100%'?'200%':'100%'}
     viewer.replaceChildren(el('small',title+' · нажми для масштаба'),img)
    }
    paste.onpaste=e=>{
     const f=e.clipboardData.files[0]
     if(!f||!f.type.startsWith('image/')||f.size>12000000)return
     e.preventDefault();const r=new FileReader();r.onload=()=>{localPic={key:h.path+h.snapshot+h.level,url:r.result};picture(r.result,'Вставлено вручную · до обновления страницы')};r.readAsDataURL(f)
    }
    if(localPic?.key===h.path+h.snapshot+h.level)picture(localPic.url,'Локальная картинка до обновления страницы')
    else if(typeof h.picture==='string'&&h.picture.startsWith('data:image/webp;base64,'))picture(h.picture,'Снимок · '+new Date(h.picTime).toLocaleString('ru'))
    return
   }
   if(pob){
    if(i===1)for(const g of pob.groups)line(area,g.gems[0].name+' · '+g.gems[0].level,g.gems.slice(1).map(v=>v.name+' '+v.level).join(' · ')||'—')
    else for(const item of pob.sets[pob.set].gear){
     const d=document.createElement('details');d.append(el('summary',label(item.slot)+' · '+item.title));const t=el('p',item.raw);t.style.whiteSpace='pre-wrap';d.append(t);area.append(d)
    }
    return
   }
   const key=i===1?'gems':'gear'
   const icons=el('div','');icons.className='line45';area.append(icons)
   for(const src of (Array.isArray(h.images?.[key])?h.images[key]:[]).slice(0,42)){
    if(typeof src!=='string'||!/^https:\/\/([\w-]+\.)*(mobalytics\.gg|mobalytics\.lol|pathofexile\.com)\//i.test(src))continue
    const img=new Image();img.referrerPolicy='no-referrer';img.width=54;img.height=54;img.style.objectFit='contain';img.onerror=()=>img.remove();img.src=src;icons.append(img)
   }
   area.append(el('p',h[key].length?'Распознанные подписи · возможны пропуски':'Подписи недоступны. Прокрути до нужного раздела в Mobalytics или выбери PoB.'))
   const list=el('div','');list.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(215px,100%),1fr));gap:8px'
   for(const v of h[key].slice(0,65))if(typeof v==='string'){const cell=el('div',v.slice(0,90));cell.className='box45';list.append(cell)}
   area.append(list)
  }
  ;['Дерево','Умения и поддержки','Экипировка','Статистика'].forEach((v,i)=>bar.append(button(v,()=>draw(i))))
  source.onchange=()=>draw(syncPage)
  draw(syncPage)
 })
 window.dispatchEvent(new Event('hb120-ready'))
 const guideKey='hb110.guide'
 let guide=read10(guideKey,{}),treeLoad
 function showGuide(){
  const q=$('find110').value.toLowerCase()
  $('notes110').textContent=(guide.body||'').split('\n').filter(s=>s.toLowerCase().includes(q)).join('\n')
  $('find110').hidden=!guide.body
  $('link110').hidden=!/^https:\/\/(www\.)?mobalytics\.gg\/poe-2\//i.test(guide.url||'')
  if(!$('link110').hidden)$('link110').href=guide.url
 }
 $('find110').oninput=showGuide;showGuide()
 $('clear110').onclick=()=>{guide={};localStorage.removeItem(guideKey);for(const k of ['paste','url','find','html'])$(k+'110').value='';$('status110').textContent='';showGuide()}
 $('html110').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  if(f.size>16000000){$('status110').textContent='Файл больше 16 МБ. Вставь текст.';return}
  let body=await f.text()
  if(/\.html?$/i.test(f.name)){
   const t=document.createElement('template');t.innerHTML=body
   const root=t.content
   const url=root.querySelector('link[rel=canonical]')?.getAttribute('href')
   if(url)$('url110').value=url
   root.querySelectorAll('script,style,svg,noscript,nav,footer,iframe,template').forEach(n=>n.remove())
   const main=root.querySelector('main,article')||root
   main.querySelectorAll('br,p,div,li,section,h1,h2,h3,h4,button,tr').forEach(n=>{n.before('\n');n.after('\n')})
   body=main.textContent
  }
  $('paste110').value=body.split('\n').map(s=>s.trim()).filter(Boolean).join('\n')
  $('status110').textContent='Проверь текст и нажми «Сохранить гайд».'
 }
 $('keep110').onclick=()=>{
  const body=$('paste110').value.trim(),url=$('url110').value.trim(),status=$('status110')
  if(body.length<30||/^(Just a moment|Checking your browser)/i.test(body)||/^https?:\/\/\S+$/.test(body))return status.textContent='Скопируй содержимое открытого гайда.'
  if(body.length>350000)return status.textContent='Скопируй только нужные разделы до 350 000 символов.'
  if(url&&!/^https:\/\/(www\.)?mobalytics\.gg\/poe-2\//i.test(url))return status.textContent='Проверь ссылку Mobalytics.'
  guide={body,url};$('paste110').value=$('find110').value='';showGuide()
  try{localStorage.setItem(guideKey,JSON.stringify(guide));status.textContent='Гайд сохранён. Для дерева используй XML или код PoB автора.'}catch{status.textContent='Нет места. Гайд открыт до перезагрузки.'}
  const code=body.match(/(?:^|\s)(eN[\w_-]{150,}={0,2})(?:\s|$)/)?.[1]
  if(code){$('code70').value=code;$('import70').open=true;status.textContent='Найден возможный код PoB. Нажми «Импортировать» для проверки.'}
 }
 function statView(){
  const box=$('more110')
  box.innerHTML='<p>Снимок из PoB при экспорте. Смена умения, дерева или предмета здесь не пересчитывает показатели.</p><div class=line45><input id=q110 placeholder="Например, крит или Mana"><label><input type=checkbox id=zeros110> Показать нулевые</label></div><div id=grid110></div>'
  const sections={
   'Урон':{CombinedDPS:'Суммарный DPS',FullDPS:'Полный DPS',TotalDPS:'DPS ударов',AverageDamage:'Средний урон',CritChance:'Крит, %',HitChance:'Попадание, %',Speed:'Скорость, раз/с',CritMultiplier:'Множитель крита',TotalDotDPS:'Периодический DPS'},
   'Выживаемость':{TotalEHP:'Эффективное здоровье',Life:'Здоровье',EnergyShield:'Энергощит',Armour:'Броня',Evasion:'Уклонение',EvadeChance:'Шанс уклонения, %',EffectiveBlockChance:'Блок, %',PhysicalDamageReduction:'Снижение физ. урона, %'},
   'Максимальный удар':{PhysicalMaximumHitTaken:'Физический',FireMaximumHitTaken:'Огонь',ColdMaximumHitTaken:'Холод',LightningMaximumHitTaken:'Молния',ChaosMaximumHitTaken:'Хаос'},
   'Ресурсы':{Mana:'Мана',ManaCost:'Цена умения в мане',ManaUnreserved:'Свободная мана',ManaRegenRecovery:'Мана в секунду',LifeRegenRecovery:'Здоровье в секунду',Spirit:'Дух',SpiritUnreserved:'Свободный дух'},
   'Характеристики':{Str:'Сила',Dex:'Ловкость',Int:'Интеллект',ReqStr:'Нужно силы',ReqDex:'Нужно ловкости',ReqInt:'Нужно интеллекта'},
   'Сопротивления':Object.fromEntries(keys.map((k,i)=>[k+'Resist',resist[i]+', %']))
  }
  const known=new Set(Object.values(sections).flatMap(Object.keys))
  sections['Другие значения PoB']=Object.fromEntries(Object.keys(c.stats).filter(k=>!known.has(k)).sort().map(k=>[k,k]))
  function draw(){
   const grid=$('grid110'),q=$('q110').value.toLowerCase();grid.replaceChildren()
   for(const [name,fields] of Object.entries(sections)){
    const card=el('div','');card.className='box45';card.append(el('h3',name))
    for(const [key,title] of Object.entries(fields)){
     const v=c.stats[key]
     if(!Number.isFinite(v)||(!q&&!v&&!$('zeros110').checked)||!(name+title+key).toLowerCase().includes(q))continue
     line(card,title,num(v));card.lastChild.title=key+' · '+v
    }
    if(card.children.length>1)grid.append(card)
   }
   if(!grid.children.length)grid.textContent='Нет подходящих показателей.'
  }
  $('q110').oninput=$('zeros110').onchange=draw;draw()
 }
 async function mapView(cArg,boxArg){
  const box=boxArg||document.getElementById('tree110'),build=cArg||c
  const $=id=>box.querySelector('#'+id.replace('110',boxArg?'121':'110'))
  box.textContent='Загрузка дерева…'
  if(!build.specs?.length){box.textContent='Дерево отсутствует. Повтори импорт из PoB 2 с сохранённым деревом.';return}
  if(!treeLoad)treeLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='assets/js/ui/tree110.js?v=110';s.onload=ok;s.onerror=no;document.head.append(s)})
  try{await treeLoad}catch{treeLoad=null;box.textContent='Не удалось загрузить карту. Открой вкладку ещё раз.';return}
  if((!boxArg&&c!==build)||!box.isConnected||box.hidden)return
  box.innerHTML='<div class=line45><select id=spec110 aria-label="Дерево"></select><input class=grow id=search110 placeholder="Узел, бонус или ID"><button id=minus110>−</button><button id=plus110>+</button><button id=asc110>Восхождение</button><button id=reset110>Вписать</button></div><p id=count110></p><div id=hits110></div><canvas id=map110></canvas><div id=detail110></div>'
  if(boxArg)box.innerHTML=box.innerHTML.replaceAll('110','121')
  const cvs=$('map110'),ctx=cvs.getContext('2d'),db=window.tree110
  let z,x,y,w,h,active,selectedId,drag,spec
  function paint(){
   ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cvs.width,cvs.height)
   ctx.setTransform(2*z,0,0,2*z,w-2*x*z,h-2*y*z)
   for(const on of [false,true]){
    ctx.strokeStyle=on?'#e4b972':'#363a45';ctx.lineWidth=(on?2.6:1)/z;ctx.beginPath()
    for(const [k,n] of Object.entries(db))for(const id of n[4]){
     if(!db[id]||(active.has(+k)&&active.has(id))!==on)continue
     ctx.moveTo(n[0],n[1]);ctx.lineTo(db[id][0],db[id][1])
    }
    ctx.stroke()
    for(const [k,n] of Object.entries(db)){
     if(active.has(+k)!==on||Math.abs(n[0]-x)*z>w/2+14||Math.abs(n[1]-y)*z>h/2+14)continue
     ctx.fillStyle=+k===selectedId?'#7dede2':on?'#ffdb93':'#606677'
     ctx.beginPath();ctx.arc(n[0],n[1],(Math.min(7,Math.max(on?3:1.6,36*z))+n[5]*1.6)/z,0,Math.PI*2);ctx.fill()
    }
   }
  }
  function fit(asc=false){
   if(!cvs.clientWidth)return;w=cvs.clientWidth;h=cvs.clientHeight;cvs.width=w*2;cvs.height=h*2
   const a=[...active].map(id=>db[id]).filter(n=>asc!==true||n[6]),range=i=>{const v=a.map(n=>n[i]);return [Math.min(...v),Math.max(...v)]}
   const [l,r]=range(0),[t,b]=range(1);x=(l+r)/2;y=(t+b)/2;z=Math.min(w/(r-l+900),h/(b-t+900),.25);paint()
  }
  function info(id){return ({dex:'+5 ловкости',str:'+5 силы',int:'+5 интеллекта'})[spec.changes[id]]||db[id][3]}
  function select(id,focus){
   selectedId=id;const n=db[id]
   if(focus){x=n[0];y=n[1];z=Math.max(z,.22)}
   $('detail110').textContent=n[2]+' · '+id+' · '+(active.has(id)?'Взято':'Вне билда')+'  '+info(id);paint()
  }
  function zoom(f,a=w/2,b=h/2){const old=z;z=Math.min(.8,Math.max(.006,z*f));x+=(a-w/2)*(1/old-1/z);y+=(b-h/2)*(1/old-1/z);paint()}
  $('plus110').onclick=()=>zoom(1.5);$('minus110').onclick=()=>zoom(1/1.5);$('reset110').onclick=fit
  cvs.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?.82:1.22,e.offsetX,e.offsetY)}
  cvs.onpointerdown=e=>{cvs.setPointerCapture(e.pointerId);drag=[e.offsetX,e.offsetY,x,y]}
  cvs.onpointermove=e=>{if(drag){x=drag[2]-(e.offsetX-drag[0])/z;y=drag[3]-(e.offsetY-drag[1])/z;paint()}}
  cvs.onpointercancel=()=>drag=null
  cvs.onpointerup=e=>{
   if(!drag)return
   const dist=Math.hypot(drag[0]-e.offsetX,drag[1]-e.offsetY);drag=null;if(dist>5)return
   let best=16,id
   for(const [k,n] of Object.entries(db)){const d=Math.hypot((n[0]-x)*z+w/2-e.offsetX,(n[1]-y)*z+h/2-e.offsetY);if(d<best){best=d;id=+k}}
   if(id)select(id,false)
  }
  $('search110').oninput=e=>{
   const q=e.target.value.toLowerCase().trim(),hits=$('hits110');hits.replaceChildren();if(!q)return
   for(const id of new Set([...active,...Object.keys(db).map(Number)])){
    if((db[id][2]+' '+info(id)+' '+id).toLowerCase().includes(q))hits.append(button((active.has(id)?'◆ ':'')+db[id][2]+' · '+id,()=>select(id,true)))
    if(hits.children.length===18)break
   }
   if(!hits.children.length)hits.textContent='Нет совпадений. Попробуй английское название.'
  }
  function change(i){
   spec=build.specs[i];selectedId=null;active=new Set(spec.ids.filter(id=>db[id]))
   $('hits110').replaceChildren();$('search110').value='';$('detail110').textContent=''
   const valid=spec.version==='1_0'&&active.size>0
   for(const a of [cvs,$('search110'),$('plus110'),$('minus110'),$('reset110')])a.hidden=!valid
   cvs.style.display=valid?'block':'none'
   $('count110').textContent=valid?'1.0  ·  Показано '+active.size+' из '+spec.ids.length+' узлов билда. Перетаскивай карту, нажми узел для описания.':'Для дерева '+(spec.version||'без версии')+' нет совместимой карты или узлов. Поддерживается 1.0.'
   $('asc110').hidden=!valid||![...active].some(id=>db[id][6])
   $('asc110').onclick=()=>fit(true)
   if(valid)fit()
  }
  const i=build.specs[build.activeSpec-1]?build.activeSpec-1:0
  options(boxArg?'spec121':'spec110',build.specs.map((s,j)=>s.title||'Дерево '+(j+1)),i,change);change(i)
  const resize=new ResizeObserver(()=>{if(cvs.clientWidth&&cvs.clientWidth!==w)fit()});resize.observe(cvs)
  box.cleanup?.();box.cleanup=()=>resize.disconnect()
 }

 function options(id,labels,value,fn){
  const sel=$(id);sel.replaceChildren(...labels.map((s,i)=>new Option(s,i)));sel.value=value;sel.onchange=()=>fn(+sel.value);sel.hidden=!labels.length
 }
 function line(box,a,b){const r=el('div','');r.className='row70';r.append(el('span',a),el('b',b));box.append(r)}
 function defenses(){
  const box=$('res70');box.replaceChildren()
  let worst=0,tip='По выбранной цели дефицита стихий нет.'
  keys.forEach((k,i)=>{
   const n=c.stats[k+'Resist'],gap=c.goal-n
   line(box,resist[i],n==null?'—':n+'%'+(i<3&&gap>0?' · нужно +'+gap:''))
   if(n==null&&i<3&&!worst)tip='Для части стихий нет данных.'
   if(i<3&&gap>worst){tip='В первую очередь ищи сопротивление '+['огню','холоду','молнии'][i]+' · не хватает '+gap+' п. п.';worst=gap}
  })
  $('tip70').textContent=tip
 }
 function activeItems(){
  const set=c.sets[c.set].weapon
  return gear.filter(g=>!g.slot.startsWith('Weapon')||(g.slot.endsWith(' Swap')?'2':g.slot.match(/ Set (\d+)$/)?.[1]||'1')===set)
 }
 function levelSources(){
  return activeItems().filter(g=>!/^Charm|^Flask/.test(g.slot)).flatMap(g=>parse44(clean(g.raw)).gems.filter(x=>x.known).map(x=>({...x,slot:g.slot})))
 }
 function baseLevel(){
  const tags=c.tags[c.skill]||[]
  return (c.groups[c.skill]?.gems[0]?.level||0)+levelSources().filter(x=>x.tags.every(t=>tags.includes(t))).reduce((n,x)=>n+x.n,0)
 }
 function levels(){
  const box=$('levels70'),group=c.groups[c.skill],mods=levelSources(),tags=c.tags[c.skill]||[]
  box.hidden=!group||!mods.length;box.replaceChildren();if(box.hidden)return
  const g=group.gems[0]
  box.append(el('h3',g.name+' · уровень с экипировкой'),el('small','Отметь теги камня. Учтены только распознанные бонусы вещей выбранного комплекта.'))
  if(group.sets.length&&!group.sets.includes(+c.sets[c.set].weapon))box.append(el('p','Это умение отключено для выбранного комплекта оружия в PoB.'))
  const wrap=el('div','');wrap.className='line45';box.append(wrap)
  for(const [t] of tags61)if(mods.some(g=>g.tags.includes(t))){
   const b=button(t,()=>{c.tags[c.skill]=tags.includes(t)?tags.filter(x=>x!==t):[...tags,t];save();levels();compare()})
   b.setAttribute('aria-pressed',String(tags.includes(t)));wrap.append(b)
  }
  for(const g of mods)line(box,label(g.slot)+' · '+(g.tags.join(' + ')||'Все'),(g.tags.every(t=>tags.includes(t))?'Учтено ':'')+signed(g.n))
  line(box,'База → с выбранными бонусами',g.level+' → '+baseLevel())
 }
 function render(){
  c=data.list[data.pos];$('export110').hidden=!originals.has(c);$('body70').hidden=$('delete70').hidden=!c
  options('who70',data.list.map((x,i)=>(i+1)+' · '+x.name+' · '+x.level),data.pos,i=>{data.pos=i;save();tab=0;render()})
  if(!c){$('import70').open=true;return}
  $('import70').open=false
  const set=c.sets[c.set];gear=set.gear
  options('set70',c.sets.map(x=>x.title+(x.active?' · PoB':'')),c.set,i=>{c.set=i;save();render()})
  options('skill70',c.groups.map(g=>g.gems[0].name+' · ур. '+g.gems[0].level),c.skill,i=>{c.skill=i;save();levels();compare()})
  $('class70').textContent=c.title+' · ур. '+c.level
  $('stats70').replaceChildren()
  for(const [key,name] of attrStats){const cell=el('div','');cell.append(el('small',name),el('strong',num(c.stats[key])));$('stats70').append(cell)}
  $('info70').textContent=[c.league,'Оружие · комплект '+set.weapon,'Показатели зафиксированы при экспорте PoB. Переключение комплекта или умения не пересчитывает их.'].filter(Boolean).join('  /  ')
  $('goal70').value=c.goal;$('wallet70').value=c.wallet;$('ilvl70').value=c.ilvl
  $('gems70').replaceChildren()
  for(const g of c.groups){
   const row=el('details',''),head=el('summary',g.gems[0].name+' · '+g.gems[0].level+' ур.'+(g.main?' · основная группа':''))
   row.append(head,el('p',g.gems.map(x=>x.name+' ('+x.level+')').join('  /  ')),el('small','Комплекты оружия · '+(g.sets.join(', ')||'не указаны')));$('gems70').append(row)
  }
  $('gear70').replaceChildren()
  gear.forEach((g,i)=>{
   const b=button('',()=>{choose(i);open(1);$('tabs70').scrollIntoView({block:'start'})})
   b.append(el('small',label(g.slot)),el('strong',g.title),el('span',g.base===g.title?'Сравнить →':g.base+' →'));$('gear70').append(b)
  })
  if(!gear.length)$('gear70').textContent='В этом комплекте нет предметов.'
  options('slot70',gear.map(g=>label(g.slot)+' · '+g.title),0,choose)
  defenses();levels();choose(0);open(tab)
 }
 $('goal70').onchange=e=>{c.goal=Math.max(0,Math.min(100,+e.target.value));e.target.value=c.goal;save();defenses();compare()}
 function choose(i){
  selected=gear[i];$('slot70').value=i;$('old70').textContent=selected?.raw||'Выбери комплект с экипировкой.'
  $('item70').value=$('cost70').value='';compare()
 }
 function clean(raw){
  return raw.split(/\r?\n/).filter(l=>!/^\s*(?:\{(?:variant|range|tags)[^}]*\}|.*(?:Bonded:|while | if |during |если |пока |при наличии))/i.test(l)).map(l=>l.replace(/^(?:\{(?:crafted|enchant|rune|implicit|fractured)\})+/gi,'')).join('\n')
 }
 const signed=n=>(n>0?'+':'')+num(n)
 function compare(){
  const text=$('item70').value.trim(),box=$('diff70'),tag=$('tag70')
  box.replaceChildren();tag.replaceChildren();$('verdict70').textContent=$('limits70').textContent=''
  $('add70').disabled=$('send70').disabled=!selected||!text
  if(!selected||!text)return
  const a=parse44(clean(selected.raw)),b=parse44(clean(text)),tags=c.tags[c.skill]||[]
  if(!Object.keys(b.metrics).length&&!b.gems.length&&!b.mods.length){
   $('add70').disabled=true;$('verdict70').textContent='Не удалось прочитать свойства. Скопируй предмет целиком через Ctrl+C.';return
  }
  const all=[...a.gems,...b.gems]
  if(all.length){
   tag.append(el('p','Теги умения · '+(c.groups[c.skill]?.gems[0].name||'свой выбор')))
   for(const [t] of tags61)if(all.some(g=>g.tags.includes(t))){
    const btn=button(t,()=>{c.tags[c.skill]=tags.includes(t)?tags.filter(x=>x!==t):[...tags,t];save();levels();compare()})
    btn.setAttribute('aria-pressed',String(tags.includes(t)));tag.append(btn)
   }
  }
  const sum=d=>d.gems.filter(g=>g.known&&g.tags.every(t=>tags.includes(t))).reduce((x,g)=>x+g.n,0)
  const level=sum(b)-sum(a),life=(b.metrics['Здоровье']||0)-(a.metrics['Здоровье']||0)
  let gap=0,changes=0
  const warnings=[]
  if(!/^(?:Rarity|Редкость)\s*:/im.test(text)||!b.names.length)warnings.push('Похоже, вставлен фрагмент предмета')
  if(!Object.keys(b.metrics).length&&!b.gems.length)warnings.push('Нет распознанных свойств замены')
  if(/^(?:Rarity: UNIQUE|Редкость: Уникальн)/im.test(selected.raw+'\n'+text))warnings.push('Уникальные эффекты требуют проверки')
  if(all.some(g=>g.known&&g.tags.length)&&!tags.length)warnings.push('Не выбраны теги умения')
  const current=c.sets[c.set],weapon=selected.slot.startsWith('Weapon'),weaponSet=selected.slot.endsWith(' Swap')?'2':selected.slot.match(/ Set (\d+)$/)?.[1]||'1'
  const active=current.active&&(!weapon||current.weapon===weaponSet)
  for(const [i,name] of resist.entries()){
   const field=name+', %',delta=(b.metrics[field]||0)-(a.metrics[field]||0)
   if(!delta)continue
   changes++
   const key=keys[i]+'Resist',base=c.stats[key]
   let detail=signed(delta)+' п. п.'
   if(active&&Number.isFinite(base)){
    const before=base+Math.max(0,c.stats[key+'OverCap']||0),after=before+delta
    detail=before+'% → '+after+'% ('+signed(delta)+')'
    if(i<3){
     gap+=Math.max(0,c.goal-before)-Math.max(0,c.goal-after)
     if(before>=c.goal&&after<c.goal)warnings.push(name+' ниже цели')
    }
   }
   line(box,name,detail)
  }
  if(life)line(box,'Плоский бонус к здоровью',signed(life))
  if(all.length)line(box,'Уровни по выбранным тегам',signed(sum(a))+' → '+signed(sum(b))+' ('+signed(level)+')')
  const dps=b.metrics['Всего DPS']-a.metrics['Всего DPS']
  if(Number.isFinite(dps))line(box,'DPS оружия',signed(dps))
  if(!active)warnings.push('Комплект отличается от активного в PoB. Показана разница свойств')
  if(all.some(g=>!g.known))warnings.push('Есть неучтённые бонусы уровней')
  const speed=raw=>[...clean(raw).matchAll(/^\+?(\d+)% (?:increased Movement Speed|повышени[ея] скорости передвижения|к скорости передвижения)/gim)].reduce((sum,m)=>sum+Number(m[1]),0)
  const movement=speed(text)-speed(selected.raw)
  if(movement)line(box,'Скорость передвижения',signed(movement)+'%')
  if(selected.slot==='Boots'&&movement<0)warnings.push('Потеря скорости передвижения')
  if(active&&level&&c.groups[c.skill]){
   const before=baseLevel()
   line(box,'Камень с бонусами вещей',before+' → '+(before+level))
  }
  const signs=[gap,level,life,dps,movement].filter(x=>Number.isFinite(x)&&x!==0)
  const up=signs.some(x=>x>0),down=signs.some(x=>x<0)
  const outcome=warnings.length?'Проверь вручную':up&&down?'Есть компромисс':up?'B лучше по учтённым свойствам':down?'Оставь A по учтённым свойствам':'Недостаточно различий для рекомендации'
  $('verdict70').textContent=outcome
  if(gap)line(box,'Нехватка стихийных сопротивлений',gap>0?'меньше на '+gap+' п. п.':'больше на '+(-gap)+' п. п.')
  $('limits70').textContent=[...warnings,'Сравнивай один и тот же слот. Учитываются распознанные сопротивления до цели, плоское здоровье, уровни выбранных умений и доступный DPS оружия. Это оценка без пересчёта дерева, уникальных эффектов и множителей.'].join('. ')
 }
 $('item70').oninput=compare
 $('send70').onclick=()=>{
  $('text440').value=clean(selected.raw);$('text441').value=clean($('item70').value)
  chosen61.clear();for(const t of c.tags[c.skill]||[])chosen61.add(t)
  $('base61').value=c.groups[c.skill]?.gems[0].level||18;go45(44);analyze()
 }
 $('add70').onclick=()=>{
  const cost=$('cost70')
  if(!Number.isFinite(cost.valueAsNumber)||cost.valueAsNumber<0){cost.focus();cost.placeholder='Введи цену';return}
  const text=$('item70').value.trim()
  c.cart.push({text,slot:selected.slot,set:c.set,title:parse44(text).names[0]||label(selected.slot),price:cost.valueAsNumber,unit:$('currency70').value,bought:false})
  save();open(2)
 }
 $('wallet70').oninput=e=>{c.wallet=Math.max(0,+e.target.value);save();cart()}
 $('market70').onclick=()=>go45(42)
 function cart(){
  const box=$('shopping70'),market=snapshot(),snap=exchange42.markets.get(c.league)||(c.league?null:market)
  let total=0,missing=0
  box.replaceChildren()
  c.cart.forEach((x,i)=>{
   const row=el('div',''),done=el('input',''),name=el('label','')
   done.type='checkbox';done.checked=x.bought;done.onchange=()=>{x.bought=done.checked;save();cart()}
   name.append(done,el('span',x.title+' · '+label(x.slot)));name.className='grow'
   const ex=x.price*rate(snap,x.unit)
   if(!x.bought){if(Number.isFinite(ex))total+=ex;else missing++}
   row.className='line45 buy70';row.append(name,el('b',num(x.price)+' '+x.unit),button('Сравнить',()=>{
    c.set=x.set;save();render();choose(gear.findIndex(g=>g.slot===x.slot));$('item70').value=x.text;$('cost70').value=x.price;$('currency70').value=x.unit;compare();open(1)
   }),button('Убрать',()=>{c.cart.splice(i,1);save();cart()}));box.append(row)
  })
  $('total70').textContent=!c.cart.length?'Добавь вариант со вкладки «Замена вещи».':missing?'Нет курса для '+missing+' поз. Проверь лигу на рынке.':'Осталось купить на '+num(total)+' ex · '+(total>c.wallet?'не хватает '+num(total-c.wallet):'останется '+num(c.wallet-total))+' ex'
  $('quote70').textContent='Отметь купленные вещи. Введи текущий остаток валюты. Цены предметов вводятся вручную. '+(snap?snap.league+' · '+new Date(snap.updated).toLocaleString('ru')+(exchange42.aged(snap)?' · устарело':''):'Нет снимка для '+(c.league||'выбранной лиги'))
 }
 document.addEventListener('rates41',()=>{if(c&&tab===2&&!page.hidden)cart()})
 const catalog=Object.keys(catalog13).filter(k=>catalog13[k].type===6&&!/["\r\n]/.test(k))
 const weaponTypes={Talisman:'Talismans',Quarterstaff:'Quarterstaves',Bow:'Bows',Wand:'Wands',Crossbow:'Crossbows',Sceptre:'Sceptres',Spear:'Spears',Dagger:'Daggers',Quiver:'Quivers'}
 let allowed=new Map()
 function filter(){
  $('profile70').textContent=$('profile').value
  const box=$('bases70');box.replaceChildren();allowed.clear()
  function option(key,title,condition){
   if(allowed.has(key))return
   allowed.set(key,condition)
   const input=el('input',''),l=el('label','')
   input.type='checkbox';input.checked=c.targets.includes(key)
   input.onchange=()=>{c.targets=c.targets.filter(x=>x!==key);if(input.checked)c.targets.push(key);save();preview()}
   l.append(input,el('span',title));box.append(l)
  }
  for(const item of gear){
   const k=catalog.find(n=>item.base===n||item.base==='Runeforged '+n)
   if(k)option('b'+k,'База · '+k,'BaseType == "'+k+'"')
   const type=cls[item.slot]||(item.slot.startsWith('Weapon')&&weaponTypes[item.base.split(' ').at(-1)])
   if(type)option('c'+type,'Класс · '+type,'Class == "'+type+'"')
  }
  preview()
 }
 function preview(){
  const rules=c.targets.filter(k=>allowed.has(k)).sort((a,b)=>a[0].localeCompare(b[0])).map(k=>'Show # HB70 gear\n\t'+allowed.get(k)+'\n\tRarity Rare\n\tItemLevel >= '+c.ilvl+'\n\tSetFontSize 42\n\tSetBorderColor 125 224 211 255\n\tSetTextColor 230 255 247 255\n\tSetBackgroundColor 9 31 32 230').join('\n\n')
  $('rules70').textContent=rules||'Выбери базу или класс из комплекта. Для неизвестных баз доступен только распознанный класс.'
  $('export70').disabled=!rules;return rules
 }
 $('reset70').onclick=()=>{c.targets=[];save();filter()}
 $('ilvl70').onchange=e=>{c.ilvl=Math.min(100,Math.max(1,Math.trunc(+e.target.value)));e.target.value=c.ilvl;save();preview()}
 $('export70').onclick=async e=>{
  const b=e.currentTarget,rules=preview();b.disabled=true
  try{await exportGear70(rules);msg('')}catch(e){msg(e.message);$('msg70').scrollIntoView()}finally{b.disabled=false}
 }
 let ready=false
 return ()=>{if(!ready){render();ready=true}else open(tab)}
}
