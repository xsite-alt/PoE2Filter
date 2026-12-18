;(()=>{
for(let b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close()
$('help10').onclick=()=>$('guide10').showModal()
$('fold10').onclick=()=>document.body.classList.toggle('fold10')
const prefs=read10('ui10',{scale:'100%',dense:false,list:false})
function update(){
 document.body.classList.toggle('dense10',prefs.dense)
 document.body.classList.toggle('list10',prefs.list)
 $('dense10').checked=prefs.dense;$('scale10').value=prefs.scale
 $('view10').textContent=prefs.list?'▦ Плитки':'☷ Список'
 document.body.style.zoom=innerWidth<850?'1':String(parseInt(prefs.scale)/100)
 write10('ui10',prefs)
}
$('dense10').onchange=e=>{prefs.dense=e.target.checked;update()}
$('scale10').onchange=e=>{prefs.scale=e.target.value;update()}
$('view10').onclick=()=>{prefs.list=!prefs.list;update()}
update();addEventListener('resize',update)
function personal(v){
 const [g,b]=v;$('color10').value=g;$('bg10').value=b
 for(let [k,s] of Object.entries({gold:g,bg:b,panel:'color-mix(in srgb,'+b+' 94%,white)',accent:'color-mix(in srgb,'+b+' 75%,'+g+')',line:'color-mix(in srgb,'+b+' 77%,'+g+')'}))document.body.style.setProperty('--'+k,s)
 $('theme').textContent='✦ Custom ▾';write10('custom10',v)
}
$('personal10').onclick=()=>personal([$('color10').value,$('bg10').value])
if(read10('custom10',null))personal(read10('custom10'))
const colors=[
 ['Bloodstone','#ffebe1','#fa5648','#511821','Red','Star',44],
 ['Astral','#c5eaff','#68a9ff','#102458','Blue','Diamond',42],
 ['Verdant','#b8ffdb','#2fea99','#093228','Green','Hexagon',40],
 ['Imperial','#281502','#ffe49d','#ffc866','Yellow','Star',45],
 ['Void','#f5dbff','#c27aff','#321545','Purple','Moon',42],
 ['Frost','#061d2d','#bff9ff','#70ddee','Cyan','Circle',42],
 ['Monochrome','#f6f6f6','#ababab','#151515','—','—',34],
 ['High Contrast','#000000','#ff5a00','#ffffff','White','Square',45],
 ['Ash & Gold','#f1d6a4','#b58a4f','#201913','Yellow','Diamond',42],
 ['Midnight','#d5e1ff','#7387a5','#101622','Blue','Moon',41],
 ['Obsidian','#ededed','#aaa5a1','#242326','White','Square',40],
 ['Ember','#ffd3ac','#f47845','#3b1911','Orange','Star',44],
 ['Jade','#bfe9d8','#57a890','#123329','Green','Diamond',39],
 ['Crimson','#ffe8e5','#d64c69','#3b1420','Red','Diamond',43],
 ['Royal Violet','#e6d4ff','#a78bdb','#261a44','Purple','Hexagon',42],
 ['Silver Mist','#e4edf2','#a7bac5','#18232a','Cyan','Circle',39]
]
const sounds=[
 ['Джекпот',['god','nalivai','kapusta'],145],
 ['Короткие сигналы',['paycut','catcut','fahcut'],58],
 ['Наливай!',['nalivai'],125],
 ['Капусточка',['patrik','kapusta'],108],
 ['Старый бог',['god'],118],
 ['Литвин',['litvincut','brocut'],85],
 ['Тихий фарм',['paycut'],32],
 ['Хаос',['trashcut','laughcut','diarycut','nocut'],92],
 ['Стандартный звук (Core)',[],100],
 ['Короткий джекпот',['paycut','litvincut','brocut'],92],
 ['Сарказм',['diarycut','trashcut','laughcut'],75],
 ['Меньше шума',['nocut','paycut'],38],
 ['Важная находка',['god','nalivai'],120],
 ['Уникальный лут',['brocut','fahcut'],85],
 ['Карты',['disciplinecut','litvincut'],65],
 ['На крафт',['regalcut','vaalcut'],55],
 ['Кот и нет',['catcut','nocut'],45]
]
let visual=true,selected=0,player=null
function stop(){player?.pause();player=null}
function choose(i){
 stop();selected=i
 let arr=visual?colors:sounds,o=arr[i]
 Array.from($('cards10').children).forEach((b,j)=>b.classList.toggle('active',i===j))
 $('aud10').hidden=visual;$('aud10').disabled=visual||!o[1]?.length;$('demo10').hidden=!visual
 $('hint10').textContent=visual?'Размер '+o[6]+' · '+o[4]+' · '+o[5]+' · '+o[2]:(o[1].length?o[1].map(k=>D.m[k][0]).join(' / ')+' · '+o[2]+' / 300':'Нативный сигнал игры, без MP3')
 if(visual){$('demo10').style.cssText='color:'+o[1]+';border-color:'+o[2]+';background:'+o[3]+';font-size:'+o[6]*.52+'px';$('demo10').textContent=label10(cur)}
 $('apply10').disabled=!visual&&o[1].some(id=>!allowed(id))
 if($('apply10').disabled)$('hint10').textContent+=' · Заблокировано режимом эфира или корзиной'
}
function draw(v){
 visual=v;$('cards10').replaceChildren();$('apply10').hidden=false;$('scope10').hidden=false;$('global10').classList.remove('active')
 $('palette10').classList.toggle('active',v);$('sound10').classList.toggle('active',!v)
 ;(v?colors:sounds).forEach((o,i)=>{
 let b=el('button',''),t=el('strong',o[0]);b.append(t)
 if(v){t.style.cssText='color:'+o[1]+';background:'+o[3]+';border:1px solid '+o[2]+';padding:4px 8px'}else b.append(el('small',o[1].length+' MP3 · '+o[2]+'/300'))
 b.onclick=()=>choose(i);$('cards10').append(b)
 });choose(0)
}
$('global10').onclick=()=>{
 stop();for(let k of ['palette10','sound10'])$(k).classList.remove('active')
 $('global10').classList.add('active')
 for(let k of ['apply10','aud10','demo10','scope10'])$(k).hidden=true
 $('cards10').replaceChildren();$('hint10').textContent='Эти пресеты заменяют назначения всего проекта, но не удаляют записи. Отмена через Ctrl+Z.'
 for(const [k,n] of [['defaultBtn','Мемы'],['all','Все мемы'],['top','Только S и A'],['off','Core']]){
 let b=el('button',n);b.onclick=()=>{$(k).click();$('preset10').close()};$('cards10').append(b)
 }
 const projectPresets=[
 ['Только джекпот',{divine:['god','nalivai','kapusta'],god:['god','nalivai']}],
 ['Короткий эндгейм',{divine:['paycut','brocut'],god:['litvincut'],litvin:['paycut'],bro:['brocut'],pay:['paycut'],discipline:['disciplinecut']}],
 ['Экономика',{divine:['nalivai'],god:['god'],litvin:['paycut'],pay:['paycut'],regal:['regalcut'],vaal:['vaalcut'],g14_currency:['paycut'],g14_essence:['catcut']}],
 ['Карты и крафт',{divine:['god'],god:['nalivai'],discipline:['disciplinecut'],g14_mapslow:['paycut'],g14_mapshigh:['litvincut'],g14_socket:['catcut'],g14_skill:['regalcut'],g14_support:['vaalcut']}],
 ['Сдержанные мемы',{divine:['god'],god:['nalivai'],litvin:['brocut'],bro:['fahcut'],pay:['paycut']}]
 ]
 for(const [name,plan] of projectPresets){
  const btn=el('button',name);btn.append(el('small',Object.keys(plan).length+' групп'))
  btn.onclick=()=>{if(!confirm('Заменить все назначения звуков пресетом «'+name+'»?'))return
   preset('off');for(const [k,a] of Object.entries(plan))cfg[k]={...cfg[k],a:a.filter(allowed),v:75}
   render();$('preset10').close()
  };$('cards10').append(btn)
 }
 }
$('palette10').onclick=()=>draw(true);$('sound10').onclick=()=>draw(false)
$('presets10').onclick=()=>{
 $('scope10').textContent=(en10()?'Replace selected settings · ':'Замена настроек выбора · ')+chosen10.size+' · '+[...chosen10].slice(0,3).map(label10).join(' / ')
 draw(true);$('preset10').showModal()
}
$('preset10').onclose=stop
$('aud10').onclick=()=>{stop();let k=sounds[selected][1][0];if(k&&allowed(k)){player=new Audio(media12(k));player.volume=.5;player.play().catch(()=>{})}}
$('apply10').onclick=()=>{
 for(let k of chosen10)if(visual){
 const [,text,border,back,beam,symbol,font]=colors[selected]
 styles[k]={text,border,back,beam,symbol,font,textA:255,borderA:255,backA:255,size:'1',tone:beam==='—'?'White':beam,temp:false}
 }else{let [,a,v]=sounds[selected];cfg[k]={...cfg[k],mute:false,a:[...a],v}}
 render();$('preset10').close();$('msg').textContent=(en10()?'Applied · ':'Применено · ')+chosen10.size+' · Ctrl+Z'
}
render()
})()
