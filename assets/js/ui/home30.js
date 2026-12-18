;(()=>{
function readActive30(){try{return localStorage.getItem('hb8.active')}catch{return null}}
const nav=$('nav11'),home=el('div',''),tab=el('button','Главная')
tab.id='start30';nav.prepend(tab)
const path={start30:'M3 10 12 3 21 10V21H15V14H9V21H3Z',editor:'M3 6H8M12 6H21M3 17H14M18 17H21M8 3V9H12V3ZM14 14V20H18V14Z',board:'M3 10V14M7 6V18M12 2V22M17 6V18M21 10V14',simOpen:'M12 2 22 12 12 22 2 12ZM8 12H16M12 8V16',community:'M4 21V18Q4 14 10 14T16 18V21M14 7A4 4 0 1 1 6 7A4 4 0 1 1 14 7M17 4Q23 8 17 11M18 14Q22 15 21 21',open16:'M3 20H21M5 16V12M11 16V8M17 16V4',wizard28:'M4 18 16 6 19 9 7 21ZM4 3V9M1 6H7M18 14V20M15 17H21',open22:'M12 2Q16 7 20 13A8 8 0 1 1 4 13Q8 7 12 2ZM8 14Q8 17 12 18'}
function icon(id){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path[id]+'"/></svg>'}
for(const id of ['wizard28','open16','open22']){
 const btn=el('button',$(id).textContent);btn.id='go'+id;btn.onclick=()=>$(id).click();nav.append(btn)
}
for(const b of nav.querySelectorAll('button')){
 const id=b.id.replace(/^go/,'')
 if(path[id]){b.querySelectorAll('svg').forEach(x=>x.remove());b.insertAdjacentHTML('afterbegin',icon(id))}
}
home.id='home30';home.hidden=true;$('bar11').after(home)
let rings=''
for(let i=0;i<96;i++)rings+='<path d="M200 16v'+(i%8===0?18:i%2?5:9)+'" transform="rotate('+i*3.75+' 200 200)"/>'
home.innerHTML=`<div id="hero30"><div id="intro30"><small>HELLBOUND　 /　 FILTER STUDIO　 •　 49 BETA</small>
<h2>Твой фильтр для <em>Path of Exile 2</em></h2><p>Собери фильтр, подбери сигналы и проверь дроп на тестовых наборах.</p>
<div class="row"><button class="main" data-to="editor">Открыть редактор</button><button data-to="wizard28">Настроить с мастером</button></div></div>
<div id="orbit30" aria-hidden="true"><svg viewBox="0 0 400 400" fill="none" stroke="currentColor"><g opacity=".72">${rings}</g>
<circle cx="200" cy="200" r="187"/><circle cx="200" cy="200" r="167" stroke-dasharray="1 4"/><circle cx="200" cy="200" r="139"/><circle cx="200" cy="200" r="136"/>
<path d="M200 10 390 200 200 390 10 200Z M66 66H334V334H66Z" opacity=".6"/><circle cx="200" cy="200" r="108" stroke-width="3"/><circle cx="200" cy="200" r="99" stroke-dasharray="24 4"/>
<path d="M200 44 207 64 200 84 193 64ZM200 316 207 336 200 356 193 336Z" fill="currentColor"/></svg><img src="assets/images/icon.svg" alt=""></div></div>
<div id="current30"><b>Активный профиль</b><span id="status30"></span><button data-to="projects17">Мои проекты</button></div><div id="beta40"><b>49 BETA</b><span>Рынок · Фарм · Анализатор · Кампания</span><button data-to="kits39">Звуковые наборы</button><button data-to="notes40">Что нового</button></div><div id="links30"></div>
<label id="pref30"><input type="checkbox" id="landing30"> Открывать главную при запуске</label>`
for(const [id,title,description] of [['open16','Экономика','Цены, динамика и пороги стопок'],['open22','Стиль дропа','Рамки, лучи и метки миникарты'],['simOpen','Симулятор','Проверка дропа и разбор правил'],['board','Саундборд','Коллекция звуков и свои MP3']]){
 const b=el('button','');b.dataset.to=id;b.innerHTML=icon(id)+'<strong>'+title+'</strong><small>'+description+'</small><i>↗</i>';$('links30').append(b)
}
const lang=el('button','');lang.id='switch30';$('end11').prepend(lang)
const update=()=>{const p=$('profile').value;lang.textContent=en10()?'RU':'EN';$('status30').textContent=nine.base?nine.file:p+'　/　'+levels14[levelIndex14(loot13[p]?.strict)][1]}
lang.onclick=()=>{$('lang10').value=en10()?'ru':'en';$('lang10').dispatchEvent(new Event('change'));update()}
$('lang10').addEventListener('change',update)
function toggle(on){home.hidden=!on;tab.classList.toggle('active',on);if(on){$('editor').classList.remove('active');$('desk').hidden=true;update()}}
tab.onclick=()=>{$('editor').click();toggle(true)}
for(const id of ['editor','board'])$(id).addEventListener('click',()=>toggle(false))
home.onclick=e=>{const id=e.target.closest('[data-to]')?.dataset.to;if(id)$(id).click()}
$('landing30').checked=read10('landing30',!readActive30())
$('landing30').onchange=()=>write10('landing30',$('landing30').checked)
document.addEventListener('close',()=>{if(!home.hidden)update()},true)
new MutationObserver(()=>{if(!home.hidden)update()}).observe($('groups'),{childList:true})
update()
if($('landing30').checked)tab.click()
})()
