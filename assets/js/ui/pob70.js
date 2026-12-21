function setup70({go45,parse44,tags61,fmt,rate,snapshot,chosen61,analyze}){
 const page=$('page49'),store='hb70.characters',num=x=>Number.isFinite(x)?fmt(+x.toFixed(2)):'—'
 const button=(title,fn)=>{const b=el('button',title);b.onclick=fn;return b}
 const start=button('Импорт PoB',()=>go45(49))
 $('intro30').querySelector('.row').append(start)
 $('new40').firstElementChild.insertAdjacentHTML('afterend','<h3>Персонаж 2.0</h3><p>Импортируй своего персонажа, сравни вещи, собери список покупок и скачай персональную копию фильтра.</p>')
 page.innerHTML=`<div class=line45><h2 class=grow>Персонаж 2.0</h2><select id=who70 aria-label="Сохранённые персонажи"></select><button id=export110 hidden>Скачать исходный XML</button><button id=delete70>Удалить</button></div>
 <details class=box45 id=import70 open><summary>Импорт из Path of Building 2</summary><p>Выбери XML или вставь длинный код экспорта из PoB. Для гайда Mobalytics открой раздел ниже. Сохранённые персонажи остаются в этом браузере.</p>
 <textarea id=code70 rows=3 placeholder="Код экспорта или XML" aria-label="Код PoB" maxlength=3000000></textarea>
 <div class=line45><input class=grow id=name70 maxlength=48 placeholder="Название персонажа (необязательно)"><button id=file70>Выбрать XML</button><input type=file hidden accept=".xml,.txt" id=xml70><button class=main id=read70>Импортировать</button></div></details>
 <details id=guide110 class=box45><summary>Гайд Mobalytics · рядом с билдом</summary>
<p>Открой нужный вариант на Mobalytics, раскрой разделы и скопируй текст страницы (Ctrl+A, Ctrl+C). Вставь его сюда или выбери сохранённый HTML. Сохраняется один текстовый гайд в этом браузере. Картинки и интерактивное дерево сайта не переносятся.</p>
<input type=url id=url110 placeholder="Ссылка на гайд (по желанию)"><input id=html110 type=file accept=".html,.htm,.txt"><textarea id=paste110 placeholder="Текст гайда"></textarea>
<div class=line45><button id=keep110>Сохранить гайд</button><button id=clear110>Удалить гайд</button><a id=link110 target=_blank rel=noopener hidden>Открыть оригинал ↗</a></div>
<p id=status110 role=status></p><input id=find110 placeholder="Поиск по строкам гайда"><div id=notes110></div></details>
<p role=status id=msg70></p><div id=body70 hidden>
 <div class=box45><div class=line45><h3 id=class70 class=grow></h3><select id=set70 aria-label="Комплект экипировки"></select><select id=skill70 aria-label="Умение"></select></div>
 <div id=stats70></div><small id=info70></small></div>
 <nav id=tabs70 class=line45></nav>
 <div id=tree110 hidden class=box45></div><div id=more110 hidden></div><div id=overview70><div id=levels70 class=box45></div><div class=split45><div class=box45><h3>Сопротивления</h3><div id=res70></div><p id=tip70></p><label>Цель для стихий, % <input type=number min=0 max=100 id=goal70></label><p><small>Значения из экспорта PoB. Цель можно изменить. Хаос показан отдельно.</small></p></div>
 <div class=box45><h3>Умения и поддержка</h3><div id=gems70></div></div></div><h3>Экипировка</h3><div id=gear70></div></div>
 <div id=replace70 hidden><div class=box45><div class=line45><h3 class=grow>Проверить замену</h3><select id=slot70 aria-label="Слот предмета"></select></div>
 <div class=split45><div><small>A · Из PoB</small><pre id=old70></pre></div><div><small>B · Кандидат</small><textarea id=item70 maxlength=18000 rows=8 placeholder="В игре наведи курсор на вещь, нажми Ctrl+C и вставь сюда"></textarea></div></div>
 <div id=tag70></div><h3 id=verdict70></h3><div id=diff70></div><p id=limits70></p>
 <div class=line45><button id=send70>В анализатор →</button><input id=cost70 type=number min=0 step=any placeholder="Цена"><select id=currency70 aria-label="Валюта"><option>ex</option><option>div</option><option>chaos</option></select><button id=add70 class=main>В план покупок</button></div></div></div>
 <div id=plan70 hidden class=box45><div class=line45><h3 class=grow>План покупок</h3><label>В наличии, ex <input id=wallet70 type=number min=0 step=any></label><button id=market70>К рынку →</button></div><div id=shopping70></div><p id=total70></p><small id=quote70></small></div>
 <div id=filter70 hidden class=box45><h3>Персональная подсветка</h3><p>Отметь нужные базы или классы. Будут выделены редкие предметы от выбранного уровня. Эти правила стоят первыми в копии фильтра и могут перекрыть скрытие и звуки для совпавших вещей.</p>
 <div class=line45><label>Профиль <b id=profile70></b></label><label>Мин. уровень предмета <input id=ilvl70 type=number min=1 max=100></label><button id=reset70>Снять отметки</button></div><div id=bases70></div><pre id=rules70></pre><button class=main id=export70>Скачать отдельный ZIP</button><p><small>Редактор и его обычный экспорт сохранят прежние настройки. Внешние .filter не изменяются.</small></p></div>
 </div>`
 const attr=(n,key)=>n?.getAttribute(key)||'',pick=(root,sel,id)=>[...root.querySelectorAll(sel)].find(x=>attr(x,'id')===id)||root.querySelector(sel)
 const slots={'Helmet':'Шлем','Body Armour':'Нагрудник',Gloves:'Перчатки',Boots:'Обувь',Amulet:'Амулет',Belt:'Пояс','Ring 1':'Кольцо 1','Ring 2':'Кольцо 2','Weapon 1':'Оружие 1','Weapon 2':'Оружие 2'}
 const cls={'Helmet':'Helmets','Body Armour':'Body Armours',Gloves:'Gloves',Boots:'Boots',Amulet:'Amulets',Belt:'Belts','Ring 1':'Rings','Ring 2':'Rings'}
 const label=s=>(slots[s.replace(/ (Swap|Set \d+)$/,'')]||s)+(s.endsWith(' Swap')?' · II':s.match(/ Set \d+$/)?.[0]||'')
 const resist=['Огонь','Холод','Молния','Хаос'],keys=['Fire','Cold','Lightning','Chaos']
 const attrStats=[['Life','Здоровье'],['Mana','Мана'],['EnergyShield','Энергощит'],['Armour','Броня'],['Evasion','Уклонение'],['CombinedDPS','DPS в PoB']]
 const originals=new WeakMap()
 async function decode(input){
  let text=input.trim()
  if(!text.startsWith('<')){
   if(!globalThis.DecompressionStream)throw Error('Для этого браузера загрузи XML.')
   try{
    const binary=bytes(text.replace(/\s/g,'').replace(/-/g,'+').replace(/_/g,'/'))
    const reader=new Blob([binary]).stream().pipeThrough(new DecompressionStream('deflate')).getReader()
    let size=0,parts=[]
    while(true){const {done,value}=await reader.read();if(done)break
     if((size+=value.length)>3000000){await reader.cancel();throw Error()}
     parts.push(value)
    }
    text=await new Blob(parts).text()
   }catch{throw Error('Код не читается. Скопируй его целиком или загрузи XML до 3 МБ.')}
  }
  if(/<!DOCTYPE|<!ENTITY/i.test(text)||text.length>3000000)throw Error('Нужен обычный XML PoB до 3 МБ.')
  const doc=new DOMParser().parseFromString(text,'application/xml'),root=doc.documentElement,b=root.querySelector('Build')
  if(root.nodeName!=='PathOfBuilding2'||!b||doc.querySelector('parsererror'))throw Error('Файл не похож на экспорт Path of Building 2.')
  const items=root.querySelector('Items'),skills=root.querySelector('Skills'),ss=skills&&pick(skills,'SkillSet',attr(skills,'activeSkillSet'))
  const stats={}
  for(const t of b.querySelectorAll('PlayerStat')){
   const name=attr(t,'stat'),v=attr(t,'value')
   if(/^[A-Za-z0-9:_]+$/.test(name)&&v&&Number.isFinite(+v))stats[name]=+v
  }
  const all=new Map()
  for(const t of items?.querySelectorAll('Item')||[]){
   const raw=t.textContent.trim().split(/\r?\n/).filter(l=>!/^\s*(Unique ID|Source|Crafted|Item ID):/i.test(l)).join('\n').slice(0,14000)
   const names=raw.split('\n').slice(1,3).filter(l=>l&&!l.includes(':'))
   if(names.length)all.set(attr(t,'id'),{raw,title:names[0],base:names.at(-1)})
  }
  const sets=[]
  const itemSets=Array.from(items?.querySelectorAll('ItemSet')||[])
  if(!itemSets.length&&items?.querySelector('Slot'))itemSets.push(items)
  for(const set of itemSets){
   const gear=[]
   for(const slot of set.querySelectorAll('Slot')){
    const item=all.get(attr(slot,'itemId')),name=attr(slot,'name')
    if(item&&name&&attr(slot,'itemId')!=='0')gear.push({...item,slot:name})
   }
   const active=attr(set,'id')===attr(items,'activeItemSet')
   sets.push({active,title:attr(set,'title')||'Комплект '+(sets.length+1),weapon:attr(set,'weaponSet')||attr(items,'weaponSet')||'1',gear})
  }
  if(!sets.length)sets.push({title:'Без экипировки',active:true,gear:[],weapon:'1'})
  const groups=[]
  ;[...(ss||skills)?.querySelectorAll('Skill')||[]].forEach((skill,i)=>{
   if(attr(skill,'enabled')==='false')return
   const gems=[...skill.querySelectorAll('Gem')].filter(g=>attr(g,'enabled')!=='false'&&attr(g,'nameSpec')).map(g=>({name:attr(g,'nameSpec'),level:+attr(g,'level')||0}))
   if(gems.length)groups.push({gems,main:i+1===+attr(b,'mainSocketGroup'),sets:[1,2,3].filter(k=>attr(skill,'set'+k)==='true')})
  })
  const title=[attr(b,'className'),attr(b,'ascendClassName')].filter(x=>x&&x!=='None').join(' · ')||'PoB'
  if(!all.size&&!groups.length&&!Object.keys(stats).length)throw Error('Нет данных персонажа.')
  const specs=Array.from(root.querySelectorAll('Tree > Spec'),s=>{
   const changes={}
   for(const kind of ['dex','str','int'])for(const id of (s.querySelector('AttributeOverride')?.getAttribute(kind+'Nodes')||'').split(','))if(id)changes[id]=kind
   return {version:attr(s,'treeVersion'),title:attr(s,'title'),ids:[...new Set(attr(s,'nodes').split(',').filter(Boolean).map(Number).filter(Number.isInteger))],changes}
  })
  const result={specs,activeSpec:Number(root.querySelector('Tree')?.getAttribute('activeSpec'))||1,title,name:$('name70').value.trim()||title,level:+attr(b,'level')||1,league:attr(root.querySelector('Import'),'lastLeague'),stats,sets,groups,set:Math.max(0,sets.findIndex(s=>s.active)),skill:Math.max(0,groups.findIndex(g=>g.main)),goal:75,cart:[],wallet:0,targets:[],tags:{},ilvl:1}
  originals.set(result,text);return result
 }
 let data=read10(store,{list:[],pos:0}),c,gear,selected,tab=0
 const msg=t=>$('msg70').textContent=t
 function save(){
  try{localStorage.setItem(store,JSON.stringify(data))}catch{msg('Локальное хранилище заполнено. Эта сессия не сохранится после перезагрузки.')}
 }
 async function load(text,meta34){
  msg('Читаю экспорт…')
  try{
   const character=await decode(text)
   Object.assign(character,{saved34:Date.now(),uid34:crypto.randomUUID()},meta34)
   const prev=meta34&&data.list.slice().reverse().find(v=>v.source===meta34.source)
   if(prev){character.cart=prev.cart.filter(it=>character.sets[it.set]?.gear.some(g=>g.slot===it.slot));character.wallet=prev.wallet;character.goal=prev.goal}
   data.list.push(character);window.dispatchEvent(new Event('hb120-ready'));data.pos=data.list.length-1;msg('');save()
   $('code70').value=$('name70').value='';$('import70').open=false;tab=0;render()
   if(meta34)status34('Снимок добавлен · '+character.groups.length+' связок · '+gear.length+' вещей. Время передачи может отличаться от обновления в игре.')
  }catch(e){msg(e.message);if(meta34)status34(e.message)}
 }
 $('file70').onclick=()=>$('xml70').click()
 $('xml70').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>3000000)return msg('Файл больше 3 МБ.');await load(await f.text())}
 $('read70').onclick=()=>load($('code70').value)
 $('export110').onclick=()=>{
  if(!originals.has(c))return
  const a=document.createElement('a');a.download='HELLBOUND-PoB.xml';a.href=URL.createObjectURL(new Blob([originals.get(c)],{type:'application/xml'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 $('delete70').onclick=()=>{if(c&&confirm('Удалить «'+c.name+'» и его план из браузера?')){data.list.splice(data.pos,1);data.pos=0;save();render()}}
 const tabs=['overview70','replace70','plan70','filter70','tree110','more110']
 function open(i){
  tab=i;tabs.forEach((id,j)=>{$(id).hidden=i!==j;$('tabs70').children[j].setAttribute('aria-pressed',String(j===i))})
  if(c&&i===4)mapView()
  if(c&&i===5)statView()
  if(i===2)cart()
  if(i===3)filter()
 }
 ;['Персонаж','Замена вещи','Покупки','Лутфильтр','Дерево','Статистика'].forEach((s,i)=>$('tabs70').append(button(s,()=>open(i))))
// Names (c) Grinding Gear Games via PathOfBuildingCommunity/PathOfBuilding-PoE2 src/Data/Gems.lua. See PoB-LICENSE.md
const gem122=(()=>{
 const key=v=>String(v).toLowerCase().replace(/[^a-z0-9]/g,'')
 const db=new Map([["Abiding Hex", 1], ["Abundant Remnants I", 1], ["Abundant Remnants II", 1], ["Abyssal Apparition", 0], ["Abyssal Pact", 0], ["Accelerated Growth", 1], ["Acidic Concoction", 0], ["Acrimony", 1], ["Acute Affliction", 1], ["Adhesive Grenades I", 1], ["Adhesive Grenades II", 1], ["Admixture", 1], ["Advancing Storm", 1], ["Aftershock I", 1], ["Aftershock II", 1], ["Ahn's Citadel", 1], ["Ahuana's Aid", 1], ["Ailith's Chimes", 1], ["Alchemist's Boon", 0], ["Align Fate", 0], ["Alignment I", 1], ["Alignment II", 1], ["Alignment III", 1], ["Amanamu's Tithe", 1], ["Ambrosia I", 1], ["Ambrosia II", 1], ["Ammo Conservation I", 1], ["Ammo Conservation II", 1], ["Amplification", 1], ["Ancestral Advantage", 1], ["Ancestral Aid", 1], ["Ancestral Call I", 1], ["Ancestral Call II", 1], ["Ancestral Crescendo", 1], ["Ancestral Cry", 0], ["Ancestral Inferno", 1], ["Ancestral Spirits", 0], ["Ancestral Warrior Totem", 0], ["Anchor Drop", 0], ["Animus Exchange", 0], ["Animus Splinters", 0], ["Apocalypse", 0], ["Arakaali's Lust", 1], ["Arbiter's Ignition", 1], ["Arbiter's Reach", 1], ["Arc", 0], ["Arcane Parry", 0], ["Arcane Surge", 1], ["Archmage", 0], ["Archon of Chayula", 0], ["Arctic Armour", 0], ["Arctic Cyclone", 0], ["Arctic Howl", 0], ["Arctic Tomb", 0], ["Arjun's Medal", 1], ["Armour Break", 1], ["Armour Break II", 1], ["Armour Break III", 1], ["Armour Breaker", 0], ["Armour Demolisher I", 1], ["Armour Demolisher II", 1], ["Armour Explosion", 1], ["Armour Implosion", 1], ["Armour Piercing Rounds", 0], ["Arms Length", 1], ["Arohongui's Bloodmoon", 0], ["Artillery Ballista", 0], ["Assassin's Mark", 0], ["Astral Projection", 1], ["Atalui's Bloodletting", 1], ["Atmospheric Mana", 1], ["Attrition", 0], ["Atziri's Allure", 1], ["Atziri's Communion", 1], ["Atziri's Impatience", 1], ["Auto Reload", 1], ["Avowed Inexorable Critical", 1], ["Azmerian Swarms", 0], ["Azmerian Wolf", 0], ["Ball Lightning", 0], ["Ballistics", 1], ["Barbs I", 1], ["Barbs II", 1], ["Barbs III", 1], ["Barkskin", 0], ["Barrage", 0], ["Barrier Invocation", 0], ["Bastion of Light", 0], ["Battershout", 1], ["Batwing Brume", 0], ["Beetle Swarm", 0], ["Beguiling Shades", 1], ["Behead I", 1], ["Behead II", 1], ["Berserk", 0], ["Bhatair's Vengeance", 1], ["Bidding I", 1], ["Bidding II", 1], ["Biting Frost I", 1], ["Biting Frost II", 1], ["Bitter Dead", 0], ["Black Powder Blitz", 0], ["Blade Conduit", 0], ["Blade Eruption", 1], ["Blade Plunge", 0], ["Blade Vortex", 0], ["Blade of Night", 0], ["Blades of the Blackguard", 0], ["Blasphemy", 0], ["Blazing Critical", 1], ["Blazing Glare", 0], ["Blazing Vortex", 0], ["Bleed I", 1], ["Bleed II", 1], ["Bleed III", 1], ["Bleed IV", 1], ["Bleeding Concoction", 0], ["Blessing of Lunaris", 0], ["Blinding Potency", 1], ["Blindside", 1], ["Blink", 0], ["Blood Boil", 0], ["Blood Hunt", 0], ["Blood Nova", 0], ["Blood Pool", 0], ["Blood Rage", 0], ["Blood Reave", 1], ["Blood Reservoir", 0], ["Blood Sacrifice", 0], ["Blood of the Arena", 0], ["Bloodhound's Mark", 0], ["Bloodied Blade", 0], ["Bloodlust", 1], ["Bloodmoon Crystals", 0], ["Bloodstalker", 0], ["Bloodthirst", 1], ["Bolstered Bulwark", 0], ["Bone Blast", 0], ["Bone Cage", 0], ["Bone Offering", 0], ["Bone Shrapnel", 1], ["Boneshatter", 0], ["Bonespear Field", 0], ["Bonestorm", 0], ["Boundless Energy I", 1], ["Boundless Energy II", 1], ["Bounty", 1], ["Bounty II", 1], ["Bow Shot", 0], ["Brambleslam", 1], ["Branching Fissures I", 1], ["Branching Fissures II", 1], ["Breachlord's Amalgam", 1], ["Breachlord's Rift", 1], ["Breaking Pin", 1], ["Briarpatch", 0], ["Brink I", 1], ["Brink II", 1], ["Brittle Armour", 1], ["Brutality I", 1], ["Brutality II", 1], ["Brutus' Brain", 1], ["Bunkerbuster", 0], ["Burgeon I", 1], ["Burgeon II", 1], ["Buried Blade", 0], ["Burning Effigy", 0], ["Burning Inscription", 1], ["Burst Nova", 1], ["Bursting Fen Toad", 0], ["Bursting Plague", 1], ["Cackling Companions", 0], ["Cadence", 1], ["Cadigan's Masterwork", 0], ["Calculated Traps", 1], ["Called Shots", 0], ["Caltrops", 1], ["Candlemaker's Incinerate", 0], ["Cannibalism I", 1], ["Cannibalism II", 1], ["Cast on Block", 0], ["Cast on Charm Use", 0], ["Cast on Critical", 0], ["Cast on Dodge", 0], ["Cast on Elemental Ailment", 0], ["Cast on Melee Kill", 0], ["Cast on Melee Stun", 0], ["Cast on Minion Death", 0], ["Catalysing Elements", 1], ["Catha's Brilliance", 1], ["Chain I", 1], ["Chain II", 1], ["Chain III", 1], ["Chain Reaction", 1], ["Chaos Attunement", 1], ["Chaos Bolt", 0], ["Chaos Mastery", 1], ["Chaotic Freeze", 1], ["Chaotic Surge", 0], ["Charge Inhibitor", 1], ["Charge Profusion I", 1], ["Charge Profusion II", 1], ["Charge Regulation", 0], ["Charged Mark", 1], ["Charged Shots I", 1], ["Charged Shots II", 1], ["Charged Slash", 0], ["Charged Sparks", 1], ["Charged Staff", 0], ["Chargedflame", 0], ["Charm Bounty", 1], ["Chayula's Grasp", 0], ["Cirel's Cultivation", 1], ["Clarity I", 1], ["Clarity II", 1], ["Clash", 1], ["Cleaving Stance", 1], ["Cloak of Darkness", 0], ["Close Combat I", 1], ["Close Combat II", 1], ["Cloud Of Vipers", 1], ["Cluster Grenade", 0], ["Cluster Trap", 0], ["Cobra Lash", 0], ["Coiling Bolts", 0], ["Cold Attunement", 1], ["Cold Exposure", 1], ["Cold Inhibitor", 1], ["Cold Mastery", 1], ["Combat Frenzy", 0], ["Combo Finisher I", 1], ["Combo Finisher II", 1], ["Combustion", 1], ["Comet", 0], ["Commandment", 1], ["Commiserate", 1], ["Companion: {0}", 0], ["Compound Fracture", 1], ["Compressed Duration I", 1], ["Compressed Duration II", 1], ["Conceal", 1], ["Concentrated Area", 1], ["Concoct I", 1], ["Concoct II", 1], ["Concussive Runes", 1], ["Concussive Spells", 1], ["Concussive Trap", 0], ["Conductive Runes", 0], ["Conduit", 0], ["Conduit of the Stormy Seas", 0], ["Consecrate", 0], ["Considered Casting", 1], ["Contagion", 0], ["Contingency Plan", 0], ["Controlled Destruction", 1], ["Controlled Hazard", 1], ["Convalescence", 0], ["Cool Headed", 1], ["Cooldown Recovery I", 1], ["Cooldown Recovery II", 1], ["Corpse Conservation", 1], ["Corrosion", 1], ["Corrupting Cry I", 1], ["Corrupting Cry II", 1], ["Coursing Current", 1], ["Covenant of Beidat", 0], ["Covenant of Ghorr", 0], ["Covenant of K'Tash", 0], ["Crackling Barrier", 1], ["Crackling Palm", 0], ["Crater", 1], ["Crazed Minions", 1], ["Creeping Chill", 1], ["Crescendo I", 1], ["Crescendo II", 1], ["Cross Slash", 0], ["Crossbow Shot", 0], ["Crushing Earth", 0], ["Crushing Fear", 0], ["Crystalline Shards", 1], ["Cull The Weak", 0], ["Culling Strike I", 1], ["Culling Strike II", 1], ["Culmination I", 1], ["Culmination II", 1], ["Curse on Block", 0], ["Cursed Ground", 1], ["Curtain Call", 0], ["Cyclone", 0], ["Dagger Stab", 0], ["Dancing Mirages", 0], ["Danse Macabre", 1], ["Daresso's Passion", 1], ["Dark Effigy", 0], ["Dark Torture", 1], ["Darktongue's Reproach", 1], ["Dart Traps", 0], ["Dauntless", 1], ["Daze", 1], ["Dead Ringer", 0], ["Deadly Herald", 1], ["Deadly Poison I", 1], ["Deadly Poison II", 1], ["Deadly Resolve", 1], ["Deatheater", 1], ["Deathmarch", 1], ["Decay", 1], ["Decaying Hex", 1], ["Decompose", 0], ["Deep Cuts I", 1], ["Deep Cuts II", 1], ["Deep Freeze", 1], ["Defensive Stance", 1], ["Defiance Banner", 0], ["Defy I", 1], ["Defy II", 1], ["Delayed Gratification", 1], ["Delayed Reaction", 1], ["Deliberation", 1], ["Demon Form", 0], ["Demon Magus", 0], ["Derange", 1], ["Despair", 0], ["Detonate", 0], ["Detonate Dead", 0], ["Detonate Living", 0], ["Detonate Minion", 0], ["Detonating Arrow", 0], ["Devour", 0], ["Dialla's Desire", 1], ["Direstrike I", 1], ["Direstrike II", 1], ["Discipline", 0], ["Disengage", 0], ["Dismember I", 1], ["Dismember II", 1], ["Doedre's Undoing", 1], ["Dominate", 0], ["Dominus' Grasp", 1], ["Double Barrel I", 1], ["Double Barrel II", 1], ["Double Barrel III", 1], ["Drain Ailments", 1], ["Dread Banner", 0], ["Dreamer's Path", 0], ["Duplicity", 0], ["Durability I", 1], ["Durability II", 1], ["Earthquake", 0], ["Earthrend", 0], ["Earthshatter", 0], ["Echoing Cry", 1], ["Echoing Strikes", 0], ["Eclipse", 0], ["Efficiency I", 1], ["Efficiency II", 1], ["Einhar's Beastrite", 1], ["Electrocute", 1], ["Electrocuting Arrow", 0], ["Electrocution Trap", 0], ["Electromagnetism", 1], ["Elemental Armament I", 1], ["Elemental Armament II", 1], ["Elemental Army", 1], ["Elemental Confluence", 1], ["Elemental Conflux", 0], ["Elemental Discharge", 1], ["Elemental Expression", 0], ["Elemental Focus", 1], ["Elemental Invocation", 0], ["Elemental Penetration", 1], ["Elemental Storm", 0], ["Elemental Sundering", 0], ["Elemental Surge", 0], ["Elemental Weakness", 0], ["Ember Fusillade", 0], ["Embitter", 1], ["Emergency Reload", 0], ["Empower Medallion", 0], ["Encase in Jade", 0], ["Encroaching Ground", 1], ["Enduring Impact I", 1], ["Enduring Impact II", 1], ["Enduring Legacy", 0], ["Energy Capacitor", 1], ["Energy Retention", 1], ["Enervating Nova", 0], ["Enfeeble", 0], ["Engage", 0], ["Engulf in Darkness", 0], ["Enraged Warcry I", 1], ["Enraged Warcry II", 1], ["Entangle", 0], ["Eonyr's Thunder", 1], ["Eroding Sands", 1], ["Escalating Poison", 1], ["Escalating Totems", 1], ["Escape Shot", 0], ["Esh's Prowess", 1], ["Esh's Radiance", 1], ["Essence Drain", 0], ["Essence Harvest", 1], ["Eternal Flame I", 1], ["Eternal Flame II", 1], ["Eternal March", 0], ["Eternal Mark", 1], ["Eternal Rage", 0], ["Eternal Screams", 0], ["Ethereal Knives", 0], ["Eviscerate", 0], ["Excise", 1], ["Excision", 1], ["Execrate", 1], ["Execute I", 1], ["Execute II", 1], ["Execute III", 1], ["Expand", 1], ["Expanse", 1], ["Exploit Weakness", 1], ["Explosive Concoction", 0], ["Explosive Grenade", 0], ["Explosive Retreat", 1], ["Explosive Shot", 0], ["Explosive Spear", 0], ["Explosive Transmutation", 0], ["Exposing Cry", 1], ["Exsanguinate", 0], ["Extraction", 1], ["Eye of Winter", 0], ["Ezomyte Standard", 0], ["Falling Thunder", 0], ["Fan The Flames I", 1], ["Fan The Flames II", 1], ["Fangs of Agnar", 0], ["Fangs of Frost", 0], ["Feast of Flesh", 0], ["Feasting Blade", 0], ["Feeding Frenzy I", 1], ["Feeding Frenzy II", 1], ["Feral Invocation", 0], ["Ferocious Roar", 0], ["Ferocity", 1], ["Fervent Cry", 0], ["Fiery Death", 1], ["Find Weakness", 1], ["Fire Attunement", 1], ["Fire Exposure", 1], ["Fire Inhibitor", 1], ["Fire Mastery", 1], ["Fire Penetration II", 1], ["Fire Spell on Hit", 0], ["Fire Trap", 0], ["Fireball", 0], ["Firebolt", 0], ["Firestorm", 0], ["Fist Of Kalguur", 1], ["Fist of War I", 1], ["Fist of War II", 1], ["Fist of War III", 1], ["Flame Breath", 0], ["Flame Pillar", 1], ["Flame Wall", 0], ["Flameblast", 0], ["Flamewalker", 0], ["Flash Grenade", 0], ["Flesh Chunks", 0], ["Flicker Strike", 0], ["Fluke", 1], ["Focused Curse", 1], ["Font of Anger", 1], ["Font of Blood", 1], ["Font of Mana", 1], ["Forge Hammer", 0], ["Forge of the Molten One", 0], ["Fork", 1], ["Fortifying Cry", 0], ["Fortress I", 1], ["Fortress II", 1], ["Fragmentation Rounds", 0], ["Fragments Of The Past", 0], ["Frantic Rapid Attacks", 1], ["Freeze", 1], ["Freezing Mark", 0], ["Freezing Salvo", 0], ["Freezing Shards", 0], ["Freezing Trap", 0], ["Frenzied Riposte", 1], ["Frenzied Slicing", 1], ["Fresh Clip", 1], ["From the Icy Brink", 1], ["Frost Bomb", 0], ["Frost Darts", 0], ["Frost Nexus", 1], ["Frost Wall", 0], ["Frostbolt", 0], ["Frostfire", 1], ["Frostflame", 0], ["Frostflame Nova", 0], ["Frozen Locus", 0], ["Frozen Spite", 1], ["Fulminating Concoction", 0], ["Fulmination", 0], ["Fungal Terrain", 0], ["Furious Slam", 0], ["Fury of the Mountain", 0], ["Future-Past", 0], ["Galvanic Field", 0], ["Galvanic Rounds", 0], ["Galvanising Blades I", 1], ["Galvanising Blades II", 1], ["Gambleshot", 1], ["Garukhan's Resolve", 1], ["Gas Arrow", 0], ["Gas Grenade", 0], ["Gathering Storm", 0], ["Gelid Palm", 0], ["Gemini Surge", 0], ["Geyser", 0], ["Ghost Dance", 0], ["Glacial Bolt", 0], ["Glacial Cascade", 0], ["Glacial Lance", 0], ["Glacier", 1], ["Gladiator's Prowess", 0], ["Glorious Carnage", 1], ["Gorge", 1], ["Gouge", 1], ["Graven Stakes", 0], ["Greatwolf's Bane", 1], ["Grenade", 0], ["Grim Bargain", 0], ["Grim Feast", 0], ["Grim Pillars", 0], ["Grounding Rod", 1], ["Growing Storm", 1], ["Guatelitzi's Ablation", 1], ["Guillotine", 0], ["Haemocrystals", 1], ["Haemorrhage", 0], ["Hailstorm Rounds", 0], ["Hammer of the Gods", 0], ["Hand of Chayula", 0], ["Harbinger of Madness", 0], ["Hardy Totems I", 1], ["Hardy Totems II", 1], ["Harmonic Remnants I", 1], ["Harmonic Remnants II", 1], ["Hayoxi's Fulmination", 1], ["Healing Runes", 1], ["Heart of Ice", 0], ["Heavy Projectiles I", 1], ["Heavy Projectiles II", 1], ["Heavy Swing", 1], ["Heft", 1], ["Heightened Accuracy I", 1], ["Heightened Accuracy II", 1], ["Heightened Charges", 1], ["Heightened Curse", 1], ["Helbrym's Hide", 1], ["Her Declaration", 1], ["Herald of Ash", 0], ["Herald of Blood", 0], ["Herald of Chayula", 0], ["Herald of Ice", 0], ["Herald of Plague", 0], ["Herald of Thunder", 0], ["Herald of the Royal Queen", 0], ["Herbalism I", 1], ["Herbalism II", 1], ["Hex Bloom", 1], ["Hexblast", 0], ["High Velocity Rounds", 0], ["His Foul Emergence", 0], ["His Scattering Calamity", 0], ["His Vile Intrusion", 0], ["His Winnowing Flame", 0], ["Hit and Run", 1], ["Hollow Focus", 0], ["Hollow Form", 0], ["Hollow Resonance", 0], ["Hollow Shell", 0], ["Holy Descent", 1], ["Holyflame Link", 0], ["Honourbound Blade", 0], ["Hourglass", 1], ["Hulking Minions", 1], ["Hyrri's Draw", 1], ["Ice Bite I", 1], ["Ice Bite II", 1], ["Ice Fragments", 0], ["Ice Nova", 0], ["Ice Shards", 0], ["Ice Shot", 0], ["Ice Strike", 0], ["Ice-Tipped Arrows", 0], ["Icestorm", 0], ["Icicle", 1], ["Idle Hands", 0], ["Ignite I", 1], ["Ignite II", 1], ["Ignite III", 1], ["Imminent Doom", 1], ["Immolate", 1], ["Impact Shockwave", 1], ["Impale", 1], ["Impaling Blade", 0], ["Impaling Blade I", 1], ["Impaling Blade II", 1], ["Impaling Blade III", 1], ["Impending Doom", 1], ["Impurity", 0], ["Incendiary Shot", 0], ["Incinerate", 0], ["Incision", 1], ["Inevitable Agony", 0], ["Inexorable Critical", 1], ["Infernal Cry", 0], ["Infernal Empowerment", 1], ["Infernal Legion I", 1], ["Infernal Legion II", 1], ["Infernal Legion III", 1], ["Infernal Step", 0], ["Inferno", 1], ["Infusion Inhibitor", 1], ["Inner Rage", 1], ["Innervate", 1], ["Innocence's Ambition", 1], ["Intense Agony", 1], ["Intimidate", 0], ["Into The Shadows", 0], ["Into the Breach", 0], ["Iron Ward", 0], ["Ixchel's Torment", 1], ["Izaro's Prototype", 0], ["Jagged Edge", 0], ["Jagged Ground", 1], ["Kalguuran Standard", 0], ["Kalisa's Crescendo", 1], ["Kaom's Madness", 1], ["Karui Standard", 0], ["Keeper of the Flame", 0], ["Kelari's Malediction", 0], ["Kelari, the Tainted Sands", 0], ["Khatal's Rejuvenation", 1], ["Killing Palm", 0], ["Kinetic Overload", 0], ["Knockback", 1], ["Kulemak's Dominion", 1], ["Kurgal's Leash", 1], ["Last Gasp", 1], ["Lasting Ground", 1], ["Lasting Shock", 1], ["Leap Slam", 0], ["Leylines", 0], ["Liberator's Chariot", 0], ["Life Bounty", 1], ["Life Drain", 1], ["Life Leech I", 1], ["Life Leech II", 1], ["Life Leech III", 1], ["Life Remnants", 0], ["Lifetap", 1], ["Lightless Stalker", 0], ["Lightning Arrow", 0], ["Lightning Attunement", 1], ["Lightning Bolt", 0], ["Lightning Conduit", 0], ["Lightning Exposure", 1], ["Lightning Inhibitor", 1], ["Lightning Mastery", 1], ["Lightning Rod", 0], ["Lightning Spear", 0], ["Lightning Warp", 0], ["Lingering Illusion", 0], ["Living Bomb", 0], ["Living Lightning I", 1], ["Living Lightning II", 1], ["Lockdown", 1], ["Long Fuse I", 1], ["Long Fuse II", 1], ["Longshot I", 1], ["Longshot II", 1], ["Loyalty", 1], ["Lunar Assault", 0], ["Lunar Blessing", 0], ["Lunar Bombardment", 1], ["Lundara's Gale", 1], ["Mace Strike", 0], ["Magma Barrier", 0], ["Magnetic Remnants", 1], ["Magnetic Salvo", 0], ["Magnified Area I", 1], ["Magnified Area II", 1], ["Maim", 1], ["Malady", 1], ["Malice", 0], ["Maligaro's Extraction", 0], ["Malignant Growth", 1], ["Mana Battery", 0], ["Mana Bounty", 1], ["Mana Burst", 1], ["Mana Drain", 0], ["Mana Flare", 1], ["Mana Leech", 1], ["Mana Remnants", 0], ["Mana Tempest", 0], ["Manifest Weapon", 0], ["Mantra of Destruction", 0], ["Maraketh Standard", 0], ["Mark for Death I", 1], ["Mark for Death II", 1], ["Mark of Siphoning I", 1], ["Mark of Siphoning II", 1], ["Master's Will", 1], ["Maul", 0], ["Measured Ammo Conservation", 1], ["Meat Shield I", 1], ["Meat Shield II", 1], ["Meditate", 0], ["Medved's Felling", 1], ["Meginord's Pride", 1], ["Midnight Zenith", 0], ["Minion Instability", 1], ["Minion Mastery", 1], ["Minion Pact I", 1], ["Minion Pact II", 1], ["Minion Splash I", 1], ["Minion Splash II", 1], ["Mirage Deadeye", 0], ["Mirror of Refraction", 0], ["Mist Raven", 0], ["Mobility", 1], ["Molten Blast", 0], ["Molten Crash", 0], ["Molten Forge", 0], ["Molten Shower", 0], ["Moment of Vulnerability", 0], ["Momentum", 1], ["Moonbeams", 0], ["Morgana's Tempest", 1], ["Morrigan's Insight", 1], ["Mortar Cannon", 0], ["Mountain's Wake", 0], ["Multishot I", 1], ["Multishot II", 1], ["Multitrap", 1], ["Murderous Intent", 1], ["Muster", 1], ["Mysticism I", 1], ["Mysticism II", 1], ["Navira, the Last Mirage", 0], ["Neural Overload", 1], ["Ngamahu's Fire", 1], ["Nightmare", 0], ["Nimble Reload", 1], ["Nova Projectiles", 1], ["Null Trap", 0], ["Oaksworn Flame", 0], ["Oil Barrage", 0], ["Oil Grenade", 0], ["Oisin's Oath", 1], ["Olroth's Conviction", 1], ["Olroth's Hubris", 1], ["Open Wound", 1], ["Open Wound II", 1], ["Opening Move", 1], ["Orb of Storms", 0], ["Overabundance I", 1], ["Overabundance II", 1], ["Overamplification", 1], ["Overchannel", 1], ["Overextend", 1], ["Overpowering Fury", 1], ["Overreach", 1], ["Overwhelming Presence", 0], ["Pain Offering", 0], ["Paquate's Pact", 1], ["Parry", 0], ["Payload", 1], ["Perfect Draw", 0], ["Perfect Squall", 0], ["Perfect Strike", 0], ["Perfected Endurance", 1], ["Perfection", 1], ["Perforate", 0], ["Permafrost Bolts", 0], ["Perpetual Charge", 1], ["Persistent Ground I", 1], ["Persistent Ground II", 1], ["Persistent Ground III", 1], ["Pervasive Profanity", 1], ["Pestilent Volley", 0], ["Phantasmal Arrow", 0], ["Phasing", 1], ["Physical Mastery", 1], ["Pierce I", 1], ["Pierce II", 1], ["Pierce III", 1], ["Pin", 1], ["Pin II", 1], ["Pin III", 1], ["Pinnacle of Power", 0], ["Pinned", 1], ["Pinpoint Critical", 1], ["Plague Bearer", 0], ["Planned Fuse", 1], ["Plasma Blast", 0], ["Poison I", 1], ["Poison II", 1], ["Poison III", 1], ["Poison Spores", 1], ["Poison Trap", 0], ["Poisonburst Arrow", 0], ["Polar Sparks", 1], ["Potent Exposure", 1], ["Pounce", 0], ["Power Leylines", 0], ["Power Siphon", 0], ["Powered by Verisium", 0], ["Practical Magic", 1], ["Practical Magic II", 1], ["Practiced Combo", 1], ["Precision I", 1], ["Precision II", 1], ["Primal Bounty", 0], ["Primal Strikes", 0], ["Profane Ritual", 0], ["Profanity", 1], ["Projected Mirage", 0], ["Projectile Acceleration", 1], ["Prolonged Duration I", 1], ["Prolonged Duration II", 1], ["Prolonged Electrocution", 1], ["Prototype Seventeen", 1], ["Punch Through", 1], ["Puppet Master I", 1], ["Puppet Master II", 1], ["Pure Brutality", 1], ["Purity of Fire", 0], ["Purity of Ice", 0], ["Purity of Lightning", 0], ["Pursuit I", 1], ["Pursuit II", 1], ["Pursuit III", 1], ["Pyromantic Pact", 0], ["Quarterstaff Strike", 0], ["Quench", 1], ["Quill Burst", 1], ["Radiance", 0], ["Rage I", 1], ["Rage II", 1], ["Rage III", 1], ["Rageforged I", 1], ["Rageforged II", 1], ["Raging Cry", 1], ["Raging Spirits", 0], ["Rain of Arrows", 0], ["Rain of Blades", 0], ["Rain of Steel", 0], ["Raise Husk", 0], ["Raise Shield", 0], ["Raise Zombie", 0], ["Rake", 0], ["Rakiata's Flow", 1], ["Rampage", 0], ["Rapid Assault", 0], ["Rapid Attacks I", 1], ["Rapid Attacks II", 1], ["Rapid Casting I", 1], ["Rapid Casting II", 1], ["Rapid Clip", 1], ["Rapid Reposition", 0], ["Rapid Shot", 0], ["Ratha's Assault", 1], ["Ravenous Swarm", 0], ["Reap", 0], ["Reaper's Invocation", 0], ["Rearm I", 1], ["Rearm II", 1], ["Redirection", 0], ["Reflection", 0], ["Refraction I", 1], ["Refraction II", 1], ["Refutation", 0], ["Reinforced Totems I", 1], ["Reinforced Totems II", 1], ["Release Toxins", 0], ["Relentless Rage", 1], ["Relentless Stun", 1], ["Remnant Potency", 1], ["Remnant Potency III", 1], ["Remnant Resonance", 1], ["Remnants of Kalguur", 0], ["Rend", 0], ["Rending Apex", 1], ["Rending Dash", 0], ["Reprieve", 1], ["Repulsion", 0], ["Requiem", 0], ["Resilient Shades I", 1], ["Resilient Shades II", 1], ["Resonating Shield", 0], ["Retaliate I", 1], ["Retaliate II", 1], ["Retreat I", 1], ["Retreat II", 1], ["Retreat III", 1], ["Reverberate", 1], ["Rhoa Mount", 0], ["Ricochet I", 1], ["Ricochet II", 1], ["Righteous Descent", 0], ["Rigwald's Ferocity", 1], ["Rip", 1], ["Rising Tempest", 1], ["Rite of Restoration", 0], ["Ritual Sacrifice", 0], ["Ritualistic Curse", 1], ["Rolling Magma", 0], ["Rolling Slam", 0], ["Romira's Requital", 1], ["Runeforged Blades", 1], ["Runic Extraction", 1], ["Runic Infusion", 1], ["Runic Reprieve", 0], ["Runic Tempering", 0], ["Rusted Spikes", 1], ["Ruthless", 1], ["Ruzhan, the Blazing Sword", 0], ["Sacrifice", 0], ["Sacrificial Lamb I", 1], ["Sacrificial Lamb II", 1], ["Sacrificial Offering", 1], ["Salvo", 1], ["Sand Blink", 0], ["Sand Scour", 0], ["Sand and Death", 1], ["Sand of the Dunes", 0], ["Sandblast", 0], ["Sandstorm", 1], ["Sanguine Revelry", 0], ["Savage Fury", 0], ["Scapegoat", 0], ["Scavenged Plating", 0], ["Scouring Flame", 1], ["Scrap Collector", 0], ["Searing Flame I", 1], ["Searing Flame II", 1], ["Searing Flame III", 1], ["Second Wind I", 1], ["Second Wind II", 1], ["Second Wind III", 1], ["Seething Metal", 0], ["Seismic Cry", 0], ["Seismic Upheaval", 1], ["Self Sacrifice", 0], ["Selfless Remnants", 1], ["Seraph's Heart", 1], ["Serpent Bearer", 0], ["Sevira's Devotion", 1], ["Sevira's Malice", 1], ["Shadow Assault", 0], ["Shadow Extraction", 0], ["Shadow Illusion", 0], ["Shadowstep", 0], ["Shard Scavenger", 0], ["Shard of Winter", 0], ["Sharpened Blades", 1], ["Shattering Concoction", 0], ["Shattering Palm", 0], ["Shattering Parry", 1], ["Shattering Spite", 0], ["Shield Charge", 0], ["Shield Throw", 0], ["Shield Wall", 0], ["Shifting Rapid Casting", 1], ["Shock", 1], ["Shock Conduction I", 1], ["Shock Conduction II", 1], ["Shock Siphon", 1], ["Shock and Awe", 0], ["Shockburst Shards", 0], ["Shockchain Arrow", 0], ["Shocking Leap", 1], ["Shockwave Totem", 0], ["Short Fuse I", 1], ["Short Fuse II", 1], ["Shrapnel Trap", 0], ["Shred", 0], ["Shroud", 0], ["Siege Ballista", 0], ["Siege Cascade", 0], ["Siege of Sands", 0], ["Siege of Time", 0], ["Sigil of Power", 0], ["Silas' Hunger", 1], ["Sin's Lament", 1], ["Sione's Temper", 1], ["Siphon Elements", 0], ["Siphoning Strike", 0], ["Siren's Scales", 0], ["Sitting Duck", 1], ["Skeletal Arsonist", 0], ["Skeletal Brute", 0], ["Skeletal Cleric", 0], ["Skeletal Frost Mage", 0], ["Skeletal Reaver", 0], ["Skeletal Sniper", 0], ["Skeletal Storm Mage", 0], ["Skeletal Warrior", 0], ["Skewer", 0], ["Skitterbots", 1], ["Skittering Stone", 0], ["Skittering Stone I", 1], ["Skittering Stone II", 1], ["Skyfall", 0], ["Slicing Winds", 0], ["Slow Potency", 1], ["Smash to Smithereens", 0], ["Snap", 0], ["Snipe", 0], ["Sniper's Mark", 0], ["Soaring Midnight", 0], ["Solar Orb", 0], ["Solerai's Spite", 1], ["Sorcery Ward", 0], ["Soul Crystal: {0}", 0], ["Soul Drain", 1], ["Soul Extraction", 0], ["Soul Offering", 0], ["Soulrend", 0], ["Spar", 1], ["Spark", 0], ["Spear Stab", 0], ["Spear Throw", 0], ["Spear of Solaris", 0], ["Spearfield", 0], ["Spectral Staggershot", 1], ["Spectral Twinshot", 1], ["Spectral Volley", 1], ["Spectre: {0}", 0], ["Spell Cascade", 1], ["Spell Echo", 1], ["Spell Totem", 0], ["Spellslinger", 0], ["Spiral Volley", 0], ["Spiralling Conspiracy", 0], ["Spirit Vessel", 0], ["Spirit of Ngamahu", 0], ["Spirits of Solerai", 0], ["Splinter Totem I", 1], ["Splinter Totem II", 1], ["Splintering Ice", 1], ["Staggering Palm", 0], ["Stampede", 0], ["Starborn Onslaught", 0], ["Static Shocks", 1], ["Steadfast I", 1], ["Steadfast II", 1], ["Stoicism I", 1], ["Stoicism II", 1], ["Stomping Ground", 1], ["Stone Ward", 0], ["Storm Caster", 0], ["Storm Lance", 0], ["Storm Wave", 0], ["Stormblast Bolts", 0], ["Stormcaller Arrow", 0], ["Stormchain", 1], ["Stormfire", 1], ["Stormhunt", 0], ["Streamlined Rounds", 1], ["Strong Hearted", 1], ["Stun I", 1], ["Stun II", 1], ["Stunforged", 1], ["Styrn's Ferocity", 1], ["Styrn's Mountain", 1], ["Subjugation", 1], ["Sulphite Grenade", 0], ["Summon Infernal Hound", 0], ["Summon Squire", 0], ["Sunder", 0], ["Supercharged Slam", 0], ["Supercritical", 1], ["Supporting Fire", 0], ["Surprise Attack", 1], ["Suspend in Time", 0], ["Swift Affliction I", 1], ["Swift Affliction II", 1], ["Sword Slash", 0], ["Syzygy", 1], ["Tacati's Ire", 1], ["Tame Beast", 0], ["Tangmazu's Thurible", 1], ["Tasalio's Charge", 0], ["Tasalio's Rhythm", 1], ["Tawhoa's Tending", 1], ["Tear", 1], ["Tear Through Reality", 0], ["Tecrod's Revenge", 1], ["Tectonic Ground", 1], ["Tectonic Slams", 1], ["Temper Weapon", 0], ["Tempest Bell", 0], ["Tempest Flurry", 0], ["Tempest of the Snowy Peaks", 0], ["Temporal Chains", 0], ["Temporal Rift", 0], ["The Stars Answer", 0], ["Thornskin I", 1], ["Thornskin II", 1], ["Thrashing Vines", 0], ["Thrill of the Kill I", 1], ["Thrill of the Kill II", 1], ["Thundergod's Wrath", 0], ["Thunderous Impact", 0], ["Thunderous Leap", 0], ["Thunderstorm", 0], ["Time Freeze", 0], ["Time Snap", 0], ["Time of Need", 0], ["Tireless", 1], ["Tornado", 0], ["Tornado Shot", 0], ["Toxic Domain", 0], ["Toxic Growth", 0], ["Toxic Pustules", 0], ["Trail of Caltrops", 0], ["Transience", 0], ["Trickster's Shard", 1], ["Trinity", 0], ["Triskelion Cascade", 0], ["Tul's Avalanche", 1], ["Tul's Stillness", 1], ["Twister", 0], ["Uhtred's Augury", 1], ["Uhtred's Constellation", 1], ["Uhtred's Exodus", 1], ["Uhtred's Omen", 1], ["Uhtred's Rite", 1], ["Unbound Avatar", 0], ["Undermine", 1], ["Unearth", 0], ["Unerring Power", 1], ["Unleash", 0], ["Unleash", 1], ["Unstable Ground", 1], ["Untouchable", 1], ["Upheaval", 1], ["Upwelling I", 1], ["Upwelling II", 1], ["Urgent Totems I", 1], ["Urgent Totems II", 1], ["Urgent Totems III", 1], ["Uruk's Smelting", 1], ["Uul-Netol's Embrace", 1], ["Vaal Standard", 0], ["Valako's Charge", 0], ["Vampirism", 1], ["Vanguard I", 1], ["Vanguard II", 1], ["Varashta's Blessing", 1], ["Vaulting Impact", 0], ["Verglas", 1], ["Verisium Manifestations", 0], ["Vilenta's Propulsion", 1], ["Vine Arrow", 0], ["Viper Strike", 0], ["Viper's Bite", 0], ["Viridi's Lead", 1], ["Virtuous Barrier", 0], ["Vitality I", 1], ["Vitality II", 1], ["Vivid Stampede", 0], ["Void Illusion", 0], ["Volatile Dead", 0], ["Volatile Shades", 1], ["Volatility", 1], ["Volcanic Eruption", 1], ["Volcanic Fissure", 0], ["Volcano", 0], ["Volt", 1], ["Voltaic Barrier", 0], ["Voltaic Grenade", 0], ["Voltaic Mark", 0], ["Vorana's Siege", 1], ["Vruun's Aftermath", 1], ["Vruun's Inevitability", 1], ["Vulnerability", 0], ["Walking Calamity", 0], ["War Banner", 0], ["Wardbound Minions", 0], ["Warm Blooded", 1], ["Warmth", 0], ["Wasting Hex", 1], ["Wave of Frost", 0], ["Weaver's Trap", 0], ["Werewolf Pack", 0], ["Whirling Assault", 0], ["Whirling Blades", 0], ["Whirling Slash", 0], ["Whirlwind Lance", 0], ["Whispers of the Damned", 0], ["Wild Protector", 0], ["Wildfire", 1], ["Wildshards I", 1], ["Wildshards II", 1], ["Wildwood's Gifts", 0], ["Wind Blades", 1], ["Wind Blast", 0], ["Wind Dancer", 0], ["Wind Serpent's Fury", 0], ["Wind Wave", 1], ["Window of Opportunity I", 1], ["Window of Opportunity II", 1], ["Wing Blast", 0], ["Wither", 0], ["Withering Presence", 0], ["Withering Touch", 1], ["Wolf Pack", 0], ["Worldcutter", 0], ["Xibaqua's Rending", 1], ["Xoph's Pyre", 1], ["Zarokh's Refrain", 1], ["Zarokh's Revolt", 1], ["Zenith I", 1], ["Zenith II", 1], ["Zerphi's Infamy", 1]].map(([name,support])=>[key(name),{name,support}]))
 db.set("thrillofthekill",{name:"Thrill of the Kill",support:1})
 return list=>{
  const result=[],seen=new Set()
  for(const v of list){
   if(typeof v!=='string')continue
   const id=key(v),row=db.get(id)
   if(!row||seen.has(id))continue
   seen.add(id);result.push(row)
  }
  return result
 }
})()
 let syncPage=0,localPic=null,chosenSource=-1,lastHeroPath=""
 const synced=document.createElement('details')
 synced.className='box45';synced.id='sync120'
 synced.innerHTML='<summary>HELLBOUND Sync · Mobalytics</summary><div></div>'
 $('import70').before(synced)
 const panel=synced.lastElementChild
 panel.textContent='Установи расширение HELLBOUND Sync и обнови вкладку.'
 const ru120=['Скорость передвижения','Редкость предметов','Здоровье','Энергощит','Рунический оберег','Мана','Дух','Броня','Уклонение','Рейтинг отражения','Шанс уклонения','Шанс отражения','Снижение физ. урона','Эффективное здоровье','Максимальный удар','Регенерация здоровья','Регенерация маны','Регенерация энергощита','Сила','Ловкость','Интеллект','Огонь','Холод','Молния','Хаос','Блок']
 const en120=['Movement Speed','Item Rarity','Life','Energy Shield','Runic Ward','Mana','Spirit','Armour','Evasion Rating','Deflection Rating','Evade Chance','Deflect Chance','Physical Damage Reduction','Effective Health Pool','Max Hit','Life Regeneration','Mana Regeneration','Energy Shield Regeneration','Strength','Dexterity','Intelligence','Fire Resistance','Cold Resistance','Lightning Resistance','Chaos Resistance','Block Chance']
 window.addEventListener('message',e=>{
  if(e.origin!==location.origin||e.source!==window||e.data?.kind!=='hb120')return
  const h=e.data.hero
  if(!h){
   chosenSource=-1;localPic=null;panel.querySelector('#tree121')?.cleanup?.()
   synced.firstChild.textContent='HELLBOUND Sync · нет привязки'
   panel.textContent='Открой персонажа на Mobalytics, нажми значок расширения и выбери «Привязать и синхронизировать».'
   return
  }
  if(typeof h.name!=='string'||!Number.isInteger(h.level)||typeof h.path!=='string'||!/^\/poe-2\/profile\/[^/?#]+\/characters\/[^/?#]+$/.test(h.path)||![h.gear,h.stats,h.gems].every(Array.isArray))return
  synced.firstChild.textContent='Sync　·　'+h.name.slice(0,80)+'　/　ур. '+h.level
  panel.querySelector('#tree121')?.cleanup?.();panel.replaceChildren()
  const link=el('a','Открыть персонажа ↗');link.href='https://mobalytics.gg'+h.path;link.target='_blank';link.rel='noopener noreferrer'
  panel.append(el('p','Снимок Mobalytics · '+(h.snapshot||'дата неизвестна')+'　/　Считано '+new Date(h.time).toLocaleString('ru')),link)
  panel.append(el('p','На странице персонажа нажми Refresh. Держи обе вкладки открытыми. Здесь показаны только распознанные данные текущего режима.'))
  const bar=el('div',''),area=el('div',''),source=document.createElement('select')
  bar.className='line45';bar.style.margin='16px 0';panel.append(bar,area)
  source.add(new Option('Mobalytics','-1'))
  data.list.forEach((v,i)=>source.add(new Option('PoB · '+v.name+' · ур. '+v.level,String(i))))
  source.setAttribute('aria-label','Источник билда')
  if(lastHeroPath!==h.path){chosenSource=-1;localPic=null;lastHeroPath=h.path}
  if(data.list[chosenSource])source.value=String(chosenSource)
  bar.append(source)
  function draw(i){
   syncPage=i
   const old=area.querySelector('#tree121');old?.cleanup?.()
   area.replaceChildren()
   const pob=data.list[+source.value]
   Array.from(bar.querySelectorAll('button')).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   source.hidden=i===3
   if(i===3){
    for(const row of h.stats.slice(0,40)){
     if(!Array.isArray(row)||typeof row[1]!=='string')continue
     const j=en120.indexOf(row[0]);if(j>=0)line(area,ru120[j],row[1].slice(0,40))
    }
    if(!h.stats.length)area.append(el('p','Открой Stats на странице персонажа.'))
    return
   }
   if(pob)area.append(el('p','Отдельный снимок PoB · '+pob.name+' · ур. '+pob.level+' · Без автообновления'))
   if(i===0){
    const ids=Array.isArray(h.ids)?h.ids.filter(Number.isInteger).slice(0,300):[]
    if(pob||ids.length){
     if(!pob)area.append(el('p','Узлы со страницы · карта 1.0 · выбор может быть неполным'))
     const box=el('div','');box.id='tree121';area.append(box)
     mapView(pob||{specs:[{version:'1_0',ids,changes:{}}],activeSpec:1},box)
    }
    if(pob)return
    if(!ids.length){
     area.append(el('p','Ур. '+h.level+' · Mobalytics не передал узлы. Снимок карты доступен отдельно от дерева PoB.'))
     if(c?.specs?.length){
      area.append(button('Открыть дерево PoB · '+c.name+' · ур. '+c.level,()=>{source.value=String(data.pos);source.onchange()}))
     }
    }
    if(!h.picture)area.append(el('p','Для изображения открой Passive Tree на Mobalytics и нажми «Снять видимую карту дерева» в расширении. Или выдели карту через Win + Shift + S и вставь сюда.'))
    const paste=el('button','Нажми здесь и вставь картинку · Ctrl+V'),viewer=el('div','')
    viewer.style.cssText='overflow:auto;max-height:60vh;margin-top:12px;background:#101115'
    area.append(paste,viewer)
    function picture(src,title){
     const img=new Image();img.src=src;img.alt=title;img.style.cssText='width:100%;max-width:none;cursor:zoom-in'
     img.onclick=()=>{img.style.width=img.style.width==='100%'?'200%':'100%'}
     viewer.replaceChildren(el('small',title+' · нажми для масштаба'),img)
    }
    paste.onpaste=e=>{
     const f=e.clipboardData.files[0]
     if(!f||!f.type.startsWith('image/')||f.size>12000000)return
     e.preventDefault();const r=new FileReader();r.onload=()=>{localPic={key:h.path+h.snapshot+h.level,url:r.result};picture(r.result,'Вставлено вручную · до обновления страницы')};r.readAsDataURL(f)
    }
    if(h.picture)viewer.style.order='-1'
    if(localPic?.key===h.path+h.snapshot+h.level)picture(localPic.url,'Локальная картинка до обновления страницы')
    else if(typeof h.picture==='string'&&h.picture.startsWith('data:image/webp;base64,'))picture(h.picture,'Снимок · '+new Date(h.picTime).toLocaleString('ru'))
    return
   }
   if(pob){
    if(i===1)for(const g of pob.groups)line(area,g.gems[0].name+' · '+g.gems[0].level,g.gems.slice(1).map(v=>v.name+' '+v.level).join(' · ')||'—')
    else for(const item of pob.sets[pob.set].gear){
     const d=document.createElement('details');d.append(el('summary',label(item.slot)+' · '+item.title));const t=el('p',item.raw);t.style.whiteSpace='pre-wrap';d.append(t);area.append(d)
    }
    return
   }
   const key=i===1?'gems':'gear'
   const urls=(Array.isArray(h.images?.[key])?h.images[key]:[]).filter(src=>typeof src==='string'&&/^https:\/\/([\w-]+\.)*(mobalytics\.gg|mobalytics\.lol|pathofexile\.com)\//i.test(src)).slice(0,65)
   const grid=()=>{const g=el('div','');g.className='cards122';area.append(g);return g}
   function card(g,title,src){
    const cell=el('div','');cell.className='gem122'
    if(src&&urls.includes(src)){
     const img=new Image();img.referrerPolicy='no-referrer';img.width=46;img.height=46;img.style.objectFit='contain';img.onerror=()=>img.remove();img.src=src;cell.append(img)
    }
    cell.append(el('span',title));g.append(cell)
   }
   if(i===1){
    const rows=gem122(h.gems)
    const search=document.createElement('input');search.placeholder='Поиск камня';search.type='search'
    area.append(search,el('p','Уникальные названия. Связи между камнями доступны в сохранённом PoB.'))
    for(const flag of [0,1]){
     const items=rows.filter(v=>v.support===flag)
     area.append(el('h3',(flag?'Поддержки':'Умения')+' · '+items.length))
     const g=grid()
     for(const item of items)card(g,item.name,h.gemIcons?.[item.name])
    }
    search.oninput=()=>area.querySelectorAll('.gem122').forEach(e=>e.hidden=!e.textContent.toLowerCase().includes(search.value.trim().toLowerCase()))
    if(!rows.length)area.append(el('p','Раскрой Skill Gems на Mobalytics и повтори синхронизацию.'))
   }else{
    area.append(el('h3','Экипировка · '+urls.length+' иконок'))
    const g=grid()
    for(const [j,src] of urls.entries()){
     const desc=h.itemInfo?.[src]
     const name=typeof desc==='string'?desc.slice(0,90):'Иконка '+(j+1)
     card(g,name,src)
    }
    const extra=h.gear.filter(v=>typeof v==='string'&&!Object.values(h.itemInfo||{}).includes(v))
    if(extra.length)area.append(el('p',extra.slice(0,40).join(' · ')))
    if(!urls.length&&!extra.length)area.append(el('p','Открой Equipment на странице героя.'))
    else area.append(el('small','Иконки без подписей пронумерованы. Для свойств вещей выбери PoB.'))
   }
  }
  ;['Дерево','Умения и поддержки','Экипировка','Статистика'].forEach((v,i)=>bar.append(button(v,()=>draw(i))))
  source.onchange=()=>{chosenSource=+source.value;draw(syncPage)}
  draw(syncPage)
 })
 window.dispatchEvent(new Event('hb120-ready'))
 const guideKey='hb110.guide'
 let translated=false
 let guide=read10(guideKey,{}),treeLoad
 function showGuide(){
  const q=$('find110').value.toLowerCase()
  const tr=$('translate34');if(tr){tr.hidden=!guide.body;tr.textContent=translated?'Оригинал':guide.ru?'Русский':'Перевести на русский'}
  $('notes110').textContent=((translated&&guide.ru)||guide.body||'').split('\n').filter(s=>s.toLowerCase().includes(q)).join('\n')
  $('find110').hidden=!guide.body
  $('link110').hidden=!/^https:\/\/(www\.)?mobalytics\.gg\/poe-2\//i.test(guide.url||'')
  if(!$('link110').hidden)$('link110').href=guide.url
 }
 $('find110').oninput=showGuide;showGuide()
 $('html110').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  if(f.size>16000000){$('status110').textContent='Файл больше 16 МБ. Вставь текст.';return}
  let body=await f.text()
  if(/\.html?$/i.test(f.name)){
   const t=document.createElement('template');t.innerHTML=body
   const root=t.content
   const url=root.querySelector('link[rel=canonical]')?.getAttribute('href')
   if(url)$('url110').value=url
   root.querySelectorAll('script,style,svg,noscript,nav,footer,iframe,template').forEach(n=>n.remove())
   const main=root.querySelector('main,article')||root
   main.querySelectorAll('br,p,div,li,section,h1,h2,h3,h4,button,tr').forEach(n=>{n.before('\n');n.after('\n')})
   body=main.textContent
  }
  $('paste110').value=body.split('\n').map(s=>s.trim()).filter(Boolean).join('\n')
  $('status110').textContent='Проверь текст и нажми «Сохранить гайд».'
 }
 $('keep110').onclick=()=>{
  const body=$('paste110').value.trim(),url=$('url110').value.trim(),status=$('status110')
  if(body.length<30||/^(Just a moment|Checking your browser)/i.test(body)||/^https?:\/\/\S+$/.test(body))return status.textContent='Скопируй содержимое открытого гайда.'
  if(body.length>350000)return status.textContent='Скопируй только нужные разделы до 350 000 символов.'
  if(url&&!/^https:\/\/(www\.)?mobalytics\.gg\/poe-2\//i.test(url))return status.textContent='Проверь ссылку Mobalytics.'
  translated=false;guide={body,url,title:$('variant34').value.trim()||body.split('\n')[0].slice(0,65)||'Гайд',pins:[]};book.push(guide);saveBook();$('paste110').value=$('find110').value='';showGuide()

  const code=body.match(/(?:^|\s)(eN[\w_-]{150,}={0,2})(?:\s|$)/)?.[1]
  if(code){$('code70').value=code;$('import70').open=true;status.textContent='Найден возможный код PoB. Нажми «Импортировать» для проверки.'}
 }
 const tipBox=el('aside','')
 tipBox.id='gearTip34';tipBox.hidden=true;document.body.append(tipBox)
 function tip34(btn,raw){
  tipBox.textContent=raw;tipBox.hidden=false
  const r=btn.getBoundingClientRect(),w=tipBox.offsetWidth
  tipBox.style.left=Math.max(8,r.right+w+16<innerWidth?r.right+8:r.left-w-8)+'px'
  tipBox.style.top=Math.max(8,Math.min(innerHeight-tipBox.offsetHeight-8,r.top))+'px'
 }
 window.addEventListener('scroll',()=>tipBox.hidden=true,true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')tipBox.hidden=true})
 const panel34=el('section','');panel34.className='box45 path34'
 panel34.innerHTML=`<small>HELLBOUND　/　SYNC 1.0</small><div class=line45><h3 class=grow>Импорт и обновление</h3><button id=ninja34>Из poe.ninja</button><button id=guide34>Гайд Mobalytics</button><button id=manual34>Код PoB</button></div>
 <small>Открой героя на poe.ninja или вариант гайда на Mobalytics. В расширении нажми «Передать в HELLBOUND», затем выбери источник здесь. Каждый новый импорт сохраняется отдельно.</small>
 <p role=status id=result34></p><div id=source34></div>`
 $('import70').before(panel34)
 $('manual34').onclick=()=>{$('import70').open=true;$('code70').focus()}
 const status34=t=>$('result34').textContent=t
 let awaiting='',timer34
 for(const type of ['ninja','guide'])$(type+'34').onclick=()=>{
  awaiting=type;clearTimeout(timer34);status34('Проверяю Sync…')
  timer34=setTimeout(()=>{awaiting='';status34('Нет ответа. Установи Sync 1.0 и обнови обе вкладки. Также можно вставить код PoB или текст гайда вручную.')},1800)
  window.dispatchEvent(new Event('hb34-'+type))
 }
 window.addEventListener('message',async e=>{
  if(e.source!==window||e.origin!==location.origin||e.data?.kind!=='hb34'||!awaiting||e.data.type!==awaiting)return
  const type=awaiting,p=e.data.pack;awaiting='';clearTimeout(timer34)
  if(!p||typeof p.url!=='string'||!Number.isFinite(p.time))return status34('Сначала передай данные из расширения со страницы источника.')
  if(type==='guide'&&/^https:\/\/mobalytics\.gg\/poe-2\/builds\//.test(p.url)&&typeof p.body==='string'&&p.body.length<=350000){
   $('guide110').open=true;$('paste110').value=p.body;$('url110').value=p.url
   $('variant34').value=String(p.name||'').slice(0,80);status34('Текст получен. Проверь вариант и нажми «Сохранить гайд».')
   $('guide110').scrollIntoView({block:'start'});return
  }
  if(type!=='ninja'||!/^https:\/\/poe\.ninja\/poe2\/profile\/[^/]+\/[^/]+\/character\//.test(p.url)||typeof p.code!=='string'||p.code.length>3000000)return status34('Проверь источник данных.')
  const known=data.list.findIndex(x=>x.source===p.url&&x.captured===p.time)
  if(known>=0){data.pos=known;save();tab=0;render();return status34('Снимок уже импортирован. Для нового обнови профиль и повтори передачу.')}
  status34('Читаю PoB…')
  await load(p.code,{source:p.url,captured:p.time,name:String(p.name||'poe.ninja').slice(0,60)})
 })
 const book=read10('hb34.library',[])
 if(guide.body&&!book.length)book.push({...guide,title:'Мой гайд',pins:[]})
 const shelf=el('div','')
 shelf.innerHTML=`<div class=line45><select id=library34 aria-label="Сохранённые гайды"></select><input id=variant34 maxlength=80 placeholder="Название или этап"><button id=pin34>Закрепить выделение</button></div><div id=pins34></div><small>Для закрепления выдели текст в сохранённом гайде. Копии хранятся в этом браузере. Для перевода используй перевод страницы в браузере.</small>`
 $('guide110').querySelector('summary').after(shelf)
 const translate=button('Перевести на русский',async()=>{
  const item=guide
  if(!item.body)return
  if(item.ru){translated=!translated;showGuide();return}
  if(!window.Translator)return $('status110').textContent='Локальный перевод недоступен. Можно использовать перевод страницы в браузере.'
  translate.disabled=true
  let engine
  try{
   $('status110').textContent='Подготовка перевода EN → RU. Браузер может загрузить языковую модель.'
   engine=await window.Translator.create({sourceLanguage:'en',targetLanguage:'ru'})
   const chunks=item.body.match(/[\s\S]{1,1600}(?:\n|$)|[\s\S]{1,1600}/g),out=[]
   for(const chunk of chunks){
    if(item!==guide)return
    out.push(await engine.translate(chunk))
    $('status110').textContent='Перевод · '+out.length+' / '+chunks.length
   }
   if(item!==guide)return
   item.ru=out.join('\n');translated=true;saveBook()
  }catch{$('status110').textContent='Перевод недоступен для этого браузера или языка. Оригинал сохранён.'}
  finally{engine?.destroy();translate.disabled=false}
 })
 const difference=el('details','')
 shelf.firstElementChild.append(translate);shelf.append(difference)
 function guideChanges(){
  difference.hidden=true
  if(!guide.url)return
  const prev=book.slice(0,book.indexOf(guide)).reverse().find(v=>v.url===guide.url)
  if(!prev)return
  const lines=v=>new Set(v.body.split('\n').map(t=>t.trim()).filter(Boolean))
  const a=lines(prev),b=lines(guide),changes=[...[...b].filter(t=>!a.has(t)).map(t=>'+ '+t),...[...a].filter(t=>!b.has(t)).map(t=>'− '+t)]
  difference.hidden=false;difference.replaceChildren(el('summary','Изменения строк по тому же адресу · '+changes.length),el('small','Сравнение видимого текста с предыдущей копией. Развёрнутые разделы тоже влияют на результат.'))
  for(const t of changes.slice(0,60))difference.append(el('p',t))
 }
 translate.id='translate34'
 function library(){
  guideChanges()
  const menu=$('library34');menu.replaceChildren()
  book.forEach((v,i)=>menu.add(new Option((i+1)+' · '+v.title,i)))
  menu.hidden=!book.length
  menu.value=book.indexOf(guide)
  $('pins34').replaceChildren()
  for(const [i,t] of (guide.pins||[]).entries()){
   const b=button('×',()=>{guide.pins.splice(i,1);saveBook()});b.setAttribute('aria-label','Убрать закрепление')
   const row=el('p',t);row.prepend(b);$('pins34').append(row)
  }
 }
 function saveBook(){
  library();showGuide()
  try{localStorage.setItem('hb34.library',JSON.stringify(book));localStorage.setItem(guideKey,JSON.stringify(guide));$('status110').textContent='Сохранено на устройстве.'}
  catch{$('status110').textContent='Не хватает места в браузере. Изменения могут не сохраниться.'}
 }
 guide=book.find(v=>v.body===guide.body)||book[0]||{}
 library();showGuide()
 $('library34').onchange=e=>{translated=false;guide=book[+e.target.value];$('find110').value='';$('url110').value=guide.url;$('variant34').value=guide.title;saveBook()}
 $('pin34').onmousedown=e=>e.preventDefault()
 $('pin34').onclick=()=>{
  const s=getSelection(),t=s.toString().trim()
  if(!t||!$('notes110').contains(s.anchorNode)||!$('notes110').contains(s.focusNode))return $('status110').textContent='Выдели часть текста сохранённого гайда.'
  guide.pins.push(t.slice(0,2000));saveBook()
 }
 $('clear110').onclick=()=>{
  if(!book.length||!confirm('Удалить выбранную копию гайда?'))return
  translated=false;book.splice(book.indexOf(guide),1);guide=book[0]||{}
  for(const k of ['paste110','url110','find110','html110','variant34'])$(k).value=''
  saveBook()
 }
 const comparePanel=el('div','');comparePanel.className='box45 path34'
 comparePanel.innerHTML=`<div class=line45><h3 class=grow>Помощник по билду</h3><select id=target34 aria-label="С чем сравниваем"></select><button id=smart34>Подобрать лут</button></div>
 <small>Слева текущий снимок, справа цель. Для сравнения импортируй ещё один код PoB героя или автора. Данные DPS зависят от настроек PoB.</small><div id=delta34></div>`
 $('tabs70').before(comparePanel)
 const target=()=>data.list.find(x=>x.uid34===$('target34').value&&x!==c)
 const items34=x=>x?.sets[x.set]?.gear||[]
 function assistant(){
  const menu=$('target34');menu.replaceChildren(new Option('Только мой герой',''))
  data.list.forEach((v,i)=>{if(v!==c)menu.add(new Option((i+1)+' · '+v.name+' · '+v.level,i===data.pos?'':v.uid34))})
  menu.value=c.target34||'';if(menu.selectedIndex<0)menu.selectedIndex=0
  $('source34').replaceChildren()
  if(c.saved34)$('source34').append(el('small',(c.source?'poe.ninja · передано ':'PoB · импортировано ')+new Date(c.captured||c.saved34).toLocaleString('ru')))
  if(/^https:\/\/poe\.ninja\/poe2\/profile\//.test(c.source||'')){
   const a=el('a',' Открыть профиль ↗');a.href=c.source;a.target='_blank';a.rel='noopener noreferrer';$('source34').append(a)
  }
  compare34()
 }
 function compare34(){
  const dest=$('delta34'),other=target();dest.replaceChildren()
  if(!other)return
  function block(title,rows){
   const d=el('details','');d.append(el('summary',title+' · '+rows.length))
   for(const r of rows)d.append(el('p',r))
   if(rows.length&&dest.children.length<2)d.open=true
   dest.append(d)
  }
  const lines=[]
  for(const group of other.groups){
   const [main,...supports]=group.gems
   const own=c.groups.filter(g=>g.gems[0].name===main.name).sort((a,b)=>supports.filter(x=>b.gems.some(y=>x.name===y.name)).length-supports.filter(x=>a.gems.some(y=>x.name===y.name)).length)[0]
   const missing=supports.filter(g=>!own?.gems.slice(1).some(x=>x.name===g.name))
   if(!own||missing.length)lines.push(main.name+(!own?' · нет умения':'')+(missing.length?' → '+missing.map(g=>g.name).join(' · '):''))
  }
  block('Недостающие связки',lines)
  const stats=[['level','Уровень'],...attrStats,...keys.map((k,i)=>[k+'Resist',resist[i]])]
  block('Разница до цели',stats.flatMap(([k,name])=>{
   const a=k==='level'?c.level:c.stats[k],b=k==='level'?other.level:other.stats[k]
   return Number.isFinite(a)&&Number.isFinite(b)&&a!==b?[name+'　'+num(a)+' → '+num(b)+'　('+signed(b-a)+')']:[]
  }))
  block('Отличия экипировки',items34(other).flatMap(it=>{
   const old=gear.find(v=>v.slot===it.slot)
   return old?.raw===it.raw?[]:[label(it.slot)+' · '+(old?.title||'—')+' → '+it.title+(old?.title===it.title?' · свойства отличаются':'')]
  }))
  const a=c.specs?.[c.activeSpec-1],b=other.specs?.[other.activeSpec-1]
  if(a&&b&&a.version===b.version){
   if(!treeLoad&&a.version==='1_0'){
    treeLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='assets/js/ui/tree110.js?v=110';s.onload=ok;s.onerror=no;document.head.append(s)})
    treeLoad.then(()=>{if(c&&target()===other)compare34()},()=>{treeLoad=null})
   }
   const diff=(x,y)=>x.ids.filter(n=>!y.ids.includes(n)).map(n=>(a.version==='1_0'&&window.tree110?.[n]?.[2])||'#'+n)
   block('Узлы только у цели',diff(b,a));block('Только у героя',diff(a,b))
  }else dest.append(el('small','Для сравнения нужны два дерева одной версии.'))
 }
 $('target34').onchange=e=>{c.target34=e.target.value;save();compare34();if(tab===3)filter()}
 $('smart34').onclick=()=>{open(3);$('suggest34').click();$('filter70').scrollIntoView({block:'start'})}

 function statView(){
  const box=$('more110')
  box.innerHTML='<p>Снимок из PoB при экспорте. Смена умения, дерева или предмета здесь не пересчитывает показатели.</p><div class=line45><input id=q110 placeholder="Например, крит или Mana"><label><input type=checkbox id=zeros110> Показать нулевые</label></div><div id=grid110></div>'
  const sections={
   'Урон':{CombinedDPS:'Суммарный DPS',FullDPS:'Полный DPS',TotalDPS:'DPS ударов',AverageDamage:'Средний урон',CritChance:'Крит, %',HitChance:'Попадание, %',Speed:'Скорость, раз/с',CritMultiplier:'Множитель крита',TotalDotDPS:'Периодический DPS'},
   'Выживаемость':{TotalEHP:'Эффективное здоровье',Life:'Здоровье',EnergyShield:'Энергощит',Armour:'Броня',Evasion:'Уклонение',EvadeChance:'Шанс уклонения, %',EffectiveBlockChance:'Блок, %',PhysicalDamageReduction:'Снижение физ. урона, %'},
   'Максимальный удар':{PhysicalMaximumHitTaken:'Физический',FireMaximumHitTaken:'Огонь',ColdMaximumHitTaken:'Холод',LightningMaximumHitTaken:'Молния',ChaosMaximumHitTaken:'Хаос'},
   'Ресурсы':{Mana:'Мана',ManaCost:'Цена умения в мане',ManaUnreserved:'Свободная мана',ManaRegenRecovery:'Мана в секунду',LifeRegenRecovery:'Здоровье в секунду',Spirit:'Дух',SpiritUnreserved:'Свободный дух'},
   'Характеристики':{Str:'Сила',Dex:'Ловкость',Int:'Интеллект',ReqStr:'Нужно силы',ReqDex:'Нужно ловкости',ReqInt:'Нужно интеллекта'},
   'Сопротивления':Object.fromEntries(keys.map((k,i)=>[k+'Resist',resist[i]+', %']))
  }
  const known=new Set(Object.values(sections).flatMap(Object.keys))
  sections['Другие значения PoB']=Object.fromEntries(Object.keys(c.stats).filter(k=>!known.has(k)).sort().map(k=>[k,k]))
  function draw(){
   const grid=$('grid110'),q=$('q110').value.toLowerCase();grid.replaceChildren()
   for(const [name,fields] of Object.entries(sections)){
    const card=el('div','');card.className='box45';card.append(el('h3',name))
    for(const [key,title] of Object.entries(fields)){
     const v=c.stats[key]
     if(!Number.isFinite(v)||(!q&&!v&&!$('zeros110').checked)||!(name+title+key).toLowerCase().includes(q))continue
     line(card,title,num(v));card.lastChild.title=key+' · '+v
    }
    if(card.children.length>1)grid.append(card)
   }
   if(!grid.children.length)grid.textContent='Нет подходящих показателей.'
  }
  $('q110').oninput=$('zeros110').onchange=draw;draw()
 }
 async function mapView(cArg,boxArg){
  const box=boxArg||document.getElementById('tree110'),build=cArg||c
  const $=id=>box.querySelector('#'+id.replace('110',boxArg?'121':'110'))
  box.textContent='Загрузка дерева…'
  if(!build.specs?.length){box.textContent='Дерево отсутствует. Повтори импорт из PoB 2 с сохранённым деревом.';return}
  if(!treeLoad)treeLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='assets/js/ui/tree110.js?v=110';s.onload=ok;s.onerror=no;document.head.append(s)})
  try{await treeLoad}catch{treeLoad=null;box.textContent='Не удалось загрузить карту. Открой вкладку ещё раз.';return}
  if((!boxArg&&c!==build)||!box.isConnected||box.hidden)return
  box.innerHTML='<div class=line45><select id=spec110 aria-label="Дерево"></select><input class=grow id=search110 placeholder="Узел, бонус или ID"><button id=minus110>−</button><button id=plus110>+</button><button id=asc110>Восхождение</button><button id=reset110>Вписать</button></div><p id=count110></p><div id=hits110></div><canvas id=map110></canvas><div id=detail110></div>'
  if(boxArg)box.innerHTML=box.innerHTML.replaceAll('110','121')
  const cvs=$('map110'),ctx=cvs.getContext('2d'),db=window.tree110
  let z,x,y,w,h,active,selectedId,drag,spec
  function paint(){
   ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cvs.width,cvs.height)
   ctx.setTransform(2*z,0,0,2*z,w-2*x*z,h-2*y*z)
   for(const on of [false,true]){
    ctx.strokeStyle=on?'#e4b972':'#363a45';ctx.lineWidth=(on?2.6:1)/z;ctx.beginPath()
    for(const [k,n] of Object.entries(db))for(const id of n[4]){
     if(!db[id]||(active.has(+k)&&active.has(id))!==on)continue
     ctx.moveTo(n[0],n[1]);ctx.lineTo(db[id][0],db[id][1])
    }
    ctx.stroke()
    for(const [k,n] of Object.entries(db)){
     if(active.has(+k)!==on||Math.abs(n[0]-x)*z>w/2+14||Math.abs(n[1]-y)*z>h/2+14)continue
     ctx.fillStyle=+k===selectedId?'#7dede2':on?'#ffdb93':'#606677'
     ctx.beginPath();ctx.arc(n[0],n[1],(Math.min(7,Math.max(on?3:1.6,36*z))+n[5]*1.6)/z,0,Math.PI*2);ctx.fill()
    }
   }
  }
  function fit(asc=false){
   if(!cvs.clientWidth)return;w=cvs.clientWidth;h=cvs.clientHeight;cvs.width=w*2;cvs.height=h*2
   const a=[...active].map(id=>db[id]).filter(n=>asc!==true||n[6]),range=i=>{const v=a.map(n=>n[i]);return [Math.min(...v),Math.max(...v)]}
   const [l,r]=range(0),[t,b]=range(1);x=(l+r)/2;y=(t+b)/2;z=Math.min(w/(r-l+900),h/(b-t+900),.25);paint()
  }
  function info(id){return ({dex:'+5 ловкости',str:'+5 силы',int:'+5 интеллекта'})[spec.changes[id]]||db[id][3]}
  function select(id,focus){
   selectedId=id;const n=db[id]
   if(focus){x=n[0];y=n[1];z=Math.max(z,.22)}
   $('detail110').textContent=n[2]+' · '+id+' · '+(active.has(id)?'Взято':'Вне билда')+'  '+info(id);paint()
  }
  function zoom(f,a=w/2,b=h/2){const old=z;z=Math.min(.8,Math.max(.006,z*f));x+=(a-w/2)*(1/old-1/z);y+=(b-h/2)*(1/old-1/z);paint()}
  $('plus110').onclick=()=>zoom(1.5);$('minus110').onclick=()=>zoom(1/1.5);$('reset110').onclick=fit
  cvs.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?.82:1.22,e.offsetX,e.offsetY)}
  cvs.onpointerdown=e=>{cvs.setPointerCapture(e.pointerId);drag=[e.offsetX,e.offsetY,x,y]}
  cvs.onpointermove=e=>{if(drag){x=drag[2]-(e.offsetX-drag[0])/z;y=drag[3]-(e.offsetY-drag[1])/z;paint()}}
  cvs.onpointercancel=()=>drag=null
  cvs.onpointerup=e=>{
   if(!drag)return
   const dist=Math.hypot(drag[0]-e.offsetX,drag[1]-e.offsetY);drag=null;if(dist>5)return
   let best=16,id
   for(const [k,n] of Object.entries(db)){const d=Math.hypot((n[0]-x)*z+w/2-e.offsetX,(n[1]-y)*z+h/2-e.offsetY);if(d<best){best=d;id=+k}}
   if(id)select(id,false)
  }
  $('search110').oninput=e=>{
   const q=e.target.value.toLowerCase().trim(),hits=$('hits110');hits.replaceChildren();if(!q)return
   for(const id of new Set([...active,...Object.keys(db).map(Number)])){
    if((db[id][2]+' '+info(id)+' '+id).toLowerCase().includes(q))hits.append(button((active.has(id)?'◆ ':'')+db[id][2]+' · '+id,()=>select(id,true)))
    if(hits.children.length===18)break
   }
   if(!hits.children.length)hits.textContent='Нет совпадений. Попробуй английское название.'
  }
  function change(i){
   spec=build.specs[i];selectedId=null;active=new Set(spec.ids.filter(id=>db[id]))
   $('hits110').replaceChildren();$('search110').value='';$('detail110').textContent=''
   const valid=spec.version==='1_0'&&active.size>0
   for(const a of [cvs,$('search110'),$('plus110'),$('minus110'),$('reset110')])a.hidden=!valid
   cvs.style.display=valid?'block':'none'
   $('count110').textContent=valid?'1.0  ·  Показано '+active.size+' из '+spec.ids.length+' узлов билда. Перетаскивай карту, нажми узел для описания.':'Для дерева '+(spec.version||'без версии')+' нет совместимой карты или узлов. Поддерживается 1.0.'
   $('asc110').hidden=!valid||![...active].some(id=>db[id][6])
   $('asc110').onclick=()=>fit(true)
   if(valid)fit()
  }
  const i=build.specs[build.activeSpec-1]?build.activeSpec-1:0
  options(boxArg?'spec121':'spec110',build.specs.map((s,j)=>s.title||'Дерево '+(j+1)),i,change);change(i)
  const resize=new ResizeObserver(()=>{if(cvs.clientWidth&&cvs.clientWidth!==w)fit()});resize.observe(cvs)
  box.cleanup?.();box.cleanup=()=>resize.disconnect()
 }

 function options(id,labels,value,fn){
  const sel=$(id);sel.replaceChildren(...labels.map((s,i)=>new Option(s,i)));sel.value=value;sel.onchange=()=>fn(+sel.value);sel.hidden=!labels.length
 }
 function line(box,a,b){const r=el('div','');r.className='row70';r.append(el('span',a),el('b',b));box.append(r)}
 function defenses(){
  const box=$('res70');box.replaceChildren()
  let worst=0,tip='По выбранной цели дефицита стихий нет.'
  keys.forEach((k,i)=>{
   const n=c.stats[k+'Resist'],gap=c.goal-n
   line(box,resist[i],n==null?'—':n+'%'+(i<3&&gap>0?' · нужно +'+gap:''))
   if(n==null&&i<3&&!worst)tip='Для части стихий нет данных.'
   if(i<3&&gap>worst){tip='В первую очередь ищи сопротивление '+['огню','холоду','молнии'][i]+' · не хватает '+gap+' п. п.';worst=gap}
  })
  $('tip70').textContent=tip
 }
 function activeItems(){
  const set=c.sets[c.set].weapon
  return gear.filter(g=>!g.slot.startsWith('Weapon')||(g.slot.endsWith(' Swap')?'2':g.slot.match(/ Set (\d+)$/)?.[1]||'1')===set)
 }
 function levelSources(){
  return activeItems().filter(g=>!/^Charm|^Flask/.test(g.slot)).flatMap(g=>parse44(clean(g.raw)).gems.filter(x=>x.known).map(x=>({...x,slot:g.slot})))
 }
 function baseLevel(){
  const tags=c.tags[c.skill]||[]
  return (c.groups[c.skill]?.gems[0]?.level||0)+levelSources().filter(x=>x.tags.every(t=>tags.includes(t))).reduce((n,x)=>n+x.n,0)
 }
 function levels(){
  const box=$('levels70'),group=c.groups[c.skill],mods=levelSources(),tags=c.tags[c.skill]||[]
  box.hidden=!group||!mods.length;box.replaceChildren();if(box.hidden)return
  const g=group.gems[0]
  box.append(el('h3',g.name+' · уровень с экипировкой'),el('small','Отметь теги камня. Учтены только распознанные бонусы вещей выбранного комплекта.'))
  if(group.sets.length&&!group.sets.includes(+c.sets[c.set].weapon))box.append(el('p','Это умение отключено для выбранного комплекта оружия в PoB.'))
  const wrap=el('div','');wrap.className='line45';box.append(wrap)
  for(const [t] of tags61)if(mods.some(g=>g.tags.includes(t))){
   const b=button(t,()=>{c.tags[c.skill]=tags.includes(t)?tags.filter(x=>x!==t):[...tags,t];save();levels();compare()})
   b.setAttribute('aria-pressed',String(tags.includes(t)));wrap.append(b)
  }
  for(const g of mods)line(box,label(g.slot)+' · '+(g.tags.join(' + ')||'Все'),(g.tags.every(t=>tags.includes(t))?'Учтено ':'')+signed(g.n))
  line(box,'База → с выбранными бонусами',g.level+' → '+baseLevel())
 }
 function render(){
  $('why34').textContent='';$('stage34').value='auto';c=data.list[data.pos];$('export110').hidden=!originals.has(c);$('body70').hidden=$('delete70').hidden=!c
  options('who70',data.list.map((x,i)=>(i+1)+' · '+x.name+' · '+x.level),data.pos,i=>{data.pos=i;save();tab=0;render()})
  $('source34').replaceChildren();if(!c){$('import70').open=true;return}
  $('import70').open=false
  const set=c.sets[c.set];gear=set.gear;for(const v of data.list)v.uid34||=crypto.randomUUID();assistant()
  options('set70',c.sets.map(x=>x.title+(x.active?' · PoB':'')),c.set,i=>{c.set=i;save();render()})
  options('skill70',c.groups.map(g=>g.gems[0].name+' · ур. '+g.gems[0].level),c.skill,i=>{c.skill=i;save();levels();compare()})
  $('class70').textContent=c.title+' · ур. '+c.level
  $('stats70').replaceChildren()
  for(const [key,name] of attrStats){const cell=el('div','');cell.append(el('small',name),el('strong',num(c.stats[key])));$('stats70').append(cell)}
  $('info70').textContent=[c.league,'Оружие · комплект '+set.weapon,'Показатели зафиксированы при экспорте PoB. Переключение комплекта или умения не пересчитывает их.'].filter(Boolean).join('  /  ')
  $('goal70').value=c.goal;$('wallet70').value=c.wallet;$('ilvl70').value=c.ilvl
  $('gems70').replaceChildren()
  for(const g of c.groups){
   const row=el('details',''),head=el('summary',g.gems[0].name+' · '+g.gems[0].level+' ур.'+(g.main?' · основная группа':''))
   const support=el('div','');support.className='links34'
   row.open=true
   for(const x of g.gems.slice(1)){
    const chip=el('span',x.name+(x.level?' · '+x.level:''));chip.title='Поддержка для '+g.gems[0].name;support.append(chip)
   }
   if(!support.children.length)support.append(el('small','Нет указанных поддержек'))
   row.append(head,support,el('small','Комплекты оружия · '+(g.sets.join(', ')||'не указаны')));$('gems70').append(row)
  }
  $('gear70').replaceChildren()
  gear.forEach((g,i)=>{
   const b=button('',()=>{tipBox.hidden=true;choose(i);open(1);$('tabs70').scrollIntoView({block:'start'})})
   b.onmouseenter=b.onfocus=()=>tip34(b,g.raw)
   b.onmouseleave=b.onblur=()=>tipBox.hidden=true
   b.append(el('small',label(g.slot)),el('strong',g.title),el('span',g.base===g.title?'Сравнить →':g.base+' →'));$('gear70').append(b)
  })
  if(!gear.length)$('gear70').textContent='В этом комплекте нет предметов.'
  options('slot70',gear.map(g=>label(g.slot)+' · '+g.title),0,choose)
  defenses();levels();choose(0);open(tab)
 }
 $('goal70').onchange=e=>{c.goal=Math.max(0,Math.min(100,+e.target.value));e.target.value=c.goal;save();defenses();compare()}
 function choose(i){
  selected=gear[i];$('slot70').value=i;$('old70').textContent=selected?.raw||'Выбери комплект с экипировкой.'
  $('item70').value=$('cost70').value='';compare()
 }
 function clean(raw){
  return raw.split(/\r?\n/).filter(l=>!/^\s*(?:\{(?:variant|range|tags)[^}]*\}|.*(?:Bonded:|while | if |during |если |пока |при наличии))/i.test(l)).map(l=>l.replace(/^(?:\{(?:crafted|enchant|rune|implicit|fractured)\})+/gi,'')).join('\n')
 }
 const signed=n=>(n>0?'+':'')+num(n)
 function compare(){
  const text=$('item70').value.trim(),box=$('diff70'),tag=$('tag70')
  box.replaceChildren();tag.replaceChildren();$('verdict70').textContent=$('limits70').textContent=''
  $('add70').disabled=$('send70').disabled=!selected||!text
  if(!selected||!text)return
  const a=parse44(clean(selected.raw)),b=parse44(clean(text)),tags=c.tags[c.skill]||[]
  if(!Object.keys(b.metrics).length&&!b.gems.length&&!b.mods.length){
   $('add70').disabled=true;$('verdict70').textContent='Не удалось прочитать свойства. Скопируй предмет целиком через Ctrl+C.';return
  }
  const all=[...a.gems,...b.gems]
  if(all.length){
   tag.append(el('p','Теги умения · '+(c.groups[c.skill]?.gems[0].name||'свой выбор')))
   for(const [t] of tags61)if(all.some(g=>g.tags.includes(t))){
    const btn=button(t,()=>{c.tags[c.skill]=tags.includes(t)?tags.filter(x=>x!==t):[...tags,t];save();levels();compare()})
    btn.setAttribute('aria-pressed',String(tags.includes(t)));tag.append(btn)
   }
  }
  const sum=d=>d.gems.filter(g=>g.known&&g.tags.every(t=>tags.includes(t))).reduce((x,g)=>x+g.n,0)
  const level=sum(b)-sum(a),life=(b.metrics['Здоровье']||0)-(a.metrics['Здоровье']||0)
  let gap=0,changes=0
  const warnings=[]
  if(!/^(?:Rarity|Редкость)\s*:/im.test(text)||!b.names.length)warnings.push('Похоже, вставлен фрагмент предмета')
  if(!Object.keys(b.metrics).length&&!b.gems.length)warnings.push('Нет распознанных свойств замены')
  if(/^(?:Rarity: UNIQUE|Редкость: Уникальн)/im.test(selected.raw+'\n'+text))warnings.push('Уникальные эффекты требуют проверки')
  if(all.some(g=>g.known&&g.tags.length)&&!tags.length)warnings.push('Не выбраны теги умения')
  const current=c.sets[c.set],weapon=selected.slot.startsWith('Weapon'),weaponSet=selected.slot.endsWith(' Swap')?'2':selected.slot.match(/ Set (\d+)$/)?.[1]||'1'
  const active=current.active&&(!weapon||current.weapon===weaponSet)
  for(const [i,name] of resist.entries()){
   const field=name+', %',delta=(b.metrics[field]||0)-(a.metrics[field]||0)
   if(!delta)continue
   changes++
   const key=keys[i]+'Resist',base=c.stats[key]
   let detail=signed(delta)+' п. п.'
   if(active&&Number.isFinite(base)){
    const before=base+Math.max(0,c.stats[key+'OverCap']||0),after=before+delta
    detail=before+'% → '+after+'% ('+signed(delta)+')'
    if(i<3){
     gap+=Math.max(0,c.goal-before)-Math.max(0,c.goal-after)
     if(before>=c.goal&&after<c.goal)warnings.push(name+' ниже цели')
    }
   }
   line(box,name,detail)
  }
  if(life)line(box,'Плоский бонус к здоровью',signed(life))
  if(all.length)line(box,'Уровни по выбранным тегам',signed(sum(a))+' → '+signed(sum(b))+' ('+signed(level)+')')
  const dps=b.metrics['Всего DPS']-a.metrics['Всего DPS']
  if(Number.isFinite(dps))line(box,'DPS оружия',signed(dps))
  if(!active)warnings.push('Комплект отличается от активного в PoB. Показана разница свойств')
  if(all.some(g=>!g.known))warnings.push('Есть неучтённые бонусы уровней')
  const speed=raw=>[...clean(raw).matchAll(/^\+?(\d+)% (?:increased Movement Speed|повышени[ея] скорости передвижения|к скорости передвижения)/gim)].reduce((sum,m)=>sum+Number(m[1]),0)
  const movement=speed(text)-speed(selected.raw)
  if(movement)line(box,'Скорость передвижения',signed(movement)+'%')
  if(selected.slot==='Boots'&&movement<0)warnings.push('Потеря скорости передвижения')
  if(active&&level&&c.groups[c.skill]){
   const before=baseLevel()
   line(box,'Камень с бонусами вещей',before+' → '+(before+level))
  }
  const signs=[gap,level,life,dps,movement].filter(x=>Number.isFinite(x)&&x!==0)
  const up=signs.some(x=>x>0),down=signs.some(x=>x<0)
  const outcome=warnings.length?'Проверь вручную':up&&down?'Есть компромисс':up?'B лучше по учтённым свойствам':down?'Оставь A по учтённым свойствам':'Недостаточно различий для рекомендации'
  $('verdict70').textContent=outcome
  if(gap)line(box,'Нехватка стихийных сопротивлений',gap>0?'меньше на '+gap+' п. п.':'больше на '+(-gap)+' п. п.')
  $('limits70').textContent=[...warnings,'Сравнивай один и тот же слот. Учитываются распознанные сопротивления до цели, плоское здоровье, уровни выбранных умений и доступный DPS оружия. Это оценка без пересчёта дерева, уникальных эффектов и множителей.'].join('. ')
 }
 $('item70').oninput=compare
 $('send70').onclick=()=>{
  $('text440').value=clean(selected.raw);$('text441').value=clean($('item70').value)
  chosen61.clear();for(const t of c.tags[c.skill]||[])chosen61.add(t)
  $('base61').value=c.groups[c.skill]?.gems[0].level||18;go45(44);analyze()
 }
 $('add70').onclick=()=>{
  const cost=$('cost70')
  if(!Number.isFinite(cost.valueAsNumber)||cost.valueAsNumber<0){cost.focus();cost.placeholder='Введи цену';return}
  const text=$('item70').value.trim()
  c.cart.push({text,slot:selected.slot,set:c.set,title:parse44(text).names[0]||label(selected.slot),price:cost.valueAsNumber,unit:$('currency70').value,bought:false})
  save();open(2)
 }
 $('wallet70').oninput=e=>{c.wallet=Math.max(0,+e.target.value);save();cart()}
 $('market70').onclick=()=>go45(42)
 function cart(){
  const box=$('shopping70'),market=snapshot(),snap=exchange42.markets.get(c.league)||(c.league?null:market)
  let total=0,missing=0
  box.replaceChildren()
  c.cart.forEach((x,i)=>{
   const row=el('div',''),done=el('input',''),name=el('label','')
   done.type='checkbox';done.checked=x.bought;done.onchange=()=>{x.bought=done.checked;save();cart()}
   name.append(done,el('span',x.title+' · '+label(x.slot)));name.className='grow'
   const ex=x.price*rate(snap,x.unit)
   if(!x.bought){if(Number.isFinite(ex))total+=ex;else missing++}
   row.className='line45 buy70';row.append(name,el('b',num(x.price)+' '+x.unit),button('Сравнить',()=>{
    c.set=x.set;save();render();choose(gear.findIndex(g=>g.slot===x.slot));$('item70').value=x.text;$('cost70').value=x.price;$('currency70').value=x.unit;compare();open(1)
   }),button('Убрать',()=>{c.cart.splice(i,1);save();cart()}));box.append(row)
  })
  $('total70').textContent=!c.cart.length?'Добавь вариант со вкладки «Замена вещи».':missing?'Нет курса для '+missing+' поз. Проверь лигу на рынке.':'Осталось купить на '+num(total)+' ex · '+(total>c.wallet?'не хватает '+num(total-c.wallet):'останется '+num(c.wallet-total))+' ex'
  $('quote70').textContent='Отметь купленные вещи. Введи текущий остаток валюты. Цены предметов вводятся вручную. '+(snap?snap.league+' · '+new Date(snap.updated).toLocaleString('ru')+(exchange42.aged(snap)?' · устарело':''):'Нет снимка для '+(c.league||'выбранной лиги'))
 }
 document.addEventListener('rates41',()=>{if(c&&tab===2&&!page.hidden)cart()})
 const catalog=Object.keys(catalog13).filter(k=>catalog13[k].type===6&&!/["\r\n]/.test(k))
 const weaponTypes={Talisman:'Talismans',Quarterstaff:'Quarterstaves',Bow:'Bows',Wand:'Wands',Crossbow:'Crossbows',Sceptre:'Sceptres',Spear:'Spears',Dagger:'Daggers',Quiver:'Quivers'}
 let allowed=new Map()
 function filter(){
  $('profile70').textContent=$('profile').value
  const box=$('bases70');box.replaceChildren();allowed.clear()
  function option(key,title,condition){
   if(allowed.has(key))return
   allowed.set(key,condition)
   const input=el('input',''),l=el('label','')
   input.type='checkbox';input.checked=c.targets.includes(key)
   input.onchange=()=>{c.targets=c.targets.filter(x=>x!==key);if(input.checked)c.targets.push(key);save();preview()}
   l.append(input,el('span',title));box.append(l)
  }
  const goal=target()
  $('filterHint34').textContent='Основа · '+(goal||c).name+' · ур. '+(goal||c).level+' • '+(goal?'выбранная цель':'текущий комплект')
  for(const item of [...items34(goal),...gear]){
   const k=catalog.find(n=>item.base===n||item.base==='Runeforged '+n)
   if(k)option('b'+k,'База · '+k,'BaseType == "'+k+'"')
   const type=cls[item.slot]||(item.slot.startsWith('Weapon')&&weaponTypes[item.base.split(' ').at(-1)])
   if(type)option('c'+type,'Класс · '+type,'Class == "'+type+'"')
  }
  for(const [id,name] of extras34)option('x'+id,name,'BaseType == "'+id+'"')
  preview()
 }
 const extras34=[['Divine Orb','Божественная сфера'],['Exalted Orb','Сфера возвышения'],['Chaos Orb','Сфера хаоса'],['Emerald','Изумруд'],['Ruby','Рубин'],['Sapphire','Сапфир']]
 const smart=el('div','')
 smart.innerHTML='<div class=line45><button id=suggest34>Подобрать по билду</button><select id=stage34 aria-label="Этап"><option value="auto">По уровню героя</option><option value="1">Кампания</option><option value="65">Карты</option><option value="75">Эндгейм</option></select><span id=filterHint34></span></div><p id=why34></p>'
 $('bases70').before(smart)
 $('stage34').onchange=()=>$('suggest34').click()
 $('suggest34').onclick=()=>{
  const src=target()||c,keys=new Set()
  for(const item of items34(src)){
   if(['Emerald','Ruby','Sapphire'].includes(item.base)){keys.add('x'+item.base);continue}
   const base='b'+item.base.replace(/^Runeforged /,'')
   const type='c'+(cls[item.slot]||weaponTypes[item.base.split(' ').at(-1)])
   if(allowed.has(base))keys.add(base)
   else if(allowed.has(type))keys.add(type)
  }
  if(!keys.size)return $('why34').textContent='Базы не распознаны. Отметь предметы вручную.'
  c.targets=[...keys];c.ilvl=+$('stage34').value||(c.level>=80?75:c.level>=65?65:1)
  $('ilvl70').value=c.ilvl
  save();filter()
  $('why34').textContent='Выбрано '+keys.size+' баз и классов. Сначала ищем точную базу, затем класс слота. Порог '+c.ilvl+' применяется к редкой экипировке. Совпадающие самоцветы отмечаются автоматически. Дополнительные правила включаются вручную и могут заменить звуки профиля.'
 }
 function preview(){
  const rules=c.targets.filter(k=>allowed.has(k)).sort((a,b)=>a[0].localeCompare(b[0])).map(k=>k[0]==='x'?'Show # HB34 extra\n\t'+allowed.get(k)+'\n\tSetFontSize 44\n\tSetBorderColor 253 203 136 255\n\tSetTextColor 255 225 181 255':'Show # HB70 gear\n\t'+allowed.get(k)+'\n\tRarity Rare\n\tItemLevel >= '+c.ilvl+'\n\tSetFontSize 42\n\tSetBorderColor 125 224 211 255\n\tSetTextColor 230 255 247 255\n\tSetBackgroundColor 9 31 32 230').join('\n\n')
  $('rules70').textContent=rules||'Выбери базу или класс из комплекта. Для неизвестных баз доступен только распознанный класс.'
  $('export70').disabled=!rules;return rules
 }
 $('reset70').onclick=()=>{c.targets=[];$('why34').textContent='';save();filter()}
 $('ilvl70').onchange=e=>{c.ilvl=Math.min(100,Math.max(1,Math.trunc(+e.target.value)));e.target.value=c.ilvl;save();preview()}
 $('export70').onclick=async e=>{
  const b=e.currentTarget,rules=preview();b.disabled=true
  try{await exportGear70(rules);msg('')}catch(e){msg(e.message);$('msg70').scrollIntoView()}finally{b.disabled=false}
 }
 let ready=false
 return ()=>{if(!ready){render();ready=true}else open(tab)}
}
