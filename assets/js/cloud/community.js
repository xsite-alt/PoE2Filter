;(()=>{
const {url,key}=window.HB_CONFIG,root=url.trim().replace(/\/$/,'')
const configured=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(root)&&/^sb_publishable_[\w-]+$/.test(key)
const cloud=$('cloud10'),status=t=>$( $('publish18').open?'publishStatus18':!$('user18').hidden?'userStatus18':'status10').textContent=t
let mode='feed',who='',post='',session=null,offset=0,seq=0
const sid='hb10:'+root
let persistent=true
function readSession(){
 try{return JSON.parse((persistent?localStorage:sessionStorage).getItem(sid))}
 catch{return session}
}
function sessionSet(s){
 session=s
 try{
  if(persistent){
   if(s)localStorage.setItem(sid,JSON.stringify(s))
   else localStorage.removeItem(sid)
   sessionStorage.removeItem(sid)
   return
  }
 }catch{persistent=false}
 try{if(s)sessionStorage.setItem(sid,JSON.stringify(s));else sessionStorage.removeItem(sid)}catch{}
}
try{localStorage.getItem(sid)}catch{persistent=false}
session=readSession()
try{
 const old=JSON.parse(sessionStorage.getItem(sid))
 if(!session&&old?.refresh_token)sessionSet(old)
 else if(persistent)sessionStorage.removeItem(sid)
}catch{}
if(!session?.user?.id||!session.access_token||(!session.refresh_token&&session.expires_at<Date.now()/1000))session=null
function reconcile(){
 const next=readSession()
 if(next?.access_token===session?.access_token)return
 const changed=next?.user?.id!==session?.user?.id
 session=next
 if(changed){seq++;$('posts10').replaceChildren();header()}
}
window.addEventListener('storage',e=>{if(persistent&&(e.key===sid||e.key===null))reconcile()})
let refreshPending
function normalize(s){return {access_token:s.access_token,refresh_token:s.refresh_token,user:{id:s.user.id,email:s.user.email},expires_at:s.expires_at||Date.now()/1000+s.expires_in}}
async function refresh(failed){
 if(!session||(!failed&&session.expires_at>Date.now()/1000+60))return
 if(!refreshPending){
  const run=async()=>{
   reconcile()
   if(!session||(failed?session.access_token!==failed:session.expires_at>Date.now()/1000+60))return
   const token=session.refresh_token
   if(!token){sessionSet(null);header();return}
   try{
    const next=await api('auth/v1/token?grant_type=refresh_token','POST',{refresh_token:token})
    reconcile()
    if(session?.refresh_token===token)sessionSet(normalize(next))
   }catch(e){
    reconcile()
    if(session?.refresh_token!==token)return
    if(e.invalidSession){sessionSet(null);header()}
    throw e
   }
  }
  refreshPending=(navigator.locks?navigator.locks.request(sid,run):run()).finally(()=>refreshPending=null)
 }
 return refreshPending
}
function resume(){
 if(document.hidden||!configured)return
 reconcile()
 refresh().catch(()=>{})
}
window.addEventListener('pageshow',resume)
window.addEventListener('online',resume)
document.addEventListener('visibilitychange',resume)
setInterval(resume,45000)
async function api(path,method='GET',body,authToken,retried=false){
 const uid=session?.user.id
 if(path.startsWith('rest/')){
  await refresh()
  if(uid!==session?.user.id)throw Error('Аккаунт изменился. Повтори запрос.')
 }
 const used=session?.access_token

 const headers={apikey:key,'Content-Type':'application/json'}
 if(authToken)headers.Authorization='Bearer '+authToken;else if(session&&path.startsWith('rest/'))headers.Authorization='Bearer '+session.access_token
 const res=await fetch(root+'/'+path,{headers,method,body:body?JSON.stringify(body):undefined,credentials:'omit',referrerPolicy:'no-referrer'})
 const t=await res.text();let result
 try{result=JSON.parse(t)}catch{}
 if(!res.ok){
 if(res.status===401&&path.startsWith('rest/')&&!retried&&used&&session?.user.id===uid){
  await refresh(used)
  if(session?.user.id===uid&&session.access_token!==used)return api(path,method,body,authToken,true)
 }
 const error=Error('HTTP '+res.status+' · '+(result?.msg||result?.message||result?.error_description||'Ошибка запроса'))
 error.invalidSession=[400,401,403].includes(res.status)&&(/^(refresh_token_not_found|refresh_token_already_used|session_not_found|session_expired|user_banned|user_not_found)$/.test(result?.error_code)||/invalid refresh token|refresh token (not found|expired|revoked)/i.test(error.message))
 throw error
 }
 if(path.startsWith('rest/')&&uid!==session?.user.id)throw Error('Аккаунт изменился.')
 return result
}
const rest=(p,m,b)=>api('rest/v1/'+p,m,b)
function handle(fn){return async e=>{const b=e?.currentTarget;if(b)b.disabled=true;try{await fn()}catch(err){status(err.message||'Ошибка соединения')}finally{if(b)b.disabled=false}}}

const shelf15=()=> 'hb15.book.'+(session?.user.id||'guest')
const bookmarks15=()=>read10(shelf15(),[]).filter(id=>/^[a-f0-9-]{36}$/.test(id))
const identityKey=()=> 'hb15.profile.'+session.user.id
let draft15={},owner15
function paint15(elm,v){
 elm.style.backgroundImage=/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(v||'')?'url("'+v+'")':''
 elm.classList.toggle('photo15',!!elm.style.backgroundImage)
}
function display15(){
 paint15($('avatar14'),draft15.avatar)
 paint15($('account10').querySelector('.account14'),draft15.banner)
}
function restore15(){
 owner15=session.user.id;draft15=read10(identityKey(),{})
 $('bio15').value=draft15.bio||'';$('identityStatus15').textContent='';display15()
}
for(const [id,field,w,h] of [['face15','avatar',192,192],['cover15','banner',960,240]]){
 $(id).onchange=async e=>{
 const f=e.target.files[0],uid=owner15;e.target.value='';if(!f)return
 try{
 if(f.size>10*1024*1024||!/^image\/(png|jpeg|webp)$/.test(f.type))throw Error()
 const img=await createImageBitmap(f),c=document.createElement('canvas'),z=Math.max(w/img.width,h/img.height)
 c.width=w;c.height=h;c.getContext('2d').drawImage(img,(w-img.width*z)/2,(h-img.height*z)/2,img.width*z,img.height*z);img.close()
 if(owner15===uid){draft15[field]=c.toDataURL('image/jpeg',.82);display15()}
 }catch{$('identityStatus15').textContent='Выбери PNG, JPEG или WebP до 10 МБ.'}
 }
}
$('resetImages15').onclick=()=>{draft15.avatar=draft15.banner='';display15()}
function localProfile15(){
 draft15.bio=$('bio15').value.trim();draft15.nick=$('author10').value.trim()
 localStorage.setItem(identityKey(),JSON.stringify(draft15))
 $('identityStatus15').textContent='Сохранено в этом браузере.'
}
$('saveIdentity15').onclick=handle(localProfile15)
$('publishIdentity15').onclick=handle(async()=>{
 localProfile15()
 if(!draft15.nick)throw Error('Укажи псевдоним в аккаунте.')
 if(!confirm('Псевдоним, описание, аватар и обложка станут общедоступны. Продолжить?'))return
 try{await rest('rpc/hb_save_profile15','POST',{nickname:draft15.nick,about:draft15.bio,face:draft15.avatar||'',cover:draft15.banner||''})
 $('identityStatus15').textContent='Профиль опубликован.';await load('author',session.user.id)}
 catch(e){$('identityStatus15').textContent='Проверь подключение и миграцию profile15.sql. '+e.message}
})
async function author15(id,ticket,rows){
 const box=$('author15')
 const [profile,counts]=await Promise.all([rest('hb_profiles15?select=*&owner=eq.'+id).catch(()=>[]),rest('hb_stats15?select=*&owner=eq.'+id).catch(()=>[])])
 if(ticket!==seq)return
 const a=profile?.[0]||{},stats=counts?.[0],avatar=el('span',''),info=el('div','')
 const nick=a.nick||rows[0]?.author||'Автор'
 avatar.className='avatar14';avatar.textContent=nick[0].toUpperCase();paint15(avatar,a.avatar);paint15(box,a.banner)
 info.append(el('strong',nick),el('p',a.bio||''),el('small','ID · '+id.slice(0,8)))
 const stats60=el('div','');stats60.className='stats60'
 for(const [label,value] of [['Публикации',stats?.posts??rows.length],['Лайки',stats?.likes??'—']]){
  const metric=el('div','');metric.append(el('b',String(value)),el('small',label));stats60.append(metric)
 }
 info.append(stats60)
 if(enabled32&&rows.length)info.append(el('small','　↓ '+rows.reduce((n,r)=>n+Number(r.downloads||0),0)+' · на первой странице'))
 const sounds=el('button','Звуки автора');sounds.onclick=()=>window.openClips60(id,nick)
 info.append(sounds);box.replaceChildren(avatar,info);if(id!==session?.user.id)follow19(box,id);box.hidden=false
}
function header(){
 $('saveLink18').hidden=!session
 $('accountLink18').textContent=session?'Аккаунт':'Войти'
 $('auth10').hidden=!!session;$('account10').hidden=!session;$('mine10').hidden=!session
 $('who10').textContent=session?.user?.email||''
 const id=session?.user?.id,nick=id?(read10('hb14.name.'+id,'')||''):''
 if(id){if($('author10').dataset.owner!==id){$('author10').value=nick;$('author10').dataset.owner=id}
  $('accountName14').textContent=$('author10').value.trim()||'Мой профиль'
  $('avatar14').textContent=($('author10').value.trim()||'H').slice(0,1).toUpperCase()
 if(owner15!==id)restore15()
 }else{owner15=null;draft15={};display15();$('author10').value='';delete $('author10').dataset.owner}
 $('note19').hidden=$('type10').value!=='filter'
 $('set10').hidden=$('type10').value!=='sounds'
}
function pick(){
 const box=$('set10');box.replaceChildren()
 for(const s of new Set(Object.values(meta).map(m=>m.dir).filter(Boolean)))box.add(new Option(s,s))
 header()
}
$('type10').onchange=pick
 $('author10').oninput=()=>{if(session){write10('hb14.name.'+session.user.id,$('author10').value.trim());header()}}
 function showFeed18(){
 if($('publish18').open)$('publish18').close()
 window.page41('cloud10')
 $('online').hidden=!configured;$('noCloud').hidden=configured
 $('search10').value=''
 }
 $('account18').onclick=$('accountLink18').onclick=()=>{
 $('metrics19').replaceChildren()
 if(session&&configured){
 const uid=session.user.id
 const summary=(posts,likes)=>{
 if(uid!==session?.user.id)return
 const box=$('metrics19');box.replaceChildren()
 for(const [value,label] of [[posts,'Публикации'],[likes,'Лайки'],[bookmarks15().length,'Избранное'],[follows19().length,'Подписки']]){
 const col=el('div','');col.append(el('strong',String(value)),el('small',label));box.append(col)
 }}
 summary('…','…')
 rest('hb_stats15?select=posts,likes&owner=eq.'+uid).then(x=>summary(x[0]?.posts||0,x[0]?.likes||0)).catch(()=>summary('—','—'))
 }
 $('offline18').hidden=configured;$('login18').hidden=!configured
 $('userStatus18').textContent='';pick();window.page41('user18')
 }
 $('my18').onclick=handle(()=>{if(session){showFeed18();return load('mine')}})
 $('saveLink18').onclick=$('saveLinkAccount18').onclick=()=>{
 if(!session)return
 if(enabled32===null)rest('hb_gallery32?select=id&limit=0').then(()=>features32(true)).catch(()=>{})
 pick();if(!$('name10').value)$('name10').value=local10.title().slice(0,80);$('publishStatus18').textContent='Автор · '+($('author10').value.trim()||'укажи псевдоним в аккаунте')
 $('publish18').showModal()
 }
 $('profilePublic14').onclick=handle(()=>{if(session){showFeed18();$('search10').value='';return load('author',session.user.id)}})
async function auth(register){
 const email=$('mail10').value.trim(),password=$('pwd10').value
 if(!email||password.length<6)throw Error('Введи почту и пароль от 6 символов.')
 $('pwd10').value=''
 const s=await api('auth/v1/'+(register?'signup?redirect_to='+encodeURIComponent(location.href.split('#')[0].split('?')[0]):'token?grant_type=password'),'POST',{email,password})
 if(!s.access_token)return status('Проверь почту, подтверди адрес и войди.')
 sessionSet(normalize(s))
 header();if(!cloud.hidden)await load()
}
$('signup10').onclick=handle(()=>auth(true));$('auth10').onsubmit=e=>{e.preventDefault();handle(()=>auth(false))()}
$('logout10').onclick=handle(async()=>{
 const token=session?.access_token;sessionSet(null);header();$('posts10').replaceChildren()
 await fetch(root+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+token}}).catch(()=>{})
 if(!cloud.hidden)await load()
})
async function share(field,value){
 let link=location.href.split('#')[0]+'#'+field+'='+value
 if(location.protocol==='file:')return status('Общие ссылки доступны на опубликованном сайте.')
 try{await navigator.clipboard.writeText(link);status('Ссылка скопирована')}catch{prompt('Ссылка',link)}
}
let enabled32=null
function features32(ok){
 enabled32=ok
 $('rank32').hidden=!ok
 $('help32').textContent=ok?'↓ Уникальные скачивания JSON с аккаунтов, кроме автора. Для игрового ZIP открой копию проекта.':'Базовая галерея · для стилей и счётчиков нужен HELLBOUND-Community-32.sql'
 for(const id of ['kind19','type10']){
 const sel=$(id),option=sel.querySelector('[value=style]')
 if(ok&&!option)sel.add(new Option('Стиль','style'))
 if(!ok&&option)option.remove()
 }
}
async function get32(row){
 const [v]=await rest('hb_builds?select=data&id=eq.'+row.id)
 if(!v?.data)throw Error('Нет доступа')
 return v.data
}
async function download32(row,badge){
 const raw=await get32(row)
 const data=row.kind==='style'?{format:'HELLBOUND-style-26',style:drop22.clean(raw.style,true)}:raw
 const file=String(row.title).replace(/[^\p{L}\d -]/gu,'_').slice(0,64)
 if(row.kind==='hideout')window.extra49.download(raw);else dl('HELLBOUND-'+row.kind+'-'+file+'.json',new Blob([JSON.stringify(data)],{type:'application/json'}))
 if(enabled32&&session&&row.listed!==false&&row.owner!==session.user.id){
 try{await rest('hb_downloads32','POST',{build:row.id});if(badge){row.downloads=Number(row.downloads||0)+1;badge.textContent='↓ '+row.downloads}}
 catch(err){if(!err.message.includes('409'))status('Файл передан браузеру. Счётчик не обновился.')}
 }
}
const types49={hideout:'Убежище',plan:'Билд',farm:'Фарм',route:'Маршрут'}
function preview32(row){
 const strip=el('div','');strip.className='preview32'
 if(Object.hasOwn(types49,row.kind)){strip.append(el('span',types49[row.kind]));return strip}
 const palette=row.palette
 if(row.kind==='sounds'){
 const wave=el('div','');wave.className='wave32'
 for(let i=0;i<25;i++){const bar=el('i','');bar.style.height=(6+Math.abs(Math.sin(i*1.8)*Math.sin(i*.13))*30)+'px';wave.append(bar)}
 strip.append(wave,el('span',row.tracks!=null?row.tracks+' MP3':'MP3'))
 }else if(palette&&palette.theme!=='classic'){
 const c=drop22.clean(palette)
 for(const [r,n] of [['S','Divine Orb'],['A','Chaos Orb'],['B','Vaal Orb']]){
 const a=drop22.paint(r,c)
 const tag=el('span',n)
 Object.assign(tag.style,{color:a.text,backgroundColor:a.back+Number(a.backA).toString(16).padStart(2,'0'),borderColor:a.border})
 strip.append(tag)
 }
 strip.title='Пример палитры до индивидуальных настроек'
 }else strip.append(el('span',row.kind==='style'?'Стиль':palette?.theme==='classic'?'Classic':'HELLBOUND　 /　.filter'))
 return strip
}
$('rank32').onclick=handle(()=>{$('search10').value='';return load('downloads')})
async function save(listed){
 const author=$('author10').value.trim(),title=$('name10').value.trim(),kind=$('type10').value
 if(!author||!title)throw Error('Укажи псевдоним и название.')
 let data
 if(kind==='style'){
 if(nine.base)throw Error('Для стиля выбери встроенный профиль')
 data={format:'HELLBOUND-style-26',style:drop22.config($('profile').value)}
 }else if(kind==='filter'){
 data=local10.snapshot();data.note19=$('note19').value.trim().slice(0,160)
 if(listed){
 const tierIds=Object.values(data.market||{}).flatMap(d=>Object.values(d.looks||{}).map(x=>x.sound).filter(Boolean))
 const used=new Set(tierIds.concat(Object.values(data.cfg).flatMap(c=>[...c.a,...(c.limits||[]).map(x=>x.id)])))
 for(const k in data.own)if(!used.has(k))delete data.own[k]
 data.meta=Object.fromEntries(Object.entries(data.meta).filter(([k])=>used.has(k)).map(([k,m])=>[k,{name:m.name||''}]))
 if([...used].some(k=>meta[k]?.trash))throw Error('Убери из назначений звуки в корзине.')
 }
 }else{
 const folder=$('set10').value
 if(!folder)throw Error('Создай набор в саундборде.')
 data={type:'HB9',name:title,clips:await Promise.all(Object.keys(D.m).filter(k=>meta[k]?.dir===folder&&allowed(k)).map(async k=>[label9(k),await packAudio12(k)]))}
 if(!data.clips.length)throw Error('Нет доступных записей.')
 }
 if(new Blob([JSON.stringify(data)]).size>8000000)throw Error('Снимок больше 8 МБ. Сохрани файл локально.')
 if(listed&&!confirm('Опубликовать «'+title+'» для всех? '+(kind==='filter'?'Будут доступны назначения, используемые MP3 и полный импортированный .filter с комментариями.':kind==='style'?'Будет опубликован только стиль текущего профиля.':'Все записи выбранного набора станут доступны для копирования.')+' Проверь личные данные и права на материалы.'))return
 await rest('hb_builds','POST',{title,author,kind,listed,data})
 $('note19').value='';showFeed18();$('kind19').value='';await load('mine');status(listed?'Опубликовано':'Сохранено приватно')
}
$('backup10').onclick=handle(()=>save(false));$('pub10').onclick=handle(()=>save(true))
async function copy(row){
 const [v]=await rest('hb_builds?select=data&id=eq.'+row.id)
 if(!v)throw Error('Нет доступа')
 if(row.kind==='filter'){
 if(v.data?.nine?.base&&!confirm('В проекте есть внешний .filter. Проверь его перед использованием. Открыть копию?'))return
 await local10.copy(v.data,String(row.title).slice(0,60)+' · копия');$('editor').click()
 }else{
 const d=v.data
 if(d.type!=='HB9'||!Array.isArray(d.clips)||d.clips.length>500)throw Error('Некорректный набор')
 const files=d.clips.map(([n,s])=>new File([bytes(s)],String(n).slice(0,85)+'.mp3',{type:'audio/mpeg'}))
 await addSounds(files,false)
 for(const [,a] of d.clips){const k=Object.keys(D.a).find(k=>D.a[k]===a);if(k&&!meta[k]?.dir)(meta[k]??={}).dir=row.title}
 update9();resetDeck();$('board').click()
 }
}
const follows19=()=>Array.from(read10('hb19.authors.'+(session?.user.id||'guest'),[])||[]).filter(id=>/^[\da-f-]{36}$/i.test(id)).slice(0,80)
function follow19(box,id){
 const ids=new Set(follows19()),btn=el('button',ids.has(id)?'✓ Подписан':'Подписаться')
 btn.title='Лента авторов в этом браузере'
 btn.onclick=()=>{
 if(ids.has(id))ids.delete(id)
 else{if(ids.size>=80)return status('Можно выбрать до 80 авторов.');ids.add(id)}
 write10('hb19.authors.'+(session?.user.id||'guest'),[...ids])
 btn.textContent=ids.has(id)?'✓ Подписан':'Подписаться'
 }
 box.append(btn)
}
const history19=$('history19')
let ticket19=0
history19.onclose=()=>{ticket19++;$('hList19').replaceChildren();$('diff19').replaceChildren();$('hMore19').onclick=null}
function version19(row){
 const id=++ticket19
 const mine=session?.user.id===row.owner
 let pos=0,baseline=null,serial=0
 const list=$('hList19'),diff=$('diff19'),notice=$('hStatus19'),more=$('hMore19')
 list.replaceChildren();diff.replaceChildren();more.hidden=true
 $('hTitle19').textContent=row.title+' · версии'
 history19.showModal()
 function action(btn,fn){
 btn.onclick=async()=>{btn.disabled=true
 try{await fn()}catch(e){if(ticket19===id)notice.textContent=e.message||'Не удалось открыть версию'}
 finally{btn.disabled=false}}
 }
 async function fetchData(r){
 const [record]=await rest('hb_builds?select=data&id=eq.'+r.id)
 if(!record?.data?.p||!record.data.cfg)throw Error('Снимок недоступен')
 return record.data
 }
 function describe(a){
 const p=a.p,r=a.loot?.[p]||{},m=a.market?.[p]
 return [p,a.nine?.base?'Внешняя база':levels14[levelIndex14(r.strict)][1],r.build||'all',r.auto20?('от '+r.auto20.min+' ex с зоны '+r.auto20.area):'Без автоцены',m?.league||'Без лиги'].join(' · ')
 }
 function compare(a,b,date){
 diff.replaceChildren(el('h3','Сравнение с '+(baseline?.date||'открытым проектом')),el('p',describe(a)+' → '+describe(b)))
 const ordered=x=>x&&typeof x==='object'?(Array.isArray(x)?x.map(ordered):Object.fromEntries(Object.keys(x).sort().map(k=>[k,ordered(x[k])]))):x
 const eq=(x,y)=>JSON.stringify(ordered(x))===JSON.stringify(ordered(y))
 if(typeof b.note19==='string'&&b.note19)diff.append(el('p',b.note19.slice(0,160)))
 const names=keys.filter(k=>!eq(a.cfg?.[k],b.cfg?.[k])||!eq(a.styles?.[k],b.styles?.[k])||!eq(a.loot?.[a.p]?.vis?.[k],b.loot?.[b.p]?.vis?.[k]))
 const stats=el('p','Изменены настройки предметов и групп · '+names.length+'　/　Свои MP3 · '+Object.keys(a.own||{}).length+' → '+Object.keys(b.own||{}).length)
 diff.append(stats)
 for(const [title,key] of [['Профили и правила','loot'],['Цены и тиры','market'],['Внешняя база и режим эфира','nine']]){
 if(!eq(a[key],b[key]))diff.append(el('div',title+' · есть изменения'))
 }
 if(names.length){
 const details=el('details','');details.append(el('summary','Список изменений'),el('p',names.map(label10).join(' · ')));diff.append(details)
 }
 notice.textContent='Выбрано · '+date;diff.scrollIntoView({block:'nearest'})
 }
 async function page19(){
 notice.textContent='Загрузка версий…'
 const path=(mine?'hb_builds?select=id,owner,author,title,kind,created_at,listed':(enabled32?'hb_gallery32':'hb_gallery')+'?select=*')+'&owner=eq.'+row.owner+'&kind=eq.'+row.kind+'&title=eq.'+encodeURIComponent(row.title)+'&order=created_at.desc,id.desc&limit=15&offset='+pos
 const rows=await rest(path)
 if(id!==ticket19)return
 for(const r of rows){
 const date=new Date(r.created_at).toLocaleString('ru')+' · '+r.id.slice(0,6)
 const div=el('div',''),label=el('div',''),restore=el('button','Открыть копию')
 div.className='row version19';label.className='grow'
 label.append(el('strong',date),el('small',r.listed===false?'Приватно':'Публично'))
 div.append(label)
 const preview=el('button','Сравнить'),base=el('button','За основу')
 action(base,async()=>{
 const t=++serial,data=await fetchData(r);if(id!==ticket19||t!==serial)return
 baseline={data,date}
 for(const b of list.querySelectorAll('button.active'))b.classList.remove('active')
 base.classList.add('active');diff.replaceChildren();notice.textContent='Основа · '+date+'. Выбери другую версию для сравнения.'
 })
 action(preview,async()=>{
 const t=++serial,data=await fetchData(r);if(id!==ticket19||t!==serial)return
 compare(baseline?.data||local10.snapshot(),data,date)
 })
 action(restore,async()=>{
 const data=await fetchData(r)
 if(id!==ticket19||!confirm('Открыть версию от '+date+' как новый локальный проект?'+(data.nine?.base?' В ней есть внешний фильтр.':'')))return
 await local10.copy(data,r.title.slice(0,48)+' · '+date)
 history19.close();$('editor').click()
 })
 div.append(base,preview,restore);list.append(div)
 }
 pos+=rows.length;more.hidden=rows.length<15
 notice.textContent='Доступно на экране · '+pos+'. Сравнение с открытым проектом или выбранной основой.'
 }
 action(more,page19);page19().catch(e=>{if(id===ticket19)notice.textContent=e.message})
}
$('following19').onclick=handle(()=>{$('search10').value='';return load('following')})
$('kind19').onchange=handle(()=>load(mode,who||post))
$('share19').onclick=handle(()=>{if(session)return share('author',session.user.id)})
const nickname49=()=>{header();return $('author10').value.trim().slice(0,40)}
window.feed49=kind=>{showFeed18();$('kind19').value=kind;if(configured)handle(()=>load('feed'))()}
window.post49=async(kind,title,data,listed)=>{
 if(!session||!configured)throw Error('Войди через «Аккаунт» и повтори публикацию.')
 const author=nickname49()
 if(!author)throw Error('Укажи псевдоним в аккаунте.')
 if(!title.trim())throw Error('Введи название.')
 if(!confirm((listed?'Опубликовать для всех':'Сохранить приватно')+' «'+title+'» под именем '+author+'?'))return false
 await rest('hb_builds','POST',{kind,title:title.slice(0,80),author,listed,data})
 return true
}
async function thread49(row,div){
 const old=div.querySelector('.thread49')
 if(old){old.remove();return}
 const box=el('div','');box.className='thread49';div.append(box)
 const list=el('div',''),more=el('button','Ещё комментарии'),message=el('small','')
 box.append(list,more,message)
 let index=0
 async function fetchPage(clear=true){
 if(clear){index=0;list.replaceChildren()}
 more.hidden=true
 const records=await rest('hb_comments49?select=*&build=eq.'+row.id+'&order=created_at.desc,id&limit=20&offset='+index)
 if(!records.length&&!index)list.textContent='Комментариев пока нет.'
 for(const x of records){
 const line=el('div',''),author=el('button',x.author+(x.writer===row.owner?' · автор':''))
 author.onclick=handle(()=>load('author',x.writer))
 line.append(author,el('small',' · '+new Date(x.created_at).toLocaleString()),el('p',x.body))
 if(session&&(x.writer===session.user.id||row.owner===session.user.id)){
 const remove=el('button','Удалить комментарий');remove.onclick=handle(async()=>{if(confirm('Удалить комментарий?')){await rest('hb_comments49?id=eq.'+x.id,'DELETE');await fetchPage()}})
 line.append(remove)
 }
 list.append(line)
 }
 index+=records.length;more.hidden=records.length<20
 }
 more.onclick=handle(()=>fetchPage(false))
 if(session){
 const input=el('textarea',''),send=el('button','Отправить')
 input.maxLength=700;input.placeholder='Написать комментарий'
 send.onclick=handle(async()=>{
 const body=input.value.trim(),author=nickname49()
 if(!author||!body)return message.textContent='Нужны псевдоним в аккаунте и текст.'
 await rest('hb_comments49','POST',{build:row.id,body,author});input.value='';message.textContent='';await fetchPage()
 })
 box.append(input,send)
 }else box.append(el('small','Войди для ответа.'))
 try{await fetchPage()}catch(e){message.textContent='Не удалось загрузить комментарии. Проверь подключение и SQL v49. '+e.message}
}

