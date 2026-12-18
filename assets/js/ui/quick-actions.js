;(()=>{
const notice=t=>$('msg').textContent=t
let cycle=0
$('try11').onclick=()=>{
 let a=cfg[cur].a.filter(allowed)
 const t=!nine.base&&!cfg[cur].mute&&!cfg[cur].a.length&&window.tierAudio17($('profile').value,cur)
 if(t)a=[t]
 if(!a.length)return
 let k=a[cycle++%a.length],player=$('player')
 player.dataset.clip=k;player.src=media12(k);player.play().catch(()=>{});$('now').textContent=label9(k)
}
$('detail11').onclick=()=>{$('cat').value='Выбранные';$('dirs').selectedIndex=0;$('q').value='';clipPos11=0;list()}
$('detail11').title='Показать только назначенные звуки'

$('player').addEventListener('ended',()=>{$('hideMini').click()})
$('grab11').onclick=async()=>{
 const button=$('grab11');button.disabled=true;$('load11').textContent='Загрузка…'
 try{
 const u=new URL($('url11').value)
 if(u.protocol!=='https:'||u.username||u.password)throw Error()
 const r=await fetch(u,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)})
 if(!r.ok||Number(r.headers.get('Content-Length'))>12000000)throw Error()
 const reader=r.body.getReader(),parts=[];let length=0
 for(;;){let {done,value}=await reader.read();if(done)break;length+=value.length;if(length>12e6){await reader.cancel();throw Error()}parts.push(value)}
 await addSounds([new File(parts,decodeURIComponent(u.pathname.split('/').pop()||'clip').replace(/\.mp3$/i,'')+'.mp3',{type:'audio/mpeg'})])
 $('load11').textContent=$('msg').textContent
 }catch{$('load11').textContent='Не удалось загрузить. Проверь ссылку или перетащи MP3 до 12 МБ.'}
 finally{button.disabled=false}
}
$('upload').addEventListener('change',()=>$('import11').close())
$('diff11').onchange=async e=>{
 let f=e.target.files[0];if(!f||f.size>6e6)return
 let a=(await f.text()),b=window.previewFilter11()
 function lines(s){return new Set(s.split(/\r?\n/).map(x=>x.split('#')[0].trim()).filter(Boolean))}
 let x=lines(a),y=lines(b),p=[...y].filter(t=>!x.has(t)),m=[...x].filter(t=>!y.has(t))
 $('compare11').textContent=['Уникальные команды без учёта порядка','Только в редакторе · '+p.length,...p.slice(0,25).map(t=>'+ '+t),'Только в файле · '+m.length,...m.slice(0,25).map(t=>'− '+t)].join('\n')
 e.target.value=''
}
const limits=$('limits11')
let presets=read10('hb-user-preset',[])
function my(){
 $('mine11').replaceChildren()
 presets.forEach((p,i)=>{
 let row=el('div',''),use=el('button',p.name),del=el('button','Удалить');row.className='row'
 use.onclick=()=>{
 if(![...p.c.a,...(p.c.limits||[]).map(x=>x.id)].every(id=>D.m[id]))return alert('В проекте нет нужных MP3')
 for(let k of chosen10){cfg[k]={...cfg[k],a:p.c.a.slice(),mute:!!p.c.mute,v:p.c.v,limits:structuredClone(p.c.limits||[])};styles[k]=readStyles({[k]:p.s})[k]||{}}
 render();$('opts11').close();notice('Пресет применён · '+p.name)}
 del.onclick=()=>{presets.splice(i,1);write10('hb-user-preset',presets);my()}
 row.append(use,del);$('mine11').append(row)
 })
}
$('store11').onclick=()=>{
 let n=$('userName11').value.trim();if(!n)return $('userName11').focus()
 presets.push({name:n,s:structuredClone(styles[cur]||{}),c:structuredClone(cfg[cur])})
 write10('hb-user-preset',presets);$('userName11').value='';my()
}
window.prepare11=()=>{
 my();for(let d of $('opts11').querySelectorAll('details'))d.open=false
 $('sizes11').hidden=!!nine.base||![...chosen10].every(k=>isItem(k)&&!catalog13[rawName(k)]||['divine','vaal','regal'].includes(k))||[...chosen10].some(k=>/Splinter/.test(rawName(k)))
 $('limitInfo').textContent='Громкость берётся из настроек предмета.'
 limits.replaceChildren()
 for(let i=0;i<3;i++){
 const row=el('div',''),n=el('input',''),sel=el('select',''),saved=cfg[cur].limits?.[i]
 n.type='number';n.min=2;n.max=99999;n.value=saved?.n??[5,10,20][i];sel.className='grow';row.className='row'
 sel.add(new Option('Без дополнительного правила',''))
 for(let k of Object.keys(D.m).filter(allowed))sel.add(new Option(label9(k),k))
 sel.value=saved?.id||''
 row.append(el('span','От'),n,sel);limits.append(row)
 }
}
$('limitSave').onclick=()=>{
 const a=[]
 for(let r of limits.children){
 let id=r.querySelector('select').value,n=Number(r.querySelector('input').value)
 if(!id)continue
 if(!Number.isInteger(n)||n<2||n>99999||a.some(o=>o.n===n))return $('limitInfo').textContent='Укажи разные целые числа от 2 до 99999.'
 a.push({n,id})
 }
 for(let k of chosen10)cfg[k].limits=a
 render();update9();$('opts11').close();notice('Порогов на предмет · '+a.length)
}
$('limitClear').onclick=()=>{for(let k of chosen10)delete cfg[k].limits;render();update9();prepare11()}
const lab=el('label','В стопке '),n=el('input','');n.type='number';n.min=1;n.max=99999;n.value=1;n.id='stack11';lab.append(n);$('one9').before(lab)
document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.altKey&&!document.querySelector('dialog[open]')){e.preventDefault();$('try11').click()}})
const meter=new MutationObserver(()=>{if($('msg').textContent.includes('Добавлено'))$('load11').textContent=$('msg').textContent});meter.observe($('msg'),{childList:true})
$('msg').textContent=''
$('q').addEventListener('keydown',e=>{if(e.key==='Escape'){$('q').value='';$('cat').selectedIndex=0;list()}})
$('itemQ').addEventListener('keydown',e=>{if(e.key==='Escape'){$('itemQ').value='';newSide()}})
$('why9').after($('subname'))
$('stylesHelp11')?.remove()
$('work11').append($('mini'))
$('items11').querySelector('h2').title='Ctrl+K · быстрый поиск'
})()
