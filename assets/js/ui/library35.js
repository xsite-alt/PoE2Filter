;(()=>{
const $hub=$('hub35'),page=$('page35'),info=$('msg35'),vault=window.vault35,tr=(a,b)=>en10()?b:a
let db,tab,revision=0,latest
const db35=()=>db??=new Promise((resolve,reject)=>{
 const req=indexedDB.open('hellbound-vault35',1)
 req.onupgradeneeded=()=>{const store=req.result.createObjectStore('history',{keyPath:'key'});store.createIndex('time','time')}
 req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result)
})
async function transaction(mode,fn){
 const base=await db35()
 return new Promise((resolve,reject)=>{
 const tx=base.transaction('history',mode),req=fn(tx.objectStore('history'))
 tx.oncomplete=()=>resolve(req?.result);tx.onabort=()=>reject(tx.error)
 })
}
async function list(){
 const items=[]
 await transaction('readonly',store=>{
 const req=store.index('time').openCursor(null,'prev')
 req.onsuccess=()=>{const c=req.result;if(!c)return;const {s,...entry}=c.value;items.push(entry);c.continue()}
 })
 return items
}
function snapshot35(){return {key:crypto.randomUUID?.()||String(Date.now()+Math.random()),time:Date.now(),project:vault.id(),name:local10.title(),s:local10.snapshot(),version:49}}
async function archive(label,auto=false){
 const entry=snapshot35()
 entry.auto=auto;entry.label=label.trim().slice(0,70)||entry.name;entry.profile=entry.s.p
 await transaction('readwrite',store=>{
 store.add(entry)
 if(auto){
 let n=0
 const req=store.index('time').openCursor(null,'prev')
 req.onsuccess=()=>{const c=req.result;if(!c)return;const v=c.value;if(v.auto&&v.project===entry.project&&++n>5)c.delete();c.continue()}
 }
 })
}
window.autoBackup35=async()=>{
 if(!read10('hb35.auto',true))return
 try{await archive('ZIP · '+local10.title(),true)}
 catch{$('msg').textContent=tr('Автокопия не сохранена. Проверь хранилище.','Backup failed. Check storage.')}
}
const byKey=async key=>{
 const entry=await transaction('readonly',s=>s.get(key))
 if(!entry)throw Error(tr('Копия больше недоступна','Backup unavailable'))
 return entry
}
const button=(title,fn,main=false)=>{
 const b=el('button',title);if(main)b.className='main'
 b.onclick=async()=>{b.disabled=true;info.textContent='';try{await fn()}catch(e){info.textContent=e.message||String(e)}finally{b.disabled=false}}
 return b
}
const title=s=>s.nine?.base?'Import':s.p+' · '+levels14[levelIndex14(s.loot?.[s.p]?.strict)][1]
const templates=[
 ['Первые акты','Early acts','Campaign','soft',null,'ember','item4'],
 ['Первые карты','First maps','Endgame','semi',null,'silver','item6'],
 ['Быстрые карты','Fast maps','Endgame','very',null,'frost','divine'],
 ['Базы для крафта','Crafting bases','Endgame','regular',null,'silver','item5'],
 ['Разлом','Breach','Endgame','strict','breach','eclipse'],
 ['Бездна','Abyss','Endgame','strict','abyss','frost'],
 ['Эссенции','Essences','Endgame','strict','essence','ember'],
 ['Делириум','Delirium','Endgame','strict','delirium','silver'],
 ['Руны и вставки','Runes and augments','Endgame','strict','runes','eclipse']]
async function create(s,label){
 await vault.create(s,label)
 $('diff35').close();$hub.close();$('editor').click();update9()
}
function presets(){
 const grid=el('div','');grid.id='packs35'
 page.append(el('p',tr('Каждый набор открывается в новом проекте со стандартными звуками. Для механик включён показ соответствующей категории.','Each preset creates a new project with default sounds. Focused categories are shown.')),grid)
 for(const [ru,en,p,strict,cat,theme,key] of templates){
 const label=tr(ru,en)
 function build(){
 const s=vault.base();s.p=p;s.nine.base='';s.nine.over=[];s.nine.file=''
 const r=s.loot[p]={strict,build:'all',vis:{},drop22:{theme,fx:'normal'}}
 if(cat)r.cats24={[cat]:{mode:'show',color:{ember:'#f8ad6f',silver:'#cee2ed',frost:'#76e3ff',eclipse:'#c998ff'}[theme]}}
 return s
 }
 const card=el('div',''),row=el('div','');row.className='row'
 const item=key||categories24.members[cat][0]
 card.style.setProperty('--tint35',drop22.paint('A',{theme,fx:'normal'}).border)
 card.append(icon10(item),el('strong',label),el('small',p+' · '+levels14[levelIndex14(strict)][1]),el('p',cat?tr('В приоритете · ','Priority · ')+categories24.members[cat].length:tr('Все классы','All classes')))
 row.append(button(tr('Сравнить','Compare'),()=>compare(local10.snapshot(),build(),local10.title(),label)),button(tr('Создать','Create'),()=>create(build(),label),true))
 card.append(row);grid.append(card)
 }
}
async function history(token){
 const rows=await list()
 if(token!==revision)return
 const tools=el('div',''),input=el('input',''),auto=el('input',''),lab=el('label','')
 tools.className='row';input.placeholder=tr('Название копии','Backup name');input.className='grow';input.maxLength=70;input.id='name35'
 auto.type='checkbox';auto.checked=read10('hb35.auto',true);auto.onchange=()=>write10('hb35.auto',auto.checked)
 lab.append(auto,document.createTextNode(tr(' При скачивании ZIP',' On ZIP export')))
 tools.append(input,button(tr('Сохранить копию','Save backup'),async()=>{await archive(input.value);show('history35')},true),lab)
 page.append(tools,el('p',tr('Локально в этом браузере. Последние 5 автокопий каждого проекта и все ручные. Перед очисткой браузера скачай JSON.','Local to this browser. Keeps five automatic backups per project and all manual ones. Export JSON before clearing storage.')))
 if(!rows.length){page.append(el('p',tr('Копий пока нет','No backups yet')));return}
 const source=el('select','');source.id='source35';source.add(new Option(tr('Текущий проект','Current project'),''))
 for(const r of rows)source.add(new Option(r.label+' · '+new Date(r.time).toLocaleString(),r.key))
 const from=el('label',tr('Сравнить с　','Compare from　'));from.append(source);page.append(from)
 for(const r of rows){
 const row=el('div',''),text=el('div','');row.className='row record35';text.className='grow'
 text.append(el('strong',r.label),el('small',r.name+' · '+r.profile+' · v'+r.version+' · '+new Date(r.time).toLocaleString()))
 row.append(text,button(tr('Сравнить','Compare'),async()=>{
 const a=source.value?await byKey(source.value):null,b=await byKey(r.key)
 compare(a?.s||local10.snapshot(),b.s,a?.label||local10.title(),b.label)
 }),button('JSON',async()=>{const data=await byKey(r.key);dl('HELLBOUND-'+r.time+'.json',new Blob([JSON.stringify({...data.s,name:r.label})],{type:'application/json'}))}),
 button(tr('Открыть копию','Open copy'),async()=>create((await byKey(r.key)).s,r.label+' · '+tr('копия','copy'))),
 button('×',async()=>{if(confirm(tr('Удалить только эту копию? ','Delete only this backup? ')+r.label)){await transaction('readwrite',s=>s.delete(r.key));show('history35')}}))
 row.lastChild.title=tr('Удалить','Delete');page.append(row)
 }
}
function compare(a,b,from,to){
 const lines=[],box=$('changes35'),filter=$('section35'),query=$('q35')
 const keysOf=(x,y)=>new Set([...Object.keys(x||{}),...Object.keys(y||{})])
 const labels={strict:tr('Строгость','Strictness'),build:tr('Билд','Build'),vis:tr('Видимость','Visibility'),drop22:tr('Стиль','Style'),cats24:tr('Категории','Categories'),auto20:tr('Стопки','Stacks'),min:tr('Минимум','Minimum'),manual:tr('Цены','Manual prices'),fixed:tr('Тиры','Tiers'),rows:tr('Рынок','Prices'),a:'MP3',v:tr('Громкость','Volume'),limits:tr('Пороги','Limits'),mute:tr('Без звука','Mute')}
 const keyName=k=>Object.hasOwn(labels,k)?labels[k]:keys.includes(k)?label10(k):k
 const format=v=>v==null?'—':typeof v==='string'?v:JSON.stringify(v)
 function diff(group,path,x,y){
 if(x===y)return
 if([x,y].every(z=>z==null||typeof z==='object'&&!Array.isArray(z))&&(x||y)){
 for(const k of keysOf(x,y))diff(group,[...path,keyName(k)],x?.[k],y?.[k])
 return
 }
 const pretty=v=>{
 if(path.at(-1)===labels.strict)return levels14[levelIndex14(v)][1]
 if(path.includes(labels.vis)&&v==null)return tr('По базе','Default')
 if(v==='show')return tr('Показать','Show')
 if(v==='hide')return tr('Скрыть','Hide')
 if(Array.isArray(v)&&path.at(-1)==='MP3')return v.map(k=>a.own?.[k]?.[0]?.[0]||b.own?.[k]?.[0]?.[0]||D.m[k]?.[0]||k).join(', ')||'—'
 return format(v)
 }
 if(format(x)!==format(y))lines.push([group,path.join(' / '),pretty(x),pretty(y)])
 }
 const rules=tr('Правила','Rules'),audio=tr('Звуки','Sounds')
 diff(rules,[tr('Профиль','Profile')],a.p,b.p)
 for(const p of Object.keys(D.files)){
 const defaults={strict:'regular',build:'all',vis:{},drop22:{theme:'ember',fx:'normal',custom:{}}}
 diff(rules,[p],{...defaults,...a.loot?.[p]},{...defaults,...b.loot?.[p]})
 }
 diff(audio,[],a.cfg,b.cfg);diff(audio,['MP3'],a.meta,b.meta)
 for(const k of keysOf(a.own,b.own)){
 const x=a.own?.[k],y=b.own?.[k]
 if(x?.[1]!==y?.[1])lines.push([audio,k,x?x[0][0]+' · MP3':'—',y?y[0][0]+' · MP3':'—'])
 }
 diff(tr('Оформление','Appearance'),[],a.styles,b.styles)
 diff(tr('Экономика','Economy'),[],a.market,b.market)
 diff(rules,['.filter'],{...a.nine,base:undefined},{...b.nine,base:undefined})
 if(a.nine?.base!==b.nine?.base)lines.push([rules,'.filter',a.nine?.file||'—',b.nine?.file+' · '+tr('изменён','changed')])
 $('desc35').textContent=from+' ('+title(a)+') → '+to+' ('+title(b)+')'
 filter.replaceChildren(new Option(tr('Все изменения','All changes'),''))
 for(const group of new Set(lines.map(x=>x[0])))filter.add(new Option(group,group))
 query.value=''
 function draw(){
 box.replaceChildren()
 const q=query.value.toLowerCase().trim(),selected=lines.filter(l=>(!filter.value||filter.value===l[0])&&l.join(' ').toLowerCase().includes(q))
 let n=0
 function append(){
 const end=Math.min(n+100,selected.length)
 while(n<end){
 const [group,path,x,y]=selected[n++],row=el('div','')
 row.append(el('small',group+' · '+path),el('span',x),el('i','→'),el('strong',y));box.append(row)
 }
 if(n<selected.length){const more=button(tr('Ещё','More'),()=>{more.remove();append()});box.append(more)}
 }
 append();box.scrollTop=0
 $('total35').textContent=tr('Изменения · ','Changes · ')+selected.length+' / '+lines.length
 if(!selected.length)box.append(el('p',lines.length?tr('Нет совпадений','No matches'):tr('Настройки совпадают','Settings match')))
 }
 query.oninput=filter.onchange=draw;draw()
 $('restore35').onclick=async()=>{$('restore35').disabled=true;try{await create(b,to+' · '+tr('копия','copy'))}catch(e){alert(e.message)}finally{$('restore35').disabled=false}}
 $('diff35').showModal()
}
async function check(){
 const url=new URL('assets/release.json',location.href)
 url.searchParams.set('ts',Date.now())
 const res=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(7000)})
 if(!res.ok)throw Error()
 const data=await res.json()
 if(!Number.isInteger(data.version)||data.version<1)throw Error()
 latest=data
 $('library35').classList.toggle('new35',latest.version>49)
 return data
}
async function updates(token){
 const status=el('h3',tr('Проверка обновлений…','Checking for updates…'))
 const changes=el('div','')
 page.append(status,changes,el('p',tr('Проверяется версия сайта и встроенных фильтров. После обновления скачай новый ZIP и установи его в игру.','Checks this site and its bundled filters. Download and install a fresh ZIP after updating.')))
 try{
 const data=await check()
 if(revision!==token)return
 status.textContent=data.version>49?tr('Доступна версия ','Available version ')+data.version:data.version===49?tr('Установлена актуальная версия 49 Beta','Version 49 Beta is current'):tr('На сервере более старая версия','Server version is older')
 if(data.version>49){
 changes.append(button(tr('Создать копию и обновить','Back up and reload'),async()=>{
 await archive('v49 · '+local10.title())
 const url=new URL(location.href);url.searchParams.set('release',data.version);location.replace(url)
 },true))
 }
 if(Array.isArray(data.changes))for(const text of data.changes.slice(0,10))if(typeof text==='string')changes.append(el('p',text.slice(0,220)))
 if(Array.isArray(data.history)&&data.history.length){
 const history=el('details',''), rows=el('ul','')
 history.append(el('summary',tr('История версий 21–49','Release history 21–49')),rows)
 for(const item of data.history.slice(0,40)){
 if(item&&Number.isInteger(item.version)&&typeof item.summary==='string')rows.append(el('li','v'+item.version+' · '+item.summary.slice(0,220)))
 }
 changes.append(history)
 }
 }catch{status.textContent=tr('Не удалось проверить обновления. Установлена v49 Beta.','Update check unavailable. Running v49 Beta.')}
 if(revision===token)page.append(button(tr('Проверить снова','Check again'),()=>show('updates35')))
}
async function show(next){
 tab=next;const token=++revision
 info.textContent='';page.replaceChildren();page.scrollTop=0
 for(const b of $('nav35').children)b.setAttribute('aria-pressed',String(b.id===tab))
 try{
 if(tab==='presets35')presets()
 else if(tab==='history35')await history(token)
 else await updates(token)
 }catch(e){info.textContent=e.message}
}
for(const b of $('nav35').children)b.onclick=()=>show(b.id)
$('library35').onclick=()=>{
 $('active35').textContent=local10.title()+'　/　'+title(local10.snapshot())
 $hub.showModal();show(latest?.version>49?'updates35':'presets35')
}
if(location.protocol.startsWith('http'))check().catch(()=>{})
})()
