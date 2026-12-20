;(()=>{
const specials={divine:'Divine Orb',vaal:'Vaal Orb',regal:'Regal Orb'}
const name=k=>specials[k]||rawName(k)
const exact=[...Object.keys(specials),...keys.filter(isItem)]
let cachedBase,cache12;const fileBlocks=()=>{if(nine.base===cachedBase)return cache12;cachedBase=nine.base;return cache12=nine.base.split(/(?=^(?:Show|Hide|Minimal|Import)\b)/m)}
const match=(b,k)=>/^Show\b/.test(b)&&!/^\s*Continue\b/m.test(b)&&b.match(/^[ \t]*BaseType[ \t]+==[ \t]+[^#\r\n]*/m)?.[0].includes('"'+name(k)+'"')
function info(){
 window.syncProfile14?.()
 $('source9').textContent=nine.base?nine.file+' · '+nine.over.length+' правок':'Встроенный фильтр'
 $('override9').hidden=!nine.base
 $('override9').disabled=!nine.base||![...chosen10].some(k=>exact.includes(k)&&fileBlocks().some(b=>match(b,k)))
 $('override9').title='Применить настройки выбранного предмета к совпавшим правилам'
 $('why9').textContent=!nine.base?'':$('override9').disabled?'Выбери отдельный предмет. Поддерживаются правила Show с BaseType == без Continue.':'В ZIP попадут только отмеченные правки. Оформление в окне настройки показано по встроенному образцу.'
 $('override9').textContent=nine.over.includes(cur)?'✓ Применять к .filter':'Применять к .filter'
 $('baseOff').hidden=!nine.base
 $('safeFlag').textContent=nine.safe?'Эфир · только проверенные MP3':''
}
window.info9=info
$('override9').onclick=()=>{let bs=fileBlocks(),targets=[...chosen10].filter(k=>exact.includes(k)&&bs.some(b=>match(b,k)));if(!targets.length)return
 const remove=targets.every(k=>nine.over.includes(k))
 nine.over=remove?nine.over.filter(k=>!targets.includes(k)):[...new Set([...nine.over,...targets])]
 $('msg').textContent=(remove?'Снято · ':'Применено · ')+targets.length+' / '+chosen10.size
 update9();info()}
$('baseOff').onclick=()=>{nine.base=nine.file='';nine.over=[];update9();info()}
$('baseIn').onchange=async e=>{
 try{
 const f=e.target.files[0];if(f.size>6e6)throw Error()
 const txt=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer())
 if(!/^(Show|Hide|Minimal)\b/m.test(txt)||txt.includes('\0'))throw Error()
 nine.base=txt;nine.file=f.name;nine.over=[];update9();info()
 const bs=fileBlocks(),n=exact.filter(k=>bs.some(b=>match(b,k))).length
 $('msg').textContent='Совпадений по BaseType == · '+n+'. Выбери предмет и нажми «Применять к .filter». Остальные правила сохранятся. Внешние звуки и Import нужно перенести отдельно.'
 }catch{alert('Нужен текстовый .filter UTF-8 до 6 МБ с правилами Show или Hide.')}finally{e.target.value=''}
}
function repair181(text){
 const names={'Crimson Copper':'Sanguar Resin','Crimson Leather':'Sanguar Thread','Crimson Silver':'Sanguar Oil'}
 let count=0
 const result=text.replace(/^[ \t]*BaseType\b[^#\r\n]*/gm,line=>line.replace(/"([^"\r\n]*)"/g,(token,n)=>{
 if(!Object.hasOwn(names,n))return token
 count++
 return '"'+names[n]+'"'
 }))
 return {result,count}
}
function strictName181(p){
 return nine.base?'Import':levels14[levelIndex14(loot13[p]?.strict)][1].replaceAll(' ','-')
}
window.exportGear70=async rules=>{
 if(nine.base)throw Error('Для персональной копии выбери встроенный профиль.')
 const p=$('profile').value,{s,files,warnings}=compile(p,true)
 if(warnings.length&&!confirm(warnings.join('\n')+'\nПродолжить?'))return
 for(const path of Object.keys(files))files[path]=await file12(files[path])
 files['HB70-'+p+'-Gear.filter']=E.encode(rules.replace(/\n/g,'\r\n')+'\r\n\r\n'+s)
 dl('HB70-'+p+'-Gear.zip',zip(files))
}
function compile(p,pack=false){
 const files={},warnings=new Set()
 if(nine.safe&&nine.base&&/^\s*CustomAlertSound/m.test(nine.base))warnings.add('Внимание! Во внешнем фильтре есть собственные звуки вне режима эфира.')
 if(nine.base&&/^\s*CustomAlertSound(?:Optional)?[ \t]+"[^".]+"[ \t]/m.test(nine.base))warnings.add('Проверь исходный CustomAlertSound — найдено имя без расширения.')
 for(let k of keys)if(cfg[k].a.some(x=>!Object.hasOwn(D.a,x)))throw Error('Отсутствует запись для '+D.g[k][0])
 function sound(k,pool){
 const c=cfg[k],fallback=!pool&&!nine.base&&!c.mute&&!c.a.length&&window.tierAudio17?.(p,k)
 const ids=(pool||(fallback?[fallback]:c.a)).filter(allowed)
 if(!ids.length)return ''
 if(ids.length>8||!Number.isInteger(c.v)||c.v<1||c.v>300)throw Error('Проверь громкость и число записей')
 const paths=ids.map(x=>{if(!D.a[x]||!/^\w+$/.test(x))throw Error('Не найден MP3');let path='HB70/'+x+'.mp3';if(pack)files[path]??=D.a[x];return path})
 return 'CustomAlertSoundOptional "'+paths.join(';')+'" '+c.v
 }
 let s
 if(!nine.base){
 const budget=stackPlan20(p)
 if(budget.stale||loot13[p]?.auto20&&!budget.updated)warnings.add('Нет свежего снимка цен. Автоцена отключена до обновления и применения снимка.')
 if(budget.manual&&loot13[p]?.auto20)warnings.add('Ручной минимум в экономике отключил автоцену.')
 for(const w of window.marketWarn16?.(p)||[])warnings.add(w)
 const thresholds=new Map(keys.filter(k=>!loot13[p]?.vis?.[k]&&!cfg[k].mute&&cfg[k].limits?.length).map(k=>[name(k),k]))
 s=dress(p).split('\n\n').flatMap(b=>{
 if(!thresholds.size||!/^Show\b/.test(b)||/^\s*StackSize\b/m.test(b))return [b]
 const key=thresholds.get(b.match(/^[ \t]*BaseType == "([^"]+)"[ \t]*$/m)?.[1])
 if(!key)return [b]
 const copies=cfg[key].limits.slice().sort((x,y)=>y.n-x.n).map(({n,id})=>{
 let a=sound(key,[id]);if(!a)return ''
 return b.replace(/^(Show[^\n]*)/,'$1\n\tStackSize >= '+n).replace(/@\w+@/g,'').replace(/^[ \t]*PlayAlertSound(?:Positional)?\b.*$/gm,'').trimEnd()+'\n\t'+a
 }).filter(Boolean)
 return [...copies,b]
 }).join('\n\n')
 const vis=loot13[p]?.vis||{}
 const hidden=Object.keys(vis).filter(k=>vis[k]==='hide'&&(cfg[k].a.length||cfg[k].limits?.length))
 if(hidden.length)warnings.add('Скрыты предметы с назначенными звуками ('+hidden.length+'). Например, '+hidden.slice(0,3).map(name).join(', ')+'. Их сигналы пропущены.')
 s=s.replace(/@(item\d+)@/g,(m,k)=>vis[k]?'':m).replace(/HELLBOUND  +4\.0/g,'HELLBOUND v2.5')
 s=lootRules13(p,s,sound).replace(/@(\w+)@/g,(_,k)=>sound(k)).replace(/\n/g,'\r\n')
 }else{
 const nl=nine.base.includes('\r\n')?'\r\n':'\n'
 if(/^\s*(?:Import|CustomAlertSound)/m.test(nine.base))warnings.add('Исходник содержит внешние ссылки. Сохрани его дополнительные файлы рядом. Режим эфира не проверяет исходные звуки.')
 s=fileBlocks().map(b=>{
 let extra=''
 for(const k of nine.over)if(match(b,k)){
 let x=b.trimEnd().replace(/\r\n/g,'\n').replace(/^[ \t]*BaseType[ \t]+==[^\n]*/m,'\tBaseType == "'+name(k)+'"')
 let a=sound(k)
 if(cfg[k].mute||a)x=x.replace(/^[ \t]*CustomAlertSound(?:Optional)?\b.*$/gm,'')
 if(cfg[k].mute)x=x.replace(/^[ \t]*PlayAlertSound(?:Positional)?\b.*$/gm,'')
 x=window.applyLook(x,styles[k])
 extra+='# HELLBOUND · '+name(k)+nl+(x+(a?'\n\t'+a:'')).replace(/\n/g,nl)+nl+nl
 }
 return extra+b
 }).join('')
 const patched=repair181(s)
 if(patched.count){
 s=patched.result
 warnings.add('Патч 1.0.0c · заменено названий в BaseType — '+patched.count+'. Исходный файл на диске сохранён.')
 }else if(!nine.over.length)warnings.add('Внешняя база без назначенных правок. Будет выгружен исходный фильтр.')
 }
 if(!nine.base){
 const refs=new Set([...s.matchAll(/HB70\/\w+\.mp3/g)].map(x=>x[0]))
 for(const path of Object.keys(files))if(!refs.has(path))delete files[path]
 if(pack)for(const path of refs)if(!files[path])throw Error('Нет файла '+path)
 const unused=keys.filter(k=>!loot13[p]?.vis?.[k]&&!cfg[k].mute&&[...cfg[k].a,...(cfg[k].limits||[]).map(x=>x.id)].some(id=>!refs.has('HB70/'+id+'.mp3')))
 if(unused.length)warnings.add('Есть назначения без экспортируемого звука ('+unused.length+'). Проверь профиль, корзину и режим эфира. '+unused.slice(0,3).map(name).join(', '))
 }
 if(!s.trim()||!/^Show\b/m.test(s))throw Error('Нет правил Show')
 if(!nine.base&&/@\w+@/.test(s))throw Error('Неразобранный маркер')
 return {s,files,warnings:[...warnings]}
}
;(()=>{
 const dlg=$('audit21'),grid=$('grid21'),result=$('result21')
 const valid=k=>exact.includes(k)&&catalog13[name(k)]?.type!==6
 const defaults=['item4','item3','item2','item15','item6','item5','divine']
 let selected=[],tables=[],profile,active,chosen
 function index21(source){
 const map=new Map()
 let block
 source.split(/\r?\n/).forEach((line,i)=>{
 if(/^(Show|Hide|Minimal|Import)\b/.test(line))block={line:i+1,text:line,lines:[],names:[]}
 else if(block){
 const code=line.split('#')[0].trim()
 if(!code)return
 block.lines.push(code)
 if(/^BaseType\s+==\s+/.test(code))for(const [,n] of code.matchAll(/"([^"]+)"/g)){
 if(!map.has(n))map.set(n,[])
 map.get(n).push(block)
 }
 }
 })
 return map
 }
 function hit21(map,k,qty,area){
 for(const b of map.get(name(k))||[]){
 const src=b.lines.join('\n')
 if(!numberFits(src,'StackSize',qty)||!numberFits(src,'AreaLevel',area))continue
 const unknown=b.lines.some(x=>! /^(?:BaseType|Class|AreaLevel|StackSize|Set\w+|Disable\w+|Enable\w+|Play\w+|MinimapIcon|CustomAlertSound\w*)\b/.test(x))
 return {b,state:unknown?'unknown':b.text.startsWith('Show')?'show':b.text.startsWith('Hide')?'hide':'unknown'}
 }
 return {state:'unknown'}
 }
 function fill21(){
 const q=$('query21').value.toLowerCase().trim(),s=$('pick21')
 s.replaceChildren()
 for(const k of exact)if(valid(k)&&!selected.includes(k)&&(name(k)+' '+label10(k)).toLowerCase().includes(q))s.add(new Option(label10(k),k))
 $('add21').disabled=!s.value||selected.length>=16
 }
 function show21(k,i,hit,qty,area){
 const {b,state}=hit
 $('details21').hidden=false
 result.textContent=label10(k)+' × '+qty+' · '+levels14[i][1]+' · зона '+area
 $('cause21').textContent=!b?'Нет точного совпадения BaseType ==.':(state==='unknown'?'Есть дополнительные условия':explain15([b.text,...b.lines].join('\n')))+' · строка '+b.line
 $('code21').textContent=b?[b.text,...b.lines.map(x=>'    '+x)].join('\n'):''
 $('code21').hidden=!b
 $('details21').scrollIntoView({block:'nearest'})
 }
 function draw21(){
 const qty=clamp(Math.trunc(+$('qty21').value)||1,1,99999),area=clamp(Math.trunc(+$('zone21').value)||1,1,100)
 const summary=$('sample38');summary.replaceChildren()
 for(const [i,[,label]] of levels14.entries()){
 let show=0,hide=0,other=0
 for(const k of selected)for(const n of [1,2,3,5,9,17]){
 const state=hit21(tables[i],k,n,area).state
 if(state==='show')show++;else if(state==='hide')hide++;else other++
 }
 const b=el('button','')
 b.append(el('strong',label),el('small','✓ '+show+'   × '+hide+'   ? '+other))
 b.style.setProperty('--pct38',100*show/Math.max(1,show+hide+other)+'%')
 b.setAttribute('aria-pressed',String(i===chosen));b.onclick=()=>{chosen=i;draw21()}
 summary.append(b)
 }
 grid.replaceChildren();$('details21').hidden=true
 const head=grid.createTHead().insertRow()
 head.append(el('th','Предмет'))
 for(const [i,[key,label]] of levels14.entries()){
 const th=el('th',''),button=el('button',label)
 button.onclick=()=>{chosen=i;draw21()}
 button.setAttribute('aria-pressed',String(i===chosen));th.append(button);head.append(th)
 }
 const body=grid.createTBody()
 let hidden=0,different=0,unknown=0
 for(const k of selected){
 const row=body.insertRow(),th=el('th',''),remove=el('button','×')
 remove.title='Убрать из сравнения';remove.onclick=()=>{selected=selected.filter(x=>x!==k);draw21()}
 const item=el('div','');item.append(icon10(k),el('span',label10(k)),remove);th.append(item);row.append(th)
 const hits=tables.map(m=>hit21(m,k,qty,area))
 if(hits[chosen].state==='hide')hidden++
 if(hits[chosen].state==='unknown')unknown++
 if(hits[chosen].state!==hits[active].state)different++
 hits.forEach((hit,i)=>{
 const td=row.insertCell(),button=el('button',({unknown:'Уточнить',show:'Видно',hide:'Скрыто'})[hit.state])
 td.className=(i===chosen?'selected21 ':'')+hit.state
 button.onclick=()=>show21(k,i,hit,qty,area)
 button.title=hit.b?'Строка '+hit.b.line:'Нет точного правила'
 td.append(button)
 })
 }
 $('stats21').textContent=levels14[chosen][1]+' · скрыто '+hidden+' из '+selected.length+' · уточнить '+unknown+' · отличий от текущего режима '+different
 $('apply21').disabled=chosen===active
 $('apply21').textContent=chosen===active?'Текущий режим':'Применить '+levels14[chosen][1]
 fill21()
 }
 $('open21').onclick=()=>{
 if(nine.base)return alert('Для сравнения отключи импортированную базу в меню.')
 profile=$('profile').value
 const prev=loot13[profile]
 active=chosen=levelIndex14(prev?.strict)
 selected=[...new Set([...[...chosen10].filter(valid),...defaults])].slice(0,16)
 $('zone21').value=profile==='Campaign'?55:80;$('qty21').value=1;$('query21').value=''
 $('profile21').textContent=profile+' · сейчас '+levels14[active][1]
 try{
 tables=levels14.map(([strict])=>{
 loot13[profile]={vis:{},build:'all',...prev,strict}
 return index21(compile(profile).s)
 })
 }catch(e){return alert(e.message)}
 finally{if(prev)loot13[profile]=prev;else delete loot13[profile]}
 draw21();dlg.showModal()
 }
 $('query21').oninput=fill21
 $('add21').onclick=()=>{const k=$('pick21').value;if(k&&selected.length<16&&!selected.includes(k)){selected.push(k);$('query21').value='';draw21()}}
 $('qty21').oninput=$('zone21').oninput=draw21
 for(const id of ['zone21','qty21'])$(id).onchange=()=>{$(id).value=clamp(Math.trunc(+$(id).value)||1,1,+$(id).max)}
 $('reset21').onclick=()=>{selected=defaults.slice();$('query21').value='';draw21()}
 $('apply21').onclick=()=>{rule13(profile).strict=levels14[chosen][0];dlg.close();render();update9()}
 dlg.onclose=()=>{tables=[];grid.replaceChildren()}
})()

window.compile80=compile;window.previewFilter11=()=>compile($('profile').value).s;
window.profilePreview28=p=>compile(p).s
const known31=new Set(Object.keys(catalog13))
for(const source of Object.values(D.files))for(const line of source.match(/^[ \t]*BaseType\b[^#\r\n]*/gm)||[])for(const [,item] of line.matchAll(/"([^"]+)"/g))known31.add(item)
function scan31(s,files){
 const rows=[],seen=new Map(),missing=new Set(),unknown=new Set()
 const add=(type,line,text)=>rows.push({type,line,text})
 let cur
 function flush(){
 if(!cur||cur.skip)return
 const bounds=new Map()
 for(const c of cur.conditions){
  const m=c.match(/^(StackSize|ItemLevel|AreaLevel|Quality|Sockets|DropLevel)\s*(==|=|>=|<=|>|<)\s*(\d+)$/)
  if(!m)continue
  const [,key,op,v]=m,n=+v,b= bounds.get(key)||[key==='StackSize'?1:0,Infinity]
  if(!op.includes('<'))b[0]=Math.max(b[0],n+(op==='>'?1:0))
  if(!op.includes('>'))b[1]=Math.min(b[1],n-(op==='<'?1:0))
  bounds.set(key,b)
 }
 for(const [key,[lo,hi]] of bounds)if(lo>hi)add('Диапазон',cur.line,key+' · минимум '+lo+' больше максимума '+hi)
 const key=JSON.stringify(cur.conditions.sort()),prev=seen.get(key)
 if(!prev){seen.set(key,cur);return}
 const kind=prev.action!==cur.action?'Конфликт':prev.effects.join('\n')===cur.effects.join('\n')?'Дубликат':'Перекрытие'
 add(kind,cur.line,prev.action+' L'+prev.line+' → '+cur.action+' L'+cur.line+' · '+(cur.conditions.join(' / ')||'Все предметы').slice(0,280))
 }
 s.split(/\r?\n/).forEach((raw,i)=>{
 const line=i+1,t=raw.replace(/#.*$/,'').trim()
 if(!t)return
 if(/^(Show|Hide|Minimal|Import)\b/.test(t)){
 flush();cur=null
 if(t.startsWith('Import')){seen.clear();add('Import',line,t);return}
 cur={line,action:t,conditions:[],effects:[]};return
 }
 if(!cur)return
 if(/^Continue\b/.test(t)){cur.skip=true;return}
 if((t.match(/"/g)||[]).length%2)add('Кавычки',line,t.slice(0,125))
 if(/^BaseType\s*==/.test(t))for(const [,n] of t.matchAll(/"([^"]+)"/g)){
 if(!known31.has(n)&&!unknown.has(n)){unknown.add(n);add('Вне каталога',line,n)}
 }
 if(/^CustomAlertSound(?:Optional)?\s+/.test(t)){
 const src=t.match(/"([^"]+)"/)?.[1]||t.split(/\s+/)[1]
 for(const file of src.split(';').map(x=>x.trim().replaceAll('\\','/'))){
 if(!file||file==='None'||Object.hasOwn(files,file)||missing.has(file))continue
 missing.add(file);add('Вне ZIP',line,file)
 }
 }
 if(/^(?:Set\w+|Play\w+|MinimapIcon|CustomAlertSound\w*|Disable\w+|Enable\w+)\b/.test(t))cur.effects.push(t)
 else cur.conditions.push(t)
 })
 flush()
 return rows
}
const advice55={
 'Ошибка':[0,'Сборка остановилась. Проверь исходный файл и повтори анализ после исправления.'],
 'Диапазон':[0,'Условия одного блока несовместимы. Измени границы так, чтобы хотя бы одно целое значение подходило под обе.'],
 'Кавычки':[0,'Закрой парную кавычку в указанной строке. Проверь написание путей и названий предметов.'],
 'Конфликт':[0,'С одинаковыми условиями сработает первый блок. Сверь обе строки и уточни условия либо оставь нужное действие.'],
 'Ценный предмет':[0,'Проверь ручное скрытие предмета в редакторе. Если оно случайное, верни автоматическую видимость и проверь дроп в симуляторе.'],
 'Вне ZIP':[1,'Для звука нужен отдельный файл. Добавь его по указанному пути или выбери запись из библиотеки.'],
 'Перекрытие':[1,'Более ранний блок с теми же условиями задаёт другое оформление. Объедини нужные эффекты в первом блоке.'],
 'Вне каталога':[1,'Сверь английское название с предметом в игре. Новая база может отсутствовать в каталоге сайта.'],
 'Цены':[1,'Открой «Правила» → настройки экономики, обнови цены и примени свежий снимок к профилю. Проверь стопки в симуляторе.'],
 'Сборка':[1,'Сверь предупреждение с настройками профиля и повтори проверку перед скачиванием.'],
 'Import':[2,'Открой подключённый файл отдельно. Его содержимое не входит в анализ.'],
 'Исправлено':[2,'Замена уже внесена в экспорт. Проверь, что новое название соответствует задумке.'],
 'Дубликат':[2,'Оба блока дают один результат. Повтор можно убрать из исходника, если он не нужен для дальнейшего редактирования.']
}
function report31(){
 const box=$('issues31'),sel=$('type31')
 let list=[]
 try{
 const {s,files,warnings}=compile($('profile').value,true)
 list=scan31(s,files)
 if(nine.base)for(const [i,t] of nine.base.split(/\r?\n/).entries()){
 const {result,count}=repair181(t)
 if(count)list.push({line:i+1,type:'Исправлено',text:t.trim().slice(0,110)+' → '+result.trim().slice(0,110)})
 }
 const profile=$('profile').value,rule=loot13[profile],snap=snapshotMarket20(profile)
 if(!nine.base){
  if(rule?.auto20&&(!snap?.league||snap.stale))list.push({type:'Цены',text:snap?.league?'Для фильтрации стопок выбран устаревший снимок · '+snap.league:'Для стопок не применён снимок рынка'})
  for(const [k,mode] of Object.entries(rule?.vis||{})){
   if(mode==='hide'&&(['divine','item6','item11'].includes(k)||snap?.expensive(k)||snap?.quote(k)?.protect||snap?.quote(k)?.rank==='A'))list.push({type:'Ценный предмет',text:exchange42.name(k)+' · скрыт вручную'+(snap?.stale?' · оценка может устареть':'')})
  }
 }
 for(const text of warnings)if(!text.startsWith('Ценные предметы скрыты вручную:')||!list.some(x=>x.type==='Ценный предмет'))list.push({type:'Сборка',text})
 $('total31').textContent=[nine.base?nine.file:$('profile').value,'Show · '+(s.match(/^Show\b/gm)||[]).length,'Hide · '+(s.match(/^Hide\b/gm)||[]).length,'MP3 · '+Object.keys(files).length].join('　/　')
 }catch(e){list=[{type:'Ошибка',text:e.message}];$('total31').textContent='Не удалось собрать файл'}
 const levels=['Исправить','Проверить','К сведению'],advice=x=>advice55[x.type]||advice55['Сборка']
 list.sort((a,b)=>advice(a)[0]-advice(b)[0])
 const summary=$('summary55');summary.replaceChildren()
 let active=-1
 const filters=levels.map((name,i)=>{
  const count=list.filter(x=>advice(x)[0]===i).length
  const b=el('button',name+' · '+count);b.disabled=!count;b.dataset.level=i
  b.onclick=()=>{sel.value='';active=active===i?-1:i;draw()}
  summary.append(b);return b
 })
 const tip=el('p',list.length?'Раскрой замечание, чтобы узнать причину и способ исправления.':'Проверки пройдены. Перед игрой проверь нужные предметы в симуляторе.')
 summary.append(tip)
 $('get31').disabled=list.some(x=>x.type==='Ошибка')
 sel.replaceChildren(new Option('Все · '+list.length,''))
 for(const type of new Set(list.map(x=>x.type)))sel.add(new Option(type+' · '+list.filter(x=>x.type===type).length,type))
 const draw=()=>{
 box.replaceChildren()
 const q=$('find31').value.toLowerCase()
 filters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
 const filtered=list.filter(x=>(active===-1||advice(x)[0]===active)&&(!sel.value||sel.value===x.type)&&[x.line,x.type,x.text].join(' ').toLowerCase().includes(q))
 for(const x of filtered.slice(0,180)){
 const row=el('details',''),head=el('summary',''),[level,help]=advice(x)
 row.dataset.level=level;head.append(el('strong',x.type),el('code',x.line?'L'+x.line:'—'),el('span',x.text))
 row.append(head,el('p',levels[level]+' · '+help));box.append(row)
 if(box.childElementCount===1&&level===0)row.open=true
 }
 if(filtered.length>180)box.append(el('p','Первые 180 результатов. Уточни поиск.'))
 if(!filtered.length)box.append(el('p',list.length?'Нет совпадений':'Замечаний по этим проверкам нет.'))
 }
 $('find31').value='';$('find31').oninput=draw;sel.onchange=()=>{active=-1;draw()};draw()
 $('export31').onclick=()=>dl('HELLBOUND-Check-70.txt',new Blob([$('total31').textContent+'\n'+list.map(x=>[levels[advice(x)[0]],x.type,x.line||'-',x.text,advice(x)[1]].join(' · ')).join('\n')],{type:'text/plain;charset=utf-8'}))
 $('audit31').showModal()
}
let run40=0
$('scan40').onclick=async()=>{
 const dialog=$('all40'),run=++run40,out=$('cards40'),log=[],profiles=Object.keys(D.files)
 out.replaceChildren();$('log40').disabled=true;dialog.showModal()
 if(nine.base){$('progress40').textContent='Для импортированного файла смотри основной отчёт.';return}
 let count=0
 for(const p of profiles)for(const [strict,label] of levels14){
 if(!dialog.open||run!==run40)return
 const old=loot13[p],card=el('details','')
 let title=p+' · '+label,notes=[]
 try{
 loot13[p]={build:'all',vis:{},...old,strict}
 const {s,files,warnings}=compile(p,true)
 title+='　 '+[(s.match(/^Show\b/gm)||[]).length,(s.match(/^Hide\b/gm)||[]).length,Object.keys(files).length].join(' / ')
 notes=scan31(s,files).map(x=>[x.type,x.line,x.text].join(' · ')).concat(warnings)
 }catch(e){notes=['Ошибка · '+e.message]}
 finally{if(old)loot13[p]=old;else delete loot13[p]}
 count+=notes.length
 title+='　 '+(notes.length?'Замечаний · '+notes.length:'✓')
 card.append(el('summary',title),el('p',notes.slice(0,30).join('\n')||'Замечаний по этим проверкам нет.'))
 out.append(card);log.push([title,...notes].join('\n'))
 $('progress40').textContent='Проверено '+log.length+' / '+profiles.length*levels14.length+'　 ·　 Замечаний '+count
 await new Promise(r=>setTimeout(r,0))
 }
 if(run!==run40)return
 $('log40').disabled=false;$('log40').onclick=()=>dl('HELLBOUND-70.txt',new Blob([log.join('\n\n')],{type:'text/plain;charset=utf-8'}))
}
$('check15').onclick=report31
$('get31').onclick=()=>{$('audit31').close();$('save').click()}
$('save').onclick=async()=>{
 $('save').disabled=true;$('save').setAttribute('aria-busy','true')
 try{let p=$('profile').value,{s,files,warnings}=compile(p,true)
 const alerts31=scan31(s,files).filter(x=>['Диапазон','Конфликт','Вне ZIP','Кавычки','Вне каталога'].includes(x.type))
 if(alerts31.length)warnings.push('Проверь ZIP · '+alerts31.length+' замечаний. '+alerts31.slice(0,3).map(x=>x.type+' L'+x.line).join(', '))
 if(warnings.length&&!confirm(warnings.join('\n')+'\nПродолжить?'))return
 const backup35=window.autoBackup35?.()
 const entries=Object.entries(files)
 for(let i=0;i<entries.length;i+=4)await Promise.all(entries.slice(i,i+4).map(async ([path,src])=>{files[path]=await file12(src)}))
 const stem='HB70-'+(nine.base?'Import':p+'-'+strictName181(p))
 files[stem+'.filter']=E.encode(s);dl(stem+'.zip',zip(files));await backup35
 }catch(e){alert(e.message)}finally{$('save').disabled=false;$('save').removeAttribute('aria-busy')}
}
const dialog=$('sim9'),stage=$('ground9'),sounds=new Set(),timers=[]
let last=[],blocks=[],index=new Map(),lines27=new Map()
function silence(){for(let a of sounds)a.pause();sounds.clear();timers.forEach(clearTimeout);timers.length=0}
function load(){
 silence();blocks=compile($('profile').value).s.split(/(?=^(?:Show|Hide|Minimal|Import)\b)/m);index.clear();lines27.clear();let line=1
 for(const b of blocks){
 lines27.set(b,line);line+=b.split("\n").length-1
 if(!/^(Show|Hide)\b/.test(b)||/^\s*Continue\b/m.test(b))continue
 for(const [,n] of (b.match(/^[ \t]*BaseType[ \t]+==[^#\r\n]*/m)?.[0]||'').matchAll(/"([^"]+)"/g)){
 if(!index.has(n))index.set(n,[]);index.get(n).push(b)
 }}
}
function filter(){
 const q=$('simQ').value.toLowerCase().trim()
 $('simPick').replaceChildren()
 for(const k of exact)if(index.has(name(k))&&(name(k)+' '+D.g[k][0]).toLowerCase().includes(q))$('simPick').add(new Option(label10(k),k))
}
const numberFits=(block,field,n)=>[...block.matchAll(new RegExp('^[ \\t]*'+field+'[ \\t]*(==|!=|<=|>=|=|<|>)?[ \\t]*(\\d+)','gm'))].every(([,op,x])=>{
 x=+x
 switch(op){case '>=':return n>=x;case '<=':return n<=x;case '>':return n>x;case '<':return n<x;case '!=':return n!==x;default:return n===x}
})

function outcome15(choices,stack,area){
 const rare=$('rare15').value,ilvl=clamp(Math.trunc(val('ilvl15')),1,100)
 return choices?.find(b=>numberFits(b,'StackSize',stack)&&numberFits(b,'AreaLevel',area)&&numberFits(b,'ItemLevel',ilvl)&&(rare===''||numberFits(b.replace(/^([ \t]*Rarity\s*(?:[!=<>]+\s*)?)(Normal|Magic|Rare|Unique)\b/gm,(_,pre,r)=>pre+['Normal','Magic','Rare','Unique'].indexOf(r)),'Rarity',+rare)))
}
window.inspect17=k=>{
 const p=$('profile').value
 if(!exact.includes(k)){
 const b=nine.base?null:splitRules(p,k).find(b=>b.includes('@'+k+'@'))
 return {block:b&&applyLook(b,{...window.drop22.style(p,b,k),...styles[k]}),caption:b?'Пример для группы':'Выбери отдельный предмет'}
 }
 const area=p==='Campaign'?55:80
 const choices=compile(p).s.split(/(?=^(?:Show|Hide|Minimal|Import)\b)/m).filter(b=>/^(Show|Hide)\b/.test(b)&&!/^\s*Continue\b/m.test(b)&&b.match(/^[ \t]*BaseType[ \t]+==[^#\r\n]*/m)?.[0].includes('"'+name(k)+'"'))
 const block=outcome15(choices,1,area)
 const audio=block?.match(/CustomAlertSoundOptional\s+"[^"]*?\/(\w+)\.mp3/)?.[1]
 return {block,caption:(!block?'Нет точного правила':/^Hide/.test(block)?'Скрыт':audio&&D.m[audio]?label9(audio):'Пример')+' · 1 шт. · зона '+area}
}
function explain15(b){
 if(!b)return 'Нет точного совпадения для этих условий'
 const fields=b.split(/\r?\n/).map(v=>v.trim()).filter(l=>/^(StackSize|AreaLevel|ItemLevel|Rarity)\b/.test(l))
 const type=/^\w+ # HB70 (?:weapons|offhand|armour|abyss|breach|ritual|delirium|expedition|souls|runes|gems|essence|catalyst|currency|misc)\b/.test(b)?'категория':b.includes('HB70 stack')?'правило стопки':b.includes('HB70 market')?'цена стопки':b.includes('HB13 visibility')?'ручное правило':b.includes('HB14 strict')?'строгость профиля':'правило базы'
 return [b.startsWith('Hide')?'Скрыто':'Показано',type,...fields].join(' · ')
}
$('zone15').onchange=()=>{if($('zone15').value){$('area14').value=$('ilvl15').value=$('zone15').value;preview12()}}
$('boss15').onclick=()=>{
 const sample=pool=>pool[Math.floor(Math.random()*pool.length)]
 const gear=exact.filter(k=>index.has(name(k))&&catalog13[name(k)]?.type===6)
 const currency=['divine','item5','item6','item1','item2','regal','vaal'].filter(k=>index.has(name(k)))
 const pool=exact.filter(k=>index.has(name(k)))
 if(pool.length)run(Array.from({length:9},(_,i)=>sample((i<5?gear:currency).length?(i<5?gear:currency):pool)))
}
$('compare15').onclick=()=>{
 const box=$('matrix15'),key=$('simPick').value,p=$('profile').value,initial=loot13[p]
 if(!key||nine.base)return
 box.replaceChildren();box.hidden=false
 try{
 for(const [strict,label] of levels14){
  loot13[p]={build:'all',vis:{},...initial,strict}
  const matches=compile(p).s.split(/(?=^(?:Show|Hide|Minimal|Import)\b)/m).filter(b=>/^(Show|Hide)\b/.test(b)&&!/^\s*Continue\b/m.test(b)&&b.match(/^[ \t]*BaseType[ \t]+==[^#\r\n]*/m)?.[0].includes('"'+name(key)+'"'))
  const hit=outcome15(matches,val('stack11'),val('area14')),cell=el('div','')
  cell.append(el('small',label),el('strong',!hit?'Нет данных':hit.startsWith('Hide')?'Скрыто':'Видно'));cell.title=explain15(hit)
  if(strict===(initial?.strict||'regular'))cell.className='current15'
  box.append(cell)
 }
 }finally{if(initial)loot13[p]=initial;else delete loot13[p]}
}
const journal=$('log27'),cash=n=>+n.toPrecision(4)+' ex'
$('start27').onclick=()=>{
 const set=$('set27').value
 const pairs=({
 map:[['item4',5],['item6',2],['item5',1],['vaal',1],['item2',3],['regal',1],['item3',4],['divine',1]],
 stack:[1,2,3,4,5,8,9,12].map(n=>[$('simPick').value||'item4',n]),
 rich:[['divine',1],['item11',1],['item5',8],['item6',10]]
 })[set]||categories24.members[set==='ess'?'essence':set].slice(0,12).map(k=>[k,1])
 run(pairs)
}
$('ghost27').onchange=()=>run(last,true)
function audit27(k,qty,block,uncertain,amount){
 const d=el('details',''),s=el('summary',''),state=uncertain?'Неясно':/^Hide/.test(block)?'Скрыто':'Видно'
 d.className=uncertain?'unknown27':state==='Скрыто'?'hidden27':'shown27'
 s.append(el('b',state),el('span',qty+' × '+name(k)),el('strong',amount?cash(amount):'—'))
 d.append(s,el('pre',block?'Строка '+lines27.get(block)+' · '+explain15(block)+'\n'+block.trim():'Нет точного совпадения BaseType для заданных условий'))
 journal.append(d)
}
function run(items,preview=false){
 journal.replaceChildren()
 const data=snapshotMarket20($('profile').value)
 let worth=0,known=0,unknown=0,miss=0

 $('matrix15').hidden=true;$('reason15').textContent=items.length>1?'Тестовый набор · '+items.length:''

 silence();stage.replaceChildren();last=items
 let busy=[],overlap=0,alerts=0,actual=0,hidden=0,area=clamp(Math.trunc(val('area14')),1,100),stack=clamp(Math.trunc(val('stack11')),1,99999)
 $('stack11').value=stack;$('area14').value=area
 const fallback=stack
 items.forEach((item,i)=>{
 const [k,stack]=Array.isArray(item)?item:[item,fallback]
 const choices=index.get(name(k))
 const block=outcome15(choices,stack,area)
 const uncertain=!block||block.split(/\r?\n/).some(line=>{
 const l=line.split('#')[0].trim()
 return l&&(!/^(?:Show|Hide|BaseType|StackSize|AreaLevel|ItemLevel|Class|Rarity|Set\w+|Disable\w+|Enable\w+|Play\w+|MinimapIcon|CustomAlertSound\w*)\b/.test(l)||(/^Rarity\b/.test(l)&&!$('rare15').value))
 })
 const amount=data?.quote(k)?.v*stack
 audit27(k,stack,block,uncertain,amount)
 if(items.length===1)$('reason15').textContent=uncertain?'Нет точного результата · см. разбор':explain15(block)
 if(uncertain){unknown++;return}
 if(/^Hide\b/.test(block)){
 hidden++
 if($('ghost27').checked){const ghost=el('button',stack+' × '+label10(k));ghost.className='ghost27';ghost.title='Скрыто фильтром';ghost.onclick=()=>{const row=journal.children[i];$('journal27').open=row.open=true;row.scrollIntoView({block:'nearest'})};stage.append(ghost)}
 return
 }
 if(amount){known++;worth+=amount}else miss++
 let t=actual++*val('interval9')
 let b=el('button',''),rgba=(prop,base)=>{let v=block.match(new RegExp('^[ \\t]*'+prop+'[ \\t]+([0-9 \\t]+)','m'))?.[1].trim().split(/\s+/);return v?'rgba('+v.slice(0,3).join(',')+','+(v[3]||255)/255+')':base}
 const beam=block.match(/^[ \t]*PlayEffect\s+(\w+)/m)?.[1]
 if(beam&&CSS.supports('color',beam)){b.className='beam12';if(/PlayEffect[ \t]+\w+[ \t]+Temp\b/.test(block))b.classList.add('short22');b.style.setProperty('--beam',beam)}
 b.append(icon10(k),el('span',(stack>1?stack+' × ':'')+label10(k)))
 Object.assign(b.style,{color:rgba('SetTextColor','#fff'),background:rgba('SetBackgroundColor','#151515'),borderColor:rgba('SetBorderColor','#655'),fontSize:(+(block.match(/SetFontSize\s+(\d+)/)?.[1]||32)*.55)+'px'})
 b.onclick=()=>{dialog.close();$('editor').click();$('kind').value='all';$('itemQ').value=name(k);cur=k;window.clearQuick10?.();chosen10=new Set([k]);render();$('groups').querySelector('.on')?.scrollIntoView({block:'nearest'})}
 const a=block.match(/^[ \t]*CustomAlertSound(?:Optional)?[ \t]+"([^"]+)"(?:[ \t]+(\d+))?/m),pool=(a?.[1]||'').split(';').map(x=>x.match(/^HB70\/(\w+)\.mp3$/)?.[1]).filter(x=>x&&D.m[x]&&allowed(x))
 const id=pool[Math.floor(Math.random()*pool.length)]
 b.title=name(k)
 if(id){alerts++;if(busy.some(end=>end>t))overlap++;busy.push(t+D.m[id][2]*1000);b.title+=' · '+label9(id)}
 timers.push(setTimeout(()=>{
 stage.append(b)
 if(!preview&&id&&$('hear9').checked&&sounds.size<8){const a9=new Audio(media12(id));a9.volume=Math.min(1,+(a[2]??100)/300)*.72;sounds.add(a9);a9.onended=()=>sounds.delete(a9);a9.play().catch(()=>sounds.delete(a9))}
 },t))
 })
 $('worth27').textContent=known?'Видно ≈ '+cash(worth)+(miss?' · без цены '+miss:'')+(data.stale?' · старый снимок':''):actual?'Нет цен в профиле':''
 $('count27').textContent='Разбор дропа · '+items.length+'  /  видно '+actual+'  /  скрыто '+hidden+'  /  неясно '+unknown
 if(!actual&&!stage.childElementCount)stage.append(el('p',hidden?'Скрыто выбранными правилами лута':'Для этого предмета и уровня зоны нет точного правила Show'))
 $('stats9').replaceChildren()
 for(const [label,value] of [['Предметы',actual],['Скрыто',hidden],['Свои звуки',alerts],['Наложения',overlap]]){let x=el('div','');x.append(el('small',label),el('b',value));$('stats9').append(x)}
 $('again9').disabled=!items.length
}
function preview12(){run($('simPick').value?[$('simPick').value]:[],true)}
$('simOpen').onclick=()=>{
 stopBoard();$('player').pause()
 if(!$('area14')){const lab=el('label','Уровень зоны '),inp=document.createElement('input');inp.id='area14';inp.type='number';inp.min=1;inp.max=100;inp.style.width='5em';lab.append(inp);$('stack11').parentNode.after(lab)}
 $('area14').value=$('profile').value==='Campaign'?55:80
 $('compare15').disabled=!!nine.base;$('ilvl15').value=$('area14').value;$('zone15').value='';try{load()}catch(e){return alert(e.message)}
 $('simQ').value='';filter()
 if(exact.includes(cur)&&index.has(name(cur)))$('simPick').value=cur
 $('journal27').open=false
 $('simProfile12').textContent=nine.base?nine.file:$('profile').selectedOptions[0].textContent+' · '+$('strictQuick14').selectedOptions[0].textContent
 dialog.showModal();preview12()
}
$('simQ').oninput=()=>{filter();preview12()}
$('simPick').onchange=preview12
$('hear9').onchange=()=>{if(!$('hear9').checked){for(const a of sounds)a.pause();sounds.clear()}}
dialog.addEventListener('change',e=>{if(e.target.id==='area14')$('zone15').value='';if(['stack11','area14','rare15','ilvl15'].includes(e.target.id))preview12()})
$('one9').onclick=()=>{if($('simPick').value)run(Array(val('copies9')).fill($('simPick').value))}
$('jack9').onclick=()=>run(['divine','item11','item6','divine','item5'].filter(k=>index.has(name(k))))
$('many9').onclick=()=>{let a=exact.filter(k=>index.has(name(k)));run(a.length?Array.from({length:12},()=>a[Math.floor(Math.random()*a.length)]):[])}
$('again9').onclick=()=>run(last)
$('stop9').onclick=silence;dialog.onclose=()=>{silence();index.clear();lines27.clear();blocks=[]}
$('shuffle9').onclick=()=>{
 let pool=Object.keys(D.m).filter(allowed)
 if(!pool.length)return alert('Нет доступных звуков')
 for(const k of keys)if(cfg[k].a.length)cfg[k].a=[pool[Math.floor(Math.random()*pool.length)]]
 render();$('msg').textContent='Звуки перемешаны в активных назначениях · Ctrl+Z для отмены'
}
info()
})()