function card(row,voted){
 const div=el('div',''),title=el('strong',row.title);div.className='row projectRow communityCard14'
 div.append(preview32(row))
 const main=el('div','');main.className='grow';main.append(title,el('br',''),el('small',(Object.hasOwn(types49,row.kind)?types49[row.kind]:row.kind==='style'?'Стиль':row.kind==='filter'?'Проект':'Звуки')+(row.profile?' · '+row.profile+' / '+levels14[levelIndex14(row.strictness)][1]:'')+' · '+new Date(row.created_at).toLocaleDateString()+(row.listed===false?' · Приватно':'')));div.append(main)
 function btn(t,fn){const b=el('button',t);b.onclick=handle(fn);div.append(b)}
 btn(row.author,()=>load('author',row.owner))
 if(row.kind==='sounds')btn('Послушать',async()=>{const data=await get32(row);window.previewClips60(data.clips,row.title)})
 if(row.kind==='filter')btn('Версии',()=>version19(row))
 const badge=row.downloads!=null?el('b','↓ '+row.downloads):null
 if(badge){badge.className='count32';main.append(badge)}
 if(row.kind==='style')btn('Примерить',async()=>{
 const c=drop22.clean((await get32(row)).style,true)
 $('editor').click();window.tryStyle32(c)
 })
 else if(Object.hasOwn(types49,row.kind))btn('Открыть',async()=>{const data=await get32(row);await window.extra49.open(row,data,div)})
 else btn('Копировать',()=>copy(row))
 btn(row.kind==='hideout'?'Скачать .hideout':'Скачать JSON',()=>download32(row,badge))
 if(row.listed!==false)btn('Комментарии',()=>thread49(row,div))
 if(row.listed!==false){
 btn(bookmarks15().includes(row.id)?'★ В избранном':'☆ В избранное',async()=>{const set=new Set(bookmarks15());if(set.has(row.id))set.delete(row.id);else set.add(row.id);localStorage.setItem(shelf15(),JSON.stringify([...set]));await load(mode,who||post)})
 btn('Ссылка',()=>share('post',row.id))
 if(row.likes!==undefined){
 if(session&&row.owner!==session.user.id)btn((voted?'♥ ':'♡ ')+row.likes,async()=>{if(voted)await rest('hb_likes?build=eq.'+row.id,'DELETE');else await rest('hb_likes','POST',{build:row.id});await load(mode,who||post)})
 else div.append(el('small','♥ '+row.likes))
 }}
 if(row.owner===session?.user.id)btn('Удалить',async()=>{if(confirm('Удалить облачную копию «'+row.title+'»?')){await rest('hb_builds?id=eq.'+row.id,'DELETE');await load('mine')}})
 $('posts10').append(div)
}
window.cloud60={rest,configured,user:()=>session?.user?.id,author:id=>load('author',id)}
async function load(m='feed',id='',more=false){
 window.hideClips60?.()
 const ticket=++seq;for(const [key,id] of [['downloads','rank32'],['following','following19'],['book','book15'],['feed','feed10'],['mine','mine10'],['top','rank10']])$(id).classList.toggle('active',key===m);$('search10').hidden=m==='book';mode=m;who=m==='author'?id:'';post=m==='post'?id:''
 if(!more){$('author15').hidden=true;offset=0;$('posts10').replaceChildren()}
 $('more10').hidden=true;$('authorLink').hidden=!who
 $('heading10').textContent=({downloads:'Топ скачиваний',following:'Публикации выбранных авторов',book:'Избранное на устройстве',mine:'Мои снимки',feed:'Новые публикации',top:'Рейтинг по лайкам',author:'Страница автора',post:'По ссылке'})[m]
 $('kind19').disabled=!!post||m==='book'
 status('Загрузка…')
 if(enabled32===null){
 try{await rest('hb_gallery32?select=id&limit=0');features32(true)}
 catch(e){if(!/HTTP 40[04]/.test(e.message))throw e;features32(false)}
 if(ticket!==seq)return
 }
 let query=m==='mine'?'hb_builds?select=id,owner,author,title,kind,created_at,listed&owner=eq.'+session.user.id:(enabled32?'hb_gallery32':'hb_gallery')+'?select=*'
 if(m==='book'){
 const ids=bookmarks15().reverse().slice(offset,offset+20)
 if(!ids.length){status('Добавляй публикации звёздочкой.');return}
 query+='&id=in.('+ids.join(',')+')'
 }
 if(m==='following'){
 const ids=follows19()
 if(!ids.length){status('Открой страницу автора и нажми «Подписаться».');return}
 query+='&owner=in.('+ids.join(',')+')'
 }
 if(!post&&m!=='book'&&$('kind19').value)query+='&kind=eq.'+$('kind19').value
 if(who)query+='&owner=eq.'+who
 if(post)query+='&id=eq.'+post
 const term=$('search10').value.replace(/[^\p{L}\p{N} -]/gu,'').trim()
 if(term&&!post&&m!=='book')query+='&or=(author.ilike.*'+encodeURIComponent(term)+'*,title.ilike.*'+encodeURIComponent(term)+'*)'
 const rows=await rest(query+'&order='+(m==='top'?'likes.desc,':m==='downloads'?'downloads.desc,':'')+'created_at.desc,id&limit=20&offset='+(m==='book'?0:offset))
 const votes=session&&rows.length?await rest('hb_likes?select=build&build=in.('+rows.map(r=>r.id).join(',')+')'):[]
 if(ticket!==seq)return
 if(who&&!more)author15(who,ticket,rows);if(who&&rows.length)$('heading10').textContent='@'+rows[0].author+' · '+who.slice(0,8)
 rows.forEach(r=>card(r,votes.some(v=>v.build===r.id)))
 offset+=m==='book'?20:rows.length;$('more10').hidden=m==='book'?offset>=bookmarks15().length:rows.length<20
 status(offset?'':'Здесь пока нет публикаций.')
}
$('more10').onclick=handle(()=>load(mode,who||post,true))
$('authorLink').onclick=handle(()=>share('author',who))
for(let [id,m] of [['book15','book'],['feed10','feed'],['mine10','mine'],['rank10','top']])$(id).onclick=handle(()=>{$('search10').value='';return load(m)})
let timer
$('search10').oninput=()=>{clearTimeout(timer);timer=setTimeout(handle(()=>load(mode,who||post)),350)}
function open(){
 window.hideClips60?.();$('online').hidden=!configured;$('noCloud').hidden=configured
 window.page41('cloud10')
 if(configured){
 pick();$('search10').value=''
 let match=location.hash.match(/^#(post|author)=([a-f0-9-]{36})$/)
 handle(()=>match?load(match[1],match[2]):load())()
 }}
$('community').onclick=open
function routeCloud13(){
 if(/^#(post|author)=/.test(location.hash))open()
 else if(location.hash.includes('access_token=')||location.hash.includes('error_description=')){
  const params=new URLSearchParams(location.hash.slice(1));history.replaceState(null,'',location.href.split('#')[0])
  open()
  ;(async()=>{
   if(params.has('error_description'))throw Error(params.get('error_description'))
   const access_token=params.get('access_token'),refresh_token=params.get('refresh_token')
   if(!access_token||!refresh_token)throw Error('Ссылка подтверждения неполная. Войди через почту и пароль.')
   const user=await api('auth/v1/user','GET',undefined,access_token)
   sessionSet(normalize({access_token,refresh_token,user,expires_at:Number(params.get('expires_at'))||undefined,expires_in:Number(params.get('expires_in'))||3600}))
   header();await load();status('Почта подтверждена. Вы вошли.')
  })().catch(e=>status(e.message))
 }
}
if(configured){addEventListener('hashchange',routeCloud13);addEventListener('ready41',routeCloud13)}

})()
