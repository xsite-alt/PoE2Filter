;(()=>{
 const special={divine:'Divine Orb',regal:'Regal Orb',vaal:'Vaal Orb'}
 const name=k=>special[k]||rawName(k)
 const exact=k=>isItem(k)||Object.hasOwn(special,k)
 const gear={
 weapons:['Оружие','Bows','Crossbows','Daggers','One Hand Maces','One Hand Swords','Quarterstaves','Sceptres','Spears','Staves','Talismans','Traps','Two Hand Maces','Two Hand Swords','Wands'],
 armour:['Броня','Boots','Gloves','Helmets','Body Armours'],
 offhand:['Щиты и вторая рука','Bucklers','Crest Shields','Targes','Tower Shields','Foci','Quivers']}
 const slots36={body:['Нагрудники','Body Armours'],helm:['Шлемы','Helmets'],boots:['Обувь','Boots'],gloves:['Перчатки','Gloves'],ring:['Кольца','Rings'],amulet:['Амулеты','Amulets'],belt:['Пояса','Belts'],shield:['Щиты','Bucklers','Crest Shields','Targes','Tower Shields'],focus:['Фокусы','Foci'],weapon:['Оружие',...gear.weapons.slice(1)]}
 const fields36={level:[100,'Уровень','ItemLevel'],quality:[30,'Качество','Quality'],sockets:[6,'Гнёзда','Sockets'],armour:[9999,'Броня','BaseArmour'],ev:[9999,'Уклонение','BaseEvasion'],es:[9999,'Энергощит','BaseEnergyShield']}
 const allowed36=(id,k)=>['level','quality'].includes(k)||!['belt','ring','amulet'].includes(id)&&(k==='sockets'||id!=='weapon')
 function clean36(v){
 const result={}
 for(const id in slots36){
 const entry=v?.[id];if(!entry)continue
 const o={}
 if(['show','hide','craft'].includes(entry.mode))o.mode=entry.mode
 for(const [key,[max]] of Object.entries(fields36))if(allowed36(id,key)&&Number.isInteger(entry[key])&&entry[key]>0&&entry[key]<=max)o[key]=entry[key]
 if(Object.keys(o).length)result[id]=o
 }
 return result
 }
 function rules36(data){
 const result=[]
 for(const [id,o] of Object.entries(clean36(data))){
 const condition='\n\tClass == '+slots36[id].slice(1).map(n=>'"'+n+'"').join(' ')
 const normal=condition+'\n\tRarity < Unique'
 const hide='\n\tDisableDropSound True'
 if(o.mode==='hide'){result.push('Hide # HB70 slot '+id+normal+hide);continue}
 const checks=Object.entries(fields36).filter(([k])=>o[k])
 if(o.mode!=='craft')for(const [k,[,,field]] of checks)result.push('Hide # HB70 slot '+id+' '+k+normal+'\n\t'+field+' < '+o[k]+hide)
 if(o.mode==='craft'||o.mode==='show'){
 const craft=o.mode==='craft'
 const match=craft?condition+'\n\tRarity Normal'+checks.map(([k,[,,field]])=>'\n\t'+field+' >= '+o[k]).join(''):normal
 result.push(applyLook('Show # HB70 slot '+id+match,{font:38,text:'#fff8df',textA:255,back:'#14201e',backA:244,border:craft?'#77edc6':'#efcb95',borderA:255,...(craft?{beam:'Green',temp:true,symbol:'Diamond',tone:'Green',size:'1'}:{})}))
 }
 }
 return result
 }
 function form36(draft){
 const box=$('slotRows36')
 box.replaceChildren(el('p','«Крафт» выделяет подходящие обычные базы зелёным. Остальные проходят дальше по фильтру. При минимуме 0 для всех полей выделятся все обычные базы слота.'))
 for(const [id,[label]] of Object.entries(slots36)){
 const o=draft[id]??={},line=el('div',''),select=el('select','')
 for(const [v,t] of [['','По базе'],['show','Показать'],['craft','Крафт'],['hide','Скрыть']])select.add(new Option(t,v))
 select.value=o.mode||'';select.ariaLabel=label;line.dataset.slot=id
 line.append(el('strong',label),select)
 for(const [k,[max,text]] of Object.entries(fields36)){
 const l=el('label',text),input=el('input','')
 if(!allowed36(id,k)){line.append(el('span',''));continue}
 Object.assign(input,{type:'number',min:0,max,step:1,value:o[k]||0,name:k})
 input.oninput=()=>o[k]=input.valueAsNumber
 l.append(input);line.append(l)
 }
 select.onchange=()=>{o.mode=select.value;for(const x of line.querySelectorAll('input'))x.disabled=o.mode==='hide'}
 select.onchange();box.append(line)
 }
 }
 const groups={...gear,abyss:['Бездна',/abyss|amanamu|kurgal|ulaman|collarbone|jawbone|cranium| rib$/i],breach:['Разлом',/breach|xoph|tul's|esh's|chayula|uul-netol/i],ritual:['Ритуал',/ritual|omen of/i],delirium:['Делириум',/liquid |delirium|simulacrum/i],expedition:['Экспедиция',/expedition|kalguur|runic |verisium|medved's|olroth's|uhtred's|vorana's/i],souls:['Ядра душ',/soul core/i],runes:['Руны и вставки',7],gems:['Камни',8],essence:['Эссенции',2],catalyst:['Катализаторы',3],currency:['Валюта',1],misc:['Остальное',5]}
 const members={},owner={}
 for(const id in groups)members[id]=[]
 for(const k of keys.filter(exact)){
 const n=name(k),cat=special[k]?1:cat10(k)
 if(cat===6&&!/Tablet$/.test(n))continue
 const id=Object.keys(groups).find(id=>{const m=groups[id][1];return m instanceof RegExp?m.test(n):m===cat})||'misc'
 members[id].push(k);owner[k]=id
 }
 const limits={tier:[5,'Тир', 'UnidentifiedItemTier'],quality:[30,'Качество','Quality'],level:[100,'Ур. предмета','ItemLevel'],sockets:[6,'Гнёзда','Sockets']}
 function clean(input){
 const result={},slots=clean36(input?.slots36)
 if(Object.keys(slots).length)result.slots36=slots
 for(const id in groups){
 const d=input?.[id];if(!d)continue
 const o={}
 if(['show','hide'].includes(d.mode))o.mode=d.mode
 for(const [key,[max]] of Object.entries(limits))if(gear[id]&&Number.isInteger(d[key])&&d[key]>0&&d[key]<=max)o[key]=d[key]
 if(o.mode==='show'&&typeof d.color==='string'&&/^#[a-f0-9]{6}$/i.test(d.color))o.color=d.color
 if(Object.keys(o).length)result[id]=o
 }
 return result
 }
 const protect=(k,d)=>['divine','item11','item6'].includes(k)||d?.expensive(k)||d?.quote(k)?.protect||d?.quote(k)?.rank==='A'
 function mode(p,k,d=window.snapshotMarket20?.(p)){
 const rule=loot13[p]||{}
 if(rule.vis?.[k])return rule.vis[k]
 const v=rule.cats24?.[owner[k]]?.mode
 return v==='hide'&&protect(k,d)?'':v
 }
 function build(p,sound){
 const rule=loot13[p]||{},cat=rule.cats24
 if(!cat)return ''
 const out=rules36(cat.slots36),market=window.snapshotMarket20?.(p)
 for(const [id,o] of Object.entries(cat)){
 if(id==='slots36')continue
 let conditions
 if(gear[id]){
 conditions='\n\tClass == '+gear[id].slice(1).map(x=>'"'+x+'"').join(' ')+'\n\tRarity < Unique'
 for(const [key,[,,field]] of Object.entries(limits)){
 if(!o[key]||o.mode==='hide')continue
 for(const test of key==='tier'?['Magic','Rare'].map(r=>conditions.replace('Rarity < Unique','Rarity '+r+'\n\tIdentified False')):[conditions])out.push('Hide # HB70 '+id+' '+key+test+'\n\t'+field+' < '+o[key]+'\n\tDisableDropSound True')
 }
 }else{
 const target=members[id].filter(k=>!rule.vis?.[k]&&!(o.mode==='hide'&&protect(k,market)))
 if(!target.length)continue
 conditions='\n\tBaseType == '+target.map(k=>'"'+name(k)+'"').join(' ')
 }
 if(!o.mode)continue
 if(o.mode==='hide')out.push('Hide # HB70 '+id+conditions+'\n\tDisableDropSound True')
 else{
 const look={font:37,border:o.color||'#edc589',borderA:255,text:'#fff3dc',back:'#19151a',textA:255,backA:238}
 if(gear[id])out.push(applyLook('Show # HB70 '+id+conditions,look))
 else for(const k of members[id]){
 if(rule.vis?.[k])continue
 const base='Show # HB70 '+id+' '+k+'\n\tBaseType == "'+name(k)+'"'
 const style={...look,...window.drop22.style(p,base,k),...(o.color?{border:o.color}:{}),...styles[k]}
 if(!cfg[k].mute)for(const x of [...(cfg[k].limits||[])].sort((a,b)=>b.n-a.n)){
 const audio=sound(k,[x.id]);if(audio)out.push(applyLook(base,style)+'\n\tStackSize >= '+x.n+'\n\t'+audio)
 }
 const marker=cfg[k].mute||!(cfg[k].a.length||window.tierAudio17?.(p,k))?'':'\n\t@'+k+'@'
 out.push(applyLook(base,style)+marker)
 }
 }
 }
 return out.length?out.join('\n\n')+'\n\n':''
 }
 window.categories24={clean,build,mode,name,exact,members}
 addEventListener('DOMContentLoaded',()=>{
 let draft,p
 const dlg=$('panel24')
 $('categories24').onclick=()=>{
 if(nine.base)return alert('Отключи внешний фильтр для изменения правил.')
 p=$('profile').value;draft=structuredClone(rule13(p).cats24||{})
 $('p24').textContent=p+' · индивидуальная видимость важнее категории. Уникальная экипировка исключена.'
 form36(draft.slots36??={});$('slots36').open=false
 $('rows24').replaceChildren()
 for(const id in groups){
 const o=draft[id]??={},row=el('div',''),title=el('details',''),sel=el('select','')
 title.append(el('summary',groups[id][0]+(gear[id]?'':' · '+members[id].length)),el('small',gear[id]?gear[id].slice(1).join(' · '):members[id].map(name).join(' · ')))
 row.append(title,sel)
 for(const [v,l] of [['','По базе'],['show','Показать'],['hide','Скрыть']])sel.add(new Option(l,v))
 sel.value=o.mode||'';sel.ariaLabel=groups[id][0]
 const color=el('input','');color.type='color';color.title='Цвет рамки при показе';color.value=o.color||'#edc589'
 color.oninput=()=>o.color=color.value;row.append(color)
 const sync=()=>{o.mode=sel.value;color.disabled=o.mode!=='show';for(const input of row.querySelectorAll('input[type=number]'))input.disabled=o.mode==='hide'}
 sel.onchange=sync
 if(gear[id])for(const [key,[max,label]] of Object.entries(limits)){
 const lab=el('label',label),inp=el('input','')
 Object.assign(inp,{type:'number',min:0,max,step:1,value:o[key]||0})
 inp.oninput=()=>o[key]=+inp.value;lab.append(inp);row.append(lab)
 }
 sync();$('rows24').append(row)
 }
 dlg.showModal()
 }
 $('save24').onclick=()=>{
 for(const inp of dlg.querySelectorAll('input'))if(!inp.checkValidity()){if(inp.closest('#slots36'))$('slots36').open=true;inp.reportValidity();return}
 const data=clean(draft)
 if([...Object.values(data),...Object.values(data.slots36||{})].some(d=>d.mode==='hide')&&!confirm('Скрыть выбранные категории в '+p+'? Проверь состав списков.'))return
 if(Object.keys(data).length)rule13(p).cats24=data;else delete rule13(p).cats24
 dlg.close();render();update9()
 }
 $('never24').onclick=()=>{
 const list=[...chosen10].filter(exact)
 if(nine.base||!list.length)return alert('Выбери отдельный предмет во встроенном профиле.')
 const vis=rule13($('profile').value).vis
 for(const k of list)vis[k]='show'
 render();update9();$('msg').textContent='Всегда показывать · '+list.length+' · Ctrl+Z для отмены'
 }
 $('hidden24').onclick=()=>{
 try{
 const rules=previewFilter11().split(/(?=^(?:Show|Hide|Minimal|Import)\b)/m).filter(b=>/^Hide\b/.test(b))
 const draw=()=>{
 const q=$('hideQuery24').value.toLowerCase().trim(),box=$('hideList24');box.replaceChildren()
 for(const b of rules){
 if(!b.toLowerCase().includes(q))continue
 const info=el('details',''),lines=b.trim().split(/\r?\n/)
 info.append(el('summary',lines[0].slice(0,100)+' · '+(lines.find(l=>/BaseType|Class/.test(l))||'').trim().slice(0,88)),el('pre',b.trim()))
 box.append(info)
 }
 $('hideCount24').textContent='Правила Hide · '+box.childElementCount+' / '+rules.length
 }
 $('hideQuery24').value='';$('hideQuery24').oninput=draw;draw();$('hiddenRules24').showModal()
 }catch(e){alert(e.message)}
 }
 })
})()
