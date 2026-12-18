;(()=>{
 const btn=(name,fn)=>{const b=el('button',name);b.type='button';b.onclick=fn;return b}
 const words={oof:'уф',bruh:'брух',lego:'кубики',bricks:'кубики',falling:'падение',fall:'падение',break:'разбитие',vine:'вайн',boom:'бум',hit:'удар',metal:'металл',bell:'звон',soft:'мягкий',chime:'перезвон',magic:'магия',coin:'монета',coins:'монеты',drop:'дроп',loot:'лут',error:'ошибка',success:'успех',fail:'провал',alert:'сигнал',notification:'уведомление',click:'щелчок',glass:'стекло',cat:'кот',meow:'мяу',dog:'пёс',laugh:'смех',laughing:'смех',short:'коротко',long:'длинный',pop:'хлопок',water:'вода',explosion:'взрыв',jump:'прыжок',win:'победа',victory:'победа',death:'гибель',funny:'прикол',wow:'вау'}
 window.clean60=(s,i=1)=>{
  let t=s.normalize('NFKC').replace(/\.mp3$/i,'').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[._()\[\]-]+/g,' ').replace(/\b(?:www|com|net|myinstants|zvukipro|sfx|sound|effects?|mp3|meme|audio|download|official|original|clip|file|track|recording|roblox|\d+kbps|[a-f0-9]{8,}|\d{5,})\b/gi,' ').trim()
  if(/^(?:lego|bricks) (?:fall|falling|break)$/i.test(t))return 'Рассыпающиеся кубики'
  t=t.split(/\s+/).map(x=>Object.hasOwn(words,x.toLowerCase())?words[x.toLowerCase()]:x).join(' ').trim()
  if(!/\p{L}/u.test(t))t='Мой звук '+i
  return (t[0].toUpperCase()+t.slice(1)).slice(0,64)
 }
 const dlg=el('dialog','');dlg.id='review60';document.body.append(dlg)
 dlg.innerHTML='<div class="row"><h2 class="grow">Мои звуки</h2><button id="done60">Готово</button></div><p id="notice60"></p><div id="names60"></div>'
 $('done60').onclick=()=>dlg.close()
 const {rest,user,author}=cloud60
 function error(e){
  const s=e.message||''
  if(/duplicate key/.test(s))return 'Такая запись уже опубликована.'
  if(/Upload limit/.test(s))return 'Достигнут лимит публикаций. Попробуй позже.'
  if(/HTTP 404|schema cache/.test(s))return 'Владельцу сайта нужно подключить HELLBOUND-Community-60.sql в Supabase.'
  return 'Не удалось выполнить запрос. Проверь подключение и повтори попытку.'
 }
 function strip(a){
  let b=bytes(a)
  if(b[0]===73&&b[1]===68&&b[2]===51){
   const n=10+b[6]*2097152+b[7]*16384+b[8]*128+b[9]+(b[3]===4&&(b[5]&16)?10:0)
   b=b.slice(n)
  }
  if(b.length>=128&&String.fromCharCode(...b.slice(-128,-125))==='TAG')b=b.slice(0,-128)
  let s='';for(let j=0;j<b.length;j+=8192)s+=String.fromCharCode(...b.subarray(j,j+8192))
  return btoa(s)
 }
 let playing
 function stop(){playing?.pause();playing=null}
 dlg.onclose=()=>{stop();$('names60').replaceChildren()}
 window.review60=keys=>{
  const box=$('names60');box.replaceChildren()
  $('notice60').textContent=keys.some(k=>own[k])?'Записи уже в библиотеке. Название можно исправить. Публикация откроет доступ всем, включая скачивание. Только свои MP3 до 30 секунд и 1 МБ.':'Новое название сохранится в этом проекте.'
  for(const k of keys){
   const row=el('div',''),input=el('input',''),msg=el('small',''),line=el('div','')
   line.className='row';input.maxLength=64;input.value=label9(k).slice(0,64);input.className='grow';input.setAttribute('aria-label','Название звука')
   const apply=()=>{const t=input.value.trim();if(!t){input.value=label9(k);return}
    if(t!==label9(k)){(meta[k]??={}).name=t;update9();list();redraw60()}
   }
   input.onchange=apply;input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();input.blur()}}
   const play=btn('▶',()=>{stop();playing=new Audio(media12(k));playing.volume=.6;playing.play().catch(()=>msg.textContent='Не удалось воспроизвести')})
   play.setAttribute('aria-label','Прослушать')
   line.append(play,input,btn('Авто',()=>{input.value=clean60(D.m[k][3]);apply()}))
   row.append(el('small',D.m[k][3]+' · '+D.m[k][2]+' с'),line)
   if(own[k]){
    const by=user()?'от своего профиля':'анонимно'
    const send=btn('Опубликовать '+by,async()=>{
     apply()
     if(!confirm('Опубликовать «'+label9(k)+'» '+(user()?'от своего профиля':'анонимно')+'? Все посетители смогут скачать эту запись.'))return
     send.disabled=true;msg.textContent='Публикация…'
     try{
      const secret=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('')
      const id=await rest('rpc/hb_publish60','POST',{label:label9(k),mp3:strip(D.a[k]),duration:D.m[k][2],secret})
      try{localStorage.setItem('hb60.del.'+id,secret)}catch{}
      msg.textContent='Опубликовано в «Сообщество → Звуки».'
      send.textContent='Открыть звуки';send.onclick=()=>{dlg.close();openClips60()};send.disabled=false
     }catch(e){msg.textContent=error(e);send.disabled=false}
    })
    if(D.m[k][2]>30||D.m[k][2]<=0||bytes(D.a[k]).length>1e6){send.disabled=true;msg.textContent='Сократи запись через «…» → «Обрезать и настроить».'}
    row.append(send)
   }
   row.append(msg);box.append(row)
  }
  dlg.showModal()
 }
 const shelf=el('div',''),toggle=btn('Звуки',()=>openClips60())
 shelf.id='soundFeed60';shelf.hidden=true;toggle.id='tab60'
 $('online').before(shelf);$('saveLink18').after(toggle)
 const player=el('audio','');player.controls=true;player.preload='none'
 const preview=el('dialog','');preview.id='preview60';document.body.append(preview)
 preview.onclose=()=>{player.pause();player.removeAttribute('src');player.load()}
 window.previewClips60=(clips,title)=>{
  if(!Array.isArray(clips)||!clips.length)throw Error('Нет звуков')
  const select=el('select','');clips.slice(0,500).forEach(([n],i)=>select.add(new Option(n,i)))
  select.onchange=()=>{player.src='data:audio/mpeg;base64,'+clips[+select.value][1];player.volume=.6;player.play().catch(()=>{})}
  preview.replaceChildren(el('h2',title),select,player,btn('Закрыть',()=>preview.close()));preview.showModal();select.onchange()
 }
 let ticket=0,term='',owner='',offset=0,wait
 window.hideClips60=()=>{ticket++;clearTimeout(wait);stop();shelf.hidden=true;$('online').hidden=!cloud60.configured}
 window.openClips60=(id='',nick='')=>{
  window.page41('cloud10');$('noCloud').hidden=true;$('online').hidden=true;shelf.hidden=false
  owner=id;offset=0;term=''
  const title=el('h3',nick?'Звуки · '+nick:'Звуки сообщества'),search=el('input',''),line=el('div','')
  line.className='row';search.type='search';search.placeholder='Звук или автор';search.className='grow'
  search.oninput=()=>{term=search.value;clearTimeout(wait);wait=setTimeout(()=>draw(true),260)}
  line.append(btn('← Публикации',()=>$('community').click()),search,btn('Обновить',()=>draw(true)))
  shelf.replaceChildren(title,line,el('p','Чтобы поделиться записью, добавь MP3 в саундборд и нажми «Опубликовать». Гостевую публикацию можно удалить из этого браузера.'),status,grid,more)
  draw(true)
 }
 const status=el('small',''),grid=el('div',''),more=btn('Ещё',()=>draw(false))
 grid.id='clips60'
 const clipCache=new Map()
 let lastButton
 async function draw(reset){
  const turn=++ticket
  if(reset){stop();offset=0;grid.replaceChildren()}
  status.textContent='Загрузка…';more.hidden=true
  const q=encodeURIComponent(term.replace(/[^\p{L}\p{N} -]/gu,'').trim())
  try{
   const rows=await rest('hb_sounds60?select=*&order=created_at.desc,id&limit=18&offset='+offset+(owner?'&owner=eq.'+owner:'')+(q?'&or=(title.ilike.*'+q+'*,author.ilike.*'+q+'*)':''))
   if(ticket!==turn)return
   for(const r of rows){
    const card=el('article',''),head=el('div',''),msg=el('small','')
    const raw=()=>{
     if(!clipCache.has(r.id)){
      if(clipCache.size>=5)clipCache.delete(clipCache.keys().next().value)
      clipCache.set(r.id,rest('rpc/hb_audio60','POST',{clip:r.id}).catch(e=>{clipCache.delete(r.id);throw e}))
     }
     return clipCache.get(r.id)
    }
    const play=btn('▶ Слушать',async()=>{
     if(lastButton===play&&playing){stop();play.textContent='▶ Слушать';return}
     stop();if(lastButton)lastButton.textContent='▶ Слушать'
     lastButton=play;play.textContent='Загрузка…'
     try{
      const audio=await raw()
      if(!card.isConnected||shelf.hidden||lastButton!==play)return
      playing=new Audio('data:audio/mpeg;base64,'+audio);playing.volume=.55
      playing.onended=()=>{play.textContent='▶ Слушать';playing=null};await playing.play();play.textContent='■ Стоп'
     }catch{play.textContent='▶ Слушать';msg.textContent='Не удалось воспроизвести'}
    })
    const add=btn('В библиотеку',async()=>{
     add.disabled=true
     try{const keys=await addSounds([new File([bytes(await raw())],r.title+'.mp3',{type:'audio/mpeg'})],false)
      msg.textContent=keys?.length?'Добавлено в «Свои»':$('report').textContent
     }catch(e){msg.textContent=error(e)}finally{add.disabled=false}
    })
    head.className='row';head.append(play,add)
    let token='';try{token=localStorage.getItem('hb60.del.'+r.id)}catch{}
    if((user()&&r.owner===user())||(!r.owner&&token))head.append(btn('Удалить',async()=>{
     if(!confirm('Удалить публикацию «'+r.title+'»?'))return
     try{if(await rest('rpc/hb_remove60','POST',{clip:r.id,secret:token||''})){clipCache.delete(r.id);localStorage.removeItem('hb60.del.'+r.id);draw(true)}else msg.textContent='Нет прав на удаление'}catch(e){msg.textContent=error(e)}
    }))
    const info=el('div','');info.className='row'
    info.append(r.owner?btn(r.author,()=>author(r.owner)):el('small','Аноним'),el('small',r.seconds+' с · '+new Date(r.created_at).toLocaleDateString()))
    card.append(el('strong',r.title),info,head,msg);grid.append(card)
   }
   offset+=rows.length;more.hidden=rows.length<18;status.textContent=offset?'':'Записей пока нет.'
  }catch(e){if(ticket===turn)status.textContent=error(e)}
 }
 new MutationObserver(()=>{if($('cloud10').hidden){stop();lastButton=null}}).observe($('cloud10'),{attributes:true,attributeFilter:['hidden']})
 const pins=el('div',''),prefs=el('details','')
 pins.id='pins60';prefs.id='prefs60';prefs.append(el('summary','Настроить быстрый доступ'))
 $('current30').after(pins);$('quick50').prepend(prefs);$('quick50').querySelector(':scope>summary').after(prefs)
 const tools=[...$('picker50').options].map(o=>[o.value,o.textContent])
 tools.push(['board','Саундборд'],['clips','Звуки сообщества'],['check','Анализ фильтра'])
 const titles=new Map(tools)
 let pinned=read10('hb60.pins',['42','clips','check'])
 if(!Array.isArray(pinned))pinned=[]
 function paint(){
  pins.replaceChildren(el('small','Закреплено'))
  const go=id=>id==='clips'?openClips60():id==='check'?$('check15').click():id==='board'?$('board').click():go45(+id)
  for(const id of pinned)if(titles.has(id))pins.append(btn(titles.get(id),()=>go(id)))
  const last=read10('hb60.last','')
  if(titles.has(last)&&!pinned.includes(last))pins.append(btn('Продолжить · '+titles.get(last),()=>go(last)))
  pins.hidden=pins.children.length===1
 }
 for(const [id,title] of tools){
  const l=el('label',''),c=el('input','');c.type='checkbox';c.checked=pinned.includes(id)
  c.onchange=()=>{pinned=pinned.filter(k=>k!==id);if(c.checked)pinned.push(id);write10('hb60.pins',pinned);paint()}
  l.append(c,el('span',title));prefs.append(l)
 }
 paint();$('start30').addEventListener('click',paint)
 $('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>Курсы и уровни умений</h3><p>Проверяй время снимка и обновляй цены в калькуляторе. В анализаторе выбери теги умения, чтобы сравнить бонусы к уровню камня.</p><h3>Звуки и сообщество</h3><p>22 новых эффекта в «Саундборд → Фильтры → Новинки». Исправь название после импорта и реши, делиться ли записью. На главной можно закрепить любимые инструменты.</p>')
})()
