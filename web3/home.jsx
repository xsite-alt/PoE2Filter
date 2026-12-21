import React,{useState,useEffect,useRef} from 'react'
import {createPortal} from 'react-dom'
import {createRoot} from 'react-dom/client'
const portal=document.createElement('div');portal.id='portal3';document.body.append(portal)
const get=id=>document.getElementById(id)
const tools=[
[49,'Персонаж','Сравнение PoB, гайды и умный лутфильтр','sync poe.ninja mobalytics поб билд','M12 3a4 4 0 1 0 .01 0M4 21v-2q0-5 8-5t8 5v2'],
[44,'Анализатор','Сравни свойства двух предметов','вещи снаряжение бонусы','M3 5h18M12 2v19m-5 0h10M6 5l-4 9h8L6 5m12 0-4 9h8Z'],
[42,'Рынок','Проверь цены и историю курса','цена валюты валюта обмен div','M3 3v18h18M6 15l5-6 4 3 6-7'],
[46,'Калькуляторы','Рассчитай обмен и раздел добычи','кальк курс фарм','M5 2h14v20H5ZM8 6h8M8 11h2m4 0h2M8 15h2m4 0h2M8 18h2m4 0h2'],
[43,'Трекер фарма','Веди учёт затрат и прибыли','карты доход'],
[45,'Кампания','Отмечай пройденные этапы актов','маршрут'],
[47,'Билды','Подбери план развития','класс'],
[48,'Убежища','Посмотри галерею убежищ','hideout хайдаут'],
['editor','Редактор','Настрой правила показа добычи','фильтр лут'],
['wizard28','Мастер фильтра','Начни с готовых настроек','строгость'],
['board','Саундборд','Выбери звуки для находок','аудио'],
['simOpen','Симулятор','Проверь правила на примерах','дроп'],
['community','Сообщество','Найди работы игроков','публикации'],
['projects17','Мои проекты','Открой сохранённый фильтр','профиль'],
['open22','Стиль дропа','Измени рамки, лучи и метки','цвет'],
['open16','Экономика фильтра','Задай ценовые пороги','тир'],
['learn55','Обучение','Пройди первое знакомство с сайтом','помощь'],
['desktop','Для Windows','Статус разработки Desktop и Overlay','скачать приложение оверлей'],
['notes40','Что нового','История релизов сайта','изменения версии'],
['road','Путь HELLBOUND','Обновления и планы разработки','сакура история']]
const stages=[
 [330,357,'01','Лутфильтры','Готово','Начало проекта. Выбирай строгость фильтра, меняй правила и проверяй их в симуляторе.','editor'],
 [155,238,'2.0','Звуки и рынок','Готово','Собери личный набор звуков и следи за ценами на валюту и предметы.','board'],
 [256,140,'2.5','Персонаж PoB','Готово','Загрузи код или XML из Path of Building 2, чтобы открыть дерево талантов и посмотреть характеристики.',49],
 [400,87,'3.4','Путь персонажа','Готово','Импортируй героя, сохрани гайд и сравни связки с целевым PoB. Подбери правила лута под экипировку.',49],
 [533,175,'Sync','Расширение','В разработке','Тестируем перенос данных персонажа с Mobalytics. Полнота снимка зависит от доступных данных на странице.',49],
 [601,252,'PC','Desktop и Overlay','В планах','Приложение для Windows с горячими клавишами и облегчённым режимом Potato. Установщик пока не выпущен.','desktop']]
