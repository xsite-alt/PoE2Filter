const hb16=(()=>{
 const special={divine:'Divine Orb',vaal:'Vaal Orb',regal:'Regal Orb'}
 const name=k=>special[k]||rawName(k)
 const ids=keys.filter(k=>special[k]||isItem(k)&&![6].includes(cat10(k))&&!/^Uncut /.test(name(k)))
 const ranks=['S+','S','A','B','C','D'],colors=['#ffe8a6','#ff9388','#ffcb79','#8fe2cb','#8ebff5','#b2afbf']
 const norm=x=>x.toLowerCase().replace(/[’']/g,'').replace(/\s+/g,' ').trim()
 const byLabel=new Map(ids.map(k=>[norm(name(k)),k]))
 const valid=v=>Number.isFinite(v)&&v>0&&v<=1e12
 const defaults=[1000,100,20,5,1],fresh=()=>({cuts:defaults.slice(),min:0,looks:{},manual:{},fixed:{},rows:{},league:'',updated:''})
 const tier=(d,k,v)=>d.fixed[k]||ranks[d.cuts.filter(x=>v<x).length]
 const format=v=>v>=.000001?Number(v.toPrecision(4)).toLocaleString('ru',{maximumFractionDigits:8}):'<0,000001'
 let state={},draft,market,sorted=false,drag
 function clean(input){
 const result={}
 for(const p of Object.keys(D.files)){
 const d=input?.[p];if(!d)continue
 const out=fresh();out.looks=sanitize17(d.looks)
 if(Array.isArray(d.cuts)&&[4,5].includes(d.cuts.length)&&d.cuts.every((x,i)=>valid(x)&&(!i||x<d.cuts[i-1])))out.cuts=d.cuts.length===4?[Math.max(1000,d.cuts[0]*2),...d.cuts]:[...d.cuts]
 out.spikes=Array.isArray(d.spikes)?ids.filter(k=>d.spikes.includes(k)):[]
 out.min=valid(d.min)?d.min:0
 for(const k of ids){
 if(valid(d.manual?.[k]))out.manual[k]=d.manual[k]
 if(ranks.includes(d.fixed?.[k]))out.fixed[k]=d.fixed[k]
 if(valid(d.rows?.[k]))out.rows[k]=d.rows[k]
 }
 out.league=String(d.league||'').slice(0,90);out.updated=String(d.updated||'').slice(0,45)
 result[p]=out
 }
 return result
 }
 function decode(data){
 if(data?.unit!=='ex'||!data.league||!Number.isFinite(Date.parse(data.updated)))throw Error('Проверь лигу, дату и единицу ex.')
 const rows={}
 for(const [label,v] of Object.entries(data.prices||{})){
 const k=byLabel.get(norm(label));if(k&&valid(v))rows[k]=v
 }
 if(!Object.keys(rows).length)throw Error('Нет совпадений с каталогом.')
 return {rows,updated:data.updated,league:String(data.league).slice(0,90),missing:Array.isArray(data.missing)?data.missing.length:0}
 }
 const profile=()=>$('profile').value
 const aged=d=>Date.parse(d.updated)>Date.now()+300000||!Date.parse(d.updated)||Date.now()-Date.parse(d.updated)>86400000
 const source18=d=>d?.league?d:market
 const price=(d,k)=>d?.manual[k]??d?.rows[k]
 function decision(d,k){
 if(!d)return null
 const v=price(d,k)
 if(!v&&!d.fixed[k])return null
 const rank=tier(d,k,v),i=ranks.indexOf(rank)
 const protect=d.spikes?.includes(k)||['divine','item11','item6'].includes(k)||i<=1||v>=d.cuts[1]
 const below=v&&v<d.min&&!protect
 const {sound,...look}=d.looks?.[rank]||{}
 return {rank,v,color:look.border||colors[i],protect,hide:!!below,style:{border:colors[i],borderA:255,font:[45,45,42,38,34,30][i],...look}}
 }
 window.marketLook22=(p,k)=>{
 const d=state[p],a=decision(d,k)
 return a&&{rank:a.rank,look:d.looks?.[a.rank]}
 }
 window.snapshotMarket20=p=>{
 const d=state[p]
 if(!d)return null
 return {expensive:k=>d.rows[k]>=d.cuts[2]||d.manual[k]>=d.cuts[2],ids,name,league:d.league,updated:d.updated,stale:aged(d),min:d.min,quote:k=>{
 const a=decision(d,k)
 return a&&{...a,fixed:d.fixed[k],sound:d.looks?.[a.rank]?.sound}
 }}
 }
 function rules(p){
 const d=state[p],out=[]
 if(!d)return ''
 for(const k of ids){
 const a=decision(d,k)
 if(!a?.hide||d.fixed[k]||a.rank==='A'||d.looks?.[a.rank]?.sound||cfg[k].mute||loot13[p]?.vis?.[k]||cfg[k].a.length||cfg[k].limits?.length||Object.keys(styles[k]||{}).length)continue
 const n=Math.min(99999,Math.ceil(d.min/a.v-1e-9)-1)
 if(n>=1)out.push('Hide # HB70 market '+k+'\n\tBaseType == "'+name(k)+'"\n\tStackSize <= '+n+'\n\tDisableDropSound True')
 }
 return out.length?out.join('\n\n')+'\n\n':''
 }
 function decorate(b,k){
 const d=state[profile()],v=price(d,k)??source18(d)?.rows[k],a=decision(d,k)
 if(!v&&!a)return
 const tag=el('small',[a?.rank,v?display17(v,source18(d)):''].filter(Boolean).join(' · '))
 tag.className='quote16';tag.style.color=a?.color||'var(--gold)';b.append(tag)
 tag.title=d?.manual[k]?'Вручную':(d?.rows[k]?d:market)?.league||'Своя отметка'
 }
 function recalc(){
 const list=[...document.querySelectorAll('#cuts16 input')].map((x,i)=>{const a=[...draft.cuts,draft.min][i],r=rate18(draft,unit30);return x.valueAsNumber===Number((a/r).toPrecision(12))?a:Number((x.valueAsNumber*r).toPrecision(13))})
 const ok=list.slice(0,5).every((v,i)=>valid(v)&&(!i||v<list[i-1]))&&(list[5]===0||valid(list[5]))
 $('apply16').disabled=!ok||!!nine.base
 $('error16').textContent=nine.base?'Для изменения фильтра отключи импортированную базу.':ok?'':'Укажи убывающие пороги S+ > S > A > B > C > 0 и минимум от нуля.'
 if(ok){draft.cuts=list.slice(0,5);draft.min=list[5]}
 draw()
 }
 function sync(){
 suggest30=null;fields30();recalc()
 }
 function draw(){
 status30()
 const day24=prior24(draft,1),week24=prior24(draft,7)
 const q=norm($('q16').value),filter=$('filter16').value
 const all=ids.map(k=>({k,a:decision(draft,k)}))
 let hidden=0,conflicts=0,known=0
 for(const x of all){
 const {k,a}=x;if(!a){if(risk24(draft,k)){conflicts++;x.warn=true}continue}
 if(a.v)known++
 const vis=loot13[profile()]?.vis?.[k]
 const exempt=!!(draft.fixed[k]||a.rank==='A'||draft.looks?.[a.rank]?.sound||cfg[k].mute||vis||cfg[k].a.length||cfg[k].limits?.length||Object.keys(styles[k]||{}).length)
 x.hide=a.hide&&!exempt
 if(x.hide)hidden++
 if(risk24(draft,k)){conflicts++;x.warn=true}
 x.exempt=exempt&&a.hide
 }
 $('summary16').textContent=known+' с ценой · '+hidden+' с ограничением стопки · '+(ids.length-known)+' без цены'+(conflicts?' · вручную скрыто ценных: '+conflicts:'')
 const source=draft.league?draft.league+' · '+new Date(draft.updated).toLocaleString('ru')+(aged(draft)?' · старше суток':''):'Ручная настройка'
 $('source16').textContent=profile()+' / '+source
 const board=$('board16');board.replaceChildren()
 for(const [i,r] of ranks.entries()){
 const zone=el('button',''),group=all.filter(x=>x.a?.rank===r)
 zone.style.setProperty('--tier',draft.looks[r]?.border||colors[i]);zone.append(el('strong',r),el('span',String(group.length)),el('small',(i<5?tx30('от ','from '):tx30('ниже ','below '))+display17(draft.cuts[Math.min(i,4)],draft,unit30)))
 zone.classList.toggle('chosen16',filter===r)
 zone.onclick=()=>{$('filter16').value=filter===r?'':r;draw()}
 zone.ondragover=e=>{if(drag){e.preventDefault();zone.classList.add('over16')}}
 zone.ondragleave=()=>zone.classList.remove('over16')
 zone.ondrop=e=>{e.preventDefault();if(drag){draft.fixed[drag]=r;drag=null;draw()}}
 board.append(zone)
 }
 let shown=all.filter(({k,a,warn,hide})=>(!filter||filter===a?.rank||filter==='unpriced'&&!a?.v||filter==='hide'&&hide||filter==='conflict'&&warn)&&norm(name(k)+' '+label10(k)).includes(q))
 shown.sort((x,y)=>(y.a?.v||0)-(x.a?.v||0)||name(x.k).localeCompare(name(y.k)))
 const box=$('rows16'),pos=box.scrollTop;box.replaceChildren()
 function append(offset){
 for(const {k,a,hide,warn,exempt} of shown.slice(offset,offset+45)){
 const row=el('div','');row.className='line16';row.draggable=true
 row.ondragstart=e=>{drag=k;e.dataTransfer.setData('text/plain',name(k))};row.ondragend=()=>{drag=null}
 const title=el('button','');title.title='История цены';title.onclick=()=>chart17(k);title.append(el('strong',name(k)),el('small',warn?'Скрыто вручную':hide?'Скрыть стопки до '+Math.min(99999,Math.ceil(draft.min/a.v-1e-9)-1)+' шт.':exempt?'Свои настройки':draft.manual[k]?'Своя цена':draft.rows[k]?'poe.ninja':'Без котировки'))
 if(a?.v)title.lastChild.textContent+=' · '+display17(a.v,draft)
 if(a?.v){const sub=title.lastChild;sub.append(' · 24ч ',percent24(trend24(draft,day24,k)),' · 7д ',percent24(trend24(draft,week24,k)))}
 if(hide||warn)title.className='warn16'
 const input=el('input','');input.type='number';input.step='any';input.min='0';input.placeholder=draft.rows[k]?String(+draft.rows[k].toPrecision(5)):'—';input.value=draft.manual[k]??'';input.title='Своя цена за штуку в ex. Очисти для возврата к рынку.';input.setAttribute('aria-label',name(k)+' ex')
 input.onchange=()=>{if(!input.value)delete draft.manual[k];else if(valid(input.valueAsNumber))draft.manual[k]=input.valueAsNumber;else{input.value=draft.manual[k]??'';return}draw()}
 const sel=el('select','');sel.add(new Option('Авто'+(a&&!draft.fixed[k]?' · '+a.rank:''),''));for(const r of ranks)sel.add(new Option(r,r))
 sel.value=draft.fixed[k]||'';sel.title='Закрепить тир';sel.style.color=a?.color||'var(--dim)'
 sel.onchange=()=>{if(sel.value)draft.fixed[k]=sel.value;else delete draft.fixed[k];draw()}
 row.append(icon10(k),title,input,sel);box.append(row)
 }
 if(shown.length>offset+45){const next=el('button','Ещё · '+(shown.length-offset-45));next.onclick=()=>{next.remove();append(offset+45)};box.append(next)}
 }
 if(!shown.length)box.append(el('p','Нет совпадений. Попробуй другую категорию или название.'))
 append(0);box.scrollTop=pos
 }
 const repo16='xsite-alt/PoE2Filter'
 const sources16=[
 ['Raw','https://raw.githubusercontent.com/'+repo16+'/refs/heads/hb-market/prices.json'],
 ['GitHub API','https://api.github.com/repos/'+repo16+'/contents/prices.json?ref=hb-market'],
 ['Сайт','assets/market/prices.json']
 ]
 let generation=0
 function receive(data,source='JSON'){
 const next=decode(data)
 cache24(data);market=markets24.get(next.league)||next
 if(Date.parse(next.updated)>=Date.parse(market.updated))write10('hb16.latest',data)
 document.dispatchEvent(new Event('rates41'))
 if($('market16').open){leagues24();market=markets24.get($('league24').value)||next}
 $('network16').textContent=source+' · '+market.league+' · '+Object.keys(market.rows).length+' цен'+(market.missing?' · нет категорий: '+market.missing:'')+(Date.parse(market.updated)>Date.now()+300000?' · проверь часы ПК':'')
 if($('market16').open&&draft&&!draft.league&&!Object.keys(draft.rows).length){Object.assign(draft,structuredClone(market));spikes30(draft);sync();leagues24();loadHistory24()}
 newSide()
 }
 async function read16(title,url){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8500)
 try{
 const r=await fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-store',headers:title==='GitHub API'?{Accept:'application/vnd.github.raw+json'}:{}})
 if(!r.ok)throw Error('HTTP '+r.status)
 let txt=await r.text()
 if(txt.trimStart().startsWith('<'))throw Error('HTML вместо JSON')
 let data=JSON.parse(txt.replace(/^\uFEFF/,''))
 if(data?.encoding==='base64'&&typeof data.content==='string'){
 const bytes=Uint8Array.from(atob(data.content),c=>c.charCodeAt(0))
 data=JSON.parse(new TextDecoder().decode(bytes))
 }
 decode(data)
 return data
 }finally{clearTimeout(timer)}
 }
 async function refresh(){
 const ticket=++generation,failed=[]
 const status=$('network16')
 $('refresh16').disabled=true;status.textContent='Загрузка цен'
 try{
 for(const [title,url] of sources16){
 let data
 try{
 data=await read16(title,title==='Raw'?url+'?v='+Math.floor(Date.now()/60000):url)
 if(title==='Raw'&&Date.now()-Date.parse(data.updated)>18*60000){
 try{const newer=await read16(...sources16[1]);if(Date.parse(newer.updated)>Date.parse(data.updated))data=newer}catch{}
 }
 }catch(e){
 const why=e.name==='AbortError'?'таймаут':e.name==='SyntaxError'?'ошибка JSON':e.message
 failed.push(title+' — '+why)
 if(ticket!==generation)return
 continue
 }
 if(ticket!==generation)return
 try{receive(data,title);if(data.exchange100)window.dispatchEvent(new CustomEvent('pairs100',{detail:data.exchange100}));return true}catch(e){status.textContent='Снимок получен, ошибка отображения · '+e.message}
 return
 }
 if(ticket===generation)status.textContent=failed.join(' / ')+(market?' · есть кеш':'')
 }finally{if(ticket===generation)$('refresh16').disabled=false}
 }
 const beams17=['—','Red','Orange','Yellow','Purple','Cyan','Blue','Green','White','Brown','Pink','Grey']
 function sanitize17(looks){
 const out={}
 for(const r of ranks){
 const v=looks?.[r];if(!v)continue
 const o={}
 for(const c of ['text','border','back'])if(typeof v[c]==='string'&&/^#[\da-f]{6}$/i.test(v[c]))o[c]=v[c]
 if(Number.isInteger(v.font)&&v.font>=18&&v.font<=45)o.font=v.font
 if(beams17.includes(v.beam))o.beam=v.beam
 if(typeof v.sound==='string'&&/^\w{1,128}$/.test(v.sound))o.sound=v.sound
 if(Object.keys(o).length)out[r]=o
 }
 return out
 }
 window.tierAudio17=(p,k)=>{
 const d=state[p],id=d?.looks?.[decision(d,k)?.rank]?.sound
 return id&&Object.hasOwn(D.a,id)&&allowed(id)?id:''
 }
 let history17=[],unit17='ex'
 function remember17(d){
 if(!d)return
 history17=history17.filter(x=>x.league!==d.league||Date.parse(x.updated)!==Date.parse(d.updated))
 history17.push({updated:d.updated,league:d.league,rows:d.rows})
 history17.sort((x,y)=>Date.parse(x.updated)-Date.parse(y.updated))
 history17=history17.slice(-100)
 write10('hb17.history',history17.slice(-48))
 }
 const units18=['ex','chaos','div']
 const rate18=(d,u)=>u==='ex'?1:d?.rows?.[u==='div'?'divine':'item5']
 function display17(v,d,u=unit17){
 if(!v)return 'Без цены'
 const rate=rate18(d,u)
 return valid(rate)?format(v/rate)+' '+u:'— '+u
 }
 function estimate18(box,v,d){
 box.replaceChildren()
 for(const [i,u] of units18.entries()){
 const chip=el('span',''),key=['item6','item5','divine'][i]
 chip.append(icon10(key),el('strong',v?display17(v,d,u):'— '+u))
 chip.title=!v?'Нет котировки':!valid(rate18(d,u))?'Нет курса в снимке':['Exalted Orb','Chaos Orb','Divine Orb'][i]
 box.append(chip)
 }
 }
 window.rates41=()=>{const d=state[profile()],src=source18(d);if(!src?.updated)return null;return {title:[src.league,new Date(src.updated).toLocaleString(),aged(src)?"Снимок устарел":""].filter(Boolean).join(" · "),price:k=>display17(price(d,k)??src.rows[k],src,"ex")}}
 window.showValue18=k=>{
 const box=$('value18'),d=state[profile()],v=price(d,k)
 box.hidden=!byLabel.has(norm(name(k)))||!(v||source18(d)?.rows[k])
 if(!box.hidden){
 const src=source18(d)
 estimate18(box,v||src?.rows[k],src)
 box.title=(d?.manual[k]?'Своя цена · ':'')+(src?.league||'Нет снимка')
 }
 }
 function coverage18(){
 const box=$('coverageBody18'),items=Object.keys(catalog13)
 box.replaceChildren()
 const unpriced=ids.filter(k=>!price(draft,k)).map(name)
 const absent=items.filter(n=>!hbArt151[n])
 const local=items.filter(n=>window.localArt18[n]||hbArt151[n]?.startsWith('assets/')).length
 box.append(el('p','Экономика · '+(ids.length-unpriced.length)+' из '+ids.length+' с ценой'),el('p','Экипировка, руны и камни · '+local+' локально · '+(items.length-absent.length-local)+' по ссылке'))
 for(const [title,list] of [['Без цены',unpriced],['Нет ссылки на изображение',absent],['Ошибка загрузки в этом сеансе',[...window.failedArt18]]]){
 const section=el('details','')
 section.append(el('summary',title+' · '+list.length),el('p',list.join(' · ')||'Нет пропусков'))
 box.append(section)
 }
 $('coverage18').showModal()
 }
 function chart17(k){
 $('name17').textContent=name(k)
 const d=draft,v=price(d,k),league=d.league
 const data=history17.filter(x=>x.league===league&&valid(x.rows[k])&&(valid(rate18(x,unit17))))
 estimate18($('estimate18'),v,d)
 const date=x=>new Date(x.updated).toLocaleString('ru')
 $('price17').textContent=[league||'Снимок не выбран',v?display17(v,d):'',d.manual[k]?'Своя цена':'',d.rows[k]?'Рынок · '+display17(d.rows[k],d)+' · '+date(d):league?'В снимке нет подходящей цены. Проверь название и доступность категории.':'Обнови рынок и нажми «Взять цены».',!valid(rate18(d,unit17))?'Курс отсутствует в этом снимке.':''].filter(Boolean).join(' · ')
 const canvas=$('graph17');canvas.hidden=data.length<2
 $('dates17').textContent=data.length?[date(data[0]),data.length>1?date(data.at(-1)):''].filter(Boolean).join(' — '):''
 $('note17').textContent=(data.length<2?'Для графика нужны два снимка с котировкой в '+unit17+'. ':data.length+' котировок в '+unit17+'. ')+'История из GitHub и этого браузера. Ручные цены не учитываются.'
 if(data.length>1){
 const ctx=canvas.getContext('2d'),values=data.map(x=>x.rows[k]/rate18(x,unit17)),min=Math.min(...values),max=Math.max(...values)
 const start=Date.parse(data[0].updated),span=Date.parse(data.at(-1).updated)-start
 ctx.clearRect(0,0,900,300);ctx.font='22px system-ui';ctx.fillStyle='#c7c3ba'
 ctx.fillText(format(max),8,34);if(max!==min)ctx.fillText(format(min),8,280)
 ctx.strokeStyle='#56534e';ctx.lineWidth=1
 for(const y of [26,150,274]){ctx.beginPath();ctx.moveTo(155,y);ctx.lineTo(880,y);ctx.stroke()}
 ctx.strokeStyle=ctx.fillStyle='#edbd79';ctx.lineWidth=4
 let prev
 values.forEach((v,i)=>{
 const x=155+720*(Date.parse(data[i].updated)-start)/span,y=max===min?150:274-248*(v-min)/(max-min)
 if(prev){ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(x,y);ctx.stroke()}
 ctx.beginPath();ctx.arc(x,y,6,0,2*Math.PI);ctx.fill();prev=[x,y]
 })
 }
 $('chart17').showModal()
 }
 function setup17(){
 const cached=read10('hb17.history',[])
 if(Array.isArray(cached))history17=cached.slice(-100).filter(x=>x?.rows&&Number.isFinite(Date.parse(x.updated)))
 remember17(market)
 const saved=read10('hb17.unit','ex')
 unit17=$('unit17').value=$('currency18').value=units18.includes(saved)?saved:'ex'
 $('report18').onclick=coverage18
 $('currency18').onchange=$('unit17').onchange=e=>{
 unit17=$('unit17').value=$('currency18').value=e.target.value
 write10('hb17.unit',unit17)
 if(draft&&$('market16').open)draw()
 newSide()
 }
 const rank=$('rank17'),audio=$('audio17'),dialog=$('tier17')
 let working,player
 for(const r of ranks)rank.add(new Option('Тир '+r,r))
 for(const b of beams17)$('beam17').add(new Option(b==='—'?'Без луча':b,b))
 const fields=['border','text','back','font','beam']
 function paint(){
 for(const c of fields)$(c+'17').parentNode.classList.toggle('changed17',Object.hasOwn(working[rank.value]||{},c))
 const s=$('sample17')
 s.textContent='Тир '+rank.value+' · Divine Orb'
 s.style.cssText='color:'+$('text17').value+';background:'+$('back17').value+';border-color:'+$('border17').value+';font-size:'+Math.min(32,Math.max(13,$('font17').value*.68))+'px'
 s.parentNode.style.setProperty('--ray17',$('beam17').value==='—'?'transparent':$('beam17').value)
 $('listen17').disabled=!audio.value||!allowed(audio.value)||!Object.hasOwn(D.a,audio.value)
 }
 function fill(){
 player?.pause()
 const r=rank.value,i=ranks.indexOf(r),o={border:colors[i],text:'#ffffff',back:'#141416',font:[45,45,42,38,34,30][i],beam:'—',...working[r]}
 for(const c of fields)$(c+'17').value=o[c]
 audio.value=o.sound||'';paint()
 }
 rank.onchange=fill
 for(const c of [...fields,'sound']){
 const input=c==='sound'?audio:$(c+'17')
 input.oninput=input.onchange=()=>{
 if(!input.checkValidity()||c==='font'&&!input.value)return
 const o=working[rank.value]??={}
 o[c]=c==='font'?+input.value:input.value
 if(c==='sound')player?.pause()
 paint()
 }
 }
 $('looks17').onclick=()=>{
 working=structuredClone(draft.looks);audio.replaceChildren(new Option('Звук по умолчанию',''))
 for(const id of Object.keys(D.m).filter(allowed))audio.add(new Option(label9(id),id))
 rank.value='S';fill();dialog.showModal()
 }
 $('restore17').onclick=()=>{delete working[rank.value];fill()}
 $('listen17').onclick=()=>{player?.pause();player=new Audio(media12(audio.value));player.play().catch(()=>{})}
 dialog.onclose=()=>player?.pause()
 $('font17').required=true
 $('save17').onclick=()=>{if(!$('font17').reportValidity())return;draft.looks=sanitize17(working);draw();dialog.close()}
 }
 const tx30=(ru,en)=>en10()?en:ru
 let unit30='ex',suggest30=null
 function fields30(){
 const rate=rate18(draft,unit30)
 if(!valid(rate))unit30='ex'
 const select=$('currency30')
 for(const opt of select.options)opt.disabled=!valid(rate18(draft,opt.value))
 select.value=unit30
 const r=rate18(draft,unit30)
 document.querySelectorAll('#cuts16 input').forEach((x,i)=>x.value=Number(([...draft.cuts,draft.min][i]/r).toPrecision(12)))
 }
 function spikes30(d){
 const old=prior24(d,1)
 if(!old)return
 d.spikes=ids.filter(k=>valid(old.rows[k])&&d.rows[k]>=1.5*old.rows[k])
 }
 function report30(){
 const d=draft,base=state[profile()]
 const prev=base?.league===d.league&&base.updated!==d.updated&&Date.parse(base.updated)<Date.parse(d.updated)?base:prior24(d,1)
 const rows=$('diff30');rows.replaceChildren()
 const bucket=v=>ranks[d.cuts.filter(c=>v<c).length]
 let changes=0,up=0,down=0
 const events=[]
 if(prev)for(const k of ids){
 const a=prev.rows[k],b=d.rows[k]
 if(a===b)continue
 const v=a&&b?100*(b/a-1):null
 if(v>0)up++
 if(v<0)down++
 const moved=a&&b&&bucket(a)!==bucket(b)
 if(moved)changes++
 events.push({k,a,b,v,moved})
 }
 events.sort((a,b)=>Math.abs(b.v||0)-Math.abs(a.v||0))
 for(const {k,a,b,v,moved} of events){
 const row=el('div','')
 row.append(el('strong',name(k)),el('span',(a?format(a):'—')+' → '+(b?format(b):'—')+' ex'),percent24(v),el('b',moved?bucket(a)+' → '+bucket(b):!a?tx30('Новая','New'):!b?tx30('Нет цены','Missing'):''))
 rows.append(row)
 }
 $('info30').textContent=prev?new Date(prev.updated).toLocaleString()+' · ↑ '+up+' · ↓ '+down+' · '+tx30('Сменили тир','Tier changes')+' '+changes:tx30('Нет предыдущего снимка этой лиги','No previous snapshot for this league')
 $('protected30').textContent=(d.spikes||[]).map(name).join(' · ')||'—'
 }
 function status30(){
 const d=draft,stale=d.league&&aged(d),campaign=profile()==='Campaign'
 const i=campaign?1:!d.min?2:d.min<1?3:d.min<5?4:5
 const recommendation=levels14[i]
 $('advice30').textContent=tx30('Совет','Suggested')+' · '+recommendation[1]
 $('advice30').title=tx30('По профилю и минимальной цене стопки. Нажми для выбора.','Based on profile and minimum stack price. Click to select.')
 $('advice30').setAttribute('aria-pressed',String(!!suggest30))
 $('stale30').dataset.old=String(!!stale)
 $('stale30').textContent=stale?tx30('Цены устарели или дата неверна','Stale prices or invalid date'):d.league?new Date(d.updated).toLocaleString():''
 $('shield30').textContent=tx30('Защита','Protected')+' · '+(d.spikes?.length||(prior24(d,1)?0:'—'))
 $('advice30').onclick=()=>{suggest30=suggest30?null:recommendation[0];status30()}
 $('advice30').disabled=!!nine.base
 $('adviceNote30').textContent=suggest30?tx30('После применения','On apply')+' · '+recommendation[1]+' · '+text12(recommendation[2]):''
 }
 function setup30(){
 $('currency30').onchange=e=>{unit30=e.target.value;fields30();$('error16').textContent='';$('apply16').disabled=!!nine.base;draw()}
 $('report30').onclick=$('shield30').onclick=()=>{report30();$('delta30').showModal()}
 }
 const markets24=new Map(),archive24=new Map()
 function cache24(data){
 for(const pack of [data,...(Array.isArray(data?.leagues)?data.leagues.slice(0,8):[])]){
 try{
 const d=decode(pack)
 remember17(d)
 const old=markets24.get(d.league)
 if(!old||Date.parse(old.updated)<=Date.parse(d.updated))markets24.set(d.league,d)
 }catch{}
 }
 }
 function leagues24(){
 const sel=$('league24')
 sel.replaceChildren()
 if(draft.league&&!markets24.has(draft.league))sel.add(new Option(draft.league,draft.league))
 for(const k of markets24.keys())sel.add(new Option(k,k))
 if(!sel.options.length)sel.add(new Option('Нет снимка',''))
 sel.value=draft.league||market?.league||sel.options[0]?.value
 sel.disabled=sel.options.length<2
 $('use16').disabled=!markets24.has(sel.value)
 }
 function prior24(d,days){
 const target=Date.parse(d.updated)-days*86400000
 return [...archive24.values(),...history17].filter(x=>x.league===d.league&&Math.abs(Date.parse(x.updated)-target)<=3*3600000).sort((a,b)=>Math.abs(Date.parse(a.updated)-target)-Math.abs(Date.parse(b.updated)-target))[0]
 }
 function trend24(d,old,k){
 if(!valid(d.rows[k])||!valid(old?.rows[k]))return null
 const v=d.rows[k]/rate18(d,unit17),prev=old.rows[k]/rate18(old,unit17)
 return valid(v)&&valid(prev)?(v/prev-1)*100:null
 }
 function percent24(n){
 const badge=el('span',n===null?'—':(n>0?'+':'')+Number(n.toFixed(1)).toLocaleString('ru')+'%')
 badge.className=n>0?'up24':n<0?'down24':'flat24'
 return badge
 }
 function risk24(d,k){
 const a=decision(d,k)
 return (['divine','item6','item11'].includes(k)||a?.protect||a?.rank==='A'||d?.rows[k]>=d?.cuts[2]||d?.manual[k]>=d?.cuts[2])&&loot13[profile()]?.vis?.[k]==='hide'
 }
 function movement24(){
 const period=+$('period24').value,old=prior24(draft,period),box=$('changes24')
 const direction=$('direction24').value
 const list=[]
 for(const k of ids){
 const delta=trend24(draft,old,k),risk=risk24(draft,k)
 const before=old?.rows[k],after=draft.rows[k]
 const rank=v=>ranks[draft.cuts.filter(c=>v<c).length]
 const changed=before&&after&&rank(before)!==rank(after)
 if(direction==='risk'?!risk:direction==='tier'?!changed:direction==='up'?!(delta>0):!(delta<0))continue
 list.push({k,delta,risk,changed,prev:before&&rank(before),next:after&&rank(after)})
 }
 list.sort((a,b)=>direction==='risk'?(draft.rows[b.k]||0)-(draft.rows[a.k]||0):Math.abs(b.delta)-Math.abs(a.delta))
 $('summary24').textContent=[draft.league||'Нет лиги',old?'Сравнение с '+new Date(old.updated).toLocaleString('ru'):'За выбранный период нет снимка (допуск 3 часа)',list.length+' позиций'].join(' · ')
 box.replaceChildren()
 for(const {k,delta,risk,changed,prev,next} of list){
 const row=el('div',''),detail=el('button',name(k))
 detail.onclick=()=>chart17(k)
 const badges=el('small',risk?'Скрыто вручную':changed?prev+' → '+next+(draft.fixed[k]||draft.manual[k]?' · своё':' · авто'):'')
 row.append(icon10(k),detail,el('span',display17(draft.rows[k],draft)),percent24(delta),badges)
 box.append(row)
 }
 }
 const inFlight24=new Map()
 async function historical24(date){
 const key=Math.floor(date/3600000)
 if(!inFlight24.has(key))inFlight24.set(key,(async()=>{
 const r=await fetch('https://api.github.com/repos/'+repo16+'/commits?sha=hb-market&path=prices.json&per_page=1&until='+encodeURIComponent(new Date(date).toISOString()),{credentials:'omit',signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error('GitHub HTTP '+r.status)
 const sha=(await r.json())[0]?.sha
 if(!sha||!/^[a-f0-9]{40}$/.test(sha))return
 const data=await read16('Raw','https://raw.githubusercontent.com/'+repo16+'/'+sha+'/prices.json')
 for(const obj of [data,...(data.leagues||[])]){const snap=decode(obj);archive24.set(snap.league+'|'+key,snap);remember17(snap)}
 })().catch(e=>{inFlight24.delete(key);throw e}))
 return inFlight24.get(key)
 }
 async function loadHistory24(){
 if(!draft?.updated)return
 const d=draft,stamp=d.updated,league=d.league,dates=[1,7].filter(day=>!prior24(d,day)).map(day=>Date.parse(d.updated)-day*86400000+900000)
 if(!dates.length){$('historyStatus24').textContent='';return}
 $('historyStatus24').textContent='Загрузка истории…'
 const res=await Promise.allSettled(dates.map(historical24))
 if(draft!==d||stamp!==d.updated||league!==d.league||!$('market16').open)return
 spikes30(d);status30()
 $('historyStatus24').textContent=res.some(x=>x.status==='rejected')?'История GitHub недоступна. Показаны локальные данные.':''
 if($('trends24').open)movement24()
 if($('delta30').open)report30()
 if(!$('rows16').contains(document.activeElement))draw()
 }
 function use24(){
 const next=markets24.get($('league24').value)
 if(!next)return
 market=next
 Object.assign(draft,structuredClone(next),{spikes:[]});spikes30(draft)
 $('network16').textContent=next.league+' · '+new Date(next.updated).toLocaleString('ru')+' · '+Object.keys(next.rows).length+' цен'
 sync();loadHistory24()
 }
 function setup24(){
 cache24(read10('hb16.latest',null))
 for(const x of history17)if(!markets24.has(x.league)||Date.parse(x.updated)>Date.parse(markets24.get(x.league).updated))markets24.set(x.league,x)
 $('league24').onchange=use24
 $('period24').onchange=$('direction24').onchange=movement24
 $('openTrends24').onclick=()=>{
 $('direction24').value=ids.some(k=>risk24(draft,k))?'risk':'up'
 movement24();$('trends24').showModal();loadHistory24()
 }
 }
 window.exchange42={ids,name,aged,refresh,receive,historical24,markets:markets24,history:()=>history17,latest:()=>market}
 function init(){
 $('refresh16').textContent='Обновить цены'
 $('network16').style.cssText='flex:1 1 240px;white-space:normal;overflow-wrap:anywhere'
 try{market=decode(read10('hb16.latest',null))}catch{}
 setup17();setup24();setup30()
 $('open16').onclick=()=>{
 draft=structuredClone(state[profile()]||fresh());$('q16').value='';$('filter16').value='';$('use16').disabled=!market
 if(!state[profile()]&&market)Object.assign(draft,structuredClone(market))
 $('network16').textContent=market?'В кеше · '+market.league+' · '+new Date(market.updated).toLocaleString('ru'):'Можно задать цены вручную.'
 spikes30(draft);leagues24();$('market16').showModal();sync();loadHistory24();$('rows16').scrollTop=0
 if(!market||Date.now()-Date.parse(market.updated)>900000){if(!$('refresh16').disabled)refresh()}
 }
 $('use16').onclick=use24
 $('refresh16').onclick=refresh
 $('file16').onchange=async e=>{try{const f=e.target.files[0];if(!f||f.size>3000000)throw Error('Нужен JSON до 3 МБ');const obj=JSON.parse(await f.text());decode(obj);generation++;$('refresh16').disabled=false;receive(obj);$('league24').value=obj.league;use24()}catch(err){$('network16').textContent=err.message}finally{e.target.value=''}}
 $('cuts16').oninput=()=>{suggest30=null;recalc()}
 $('q16').oninput=$('filter16').onchange=()=>{draw();$('rows16').scrollTop=0}
 $('reset16').onclick=()=>{draft=fresh();leagues24();sync()}
 $('apply16').onclick=()=>{
 if(nine.base)return
 if(draft.min&&aged(draft)&&draft.league&&!confirm('Снимок старше суток. Применить порог скрытия?'))return
 if(draft.min&&!confirm(tx30('Скрывать стопки дешевле '+draft.min+' ex в профиле '+profile()+'? Ручные настройки имеют приоритет.','Hide stacks below '+draft.min+' ex in '+profile()+'? Manual settings take priority.')))return
 const risky=ids.filter(k=>risk24(draft,k))
 if(risky.length&&!confirm('Вручную скрыты ценные предметы — '+risky.map(name).join(', ')+'. Применить снимок?'))return
 if(suggest30)rule13(profile()).strict=suggest30
 state[profile()]=draft;syncProfile14();draft=null;render();update9();$('market16').close()
 }
 $('sort16').onclick=()=>{sorted=!sorted;$('sort16').setAttribute('aria-pressed',String(sorted));newSide()}
 }
 return {init,decode,clean,decision,rules,decorate,save:()=>structuredClone(state),load:s=>{state=clean(s)},style:(p,k)=>decision(state[p],k)?.style,sort:a=>{if(sorted){const v=k=>price(state[profile()],k)??source18(state[profile()])?.rows[k]??-1;a.sort((x,y)=>v(y)-v(x))}},warnings:p=>{
 const d=state[p]||fresh()
 const danger=ids.filter(k=>loot13[p]?.vis?.[k]==='hide'&&(decision(d,k)?.protect||decision(d,k)?.rank==='A'||d.rows[k]>=d.cuts[2]||['divine','item6','item11'].includes(k)))
 return [...(danger.length?['Ценные предметы скрыты вручную: '+danger.map(name).join(', ')]:[]),...(d.min&&d.league&&aged(d)?['Цены старше суток. Проверь минимальную стоимость.']:[])]
 }}
})()
window.marketRules16=hb16.rules;window.marketWarn16=hb16.warnings;window.tierStyle16=hb16.style;window.marketSort16=hb16.sort;window.marketDecorate16=hb16.decorate;hb16.init()
