;(()=>{
const dialog=$('guide28'),phase=$('phase28'),arch=$('arch28'),farm=$('farm28'),safe=$('safe28')
for(const opt of $('build13').options)arch.add(new Option(opt.text,opt.value))
arch.add(new Option('Stormweaver · чародейка','storm'))
let proposal,last
const oldProfile=()=>$('profile').value
const baseline=p=>loot13[p]||{build:'all',strict:'regular',vis:{}}
const stage=['early','late','entry','deep']
const title=x=>levels14[levelIndex14(x)][1]
const counts=p=>(profilePreview28(p).match(/^Hide\b/gm)||[]).length
const focus={abyss:'#c395ff',breach:'#fa86bb',delirium:'#c5d8ea',essence:'#87e6ff',runes:'#ffd589'}
function preview(){
 proposal=null
 const i=stage.indexOf(phase.value),goal=farm.value,p=i<2?'Campaign':arch.value==='storm'?'Stormweaver':'Endgame'
 const old=baseline(p),next=structuredClone(old),box=$('plan28'),notes=[]
 box.replaceChildren()
 const build=arch.value==='storm'?'caster':arch.value
 next.build=build
 const index=[0,1,2,3][i]
 next.strict=levels14[Math.max(0,index+(goal==='craft'?-1:goal==='speed'?(i<2?1:2):0))][0]
 const line=(label,a,b)=>{const row=el('div','');row.append(el('small',label),el('span',a),el('b','→'),el('strong',b));box.append(row)}
 line('Профиль',oldProfile(),p)
 line('Строгость',title(old.strict),title(next.strict))
 line('Оружие',$('build13').querySelector('[value="'+old.build+'"]')?.text||'Все классы',arch.selectedOptions[0].text)
 safe.disabled=!focus[goal]
 if(focus[goal]){
 const existing=old.cats24?.[goal],keep=safe.checked&&existing
 if(!keep){next.cats24??={};next.cats24[goal]={mode:'show',color:focus[goal]}}
 const mode=o=>({show:'Показать',hide:'Скрыть'})[o?.mode]||'По базе'
 line(farm.selectedOptions[0].text,mode(existing),keep?'Без изменений':'Показать · цветная рамка')
 if(keep)notes.push('У категории уже есть настройка. Сними галочку для её замены.')
 else notes.push('Приоритет категории выше порога стопок. Исключения для отдельных предметов сохраняются.')
 }
 if(next.cats24?.weapons?.mode)notes.push('Общее правило оружия может перекрыть приоритет билда.')
 if(goal==='craft')notes.push('Снижена строгость, чтобы оставить больше баз.')
 notes.push(levels14[levelIndex14(next.strict)][2])
 const previous=loot13[p]
 try{
 const n=counts(p)
 loot13[p]=next
 line('Блоки Hide в '+p,String(n),String(counts(p)))
 proposal={p,next,goal,i}
 }catch(err){notes.push(err.message)}
 finally{if(previous)loot13[p]=previous;else delete loot13[p]}
 $('notice28').textContent=notes.join(' ')
 $('try28').disabled=$('apply28').disabled=!proposal
 $('undo28').disabled=!last||oldProfile()!==last.p||JSON.stringify(loot13[last.p])!==last.after
}
function select(p){
 $('profile').value=p;$('profile').dispatchEvent(new Event('change',{bubbles:true}));render();update9()
}
$('wizard28').onclick=()=>{
 if(nine.base)return alert('Отключи внешний фильтр, чтобы изменить встроенный профиль.')
 const p=oldProfile()
 phase.value=p==='Campaign'?'late':'entry'
 arch.value=p==='Stormweaver'?'storm':baseline(p).build
 farm.value='mixed';safe.checked=true
 preview();dialog.showModal()
}
for(const input of [phase,arch,farm,safe])input.onchange=preview
function apply(test){
 if(!proposal||nine.base)return
 const {p,next,i,goal}=proposal
 last={p,origin:oldProfile(),old:structuredClone(loot13[p]),after:JSON.stringify(next)}
 loot13[p]=next;dialog.close();select(p)
 if(test){
 $('simOpen').click()
 if(!$('sim9').open)return
 $('area14').value=$('ilvl15').value=[12,55,65,80][i]
 $('set27').value=({runes:'runes',essence:'ess',speed:'stack',abyss:'abyss',breach:'breach',delirium:'delirium'})[goal]||'map'
 if(goal==='speed'&&$('simPick').querySelector('[value=item4]'))$('simPick').value='item4'
 $('start27').click()
 }
}
$('apply28').onclick=()=>apply(false)
$('try28').onclick=()=>apply(true)
$('undo28').onclick=()=>{
 if(!last||JSON.stringify(loot13[last.p])!==last.after)return
 if(last.old)loot13[last.p]=last.old;else delete loot13[last.p]
 dialog.close();select(last.origin);last=null
}
})()
