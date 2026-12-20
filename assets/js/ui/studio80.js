;(()=>{
const rows=[["Divine Orb", "Divine Orb", 3, "Валюта"], ["Albino Rhoa Feather", "Albino Rhoa Feather", 3, "Валюта"], ["Altered Collarbone", "Altered Collarbone", 3, "Валюта"], ["Ancient Collarbone", "Ancient Collarbone", 3, "Валюта"], ["Ancient Jawbone", "Ancient Jawbone", 3, "Валюта"], ["Ancient Rib", "Ancient Rib", 3, "Валюта"], ["Celestial Alloy", "Celestial Alloy", 3, "Валюта"], ["Crystallised Corruption", "Crystallised Corruption", 3, "Валюта"], ["Fracturing Orb", "Fracturing Orb", 3, "Валюта"], ["Hinekora's Lock", "Hinekora's Lock", 3, "Валюта"], ["Mirror of Kalandra", "Mirror of Kalandra", 3, "Валюта"], ["Olroth's Crest of the Sun", "Olroth's Crest of the Sun", 3, "Валюта"], ["Orb of Extraction", "Orb of Extraction", 3, "Валюта"], ["Perfect Chaos Orb", "Perfect Chaos Orb", 3, "Валюта"], ["Perfect Exalted Orb", "Perfect Exalted Orb", 3, "Валюта"], ["Perfect Flux", "Perfect Flux", 3, "Валюта"], ["Perfect Jeweller's Orb", "Perfect Jeweller's Orb", 3, "Валюта"], ["Thaumaturgic Flux (Level 20)", "Thaumaturgic Flux (Level 20)", 3, "Валюта"], ["The Runebinder's Alloy", "The Runebinder's Alloy", 3, "Валюта"], ["The Runefather's Alloy", "The Runefather's Alloy", 3, "Валюта"], ["Transcendent Alloy", "Transcendent Alloy", 3, "Валюта"], ["Vaal Blacksmith's Infuser", "Vaal Blacksmith's Infuser", 3, "Валюта"], ["Vaal Catalysing Infuser", "Vaal Catalysing Infuser", 3, "Валюта"], ["Vaal Cultivation Orb", "Vaal Cultivation Orb", 3, "Валюта"], ["Architect's Orb", "Architect's Orb", 2, "Валюта"], ["Core Destabiliser", "Core Destabiliser", 2, "Валюта"], ["Cryptic Key", "Cryptic Key", 2, "Валюта"], ["Greater Chaos Orb", "Greater Chaos Orb", 2, "Валюта"], ["Greater Exalted Orb", "Greater Exalted Orb", 2, "Валюта"], ["Kamasa's Orb of Sacrifice", "Kamasa's Orb of Sacrifice", 2, "Валюта"], ["Liquid Verisium", "Liquid Verisium", 2, "Валюта"], ["Orb of Annulment", "Orb of Annulment", 2, "Валюта"], ["Perfect Orb of Augmentation", "Perfect Orb of Augmentation", 2, "Валюта"], ["Perfect Orb of Transmutation", "Perfect Orb of Transmutation", 2, "Валюта"], ["Perfect Regal Orb", "Perfect Regal Orb", 2, "Валюта"], ["Preserved Collarbone", "Preserved Collarbone", 2, "Валюта"], ["Preserved Cranium", "Preserved Cranium", 2, "Валюта"], ["Preserved Rib", "Preserved Rib", 2, "Валюта"], ["Shattered Triskelion", "Shattered Triskelion", 2, "Валюта"], ["Sovereign Alloy", "Sovereign Alloy", 2, "Валюта"], ["Vaal Armourer's Infuser", "Vaal Armourer's Infuser", 2, "Валюта"], ["Veridical Starlit Ore", "Veridical Starlit Ore", 2, "Валюта"], ["Void Flux", "Void Flux", 2, "Валюта"], ["Warding Starlit Ore", "Warding Starlit Ore", 2, "Валюта"], ["Ancient Infuser", "Ancient Infuser", 1, "Валюта"], ["Blazing Flux", "Blazing Flux", 1, "Валюта"], ["Chilling Flux", "Chilling Flux", 1, "Валюта"], ["Crackling Flux", "Crackling Flux", 1, "Валюта"], ["Gemcutter's Prism", "Gemcutter's Prism", 1, "Валюта"], ["Gnawed Collarbone", "Gnawed Collarbone", 1, "Валюта"], ["Gnawed Jawbone", "Gnawed Jawbone", 1, "Валюта"], ["Greater Jeweller's Orb", "Greater Jeweller's Orb", 1, "Валюта"], ["Kopec's Orb of Sacrifice", "Kopec's Orb of Sacrifice", 1, "Валюта"], ["Orb of Chance", "Orb of Chance", 1, "Валюта"], ["Prismatic Alloy", "Prismatic Alloy", 1, "Валюта"], ["Protective Alloy", "Protective Alloy", 1, "Валюта"], ["Starlit Ore", "Starlit Ore", 1, "Валюта"], ["Thaumaturgic Flux (Level 10)", "Thaumaturgic Flux (Level 10)", 1, "Валюта"], ["Thaumaturgic Flux (Level 11)", "Thaumaturgic Flux (Level 11)", 1, "Валюта"], ["Thaumaturgic Flux (Level 14)", "Thaumaturgic Flux (Level 14)", 1, "Валюта"], ["Thaumaturgic Flux (Level 8)", "Thaumaturgic Flux (Level 8)", 1, "Валюта"], ["Thaumaturgic Flux (Level 9)", "Thaumaturgic Flux (Level 9)", 1, "Валюта"], ["Yaomac's Orb of Sacrifice", "Yaomac's Orb of Sacrifice", 1, "Валюта"], ["Chaos Orb", "Chaos Orb", 1, "Валюта"], ["Exalted Orb", "Exalted Orb", 1, "Валюта"], ["Regal Orb", "Regal Orb", 1, "Валюта"], ["Vaal Orb", "Vaal Orb", 1, "Валюта"], ["Exotic Coinage", "Exotic Coinage", 1, "Валюта"], ["Adaptive Alloy", "Adaptive Alloy", 0, "Валюта"], ["Armourer's Scrap", "Armourer's Scrap", 0, "Валюта"], ["Cyclonic Alloy", "Cyclonic Alloy", 0, "Валюта"], ["Exceptional Verisium", "Exceptional Verisium", 0, "Валюта"], ["Glassblower's Bauble", "Glassblower's Bauble", 0, "Валюта"], ["Gnawed Rib", "Gnawed Rib", 0, "Валюта"], ["Greater Orb of Transmutation", "Greater Orb of Transmutation", 0, "Валюта"], ["Greater Regal Orb", "Greater Regal Orb", 0, "Валюта"], ["Mystic Alloy", "Mystic Alloy", 0, "Валюта"], ["Preserved Jawbone", "Preserved Jawbone", 0, "Валюта"], ["Revered Starlit Ore", "Revered Starlit Ore", 0, "Валюта"], ["Swift Alloy", "Swift Alloy", 0, "Валюта"], ["Thaumaturgic Flux (Level 1)", "Thaumaturgic Flux (Level 1)", 0, "Валюта"], ["Thaumaturgic Flux (Level 13)", "Thaumaturgic Flux (Level 13)", 0, "Валюта"], ["Thaumaturgic Flux (Level 17)", "Thaumaturgic Flux (Level 17)", 0, "Валюта"], ["Thaumaturgic Flux (Level 19)", "Thaumaturgic Flux (Level 19)", 0, "Валюта"], ["Thaumaturgic Flux (Level 2)", "Thaumaturgic Flux (Level 2)", 0, "Валюта"], ["Thaumaturgic Flux (Level 3)", "Thaumaturgic Flux (Level 3)", 0, "Валюта"], ["Thaumaturgic Flux (Level 4)", "Thaumaturgic Flux (Level 4)", 0, "Валюта"], ["Thaumaturgic Flux (Level 5)", "Thaumaturgic Flux (Level 5)", 0, "Валюта"], ["Thaumaturgic Flux (Level 6)", "Thaumaturgic Flux (Level 6)", 0, "Валюта"], ["Thaumaturgic Flux (Level 7)", "Thaumaturgic Flux (Level 7)", 0, "Валюта"], ["Uhtred's Crest of the Chalice", "Uhtred's Crest of the Chalice", 0, "Валюта"], ["Vaal Arcanist's Infuser", "Vaal Arcanist's Infuser", 0, "Валюта"], ["Venerable Starlit Ore", "Venerable Starlit Ore", 0, "Валюта"], ["Arcanist's Etcher", "Arcanist's Etcher", 0, "Валюта"], ["Artificer's Orb", "Artificer's Orb", 0, "Валюта"], ["Blacksmith's Whetstone", "Blacksmith's Whetstone", 0, "Валюта"], ["Chance Shard", "Chance Shard", 0, "Валюта"], ["Expansive Alloy", "Expansive Alloy", 0, "Валюта"], ["Greater Orb of Augmentation", "Greater Orb of Augmentation", 0, "Валюта"], ["Medved's Crest of the Circle", "Medved's Crest of the Circle", 0, "Валюта"], ["Orb of Alchemy", "Orb of Alchemy", 0, "Валюта"], ["Runic Alloy", "Runic Alloy", 0, "Валюта"], ["Thaumaturgic Flux (Level 12)", "Thaumaturgic Flux (Level 12)", 0, "Валюта"], ["Thaumaturgic Flux (Level 15)", "Thaumaturgic Flux (Level 15)", 0, "Валюта"], ["Thaumaturgic Flux (Level 16)", "Thaumaturgic Flux (Level 16)", 0, "Валюта"], ["Thaumaturgic Flux (Level 18)", "Thaumaturgic Flux (Level 18)", 0, "Валюта"], ["Vorana's Crest of the Scythe", "Vorana's Crest of the Scythe", 0, "Валюта"], ["Yugul's Orb of Sacrifice", "Yugul's Orb of Sacrifice", 0, "Валюта"], ["Lesser Jeweller's Orb", "Lesser Jeweller's Orb", 0, "Валюта"], ["Vaal Siphoner", "Vaal Siphoner", 0, "Валюта"], ["Alchemy Shard", "Alchemy Shard", 0, "Валюта"], ["Artificer's Shard", "Artificer's Shard", 0, "Валюта"], ["Regal Shard", "Regal Shard", 0, "Валюта"], ["Transmutation Shard", "Transmutation Shard", 0, "Валюта"], ["Orb of Augmentation", "Orb of Augmentation", 0, "Валюта"], ["Orb of Transmutation", "Orb of Transmutation", 0, "Валюта"], ["Scroll of Wisdom", "Scroll of Wisdom", 0, "Валюта"], ["map0", "Путевые камни · T1–5", 0, "Путевые камни"], ["map1", "Путевые камни · T6–10", 1, "Путевые камни"], ["map2", "Путевые камни · T11–14", 2, "Путевые камни"], ["map3", "Путевые камни · T15+", 3, "Путевые камни"], ["rune0", "Руны · IV", 0, "Руны"], ["rune1", "Руны · III", 1, "Руны"], ["rune2", "Руны · II", 2, "Руны"], ["rune3", "Руны · I", 3, "Руны"], ["unique0", "Уникальные · IV", 0, "Уникальные"], ["unique1", "Уникальные · III", 1, "Уникальные"], ["unique2", "Уникальные · II", 2, "Уникальные"], ["unique3", "Уникальные · I", 3, "Уникальные"], ["breach0", "Разлом · IV", 0, "Разлом"], ["breach1", "Разлом · III", 1, "Разлом"], ["breach2", "Разлом · II", 2, "Разлом"], ["breach3", "Разлом · I", 3, "Разлом"], ["blood0", "Кровь · IV", 0, "Кровь"], ["blood1", "Кровь · III", 1, "Кровь"], ["blood2", "Кровь · II", 2, "Кровь"], ["blood3", "Кровь · I", 3, "Кровь"], ["essence0", "Эссенции · IV", 0, "Эссенции"], ["essence1", "Эссенции · III", 1, "Эссенции"], ["essence2", "Эссенции · II", 2, "Эссенции"], ["essence3", "Эссенции · I", 3, "Эссенции"], ["catalyst0", "Катализаторы · IV", 0, "Катализаторы"], ["catalyst1", "Катализаторы · III", 1, "Катализаторы"], ["catalyst2", "Катализаторы · II", 2, "Катализаторы"], ["catalyst3", "Катализаторы · I", 3, "Катализаторы"], ["omen0", "Знамения · IV", 0, "Знамения"], ["omen1", "Знамения · III", 1, "Знамения"], ["omen2", "Знамения · II", 2, "Знамения"], ["omen3", "Знамения · I", 3, "Знамения"], ["delirium0", "Делириум · IV", 0, "Делириум"], ["delirium1", "Делириум · III", 1, "Делириум"], ["delirium2", "Делириум · II", 2, "Делириум"], ["delirium3", "Делириум · I", 3, "Делириум"], ["frag0", "Фрагменты · IV", 0, "Фрагменты"], ["frag1", "Фрагменты · III", 1, "Фрагменты"], ["frag2", "Фрагменты · II", 2, "Фрагменты"], ["frag3", "Фрагменты · I", 3, "Фрагменты"], ["skill0", "Умения · IV", 0, "Умения"], ["skill1", "Умения · III", 1, "Умения"], ["skill2", "Умения · II", 2, "Умения"], ["skill3", "Умения · I", 3, "Умения"], ["spirit0", "Дух · IV", 0, "Дух"], ["spirit1", "Дух · III", 1, "Дух"], ["spirit2", "Дух · II", 2, "Дух"], ["spirit3", "Дух · I", 3, "Дух"], ["support0", "Поддержка · IV", 0, "Поддержка"], ["support1", "Поддержка · III", 1, "Поддержка"], ["support2", "Поддержка · II", 2, "Поддержка"], ["support3", "Поддержка · I", 3, "Поддержка"], ["expedition0", "Экспедиция · IV", 0, "Экспедиция"], ["expedition1", "Экспедиция · III", 1, "Экспедиция"], ["expedition2", "Экспедиция · II", 2, "Экспедиция"], ["expedition3", "Экспедиция · I", 3, "Экспедиция"]], names=['Soft Keys','Anime JP','Midnight'], ix=new Map(rows.map(([id],i)=>[id,i]))
const dialog=el('dialog','');dialog.id='vault80';document.body.append(dialog)
dialog.innerHTML=`<style>
#vault80{width:min(920px,94vw);max-height:90dvh;overflow:auto;padding:clamp(14px,3vw,32px)}
#vault80 .bar80{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:12px 0}
#vault80 :is(select,input,button){max-width:100%;min-width:0}
#vault80 .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:10px}
#vault80 .tiles button{display:block;height:auto;padding:20px 14px;text-align:left;white-space:normal;background:linear-gradient(125deg,var(--t),#18191d);color:white}
#vault80 small{display:block;opacity:.82;line-height:1.6}
#vault80 .tiles [aria-pressed=true]{outline:2px solid #eee}
#vault80 .panel80{border:1px solid #8886;border-radius:14px;padding:14px;margin-top:16px}
#vault80 label{font-size:13px}#vault80 input[type=number]{width:82px}
</style><div class=bar80><h2 class=grow>Мои звуковые паки</h2><button id=lock80>Закрыть</button></div>
<small>Личное хранилище · только в этом браузере. Пак не попадёт в сообщество или в проект. Для другого устройства сохрани зашифрованную копию.</small>
<div id=gate80 class=panel80><p id=hint80></p><input type=file id=import80 accept=".hbpack,.hbvault"><div class=bar80><input type=password autocomplete=off id=pass80 placeholder="Пароль для паков"><button id=open80>Открыть</button></div><small>Отдельный пароль от 10 символов. Восстановить его нельзя. Не используй пароль от аккаунта.</small></div>
<div hidden id=work80><p>Выбери пак для всего фильтра. Правки каждого набора хранятся отдельно.</p><div class=tiles id=tiles80></div>
<div class=bar80><select id=group80></select><select class=grow id=slot80></select><button id=play80>▶ Слушать</button><button id=demo80>Сессия</button><button id=stop80>Стоп</button></div>
<div class=panel80><strong id=title80></strong><div class=bar80><select id=bank80></select><select class=grow id=sound80></select><button id=replace80>Свой MP3</button><input type=file hidden accept=".mp3" id=mp80><button id=reset80>Сбросить звук</button></div>
<div class=bar80><label>Громкость <input type=range min=0 max=100 id=vol80> <output id=level80></output></label><label>От, с <input type=number min=0 step=.01 id=from80></label><label>До, с <input type=number min=0 step=.01 id=to80 placeholder="конец"></label></div>
<small>Смешивай паки, выбирая источник для каждого сигнала. Группы от IV до I идут от обычных к самым ценным. Уникальные вещи оцениваются по базе. Без цены используется тир фильтра.</small></div>
<div class=bar80><button id=save80>Сохранить</button><button id=backup80>Резервная копия</button><button id=game80>Применить и скачать ZIP</button></div>
<small id=profile80></small><small>Отдельный экспорт для игры. Правила Hide сохраняются. В игровом ZIP звуки открыты, не публикуй его.</small></div><p id=status80 role=status></p>`
const msg=t=>$('status80').textContent=t, uid=()=>cloud60.user(),guard=()=>{if(!owner||owner!==uid()||!dialog.open)throw Error('Сначала войди в свой профиль.')},run=fn=>async()=>{try{guard();await fn()}catch(e){msg(e.message||'Ошибка')}}
let owner,data,key,salt,stored,player,serial=0,busy=false
const bin=n=>crypto.getRandomValues(new Uint8Array(n)),enc=new TextEncoder()
async function db(value){
 const id=owner
 return new Promise((ok,no)=>{
 const r=indexedDB.open('hb-private-80',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('vault')
 r.onerror=()=>no(r.error)
 r.onsuccess=()=>{const d=r.result,t=d.transaction('vault',value?'readwrite':'readonly'),s=t.objectStore('vault'),req=value?s.put(value,id):s.get(id)
 t.oncomplete=()=>{d.close();ok(req.result)};t.onabort=()=>no(t.error)}
 })
}
function stop(){serial++;player?.pause();player=null}
dialog.onclose=()=>{stop();owner=data=key=stored=null;$('work80').hidden=true;$('pass80').value=$('import80').value=$('mp80').value='';$('profile80').textContent='';msg('')}
$('lock80').onclick=()=>dialog.close()
setInterval(()=>{if(dialog.open&&owner!==uid())dialog.close()},800)
const launch=el('button','Мои звуковые паки');launch.id='packs80';launch.type='button';$('metrics19').after(launch)
launch.onclick=async()=>{owner=uid();dialog.showModal();$('gate80').hidden=!owner;if(!owner)return msg('Войди в аккаунт, чтобы открыть паки.')
try{stored=await db();$('hint80').textContent=stored?'Введи пароль или выбери резервную копию для замены.':'Выбери личный .hbpack и придумай пароль или укажи копию .hbvault.'}catch{msg('Браузер запретил локальное хранение.')}}
async function save(){
 guard();const iv=bin(12),body=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(data)))
 guard();stored=new Blob([salt,iv,body]);await db(stored);msg('Сохранено в этом браузере.')
}
$('open80').onclick=run(async()=>{
 const f=$('import80').files[0],pw=$('pass80').value,raw=f?.name.endsWith('.hbpack')
 if(pw.length<10||(!stored&&!f)||f?.size>60000000)throw Error('Проверь пароль и файл до 60 МБ.')
 if(stored&&f&&!confirm('После проверки файл заменит текущую библиотеку. Продолжить?'))return
 const buf=new Uint8Array(await (f||stored).arrayBuffer())
 salt=raw?bin(16):buf.slice(0,16)
 const base=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey'])
 key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 try{data=JSON.parse(new TextDecoder().decode(raw?buf:await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(16,28)},key,buf.slice(28))))
 if(data.version!==80||data.banks.length!==3||data.banks.some(b=>b.length!==rows.length||b.some(v=>typeof v!=='string'||!/^[A-Za-z0-9+/]+=*$/.test(v))))throw Error()
 }catch{throw Error('Неверный пароль или повреждённый пак.')}
 guard();if(raw||!data.edits){data.edits=[{},{},{}];data.active=0}
 if(f)await save()
 $('pass80').value='';$('gate80').hidden=true;$('work80').hidden=false;$('profile80').textContent='Профиль фильтра · '+$('profile').value;refresh()
})
$('save80').onclick=run(save)
$('backup80').onclick=run(async()=>{await save();dl('Private-80.hbvault',stored)})
const num=id=>Number($(id+'80').value),slot=()=>num('slot'),ed=i=>data.edits[data.active][i]||{bank:data.active,id:i,vol:80,start:0,end:0}
function update(o){data.edits[data.active][slot()]={...ed(slot()),...o};refresh();msg('Изменения не сохранены')}
const jp=el('details','');jp.className='panel80'
jp.innerHTML=`<summary>Японская озвучка · добавить реплики</summary><p>Скачай WAV из раздела <a target="_blank" rel="noopener" href="https://amitaro.net/voice/game_01/#103_yorokobu">よろこぶ на сайте Amitaro ↗</a>. Для поиска используй Ctrl + F по имени файла. <a target="_blank" rel="noopener" href="https://amitaro.net/voice/voice_rule/">Условия автора</a></p>
<small>yoshi_01.wav — хорошо! · iikanji_01.wav — отлично · kirei_01.wav — красиво · yatta_01.wav — ура! · yattaGet_01.wav — удалось получить! · yattane_01.wav — получилось!</small>
<p>Выбери до 32 файлов сразу. Реплики добавятся ко второму паку. Неназначенные сигналы останутся инструментальными. Повторный импорт заменит озвучку.</p>
<div class=bar80><select id=scope82><option value=2>Только ценные находки</option><option value=1>Средние и ценные</option><option value=0>Все предметы</option></select><button id=add82>Выбрать WAV / MP3</button><input hidden multiple type=file id=files82 accept=".wav,.mp3"></div><small id=jpInfo82></small>`
$('tiles80').after(jp)
$('add82').onclick=()=>$('files82').click()
$('files82').onchange=run(async()=>{
 const files=[...$('files82').files];$('files82').value=''
 if(!files.length)return
 if(data.edition!==82)throw Error('Сначала импортируй коллекцию 82.')
 if(files.length>32||files.some(f=>f.size>3000000))throw Error('До 32 записей по 3 МБ.')
 if(!confirm('Заменить назначения второго пака? Первый и третий сохранятся.'))return
 const c=new OfflineAudioContext(1,1,44100),clips=[],level=+$('scope82').value
 stop();$('work80').inert=true
 try{
 await ensureEncoder41()
 const decode=async b=>(await c.decodeAudioData(b)).getChannelData(0)
 for(const f of files){
 let x=await decode(await f.arrayBuffer())
 if(x.length>44100*5||x.length<3000)throw Error('Нужны короткие реплики до 5 с.')
 let peak=x.reduce((m,v)=>Math.max(m,Math.abs(v)),0)
 if(peak<.005)throw Error('Пустая запись')
 let start=x.findIndex(v=>Math.abs(v)>peak*.02),end=x.findLastIndex(v=>Math.abs(v)>peak*.02)
 clips.push({name:f.name.toLowerCase(),x:x.slice(Math.max(0,start-800),end+3000).map(v=>v/peak)})
 }
 clips.sort((a,b)=>a.x.length-b.x.length)
 const pref={'Divine Orb':'yatta_','Mirror of Kalandra':'yattaget','Chaos Orb':'iikanji','Exalted Orb':'yoshi','unique3':'kirei','map3':'yattane'}
 const bank=data.instrumental82||data.banks[1],out=bank.slice()
 let count=0
 for(const [i,[id,,q]] of rows.entries()){
 if(q<level)continue
 guard()
 const clip=clips.find(v=>pref[id]&&v.name.startsWith(pref[id]))||clips[(i+q)%clips.length]
 const y=await decode(bytes(bank[i]).buffer),x=new Float32Array(Math.max(y.length,clip.x.length+3300))
 x.set(y.map(z=>z*.51));x.set(clip.x.map((v,j)=>v*(.26+q*.085)+(x[j+3300]||0)),3300)
 const buf=new Uint8Array(await encode(x).arrayBuffer())
 let t='';for(let j=0;j<buf.length;j+=8192)t+=String.fromCharCode(...buf.subarray(j,j+8192))
 out[i]=btoa(t);msg('Добавляю реплики · '+(++count))
 }
 guard();data.instrumental82=bank;data.banks[1]=out;data.edits[1]={};data.active=1
 data.jp82='Реплики · '+files.length+'  —  сигналов с голосом · '+count
 if(!data.credit.includes('amitaro.net'))data.credit+='\n声素材：あみたろの声素材工房 https://amitaro.net/voice/voice_rule/'
 refresh();await save()
 }finally{$('work80').inert=false}
})

