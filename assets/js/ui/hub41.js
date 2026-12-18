;(()=>{
const pages={user18:'account18',manager:'projects17',cloud10:'community'}
const texts={user18:'Вход, оформление профиля и доступ к облачным копиям.',manager:'Проекты на этом устройстве. Открой проект, чтобы продолжить работу в редакторе.',cloud10:'Публичные работы, избранное и твои облачные снимки.'}
for(const id in pages){
 const box=$(id);$('home30').after(box)
 const desc=el('p',texts[id]);desc.className='guide41';box.firstElementChild.after(desc)
}
$('auth10').insertAdjacentHTML('afterend','<aside id="help41"><h3>Что хранится в аккаунте?</h3><p>Войди, чтобы сохранить копию в облаке или опубликовать её в сообществе. Изменения в редакторе сохраняются в этом браузере.</p><button type="button">Открыть локальные проекты →</button></aside>')
$('help41').querySelector('button').onclick=()=>$('projects17').click()
const reset=()=>{
 if($('tools45'))$('tools45').hidden=true;$('show45')?.classList.remove('active')
 for(const id in pages){$(id).hidden=true;$(pages[id]).classList.remove('active')}
 $('pwd10').value='';$('pwd10').disabled=$('mail10').disabled=true
}
window.page41=id=>{
 for(const d of document.querySelectorAll('dialog[open]'))d.close()
 reset();window.stopBoard?.();$('player').pause()
 for(const key of ['desk','home30','stage'])$(key).hidden=true
 for(const key of ['start30','editor','board'])$(key).classList.remove('active')
 if(id==='user18')$('pwd10').disabled=$('mail10').disabled=false
 $(id).hidden=false;$(pages[id]||'show45').classList.add('active');window.scrollTo(0,0)
}
for(const id of ['start30','editor','board'])$(id).addEventListener('click',reset,true)
$('new40').querySelector('h2').textContent='HELLBOUND · 49 Beta'
$('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>41 · Твой кабинет</h3><p>Аккаунт, проекты и сообщество открываются прямо на странице. На главной можно настроить карточки и оформление. В редакторе прокручивай звуки колёсиком.</p>')
for(const input of document.querySelectorAll('input:not(#mail10,#pwd10)')){
 if(['text','search','url'].includes(input.type)){
 input.autocomplete='off';input.setAttribute('data-1p-ignore','true');input.setAttribute('data-lpignore','true')
 }
}
const links=[...$('links30').children],pref=read10('hub41',{}),prices=el('div','')
prices.id='rates41';$('current30').after(prices)
function refresh(){
 prices.replaceChildren()
 const data=window.rates41?.()
 const text=el('small',data?.title||'Цены появятся после загрузки снимка в «Экономике»')
 prices.append(text)
 for(const k of ['divine','item5',...Array.from(pin10).filter(k=>k!=="divine"&&k!=="item5").slice(0,3)]){
 if(!D.g[k])continue
 const b=el('button','');b.append(icon10(k),el('span',label10(k)),el('strong',data?.price(k)||'—'))
 b.onclick=()=>window.go45(42,k);prices.append(b)
 }
}
const edit=el('button','Настроить главную'),theme=el('button','Темы')
theme.onclick=()=>$('skins').showModal()
$('beta40').append(theme,edit)
const menu=el('div','');menu.id='widgets41';menu.hidden=true;$('beta40').after(menu)
edit.onclick=()=>{menu.hidden=!menu.hidden;edit.textContent=menu.hidden?'Настроить главную':'Готово'}
const items=[['rates41','Курсы валют',prices],...links.map(b=>[b.dataset.to,b.querySelector('strong').textContent,b])]
function arrange(){
 menu.replaceChildren()
 const order=pref.order||[]
 const sorted=items.slice(1).sort((a,b)=>(order.indexOf(a[0])+1||99)-(order.indexOf(b[0])+1||99))
 $('links30').append(...sorted.map(o=>o[2]))
 for(const [id,title,node] of [items[0],...sorted]){
 const l=el('label',''),c=el('input','');c.type='checkbox';c.checked=pref[id]!==false;node.hidden=!c.checked
 c.onchange=()=>{node.hidden=!(pref[id]=c.checked);write10('hub41',pref);refresh()}
 l.append(c,el('span',title))
 if(node!==prices){
 const b=el('button','←');b.title='Сдвинуть влево';const i=sorted.findIndex(x=>x[0]===id);b.disabled=i===0
 b.onclick=e=>{e.preventDefault();const o=sorted.map(x=>x[0]);[o[i-1],o[i]]=[o[i],o[i-1]];pref.order=o;write10('hub41',pref);arrange()};l.append(b)
 }
 menu.append(l)
 }
 const field=el('input','');field.placeholder='Имя персонажа';field.maxLength=32;field.autocomplete='off';field.value=pref.hero||''
 field.oninput=()=>{pref.hero=field.value.trim();write10('hub41',pref);hero()}
 menu.append(field)
}
const hero=()=>{$('current30').querySelector('b').textContent=pref.hero||'Активный профиль'}
arrange();hero();refresh()
$('start30').addEventListener('click',refresh)
document.addEventListener('close',()=>{if(!$('home30').hidden)refresh()},true)
document.addEventListener('rates41',refresh)
dispatchEvent(new Event('ready41'))
})()
;(()=>{
const orbit=$('orbit30'),original=orbit.querySelector('svg').outerHTML
const repeat=(n,shape,angle=0)=>Array.from({length:n},(_,i)=>'<g transform="rotate('+(angle+i*360/n)+' 200 200)">'+shape+'</g>').join('')
const path=(d,fill='none',w=1)=>'<path d="'+d+'" stroke-width="'+w+'" fill="'+fill+'"/>'
const ring=(r,dash='none',w=1)=>'<circle cx="200" cy="200" r="'+r+'" stroke-dasharray="'+dash+'" stroke-width="'+w+'"/>'
const gem=path('M200 22 206 39 200 57 194 39Z','currentColor')
const stars=repeat(24,path('M200 12v7 M196 15h8'))
const shapes=[
 '',
 repeat(6,path('M200 12 142 112 181 92 156 157 236 68 202 78Z')+path('M200 24 166 89 193 77 169 139','none',3))+ring(170,'4 7')+ring(98,'76 26',3),
 repeat(3,'<ellipse cx="200" cy="200" rx="186" ry="91"/><circle cx="200" cy="109" r="5" fill="currentColor"/>')+stars+ring(78)+ring(82),
 repeat(12,path('M200 22Q129 99 200 122Q271 99 200 22ZM200 43V121 M185 70 200 99 215 70')+gem)+ring(147,'1 5',4)+ring(79),
 path('M273 44A171 171 0 1 0 356 272A161 161 0 0 1 273 44Z','url(#moon41)')+ring(184,'2 6')+ring(114,'54 6')+repeat(4,gem,45),
 repeat(16,path('M200 9 211 95 200 119 189 95Z M186 82 200 60 214 82')+gem)+ring(149,'1 3',3)+ring(92)+ring(87),
 repeat(4,path('M200 9 288 98 259 98 200 39 141 98 112 98Z M200 52 271 123 200 100 129 123Z M200 79 221 98 200 91 179 98Z')+path('M200 17 278 95 M200 29 132 97','none',2)+gem)+path('M200 96 304 200 200 304 96 200Z M200 86 314 200 200 314 86 200Z')+repeat(4,gem,45),
 repeat(6,path('M200 12V120 M174 32 200 58 226 32 M160 58 200 98 240 58 M166 113 200 78 234 113 M174 101 200 126 226 101','none',2)+gem)+repeat(6,path('M200 43 222 81 200 108 178 81Z'),30),
 repeat(5,path('M200 125 C88 76 127 1 200 38 C273 1 312 76 200 125Z M200 111 Q146 97 160 53 M200 111 Q254 97 240 53')+gem)+repeat(5,path('M200 15Q151 73 200 112Q249 73 200 15Z'),36)+ring(81,'1 4',3),
 ring(136,'none',3)+ring(142)+ring(146,'2 3')+repeat(72,path('M200 46v-13'))+repeat(12,gem)+path('M9 200H120 M280 200H391 M64 195 106 200 64 205Z M336 195 294 200 336 205Z','currentColor'),
 repeat(8,path('M200 16C81 144 254 88 232 122 Q314 75 200 16ZM200 31Q151 100 228 82 M200 41Q180 72 225 73')+gem)+ring(82),
 repeat(8,path('M200 6 218 101 200 83 182 101Z M200 31V86')+gem)+repeat(8,path('M200 54 215 88 200 116 185 88Z'),22.5)+stars+ring(163,'1 6',3)+ring(92)
]
const svg=i=>i===0?original:'<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-linejoin="round"><defs><linearGradient id="moon41"><stop stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>'+shapes[i]+'</svg>'
const colors=['#ef6337','#478afa','#9550fc','#23b47e','#f23252','#e29822','#909399','#4dc4e2','#eb6495','#dd5937','#0aaba1','#7977ec']
const logo=(c,b,hi)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="'+hi+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient></defs><rect width="100" height="100" fill="'+b+'" rx="20"/><path fill="url(#a)" d="M7 10 38 29V45L50 35 62 45V29L93 10 77 36V70L57 90 62 62 50 53 38 62 43 90 23 70V36Z M50 6 58 20 50 31 42 20Z"/></svg>')
function apply(){
 const body=document.body,i=+body.dataset.skin||0,g=body.style.getPropertyValue('--gold'),bg=body.style.getPropertyValue('--bg'),custom=$('theme').textContent.includes('Custom')
 const url=logo(custom?g:colors[i],bg,custom?g:i===0?'#fff2af':'#ffffff')
 document.querySelector('link[rel=icon]').href=url;document.querySelector('meta[name=theme-color]').content=g
 $('rune').querySelector('img').src=url
 orbit.innerHTML=svg(i)+'<img alt="">';orbit.querySelector('img').src=url
}
Array.from($('choices').children).forEach((b,i)=>{
 b.insertAdjacentHTML('afterbegin',svg(i).replaceAll('moon41','mini41'));b.addEventListener('click',apply)
})
$('personal10').addEventListener('click',apply);apply()
})()
