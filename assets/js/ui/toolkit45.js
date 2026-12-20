;(()=>{
const ex=exchange42,root=el('section',''),nav=el('button','Инструменты')
root.id='tools45';root.hidden=true;$('home30').after(root)
nav.id='show45';nav.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" stroke-width="1.6"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>');$('community').after(nav)
const titles=['Рынок','Фарм','Анализатор','Кампания','Калькуляторы','Билды','Убежища','Персонаж PoB','Биржа'],buttons=(tag)=>titles.map((t,i)=>'<button data-'+tag+'="'+(i+42)+'">'+t+'</button>').join('')
$('beta40').querySelector('span').outerHTML='<div class="line45 grow">'+buttons('go45')+'</div>'
$('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>47–49 · Билды, убежища и сообщество</h3><p>Настрой памятку для персонажа, загрузи .hideout и делись своими работами. Для публикаций и комментариев нужен SQL v49.</p><h3>46 · Калькуляторы</h3><p>Десять расчётов в одном разделе. Подставляй цены с рынка, результаты фарма и параметры оружия из анализатора.</p><h3>42–45 · Инструменты</h3><p>Цены по лигам, журнал фарма, сравнение предметов и маршрут по шести актам. Сохраняй копию журнала и персонажей через «Данные».</p>')
root.innerHTML=`<div class="line45 head45"><div class="line45 grow" id=tabs45>${buttons('go45')}</div><button id=data45>Данные</button></div>
<div id=backup45 hidden class="box45 line45"><span class=grow>Локальная копия журнала, персонажей и отслеживания цен. Цены и фильтры хранятся отдельно.</span><button id=export45>Скачать JSON</button><button id=import45>Восстановить</button><input hidden id=file45 type=file accept=".json"></div>
<p id=error45 role=status></p><div id=page42></div><div id=page43></div><div id=page44></div><div id=page45></div><div id=page46></div><div id=page47></div><div id=page48></div><div id=page49></div><div id=page50 hidden></div>`
const key='hb.toolkit45',blank=()=>({version:45,stars:[],alerts:[],runs:[],live:null,chars:[],who:0,league:''})
let db=read10(key,null)||blank(),current=42
const fmt=n=>Number.isFinite(n)?n.toLocaleString('ru',{maximumFractionDigits:5}):'—',date=t=>new Date(t).toLocaleString('ru',{dateStyle:'short',timeStyle:'short'}),num=x=>Number(String(x).replace(',','.')),positive=x=>Number.isFinite(x)&&x>0&&x<=1e12
function save(){try{localStorage.setItem(key,JSON.stringify(db));$('error45').textContent=''}catch{$('error45').textContent='Место закончилось. Скачай JSON через «Данные».'}home()}
function butt(text,fn){const b=el('button',text);b.onclick=fn;return b}
function stats(id,values){$(id).replaceChildren(...values.map(([name,value])=>{const d=el('div','');d.append(el('small',name),el('strong',value));return d}))}
function dur(ms){return [Math.floor(ms/3600000),Math.floor(ms/60000)%60,Math.floor(ms/1000)%60].map(v=>String(v).padStart(2,'0')).join(':')}
$('data45').onclick=()=>$('backup45').hidden=!$('backup45').hidden
$('export45').onclick=()=>dl('HELLBOUND-Tools-45.json',new Blob([JSON.stringify(db)],{type:'application/json'}))
$('import45').onclick=()=>$('file45').click()
$('file45').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return
 try{
 if(f.size>5000000)throw Error()
 const d=JSON.parse(await f.text()),str=x=>typeof x==='string',N=x=>Number.isFinite(x)&&x>=0,arr=(a,fn)=>Array.isArray(a)&&a.every(fn)
 const run=r=>str(r.title)&&str(r.league)&&N(r.maps)&&N(r.ms)&&N(r.start)&&N(r.cost)&&arr(r.items,x=>str(x.label)&&N(x.value)&&N(x.qty))
 if(d.version!==45||!str(d.league)||!arr(d.stars,k=>ex.ids.includes(k))||!arr(d.alerts,a=>ex.ids.includes(a.k)&&str(a.league)&&positive(a.target)&&['up','down'].includes(a.dir))||!arr(d.runs,r=>run(r)&&N(r.end))||d.live&&!run(d.live)||!arr(d.chars,c=>str(c.name)&&str(c.note)&&Number.isInteger(c.act)&&c.act>=1&&c.act<=6&&arr(c.done,Number.isInteger)&&N(c.ms)&&N(c.start)&&['fast','normal','all'].includes(c.mode))||!Number.isInteger(d.who)||d.who<0||d.who>=Math.max(1,d.chars.length))throw Error()
 if(confirm('Заменить локальные данные инструментов содержимым копии?')){db=d;save();go45(current)}
 }catch{$('error45').textContent='Нужна корректная копия HELLBOUND Tools 45 до 5 МБ.'}
}
const snapshot=()=>ex.markets.get(db.league)||ex.markets.get(ex.latest()?.league)||ex.latest()||[...ex.markets.values()][0]
const rate=(s,u)=>u==='ex'?1:s?.rows[u==='div'?'divine':'item5']
const currency='<option>ex</option><option>chaos</option><option>div</option>'
$('page42').innerHTML=`<div class="line45"><h2 class=grow>Рынок</h2><select id=league42></select><button id=refresh42>Обновить</button><button id=json42>Импорт JSON</button><input id=file42 type=file accept=".json" hidden><button id=filter42>Тиры фильтра ↗</button></div>
<p id=source42></p><div class="split45"><div class=box45><div class=line45><input id=find42 class=grow type=search placeholder="Название предмета"><select id=sort42><option>Дорогие</option><option>Рост</option><option>Падение</option><option>Избранное</option><option>По алфавиту</option></select><select id=unit42>${currency}</select></div><div id=list42 class=list45></div></div>
<div class=box45><div class=line45><h3 id=name42 class=grow></h3><select id=span42><option value=24>24 часа</option><option value=168>7 дней</option><option value=720>30 дней</option></select></div>
<div class=stats45 id=quote42></div><div id=trend55></div><div id=chart42></div><small id=legend42></small><details id=history70><summary>История цены</summary><div id=quotes70></div></details>
<h3>Конвертер</h3><div class=line45><input id=qty42 type=number value=1 min=0 step=any><select id=from42>${currency}</select> → <select id=to42>${currency}</select><strong id=out42></strong></div>
<h3>Следить за ценой</h3><div class=line45><select id=dir42><option value=up>От</option><option value=down>До</option></select><input id=limit42 type=number min=0 placeholder="Цена в ex"><button id=track42>Добавить</button></div><p>Проверка при загрузке снимка на сайте.</p><div id=alerts42></div></div></div>`
let selected='divine'
const precision=el('select','')
precision.id='precision55';precision.setAttribute('aria-label','Точность цен')
for(const [label,id] of [['Авто','auto'],['0 знаков','0'],['2 знака','2'],['3 знака','3'],['5 знаков','5']])precision.add(new Option(label,id))
precision.value=read10('hb55.precision','auto')
if(!precision.value)precision.value='auto'
const pl=el('label','Точность ');pl.append(precision);$('span42').after(pl)
precision.onchange=()=>{write10('hb55.precision',precision.value);market(false)}
function price55(n){
 if(!Number.isFinite(n))return '—'
 const digits=precision.value==='auto'?(n>=1000?1:n>=1?2:5):+precision.value
 const min=10**(-digits)
 return n>0&&n<min?'<' + fmt(min):n.toLocaleString('ru',{maximumFractionDigits:digits})
}
function pct55(v){
 if(!Number.isFinite(v))return '—'
 return (v>0?'+':v<0?'−':'')+(v&&Math.abs(v)<.01?'<0,01':fmt(+Math.abs(v).toFixed(2)))+'%'
}
function spark55(series,delta){
 const wrap=el('span','');wrap.className='spark55 '+(delta>0?'up45':delta<0?'down45':'')
 wrap.setAttribute('aria-hidden','true')
 if(series.length>1){
 const vs=series.map(x=>x[1]),lo=Math.min(...vs),range=Math.max(...vs)-lo
 const first=series[0][0],width=series.at(-1)[0]-first||1
 const pts=series.map(([t,v])=>[2+68*(t-first)/width,range?21-18*(v-lo)/range:12].join(',')).join(' ')
 wrap.innerHTML='<svg viewBox="0 0 72 24"><polyline points="'+pts+'" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"/></svg>'
 }
 return wrap
}
$('from42').value='div'
function converter(){
 const s=snapshot(),n=$('qty42').valueAsNumber
 $('out42').textContent=price55(n>=0?n*rate(s,$('from42').value)/rate(s,$('to42').value):NaN)+' '+$('to42').value
}
function alerts(){
 const box=$('alerts42');box.replaceChildren()
 for(const a of db.alerts){
 const v=ex.markets.get(a.league)?.rows[a.k],ok=v&&(a.dir==='up'?v>=a.target:v<=a.target)
 const d=el('div','');d.className='line45';const label=el('span',(ok?'✓ ':'')+ex.name(a.k)+' · '+a.league+' '+(a.dir==='up'?'≥':'≤')+' '+fmt(a.target)+' ex');label.className=ok?'up45 grow':'grow'
 d.append(label,butt('×',()=>{db.alerts.splice(db.alerts.indexOf(a),1);save();alerts()}));box.append(d)
 }
}
function market(reset=true){
 const s=snapshot(),u=$('unit42').value,age=+$('span42').value*36e5,end=Date.parse(s?.updated),start=end-age
 $('league42').replaceChildren(...Array.from(ex.markets.keys(),k=>new Option(k,k,false,s?.league===k)))
 $('source42').textContent=s?'poe.ninja / JSON · '+s.league+' · '+date(s.updated)+' · '+Object.keys(s.rows).length+' цен'+(ex.aged(s)?' · Снимок устарел':''):'Нет снимка. Нажми «Обновить» или импортируй prices.json.'
 const samples=new Map()
 for(const h of [...ex.history(),s]){const t=Date.parse(h?.updated);if(h?.league===s?.league&&t>=start&&t<=end)samples.set(t,h)}
 const hist=[...samples].sort((a,b)=>a[0]-b[0])
 const series=k=>hist.map(([t,h])=>[t,val(h,k)]).filter(([,v])=>positive(v))
 const movement=(k,v)=>{if(positive(v))for(const [t,h] of hist){const before=val(h,k);if(t<end&&positive(before))return (v/before-1)*100}return NaN}
 const val=(h,k)=>h?.rows[k]/rate(h,u),q=$('find42').value.toLowerCase().trim(),sort=$('sort42').selectedIndex
 const data=ex.ids.filter(k=>(ex.name(k)+' '+label10(k)).toLowerCase().includes(q)&&(sort!==3||db.stars.includes(k))).map(k=>({k,v:val(s,k),delta:movement(k,val(s,k))}))
 data.sort((a,b)=>sort===4?ex.name(a.k).localeCompare(ex.name(b.k)):sort===1||sort===2?((Number.isFinite(b.delta)-Number.isFinite(a.delta))||(sort===1?b.delta-a.delta:a.delta-b.delta)):(b.v||0)-(a.v||0))
 const list=$('list42'),pos=reset?0:list.scrollTop;list.replaceChildren()
 function append(){
 for(const {k,v,delta} of data.slice(list.childElementCount,list.childElementCount+55)){
 const row=el('div',''),pick=butt('',()=>{selected=k;market(false)}),star=butt(db.stars.includes(k)?'★':'☆',()=>{db.stars=db.stars.includes(k)?db.stars.filter(x=>x!==k):[...db.stars,k];save();market(false)})
 row.className='row42'+(k===selected?' on45':'');star.title='Избранное';const change=el('small',pct55(delta));change.className=delta>0?'up45':delta<0?'down45':''
 const seq=series(k),amount=el('b',price55(v));amount.title=fmt(v)+' '+u
 change.title=seq.length>1&&positive(v)?date(seq[0][0])+' → '+date(end):'Недостаточно замеров'
 star.setAttribute('aria-label','Избранное · '+ex.name(k));star.setAttribute('aria-pressed',db.stars.includes(k))
 pick.append(icon10(k),el('span',ex.name(k)),amount,change,spark55(seq,delta));row.append(pick,star);list.append(row)
 }}
 do{append()}while(list.childElementCount<data.length&&list.scrollHeight<pos+list.clientHeight+50)
 list.scrollTop=pos;list.onscroll=()=>{if(list.scrollTop+list.clientHeight>=list.scrollHeight-120)append()}
 if(!data.length)list.textContent='Нет совпадений'
 $('name42').textContent=ex.name(selected)+' · '+u
 const points=series(selected),values=points.map(x=>x[1]),lo=Math.min(...values),hi=Math.max(...values)
 const currentPrice=val(s,selected),diff=movement(selected,currentPrice)
 stats('quote42',[['Сейчас',price55(currentPrice)],['Мин.',points.length>1?price55(lo):'—'],['Макс.',points.length>1?price55(hi):'—']])
 ;[currentPrice,lo,hi].forEach((v,i)=>{$('quote42').children[i].lastChild.title=i&&! (points.length>1)?'Нужны два замера':fmt(v)+' '+u})
 const trend=el('strong',pct55(diff));trend.className=diff>0?'up45':diff<0?'down45':''
 $('trend55').replaceChildren(trend,el('small',Number.isFinite(diff)?'с первого замера в выбранном периоде':positive(currentPrice)?'Изменение пока неизвестно':'Нет текущей цены'))
 $('list42').classList.toggle('history55',hist.length>1)
 $('chart42').innerHTML=points.length>1?'<svg viewBox="0 0 480 145"><path stroke="currentColor" stroke-opacity=".15" d="M0 20H480 M0 72H480 M0 125H480"/><polyline fill="none" stroke="currentColor" stroke-width="2.5" points="'+points.map(([t,v])=>[5+470*(t-start)/age,hi===lo?72:125-105*(v-lo)/(hi-lo)].join(',')).join(' ')+'"/></svg>':'Для графика нужны два замера. Выбери период длиннее или обнови цены позже.'
 $('legend42').textContent=points.length===1?'Первый замер · '+date(points[0][0])+'. Диапазон появится после следующего замера.':(points.length?date(points[0][0])+' → '+date(points.at(-1)[0])+' · Замеров за период — '+points.length:'Нет данных')
 const quotes=$('quotes70')
 quotes.replaceChildren();$('history70').hidden=!points.length
 for(let i=points.length-1;i>=0;i--){
 const [stamp,value]=points[i],prev=points[i-1]?.[1],delta=prev?(value/prev-1)*100:NaN
 const row=el('div',''),change=el('span',pct55(delta))
 change.className=delta>0?'up45':delta<0?'down45':''
 row.append(el('small',date(stamp)),el('b',price55(value)+' '+u),change)
 quotes.append(row)
 }
 const chart=$('chart42'),legend=$('legend42'),original=legend.textContent
 chart.onpointermove=e=>{
 const svg=chart.querySelector('svg');if(!svg||points.length<2)return
 const rect=svg.getBoundingClientRect(),target=start+age*((e.clientX-rect.left)*480/rect.width-5)/470
 const [t,v]=points.reduce((a,b)=>Math.abs(a[0]-target)<Math.abs(b[0]-target)?a:b)
 legend.textContent=date(t)+' · '+fmt(v)+' '+u
 let marker=svg.querySelector('circle')
 if(!marker){marker=document.createElementNS(svg.namespaceURI,'circle');marker.setAttribute('r','5');marker.setAttribute('fill','currentColor');svg.append(marker)}
 marker.setAttribute('cx',5+470*(t-start)/age);marker.setAttribute('cy',hi===lo?72:125-105*(v-lo)/(hi-lo))
 }
 chart.onpointerleave=()=>{legend.textContent=original;chart.querySelector('circle')?.remove()}
 converter();alerts()
}
async function history42(){
 const s=snapshot();if(!s||ex.aged(s))return
 const age=+$('span42').value
 await Promise.allSettled([1,.75,.5,.25].map(x=>ex.historical24(Date.parse(s.updated)-age*x*36e5)))
 if(current===42)market(false)
}
$('filter42').onclick=()=>$('open16').click()
$('league42').onchange=()=>{db.league=$('league42').value;save();market();history42()}
$('span42').onchange=()=>{market();history42()}
for(const id of ['find42','sort42','unit42'])$(id).oninput=()=>market()
for(const id of ['qty42','from42','to42'])$(id).oninput=converter
$('track42').onclick=()=>{
 const target=$('limit42').valueAsNumber
 if(!snapshot()||!positive(target))return $('error45').textContent='Загрузи цены и укажи положительный порог в ex.'
 db.alerts.push({league:snapshot().league,k:selected,target,dir:$('dir42').value});save();alerts()
}
$('refresh42').onclick=async()=>{const b=$('refresh42');b.disabled=true;b.textContent='Загрузка…';try{await ex.refresh();market();$('error45').textContent=$('network16').textContent;history42()}finally{b.disabled=false;b.textContent='Обновить'}}
$('json42').onclick=()=>$('file42').click()
$('file42').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>3000000)throw Error('До 3 МБ');const d=JSON.parse(await f.text());ex.receive(d);db.league=String(d.league);save();market();document.dispatchEvent(new Event('rates41'))}catch(err){$('error45').textContent=err.message}}
const elapsed=r=>r.ms+(r.start?Math.max(0,Date.now()-r.start):0)
const total=r=>r.items.reduce((n,x)=>n+x.qty*x.value,0),net=r=>total(r)-r.cost,hour=r=>elapsed(r)?net(r)*36e5/elapsed(r):NaN
const matchItem=text=>ex.ids.find(k=>[ex.name(k),label10(k)].some(n=>n.toLowerCase()===text.trim().toLowerCase()))
const farmPage=$('page43')
function farm(){
 const r=db.live,s=snapshot()
 farmPage.innerHTML=`<div class=line45><h2 class=grow>Журнал фарма</h2><button id=csv43>Отчёт CSV</button></div>
 <div class="line45 box45"><input id=title43 class=grow maxlength=64 placeholder="Стратегия, например Breach"><label>Затраты, ex <input id=cost43 type=number min=0 step=any value=0></label><strong id=time43></strong><button class=main id=start43>Начать</button><button id=stop43>Завершить</button></div>
 <p id=league43></p><div class=stats45 id=metrics43></div><p id=short43></p>
 <div id=inside43><div class=split45><div class=box45><div class=line45><h3 class=grow>Карты</h3><button id=minus43>−</button><strong id=maps43></strong><button id=plus43>+ Карта</button></div>
 <h3>Добавить добычу</h3><input id=loot43 type=search autocomplete=off list=names43 placeholder="Название или свой предмет"><datalist id=names43></datalist>
 <div class=line45><label>Штук <input type=number id=count43 min=1 step=1 value=1></label><label>За штуку, ex <input type=number min=0 step=any id=val43></label><button class=main id=add43>Добавить</button></div><p id=hint43></p></div>
 <div class=box45><h3>Добыча за сессию</h3><div class=list45 id=bag43></div></div></div></div>
 <h3>Завершённые сессии</h3><div id=strategy43 class=stats45></div><div class=box45 id=history43></div>`
 $('inside43').hidden=$('stop43').hidden=!r
 $('league43').textContent=(r?.league||s?.league||'Без лиги')+' · '+(r?'Суммы фиксируются в ex при добавлении. Пауза исключается из времени.':'Укажи стратегию и общие затраты. Лигу можно выбрать на рынке.')
 $('title43').value=r?.title||'';$('cost43').value=r?.cost||0
 $('start43').textContent=r?(r.start?'Пауза':'Продолжить'):'Начать'
 $('start43').onclick=()=>{
 if(!r){
 const cost=$('cost43').valueAsNumber
 if(!(cost>=0&&cost<=1e12))return $('error45').textContent='Проверь затраты.'
 db.live={title:$('title43').value.trim()||'Карты',cost,start:Date.now(),ms:0,league:s?.league||'',maps:0,items:[],div:s?.rows.divine||0}
 save();farm()
 }else{r.ms=elapsed(r);r.start=r.start?0:Date.now();save();$('start43').textContent=r.start?'Пауза':'Продолжить';tick()}
 }
 if(r){
 $('title43').oninput=()=>{r.title=$('title43').value.trim()||'Карты';save()}
 $('cost43').oninput=()=>{const n=$('cost43').valueAsNumber;if(n>=0&&n<=1e12){r.cost=n;save();tick()}}
 $('cost43').onblur=()=>$('cost43').value=r.cost
 $('stop43').onclick=()=>{if(!confirm('Завершить сессию и сохранить результат?'))return;r.ms=elapsed(r);r.start=0;r.end=Date.now();db.runs.unshift(r);db.live=null;save();farm()}
 for(const [id,x] of [['plus43',1],['minus43',-1]])$(id).onclick=()=>{r.maps=Math.max(0,r.maps+x);save();tick()}
 const source=ex.markets.get(r.league)
 for(const k of ex.ids)$('names43').append(new Option(label10(k),ex.name(k)))
 $('loot43').oninput=()=>{
 const k=matchItem($('loot43').value),v=k==='item6'?1:source?.rows[k]
 $('val43').value=v||'';$('hint43').textContent=v?(k==='item6'?'Базовая валюта':date(source.updated)+(ex.aged(source)?' · Устаревший снимок, проверь цену':'')):'Введи цену вручную в ex.'
 }
 function bag(){
 const box=$('bag43');box.replaceChildren()
 if(!r.items.length)box.textContent='Пока ничего не добавлено'
 for(const [i,x] of r.items.entries()){
 const d=el('div','');d.className='line45 entry45';const l=el('span',x.label+' × '+x.qty);l.className='grow'
 d.append(l,el('b',fmt(x.value*x.qty)+' ex'),butt('×',()=>{r.items.splice(i,1);save();bag();tick()}));box.append(d)
 }}
 bag()
 $('add43').onclick=()=>{
 const label=$('loot43').value.trim().slice(0,120),qty=$('count43').valueAsNumber,value=$('val43').valueAsNumber
 if(!label||!Number.isSafeInteger(qty)||qty<1||qty>1e8||!(value>=0&&value<=1e12))return $('hint43').textContent='Нужны название, целое количество и цена от нуля.'
 r.items.unshift({label,qty,value});$('loot43').value='';$('val43').value='';$('count43').value=1;$('hint43').textContent='Добавлено · '+label;save();bag();tick()
 }
 }
 if(!db.runs.length)$('history43').textContent='Здесь можно будет сравнить стратегии по чистой прибыли за час.'
 const summaries=new Map()
 for(const a of db.runs){
 const key=JSON.stringify([a.title,a.league]),g=summaries.get(key)||{title:a.title,league:a.league,profit:0,ms:0,n:0}
 g.profit+=net(a);g.ms+=a.ms;g.n++;summaries.set(key,g)
 const d=el('details','');d.className='entry45'
 d.append(el('summary',a.title+' · '+date(a.end)+' · '+fmt(net(a))+' ex · '+(a.ms<60000?'—':fmt(+hour(a).toFixed(2)))+' ex/ч'),el('p',[a.league,dur(a.ms),a.maps+' карт','Расходы '+fmt(a.cost)+' ex','Добыча '+fmt(total(a))+' ex'].join(' · ')))
 for(const x of a.items)d.append(el('p',x.label+' × '+x.qty+' · '+fmt(x.value*x.qty)+' ex'))
 d.append(butt('Поделиться результатом',()=>extra49.farm(a)));$('history43').append(d)
 }
 for(const g of [...summaries.values()].sort((a,b)=>b.profit/Math.max(b.ms,1)-a.profit/Math.max(a.ms,1))){
 const b=butt(g.title,()=>{if(!db.live)$('title43').value=g.title});b.disabled=!!db.live;b.append(el('small',(g.league||'Без лиги')+' · сессий '+g.n),el('small',fmt(g.profit)+' ex · '+(g.ms>=60000?fmt(+(g.profit*36e5/g.ms).toFixed(2))+' ex/ч':'< 1 мин')))
 $('strategy43').append(b)
 }
 $('csv43').disabled=!db.runs.length
 $('csv43').onclick=()=>{const rows=[['Стратегия','Лига','Дата','Секунды','Карты','Затраты ex','Добыча ex','Прибыль ex','ex/ч'],...db.runs.map(a=>[a.title,a.league,date(a.end),a.ms/1000,a.maps,a.cost,total(a),net(a),a.ms>=60000?hour(a):''])]
 dl('HELLBOUND-Farm.csv',new Blob(['\ufeff'+rows.map(row=>row.map(x=>'"'+(typeof x==='string'&&/^\s*[=+@-]/.test(x)?"'":'')+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}))}
 tick()
}
function tick(){
 const r=db.live
 if(current===43&&$('metrics43')){
 $('time43').textContent=r?dur(elapsed(r)):'00:00:00';$('maps43').textContent=r?.maps||0
 $('short43').textContent=r&&elapsed(r)<60000?'Доход в час появится после первой минуты активного фарма.':r&&r.div?'Перевод прибыли в div по курсу на старте · '+fmt(r.div)+' ex за 1 div':''
 if(r)stats('metrics43',[['Лут, ex',fmt(total(r))],['Чистыми, ex',fmt(net(r))],['В час, ex',elapsed(r)<60000?'—':fmt(+hour(r).toFixed(2))],['На карту, ex',fmt(r.maps?net(r)/r.maps:NaN)],['Карта в среднем',r.maps?dur(elapsed(r)/r.maps):'—'],['Итого, div',positive(r.div)?fmt(net(r)/r.div):'—']])
 }
 const c=db.chars[db.who];if(current===45&&c&&$('time45'))$('time45').textContent=dur(elapsed(c))
}
setInterval(()=>{if(!root.hidden&&!document.hidden)tick()},1000)
$('page44').innerHTML=`<div class=line45><h2 class=grow>Анализатор предметов</h2><select id=focus44><option>Все свойства</option><option>Физические атаки</option><option>Стихийные атаки</option><option>Защита</option><option>Чары</option></select><button id=demo44>Пример</button><button id=clear44>Очистить</button></div>
<p>Наведи курсор на предмет в игре, нажми Ctrl+C и вставь текст в поле. Для сравнения добавь второй предмет. Поддерживаются RU и EN.</p>
<div class=split45>${['A','B'].map((x,i)=>'<div class=box45><h3>'+x+' · '+(i?'Новый предмет':'Текущий предмет')+'</h3><textarea id=text44'+i+' maxlength=18000 spellcheck=false placeholder="Ctrl + V"></textarea><div id=result44'+i+'></div></div>').join('')}</div>
<div id=compare44 class=box45></div><p>Урон в секунду считается по верхним строкам оружия. Свойства ниже не прибавляются повторно. Это не урон персонажа. Цены доступны только при точном совпадении с обменным каталогом.</p>`
const categories44=['','физическ|physical|attack speed|скорост.*атак','стихи|огн|холод|молни|elemental|fire|lightning|cold|attack speed','сопротив|resist|life|shield|armour|evasion|здоров|щит|брон|уклон','чар|заклинан|spell|cast speed|интеллект|intelligence|mana|ман[аыеу]']
const tags61=[
 ['Чары',/\bspells?\b|чар|заклинан/],['Атаки',/\battacks?\b|атак/],
 ['Молния',/lightning|молни/],['Огонь',/\bfire\b|огн/],['Холод',/\bcold\b|холод/],
 ['Хаос',/chaos|хаос/],['Физический',/physical|физич/],['Снаряды',/projectile|снаряд/],
 ['Ближний бой',/melee|ближн/],['Приспешники',/minion|приспешник/],['Лук',/\bbow\b|\b(?:bows)\b|лук[аоу]?/],
 ['Арбалет',/crossbow|арбалет/],['Тотемы',/totem|тотем/],['Проклятия',/curse|проклят/],
 ['Ауры',/\baura|аур/],['Гранаты',/grenade|гранат/],['Дух',/\bspirit\b|духа/],
 ['Боевой клич',/warcr|клич/],['Область',/area|област/],['Длительность',/duration|длительност/],['Метательные',/throwing|метательн/],['Поддержка',/support|поддержк/]
]
function gem61(line){
 const m=line.toLowerCase().replace(/\s+/g,' ').trim().match(/^([+\-−]\s*\d+)\s+(?:to (?:the )?levels? of |к уровн(?:ю|ям) )(.+)$/u)
 if(!m||!/(?:\bskills?\b|\bgems?\b|умен|камн|чар|заклинан)/.test(m[2]))return
 const text=m[2].replace(/\s*\((?:implicit|enchant|crafted|rune|corrupted|augmented|неявное|свойство руны)\)/g,'').trim()
 const tags=tags61.filter(([,re])=>re.test(text)).map(([name])=>name)
 const conditional=/\b(?:if|while|when|socketed|granted|per|during|with|from|in this|on kill|for each)\b|если|пока|при |вставлен|размещ|да[её]т|даруем|за кажд|в этом|в этом предмете|во время|за сч[её]т/.test(text)
 let rest=text
 for(const [,re] of tags61)rest=rest.replace(new RegExp('(?:'+re.source+')[а-яёa-z]*','gu'),' ')
 rest=rest.replace(/\b(?:of|all|active|skills?|gems?)\b|всех|всем|камн[а-яё]*|умени[а-яё]*|активн[а-яё]*|боя|бою|[,\s]/gu,'')
 const known=!conditional&&!rest&&(tags.length||/all|все[хм]?|камн|gems/.test(text))
 return {n:Number(m[1].replace('−','-').replace(/\s/g,'')),tags,line,known:!!known}
}
const gemPanel=el('div','')
gemPanel.className='box45';gemPanel.id='gem61'
gemPanel.innerHTML='<div class="line45"><h3 class="grow">Уровень умения</h3><label>Базовый уровень <input id="base61" type="number" min="1" max="100" value="18"></label></div><p>Отметь теги одного умения с его камня. Бонусы ко всем умениям учитываются сразу. Уровень вводится без бонусов сравниваемых вещей.</p><div id="tags61" class="line45"></div><div id="sum61" aria-live="polite"></div><small id="skip61"></small>'
$('compare44').before(gemPanel)
const chosen61=new Set()
$('base61').oninput=analyze
function gems61(pair){
 const mods=pair.flatMap(x=>x?.gems||[])
 gemPanel.hidden=!mods.length
 if(!mods.length)return
 const opts=$('tags61')
 opts.replaceChildren()
 for(const [tag] of tags61){
  if(!mods.some(m=>m.known&&m.tags.includes(tag)))continue
  const button=butt(tag,()=>{if(chosen61.has(tag))chosen61.delete(tag);else chosen61.add(tag);analyze()})
  button.setAttribute('aria-pressed',String(chosen61.has(tag)));opts.append(button)
 }
 const base=$('base61').valueAsNumber,valid=Number.isInteger(base)&&base>0&&base<=100
 const pending=opts.children.length>0&&![...opts.children].some(b=>b.getAttribute('aria-pressed')==='true')
 const sum=pair.map(d=>d?.gems.filter(g=>g.known&&g.tags.every(t=>chosen61.has(t))).reduce((acc,g)=>acc+g.n,0))
 const signed=n=>(n>0?'+':'')+n
 const values=sum.map((n,i)=>[i?'B · Новый':'A · Текущий',n==null?'—':valid?base+n+' ('+signed(n)+')':signed(n)])
 values.push(['Разница B − A',sum.every(Number.isFinite)?signed(sum[1]-sum[0]):'—'])
 stats('sum61',values)
 $('skip61').textContent=(pending?'Выбери теги выше, чтобы применить подходящие бонусы. ':'')+(!valid?'Укажи целый уровень от 1 до 100. ':'')+(mods.some(x=>!x.known)?'Условные и нераспознанные бонусы показаны отдельно и не входят в сумму. ':'')+'Итог учитывает только выбранные теги и эти предметы. Изменение урона зависит от самого умения.'
}

function parse44(input){
 const lines=input.split(/\r?\n/).map(l=>l.trim()).filter(Boolean),split=lines.findIndex(x=>/^-{3,}/.test(x)),names=lines.slice(0,split<0?3:split).filter(x=>!x.includes(':'))
 const metrics={},ranges=s=>[...s.matchAll(/(\d+(?:[.,]\d+)?)\s*[-–—]\s*(\d+(?:[.,]\d+)?)/g)].map(m=>(num(m[1])+num(m[2]))/2)
 const bounds=[[0,0],[0,0],[0,0]];let speed,phys,elem,chaos,all=0,res=[0,0,0,0],hasRes=false
 const mods=[],gems=[]
 for(const l of lines){
 const [label,body]=l.split(/[:：]/).map(v=>v.trim().toLowerCase())
 if(body){
 const n=num(body.match(/\d+(?:[.,]\d+)?/)?.[0]),a=ranges(body)
 if(/^(attacks per second|атак в секунду|количество атак в секунду|скорость атак)$/.test(label)&&positive(n))speed=n
 if(a.length){
 const addBounds=i=>{for(const m of body.matchAll(/(\d+(?:[.,]\d+)?)\s*[-–—]\s*(\d+(?:[.,]\d+)?)/g)){bounds[i][0]+=num(m[1]);bounds[i][1]+=num(m[2])}}
 const avg=a.reduce((x,y)=>x+y,0)
 if(/^(physical damage|физический урон)$/.test(label))phys=avg,addBounds(0)
 if(/^(elemental damage|урон от стихий|стихийный урон|fire damage|cold damage|lightning damage|урон от (огня|холода|молнии))$/.test(label))elem=(elem||0)+avg,addBounds(1)
 if(/^(chaos damage|урон хаосом|урон от хаоса)$/.test(label))chaos=avg,addBounds(2)
 }
 if(Number.isFinite(n))for(const [re,title] of [[/^(armour|броня)$/,'Броня'],[/^(evasion rating|уклонение|рейтинг уклонения)$/,'Уклонение'],[/^(energy shield|энергетический щит)$/,'Энергетический щит'],[/^(critical (strike|hit) chance|шанс критического удара|шанс критического попадания)$/,'Крит. шанс, %'],[/^(item level|уровень предмета)$/,'Уровень предмета'],[/^(quality|качество)$/,'Качество, %']])if(re.test(label))metrics[title]=n
 continue
 }
 if(/^-{3,}|^\{/.test(l)||!/[0-9]/.test(l))continue
 mods.push(l)
 const gem=gem61(l);if(gem)gems.push(gem)
 const value=l.match(/^([+-]?\d+)%\s+(?:to |к )?(.*)/i)
 if(value&&/resist|сопротив/i.test(l)&&!/maximum|максим|penetrat|пробива|enemy|враг|while|если|при наличии/i.test(l)){
 const n=+value[1]
 if(/all elemental|всем.*стихи/i.test(l)){all+=n;hasRes=true}
 else [/fire|огн/i,/cold|холод/i,/lightning|молни/i,/chaos|хаос/i].forEach((re,i)=>{if(re.test(l)){res[i]+=n;hasRes=true}})
 }
 const life=l.match(/^([+-]\d+) (?:to maximum life|к максимуму здоровья|к максимальному количеству здоровья)/i)
 if(life)metrics['Здоровье']=(metrics['Здоровье']||0)+Number(life[1])
 }
 if(hasRes){['Огонь','Холод','Молния','Хаос'].forEach((n,i)=>metrics[n+', %']=res[i]+(i<3?all:0));metrics['Сумма стихий, %']=res[0]+res[1]+res[2]+all*3}
 if(speed){
 metrics['Атак/с']=speed
 if([phys,elem,chaos].some(Number.isFinite)){
 metrics['Физ. DPS']=(phys||0)*speed;metrics['Стих. DPS']=(elem||0)*speed;metrics['Хаос DPS']=(chaos||0)*speed;metrics['Всего DPS']=metrics['Физ. DPS']+metrics['Стих. DPS']+metrics['Хаос DPS']
 }}
 return {names,metrics,mods,gems,weapon:{phys,elem,chaos,speed,bounds},missing:!speed&&[phys,elem,chaos].some(Number.isFinite)}
}
function analyze(){
 const pair=[0,1].map(i=>{
 const text=$('text44'+i).value.trim(),box=$('result44'+i);box.replaceChildren()
 if(!text)return null
 const d=parse44(text),k=d.names.map(matchItem).find(Boolean),s=snapshot()
 if(d.names.length)box.append(el('h3',d.names.join(' · ').slice(0,125)))
 if(d.missing)box.append(el('p','Для DPS нужна строка «Атак в секунду».'))
 if(k){box.append(butt('Рынок · '+(s?.rows[k]?fmt(s.rows[k])+' ex':'нет цены'),()=>go45(42,k)))}
 for(const g of d.gems){
 const line=el('p',g.known?(g.n>0?'+':'')+g.n+' ур. · '+(g.tags.join(' + ')||'Все умения'):'Проверь вручную · '+g.line)
 line.className='bonus61';line.title=g.line;box.append(line)
 const key='Уровни · '+(g.tags.join(' + ')||'Все умения')
 if(g.known)d.metrics[key]=(d.metrics[key]||0)+g.n
 }
 if(!Object.keys(d.metrics).length&&!k&&!d.gems.length)box.append(el('p','Не удалось распознать основные параметры. Вставь полный текст предмета.'))
 const focus=categories44[$('focus44').selectedIndex]
 if(focus)for(const mod of d.mods.filter(l=>!gem61(l)&&new RegExp(focus,'i').test(l)).slice(0,12)){const p=el('p',mod);p.className='up45';box.append(p)}
 return d
 })
 gems61(pair)
 const box=$('compare44');box.replaceChildren()
 const fields=[...new Set(pair.flatMap(m=>Object.keys(m?.metrics||{})))];box.hidden=!fields.length
 for(const key of ['',...fields]){
 const row=el('div','');row.className='diff44'
 const level=key.startsWith('Уровни · '),[a,b]=pair.map(m=>m?.metrics[key]??(level&&m?0:undefined)),delta=b-a,change=el('strong',!key?'B − A':Number.isFinite(delta)?(delta>0?'+':'')+fmt(delta)+(!level&&a>0?' ('+fmt(+(100*delta/a).toFixed(1))+'%)':''):'—')
 if(delta)change.className=delta>0?'up45':'down45'
 row.append(el('span',key||'Характеристика'),el('b',key?fmt(a):'A'),el('b',key?fmt(b):'B'),change);box.append(row)
 }
}
$('demo44').onclick=()=>{
 if(($('text440').value||$('text441').value)&&!confirm('Заменить оба поля примером?'))return
 chosen61.clear();chosen61.add('Атаки');chosen61.add('Ближний бой')
 $('text440').value='Rarity: Rare\nIron Hammer\n--------\nPhysical Damage: 160-240\nElemental Damage: 10-30, 20-40\nAttacks per Second: 1.2\n--------\n+25% to Fire Resistance\n+1 to Level of all Melee Skills'
 $('text441').value='Редкость: Редкий\nСтальной молот\n--------\nФизический урон: 200-300\nУрон от стихий: 20-40\nАтак в секунду: 1,5\n--------\n+30% к сопротивлению огню\n+2 к уровню всех камней умений ближнего боя'
 analyze()
}
$('clear44').onclick=()=>{chosen61.clear();$('text440').value=$('text441').value='';analyze()}
$('text440').oninput=$('text441').oninput=$('focus44').onchange=analyze
const steps=`1|0|Clearfell Encampment|Доберись до лагеря через берег и открой путевую точку.
1|1|Clearfell|Найди Бейру и используй её награду.|+10% к холоду
1|0|Cemetery of the Eternals|Зачисти обе гробницы и вернись к Лахланну.
1|1|Hunting Grounds|Победи Crowbell и используй книгу.|+2 очка
1|1|Freythorn|Заверши ритуалы и победи Короля в тумане. Используй череп.|+30 духа
1|1|Ogham Farmlands|Верни Уне найденную лютню.|+2 очка
1|2|Ogham Village|Принеси кузнечные инструменты в лагерь.|Станок разбора
1|0|The Manor Ramparts|После Палача поднимись к поместью.
1|1|Ogham Manor|Проверь боковые комнаты и победи Candlemass.|+20 здоровья
1|0|Ogham Manor|Победи графа Геонора и отправляйся с караваном.
2|0|Vastiri Outskirts|Одолей Rathbreaker, затем найди караван.
2|0|Mawdun Mine → Halani Gates|Победи Руджу и пройди к воротам. После встречи с Джаманрой вернись в караван.
2|1|Keth|Победи Кабалу и используй книгу.|+2 очка
2|0|The Titan Grotto|Победи Залмарата. Проверь в журнале оставшиеся части рога.
2|1|Valley of the Titans|Собери реликвии в Keth и Bone Pits, помести обе на алтарь.|Гнездо оберега и выбор бонуса
2|1|Deshar|Забери последнее письмо с тела и отдай Шамбрин.|+2 очка
2|1|Spires of Deshar|Активируй святилище сестёр Гарухан.|+10% к молнии
2|0|Dreadnought|Расчисти путь рогом, пройди по платформам и победи Джаманру.
3|0|Ziggurat Encampment|Пройди болота и открой лагерь у зиккурата.
3|1|Jungle Ruins|Победи Mighty Silverfist и прочти книгу.|+2 очка
3|1|Azak Bog|Убей Игнагдук и используй награду.|+30 духа
3|1|Venom Crypts|Принеси яд Серви. Сравни варианты перед выбором.|Постоянный бонус
3|1|Jiquani's Machinarium|Найди Чёрную Пасть (Blackjaw) и победи её.|+10% к огню
3|0|Matlan Waterways|Спусти воду и открой проход в затопленный город.
3|2|Molten Vault|Победи Мектула и поговори с Освальдом.|Перековка
3|0|Temple of Kopec → Utzaal|Пройди храм и портал в прошлое, победи Вайпер.
3|1|Utzaal → Aggorat|Подбери жертвенное сердце, используй его на алтаре в Aggorat.|+2 очка
3|0|The Black Chambers|Победи Дориани и вернись к союзникам.
4|0|Kingsmarch|Поговори с командой и начни поиск на островах.
4|1|Journey’s End|Заверши Dark Mists, затем победи Omniphobia.|+2 очка
4|1|The Silent Hall|У Ока Хинекоры почти память погибших.|+5% маны
4|1|Whakapanu Island|Победи акулу и вернись к лодке каруи в Кингсмарше.|Выбор награды
4|1|Halls of the Dead|Пройди три испытания. Проверь выбор перед сдачей татуировок.|Характеристики или сопротивления
4|1|Trail of the Ancestors|Победи Yama the White и проверь книгу.|+2 очка
4|2|Abandoned Prison|Найди богиню правосудия и выбери эффект.|Сменный бонус
4|0|Heart of the Tribe|Заверши поиск на островах и победи Тавакаи.
5|0|The Hideaway|В Ориате поговори с Седрусом и открой убежище.
5|1|The Cisterns|Очисти водяное колесо от гнёзд. Вернись к Elwynian и используй флакон.|+5% здоровья
5|1|The Grand Arena|Войди через Plaza of Patrons. После Тракса забери Веронику и вернись в убежище.|+2 очка
5|1|Blighted Crypt|Из Hallowed Tombs спустись в склеп. Разрушь сердце, убей босса и используй череп.|+40 духа
5|1|Den of Pleasure|Из Fallen Estates пройди к Армандо и используй книгу.|+2 очка
5|0|Noble Terraces|Победи Магнуса и пройди к площади.
5|0|Square of the Saviour|Одолей Лумерия и переходи к последнему акту.
6|0|Corrupted Expanse|Открой переходы в сны из центральной области.
6|0|Asala’s Dream|Пройди сон Асалы.
6|0|Doryani’s Dream|Заверши сон Дориани.
6|0|Tavakai’s Dream|Пройди сон Тавакаи.
6|0|Oriana’s Dream|Победи Ориану, проверь полученные очки.|+2 очка
6|0|Domain of the Beast → Nexus of Nightmare|Доберись до Зверя и заверши финальную битву.
6|1|Ziggurat Refuge · эпилог|После кампании выполни поручение Дориани и поговори с ним.|+2 очка`.split('\n').map((s,i)=>{const [a,t,zone,tip,reward]=s.split('|');return {a:+a,t:+t,zone,tip,reward,i}})
const acts=['Огам','Вастири','Ваал','Острова','Ориат','Кошмары']
let missed=false
function campaign(){
 const box=$('page45'),c=db.chars[db.who]
 box.innerHTML=`<div class=line45><h2 class=grow>Кампания · 1.0</h2><select id=who45></select><input id=name45 autocomplete=off maxlength=50 placeholder="Имя и класс"><button id=create45>+ Персонаж</button></div>
 <div id=journey45></div><p>Ключевые этапы и награды, включая эпилог. Отмечай их вручную. Названия зон приведены на английском. <a href="https://mobalytics.gg/poe-2/guides/0-5-campaign-checklist-stats-rewards-skillpoints-and-more" target="_blank" rel="noopener">Награды ↗</a> · <a href="https://www.poe2forge.com/guides/path-of-exile-2-act-5-walkthrough/" target="_blank" rel="noopener">Ориат ↗</a></p>`
 $('who45').hidden=!c
 db.chars.forEach((x,i)=>$('who45').add(new Option(x.name,i,false,i===db.who)))
 $('who45').onchange=()=>{db.who=+$('who45').value;missed=false;save();campaign()}
 $('create45').onclick=()=>{
 const name=$('name45').value.trim()
 if(!name||db.chars.some(x=>x.name===name))return $('error45').textContent='Введи новое имя персонажа.'
 db.who=db.chars.push({name,act:1,done:[],mode:'normal',ms:0,start:0,note:''})-1;missed=false;save();campaign()
 }
 if(!c){$('name45').value=read10('hub41',{}).hero||'';$('journey45').innerHTML='<div class=box45><h3>Начни свой маршрут</h3><p>Создай персонажа. У каждого будет свой список наград, заметки и таймер.</p><div class=stats45>'+acts.map((n,i)=>'<div><small>Акт '+(i+1)+'</small><strong>'+n+'</strong></div>').join('')+'</div></div>';return}
 const has=x=>c.done.includes(x.i),allowed=x=>x.t<=['fast','normal','all'].indexOf(c.mode),route=steps.filter(allowed),done=route.filter(has).length
 const items=steps.filter(x=>missed?x.reward&&!has(x):x.a===c.act&&allowed(x))
 $('journey45').innerHTML=`<div class="line45 box45"><select id=mode45><option value=fast>Быстро · сюжет</option><option value=normal>Оптимально · с бонусами</option><option value=all>Все отметки</option></select><button id=missing45>${missed?'К маршруту':'Не взятые награды'}</button><span class=grow></span><strong id=time45></strong><button id=clock45>${c.start?'Пауза':'Запустить таймер'}</button></div>
 <div id=acts45 class=stats45></div><p>Отмечено ${done} из ${route.length} · ${Math.round(done/route.length*100)}% маршрута</p><progress max="${route.length}" value="${done}"></progress>
 <div class=split45><div class=box45><h3>${missed?'Все акты · осталось '+items.length:'Акт '+c.act+' · '+acts[c.act-1]}</h3><div id=steps45></div><button id=next45>Следующий акт →</button></div>
 <div><div class=box45><h3>Получено по отметкам</h3><div id=earned45></div></div><div class=box45><h3>Билд и заметки</h3><textarea id=note45 maxlength=2500 placeholder="Камни, руны, что докупить…"></textarea></div></div></div>`
 $('next45').hidden=missed||c.act===6
 $('next45').onclick=()=>{c.act++;save();campaign()}
 $('journey45').querySelector('.line45').append(butt('Поделиться маршрутом',()=>extra49.route(c)))
 $('note45').value=c.note;$('note45').oninput=()=>{c.note=$('note45').value;save()}
 $('mode45').value=c.mode;$('mode45').onchange=()=>{c.mode=$('mode45').value;missed=false;save();campaign()}
 $('missing45').onclick=()=>{missed=!missed;campaign()}
 $('clock45').onclick=()=>{c.ms=elapsed(c);c.start=c.start?0:Date.now();save();campaign()}
 acts.forEach((a,i)=>{const rows=route.filter(x=>x.a===i+1),b=butt((i+1)+' · '+a,()=>{c.act=i+1;missed=false;save();campaign()});b.append(el('small',rows.filter(has).length+' / '+rows.length));b.classList.toggle('on45',!missed&&i+1===c.act);$('acts45').append(b)})
 for(const x of items){
 const l=el('label',''),check=el('input',''),copy=el('span','');check.type='checkbox';check.checked=has(x)
 copy.append(el('b',(missed?x.a+' · ':'')+x.zone),el('small',x.tip))
 if(x.reward)copy.append(el('strong',x.reward))
 check.onchange=()=>{c.done=check.checked?[...c.done,x.i]:c.done.filter(k=>k!==x.i);save();campaign()}
 l.append(check,copy);$('steps45').append(l)
 }
 const rewards=steps.filter(x=>has(x)&&x.reward).map(x=>x.reward)
 const sum=word=>rewards.filter(r=>r.endsWith(word)).reduce((a,r)=>a+parseInt(r),0)
 $('earned45').append(el('strong',sum('очка')+' очк. специализации · '+sum('духа')+' духа'))
 for(const r of rewards.filter(r=>!/(очка|духа)$/.test(r)))$('earned45').append(el('p',r))
 tick()
}
function home(){
 const c=db.chars[db.who],r=db.live||db.runs[0]
 const badge=$('status45')
 if(!badge)return
 badge.replaceChildren()
 if(c)badge.append(butt(c.name+' · Акт '+c.act+' · '+c.done.length+' отметок',()=>go45(45)))
 if(r)badge.append(butt((db.live?'Сессия':'Последний фарм')+' · '+r.title+' · '+fmt(net(r))+' ex',()=>go45(43)))
 const n=db.alerts.filter(a=>{const v=ex.markets.get(a.league)?.rows[a.k];return v&&(a.dir==='up'?v>=a.target:v<=a.target)}).length
 if(n)badge.append(butt('Целевые цены · '+n,()=>go45(42)))
 badge.hidden=!badge.children.length
}
$('beta40').insertAdjacentHTML('afterend','<div class=line45 id=status45 hidden></div>')
const calc46=setup46({changeLeague:league=>{db.league=league;save()},snapshot,rate,go45,date,parse44,runs:()=>[db.live,...db.runs].filter(Boolean),elapsed,total,net})
const extra49=setup49({go45,db:()=>db,steps,net,total,dur,fmt,date,save})
const lab70=setup70({go45,parse44,tags61,fmt,rate,snapshot,chosen61,analyze})
const exchange100=setupExchange100({snapshot,fmt,date,go45})
function go45(n,k){
 if(window.help51)window.help51(n)
 if($('picker50'))$('picker50').value=n
 current=n;write10('hb60.last',String(n));page41('tools45')
 for(const b of $('tabs45').children)b.classList.toggle('on45',+b.dataset.go45===n)
 for(let i=42;i<=50;i++)$('page'+i).hidden=i!==n
 if(n===42){window.checkPrices61?.();if(k){selected=k;$('find42').value='';$('sort42').selectedIndex=0}market();history42()}
 if(n===43)farm()
 if(n===44)analyze()
 if(n===45)campaign()
 if(n===46)calc46()
 if(n===49)lab70()
 if(n===50)exchange100()
 if(n===47||n===48)extra49.show(n)
}
window.go45=go45;nav.onclick=()=>go45(current)
for(const b of document.querySelectorAll('[data-go45]'))b.onclick=()=>go45(+b.dataset.go45)
for(const input of root.querySelectorAll('input,textarea'))input.autocomplete='off'
document.addEventListener('rates41',()=>setTimeout(()=>{home();if(!root.hidden&&current===42)market(false)},0))
home()
})()
