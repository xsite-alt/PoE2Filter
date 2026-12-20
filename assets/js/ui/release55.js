;(()=>{
 const tour=el('dialog','')
 tour.id='tour55';tour.setAttribute('aria-labelledby','title55')
 tour.innerHTML='<div id="spot55" aria-hidden="true"></div><section id="card55"><div class="row"><small id="step55" class="grow"></small><button id="exit55">Закрыть</button></div><progress id="bar55"></progress><div aria-live="polite"><h2 id="title55"></h2><p id="note55"></p></div><div class="row"><button id="prev55">Назад</button><span class="grow"></span><button class="main" id="next55">Далее →</button></div></section>'
 document.body.append(tour)
 const steps=[
 ['profile','Выбери этап игры','Профиль определяет, какие вещи попадают в фильтр. Выбери вариант для кампании, если ещё проходишь акты. Для карт начни с Endgame.'],
 ['strictQuick14','Настрой строгость','Чем выше строгость, тем меньше предметов видно на земле. Начни с мягкого варианта и повышай строгость, когда ненужный лут начнёт мешать.'],
 ['itemQ','Найди предмет','Введи, например, Divine Orb и выбери предмет в результатах. Чтобы увидеть цены, открой «Вид» и нажми «Показать цены».'],
 ['q','Назначь звук','Найди запись и прослушай её перед назначением. Проверь, что над списком показан нужный предмет. Ползунок регулирует громкость сигнала.'],
 ['looks50','Выдели ценный дроп','В «Оформлении» выбери стиль подписи или измени рамку и цвет. Проверь, что текст читается на фоне.'],
 ['simOpen','Проверь результат','В симуляторе выбери локацию и предмет. Нажми «Показать дроп». Если предмет не виден, открой разбор и посмотри, какое правило сработало.'],
 ['more50','Найди ошибки','В меню открой «Анализ фильтра». Сначала посмотри группу «Исправить». Раскрой строку, чтобы прочитать рекомендацию.'],
 ['save','Скачай фильтр','Здесь скачивается ZIP с фильтром и звуками. Распакуй их вместе, сохрани структуру папок и выбери фильтр в настройках игры.']
 ]
 let index=0,wasFolded=false,frame
 function place(){
  if(!tour.open)return
  const target=$(steps[index][0]),card=$('card55'),spot=$('spot55')
  const r=target.getBoundingClientRect(),w=innerWidth,h=innerHeight
  const left=Math.max(5,r.left-5),top=Math.max(5,r.top-5),bottom=Math.min(h-5,r.bottom+5)
  Object.assign(spot.style,{left:left+'px',top:top+'px',width:Math.max(0,Math.min(w-5,r.right+5)-left)+'px',height:Math.max(0,bottom-top)+'px'})
  const below=h-bottom-22,above=top-22,down=below>=above
  card.style.maxHeight=Math.max(115,down?below:above)+'px'
  card.style.left=Math.max(10,Math.min(w-card.offsetWidth-10,(r.left+r.right-card.offsetWidth)/2))+'px'
  card.style.top=Math.max(8,down?bottom+12:top-12-card.offsetHeight)+'px'
 }
 function display(i){
  index=i
  const [key,title,body]=steps[i]
  $('title55').textContent=title;$('note55').textContent=body
  $('step55').textContent='Редактор  /  '+(i+1)+' из '+steps.length
  $('bar55').max=steps.length;$('bar55').value=i+1
  $('prev55').disabled=i===0;$('next55').textContent=i===steps.length-1?'К редактору':'Далее →'
  const t=$(key),r=t.getBoundingClientRect()
  if(r.top<8||r.bottom>innerHeight-8)t.scrollIntoView({block:'nearest',behavior:'instant'})
  $('card55').scrollTop=0;place()
  cancelAnimationFrame(frame);frame=requestAnimationFrame(place)
 }
 function start(){
  $('editor').click()
  wasFolded=$('panels11').classList.contains('fold15')
  if(wasFolded)$('fold15').click()
  tour.showModal();display(0);$('next55').focus({preventScroll:true})
 }
 $('next55').onclick=()=>index===steps.length-1?tour.close():display(index+1)
 $('prev55').onclick=()=>{if(index)display(index-1)}
 $('exit55').onclick=()=>tour.close()
 tour.onclose=()=>{if(wasFolded&&!$('panels11').classList.contains('fold15'))$('fold15').click()}
 tour.onkeydown=e=>{
  if(e.key==='ArrowRight')$('next55').click()
  if(e.key==='ArrowLeft')$('prev55').click()
 }
 window.addEventListener('resize',place)
 window.addEventListener('scroll',place,{passive:true})
 for(const [id,node] of [['learn55',$('intro30').querySelector('.row')],['replay55',$('more50List')]]){
  const b=el('button','Обучение');b.id=id;b.onclick=start;node.append(b)
 }
 $('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>52–55 · Обучение, рынок и анализ</h3><p>Пройди восемь шагов в редакторе через «Меню» → «Обучение». На рынке выбери точность цен. Открой «Анализ фильтра», чтобы проверить правила перед экспортом.</p>')
})()
