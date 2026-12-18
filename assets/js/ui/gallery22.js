;(()=>{
 const dialog=$('gallery22'),field=$('field22'),palette=$('palette22'),fx=$('light22')
 const samples=[
 ['Mirror of Kalandra','S+','!apex_stier'],['Iron Rune','rune','!rune_sample'],['Skill Gem','gem','!gem_sample'],
 ['Divine Orb','S','!apex_stier'],['Chaos Orb','A','HB3 / Core currency'],['Vaal Orb','B','HB3 / Vaal'],
 ['Altar Robe','U','$type->uniques $tier->t3 '],['Waystone','W','!maps_specialb'],['Regal Orb','B','HB3 / Regal'],
 ['Rare T5','R','All classes / Rare T5'],['Sanguar Resin','C','!xeno_c'],['Scroll of Wisdom','D','HB3 / Wisdom']]
 const shapes={Star:'★',Diamond:'◆',Hexagon:'⬢',Square:'■',Kite:'♦',Circle:'●',Triangle:'▲',Cross:'✚',Moon:'☾',Pentagon:'⬟'}
 const colors={Red:'#ff485b',Orange:'#ffac43',Cyan:'#4aeeff',Yellow:'#ffdc66',Green:'#64efb6',Purple:'#be87ff',Blue:'#669aff',White:'#fff',Brown:'#e3a677',Grey:'#999',Pink:'#ff8ccc'}
 let profile,blocks
 function read(b){
 const get=key=>b.match(new RegExp('^[ \\t]*'+key+'[ \\t]+([^\\r\\n]+)','m'))?.[1]?.trim().split(/\s+/)||[]
 const rgba=k=>{const [r,g,bl,a=255]=get('Set'+k+'Color');return r?'rgba('+[r,g,bl,+a/255].join(',')+')':k==='Text'?'#eee':k==='Background'?'#111':'transparent'}
 const [beam,temp]=get('PlayEffect'),[size,tone,symbol]=get('MinimapIcon')
 return {beam,temp,size,tone,symbol,font:+get('SetFontSize')[0]||34,text:rgba('Text'),back:rgba('Background'),border:rgba('Border')}
 }
 Object.assign(shapes,{Heart:'♥',Raindrop:'♦',UpsideDownHouse:'⬟'})
 const labels={'S+':'S+ · Исключительные',rune:'Руны',gem:'Камни',S:'S · Высшая ценность',A:'A · Дорогие',B:'B · Полезные',C:'C · Обычные',D:'D · Мелочь',U:'Уникальные',W:'Путевые камни',R:'Редкие T4–T5'}
 const rank=$('rank26'),props=['text','border','back','font','backA','beam','temp','symbol','tone','size']
 let before,custom,compare=false
 const current=()=>({theme:palette.value,fx:fx.value,custom})
 const configFor=r=>drop22.paint(r,current(),blockFor(r))
 const blockFor=r=>blocks.find(x=>x.startsWith('Show')&&x.split('\n',1)[0].includes(samples.find(s=>s[1]===r)[2])&&!/^\s*Continue\b/m.test(x))||'Show'
 const rgb=s=>s.slice(1).match(/../g).map(x=>parseInt(x,16))
 const lum=a=>a.map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0)
 function contrast(c,text=c.text){
 const bg=lum(rgb(c.back).map(v=>20+(v-20)*c.backA/255)),fg=lum(rgb(text))
 return (Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05)
 }
 function tile(sample,c,i,caption){
 const [name,r,header]=sample
 const b=blocks.find(x=>x.startsWith('Show')&&x.split('\n',1)[0].includes(header)&&!/^\s*Continue\b/m.test(x))
 const v=read(applyLook(b||'Show',drop22.paint(r,c,b)))
 const t=el('div',''),button=el('button',name),map=el('span',shapes[v.symbol]||'')
 t.className='tile22';t.style.setProperty('--delay',i*35+'ms')
 t.style.setProperty('--glow',colors[v.beam]||'transparent')
 if(v.beam&&v.beam!=='None')t.classList.add('lit22')
 if(v.temp)t.classList.add('flash22')
 if(!compare&&r===rank.value)t.classList.add('selected26')
 map.style.color=colors[v.tone]||'white';map.style.fontSize=22-4*(v.size||0)+'px'
 Object.assign(button.style,{color:v.text,background:v.back,borderColor:v.border,fontSize:v.font*(compare ? .87 : .58)+'px'})
 button.style.setProperty("--label26",button.style.fontSize);button.title=labels[r]+' · '+v.font+' px · '+(v.beam||'Без луча')+' · '+(v.symbol||'Без метки')
 button.onclick=()=>{rank.value=r;paint()}
 const tag=el('small',caption||r);tag.className='tag26'
 t.append(tag,map,button);field.append(t)
 }
 function paint(){
 const r=rank.value,c=configFor(r)
 field.replaceChildren();field.classList.toggle('split26',compare)
 $('compare26').setAttribute('aria-pressed',String(compare))
 $('compare26').textContent=compare?'Все группы':'До и после'
 if(compare){
 const s=samples.find(x=>x[1]===r)
 tile(s,before,0,'До · сохранено');tile(s,current(),0,'После · черновик')
 }else samples.forEach((s,i)=>tile(s,current(),i))
 for(const [k,title] of Object.entries(labels))rank.querySelector('[value="'+k+'"]').textContent=title+(custom[k]?' •':'')
 $('controls26').disabled=fx.disabled=!c
 $('reset26').disabled=!custom[r];$('clear26').disabled=!Object.keys(custom).length
 $('legend22').textContent=c?'Выбери плашку для правки группы. • отмечает свои настройки поверх палитры. Контраст рассчитан для тёмного фона.':'Классика сохраняет исходное оформление. Для правок выбери другую палитру.'
 $('controls26').hidden=!c
 if(!c)return
 for(const k of props)$(k+'26').value=k==='temp'?String(+c.temp):c[k]
 $('temp26').disabled=c.beam==='—'
 $('tone26').disabled=$('size26').disabled=c.symbol==='—'
 $('val26').textContent=c.font+' px'
 $('alpha26').textContent=Math.round(c.backA/2.55)+'%'
 const ratio=contrast(c)
 $('ratio26').textContent=(ratio<4.5?'Низкий · ':'Контраст · ')+ratio.toFixed(1)+'∶1'
 $('ratio26').style.color=ratio<4.5?'#ff9787':'#9bdcc7'
 }
 function change(k,v){(custom[rank.value]??={})[k]=v;paint()}
 for(const [r,title] of Object.entries(labels))rank.add(new Option(title,r))
 for(const k of props){
 const e=$(k+'26')
 if(['beam','symbol','tone','size'].includes(k))for(const opt of $(k).options)e.add(new Option(opt.text,opt.value))
 e.oninput=()=>change(k,k==='temp'?e.value==='1':e.type==='range'?+e.value:e.value)
 }
 $('fix26').onclick=()=>{const c=configFor(rank.value);change('text',contrast(c,'#ffffff')>contrast(c,'#000000')?'#ffffff':'#000000')}
 $('compare26').onclick=()=>{compare=!compare;paint()}
 $('reset26').onclick=()=>{delete custom[rank.value];paint()}
 $('clear26').onclick=()=>{if(confirm('Сбросить правки всех групп в черновике?')){custom={};paint()}}
 function load(c){custom=structuredClone(c.custom);palette.value=c.theme;fx.value=c.fx;paint()}
 $('open22').onclick=()=>{
 profile=$('profile').value;blocks=D.files[profile].split('\n\n')
 before=drop22.config(profile);compare=false;rank.value='S'
 $('profile22').textContent=nine.base?'Внешний .filter · только пример встроенного профиля':profile+' · базовый стиль до правок отдельных предметов и тиров'
 $('save22').disabled=!!nine.base
 load(before);dialog.showModal()
 }
 window.tryStyle32=c=>{$('open22').click();compare=true;load(c)}
 $('export26').onclick=()=>{
 const a=el('a',''),url=URL.createObjectURL(new Blob([JSON.stringify({format:'HELLBOUND-style-26',style:current()},null,2)],{type:'application/json'}))
 a.href=url;a.download='HELLBOUND-Style-'+palette.value+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),15000)
 }
 $('import26').onclick=()=>$('file26').click()
 $('file26').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return
 try{
 if(f.size>32768)throw Error()
 const data=JSON.parse(await f.text())
 if(data.format!=='HELLBOUND-style-26')throw Error()
 const valid=drop22.clean(data.style,true)
 if(!dialog.open)return
 compare=true;load(valid)
 $('legend22').textContent='Стиль загружен в черновик. Проверь группы и нажми «Применить к профилю».'
 }catch{$('legend22').textContent='Нужен файл стиля HELLBOUND v26 до 32 КБ. Черновик сохранён без изменений.'}
 }
 rank.onchange=palette.onchange=fx.onchange=$('repeat22').onclick=paint
 $('save22').onclick=()=>{
 if(nine.base)return
 rule13(profile).drop22=drop22.clean(current())
 render();update9();dialog.close()
 }
})()
