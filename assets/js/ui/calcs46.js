function setup46({changeLeague,snapshot,rate,go45,date,parse44,runs,elapsed,total,net}){
 const box=$('page46'),units=['ex','chaos','div'],fmt=x=>!Number.isFinite(x)?'—':x!==0&&Math.abs(x)<.00001?x.toExponential(3):x.toLocaleString('ru',{maximumFractionDigits:Math.abs(x)<1?5:2})
 const money=x=>fmt(x)+' '+unit,pc=x=>fmt(x)+'%',sum=a=>a.reduce((x,y)=>x+y,0)
 const count=(name,n)=>[name,n,1,1e9,true],pct=(name,n)=>[name,n,0,100],integer=(name,n)=>[name,n,0,1e9,true]
 const profit=(gain,cost)=>[ ['Чистая прибыль',money(gain-cost)],['Окупаемость (ROI)',cost?pc(100*(gain-cost)/cost):'Нет затрат'] ]
 const chance=(p,n)=>n===0||p===0?0:p===100?100:-100*Math.expm1(n*Math.log1p(-p/100))
 function needed(p,target){
 if(!target)return 0
 if(p===100)return 1
 if(!p||target===100)return Infinity
 const n=Math.log1p(-target/100)/Math.log1p(-p/100)
 return Math.max(1,Math.ceil(n-Number.EPSILON*n*2))
 }
 let manual=false,lastCheck=0,checking=false,lastStatus=''
 const tools=[
 ['Обмен валюты','Введи сумму и выбери её валюту. Стрелки рядом с результатом переносят его в поле суммы. Ручные курсы действуют до сброса или смены лиги.',[['Количество',1],['1 Chaos в ex','',1e-12],['1 Divine в ex','',1e-12]],([qty,c,d])=>{
 const rates=[1,c,d],value=qty*rates[units.indexOf(unit)]
 return units.map((u,i)=>[u===unit?'Исходная сумма':'В '+u,Number.isFinite(value/rates[i])?fmt(value/rates[i])+' '+u:'Нет курса']).sort((a,b)=>Number(a[0]==='Исходная сумма')-Number(b[0]==='Исходная сумма'))
 }],
 ['DPS оружия','Укажи диапазоны из верхней части предмета. Для нескольких стихий сложи их минимумы и максимумы.',[['Атак в секунду',1.2,.00001],['Физический мин.',160],['Физический макс.',240],['Стихии мин.',30],['Стихии макс.',70],['Хаос мин.',0],['Хаос макс.',0]],([speed,...a])=>{
 const values=['Физический','Стихийный','Хаос'].map((name,i)=>{const [lo,hi]=a.slice(i*2,i*2+2);if(hi<lo)throw Error(name+' урон. Максимум меньше минимума.');return (lo+hi)*speed/2})
 return [['Общий DPS',fmt(sum(values))],...values.map((v,i)=>[['Физический','Стихийный','Хаос'][i],fmt(v)]),['Средний удар',fmt(sum(values)/speed)]]
 }],
 ['Сопротивления','Введи значения с листа персонажа с учётом штрафов.',...(()=>{const labels=['Огонь','Холод','Молния','Хаос'];return [labels.flatMap((n,i)=>[[n+', %',[58,80,75,-10][i],-1000,1000],pct('Цель · '+n+', %',75)]),a=>{const v=labels.map((_,i)=>a[2*i+1]-a[2*i]);return [['Приоритет',Math.max(...v)>0?labels[v.indexOf(Math.max(...v))]:'Все цели достигнуты'],...labels.map((n,i)=>[n,v[i]>0?'Добрать '+fmt(v[i])+' п. п.':'✓ Готово'])]}]})()],
 ['Прибыль фарма','Время активного фарма без пауз. Затраты включают всю сессию.',[['Стоимость лута',400],['Затраты',30],['Минуты',60,1e-8],integer('Пройдено карт',10)],([g,c,t,n])=>[...profit(g,c),['За час',money(60*(g-c)/t)],['За карту',n?money((g-c)/n):'—'],['Минут на карту',n?fmt(t/n):'—']]],
 ['Раздел лута','Возвращаем затраты, затем поровну делим прибыль. При убытке минус означает доплату игрока в общий банк.',[['Стоимость лута',48],['Игроков',3,2,6,true],...Array.from({length:6},(_,i)=>['Вложил игрок '+(i+1),[6,3][i]||0])],([g,n,...a])=>{
 a=a.slice(0,n);const share=(g-sum(a))/n
 return [['Прибыль на игрока',money(share)],...a.map((v,i)=>['Игрок '+(i+1),money(v+share)]),['Всего к разделу',money(g)]]
 }],
 ['Стоимость крафта','Модель независимых попыток с постоянным шансом. База покупается один раз. Расходы на повторную подготовку включи в цену попытки.',[['База',20],['Одна попытка',5,.000001],pct('Шанс успеха, %',10),['Бюджет',100]],([base,c,p,b])=>{
 const raw=(b-base)/c,n=Math.max(0,Math.floor(raw+Number.EPSILON*Math.max(1,raw)*4)),k=needed(p,90)
 return [['Средние затраты',p?money(base+c*100/p):'Успех невозможен'],['Попыток в бюджете',fmt(n)],['Шанс в бюджете',pc(chance(p,n))],['Бюджет для 90%',p?money(base+c*k):'Недостижимо']]
 }],
 ['Вероятность','Для независимых попыток с одним и тем же шансом. Укажи вероятность в процентах.',[pct('Шанс за попытку, %',1),integer('Попыток',100),pct('Желаемый шанс, %',95)],([p,n,t])=>{
 const k=needed(p,t),v=chance(p,n)
 return [['Хотя бы один успех',v>99.99999&&p<100?'> 99,99999%':pc(v)],['Ни одного',pc(100-v)],['В среднем успехов',fmt(p*n/100)],['Попыток до цели',Number.isFinite(k)?fmt(k):'Недостижимо']]
 }],
 ['Подготовка карт','Введи цены на одну карту и общие расходы на всю серию.',[count('Карт',20),['Карта',2],['Усиления на карту',3],['Общие расходы',20],['Лут с одной карты',12]],([n,c,b,x,g])=>{
 const cost=(c+b)*n+x;return [['Бюджет серии',money(cost)],['Для безубытка за карту',money(cost/n)],['Ожидаемый лут',money(n*g)],...profit(n*g,cost)]
 }],
 ['Накопления','Укажи стоимость цели и доход после расходов. Последний неполный игровой день округляется вверх.',[['Цена цели',120],['Уже есть',35],['Чистыми в час',5],['Часов в день',3,.001,24]],([goal,have,h,t])=>{
 const rest=Math.max(0,goal-have),hours=rest?h?rest/h:Infinity:0
 return [['Осталось',money(rest)],['Накоплено',pc(goal?Math.min(100,100*have/goal):100)],['Часов фарма',Number.isFinite(hours)?fmt(hours):'Нужен доход'],['Игровых дней',Number.isFinite(hours)?fmt(Math.ceil(hours/t)):'—']]
 }],
 ['Продажа пачки','Скидка применяется ко всей партии. Себестоимость укажи за штуку.',[count('Количество',100),['Цена за штуку',2],pct('Скидка, %',10),['Себестоимость',1]],([n,v,d,c])=>{
 const price=v*(1-d/100);return [['За всю пачку',money(n*price)],['За штуку',money(price)],['Сумма скидки',money(n*v*d/100)],['Прибыль',money((price-c)*n)]]
 }]
 ]
 box.innerHTML=`<div class=line45><h2 class=grow>Калькуляторы</h2><button id=reset46>Сбросить</button></div>
 <div class=layout46><div id=menu46></div><div class="box45 card46"><div class=line45><h3 class=grow id=title46></h3><select aria-label="Единица расчёта" id=unit46><option>ex</option><option>chaos</option><option>div</option></select></div><p id=info46></p><details class=hint51 id=sample51><summary>Пример расчёта</summary><p id=example51></p></details><div id=source46 class=line45></div><small id=notice46></small><div id=fields46></div></div>
 <div id=answer46 class="box45 card46"><small>РЕЗУЛЬТАТ</small><div id=result46 aria-live=polite></div><button id=copy46>Копировать расчёт</button></div></div>`
 let index=0,unit='ex',report=''
 const states=tools.map(([title,desc,fields],i)=>({values:fields.map(f=>String(f[1])),unit:[4,8].includes(i)?'div':'ex',note:'Пример расчёта. Введи свои значения.'}))
 function recalc(){
 const s=states[index],v=s.values.map(x=>/^[+-]?(?:\d+[.,]?\d*|[.,]\d+)(?:e[+-]?\d+)?$/i.test(x.trim())?Number(x.replace(',','.')):NaN),result=$('result46')
 result.replaceChildren();$('copy46').textContent='Копировать расчёт';$('copy46').disabled=true
 const fields=tools[index][2],lines=[]
 if(index===0)lines.push(manual?'Ручные курсы':snapshot()?snapshot().league+' · '+date(snapshot().updated):'Нет снимка')
 let invalid=''
 fields.forEach(([label,,min=0,max=1e12,whole],i)=>{
 const field=$('f46_'+i),hidden=index===4&&i>=2&&i>=2+v[1];field.parentNode.hidden=hidden
 if(hidden)return
 if(index===0&&i>0&&!s.values[i].trim()){field.removeAttribute('aria-invalid');lines.push(label+' — нет курса');return}
 const ok=Number.isFinite(v[i])&&v[i]>=min&&v[i]<=max&&(!whole||Number.isInteger(v[i]))
 field.setAttribute('aria-invalid',String(!ok))
 if(!ok&&!invalid)invalid=label+' · '+(whole?'целое число, ':'')+'от '+min+' до '+fmt(max)
 lines.push(label+' — '+fmt(v[i]))
 })
 try{
 if(index===2){
 const goals=v.filter((_,i)=>i%2)
 $('goals50').textContent=(new Set(goals).size===1&&Number.isFinite(goals[0])?'Цель '+fmt(goals[0])+'%':'Свои цели')+' · Изменить цели'
 if($('targets50').querySelector('[aria-invalid=true]'))$('targets50').open=true
 }
 if(invalid)throw Error(invalid)
 if(index===0&&(!Number.isFinite([1,v[1],v[2]][units.indexOf(unit)])||!v.slice(1).some(Number.isFinite)))throw Error('Нет курса. Обнови цены или введи стоимость сферы в ex.')
 const out=tools[index][3](v)
 if(index===0&&v[2]>0&&(unit!=='chaos'||v[1]>0)){
 const ex=v[0]*[1,v[1],v[2]][units.indexOf(unit)],whole=Math.floor(ex/v[2]+1e-10),left=Math.max(0,ex-whole*v[2])
 if(whole>0&&left>1e-7)out.push(['Для сделки',whole+' div + '+fmt(+left.toFixed(3))+' ex'])
 }
 for(const [label,value] of out){const row=el('div','');row.append(el('small',label),el('strong',value));if(index===2&&result.children.length){
 const j=result.children.length-1,a=v[2*j],g=v[2*j+1]
 row.className='meter50 element'+j
 row.style.setProperty('--level',(a>=g?100:Math.max(0,100*a/Math.max(1,g)))+'%')
 row.title=fmt(a)+'% / '+fmt(g)+'%'+(a>g?' · запас '+fmt(a-g)+' п. п.':'')
 if(a>=g)row.classList.add('done50')
 }
 result.append(row)}
 report=['HELLBOUND · '+tools[index][0]+($('unit46').hidden?'':' · '+unit),...lines,'',...out.map(x=>x.join(' — '))].join('\n')
 $('copy46').disabled=false
 }catch(e){result.append(el('p',e.message))}
 result90()
 }
 function populate(values,note,u=unit){
 const s=states[index];s.values=values.map(x=>String(x??''));s.note=note;s.unit=u;draw()
 }
 const shelf=el('div','');shelf.id='rates61';shelf.className='box45'
 shelf.innerHTML='<div class="line45"><select id="league61" aria-label="Лига"></select><span id="age61" class="grow"></span><button id="refresh61">Обновить цены</button></div><small id="status61" role="status"></small>'
 $('page46').querySelector('.layout46').before(shelf)
 const shortcuts=el('div','');shortcuts.id='short61';shortcuts.className='line45'
 $('fields46').before(shortcuts)
 const unitButtons=units.map(u=>{
 const b=el('button',u);b.onclick=()=>{$('unit46').value=u;$('unit46').onchange()};shortcuts.append(b);return b
 })
 for(const q of [1,10,100,1000]){
 const b=el('button',String(q));b.onclick=()=>{const f=$('f46_0');f.value=q;f.oninput()};shortcuts.append(b)
 }
 function flag(){
 unitButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(units[i]===unit)))
 if(index===0){
 $('notice46').textContent=manual?'Ручные курсы · рынок их не заменит':snapshot()?'Курсы рынка · за одну сферу в ex':'Укажи курсы вручную или дождись загрузки'
 $('auto61').hidden=!manual
 }
 }
 function sync(){
 const snap=snapshot(),state=states[0]
 if(manual)return
 state.values[1]=String(rate(snap,'chaos')??'');state.values[2]=String(rate(snap,'div')??'')
 if(index===0&&$('auto61')&&$('f46_1')){
 for(const i of [1,2])$('f46_'+i).value=state.values[i]
 recalc();flag()
 }
 }
 function status(){
 const s=snapshot(),sel=$('league61'),age=(Date.now()-Date.parse(s?.updated))/60000
 sel.replaceChildren(...Array.from(exchange42.markets.keys(),k=>new Option(k,k,false,k===s?.league)))
 sel.hidden=!sel.options.length
 $('age61').textContent=s?date(s.updated)+' · '+(age< -5?'Проверь дату':age<1?'только что':age>=60?Math.floor(age/60)+' ч назад':Math.floor(age)+' мин назад'):'Цены ещё не загружены'
 $('age61').classList.toggle('old61',!s||age>=30||age< -5)
 $('refresh61').disabled=checking
 $('status61').textContent=checking?'Проверяю цены…':(lastStatus||'Автопроверка каждые 5 минут')+(age>=30?' · Снимок устарел. Проверь курс перед обменом.':'')
 }
 function visible(){return !$('tools45').hidden&&(!$('page42').hidden||!box.hidden)&&!document.hidden}
 async function check(force=false){
 if(!visible())return
 status()
 if(checking||$('refresh16').disabled||(!force&&Date.now()-lastCheck<300000))return
 checking=true;lastCheck=Date.now();status()
 const prev=snapshot()?.updated
 try{
 const ok=await exchange42.refresh()
 lastStatus=!ok?'Источник недоступен. Сохранённые курсы не изменились':prev===snapshot()?.updated?'Более свежих цен для этой лиги пока нет':'Получен новый снимок'
 }catch{lastStatus='Не удалось обновить цены'}
 finally{checking=false;status();if(index===0&&!snapshot())rates.open=true}
 }
 window.checkPrices61=check
 $('refresh61').onclick=()=>check(true)
 $('league61').onchange=()=>{changeLeague($('league61').value);lastStatus='';manual=false;sync();status();draw()}
 document.addEventListener('rates41',()=>{sync();status()})
 document.addEventListener('visibilitychange',()=>check())
 setInterval(()=>check(),30000)
 function sources(){
 const src=$('source46'),s=snapshot();src.replaceChildren()
 const action=(label,fn)=>{const b=el('button',label);b.onclick=fn;src.append(b)}
 const warn=t=>$('notice46').textContent=t
 if(index===0){
 action('Вернуть курсы рынка',()=>{manual=false;sync();flag();check()})
 src.lastChild.id='auto61'
 action('Открыть рынок ↗︎',()=>go45(42))
 }
 if(index===1){
 for(const i of [0,1])action('Из '+(i?'B':'A'),()=>{
 const {weapon:w}=parse44($('text44'+i).value)
 if(!w.speed||![w.phys,w.elem,w.chaos].some(Number.isFinite))return warn('Сначала вставь оружие в соответствующее поле анализатора.')
 populate([w.speed,...w.bounds.flat()],'Диапазоны из анализатора · '+(i?'B':'A'))
 })
 action('Анализатор ↗',()=>go45(44))
 }
 if(index===3||index===8){
 const data=runs()
 if(data.length){
 const sel=el('select','');sel.setAttribute('aria-label','Сессия фарма')
 data.forEach((r,i)=>sel.add(new Option(r.title+' · '+(r.end?date(r.end):'Активная'),i)))
 src.append(sel)
 action('Подставить',()=>{
 const r=data[sel.selectedIndex],t=elapsed(r),v=states[index].values
 if(t<60000)return warn('Нужна минимум минута активного фарма.')
 if(index===3)return populate([total(r),r.cost,t/60000,r.maps],'Из журнала · '+r.title,'ex')
 if(net(r)<=0)return warn('Выбери прибыльную сессию.')
 const live=snapshot(),conversion=unit==='ex'?1:live?.league===r.league?rate(live,unit):null
 if(!conversion)return warn('Нет курса для этой лиги. Выбери ex.')
 populate([v[0],v[1],net(r)*36e5/t/conversion,v[3]],'Доход из журнала · '+r.title+(unit==='ex'?'':' · курс рынка на '+date(live.updated)))
 })}
 action('Журнал фарма ↗',()=>go45(43))
 }
 }
 function draw(){
 const [title,desc,fields]=tools[index],s=states[index]
 $('calc50').value=index
 shortcuts.hidden=index!==0
 shelf.hidden=[1,2,6].includes(index)
 box.classList.toggle('exchange61',index===0)
 $('mode61').hidden=index===0
 box.classList.toggle('res50',index===2)
 unit=s.unit;$('title46').textContent=title;$('info46').textContent=desc
 $('sample51').open=false
 $('example51').textContent=[
 'Если 1 div стоит 240 ex, а 1 chaos стоит 4 ex, то за 2 div ты получишь 480 ex или 120 chaos. Введи свои курсы перед обменом.',
 'У оружия с уроном 100–200 средний удар равен 150. При двух атаках в секунду это 300 DPS. Так можно сравнить быстрое и медленное оружие.',
 'Если сопротивление огню равно 58%, а цель — 75%, ищи ещё 17 процентных пунктов. Свои цели можно задать под билд.',
 'За 40 минут выпало вещей на 100 ex, затраты составили 20 ex. Это 80 ex прибыли и 120 ex в час. Для сравнения стратегий используй чистую прибыль в час.',
 'Вы вдвоём собрали 100 ex. Первый вложил 20 ex, второй ничего. После возврата затрат каждый заработал 40 ex. Первому достанется 60 ex, второму 40 ex.',
 'База стоит 10 ex, попытка — 2 ex, шанс — 10%. В среднем понадобится 10 попыток, то есть 30 ex вместе с базой. Фактические расходы могут быть выше. Сверь шанс в бюджете перед покупкой.',
 'Если шанс за попытку 1%, введи 1. При 100 независимых попытках шанс хотя бы одного успеха составит около 63,4%. Число попыток до цели показывает, сколько их нужно для выбранной вероятности.',
 'Для 10 карт по 2 ex с усилениями по 3 ex и общими расходами 10 ex понадобится 60 ex. Чтобы окупиться, собирай в среднем по 6 ex с карты.',
 'Предмет стоит 20 div, у тебя уже 8 div. При чистой прибыли 2 div в час осталось 6 часов фарма. По 2 часа в день это 3 игровых дня.',
 'При цене 2 ex за штуку и скидке 10% за 100 штук получишь 180 ex. Если закупка стоила 1 ex за штуку, прибыль составит 80 ex.'
 ][index]
 $('unit46').value=unit;$('unit46').hidden=[1,2,6].includes(index)
 $('notice46').textContent=s.note
 
 sources();$('fields46').replaceChildren();$('targets50').replaceChildren($('goals50'));$('targets50').hidden=index!==2
 fields.forEach(([label],i)=>{
 const l=el('label',label),input=el('input','');input.id='f46_'+i;input.type='text';input.inputMode='decimal';input.autocomplete='off';input.maxLength=24;input.value=s.values[i]
 input.onfocus=()=>input.select()
 input.oninput=()=>{s.values[i]=input.value;$('notice46').textContent=s.note='';if(index===0){if(i>0)manual=true;flag()}recalc()}
 l.append(input)
 if(index===2){
 const k=i>>1
 if(i%2){$('targets50').append(l);return}
 l.firstChild.textContent=label.split(',')[0]
 l.className='element'+k
 const path=['M13 2C14 9 4 9 5 15a7 7 0 0 0 14 0c0-5-3-8-6-13ZM12 21q-5-2 1-9 4 7-1 9','M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4M21 13l-4 2 1 4M6 19l1-4-4-2M18 5l-1 4 4 2','M14 2 4 14h7l-1 8 10-13h-7Z','M12 2 22 12 12 22 2 12Z M12 7l5 5-5 5-5-5Z'][k]
 l.insertAdjacentHTML('afterbegin','<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>')
 l.append(el('span','%'))
 }
 $('fields46').append(l)
 })
 layout90();flag();recalc()
 }
 $('fields46').insertAdjacentHTML('afterend','<details id="targets50"><summary id="goals50"></summary></details>')
 $('title46').before(el('select',''))
 const select=$('title46').previousElementSibling
 select.id='calc50';select.setAttribute('aria-label','Выбери калькулятор')
 select.onchange=()=>{index=+select.value;draw();check()}
 tools.forEach(([name],i)=>{select.add(new Option(name,i));const b=el('button','');b.append(el('span',String(i+1).padStart(2,'0')),el('b',name));b.onclick=()=>{index=i;draw()};$('menu46').append(b)})
 const orb=u=>icon10({ex:'item6',div:'divine',chaos:'item5'}[u])
 const panel=box.querySelector('.card46'),menu=$('menu46'),answer=$('answer46')
 const paths=['M3 7h17l-4-4m5 14H4l4 4','M4 20l4-4m-3-4 7 7M8 14 18 4l3-1-1 4L10 17','M12 2 3 6v6q1 6 9 10 8-4 9-10V6Z','M3 20V4m0 16h18M7 15l5-6 3 3 6-8','M12 3v18M3 9l4-4 4 4M7 5v14m7-4 4 4 4-4M18 5v14','M4 6l4-4 7 7-4 4zM9 11 2 18l3 3 7-8m3 3 6 6','M5 19 19 5M5 5h4v4H5zM15 15h4v4h-4z','M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17','M12 3a9 9 0 1 0 9 9h-9zM15 2v7h7q-1-6-7-7','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10']
 const svg90=d=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
 const buttons90=[...menu.children]
 buttons90.forEach((b,i)=>{b.firstChild.outerHTML=svg90(paths[i]);b.onclick=()=>{select.value=i;select.onchange()}})
 menu.setAttribute('aria-label','Калькуляторы')
 const rail=el('nav','');rail.id='rail90';menu.before(rail);rail.append(menu)
 for(const [label,ids] of [['Торговля',[0,9,8]],['Персонаж',[1,2,5,6]],['Карты и группа',[3,7,4]]]){
 menu.append(el('small',label));for(const id of ids)menu.append(buttons90[id])
 }
 const rates=el('details','');rates.id='manual90';rates.innerHTML='<summary>Курсы обмена</summary><div></div>'
 const qtys=el('div','');qtys.id='qty90';qtys.append(...[...shortcuts.children].slice(3))
 $('fields46').after(qtys,rates)
 unitButtons.forEach((b,i)=>{b.prepend(orb(units[i]));b.title=['Exalted Orb','Chaos Orb','Divine Orb'][i]})
 const bottom=el('div','');bottom.id='bottom90';panel.append(bottom)
 bottom.append($('source46'),$('sample51'))
 const note=$('notice46');rates.append(note)
 $('sample51').querySelector('summary').textContent='Как считать'

 $('example51').before($('info46'))
 const reset=$('reset46');reset.textContent='Сбросить';reset.prepend('↺ ')
 const hist=el('details','');hist.id='hist90';hist.hidden=true;hist.innerHTML='<summary>Сохранённые расчёты</summary><div></div>';answer.append(hist)
 const acts=el('div','');acts.id='actions90';hist.before(acts)
 const pin=el('button','Запомнить');acts.append($('copy46'),pin)
 const saved=[]
 pin.onclick=()=>{
 if($('copy46').disabled)return
 const time=new Date().toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})
 saved.unshift({time,report});saved.splice(5);render90();hist.open=true
 }
 function render90(){
 hist.hidden=!saved.length;hist.lastChild.replaceChildren()
 saved.forEach(({time,report},i)=>{
 const item=el('details',''),remove=el('button','Убрать')
 remove.onclick=()=>{saved.splice(i,1);render90()}
 item.append(el('summary',time+' · '+report.split('\n')[0].split(' · ')[1]),el('pre',report),remove);hist.lastChild.append(item)
 })
 }
 function layout90(){
 const exchange=index===0
 rates.hidden=qtys.hidden=!exchange
 for(const [i,b] of buttons90.entries())b.setAttribute('aria-pressed',String(i===index))
 if(exchange){
 const [qty,c,d]=$('fields46').children
 rates.children[1].replaceChildren(c,d);rates.append(note)
 panel.insertBefore($('fields46'),shortcuts)
 qty.firstChild.textContent='Сумма'
 if(manual&&(!c.lastChild.value||!d.lastChild.value))rates.open=true
 }else{
 rates.children[1].replaceChildren();$('fields46').after(note)
 }
 }
 function result90(){
 pin.disabled=$('copy46').disabled
 if(index!==0)return
 const c=$('f46_1').value,d=$('f46_2').value
 const show=x=>x?fmt(Number(x.replace(',','.'))):'—'
 rates.firstChild.textContent=(manual?'Свои курсы':'Курсы')+' · 1 chaos = '+show(c)+' ex  /  1 div = '+show(d)+' ex'
 if(pin.disabled){if(manual||!checking&&lastStatus&&!c&&!d)rates.open=true;return}
 const inputs=[1,Number(c.replace(',','.')),Number(d.replace(',','.'))]
 const others=units.filter(u=>u!==unit)
 others.forEach((u,i)=>{
 const line=$('result46').children[i],caption=line.firstChild
 caption.replaceChildren(orb(u),document.createTextNode({ex:'Exalted Orb',div:'Divine Orb',chaos:'Chaos Orb'}[u]))
 const swap=el('button','');swap.className='swap90';swap.innerHTML=svg90(paths[0])
 swap.title='Перенести результат в поле суммы ('+u+')';swap.setAttribute('aria-label',swap.title)
 const v=Number($('f46_0').value.replace(',','.'))*inputs[units.indexOf(unit)]/inputs[units.indexOf(u)]
 swap.disabled=!Number.isFinite(v)||v>1e12
 swap.onclick=()=>{const field=$('f46_0');field.value=String(+v.toPrecision(14));states[0].values[0]=field.value;$('unit46').value=u;$('unit46').onchange();field.focus()}
 line.append(swap)
 })
 }

 const cashFields={3:[0,1],4:[0,2,3,4,5,6,7],5:[0,1,3],7:[1,2,3,4],8:[0,1,2],9:[1,3]}
 const mode=el('label',''),convert=el('input','');mode.id='mode61';convert.type='checkbox';convert.checked=true
 mode.append(convert,el('span','Пересчитывать суммы при смене валюты'));shelf.append(mode)
 $('unit46').onchange=()=>{
 const target=$('unit46').value,st=states[index],snap=snapshot()
 if(index===0){unit=st.unit=target;flag();recalc();return}
 if(convert.checked&&cashFields[index]){
 const ratio=rate(snap,unit)/rate(snap,target)
 if(!Number.isFinite(ratio)||ratio<=0){
 $('unit46').value=unit;$('notice46').textContent='Нет курса для пересчёта. Обнови цены или отключи пересчёт сумм.';return
 }
 for(const i of cashFields[index]){
 const n=Number(st.values[i].replace(',','.'))
 if(!st.values[i].trim()||!Number.isFinite(n))continue
 st.values[i]=String(+(n*ratio).toPrecision(12));$('f46_'+i).value=st.values[i]
 }
 st.note='Пересчитано из '+unit+' в '+target+' · '+date(snap.updated)
 }else st.note='Единица изменена без пересчёта чисел.'
 unit=st.unit=target;$('notice46').textContent=st.note;recalc()
 }
 $('reset46').onclick=()=>index===0?(manual=false,states[0].unit='ex',states[0].values[0]='1',rates.open=false,sync(),draw()):populate(tools[index][2].map(x=>x[1]),'Пример расчёта. Введи свои значения.',[4,8].includes(index)?'div':'ex')
 $('copy46').onclick=async()=>{try{await navigator.clipboard.writeText(report);$('copy46').textContent='Скопировано'}catch{const ta=el('textarea',report);ta.readOnly=true;$('result46').append(ta);ta.select()}}
 return ()=>{sync();draw();check()}
}