function refresh(){
 $('jpInfo82').textContent=data.jp82||'Голоса пока не добавлены'
 const labels=data.edition===82?names:['Velvet ASMR','Anime Girls','Midnight']
 labels.forEach((n,i)=>{const b=$('tiles80').children[i];b.firstChild.textContent=n;$('bank80').options[i].text=n;b.lastChild.textContent=data.edition!==82?'Коллекция прошлой версии':['Рояль · мягкие аккорды',data.jp82||'Пока без голоса · добавь WAV','Мягкие щелчки · приглушённые ноты'][i]})
 
 stop();const a=ed(slot())
 Array.from($('tiles80').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===data.active))
 $('bank80').value=a.bank;$('sound80').value=a.id;$('vol80').value=a.vol;$('level80').textContent=a.vol+'%';$('from80').value=a.start;$('to80').value=a.end||''
 $('title80').textContent=rows[slot()][1]+(a.mp?' · свой MP3':'')
}
names.forEach((n,i)=>{const b=el('button',n);b.style.setProperty('--t',['#604533','#643759','#243e57'][i]);b.append(el('small',['Рояль · мягкие аккорды','Добавь реплики ниже','Мягкие щелчки · приглушённые ноты'][i]));b.onclick=()=>{data.active=i;refresh();msg(n+' · применён для экспорта')};$('tiles80').append(b);$('bank80').add(new Option(n,i))})
rows.forEach((r,i)=>$('sound80').add(new Option(r[1],i)))
for(const g of new Set(rows.map(r=>r[3])))$('group80').add(new Option(g,g))
function group(){ $('slot80').replaceChildren();rows.forEach((r,i)=>{if(r[3]===$('group80').value)$('slot80').add(new Option(r[1],i))})}
group();$('group80').onchange=()=>{group();refresh()};$('slot80').onchange=refresh
for(const id of ['bank','sound'])$(id+'80').onchange=()=>update({bank:num('bank'),id:num('sound'),start:0,end:0,mp:null})
$('vol80').oninput=()=>$('level80').textContent=num('vol')+'%'
for(const id of ['vol','from','to'])$(id+'80').onchange=()=>update({vol:num('vol'),start:num('from'),end:num('to')})
$('reset80').onclick=()=>{delete data.edits[data.active][slot()];refresh();msg('Сигнал сброшен. Сохрани изменения.')}
$('replace80').onclick=()=>$('mp80').click()
$('mp80').onchange=run(async()=>{const f=$('mp80').files[0];if(!f)return
 if(f.size>1000000||!f.name.toLowerCase().endsWith('.mp3'))throw Error('Нужен MP3 до 1 МБ')
 const mp=await new Promise((ok,no)=>{let r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(f)})
 const c=new AudioContext();try{if((await c.decodeAudioData(bytes(mp).buffer)).duration>30)throw Error('Максимум 30 секунд')}finally{c.close()}
 guard();update({mp,start:0,end:0});$('mp80').value=''
})
function src80(a){return a.mp||data.banks[a.bank][a.id]}
function play(i,token,done){
 guard();const a=ed(i),p=player=new Audio('data:audio/mpeg;base64,'+src80(a))
 p.volume=a.vol/100;p.currentTime=a.start
 p.ontimeupdate=()=>{if(a.end&&p.currentTime>=a.end){p.pause();p.ontimeupdate=null;if(token===serial)done?.()}}
 p.onended=()=>{if(token===serial)done?.()};p.play().catch(()=>msg('Не удалось воспроизвести'))
 msg(rows[i][1])
}
$('play80').onclick=run(()=>{stop();play(slot(),serial)})
$('stop80').onclick=stop
$('demo80').onclick=run(()=>{stop();let t=serial,q=['Exalted Orb','rune0','map1','blood2','unique2','Divine Orb'];function next(){if(q.length&&serial===t)play(ix.get(q.shift()),t,next)}next()})
function assign(text,prices,used,folder){
 return text.replaceAll('\r','').split(/(?=^(?:Show|Hide|Minimal)\b)/m).map(b=>{
 if(!/^Show\b/.test(b)||/^\s*Continue\b/m.test(b))return b
 const h=b.split('\n')[0],tier=h.match(/\$tier->(\S+)/)?.[1]||'',v=/^(s|t1|a1)$/.test(tier)?3:/^(a|t2|b1)$/.test(tier)?2:/^(b|t3|c1)$/.test(tier)?1:0
 function attach(block,id){
 if(!ix.has(id))return block
 const i=ix.get(id),a=ed(i)
 block=block.replace(/^[ \t]*(?:CustomAlertSound(?:Optional)?|PlayAlertSound(?:Positional)?)\b.*\n?/gm,'')
 if(!a.vol)return block
 used.add(i)
 return block.replace(/^(Show[^\n]*)/,'$1\n\tCustomAlertSoundOptional "'+folder+'/'+i+'.mp3" '+Math.max(1,Math.round(a.vol*1.3)))
 }
 if(/\$type->uniques\b/.test(h)||/^\s*Rarity (?:== )?Unique\s*$/m.test(b))return attach(b,'unique'+(/tier->t1\b|apex_stier/.test(h)?3:/uniques_a|tier->t2\b|exceptional/.test(h)?2:/uniques_b|multispecial|tier->t3/.test(h)?1:0))
 if(/Class == "Waystones"/.test(b)||/WaystoneTier/.test(b)){
 let lo=1,hi=100
 for(const [,op,n] of b.matchAll(/WaystoneTier\s*(>=|<=|==|=|>|<)?\s*(\d+)/g)){
 if(!op||op.startsWith('=')||op.startsWith('>'))lo=Math.max(lo,+n+(op==='>'?1:0))
 if(!op||op.startsWith('=')||op.startsWith('<'))hi=Math.min(hi,+n-(op==='<'?1:0))
 }
 return [[1,5],[6,10],[11,14],[15,100]].map(([l,r],k)=>{
 l=Math.max(l,lo);r=Math.min(r,hi);if(l>r)return ''
 return attach(b.replace(/^[ \t]*WaystoneTier.*\n/gm,'').replace(/^(Show[^\n]*)/,'$1\n\tWaystoneTier >= '+l+(r<100?'\n\tWaystoneTier <= '+r:'')),'map'+k)
 }).join('\n')||b
 }
 if(/Class == "Expedition Logbook"/.test(b))return attach(b,'expedition3')
 const line=b.match(/^[ \t]*BaseType (?:== )?"[^\n]+/m)?.[0]
 if(!line)return b
 const parts=new Map()
 for(const [,n] of line.matchAll(/"([^"]+)"/g)){
 const value=prices[byName.get(n)],q=value>0?(value>=100?3:value>=20?2:value>=5?1:0):v
 let id=ix.has(n)?n:null
 if(!id){
 const g=/^Breach(?! Ring)/.test(n)?'breach':/^(Sanguar |Bloodvial|Raw Bloodstone|Crimson Iron)/.test(n)?'blood':/Essence/.test(n)?'essence':/Catalyst/.test(n)?'catalyst':/Omen of/.test(n)?'omen':/Simulacrum|Liquid |Distilled /.test(n)?'delirium':/Expedition|Logbook|Artifact|Exotic Coinage/.test(n)?'expedition':/Rune\b|Soul Core/.test(n)||/sockets->general/.test(h)?'rune':/Uncut Skill/.test(n)?'skill':/Uncut Spirit/.test(n)?'spirit':/Uncut Support/.test(n)?'support':/fragments|splinter/.test(h)||/Fragment|Splinter| Key$/.test(n)?'frag':null
 if(g){let level=+(b.match(/GemLevel\s*[>=]*\s*(\d+)/)?.[1]||0)
 id=g==='support'?'support'+(tier==='supportcampaign'?0:tier==='supportearlymaps'?1:2):g+(level?level>=20?3:level>=18?2:level>=12?1:0:q)}
 }
 if(n==="Expedition Tablet"&&!value)id="expedition1"
 if(!parts.has(id))parts.set(id,[]);parts.get(id).push('"'+n+'"')
 }
 if(!line.includes('BaseType ==')&&parts.size>1)return b
 return Array.from(parts,([id,ns])=>attach(parts.size===1?b:b.replace(line,()=> '\tBaseType == '+ns.join(' ')),id)).join('\n')||b
 }).join('').replaceAll('\n','\r\n')
}
$('game80').onclick=run(async()=>{
 if(busy)return
 if(nine.base||nine.safe)throw Error('Выбери встроенный фильтр и отключи режим эфира для личного экспорта.')
 busy=true;stop();$('work80').inert=true
 try{
 const p=$('profile').value,{s,files,warnings}=window.compile80(p,true),used=new Set(),folder='HB80'+data.active+'_'+Date.now().toString(36)
 if(warnings.length&&!confirm(warnings.join('\n')+'\nПродолжить?'))return
 const result=assign(s,hb16.save()[p]?.rows||{},used,folder)
 for(const path in files){if(result.includes(path))files[path]=await file12(files[path]);else delete files[path]}
 for(const i of used){
 guard();let a=ed(i),buf=bytes(src80(a))
 if(a.start||a.end){
 await ensureEncoder41();const c=new OfflineAudioContext(1,1,44100),audio=await c.decodeAudioData(buf.buffer),end=a.end||audio.duration
 if(a.start<0||end-a.start<.1||end>audio.duration+.01)throw Error('Проверь обрезку · '+rows[i][1])
 const samples=audio.getChannelData(0).slice(a.start*44100,end*44100)
 for(let j=0;j<220;j++){samples[j]*=j/220;samples[samples.length-1-j]*=j/220}
 buf=new Uint8Array(await encode(samples).arrayBuffer())
 }
 files[folder+'/'+i+'.mp3']=buf
 }
 guard();files[folder+'.filter']=enc.encode(result);files['Credits.txt']=enc.encode(String(data.credit||'').slice(0,5000)||'Synthesized and processed with HTS Voice Mei, MMDAgent Project Team, Nagoya Institute of Technology. CC BY 3.0 https://creativecommons.org/licenses/by/3.0/')
 dl(folder+'.zip',zip(files));msg('Готово · '+used.size+' сигналов пакета. Распакуй фильтр вместе с папкой звуков.')
 }finally{busy=false;$('work80').inert=false}
})
})()
