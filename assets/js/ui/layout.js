;(()=>{
$('fold15').onclick=()=>{const folded=$('panels11').classList.toggle('fold15');$('fold15').textContent=folded?'› Предметы':'‹ Предметы';$('fold15').setAttribute('aria-expanded',String(!folded))}
const move=(dest,...ids)=>{for(let id of ids)$(dest).append($(id))}
const old=document.querySelector('header:not(#bar11)'),oldtabs=document.querySelector('.tabs')
const json=$('load').parentNode,base=$('baseIn').parentNode
move('logo11','rune');move('nav11','editor','board','simOpen','community');move('end11','save')
move('strip11','profile','back8','forward8','state8');$('profile').after($('strictQuick14'))
move('project11','managerBtn','project');$('project11').append(json)
move('general11','theme','help10');$('external11').append(base);move('external11','source9','baseOff')
move('advanced11','shuffle9','atlas10')
move('styling11','design','presets10','silent','clear','override9')
move('why11','why9');move('extended11','batchOpen','batchClear','batchN','dirs','sort')
move('searchItems11','itemQ');move('searchClips11','q','cat')
move('items11','groups')
$('items11').querySelector('.head11').append($('multi10'))
$('sounds11').querySelector('.head11').insertBefore($('presets10'),$('gear11'))
move('portrait11','emblem10');move('headName11','title')
$('focus11').after($('chips'));$('chips').after($('selectedBar'))
$('levels11').append($('vol').parentNode)
move('upload11','drop');move('clip11','catalog');move('notice11','safeFlag','msg')
$('notice11').after($('mini'))
const desk=$('desk');desk.prepend($('work11'));for(let x of [...desk.children])if(x.id!=='work11')$('legacy11').append(x)
$('legacy11').append(old,oldtabs)
$('itemQ').placeholder='Найти предмет…';$('q').placeholder='Найти звук…'
$('itemQ').setAttribute('aria-label','Найти предмет');$('q').setAttribute('aria-label','Найти звук')
$('simOpen').textContent='Симулятор';$('save').textContent='Скачать фильтр ↓'
$('design').textContent='Цвета и рамка';$('presets10').textContent='Пресеты'
$('project').textContent='Сохранить JSON';json.firstChild.textContent='Открыть JSON'
$('help10').textContent='Как пользоваться';$('managerBtn').title='Мои проекты'
$('msg').textContent='';$('editor').classList.add('active')
let imp=el('button','＋ Свой звук');imp.id='newSound11';$('searchClips11').append(imp)
imp.onclick=()=>$('import11').showModal()
$('menu11').onclick=()=>$('tools11').showModal()
for(let id of ['general11','project11','advanced11','styling11','extended11'])$(id).addEventListener('click',e=>{if(e.target.closest('button')&&!['silent','clear','override9','batchClear'].includes(e.target.id))e.currentTarget.closest('dialog').close()},true)
$('gear11').onclick=()=>{prepare11();$('opts11').showModal()}
$('plus11').onclick=()=>{let b=document.body.classList.toggle('batch11');$('plus11').textContent=b?'Завершить выбор':'Пакетный режим';$('opts11').close()}
$('newSound11').title='MP3, ZIP или ссылка'
$('back8').title='Отменить · Ctrl+Z';$('forward8').title='Повторить · Ctrl+Y'
$('profile').title='Профиль фильтра'
for(const [id,t] of [['left11','Назад'],['right11','Дальше'],['cl11','Назад'],['cr11','Дальше']])$(id).setAttribute('aria-label',t)
document.querySelector('footer').hidden=true
})()
