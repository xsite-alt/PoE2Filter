function setup70({go45,parse44,tags61,fmt,rate,snapshot,chosen61,analyze}){
 const page=$('page49'),store='hb70.characters',num=x=>Number.isFinite(x)?fmt(+x.toFixed(2)):'—'
 const button=(title,fn)=>{const b=el('button',title);b.onclick=fn;return b}
 const start=button('Импорт PoB',()=>go45(49))
 $('intro30').querySelector('.row').append(start)
 $('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>Персонаж PoB</h3><p>Импортируй своего персонажа, сравни вещи, собери список покупок и скачай персональную копию фильтра.</p>')
 page.innerHTML=`<div class=line45><h2 class=grow>Персонаж PoB</h2><select id=who70 aria-label="Сохранённые персонажи"></select><button id=delete70>Удалить</button></div>
 <details class=box45 id=import70 open><summary>Импорт из Path of Building 2</summary><p>Выбери XML или вставь длинный код экспорта из PoB. Ссылки на сайты не поддерживаются. Сохранённые персонажи остаются в этом браузере.</p>
 <textarea id=code70 rows=3 placeholder="Код экспорта или XML" aria-label="Код PoB" maxlength=3000000></textarea>
 <div class=line45><input class=grow id=name70 maxlength=48 placeholder="Название персонажа (необязательно)"><button id=file70>Выбрать XML</button><input type=file hidden accept=".xml,.txt" id=xml70><button class=main id=read70>Импортировать</button></div></details>
 <p role=status id=msg70></p><div id=body70 hidden>
 <div class=box45><div class=line45><h3 id=class70 class=grow></h3><select id=set70 aria-label="Комплект экипировки"></select><select id=skill70 aria-label="Умение"></select></div>
 <div id=stats70></div><small id=info70></small></div>
 <nav id=tabs70 class=line45></nav>
 <div id=overview70><div id=levels70 class=box45></div><div class=split45><div class=box45><h3>Сопротивления</h3><div id=res70></div><p id=tip70></p><label>Цель для стихий, % <input type=number min=0 max=100 id=goal70></label><p><small>Значения из экспорта PoB. Цель можно изменить. Хаос показан отдельно.</small></p></div>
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
   if(/^[A-Za-z0-9]+$/.test(name)&&v&&Number.isFinite(+v))stats[name]=+v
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
  return {title,name:$('name70').value.trim()||title,level:+attr(b,'level')||1,league:attr(root.querySelector('Import'),'lastLeague'),stats,sets,groups,set:Math.max(0,sets.findIndex(s=>s.active)),skill:Math.max(0,groups.findIndex(g=>g.main)),goal:75,cart:[],wallet:0,targets:[],tags:{},ilvl:1}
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
   data.list.push(character);data.pos=data.list.length-1;msg('');save()
   $('code70').value=$('name70').value='';$('import70').open=false;tab=0;render()
  }catch(e){msg(e.message)}
 }
 $('file70').onclick=()=>$('xml70').click()
 $('xml70').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>3000000)return msg('Файл больше 3 МБ.');await load(await f.text())}
 $('read70').onclick=()=>load($('code70').value)
 $('delete70').onclick=()=>{if(c&&confirm('Удалить «'+c.name+'» и его план из браузера?')){data.list.splice(data.pos,1);data.pos=0;save();render()}}
 const tabs=['overview70','replace70','plan70','filter70']
 function open(i){
  tab=i;tabs.forEach((id,j)=>{$(id).hidden=i!==j;$('tabs70').children[j].setAttribute('aria-pressed',String(j===i))})
  if(i===2)cart()
  if(i===3)filter()
 }
 ;['Персонаж','Замена вещи','Покупки','Лутфильтр'].forEach((s,i)=>$('tabs70').append(button(s,()=>open(i))))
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
  c=data.list[data.pos];$('body70').hidden=$('delete70').hidden=!c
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
