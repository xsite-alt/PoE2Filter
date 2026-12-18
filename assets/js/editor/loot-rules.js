let loot13={}
const levels14=[
 ['soft','Soft','Дополнительно показывает обычные редкие вещи в эндгейме.'],
 ['regular','Regular','Исходная база выбранного профиля, без дополнительных скрытий.'],
 ['semi','Semi-Strict','Убирает часть слабых обычных и магических баз.'],
 ['strict','Strict','Меньше слабой магической экипировки и устаревших баз.'],
 ['very','Very Strict','На картах скрывает дешёвые стопки до 2 шт. и часть редкой экипировки.'],
 ['uber','Uber Strict','Скрывает T2 rare, слабые magic и дешёвые стопки до 4 шт. на картах.'],
 ['uberplus','Uber+1 Strict','Скрывает T3 rare, часть T4 magic, дешёвые стопки до 8 шт. и менее ценные базы на картах.'],
 ['insane','Insane','На картах ограничивает шесть видов дешёвых стопок до 16 шт. и скрывает часть редких вещей T4. Ручные исключения и ценная валюта сохраняют приоритет.']
]
const normalizeLevel14=x=>x==='base'?'regular':levels14.some(a=>a[0]===x)?x:'regular'
const levelIndex14=x=>levels14.findIndex(a=>a[0]===normalizeLevel14(x))
const profileDescriptions14={Campaign:'Прокачка · актуальная экипировка всех классов до 64 уровня зон.',Endgame:'Карты · базы крафта, tier-предметы и награды для всех классов.',Stormweaver:'Чародейка · приоритет жезлам, посохам, энергощиту и базам билда.'}

const weapons13=['Bows','Crossbows','Daggers','One Hand Maces','One Hand Swords','Quarterstaves','Sceptres','Spears','Staves','Talismans','Traps','Two Hand Maces','Two Hand Swords','Wands','Quivers','Foci']
const builds13={all:weapons13,caster:['Staves','Wands','Foci'],minion:['Sceptres','Wands','Foci'],melee:['Daggers','One Hand Maces','One Hand Swords','Quarterstaves','Spears','Talismans','Two Hand Maces','Two Hand Swords'],ranged:['Bows','Crossbows','Quivers','Spears','Traps']}