function paint(c){
 let seed=20261221
 const rand=()=>((seed=seed*16807%2147483647)/2147483647),ctx=c.getContext('2d')
 ctx.setTransform(2,0,0,2,0,0)
 const line=(pts,color,width)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.stroke()}
 const dot=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,6.284);ctx.fill()}
 for(let i=0;i<850;i++)dot(rand()*720,rand()*460,rand()*.8,'#ffe7c148')
 for(let r of [180,186,214]){ctx.lineWidth=.65;ctx.strokeStyle='#e2ba8044';ctx.beginPath();ctx.arc(367,235,r,0,6.29);ctx.stroke()}
 for(let i=0;i<120;i++){let a=i*Math.PI/60;dot(367+Math.cos(a)*199,235+Math.sin(a)*199,i%5?0.8:2,'#dfc58980')}
 dot(364,196,109,'#f0be7b22')
 for(let i=0;i<3;i++){
 let y=325+i*40
 for(let x=0;x<720;x++){let top=y-42*Math.sin(x/53+i)+Math.cos(x/17)*14+rand()*9;line([[x,top],[x,470]],['#312932','#251f28','#17171e'][i],1.3)}
 }
 ctx.lineCap='round'
 function twig(x,y,ang,len,w,d){
 let pts=[[x,y]]
 for(let j=0;j<4;j++){ang+=rand()*.49-.245;x+=Math.cos(ang)*len/4;y+=Math.sin(ang)*len/4;pts.push([x,y])}
 line(pts,'#19151c',w+1.1);line(pts,'#9e7164',w*.46)
 if(d){for(let a of [-1,1])twig(x,y,ang+a*(.2+rand()*.69),len*(.53+rand()*.26),w*.58,d-1)}
 else for(let i=0;i<18;i++){
 let dx=(rand()+rand()-1)*28,dy=(rand()+rand()-1)*18
 dot(x+dx,y+dy,.45+rand()*2.45,['#8e485caa','#b85e77bf','#da8693ce','#f4b2abcc','#ffe0c7bb'][Math.floor(rand()*5)])
 }
 }
 const boughs=[[[330,408],[335,351],[377,300],[344,266],[316,220],[328,188],[291,168],[256,140]],[[318,221],[279,245],[246,239],[209,255],[155,238],[112,248]],[[325,187],[374,156],[380,126],[400,87],[435,77]],[[348,270],[394,249],[444,248],[477,213],[533,175],[571,166]],[[445,247],[480,259],[534,240],[601,252],[650,226]],[[286,241],[234,210],[192,172],[126,168]],[[375,154],[428,161],[475,131],[520,125]]]
 for(const [i,pts] of boughs.entries()){
 for(let j=1;j<pts.length;j++){
 let [x,y]=pts[j], [u,v]=pts[j-1],w=(i?14:37)*(1-j/pts.length)+3
 let p=[[u,v],[(u+x)/2+rand()*10-5,(v+y)/2+rand()*10-5],[x,y]]
 line(p,'#120f15',w+3);line(p,'#654347',w);line(p.map(([a,b])=>[a-w*.27,b]),'#b17e6a',w*.12)
 for(let q=0;q<5;q++)line(p.map(([a,b])=>[a+w*(rand()-.5),b+rand()*4]),'#291d27ac',rand()*2)
 if(y<260){for(let q=0;q<3;q++)twig(x,y,-Math.PI*.5+(x<350?-1:1)*rand()*1.5,21+rand()*30,2.4,3)}
 }}
 for(let i=0;i<30;i++){const sign=i%2?1:-1;line([[333,363],[331+sign*rand()*40,391],[330+sign*rand()*95,405],[330+sign*rand()*170,411+rand()*25]],'#69464a91',rand()*6)}
 for(let p of boughs)line(p,'#e9bb76bc',1.25)
 for(let [x,y] of stages){const g=ctx.createRadialGradient(x,y,2,x,y,39);g.addColorStop(0,'#ffd397b5');g.addColorStop(1,'#dd7d4100');dot(x,y,39,g)}
}
function Tree({choose}){
 const ref=useRef()
 useEffect(()=>{paint(ref.current)},[])
 return <div className="hbTree"><canvas width="1440" height="920" ref={ref}/>{stages.map(([x,y,v,t,s],i)=><button key={v} className={'node3 n'+i} style={{left:x/7.2+'%',top:y/4.6+'%'}} aria-label={t+' · '+s} title={t+' · '+s} onClick={()=>choose(i)}><svg viewBox="0 0 40 40">{[0,72,144,216,288].map(a=><path key={a} transform={'rotate('+a+' 20 20)'} d="M20 20Q8 9 17 4L20 6 23 4Q32 9 20 20" fill="currentColor"/>)}<circle cx="20" cy="20" r="3" fill="#5a3430"/></svg><span>{v}</span></button>)}
 {Array.from({length:21},(_,i)=><i key={i} style={{left:10+i*39%86+'%',animationDelay:-i*.82+'s',animationDuration:7+i%6+'s'}}/>)}</div>
}
const read=k=>{try{return localStorage.getItem(k)}catch{}}
const home=get('home30'),mount=document.createElement('div')
mount.id='hb3';home.prepend(mount)
function App(){
 const [modal,set]=useState(''),[query,type]=useState(''),[pick,select]=useState(3),[motion,toggle]=useState(get('motion').checked)
 const [hero,setHero]=useState(get('current30').querySelector('b').textContent)
 const [status,profile]=useState(get('status30').textContent)
 const dialog=useRef(),input=useRef()
 function open(id){
 if(id==='road'){set('road');return}
 if(id==='desktop'||id==='search'){type('');set(id);return}
 dialog.current.close()
 if(typeof id==='number')window.go45(id)
 else get(id)?.click()
 if(typeof id==='number'||id==='editor'||id==='board')window.scrollTo(0,0)
 }
 useEffect(()=>{
 home.classList.add('live3');get('motion').addEventListener('change',e=>toggle(e.target.checked))
 get('new40').querySelector('h2').textContent='HELLBOUND v3.4'
 get('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>3.4 · Путь персонажа</h3><p>Открой «Персонаж». Импортируй PoB, выбери второй снимок для сравнения и нажми «Подобрать лут».</p><h3>3.1 · Пейзажи</h3><p>Выбери одну из десяти тем на главной. Настрой яркость и движение. Аккаунт теперь сохраняется между запусками браузера.</p><h3>3.0 · Путь HELLBOUND</h3><p>На главной выбери цветок на дереве, чтобы открыть историю обновлений. Нажми Ctrl K для поиска инструмента. В редакторе это сочетание открывает поиск предметов.</p>')
 const s=get('status30'),obs=new MutationObserver(()=>profile(s.textContent))
 const caption=get('current30').querySelector('b');new MutationObserver(()=>setHero(caption.textContent)).observe(caption,{childList:true});obs.observe(s,{subtree:true,childList:true,characterData:true})
 const key=e=>{if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&get('desk').hidden&&!document.querySelector('dialog[open]')){e.preventDefault();e.stopImmediatePropagation();open('search')}}
 window.addEventListener('keydown',key,true)
 const b=document.createElement('button');b.id='lookup3';b.title='Поиск по инструментам';b.setAttribute('aria-label','Поиск по инструментам');b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>';b.onclick=()=>open('search');get('end11').prepend(b)
 const vis=()=>home.classList.toggle('pause3',home.hidden||document.hidden)
 document.addEventListener('visibilitychange',vis);new MutationObserver(vis).observe(home,{attributes:true,attributeFilter:['hidden']});vis()
 },[])
 useEffect(()=>{if(modal){if(!dialog.current.open)dialog.current.showModal();if(modal==='search')input.current.focus()}},[modal])
 const results=tools.filter(t=>t.slice(1,4).join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 const [,,version,title,state,desc,target]=stages[pick]
 return <div className={motion?'motion3':'still3'}>
 <div className="hero3">
 <Tree choose={i=>{select(i);open('road')}}/>
 <div className="copy3"><div className="label3">PATH OF EXILE 2　 /　 TOOLKIT 3.4</div>
 <h2>Твой путь<br/><em>в Рэкласте</em></h2>
 <p>Настрой лутфильтр, проверь экипировку и спланируй развитие персонажа.</p>
 <div className="actions3"><button className="primary3" onClick={()=>open('editor')}>Открыть редактор　↗</button><button onClick={()=>open('search')}>Поиск　<kbd>Ctrl K</kbd></button></div>
 <button className="text3" onClick={()=>open('wizard28')}>Собрать фильтр с мастером　→</button></div>
 <div className="foot3"><button onClick={()=>get('skins').showModal()}>◐　Темы</button><button onClick={()=>open('road')}>✧　Путь HELLBOUND　→</button><button aria-pressed={motion} onClick={()=>{get('motion').click()}}>Анимация {motion?'●':'○'}</button></div></div>
 <div className="heading3"><h3>Быстрый доступ</h3><button className="text3" onClick={()=>open('search')}>Все инструменты　→</button></div>
 <div className="grid3">{tools.slice(0,4).map(([id,t,d,,path])=><button key={id} onClick={()=>open(id)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={path}/></svg><strong>{t}　↗</strong><span>{d}</span></button>)}</div>
 <div className="bottom3"><div><small>{hero.toUpperCase()}</small><strong>{status||'Мой фильтр'}</strong><button onClick={()=>open('projects17')}>Мои проекты</button> <button onClick={()=>open('learn55')}>Обучение</button></div>
 <div><small>WINDOWS　 /　 В ПЛАНАХ</small><strong>HELLBOUND Desktop</strong><button onClick={()=>open('desktop')}>О приложении　→</button></div></div>
 <div className="heading3"><label><input type="checkbox" defaultChecked={get('landing30').checked} onChange={()=>get('landing30').click()}/> Открывать главную при запуске</label><button className="text3" onClick={()=>open('kits39')}>Звуковые наборы ↗</button></div>
 {createPortal(<dialog ref={dialog} id="hbDialog" onClose={()=>set('')}><button className="x3" aria-label="Закрыть" onClick={()=>dialog.current.close()}>×</button>
 {modal==='search'?<><h3>Поиск по инструментам</h3><input ref={input} placeholder="Например, цена, PoB или звук" aria-label="Поиск" value={query} onChange={e=>type(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&results.length)open(results[0][0])}}/><div className="results3">{results.map(([id,t,d])=><button key={id} onClick={()=>open(id)}><b>{t}</b><span>{d}</span></button>)}{!results.length&&<p>Совпадений нет. Попробуй другое название.</p>}</div></>:modal==='road'?<>
 <div className="label3">ПУТЬ HELLBOUND</div><h3>{title}</h3><small>{version}　·　{state}</small><p>{desc}</p><div className="milestones3">{stages.map((s,i)=><button key={i} aria-pressed={i===pick} onClick={()=>select(i)}>{s[3]}<span>{s[4]}</span></button>)}</div><button className="primary3" onClick={()=>{if(target==="skins"){set("");get("skins").showModal()}else open(target)}}>{target==='desktop'?'О приложении':'Перейти　→'}</button>
 </>:modal==='desktop'?<><div className="label3">WINDOWS　 /　 В ПЛАНАХ</div><h3>HELLBOUND Desktop</h3><p>Планируем быстрый анализ предметов поверх игры, закреплённые подсказки по билду и режим Potato для слабых ПК.</p><p>Установщика пока нет. Ссылка на скачивание появится здесь после выпуска первой сборки.</p><button onClick={()=>{select(5);open('road')}}>Планы разработки</button></>:null}
 </dialog>,portal)}</div>
}
createRoot(mount).render(<App/>)
