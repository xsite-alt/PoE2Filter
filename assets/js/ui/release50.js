;(()=>{
 const btn=(label,action)=>{const b=el('button',label);b.type='button';b.onclick=action;return b}
 function group(id,label,anchor,items){
  const list=el('div',''),trigger=btn(label,()=>{
   if(!list.hidden)return close()
   close();list.hidden=false;trigger.setAttribute('aria-expanded','true')
   const r=trigger.getBoundingClientRect()
   list.style.left=Math.max(8,Math.min(innerWidth-list.offsetWidth-8,r.right-list.offsetWidth))+'px'
   list.style.top=Math.max(8,Math.min(innerHeight-list.offsetHeight-8,r.bottom+6))+'px'
   active={list,trigger};list.querySelector('button:not(:disabled),select')?.focus({preventScroll:true})
  })
  trigger.id=id;trigger.className='trigger50';list.id=id+'List';list.className='popup50';list.hidden=true
  trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',list.id)
  anchor.before(trigger);document.body.append(list)
  for(const item of items)list.append(typeof item==='string'?$(item):item)
  list.addEventListener('click',e=>{if(e.target.closest('button'))close()},true)
  list.addEventListener('change',close)
 }
 let active
 function close(){if(active){active.list.hidden=true;active.trigger.setAttribute('aria-expanded','false');active=null}}
 document.addEventListener('pointerdown',e=>{if(active&&!active.list.contains(e.target)&&!active.trigger.contains(e.target))close()},true)
 document.addEventListener('focusin',e=>{if(active&&!active.list.contains(e.target)&&!active.trigger.contains(e.target))close()})
 document.addEventListener('keydown',e=>{if(active&&e.key==='Escape'){const t=active.trigger;close();t.focus()}})
 window.addEventListener('resize',close)
 $('menu11').textContent='Настройки сайта'
 group('more50','Меню',$('menu11'),['projects17','library35','check15','menu11','switch30'])
 group('rules50','Правила',$('categories24'),['rulesOpen13','categories24','plan20','open21','open16','wizard28'])
 for(const [id,name] of [['profile','Профиль'],['strictQuick14','Строгость']]){
  const l=el('label',name);l.htmlFor=id;l.className='label50';$(id).before(l)
 }
 const tip=()=>$('strictQuick14').title=$('profileDesc14').textContent
 new MutationObserver(tip).observe($('profileDesc14'),{childList:true,subtree:true,characterData:true});tip()
 const prices=btn('',()=>{write10('prices50',!read10('prices50',false));update()})
 function update(){const on=read10('prices50',false);document.body.classList.toggle('prices50',on);prices.textContent=on?'Скрыть цены':'Показать цены'}
 update()
 group('view50','Вид',$('currency18'),[prices,'currency18','sort16','never24','multi10'])
 group('looks50','Оформление',$('kits39'),['open22','kits39','presets10','gear11'])
 $('items11').querySelector('h2').textContent='Выбери предмет'
 $('sounds11').querySelector('h2').textContent='Назначь звук'
 const jump=btn("К звукам ↓",()=>$("sounds11").scrollIntoView());jump.id="toSound50";$("items11").append(jump)
 const back=btn("↑ К предметам",()=>$("items11").scrollIntoView());back.id="toGrid50";$("sounds11").append(back)
 const picker=el('select','');picker.id='picker50';picker.setAttribute('aria-label','Инструмент')
 for(const b of $('tabs45').children)picker.add(new Option(b.textContent,b.dataset.go45))
 picker.onchange=()=>go45(+picker.value)
 $('tabs45').before(el('small','Инструменты  /'),picker)
 const home=$('beta40'),grid=home.querySelector('.line45')
 home.querySelector('b').textContent='Инструменты'
 const paths=['M3 20h18M4 14l5-6 5 4 7-9M15 3h6v6','M12 3v18M5 8l7-5 7 5-7 5zM5 13l7 5 7-5','M16 16l6 6M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M10 6v8M6 10h8','M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17M15 5v17','M3 7h7M6.5 3.5v7M14 7h7M4 15l5 5M4 20l5-5M14 16h7M14 19h7','M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 11l3 3 5-6','M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7']
 paths.push('M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 6 0 0 1 16 0v2Z')
 paths.push('M3 7h18l-5-5M21 17H3l5 5')
 ;[...grid.children].forEach((b,i)=>{
  b.insertAdjacentHTML('afterbegin','<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5" fill="none" aria-hidden="true"><path d="'+paths[i]+'"/></svg>')
  b.append(el('small',['Цены и динамика','Доход за час','Сравнение вещей','Маршрут по актам','DPS и защита','План персонажа','Галерея домов','Импорт и сравнение'][i]))
 })
 const quick=el('details','');quick.id='quick50';quick.append(el('summary','Быстрый доступ и настройки'))
 home.after(quick);quick.append(...home.querySelectorAll(':scope > button'),$('widgets41'),$('links30'))
 $('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>50 · Релиз</h3><p>Выбери предмет и назначь звук. В «Правилах» находятся категории и стопки, в «Виде» — цены и выбор нескольких предметов. В калькуляторах выбери «Сопротивления», чтобы увидеть, какую защиту усилить первой.</p>')
})()
