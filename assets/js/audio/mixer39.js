;(()=>{
let timer,audio,last,bank='crystal'
window.finish39=x=>{
 let sum=0,peak=0
 for(let i=0;i<x.length;i++){sum+=x[i]*x[i];peak=Math.max(peak,Math.abs(x[i]))}
 const rms=Math.sqrt(sum/Math.max(1,x.length)),target=val('target39')
 const gain=target&&peak>1e-7?Math.min(10**(target/20)/rms,.89/peak,10**.9):1
 if(gain!==1)for(let i=0;i<x.length;i++)x[i]*=gain
 const db=v=>v?(20*Math.log10(v*gain)).toFixed(1):'−∞'
 $('read39').textContent='RMS '+db(rms)+' dBFS　 /　 Peak '+db(peak)+' dBFS'
 $('level39').firstChild.style.width=Math.max(0,100+Number(db(peak)||0)*2||0)+'%'
 return x
}
window.meter39=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(pcm&&$('edit').open)processClip()},180)}
$('edit').addEventListener('input',meter39)
$('mode39').onchange=()=>{
 const settings={manual:[4,30,0,0,0,0],voice:[10,95,-2,3,1,-18],short:[5,50,0,1,2,-14],soft:[45,270,2,0,-3,-22],bright:[5,135,-1,1,4,-18]}
 $('fx').selectedIndex=0
 ;['fadeIn','fadeOut','bass','mid','high','target39'].forEach((id,i)=>{$(id).value=settings[$('mode39').value][i];$(id).oninput?.()})
 $('gain').value=0;$('curve39').checked=$('mode39').value!=='manual';sync()
}
$('norm').addEventListener('click',()=>{$('target39').value=0;meter39()})
for(const id of ['tones39','new40','all40'])$(id).querySelector('[data-close]').onclick=()=>$(id).close()
$('notes40').onclick=()=>$('new40').showModal()
const groups={divine:0,item11:0,god:1,litvin:2,bro:2,pay:2,regal:3,vaal:3,g14_currency:4,g14_essence:3,g14_socket:3,g14_skill:3,g14_mapslow:4,g14_mapshigh:2}
const stop=()=>audio?.pause()
function play(k){stop();if(!allowed(k))return;last=k;audio=new Audio(media12(k));audio.volume=.45;audio.play().catch(()=>{})}
function plan(){
 const ids=Array.from($('tracks39').querySelectorAll('input:checked'),e=>e.value)
 $('all39').textContent=ids.length&&ids.length===$('tracks39').querySelectorAll('input:enabled').length?'Снять все':'Выбрать все'
 const mass=$('scope39').value==='groups'
 const jobs=mass?Object.entries(groups).filter(([k,i])=>cfg[k]&&ids.includes(bank+i)).map(([k,i])=>[k,[bank+i]]):[...chosen10].filter(k=>cfg[k]).map(k=>[k,ids])
 $('assign39').disabled=!jobs.length||!ids.length
 $('preview39').disabled=!ids.length
 $('explain39').textContent=!ids.length?'Выбери доступные сигналы. В безопасном режиме нужны проверенные записи.':(mass?'По одному сигналу на группу':'Случайный выбор из '+ids.length)+' · Заменить звуки у '+jobs.length+' целей. Громкость сохранится.'
 return {jobs,ids}
}
function draw(){
 stop();$('banks39').replaceChildren();$('tracks39').replaceChildren()
 for(const name of ['Crystal','Forge','Orbit']){
 const b=el('button',name);b.classList.toggle('active',bank===name.toLowerCase());b.onclick=()=>{bank=name.toLowerCase();draw()};$('banks39').append(b)
 }
 for(let i=0;i<5;i++){
 const k=bank+i,r=el('div',''),c=document.createElement('input'),b=el('button','▶'),l=el('label',D.m[k][0])
 c.type='checkbox';c.id='pick'+k;c.value=k;c.checked=allowed(k);b.disabled=c.disabled=!allowed(k);l.htmlFor=c.id;c.onchange=plan;b.onclick=()=>play(k)
 const names=Object.entries(groups).filter(([id,j])=>cfg[id]&&i===j).map(([id])=>label10(id))
 r.append(c,b,l,el('small',$('scope39').value==='groups'?names.join(', '):D.m[k][2]+' с'));$('tracks39').append(r)
 }
 plan()
}
$('scope39').onchange=draw
$('all39').onclick=()=>{const a=[...$('tracks39').querySelectorAll('input:enabled')],v=a.some(c=>!c.checked);a.forEach(c=>c.checked=v);plan()}
$('preview39').onclick=()=>{let {ids}=plan();if(ids.length>1)ids=ids.filter(k=>k!==last);play(ids[Math.floor(Math.random()*ids.length)])}
$('assign39').onclick=()=>{for(const [k,a] of plan().jobs)cfg[k]={...cfg[k],a:[...a],mute:false};$('tones39').close();render();update9()}
$('tones39').onclose=stop
$('kits39').onclick=()=>{window.stopBoard?.();$('player').pause();draw();$('tones39').showModal()}
})()
