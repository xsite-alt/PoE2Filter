$('hideMini').onclick=()=>{$('player').pause();$('player').removeAttribute('src');$('player').load()}
function rememberPlay(k){
 if(recent.includes(k))recent.splice(recent.indexOf(k),1)
 recent.unshift(k);recent.length=Math.min(20,recent.length)
}
function filterAudio(x){
 const fx=$('fx').selectedIndex
 // Two crossovers split the signal into three bands.
 let l=0,h=0,lo=10**(val('bass')/20),mi=10**(val('mid')/20),hi=10**(val('high')/20)
 if(!fx&&lo===1&&mi===1&&hi===1)return x
 for(let i=0;i<x.length;i++){
  l+=.028*(x[i]-l);h+=.37*(x[i]-h)
  let y=l*lo+(h-l)*mi+(x[i]-h)*hi
  if(fx===1&&i>=9702)y+=x[i-9702]*.35
  if(fx===2)y=Math.tanh(y*4)*.78
  if(fx===3)y=Math.tanh((h-l)*2.5*mi)*.7
  x[i]=clamp(y,-.97,.97)
 }
 return x
}
$('original').onclick=()=>{
 stopClip();ctx.resume();const b=ctx.createBuffer(1,pcm.length,rate);b.copyToChannel(pcm,0);src=ctx.createBufferSource();src.buffer=b;src.connect(ctx.destination);src.onended=stopClip;span=len();begin=ctx.currentTime;original12=true;src.start();tick();$('listen').textContent='■ Стоп'
}
for(let id of ['bass','mid','high','fx'])$(id).oninput=()=>{stopClip();if(id!=='fx')$(id).previousSibling.textContent=({bass:'Бас',mid:'Середина',high:'Верх'})[id]+' '+$(id).value+' дБ '}
;(()=>{
const initM={...D.m},initA={...D.a},uid=()=>crypto.randomUUID?.()||'p'+Date.now()+Math.random(),state=t=>$('state8').textContent=t
let db,id=uid(),name='Мой фильтр',ready=false,past=[],future=[],previous,queue=Promise.resolve(),timer,dirty=false
const snapshot=()=>({nine:structuredClone(nine),p:$('profile').value,styles:structuredClone(styles),cfg:structuredClone(cfg),meta:structuredClone(meta),own:{...own},cur,loot:snapshot13(),market:hb16.save()})
const initial=snapshot(),finger=s=>JSON.stringify([s.nine.safe,s.nine.file,s.nine.over,s.cfg,s.styles,s.meta,s.p,Object.keys(s.own),s.loot,s.market])
function refreshDirs(){
 const old=$('dirs').value
 $('dirs').replaceChildren(new Option('Все папки',''))
 for(const d of new Set(Object.values(meta).map(m=>m.dir).filter(Boolean)))$('dirs').add(new Option(d,d))
 if([...$('dirs').options].some(o=>o.value===old))$('dirs').value=old
}
$('dirs').onchange=list;document.addEventListener('imported',()=>{$('dirs').selectedIndex=0;list()})
function valid(j){
 if(!Object.hasOwn(D.files,j.p)||!j.cfg||!j.own)throw Error()
 const s={p:j.p,cfg:{},styles:readStyles(j.styles),meta:{},own:{},cur:keys.includes(j.cur)?j.cur:'divine'}
 for(const [k,[m,a]] of Object.entries(j.own)){
 if(!/^u\d+$/.test(k)||typeof a!=='string'||a.length>20e6||!Array.isArray(m)||typeof m[0]!=='string'||!Number.isFinite(m[2]))throw Error()
 bytes(a);s.own[k]=[m,a]
 }
 for(const k of keys){
 let c=j.cfg[k]||((isItem(k)||Object.hasOwn(groupSpecs14,k))?initial.cfg[k]:null)
 if(!c||!Array.isArray(c.a)||c.a.length>8||!Number.isInteger(c.v)||c.v<1||c.v>300)throw Error()
 let a=c.a.filter(x=>!/^(a[1-4]|s[1-3]|voice[1-3])$/.test(x))
 if(!a.every(x=>typeof x==='string'&&(Object.hasOwn(initM,x)||Object.hasOwn(s.own,x))))throw Error()
 if(c.limits&&(!Array.isArray(c.limits)||new Set(c.limits.map(x=>x.n)).size!==c.limits.length||c.limits.length>3||c.limits.some(x=>!Number.isInteger(x.n)||x.n<2||x.n>99999||typeof x.id!=='string'||!(Object.hasOwn(initM,x.id)||Object.hasOwn(s.own,x.id)))))throw Error()
 s.cfg[k]={a,v:c.v,...(c.limits?{limits:c.limits}:{}),...(c.mute&&isItem(k)?{mute:true}:{})}
 }
 for(const [k,m] of Object.entries(j.meta||{}))if((Object.hasOwn(initM,k)||Object.hasOwn(s.own,k))&&Object.values(m).every(x=>typeof x==='string'))s.meta[k]=m
 if(j.nine){const {safe,file,base,over}=j.nine;if(typeof base!=='string'||typeof file!=='string'||!Array.isArray(over)||!over.every(x=>keys.includes(x)))throw Error();s.nine={safe:!!safe,file,base,over}}
 s.loot=validate13(j.loot);s.market=hb16.clean(j.market)
 return s
}
function apply(s,fresh=false){chosen10=new Set([s.cur]);
 $('player').pause();$('player').removeAttribute('src');$('now').textContent='Прослушивание';stopBoard()
 if(fresh){past=[];future=[];recent.length=0;batch.clear();$('kind').value='all';$('itemQ').value='';$('q').value='';$('cat').selectedIndex=0}
 for(const k of Object.keys(own)){delete D.m[k];delete D.a[k];delete own[k]}
 for(const k of Object.keys(meta))delete meta[k]
 Object.assign(meta,s.meta);Object.assign(own,s.own)
 for(const [k,[m,a]] of Object.entries(own)){D.m[k]=m;D.a[k]=a}
 for(const k of batch)if(!D.m[k])batch.delete(k)
 $('batchN').textContent='Выбрано · '+batch.size
 load13(s.loot);hb16.load(s.market);cfg={...structuredClone(initial.cfg),...structuredClone(s.cfg)};styles=structuredClone(s.styles);cur=s.cur;lastTarget11=null;$('profile').value=s.p;$('profile').onchange()
 nine=structuredClone(s.nine||initial.nine);resetDeck();refreshDirs();render();previous=snapshot();buttons()
}
function buttons(){
 $('managerBtn').textContent='◈ '+name+' ▾';$('back8').disabled=!past.length;$('forward8').disabled=!future.length
}
function request(mode,op){
 return new Promise((ok,no)=>{let tx=db.transaction('projects',mode),req=op(tx.objectStore('projects'));tx.oncomplete=()=>ok(req.result);tx.onabort=()=>no(tx.error);tx.onerror=()=>no(tx.error)})
}
const getProject=k=>request('readonly',s=>s.get(k))
async function all(){
 const rows=[]
 await request('readonly',store=>{
  const req=store.openCursor()
  req.onsuccess=()=>{const c=req.result;if(!c)return
   const {id,name,time,trash,s}=c.value
   rows.push({id,name,time,trash,s:{p:s.p}});c.continue()
  }
  return req
 })
 return rows
}
const put=r=>request('readwrite',s=>s.put(r))
let saveRevision=0;function save(){
 clearTimeout(timer)
 if(!ready||!db)return queue
 const revision=++saveRevision,record={id,name,s:snapshot(),time:Date.now(),trash:false}
 state('Сохраняю…');dirty=true
 queue=queue.catch(()=>{}).then(()=>put(record)).then(()=>{if(record.id===id&&revision===saveRevision){dirty=false;state('✓ Сохранено локально');try{localStorage.setItem('hb8.active',id)}catch{}}}).catch(()=>{state('Ошибка хранения · скачай JSON');dirty=true})
 return queue
}
function capture(){
 if(!ready)return
 const s=snapshot()
 if(s.nine.base===previous.nine.base&&finger(s)===finger(previous))return
 past.push(previous);const media=new Set();let weight=0;for(let i=past.length-1;i>=0;i--){for(const data of [past[i].nine.base,...Object.values(past[i].own).map(v=>v[1])])if(!media.has(data)){media.add(data);weight+=data.length}if(i<past.length-20||weight>64000000&&i<past.length-1){past.splice(0,i+1);break}};future=[];previous=s;buttons();save()
}
new MutationObserver(capture).observe($('groups'),{childList:true})
document.addEventListener('imported',capture)
$('profile').addEventListener('change',capture)
$('vol').addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(capture,200)})
$('vol').addEventListener('change',capture)
document.addEventListener('visibilitychange',()=>{if(document.hidden)capture()});addEventListener('pagehide',capture)
function move(from,to){
 capture();if(!from.length)return
 to.push(snapshot());apply(from.pop());save()
}
$('back8').onclick=()=>move(past,future);$('forward8').onclick=()=>move(future,past)
document.addEventListener('keydown',e=>{
 if(!e.ctrlKey||document.querySelector('dialog[open]')||e.target.matches('input:not([type=range]),textarea'))return
 if(['KeyZ','KeyY'].includes(e.code)){e.preventDefault();$(e.code==='KeyY'||e.shiftKey?'forward8':'back8').click()}
})
async function change(s,n,k=uid()){
 capture();await queue
 if(dirty){state('Сначала сохрани резервную копию');return}
 id=k;name=n;apply(s,true);if(!$('manager').hidden)$('editor').click();await save()
}
async function manager(){
 capture();await queue
 $('projects').replaceChildren();$('projName').value=''
 if(!db){$('quota').textContent='Хранилище недоступно. Используй JSON.';return}
 const rows=await all()
 $('quota').textContent='Локальные проекты · '+rows.length
 navigator.storage?.estimate?.().then(q=>{if(q.quota)$('quota').textContent+=' · Хранилище сайта '+(q.usage/1048576).toFixed(1)+' МБ из '+Math.floor(q.quota/1048576)+' МБ'}).catch(()=>{})
 for(const r of rows.sort((a,b)=>Number(a.trash)-Number(b.trash)||b.time-a.time)){
 let row=el('div',''),text=el('div',r.name),open=el('button',r.trash?'Вернуть':r.id===id?'Открыт':'Открыть'),del=el('button',r.trash?'Удалить навсегда':'В корзину')
 row.className='row projectRow';text.className='grow';text.append(el('br',''),el('small',(r.trash?'Корзина · ':'')+r.s.p+' · '+new Date(r.time).toLocaleString('ru')))
 open.disabled=del.disabled=r.id===id
 open.onclick=async()=>{const full=await getProject(r.id);if(!full)return manager();if(full.trash){await put({...full,trash:false});manager()}else change(full.s,full.name,full.id)}
 del.onclick=async()=>{if(!r.trash)await put({...await getProject(r.id),trash:true});else if(confirm('Удалить проект «'+r.name+'» навсегда?'))await request('readwrite',s=>s.delete(r.id));manager()}
 row.append(text,open,del);$('projects').append(row)
 }
}
$('managerBtn').onclick=()=>{window.page41('manager');manager()}
$('newP').onclick=()=>change(initial,$('projName').value.trim()||'Новый проект')
$('cloneP').onclick=()=>change(snapshot(),$('projName').value.trim()||name+' · копия')
$('renameP').onclick=async()=>{let v=$('projName').value.trim();if(!v)return $('projName').focus();name=v;buttons();await save();manager()}
$('project').onclick=()=>dl('HB70-'+name.replace(/[^\p{L}\d -]/gu,'_')+'.json',new Blob([JSON.stringify({...snapshot(),name})],{type:'application/json'}))
$('load').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());await change(valid(j),String(j.name||'Импорт').slice(0,64)+' · JSON')}catch{alert('Не удалось открыть JSON. Активный проект сохранён.')}finally{e.target.value=''}}
window.vault35={id:()=>id,base:()=>structuredClone(initial),async create(s,title){
 const copy=valid(s)
 const key=uid()
 if(!db||!ready)throw Error('Локальное хранилище недоступно')
 await change(copy,title.slice(0,64),key)
 if(id!==key||dirty)throw Error('Проверь место в хранилище и сохрани резервную копию в JSON')
}}
window.local10={snapshot,title:()=>name,copy:async(j,title)=>{const s=valid(j);if(s.nine)s.nine.safe=nine.safe;if(s.nine)s.nine.over=s.nine.over.filter(k=>keys.includes(k));for(const m of Object.values(s.meta))delete m.verified;await change(s,title)}}
async function boot(){
 document.body.inert=true
 try{
 db=await new Promise((ok,no)=>{let req=indexedDB.open('hellbound8',1);req.onupgradeneeded=()=>req.result.createObjectStore('projects',{keyPath:'id'});req.onsuccess=()=>ok(req.result);req.onerror=req.onblocked=no})
 let active;try{active=localStorage.getItem('hb8.active')}catch{}
 let r=active?await getProject(active):null;if(!r||r.trash){const first=(await all()).filter(x=>!x.trash).sort((a,b)=>b.time-a.time)[0];r=first&&await getProject(first.id)}
 if(r){id=r.id;name=r.name;apply(r.s,true)}
 }catch{db=null;state('Без автосохранения · используй JSON')}
 finally{previous=snapshot();ready=true;buttons();document.body.inert=false;if(db)save()}
}
document.addEventListener('update9',()=>{refreshDirs();capture();window.info9?.()})
boot()
document.addEventListener('paste',e=>{
 if(document.querySelector('dialog[open]'))return
 let fs=Array.from(e.clipboardData.files).filter(f=>/\.(mp3|zip)$/i.test(f.name));if(fs.length){e.preventDefault();addSounds(fs)}
})
const dest=new Set()
function targets(){
 let q=$('chooseQ').value.toLowerCase()
 $('dest').replaceChildren()
 for(const k of keys)if((D.g[k][0]+' '+rawName(k)).toLowerCase().includes(q)){
 const l=el('label',''),x=el('input','');x.type='checkbox';x.checked=dest.has(k);x.onchange=()=>{x.checked?dest.add(k):dest.delete(k);count()}
 l.append(x,document.createTextNode(' '+D.g[k][0]));$('dest').append(l)
 }
 count()
}
function count(){$('selected').textContent='Звуков · '+batch.size+'   /   Целей · '+dest.size+'   /   '+[...batch].map(k=>meta[k]?.name||D.m[k][0]).join(', ')}
$('chooseQ').oninput=targets
$('markAll').onclick=()=>{for(let x of $('dest').querySelectorAll('input'))if(!x.checked)x.click()}
$('unmark').onclick=()=>{dest.clear();targets()}
$('batchClear').onclick=()=>{batch.clear();list();$('batchN').textContent='Выбор через «+»'}
$('batchOpen').onclick=()=>{for(const k of batch)if(meta[k]?.trash)batch.delete(k);
 dest.clear();for(let k of chosen10)dest.add(k);$('chooseQ').value='';$('batchMsg').textContent='Текущая группа выбрана. Для выбора звуков нажми «+» рядом с ними.'
 $('setV').checked=$('replaceA').checked=false;$('bulkV').value=cfg[cur].v
 const m=batch.size===1?meta[[...batch][0]]:null
 for(let [a,b] of [['alias','name'],['dir','dir'],['tags','tags']])$(a).value=m?.[b]||''
 $('alias').disabled=batch.size!==1;targets();$('batchDlg').showModal()
}
$('assign').onclick=()=>{
 const v=val('bulkV')
 if(!dest.size||(!batch.size&&!$('setV').checked)||($('setV').checked&&(!Number.isInteger(v)||v<1||v>300)))return $('batchMsg').textContent='Выбери цель и звуки или громкость 1–300.'
 const next=structuredClone(cfg)
 for(let k of dest){
 let c=next[k]
 if(batch.size){c.a=[...new Set([...($('replaceA').checked?[]:c.a),...batch])];c.mute=false}
 if(c.a.length>8)return $('batchMsg').textContent='Превышен лимит в 8 звуков · '+D.g[k][0]
 if($('setV').checked)c.v=v
 }
 cfg=next;render();$('batchDlg').close();$('msg').textContent='Изменено целей · '+dest.size
}
$('tagSave').onclick=()=>{
 if(!batch.size)return $('batchMsg').textContent='Выбери звуки через «+».'
 for(let k of batch){
 const m=meta[k]??={}
 for(let [a,b] of [['alias','name'],['dir','dir'],['tags','tags']])if(batch.size===1||($(a).value.trim()&&a!=='alias'))m[b]=$(a).value.trim()
 }
 refreshDirs();render();$('batchDlg').close()
}
$('balance').onclick=async()=>{
 if(!batch.size)return $('batchMsg').textContent='Выбери звуки через «+».'
 let replacements={},copies={}
 $('batchDlg').inert=true
 try{
 await ensureEncoder41();const ac=new OfflineAudioContext(1,1,rate)
 for(const k of batch){
 const buf=await ac.decodeAudioData((await file12(D.a[k])).buffer)
 if(buf.duration>90)throw Error()
 let x=new Float32Array(buf.length)
 for(let c=0;c<buf.numberOfChannels;c++){let y=buf.getChannelData(c);for(let j=0;j<x.length;j++)x[j]+=y[j]/buf.numberOfChannels}
 let sum=0,n=0,peak=0
 for(const y of x){peak=Math.max(peak,Math.abs(y));if(Math.abs(y)>.012){sum+=y*y;n++}}
 const gain=Math.min(4,.89/(peak||1),.16/Math.sqrt(sum/n||1))
 for(let j=0;j<x.length;j++)x[j]*=gain
 let id='u'+crypto.getRandomValues(new Uint32Array(1))[0],data=await new Promise(ok=>{let f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]);f.readAsDataURL(encode(x))})
 copies[id]=[[(meta[k]?.name||D.m[k][0])+' · баланс','Изменённые',D.m[k][2],id+'.mp3'],data];replacements[k]=id
 }
 for(const [id,[m,a]] of Object.entries(copies)){D.m[id]=m;D.a[id]=a;own[id]=[m,a]}
 for(let c of Object.values(cfg)){c.a=c.a.map(j=>replacements[j]||j);if(c.limits)c.limits=c.limits.map(x=>({...x,id:replacements[x.id]||x.id}))}
 batch.clear();for(let k in copies)batch.add(k)
 $('batchN').textContent='Выбрано · '+batch.size;$('q').value='';$('cat').value='Изменённые';$('dirs').selectedIndex=0;render();$('batchDlg').close()
 }catch{$('batchMsg').textContent='Проверь MP3. Для баланса подходят записи до 90 секунд.'}
 finally{$('batchDlg').inert=false}
}
})()
