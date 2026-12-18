const read10=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write10=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const en10=()=>document.documentElement.lang==='en'
const group10=['Divine Orb','Other S tier','Currency & rewards A','Uniques A','Exalted & Chaos','Basic orbs & scrolls','Regal Orb','Vaal Orb','Budget uniques','Waystones T16+','Rare gear T5']
const label10=k=>en10()?(isItem(k)?rawName(k):groupSpecs14[k]?.[1]||group10[keys.indexOf(k)]||D.g[k][0]):D.g[k][0]
const cat10=k=>!isItem(k)?0:catalog13[rawName(k)]?.type||(/essence/i.test(rawName(k))?2:/catalyst/i.test(rawName(k))?3:/liquid/i.test(rawName(k))?4:/orb|mirror|alchemy|shard|scroll|whetstone|scrap|prism|bauble|etcher/i.test(rawName(k))?1:5)
const categories10=['Группы','Валюта','Эссенции','Катализаторы','Эмоции','Прочее','Экипировка','Руны и вставки','Камни умений']
const pin10=new Set(read10('pins10',[])),hit10=read10('hist10',[])
function icon10(k){
 const n=keys.indexOf(k),type=cat10(k),s=el('span','')
 s.className='gem10';const representative=groupSpecs14[k]?.[2]||({god:'item11',litvin:'item112',bro:'item8',pay:'item6',cat:'item2',fah:'item91',discipline:'item52',diary:'item9'})[k]
 if(representative&&Object.hasOwn(artMap11,representative)){let img=new Image();loadArt12(img,artMap11[representative]);img.alt='';s.append(img);return s}
 if(Object.hasOwn(artMap11,k)){let img=new Image();loadArt12(img,artMap11[k]);img.alt='';s.append(img);return s}s.setAttribute('aria-hidden','true')
 if(type===0&&n>=11){let img=new Image();loadArt12(img,artMap11.item1);img.alt='';s.append(img);return s}
 if(type>=6)return hbIcon151(s,rawName(k),type)
 const shades=[['#ffd983','#ff9160','#efc077','#f38e51','#f5c77b','#87cfff','#eff0f3','#ff5d59','#d9914d','#b597ed','#81e3ca'][n]||'#ffd983','#eeb879','#b7a0ff','#73ded6','#7acbff','#e19996']
 const shapes=['M17 1 21 12 33 12 24 20 27 32 17 25 7 32 10 20 1 12 13 12Z','M17 2 27 6 32 17 27 28 17 32 7 28 2 17 7 6Z','M5 11 11 17 16 1 24 15 30 8 26 26 17 32 8 26Z','M17 1 31 9 31 25 17 33 3 25 3 9Z','M17 1Q22 10 28 17C37 37 -3 37 6 17Z','M17 1 30 16 17 33 4 16Z']
 const special={item0:'M2 20 20 4 32 9 31 16 13 31 2 27Z',item4:'M9 3 31 3 25 24 26 31 3 31 4 23 9 23 14 9 8 9Z',item11:'M17 1 30 8 25 26 17 33 9 26 4 8Z'}
 s.style.color=({divine:'#ffcf70',item0:'#adb6bf',item1:'#f3b05a',item2:'#6bbaf6',item3:'#79d5ec',item5:'#f09c70',item6:'#ffdc84'})[k]||shades[type]
 const glyph=['M17 8V26M10 17H24','M10 13L17 22 24 13M17 8V13','M12 22L20 10 23 20 11 15','M17 9 23 17 17 25 11 17Z','M9 17L17 11 25 17 17 23Z','M11 10L23 24M23 10L11 24']
 s.innerHTML='<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path fill="currentColor" fill-opacity=".19" d="'+(special[k]||shapes[type===0?[0,1,5,4,1,3,5,4,2,3,0][n]:type])+'"/><path fill="currentColor" opacity=".3" stroke="none" d="'+(k==='item0'?'M2 20 20 4 32 9 13 25Z':'M17 3 25 10 17 17 8 12Z')+'"/><path d="'+(k==='item0'?'M2 20 13 25 32 9M13 25V30':k==='item4'?'M13 9H30M11 23H25M15 15H24M14 18H22':glyph[n%6])+'"/></svg>'
 return s
}
;(()=>{
let anchor=cur,multi=false,visible=[],kind=-1,quick=-1,page=0,stage=new Set(),start=null,results=[]
const aliases={divine:'див дивайн божественная сфера',vaal:'ваал',regal:'царя',item0:'точильный каменть точилка камни',item1:'алхимка алхимия сферы алхимии',item2:'ауг усилитель',item3:'трансмутация',item4:'свитки',item5:'хаос',item6:'экзальт экз',item11:'миррор зеркало'}
function find(q,cat,mode){
 q=q.toLowerCase().trim().replace(/ё/g,'е')
 let a=keys.filter(k=>{
 if(cat>=0&&cat10(k)!==cat)return false
 if(mode==='items'&&!isItem(k)||mode==='groups'&&isItem(k)||mode==='pins'&&!pin10.has(k)||mode==='recent'&&!hit10.includes(k)||mode==='changed'&&!cfg[k].mute&&!cfg[k].a.length&&!Object.keys(window.getLook?.(k)||{}).length&&!window.visibility13?.(k))return false
 let n=rawName(k),str=[n,D.g[k][0],label10(k),categories10[cat10(k)],groupSpecs14[k]?.[1],/maps/.test(k)?'карты мапы waystone':'',catalog13[n]?.classes.join(" "),aliases[k],/Jeweller/.test(n)?'ювелир златокузнец':'',/Orb/.test(n)?'сфера':''].join(' ').toLowerCase().replace(/ё/g,'е')
 return q.split(/\s+/).every(t=>str.includes(t))
 })
 const rank=k=>mode==='recent'?hit10.indexOf(k):q?([D.g[k][0],rawName(k)].some(n=>n.toLowerCase()===q)?-2:0):pin10.has(k)?-1:0
 return a.sort((a,b)=>rank(a)-rank(b))
}
function choose(set,k){
 if(!set.size)return
 chosen10=new Set(set);cur=chosen10.has(k)?k:[...set][0]
 hit10.splice(0,hit10.length,...[cur,...hit10.filter(i=>i!==cur)].slice(0,25));write10('hist10',hit10)
 render()
}
function extend(set,a,k,list){
 let i=list.indexOf(a),j=list.indexOf(k);if(i<0||j<0)return set.add(k)
 for(let t of list.slice(Math.min(i,j),Math.max(i,j)+1))set.add(t)
}
function pin(k){pin10.has(k)?pin10.delete(k):pin10.add(k);write10('pins10',[...pin10]);newSide()}
function context(k){
 const c=$('ctx10');c.replaceChildren();$('object10').textContent=label10(k)
 const act=(t,fn)=>{let b=el('button',t);b.onclick=()=>{$('actions10').close();fn()};c.append(b)}
 act(pin10.has(k)?'Открепить':'★ Закрепить',()=>pin(k))
 act('Выбрать только этот',()=>choose(new Set([k]),k))
 act('Добавить к выбору',()=>choose(chosen10.add(k),k))
 act('Оформление',()=>{choose(new Set([k]),k);$('design').click()})
 act('Сбросить звук',()=>{cfg[k].a=[];delete cfg[k].limits;cfg[k].mute=false;render();update9()})
 if(window.categories24.exact(k)&&!nine.base)for(const [mode,label] of [['show','Всегда показывать'],['hide','Скрыть в профиле'],['','По правилам профиля']])act(label,()=>{const v=rule13($('profile').value).vis;if(mode)v[k]=mode;else delete v[k];render();update9()})
 act('Открыть в симуляторе',()=>{choose(new Set([k]),k);$('simOpen').click()})
 $('actions10').showModal()
}
let section='home',pos=0
const favDefault=['divine','item6','item5','item1','item0','item2','item3','item4','vaal','regal','item7','item11','g14_currency','g14_essence','g14_mapslow','g14_mapshigh']
const use11=t=>{section=t;pos=0;$('itemQ').value='';newSide()}
for(let b of document.querySelectorAll('#types11 button'))b.onclick=()=>use11(b.dataset.cat)
$('more11').onchange=e=>use11(e.target.value||'home')
$('left11').onclick=()=>{pos--;newSide()};$('right11').onclick=()=>{pos++;newSide()}
$('itemgrid11').append($('groups'))
window.newSide=function(){
 if(!chosen10.has(cur))chosen10=new Set([cur])
 const box=$('groups'),q=$('itemQ').value.trim()
 const mode=q?'all':section
 const home=[...new Set([...pin10,...favDefault])].filter(k=>keys.includes(k))
 visible=mode==='home'?home:find(q,/^\d$/.test(mode)?+mode:-1,mode)
 window.marketSort16?.(visible);let count=12,max=Math.max(1,Math.ceil(visible.length/count));pos=Math.max(0,Math.min(max-1,pos))
 for(let b of document.querySelectorAll('#types11 button'))b.classList.toggle('active',b.dataset.cat===mode)
 $('more11').value=['home','0','1','6','7','8'].includes(mode)?'':mode
 $('page11').textContent=(pos+1)+' / '+max
 $('left11').disabled=!pos;$('right11').disabled=pos+1===max
 for(const id of ['left11','right11','page11'])$(id).hidden=max===1
 $('tip11').textContent=q?'Найдено · '+visible.length:multi?'Нажимай на предметы для выбора':'Ctrl · несколько　 Shift · диапазон'
 box.replaceChildren()
 for(const k of visible.slice(pos*count,(pos+1)*count)){
 const b=el('button',''),n=el('strong',label10(k)),star=el('i',pin10.has(k)?'★':'☆')
 b.dataset.key=k;const mark=nine.base?'':window.visibility13?.(k);if(mark||cfg[k].a.length||cfg[k].limits?.length||cfg[k].mute){let tag=el('span',mark==='hide'?'Скрыт':mark==='show'?'Показ':cfg[k].mute?'Тихо':cfg[k].limits?.length?'Порог':'MP3');tag.className='tag15 '+(mark||'');b.append(tag)}b.title=rawName(k);b.className=chosen10.has(k)?'on':'';b.setAttribute('aria-pressed',chosen10.has(k))
 star.title='Закрепить';star.className=pin10.has(k)?'pinned':'';star.onclick=e=>{e.stopPropagation();pin(k)}
 b.append(icon10(k),n,star);window.marketDecorate16?.(b,k)
 b.oncontextmenu=e=>{e.preventDefault();context(k)}
 b.onclick=e=>{
 let a=new Set(chosen10)
 if(e.shiftKey)extend(a,anchor,k,visible)
 else{if(e.ctrlKey||e.metaKey||multi){if(a.has(k)&&a.size>1)a.delete(k);else a.add(k)}else a=new Set([k]);anchor=k}
 if($('cat').value==='Выбранные')$('cat').selectedIndex=0;choose(a,k)
 }
 b.ondragover=e=>{if(e.dataTransfer.types.includes('application/x-hb')){e.preventDefault();e.stopPropagation();b.classList.add('hover')}}
 b.ondragleave=()=>b.classList.remove('hover')
 b.ondrop=e=>{let id=e.dataTransfer.getData('application/x-hb');if(!D.m[id])return;e.stopPropagation();e.preventDefault();document.body.classList.remove('dragging');if(!chosen10.has(k))choose(new Set([k]),k);toggle10(id,true)}
 box.append(b)
 }
 if(!box.children.length)box.append(el('p',mode==='pins'?'Нажми ☆ на карточке, чтобы закрепить её.':'Ничего не найдено. Попробуй другое название.'))
 $('selectedBar').hidden=chosen10.size<2
 $('count10').textContent=(en10()?'Selected · ':'Выбрано · ')+chosen10.size
 $('names10').textContent=[...chosen10].slice(0,2).map(label10).join(' · ')+(chosen10.size>2?' …':'')
 window.showValue18?.(cur)
 $('emblem10').replaceChildren(icon10(cur))
 $('silent').hidden=![...chosen10].every(isItem);$('silent').classList.toggle('active',[...chosen10].every(k=>cfg[k].mute))
 $('clear').textContent=chosen10.size>1?'Сбросить звуки':isItem(cur)?'По группе':'Как в Core'
 const tierSound=!nine.base&&!cfg[cur].a.length&&!cfg[cur].mute&&window.tierAudio17?.($('profile').value,cur)
 let names=cfg[cur].a.filter(allowed).map(k=>meta[k]?.name||D.m[k][0])
 $('detail11').textContent=(names.length?names.join('  ·  '):tierSound?'Тир · '+label9(tierSound):cfg[cur].mute?'Без сигнала':'Звук по умолчанию')+(cfg[cur].limits?.length?' · порогов '+cfg[cur].limits.length:'')
 $('detail11').title=(names.join(' / ')||'Нет своих записей')+' · Нажми, чтобы открыть назначения'
 $('detail11').style.pointerEvents=names.length?'':'none'
 $('try11').disabled=!names.length&&!tierSound
 $('try11').title=names.join(' / ')
 $('which11').textContent=label10(cur)+(chosen10.size>1?' × '+chosen10.size:'');window.syncProfile14?.()
}
window.clearQuick10=()=>{section='all';pos=0}
$('itemQ').oninput=$('kind').onchange=()=>{pos=0;newSide()}
$('itemQ').onkeydown=e=>{if(e.key==='Enter')document.querySelector('#groups button')?.click()}
$('multi10').onclick=()=>{multi=!multi;$('multi10').classList.toggle('active',multi)}
$('single10').onclick=()=>{multi=false;$('multi10').classList.remove('active');choose(new Set([cur]),cur)}
window.toggle10=(id,add=false)=>{
 const a=[...chosen10],remove=!add&&a.every(k=>cfg[k].a.includes(id))
 if(!remove&&a.some(k=>!cfg[k].a.includes(id)&&cfg[k].a.length>=8))return $('msg').textContent='Не применено. В одной из целей уже 8 записей.'
 for(let k of a){cfg[k].mute=false;cfg[k].a=remove?cfg[k].a.filter(t=>t!==id):[...new Set([...cfg[k].a,id])]}
 render()
}
$('vol').oninput=e=>{for(let k of chosen10)cfg[k].v=+e.target.value;$('num').textContent=e.target.value+' / 300'}
$('clear').onclick=()=>{for(let k of chosen10){cfg[k].a=[];cfg[k].mute=false}render()}
$('silent').onclick=()=>{let on=![...chosen10].every(k=>cfg[k].mute);for(let k of chosen10){cfg[k].a=[];cfg[k].mute=on}render()}
const size=24
function paint(){
 const grid=$('tiles10');grid.replaceChildren()
 results=find($('find10').value,kind,'all')
 for(const k of results.slice(page*size,(page+1)*size)){
 let b=el('button',''),txt=el('strong',label10(k));b.dataset.key=k
 b.append(icon10(k),txt,el('small',rawName(k)===label10(k)?categories10[cat10(k)]:rawName(k)))
 b.onclick=e=>{if(e.shiftKey)extend(stage,start,k,results);else{stage.has(k)?stage.delete(k):stage.add(k);start=k}mark()}
 b.ondblclick=()=>{stage=new Set([k]);accept()}
 grid.append(b)
 }
 $('pages10').textContent=(page+1)+' / '+Math.max(1,Math.ceil(results.length/size));$('prev10').disabled=!page;$('next10').disabled=(page+1)*size>=results.length
 $('hits10').textContent=(en10()?'Matches · ':'Найдено · ')+results.length;grid.scrollTop=0;mark()
}
function mark(){for(const b of $('tiles10').children)b.classList.toggle('active',stage.has(b.dataset.key));$('selected10').textContent=(en10()?'Selected · ':'Выбрано · ')+stage.size;$('pick10').disabled=!stage.size}
function accept(){if(!stage.size)return;quick=-1;$('kind').value='all';$('itemQ').value='';choose(stage,start);$('picker').close();$('editor').click();document.querySelector('#groups .on')?.scrollIntoView({block:'nearest'})}
$('atlas10').onclick=()=>{
 stage=new Set();start=null;kind=-1;page=0;$('find10').value='';$('categories').replaceChildren()
 ;['Все',...categories10].forEach((n,i)=>{let b=el('button',n);b.className=i?'':'active';b.onclick=()=>{for(let child of $('categories').children)child.classList.toggle('active',child===b);kind=i-1;page=0;paint()};$('categories').append(b)})
 $('picker').showModal();paint();$('find10').focus()
}
$('all10').onclick=()=>{for(let k of results)stage.add(k);mark()}
$('none10').onclick=()=>{stage.clear();mark()}
$('pick10').onclick=accept
$('prev10').onclick=()=>{page--;paint()};$('next10').onclick=()=>{page++;paint()}
$('find10').oninput=()=>{page=0;paint()}
$('find10').onkeydown=e=>{if(e.key==='Enter'&&results.length){e.preventDefault();stage.add(results[0]);start=results[0];accept()}}
$('layout10').onclick=()=>{$('layout10').textContent=$('tiles10').classList.toggle('list10')?'▦ Плитки':'☷ Список'}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&!document.querySelector('dialog[open]')){e.preventDefault();$('editor').click();$('itemQ').focus();$('itemQ').select()}})
})()