Object.assign(builds13,{warrior:['One Hand Maces','Two Hand Maces'],bow:['Bows','Quivers'],crossbow:['Crossbows'],monk:['Quarterstaves'],spear:['Spears'],dagger:['Daggers']})
for(const [k,v] of Object.entries({warrior:'Воин · булавы',bow:'Лучник · луки и колчаны',crossbow:'Арбалеты',monk:'Монах · боевые посохи',spear:'Копья',dagger:'Кинжалы'}))$('build13').add(new Option(v,k))
const selectionKeys13=()=>[...chosen10].filter(window.categories24.exact)
function validate13(input){
 const out={}
 for(const p of Object.keys(D.files)){
  const src=input?.[p]
  if(!src)continue
  const strict=normalizeLevel14(src.strict),build=Object.hasOwn(builds13,src.build)?src.build:'all',vis={}
  for(const [k,v] of Object.entries(src.vis||{}))if(keys.includes(k)&&window.categories24.exact(k)&&['show','hide'].includes(v))vis[k]=v
  const x=src.auto20
  const auto20=x&&[35,65,75].includes(x.area)&&Number.isFinite(x.min)&&x.min>=.000001&&x.min<=1000?{min:x.min,area:x.area}:null
  const drop22=src.drop22?window.drop22.clean(src.drop22):null
  const cats24=window.categories24.clean(src.cats24)
  if(strict!=='regular'||build!=='all'||Object.keys(vis).length||auto20||drop22||Object.keys(cats24).length)out[p]={strict,build,vis,...(Object.keys(cats24).length?{cats24}:{}),...(auto20?{auto20}:{}),...(drop22?{drop22}:{})}
 }
 return out
}
function snapshot13(){return validate13(loot13)}
function load13(s){loot13=validate13(s)}
const rule13=p=>loot13[p]??={strict:'regular',build:'all',vis:{}}
window.visibility13=k=>loot13[$('profile').value]?.vis[k]
// The seven levels operate on the existing filter's specific rule headers, never on
// an unrestricted rarity class. Individual item overrides remain higher priority.
function cleanRule14(b){
 return b.replace(/^[ \t]*(?:Set\w+|Play\w+|Custom\w+|MinimapIcon|Disable\w+|Enable\w+)\b.*$/gm,'').replace(/^[ \t]*@\w+@.*$/gm,'').trimEnd()
}
function hiddenRule14(b){
 return cleanRule14(b).replace(/^Show(?: #)?/,'Hide # HB14 strict')+'\n\tDisableDropSound True'
}
function cutoff14(h){
 if(/HB3 \/ All classes \/ mid maps|HB3 \/ Stormweaver \/ t3onlevel|\$type->endgame->normalcraft->any \$tier->t3onlevel|HB3 \/ Campaign \/ Normal \/ through (?:47|55|64)/.test(h))return 2
 if(/HB3 \/ All classes \/ early maps|\$type->leveling->magic->remaining|\$type->leveling->firstlevelsnormal|HB3 \/ All classes \/ Magic T2\b|\$type->ut->magic \$tier->gear2[bc]|HB3 \/ Stormweaver \/ (?:t2onlevel|t3_other)|HB3 \/ Campaign \/ Normal \/ through 35/.test(h))return 3
 if(/HB3 \/ All classes \/ (?:rare gear|recent rare bases)|\$type->leveling->rare->remaining|HB3 \/ Stormweaver \/ (?:t2_other|t4_other)|\$type->ut->magic \$tier->gear3[bc]|HB3 \/ Campaign \/ Magic \/ through (?:47|55|64)/.test(h))return 4
 if(/HB3 \/ All classes \/ (?:Rare T2|Magic T3)\b|\$type->ut->rare \$tier->gear2[bc]|\$type->ut->magic \$tier->gear2a|HB3 \/ Stormweaver \/ (?:t3_a2|t4_a2)|\$type->endgame->normalcraft->any \$tier->t2onlevel/.test(h))return 5
 if(/HB3 \/ All classes \/ (?:Rare T3|Magic T4)\b|\$type->ut->rare \$tier->gear3[bc]|\$type->ut->magic \$tier->gear4[bc]|HB3 \/ Stormweaver \/ (?:t3_a1|t2_a1)|\$type->endgame->normalcraft->any \$tier->t2ideallevel/.test(h))return 6
 return 99
}
function strictRules14(p,text,rule){
 const level=levelIndex14(rule.strict),build=rule.build||'all'
 const prior40=new Set()
 text=text.split('\n\n').filter(b=>{
 const family=b.match(/^(?:Show|Hide) .*?\$type->(relics->generic|fragments->generic|waystones)\s/)?.[1]
 if(!family||/^\s*Continue\b/m.test(b))return true
 const conditions=cleanRule14(b).split('\n').slice(1).map(x=>x.split('#')[0].trim()).filter(Boolean).sort().join('\n')
 const key=family+' '+conditions
 if(conditions&&prior40.has(key)&&/\$tier->(?:relicminimal|corrupted8|exhide)\s/.test(b))return false
 prior40.add(key);return true
 }).join('\n\n')
 if(level===1&&build==='all')return text
 return text.split('\n\n').map(b=>{
  if(level===0&&/^Hide # \$type->hidelayer \$tier->raresendgame\s*$/m.test(b)){
   return cleanRule14(b).replace(/^Hide/,'Show')+'\n\tSetFontSize 30\n\tSetBorderColor 145 118 67 220\n\tSetBackgroundColor 26 24 20 215\n\tDisableDropSound True'
  }
  if(!/^Show\b/.test(b)||/^\s*Continue\b/m.test(b)||/@item\d+@/.test(b))return b
  const h=b.split('\n')[0],cut=cutoff14(h)
  if(level===7&&/All classes \/ Rare T4\b/.test(h)&&b.includes('AreaLevel >= 65'))return hiddenRule14(b.replace('UnidentifiedItemTier >= 4','UnidentifiedItemTier == 4'))
  // Do not hide early leveling gear on stricter presets until later campaign;
  // explicit area-limited low rules are skipped if already constrained before 35.
  if(level>=cut){
   if(/\$type->leveling->(?:magic|rare)->remaining/.test(h)){
    const max=b.match(/^[ \t]*AreaLevel <= (\d+)/m)
    if(max&&+max[1]<35)return b
    if(max)return hiddenRule14(b).replace(/^Hide[^\n]*/,'$&\n\tAreaLevel >= 35')+'\n\n'+b
   }
   return hiddenRule14(b)
  }
  if(build!=='all'&&cut<99){
   const line=b.match(/^[ \t]*Class == .+$/m)?.[0]
   const excluded=[...(line||'').matchAll(/"([^"]+)"/g)].map(x=>x[1]).filter(c=>weapons13.includes(c)&&!builds13[build].includes(c))
   if(excluded.length)return hiddenRule14(b).replace(line,'\tClass == '+excluded.map(c=>'"'+c+'"').join(' '))+'\n\n'+b
  }
  return b
 }).join('\n\n')
}
function stackPlan20(p,rule=loot13[p]||{}){
 const level=levelIndex14(rule.strict)
 const plan=new Map(),exceptions=[],data=window.snapshotMarket20?.(p)
 const auto=rule.auto20,material=!!auto&&!!data&&!data.min
 const validTime=data&&!data.stale
 const bases=['Scroll of Wisdom','Orb of Transmutation','Orb of Augmentation','Alchemy Shard',"Artificer's Shard",'Regal Shard']
 const limits=[0,0,0,0,2,4,8,16]
 const keys20=new Set(bases.map(n=>byName.get(n)).filter(Boolean))
 if(material)for(const k of data.ids)keys20.add(k)
 for(const k of keys20){
 const n=data?data.name(k):rawName(k),basic=bases.includes(n),a=data?.quote(k)
 const custom=rule.vis?.[k]||cfg[k]?.a.length||cfg[k]?.mute||cfg[k]?.limits?.length||Object.keys(styles[k]||{}).length||a?.fixed||a?.protect||a?.rank==='A'||a?.sound
 const std=basic&&level>=4&&!data?.min
 const priced=material&&a?.v&&a.v<auto.min
 if(custom){
 if(priced||std)exceptions.push(n+' · '+(rule.vis?.[k]==='hide'?'скрыто вручную':'свои настройки или ценный тир'))
 continue
 }
 // A known quote supersedes the static budget when dynamic filtering is enabled.
 let count=0,area=65
 if(material&&a?.v&&validTime){
 if(!priced)continue
 count=Math.min(99999,Math.ceil(auto.min/a.v-1e-9)-1);area=auto.area
 }else if(std)count=limits[level]
 if(count>0)plan.set(k,{name:n,count,area})
 }
 return {plan,exceptions,stale:!!material&&!validTime,manual:!!data?.min,updated:data?.updated,league:data?.league}
}
function stackRules20(p){
 const {plan}=stackPlan20(p)
 return [...plan].map(([k,x])=>'Hide # HB49 stack '+k+'\n\tBaseType == "'+x.name+'"\n\tAreaLevel >= '+x.area+'\n\tStackSize <= '+x.count+'\n\tDisableDropSound True\n\n').join('')
}
function lootRules13(p,text,sound){
 const rule=loot13[p]||{strict:'regular',build:'all',vis:{}}
 const {vis}=rule
 let s=window.categories24.build(p,sound)+(window.marketRules16?.(p)||'')+stackRules20(p)+strictRules14(p,text,rule)
 const rules=[]
 for(const [k,mode] of Object.entries(vis)){
  const name=window.categories24.name(k),entry=catalog13[name]
  let b=(mode==='show'?'Show':'Hide')+' # HB13 visibility '+k+'\n\tBaseType == "'+name+'"'
  if(entry?.type===6)b+='\n\tRarity < Unique'
  if(mode==='show'){
   b+='\n\tSetFontSize 38\n\tSetTextColor 230 222 205 255\n\tSetBorderColor 155 132 92 255\n\tSetBackgroundColor 20 19 19 235'
   if(!cfg[k].mute)for(const x of [...(cfg[k].limits||[])].sort((a,b)=>b.n-a.n)){
    const audio=sound(k,[x.id]);if(audio)rules.push(applyLook(b,{...window.drop22.style(p,b,k),...styles[k]})+'\n\tStackSize >= '+x.n+'\n\t'+audio)
   }
   if((cfg[k].a.length||window.tierAudio17?.(p,k))&&!cfg[k].mute)b+='\n\t@'+k+'@'
   b=applyLook(b,{...window.drop22.style(p,b,k),...styles[k]})
  }
  rules.push(b)
 }
 return rules.length?'# HELLBOUND 49 Beta · явные правила видимости\n\n'+rules.join('\n\n')+'\n\n'+s:s
}
;(()=>{
const btn=el('button','Правила лута');btn.id='rulesOpen13';$('strictQuick14').after(btn)
const label181=el('label','Строгость')
label181.htmlFor='strictQuick14';label181.id='strictLabel181'
$('strictQuick14').before(label181)
const dlg=$('rules13'),pf=()=>$('profile').value,apply=()=>{render();update9();draw()}
for(const [value,label] of levels14){$('strict13').add(new Option(label,value));$('strictQuick14').add(new Option(label,value))}
window.syncProfile14=()=>{
 const p=pf(),strict=normalizeLevel14(loot13[p]?.strict)
 $('plan20').disabled=!!nine.base
 $('plan20').textContent=loot13[p]?.auto20?'Стопки · авто':'Стопки'
 $('strictLabel181').textContent=nine.base?'Внешняя база':'Строгость · '+(levelIndex14(strict)+1)+'/8'
 $('strictQuick14').value=strict;$('strictQuick14').disabled=!!nine.base
 $('profileDesc14').textContent=nine.base?'Внешний фильтр · профили и строгость не меняют его условия':profileDescriptions14[p]
 if(!nine.base)$('profileDesc14').textContent=levels14[levelIndex14(strict)][2]
 $('profile').title=profileDescriptions14[p]+' Звуки и оформление общие для всех баз.'
 $('strictQuick14').title=levels14.find(x=>x[0]===strict)[2]
}
$('strictQuick14').onchange=()=>{rule13(pf()).strict=$('strictQuick14').value;apply()}

function draw(){
 window.syncProfile14();const p=pf(),rule=rule13(p),ks=selectionKeys13(),v=[...new Set(ks.map(k=>rule.vis[k]||''))]
 $('ruleProfile13').textContent=p+(nine.base?' · импортированная база — правило недоступно':' · отдельные настройки видимости для профиля')
 $('strictDesc14').textContent=levels14.find(x=>x[0]===normalizeLevel14(rule.strict))[2];$('strict13').value=normalizeLevel14(rule.strict);$('strict13').disabled=!!nine.base;$('build13').value=rule.build||'all';$('build13').disabled=!!nine.base
 $('count13').textContent=ks.length?'· '+ks.length:''
 $('selection13').textContent=ks.length?ks.slice(0,5).map(label10).join(' · ')+(ks.length>5?' …':''):'Выбери отдельные предметы в редакторе (можно несколько).'
 $('vis13').value=v.length===1?v[0]:''
 $('visApply13').disabled=!ks.length||!!nine.base;$('vis13').disabled=!ks.length||!!nine.base
 $('ruleReset13').disabled=!!nine.base
 const list=$('ruleList13');list.replaceChildren()
 const entries=Object.entries(rule.vis)
 for(const [k,mode] of entries){
  const row=el('div','');row.className='row';let label=el('span',label10(k));label.className='grow';let tag=el('small',mode==='hide'?'Скрыт':'Показан'),b=el('button','Сбросить');b.disabled=!!nine.base;b.onclick=()=>{delete rule.vis[k];apply()};row.append(icon10(k),label,tag,b);list.append(row)
 }
 $('ruleStatus13').textContent=entries.length+' явных правил'+(entries.some(([k,v])=>v==='hide'&&cfg[k].a.length)?' · скрытые предметы не будут озвучены':'')
}
btn.onclick=()=>{draw();dlg.showModal()}
$('build13').onchange=()=>{rule13(pf()).build=$('build13').value;apply()}
$('strict13').onchange=()=>{rule13(pf()).strict=$('strict13').value;apply()}
$('visApply13').onclick=()=>{
 const v=$('vis13').value,r=rule13(pf()),ks=selectionKeys13()
 if(v==='hide'&&!confirm('Скрыть выбранные предметы ('+ks.length+') в '+pf()+'?'))return
 for(const k of ks)if(v)r.vis[k]=v;else delete r.vis[k]
 apply()
}
$('ruleReset13').onclick=()=>{if(confirm('Вернуть базовые правила для '+pf()+'?')){const drop22=loot13[pf()]?.drop22;delete loot13[pf()];if(drop22)rule13(pf()).drop22=drop22;apply()}}
window.syncProfile14()
})()

;(()=>{
 const dlg=$('auto20'),pf=()=>$('profile').value
 const options=$('level20')
 for(const [v,l] of levels14)options.add(new Option(l,v))
 const areas=[['Кампания · с зоны 35',35],['Карты · с зоны 65',65],['Поздние карты · с зоны 75',75]]
 for(const [l,v] of areas)$('area20').add(new Option(l,v))
 function read(){
 const v=options.value
 const rule={...rule13(pf()),strict:v}
 if($('dynamic20').checked)rule.auto20={area:+$('area20').value,min:+$('min20').value}
 else delete rule.auto20
 return rule
 }
 function preview(){
 const p=pf(),cur=read(),a=stackPlan20(p),b=stackPlan20(p,cur)
 const enabled=!!cur.auto20
 $('area20').disabled=$('min20').disabled=!enabled
 const bad=enabled&&(!$('min20').checkValidity()||!b.updated||b.manual||b.stale)
 $('compare20').disabled=$('commit20').disabled=bad||!!nine.base
 $('warning20').textContent=!enabled?'':b.manual?'Обнули ручной минимум в «Экономике», он имеет приоритет.':!b.updated||b.stale?'Примени свежий снимок через «Экономику».':bad?'Укажи минимум больше нуля и до 1000 ex.':b.league+' · '+new Date(b.updated).toLocaleString('ru')
 $('desc20').textContent=levels14[levelIndex14(cur.strict)][2]
 const box=$('list20');box.replaceChildren()
 const fmt=x=>x?'≤ '+x.count+' шт. с зоны '+x.area:'без ограничения'
 let changes=0
 for(const k of new Set([...b.plan.keys(),...a.plan.keys()])){
 const old=a.plan.get(k),next=b.plan.get(k)
 const line=el('div',''),changed=fmt(old)!==fmt(next)
 line.append(icon10(k),el('strong',(next||old).name),el('small',changed?fmt(old)+' → '+fmt(next):fmt(next)))
 if(changed){changes++;line.className='changed20'}
 box.append(line)
 }
 $('stats20').textContent='Ограничений стопки · '+a.plan.size+' → '+b.plan.size+'   /   Изменений · '+changes
 $('conflicts20').textContent=b.exceptions.join(' • ')||'Нет исключений'
 $('except20').textContent='Исключения · '+b.exceptions.length
 if(!box.children.length)box.append(el('p','Нет дополнительных ограничений стопки.'))
 }
 $('plan20').onclick=()=>{
 if(nine.base)return
 const r=rule13(pf())
 $('title20').textContent='Правила и стопки · '+pf()
 options.value=r.strict;$('dynamic20').checked=!!r.auto20
 $('area20').value=r.auto20?.area||65;$('min20').value=r.auto20?.min||1
 preview();dlg.showModal()
 }
 $('compare20').onclick=()=>{
 const p=pf(),before=loot13[p]
 try{loot13[p]=read();window.syncProfile14();$('simOpen').click();if($('sim9').open)$('compare15').click()}
 finally{loot13[p]=before;window.syncProfile14()}
 }
 dlg.oninput=preview
 $('commit20').onclick=()=>{
 preview();if($('commit20').disabled)return
 loot13[pf()]=read();render();update9();dlg.close()
 }
})()
