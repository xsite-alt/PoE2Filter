const SEED100={"league": "Conquerors of Wraeclast", "epoch": 1797750000, "pairs": [["vaal", "gcp", 65, 15], ["vaal", "gex", 146, 51], ["vaal", "chaos", 86340, 30390], ["vaal", "div", 58617, 1068], ["vaal", "art", 29, 6], ["vaal", "alch", 180, 852], ["vaal", "annul", 196, 18], ["vaal", "ex", 20486, 110200], ["vaal", "chance", 227, 49], ["vaal", "regal", 56, 362], ["vaal", "pex", 49, 3], ["gcp", "chaos", 37270, 8576], ["gcp", "div", 11756, 162], ["gcp", "art", 9, 9], ["gcp", "alch", 12, 171], ["gcp", "annul", 84, 8], ["gcp", "ex", 15493, 67070], ["gcp", "chance", 19, 13], ["gcp", "regal", 6, 138], ["gex", "chaos", 24809, 17713], ["gex", "div", 21064, 798], ["gex", "alch", 2, 4], ["gex", "annul", 130, 26], ["gex", "ex", 9352, 121340], ["gex", "regal", 5, 5], ["gex", "pex", 10, 1], ["chaos", "div", 4477942, 201337], ["chaos", "art", 681, 11368], ["chaos", "alch", 7533, 92037], ["chaos", "annul", 133000, 21445], ["chaos", "ex", 98778, 1390712], ["chaos", "chance", 10666, 12892], ["chaos", "regal", 2008, 29635], ["chaos", "pex", 191822, 4456], ["div", "art", 22, 2332], ["div", "alch", 316, 59469], ["div", "annul", 7293, 24785], ["div", "ex", 14430, 4246403], ["div", "chance", 529, 12792], ["div", "regal", 65, 14701], ["div", "pex", 10207, 5123], ["art", "alch", 29, 52], ["art", "ex", 10730, 14572], ["art", "chance", 32, 8], ["art", "regal", 17, 182], ["alch", "annul", 577, 17], ["alch", "ex", 31355, 54604], ["alch", "chance", 351, 39], ["alch", "regal", 214, 359], ["annul", "ex", 3339, 258162], ["annul", "chance", 20, 90], ["annul", "regal", 3, 114], ["ex", "chance", 59048, 5846], ["ex", "regal", 19413, 18208], ["ex", "pex", 135437, 256], ["chance", "regal", 24, 428]]};
function setupExchange100({snapshot,fmt,date,go45}){
 const page=$('page50'),units=['div','ex','chaos','vaal','regal','annul','alch','chance','gcp','art','gex','pex']
 const descriptions=['Divine Orb','Exalted Orb','Chaos Orb','Vaal Orb','Regal Orb','Orb of Annulment','Orb of Alchemy','Orb of Chance',"Gemcutter’s Prism","Artificer’s Orb","Greater Exalted Orb","Perfect Exalted Orb"]
 const get=k=>$(k+'100'),options=units.map((u,i)=>'<option value="'+u+'">'+u+' · '+descriptions[i]+'</option>').join('')
 const field=(id,label,v,min=0,max=1000000000)=>'<label>'+label+'<input id="'+id+'100" type=number min="'+min+'" max="'+max+'" value="'+v+'" step="1" placeholder="—"></label>'
 const sel=(id,label)=>'<label>'+label+'<select id="'+id+'100">'+options+'</select></label>'
 page.innerHTML=`<header><div><small id="realm100"></small><h2>Биржа</h2></div><button id="refresh100">Обновить историю</button></header>
 <div id="nav100"></div>
 <div class="grid100"><aside>
 <div class="card100"><strong id="strategy100">Параметры</strong><div class="cols100" id="main100">${sel('start','Отдаю')}${field('cash','Капитал',1,1,1000000)}${sel('target','Получаю')}${field('want','Нужно',1,1,1000000)}</div>
 <details id="protect100"><summary>Защита сделки</summary><div class="cols100">${field('min','Минимум, %',3,0,1000)}${field('risk','Запас на шаг, %',2,0,50)}${field('age','Курс, мин',2,1,60)}${field('gold','Золото в запасе','')}</div>
 <small>Запас уменьшает выдачу на каждом шаге. Если в лоте одна сфера, увеличиваем её цену с округлением вверх. Полные лоты, объём и золото проверяются отдельно. Без указанного бюджета лимита золота нет.</small><label><input type=checkbox id="strict100" checked> Скрыть слабые варианты</label>
 <div id="exclude100"></div></details>
 <details><summary>Уведомления</summary><label><input type=checkbox id="inside100" checked> На сайте</label><label><input type=checkbox id="audio100"> Звук</label><label><input type=checkbox id="desktop100"> Системные</label><small>Только для новых проверенных маршрутов по введённым курсам, пока страница открыта. Порог задаётся в защите.</small></details></div>
 <div class="card100"><strong>Курс из игры</strong><form id="offer100"><div class="cols100">${sel('from','Отдаю')}${sel('to','Получаю')}${field('give','Количество',1,1)}${field('take','Количество','',1)}${field('cap','Доступно лотов','',1)}${field('fee','Золота за лот','')}</div><button>Добавить курс</button></form>
 <small>Один лот — вся указанная пара чисел. Обратный курс добавляется отдельно. Неизвестный объём или золото оставь пустым.</small><div id="offers100"></div></div>
 </aside><main><div id="banner100"></div><div id="active100"></div><div id="result100"></div></main></div>`
 const btn=(label,fn)=>{const b=el('button',label);b.onclick=fn;return b},add=(parent,cls,...nodes)=>{let d=el('div','');d.className=cls;d.append(...nodes);parent.append(d);return d}
 const num=k=>get(k).value===''?null:get(k).valueAsNumber
 const valid=k=>get(k).validity.valid
 const show=(x,u='')=>fmt(x)+' '+u,clock=t=>new Date(t).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'}), key=(a,b)=>a+'>'+b
 let league='',state,mode=0,feed=null,querying=false,notice='',seen=new Set(),wasOpen=false
 const modes=['Арбитраж','Выгодный обмен','Курсы и объёмы','Мои сделки']
 function save(){try{localStorage.setItem('hb100.'+league,JSON.stringify(state))}catch{notice='Не удалось сохранить сделки в браузере'}}
 function switchLeague(){
 const l=snapshot()?.league||feed?.league||SEED100.league
 if(l===league)return
 league=l;state=read10('hb100.'+league,null)||{quotes:{},stars:[],history:[],log:[],active:null}
 seen.clear();get('realm').textContent=league;notice=''
 }
 function accept(x){
 if(!x||!Array.isArray(x.pairs)||!Number.isFinite(x.epoch)||x.epoch*1000>Date.now()+60000||typeof x.league!=='string')return
 if(!x.pairs.every(p=>Array.isArray(p)&&p.length===4&&units.includes(p[0])&&units.includes(p[1])&&p.slice(2).every(n=>Number.isSafeInteger(n)&&n>0)))return
 const old=read10('hb100.prices.'+x.league,null)
 if(!old||x.epoch>=old.epoch){
 write10('hb100.prices.'+x.league,x)
 const tag='hb100.day.'+x.league,day=read10(tag,[]).filter(t=>t.epoch>x.epoch-86400&&t.epoch!==x.epoch)
 day.push(x);write10(tag,day.slice(-24))
 }
 feed=x
 }
 accept(SEED100)
 window.addEventListener('pairs100',e=>{accept(e.detail);if(!page.hidden)render()})
 async function refresh(){
 if(querying)return
 querying=true;get('refresh').disabled=true;notice='Проверяю источник…';render()
 try{const ok=await exchange42.refresh();notice=ok?'Проверка завершена. Сверь время среза.':'Источник недоступен. Показана сохранённая история.'}
 catch{notice='Ошибка обновления. Срез не изменился.'}
 finally{querying=false;get('refresh').disabled=false;render()}
 }
 get('refresh').onclick=refresh
 get('cash').oninput=get('want').oninput=()=>render()
 get('target').value='ex';get('to').value='chaos'
 for(const id of ['give','take'])get(id).required=true
 get('risk').step=get('min').step='0.1'
 for(const [i,m] of modes.entries())get('nav').append(btn(m,()=>{mode=i;notice='';render()}))
 for(const u of units){const l=el('label',''),c=el('input','');c.type='checkbox';c.checked=true;c.value=u;l.append(c,u);get('exclude').append(l)}
 get('desktop').onchange=async()=>{if(get('desktop').checked&&(!window.Notification||await Notification.requestPermission()!=='granted')){get('desktop').checked=false;notice='Браузер не разрешил уведомления.';render()}}
 page.querySelector('aside>.card100').onchange=()=>render()
 get('offer').onsubmit=e=>{
 e.preventDefault();switchLeague()
 const a=get('from').value,b=get('to').value
 if(a===b){notice='Выбери две разные валюты.';render();return}
 state.quotes[key(a,b)]={a,b,x:num('give'),y:num('take'),max:num('cap'),fee:num('fee'),ts:Date.now()}
 save();notice='Курс сохранён · '+a+' → '+b
 get('from').value=b;get('to').value=b==='chaos'?'ex':b==='ex'?'div':b==='div'?'chaos':'div'
 get('give').value=1;for(const k of ['take','cap','fee'])get(k).value=''
 render()
 }
 const age=q=>(Date.now()-q.ts)/60000
 function quotes(){
 const container=get('offers');container.replaceChildren()
 for(const [k,q] of Object.entries(state.quotes)){
 const edit=btn(show(q.x,q.a)+' → '+show(q.y,q.b),()=>{
 for(const [id,v] of Object.entries({from:q.a,to:q.b,give:q.x,take:q.y,fee:q.fee,cap:q.max}))get(id).value=v??''
 get('take').focus()
 })
 const del=btn('×',()=>{delete state.quotes[k];save();render()});del.title='Удалить курс'
 add(container,'line100',edit,el('small',age(q)>num('age')?'Истёк':clock(q.ts)),del)
 }
 }
 // One independent directed quote per edge. Historical volumes never fill gaps in a live route.
 function graph(hist){
 const g={},allowed=new Set([...get('exclude').querySelectorAll(':checked')].map(c=>c.value))
 for(const u of units)g[u]=[]
 function push(q){if(allowed.has(q.a)&&allowed.has(q.b))g[q.a].push(q)}
 if(hist){for(const [a,b,x,y] of hist.pairs){push({a,b,x,y,h:true});push({a:b,b:a,x:y,y:x,h:true})}}
 else for(const q of Object.values(state.quotes))if(age(q)>=0&&age(q)<=num('age'))push(q)
 return g
 }
 function routes(g,a,b,limit=4){
 const paths=[]
 function walk(u,path,used){
 for(const q of g[u]){
 const next=[...path,q]
 if(q.b===b){if(a!==b||next.length>=2)paths.push(next)}
 else if(next.length<limit&&!used.includes(q.b))walk(q.b,next,[...used,q.b])
 }
 }
 walk(a,[],[a]);return paths
 }
 function calc(path,capital,want=0,risk=0){
 let need=want,steps=[],gold=0,unknown=false,spare={},thin=false
 const factor=1-risk/100
 if(want)for(const q of [...path].reverse()){
 const lots=Math.ceil(need/(q.y===1?1:q.y*factor)-1e-10)
 need=q.h?Math.ceil(need*q.x/(q.y*factor)-1e-10):lots*(q.y===1?Math.ceil(q.x/factor):q.x)
 if(!Number.isSafeInteger(need)||need<1)return null
 }
 let start=want?need:capital,n=start
 for(const q of path){
 const cost=!q.h&&q.y===1?Math.ceil(q.x/factor):q.x
 const lots=q.h?n/q.x:Math.floor(n/cost)
 if(lots<=0||q.max!=null&&lots>q.max)return null
 let pay=q.h?n:lots*cost,got=Math.floor(lots*q.y*(!q.h&&q.y===1?1:factor)+1e-9)
 if(got<1||!Number.isSafeInteger(got))return null
 if(q.h&&pay>q.x*.01)thin=true
 if(n>pay)spare[q.a]=(spare[q.a]||0)+n-pay
 if(q.max==null||q.fee==null)unknown=true
 gold+=lots*(q.fee||0)
 steps.push({q,pay,got,lots});n=got
 }
 if(want&&n<want||!Number.isSafeInteger(Math.round(gold)))return null
 const a=path[0].a,last=path.at(-1)
 let gain=n+(spare[a]||0)-start
 // Value unsold change conservatively at the last quote, never count a fractional lot as executed.
 if(!want&&last.b===a&&last.a!==a)gain+=(spare[last.a]||0)*last.y*factor/last.x
 const score=want?start:100*gain/start
 return {path,start,n,gain,score,steps,spare,gold,unknown,thin}
 }
 const pathName=p=>[p[0].a,...p.map(q=>q.b)].join(' → ')
 function riskOK(c){return c&&!c.thin&&(num('gold')===null||!c.unknown&&c.gold<=num('gold'))}
 function best(g,a,b,n,want,strict){
 const out=[]
 for(const path of routes(g,a,b)){
 if(path[0].h&&a===b&&path.length===2)continue
 const c=calc(path,n,want),safe=calc(path,n,want,num('risk'))
 if(!c)continue
 c.safe=safe;c.name=pathName(path)
 c.ok=!!riskOK(safe)&&!c.thin&&riskOK(c)&&(want?safe.start<=n:safe.score>=num('min'))
 if(want&&c.start>n)continue
 if(!want&&c.score<=0)continue
 if(strict&&(!c.ok||!path[0].h&&c.unknown))continue
 out.push(c)
 }
 return out.sort((x,y)=>Number(state.stars.includes(y.name))-Number(state.stars.includes(x.name))||Number(y.ok)-Number(x.ok)||(want?x.start-y.start:y.score-x.score))
 }
 const cash=t=>Object.entries(t).filter(([,v])=>v).map(([k,v])=>show(v,k)).join(' + ')||'—'
 const percent=v=>(v>0?'+':'')+fmt(+v.toFixed(2))+'%'
 function signal(c){
 const text='Проверенный ввод · '+c.name+' · '+percent(c.score)
 if(get('inside').checked)notice=text
 if(get('audio').checked)new Audio(media12('tone802')).play().catch(()=>{})
 if(get('desktop').checked&&window.Notification?.permission==='granted')try{new Notification('HELLBOUND',{body:text})}catch{}
 }
 function card(parent,c,base,hist,ref){
 const p=c.path,title=c.name,a=p[0].a,b=p.at(-1).b,star=state.stars.includes(title),buy=a!==b
 const high=!hist&&c.ok&&!c.unknown
 const label=hist?'История · '+(c.thin?'низкий объём':!c.ok?'не проходит защиту':'проверить в игре'):!c.ok?'Защита не пройдена':c.unknown?'Не хватает данных':'Полный ручной ввод'
 const box=add(parent,'card100 route100')
 const fav=btn(star?'★':'☆',()=>{state.stars=star?state.stars.filter(n=>n!==title):[...state.stars,title];save();render()})
 fav.title='Избранное'
 const amount=buy?show(c.start,a):percent(c.score)
 add(box,'line100',fav,el('strong',title),el('b',amount))
 const badge=el('small',label);badge.className=high?'ok100':'warn100'
 const spare=cash(c.spare),div=a==='div'?1:ref
 const detail=buy?'Получишь '+show(c.n,b)+(base?' · экономия '+show(base.start-c.start,a):' · без прямого курса'):'На выходе '+show(c.n,a)+(spare!=='—'?' + '+spare:'')+(div?' · оценка прибыли ≈ '+show(c.gain/div,'div'):' · нет оценки в div')
 box.append(badge,el('p',detail))
 box.append(el('small','С запасом '+num('risk')+'% на шаг · '+(!c.safe?'не хватает на лот':buy?show(c.safe.start,a):percent(c.safe.score))+'   /   Золото · '+(p.some(q=>q.fee==null)?'нет данных':fmt(c.gold))))
 const d=el('details','');d.append(el('summary','Шаги и объёмы'))
 if(!hist){
 let capacity=Infinity,ratio=1
 for(const q of p){if(q.max==null){capacity=null;break}capacity=Math.min(capacity,Math.floor(q.max*q.x/ratio));ratio*=q.y/q.x}
 d.append(el('small','Ориентир по объёму · '+(capacity===null?'неизвестно':show(capacity,a))+' · до округления лотов'))
 }
 for(const {q,pay,got,lots} of c.steps){
 const row=add(d,'step100',el('b',show(pay,q.a)+' → '+show(got,q.b)),el('small',hist?'За час · '+show(q.x,q.a)+' ↔ '+show(q.y,q.b):'Лотов · '+lots+' из '+(q.max??'?')+' · '+clock(q.ts)))
 row.append(btn('Сверить',()=>{get('from').value=q.a;get('to').value=q.b;get('give').value=pay;get('take').value='';get('fee').value=get('cap').value='';get('take').focus()}))
 }
 if(!buy){
 const optimize=btn('Подобрать капитал',()=>{
 let opt=null
 for(let n=1;n<=Math.min(num('cash'),5000);n++){const x=calc(p,n,0,num('risk'));if(riskOK(x)&&x.score>=num('min')&&(!opt||x.gain>opt.gain))opt=x}
 optimize.textContent=opt?'До 5 000 · '+show(opt.start,a)+' → '+percent(opt.score):'До 5 000 подходящей суммы нет'
 })
 d.append(optimize)
 }
 box.append(d)
 if(high&&!state.active)box.append(btn('Начать сделку',()=>{
 if(p.some(q=>age(q)<0||age(q)>num('age'))){render();return}
 state.active={title,initial:c.start,a,b,balances:{[a]:c.start},todo:p.map(q=>q.b),spent:0,done:[],current:a,goal:buy?num('want'):0,started:Date.now()};save();render()
 }))
 }
 function follow(){
 const box=get('active');box.replaceChildren()
 const t=state.active;if(!t)return
 const a=t.current,b=t.todo[0],q=state.quotes[key(a,b)],n=t.balances[a]||0
 const panel=add(box,'card100',el('strong','Сделка · '+t.title),el('p',cash(t.balances)+' · потрачено золота '+fmt(t.spent)))
 for(const line of t.done)panel.append(el('small',line))
 if(b){
 const fresh=q&&age(q)>=0&&age(q)<=num('age')
 const plan=routes(graph(null),a,t.b).map(p=>calc(p,n)).filter(c=>c&&!c.unknown&&(num('gold')==null||c.gold+t.spent<=num('gold'))).sort((x,y)=>y.n-x.n)
 let route=t.todo.map((u,i)=>state.quotes[key(i?t.todo[i-1]:a,u)])
 const ok=route.every(x=>x&&age(x)>=0&&age(x)<=num('age'))
 const calcNow=ok&&calc(route,n),safe=ok&&calc(route,n,0,num('risk'))
 const recommended=safe&&calcNow&&!calcNow.unknown&&!safe.unknown&&(num('gold')==null||t.spent+Math.max(safe.gold,calcNow.gold)<=num('gold'))&&(t.goal?safe.n+(t.balances[t.b]||0)>=t.goal:safe.gain+n+(t.done.length?t.balances[t.b]||0:0)>=t.initial*(1+num('min')/100))
 panel.append(el('p','Следующий шаг · '+a+' → '+b))
 if(calcNow)panel.append(el('small','Ожидается за остаток · '+show(calcNow.n,t.b)+(cash(calcNow.spare)!=='—'?' + '+cash(calcNow.spare):'')))
 if(!recommended)panel.append(el('p','Пауза. Сверь все оставшиеся курсы, объёмы и бюджет. Условия изменились или порог не пройден.'))
 if(plan.length&&pathName(plan[0].path)!==pathName(t.todo.map((u,i)=>({a:i?t.todo[i-1]:a,b:u})))){
 panel.append(btn('Другой путь · '+pathName(plan[0].path)+' · '+show(plan[0].n,t.b),()=>{t.todo=plan[0].path.map(x=>x.b);save();follow()}))
 }
 const f=el('form',''),s=calcNow?.steps[0]
 f.innerHTML='<div class="cols100">'+field('paid','Отдано · '+a,s?.pay??'',1,n)+field('got','Получено · '+b,'',1)+field('tax','Ушло золота',fresh&&s&&q.fee!=null?q.fee*s.lots:'',0)+'</div><button>Записать факт обмена</button>'
 for(const k of f.querySelectorAll('input'))k.required=true
 f.onsubmit=e=>{e.preventDefault();if((!recommended||route.some(x=>!x||age(x)>num('age')))&&!confirm('Записать уже выполненный обмен несмотря на предупреждение?'))return
 delete state.quotes[key(a,b)];t.balances[a]-=num('paid');t.balances[b]=(t.balances[b]||0)+num('got');t.spent+=num('tax');t.done.push(show(num('paid'),a)+' → '+show(num('got'),b));t.current=t.todo.shift();save();render()}
 panel.append(f)
 }
 panel.append(btn(b?'Остановить и сохранить остатки':'Завершить',()=>{
 if(b&&!confirm('Завершить сопровождение и записать остатки?'))return
 const diff={...t.balances};diff[t.a]-=t.initial
 if(t.done.length)state.log=[{text:t.title+' · '+(b?'остановлено':'итог')+' · '+cash(diff)+' · золото '+t.spent,ts:Date.now()},...state.log].slice(0,100)
 state.active=null;save();render()
 }))
 }
 function benchmark(hist,banner){
 if(!hist)return
 const g=graph(hist),ab=g.div.find(q=>q.b==='chaos'),bc=g.chaos.find(q=>q.b==='ex'),ca=g.ex.find(q=>q.b==='div')
 if(!ab||!bc||!ca)return
 const n=mode===0&&get('start').value==='div'&&num('cash')>0&&valid('cash')?num('cash'):1
 const y=Math.floor(n*ab.y/ab.x),z=Math.floor(y*bc.y/bc.x),cost=Math.ceil(n*ca.x/ca.y)
 const summary=add(banner,'card100 example100',el('small','Сравнение по часовому срезу · округление до целых сфер'))
 const tiles=add(summary,'tiles100')
 for(const [u,v,title] of [['div',n,'Начало'],['chaos',y,'Через Chaos'],['ex',z,'Получилось'],['ex',cost,'Выкуп '+n+' div']]){
 const tile=add(tiles,'',el('small',title));tile.append(icon10({div:'divine',ex:'item6',chaos:'item5'}[u]),el('b',show(v,u)))
 }
 summary.append(el('strong','Разница по истории · '+(z>cost?'+':'')+show(z-cost,'ex')))
 const k=1-num('risk')/100
 const safe=Math.floor(Math.floor(n*ab.y/ab.x*k)*bc.y/bc.x*k)-Math.ceil(n*ca.x/ca.y/k)
 summary.append(el('small','При запасе '+fmt(num('risk'))+'% на шаг · '+show(safe,'ex')+'. Без проверки лотов и золота. Сверь все три курса в игре.'))
 }
 function render(){
 switchLeague();quotes();follow()
 const hist=read10('hb100.prices.'+league,null),r=get('result'),banner=get('banner')
 banner.replaceChildren();r.replaceChildren()
 for(const [i,x] of [...get('nav').children].entries())x.setAttribute('aria-pressed',String(i===mode))
 for(const k of ['target','want'])get(k).parentNode.hidden=mode!==1
 get('main').hidden=mode>1
 const a=get('start').value,b=mode===1?get('target').value:a,n=num('cash'),want=mode===1?num('want'):0
 const note=()=>{if(notice)banner.prepend(el('p',notice))}
 banner.append(el('small',hist?'PoE2Scout · '+date(hist.epoch*1000)+' · '+hist.pairs.length+' пар · история за час, без текущих заявок':'Нет среза для этой лиги. Можно внести курсы из игры.'))
 if(mode===0)benchmark(hist,banner)
 if(mode===3){
 note()
 if(state.stars.length){
 r.append(el('h3','Избранные цепочки'))
 for(const name of state.stars)add(r,'line100',el('strong',name),btn('Убрать',()=>{state.stars=state.stars.filter(x=>x!==name);save();render()}))
 }
 for(const [label,items] of [['Выполненные обмены',state.log],['Последние сигналы',state.history]]){
 r.append(el('h3',label));if(!items.length)r.append(el('small','Пока пусто'))
 for(const x of items.slice(0,15))add(r,'card100',el('small',date(x.ts)),el('p',x.text))
 }
 return
 }
 if(mode===2){
 note();r.append(el('h3','Объёмы за час'))
 if(hist){
 const day=read10('hb100.day.'+league,[]),rank=[]
 for(const u of units.filter(k=>k!=='div')){
 const series=day.map(t=>{const row=t.pairs.find(([a,b])=>a==='div'&&b===u||b==='div'&&a===u);return !row?null:row[0]==='div'?row[2]/row[3]:row[3]/row[2]}).filter(Boolean)
 if(series.length>1)rank.push([u,(series.at(-1)/series[0]-1)*100])
 }
 const d=el('details','');d.append(el('summary','Изменение цены в div · срезы за последние 24 ч до снимка'))
 if(!rank.length)d.append(el('p','Нужны два разных часовых среза. Они накапливаются в браузере.'))
 else for(const [u,v] of rank.sort((a,b)=>b[1]-a[1]))add(d,'row100',el('strong',u),el('span',percent(v)))
 r.append(d)
 }
 if(hist)for(const [x,y,i,j] of hist.pairs){
 add(r,'row100',el('b',x+' → '+y),el('span','1 '+x+' ≈ '+show(j/i,y)),el('small',show(i,x)+' ↔ '+show(j,y)))
 }
 return
 }
 if(!['cash','min','risk','age','gold','want'].every(valid)||!n||num('min')==null||num('risk')==null||!num('age')||mode===1&&(!want||a===b)){r.append(el('p','Проверь числа и выбери разные валюты для покупки.'));return}
 const seenNow=new Set()
 for(const h of [null,hist||false]){
 if(h===false)continue
 const g=graph(h),all=best(g,a,b,n,want,get('strict').checked)
 const direct=want&&g[a].find(q=>q.b===b),base=direct&&calc([direct],n,want)
 const ref=g.div.find(q=>q.b===a)
 r.append(el('h3',h?'Идеи по истории':'Курсы из игры'))
 if(h)r.append(el('small','Расчёт по отношению объёмов. Доли округляются вниз, лимит для отбора — 1% часового объёма. Это не гарантия исполнения.'))
 if((h||Object.keys(state.quotes).length)&&!all.length&&get('strict').checked){
 const loose=best(g,a,b,n,want,false)
 if(loose.length)r.append(el('small','Защита скрыла вариантов · '+loose.length+'. Для просмотра отключи «Скрыть слабые варианты».'))
 }
 if(!all.length)r.append(el('p',!h&&!g[a].length?'Добавь направленные курсы из игры. Например, div → chaos → ex → div.':'Подходящих маршрутов нет. Проверь капитал и условия защиты.'))
 for(const c of all.slice(0,6)){
 card(r,c,base,h,ref&&ref.y/ref.x)
 if(!h&&c.ok&&!c.unknown&&!want){
 seenNow.add(c.name)
 if(!seen.has(c.name)&&!state.active){
 state.history.unshift({ts:Date.now(),text:c.name+' · '+percent(c.score)+' · '+show(n,a)});state.history.splice(50)
 if(seenNow.size===1)signal(c)
 save()
 }
 }
 }
 }
 if(!want)seen=seenNow;note()
 }
 let timer=0,expiry=''
 setInterval(()=>{
 if(page.hidden||$('tools45').hidden||document.hidden||page.contains(document.activeElement)&&document.activeElement.matches('input,select')||get('active').querySelector('form')&&[...get('active').querySelectorAll('input')].some(i=>i.id==='got100'&&i.value))return
 const marker=Object.keys(state?.quotes||{}).filter(k=>age(state.quotes[k])>num('age')).join(',')
 if(marker!==expiry){expiry=marker;render()}
 if(Date.now()-timer>300000){timer=Date.now();refresh()}
 },5000)
 return ()=>{timer=Date.now();render();if(!wasOpen){wasOpen=true;refresh()}}
}
