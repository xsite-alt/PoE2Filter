function setup49({go45,db,steps,net,total,dur,fmt,date,save}){
const btn=(text,fn)=>{const b=el('button',text);b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){alert(e.message)}finally{b.disabled=false}};return b}
const txt=(x,n=3000)=>typeof x==='string'?x.slice(0,n):''
const safe=x=>txt(x,72).replace(/[^\p{L}\d _-]/gu,'_')||'HELLBOUND'
const store='hb.plans47',plans=read10(store,[]),focus=['Все свойства','Физические атаки','Стихийные атаки','Защита','Чары']
const fields={title:'Название',role:'Класс и восхождение',stats:'Приоритет характеристик',weapon:'Оружие и вторая рука',armour:'Шлем, нагрудник, перчатки и обувь',rings:'Кольца, пояс и амулет',gems:'Умения и камни поддержки',runes:'Руны и гнёзда',rotation:'Порядок кнопок · пачки и боссы',level:'Прокачка и переход в эндгейм'}
const presets=[
 {title:'Воин · физические удары',role:'Warrior',build:'warrior',focus:1,stats:'Физический DPS → скорость атаки → здоровье и сопротивления',weapon:'Сравни средний физический удар и скорость булав. Для тяжёлого удара проверь урон за один удар.',gems:'Основной удар → поддержка физического урона. Отдельно подготовь умение передвижения.',runes:'Оружие — физический урон. В броне закрой недостающие сопротивления.',rotation:'Пачки — удар по области. Босс — накопи оглушение, затем используй самый сильный удар в безопасное окно.'},
 {title:'Чародейка · молния',role:'Sorceress / Stormweaver',build:'caster',focus:4,stats:'Уровни чар молнии → скорость сотворения → мана → энергетический щит',weapon:'Жезл и фокус или посох. Сравни модификаторы чар, DPS атак оружия здесь не показатель.',gems:'Основное заклинание молнии, поддержка скорости сотворения и отдельное умение для одиночной цели.',rotation:'Держи дистанцию. На сильных врагов сначала наложи ослабление, затем применяй основное заклинание.'},
 {title:'Лучница · стихии',role:'Ranger',build:'bow',focus:2,stats:'Стихийный DPS → скорость атаки → меткость',weapon:'Лук со стихийным уроном и колчан с полезными свойствами атак.',gems:'Стрела для зачистки и отдельная связка для босса.',rotation:'Держи дистанцию, используй атаки по площади и переходи на одиночную цель против босса.'}
].map(p=>({armour:'Обувь — скорость передвижения. На броне проверь защиту и сопротивления.',rings:'Закрой требования к характеристикам и сопротивления.',runes:'Сначала восполни недостающие сопротивления.',level:'Перед картами проверь защиту, основное оружие и стоимость умений.',...p}))
function clean(p){
 if(!p||!txt(p.title,80).trim())throw Error('Укажи название билда.')
 const out={format:'HB47',build:[...$('build13').options].some(o=>o.value===p.build)?p.build:'all',focus:Number.isInteger(p.focus)&&focus[p.focus]?p.focus:0}
 for(const k in fields)out[k]=txt(p[k],k==='title'?80:1600)
 out.goals=Array.isArray(p.goals)?p.goals.slice(0,50).map(x=>({label:txt(x?.label,100),cost:typeof x?.cost==='number'&&x.cost>=0&&x.cost<=1e12?x.cost:0,done:x?.done===true})):[]
 return out
}
let plan=plans[0]||null
function persist(){localStorage.setItem(store,JSON.stringify(plans))}
function add(p){plan=clean(p);plans.unshift(plan);persist();go45(47)}
function share(kind,title,data){
 const dialog=el('dialog','');dialog.className='share49'
 dialog.innerHTML='<h2>Облачная копия</h2><p></p><input maxlength=80 placeholder="Название"><label><input type=checkbox> Опубликовать для всех</label><small></small><div class=line45></div>'
 dialog.querySelector('p').textContent=({plan:'Поля билда и список покупок. Привязка к персонажу останется локальной.',hideout:'Исходный .hideout и выбранный скриншот. Проверь, что на нём нет личных данных.',farm:'Стратегия, лига, время, число карт, общая добыча и расходы. Список вещей останется локальным.',route:'Режим, время и отмеченные этапы. Имя персонажа и заметки останутся локальными.'})[kind]
 const input=dialog.querySelector('input');input.value=title.slice(0,80)
 if(kind==='farm'||kind==='route'){
 const tip=el('textarea','');tip.placeholder=kind==='farm'?'Как повторить стратегию · необязательно':'Советы по прохождению · необязательно';tip.maxLength=1500;tip.oninput=()=>data.tips=tip.value;dialog.querySelector('small').before(tip)
 }
 dialog.lastChild.append(btn('Отмена',()=>dialog.close()),btn('Сохранить',async()=>{try{
 const ok=await post49(kind,input.value,data,dialog.querySelector('input[type=checkbox]').checked)
 if(ok){dialog.close();alert('Копия сохранена в разделе «Сообщество → Мои снимки».')}
 }catch(e){dialog.querySelector('small').textContent=e.message+' Проверь вход и SQL v49.'}}))
 document.body.append(dialog);dialog.onclose=()=>dialog.remove();dialog.showModal()
}
function editor(){
 const box=$('page47')
 box.innerHTML=`<div class=line45><h2 class=grow>Мои билды</h2><button id=import47>Импорт JSON</button><input id=file47 type=file hidden accept=".json"><button id=feed47>Сообщество ↗</button><button id=new47 class=main>+ Билд</button></div><div class=line45 id=presets47></div><p>Стартовые памятки можно редактировать. Проверь совместимость камней в игре.</p><div class=layout47><div id=list47></div><div id=form47 class=box45></div></div>`
 $('import47').onclick=()=>$('file47').click()
 $('file47').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>300000)throw Error();const p=JSON.parse(await f.text());if(p.format!=='HB47')throw Error();add(p)}catch{alert('Ожидается JSON билда HELLBOUND.')}e.target.value=''}
 $('feed47').onclick=()=>feed49('plan');$('new47').onclick=()=>add({title:'Мой билд '+(plans.length+1)})
 for(const p of presets)$('presets47').append(btn('+ '+p.title,()=>add(p)))
 const form=$('form47')
 if(!plan){form.textContent='Начни с готовой памятки выше или создай пустой билд. Изменения сохраняются в этом браузере.';return}
 let current
 for(const p of plans){const b=btn(p.title,()=>{plan=p;editor()});if(p===plan){current=b;b.className='on45'}$('list47').append(b)}
 const grid=el('div','');grid.className='grid47';form.append(grid)
 for(const [k,title] of Object.entries(fields)){
 const l=el('label',title),short=['title','role'].includes(k),input=el(short?'input':'textarea','')
 input.id=k+'47';input.autocomplete='off';input.value=plan[k];input.maxLength=k==='title'?80:1600
 input.oninput=()=>{plan[k]=input.value;if(k==='title')current.textContent=plan.title||'Без названия';persist()};l.append(input);grid.append(l)
 }
 const selects=el('div','');selects.className='line45';form.append(selects)
 function drop(title,key,opts){const l=el('label',title),sel=el('select','');for(const [v,t] of opts)sel.add(new Option(t,v));sel.value=plan[key]??'';sel.onchange=()=>{plan[key]=key==='focus'?+sel.value:sel.value;persist()};l.append(sel);selects.append(l)}
 drop('Кампания','character',[['','Без привязки'],...db().chars.map(c=>[c.name,c.name])])
 drop('Фильтр оружия','build',[...$('build13').options].map(o=>[o.value,o.text]))
 drop('Анализатор','focus',focus.map((x,i)=>[i,x]))
 const actions=el('div','');actions.className='line45'
 actions.append(btn('К персонажу',()=>{const i=db().chars.findIndex(c=>c.name===plan.character);if(i<0)throw Error('Сначала выбери персонажа кампании.');db().who=i;save();go45(45)}),btn('Сравнить предметы',()=>{$('focus44').selectedIndex=plan.focus;go45(44)}),btn('Применить к фильтру',()=>{
 if(nine.base)throw Error('Выбери встроенный фильтр.')
 if(confirm('Сменить приоритет оружия для '+$('profile').value+'? Слабое оружие других типов может скрываться.')){$('build13').value=plan.build;$('build13').onchange();$('editor').click()}
 }))
 form.append(actions,el('h3','Следующие улучшения'))
 const goals=el('div',''),summary=el('strong',''),line=el('div',''),name=el('input',''),cost=el('input','')
 line.className='line45';name.placeholder='Что купить';name.maxLength=100;cost.placeholder='Цена, ex';cost.type='number';cost.min=0
 function redraw(){
 goals.replaceChildren();summary.textContent='Осталось · '+fmt(plan.goals.reduce((n,x)=>n+(x.done?0:x.cost),0))+' ex'
 for(const [i,x] of plan.goals.entries()){const row=el('div',''),c=el('input','');c.type='checkbox';c.checked=x.done;row.className='line45';c.onchange=()=>{x.done=c.checked;persist();redraw()};row.append(c,el('span',x.label+' · '+fmt(x.cost)+' ex'),btn('×',()=>{plan.goals.splice(i,1);persist();redraw()}));goals.append(row)}
 }
 line.append(name,cost,btn('Добавить',()=>{const n=cost.valueAsNumber;if(!name.value.trim()||!(n>=0&&n<=1e12)||plan.goals.length>=50)throw Error('Нужны название и цена от нуля. До 50 покупок.');plan.goals.push({label:name.value,cost:n,done:false});name.value=cost.value='';persist();redraw()}))
 const foot=el('div','');foot.className='line45'
 foot.append(btn('Скачать JSON',()=>dl(safe(plan.title)+'.json',new Blob([JSON.stringify(clean(plan))]))),btn('В облако',()=>share('plan',plan.title,clean(plan))),btn('Удалить',()=>{if(confirm('Удалить локальную памятку?')){plans.splice(plans.indexOf(plan),1);plan=plans[0];persist();editor()}}))
 form.append(line,goals,summary,foot);redraw()
}
function inspect(raw){
 if(typeof raw!=='string'||raw.length>2200000)throw Error('Нужен файл .hideout до 2 МБ.')
 const source=raw.replace(/^\uFEFF/,'')
 const d=JSON.parse(source)
 if(!txt(d?.hideout_name).trim()||!Number.isInteger(d.hideout_hash)||!Number.isInteger(d.version)||!d.doodads||typeof d.doodads!=='object'||Array.isArray(d.doodads))throw Error('Не найдены версия, название, идентификатор или декорации.')
 // Re-key objects for validation only. The game uses repeated decoration names.
 let count=0
 const clone=JSON.parse(source.replace(/"(?:[^"\\]|\\.)*"\s*:\s*\{/g,k=>k.startsWith('"doodads"')?k:'"entry'+(++count)+'":{'))
 const items=Object.values(clone.doodads||{})
 if(!items.length||items.some(o=>!o||!['hash','x','y','r'].every(k=>Number.isFinite(o[k])&&Math.abs(o[k])<=1e12)))throw Error('Проверь координаты и идентификаторы декораций.')
 return {base:txt(d.hideout_name,120),count:items.length,items}
}
function layout(data){
 const {base,count}=inspect(data.raw)
 const image=typeof data.image==='string'&&data.image.length<=2100000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(data.image)?data.image:''
 return {format:'HB48',base,count,raw:data.raw,image,title:txt(data.title,80)||base}
}
function download(data){const x=layout(data);dl(safe(x.title)+'.hideout',new Blob([x.raw],{type:'application/octet-stream'}))}
let connection
function collection(method,value){
 return new Promise((ok,no)=>{
 const work=()=>{
 const tx=connection.transaction('gallery',method==='getAll'?'readonly':'readwrite'),table=tx.objectStore('gallery'),request=method==='getAll'?table.getAll():table[method](value)
 tx.oncomplete=()=>ok(request.result);tx.onabort=()=>no(Error('Не удалось записать коллекцию. Проверь свободное место.'))
 }
 if(connection)return work()
 const r=indexedDB.open('hb-hideouts48',1);r.onupgradeneeded=()=>r.result.createObjectStore('gallery',{keyPath:'id'})
 r.onerror=()=>no(Error('Локальная коллекция недоступна.'))
 r.onsuccess=()=>{connection=r.result;work()}
 })
}
async function keep(data){await collection('put',{...layout(data),id:crypto.randomUUID(),stamp:Date.now(),star:false})}
function preview(x){
 const wrap=el('div','');wrap.className='preview48'
 if(x.image){const img=el('img','');img.alt=x.title;img.loading='lazy';img.src=x.image;wrap.append(img)}
 else {
 const {items}=inspect(x.raw),canvas=el('canvas','');canvas.width=720;canvas.height=400
 const g=canvas.getContext('2d'),gold=getComputedStyle(document.body).getPropertyValue('--gold').trim()
 g.strokeStyle=gold;g.fillStyle=gold;g.globalAlpha=.13;g.beginPath()
 for(let j=-400;j<1120;j+=32){g.moveTo(j,0);g.lineTo(j-400,400);g.moveTo(j,0);g.lineTo(j+400,400)}
 g.stroke()
 const bounds=key=>items.reduce(([a,b],v)=>[Math.min(a,v[key]),Math.max(b,v[key])],[Infinity,-Infinity])
 const [left,right]=bounds('x'),[top,bottom]=bounds('y'),scale=Math.min(650/Math.max(1,right-left),330/Math.max(1,bottom-top))
 g.globalAlpha=.85;g.shadowColor=gold;g.shadowBlur=6
 for(const o of items){let x=360+(o.x-(left+right)/2)*scale,y=200+(o.y-(top+bottom)/2)*scale;g.fillRect(x-2,y-2,4,4)}
 canvas.title='Схема координат декораций';wrap.append(canvas,el('small','Расположение объектов · вид сверху'))
 }
 wrap.append(el('strong',x.title),el('small',x.base+' · объектов '+x.count))
 return wrap
}
async function gallery(){
 const box=$('page48')
 box.innerHTML=`<div class=line45><h2 class=grow>Убежища</h2><button id=public48>Публикации ↗</button><button id=new48 class=main>+ Убежище</button></div>
 <div id=upload48 class=box45 hidden><div class=line45><label>Название<input maxlength=80 id=title48 placeholder="Название коллекции"></label><label>Файл до 2 МБ<input id=raw48 type=file accept=".hideout"></label><label>Скриншот до 1,5 МБ · по желанию<input id=img48 type=file accept="image/jpeg,image/png,image/webp"></label></div><p id=info48></p><button id=keep48>Сохранить на устройстве</button></div>
 <div class=line45><input id=find48 type=search class=grow placeholder="Название или локация" autocomplete=off><select id=which48><option>Все мои</option><option>Избранное</option></select></div><p>Проверяется структура файла. Перед импортом в игру экспортируй текущее убежище для страховки.</p><div id=cards48></div>`
 $('public48').onclick=()=>feed49('hideout')
 $('new48').onclick=()=>$('upload48').hidden=!$('upload48').hidden
 const cards=$('cards48')
 let all=await collection('getAll')
 function render(){
 cards.replaceChildren()
 for(const x of all.sort((a,b)=>b.stamp-a.stamp)){
 if($('which48').selectedIndex&&!x.star||!(x.title+' '+x.base).toLowerCase().includes($('find48').value.trim().toLowerCase()))continue
 const d=el('div',''),actions=el('div','');d.className='box45';actions.className='line45'
 actions.append(btn(x.star?'★':'☆',async()=>{const next={...x,star:!x.star};await collection('put',next);x.star=next.star;render()}),btn('Скачать',()=>download(x)),btn('В облако',()=>share('hideout',x.title,layout(x))),btn('Удалить',async()=>{if(confirm('Удалить из коллекции на этом устройстве?')){await collection('delete',x.id);all=all.filter(v=>v!==x);render()}}))
 d.append(preview(x),actions);cards.append(d)
 }
 if(!cards.children.length)cards.textContent=all.length?'Нет совпадений.':'Загрузи свой .hideout или открой публикации сообщества.'
 }
 $('find48').oninput=$('which48').onchange=render;render()
 async function read(){
 const f=$('raw48').files[0]
 if(!f||!f.name.toLowerCase().endsWith('.hideout')||f.size>2000000)throw Error('Выбери .hideout до 2 МБ.')
 const raw=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(await f.arrayBuffer())
 return layout({title:$('title48').value.trim()||f.name.slice(0,-8),raw})
 }
 $('raw48').onchange=async()=>{try{const x=await read();$('info48').textContent=x.base+' · объектов '+x.count}catch(e){$('info48').textContent=e.message}}
 $('keep48').onclick=async e=>{
 const b=e.target;b.disabled=true
 try{
 const x=await read(),f=$('img48').files[0]
 if(f){
 if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>1500000)throw Error('Нужен PNG, WebP или JPEG до 1,5 МБ.')
 const test=await createImageBitmap(f);test.close()
 x.image=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)})
 }
 await keep(x);await gallery()
 }catch(err){$('info48').textContent=err.message}finally{b.disabled=false}
 }
}
const api={
 show(n){if(n===47)editor();else gallery().catch(e=>$('error45').textContent=e.message)},
 download,
 farm:r=>share('farm',r.title,{format:'HB49',league:r.league,ms:r.ms,maps:r.maps,gross:total(r),cost:r.cost,net:net(r)}),
 route:c=>share('route','Маршрут · Акт '+c.act,{format:'HB49',act:c.act,mode:c.mode,ms:c.ms+(c.start?Math.max(0,Date.now()-c.start):0),done:c.done}),
 async open(row,data,div){
 const old=div.querySelector('.details49');if(old){old.remove();return}
 const d=el('div','');d.className='details49'
 if(row.kind==='hideout'){const x=layout(data);d.append(preview(x),btn('В мою коллекцию',async()=>{await keep(x);go45(48)}))}
 if(row.kind==='plan'){
 const p=clean(data)
 for(const k in fields)if(p[k])d.append(el('strong',fields[k]),el('p',p[k]))
 for(const x of p.goals)d.append(el('p',x.label+' · '+fmt(x.cost)+' ex'))
 d.append(btn('Сохранить как новый билд',()=>add(p)))
 }
 if(row.kind==='farm'){
 const {ms,maps,cost,gross,league}=data
 if(![ms,maps,cost,gross].every(x=>Number.isFinite(x)&&x>=0))throw Error('Некорректные данные сессии.')
 d.append(el('p',[txt(league,90),dur(ms),maps+' карт','Лут '+fmt(gross)+' ex','Затраты '+fmt(cost)+' ex','Чистыми '+fmt(gross-cost)+' ex',ms>=60000?fmt((gross-cost)*36e5/ms)+' ex/ч':'Менее минуты'].join(' · ')))
 }
 if(row.kind==='route'){
 if(!Array.isArray(data.done)||!Number.isFinite(data.ms)||data.ms<0)throw Error('Некорректный маршрут.')
 const done=new Set(data.done);d.append(el('p','Время · '+dur(data.ms)))
 for(const step of steps.filter(x=>done.has(x.i)))d.append(el('p',step.a+' · '+step.zone+' · '+step.tip))
 }
 if((row.kind==='farm'||row.kind==='route')&&data.tips)d.append(el('p',txt(data.tips,1500)))
 div.append(d)
 }
}
window.extra49=api;return api
}
