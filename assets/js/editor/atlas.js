;(()=>{
const themes=[
['Hellbound','140f10','201819','ffba79','57251c','♨'],
['Stormweaver','0b1020','141d31','9ddfff','203e78','ϟ'],
['Abyss','100d1c','201831','cfabff','492971','✧'],
['Necropolis','091614','11241f','8ce5b0','155641','☽'],
['Blood Moon','180a11','2c141e','ff99a3','731732','◒'],
['Divine','231e18','312a20','ffdf89','6e5527','✴'],
['Obsidian','0c0c0d','18181a','dedde1','313135','◆'],
['Frost','0b191f','152a32','c2f9ff','315e6e','❄'],
['Sakura','1b111c','291d29','ffbadc','67304c','✿'],
['Eclipse','100f18','1c1929','ffad82','613644','◑'],
['Lagoon','06171b','0d242b','61eadc','17545d','≈'],
['Starlight','10152a','1b2139','bdcaff','343f79','✦']]
const remember=(k,v)=>{try{localStorage.setItem('hb6.'+k,JSON.stringify(v))}catch{}}
const read=(k,v)=>{try{return JSON.parse(localStorage.getItem('hb6.'+k))??v}catch{return v}}
function skin(i){if(!themes[i])i=0;document.body.dataset.skin=i;try{localStorage.removeItem("custom10")}catch{}
 changeScene(i)
 const [n,b,p,g,a,s]=themes[i]
 for(const [k,v] of Object.entries({bg:b,panel:p,gold:g,accent:a}))document.body.style.setProperty('--'+k,'#'+v)
 document.body.style.setProperty('--line','color-mix(in srgb,#'+g+' 21%,#'+p+')')
 $('theme').textContent=s+'  '+n+'  ▾';remember('skin',i)
 Array.from($('choices').children).forEach((x,j)=>x.classList.toggle('active',j===i))
}
themes.forEach(([n,b,p,g,a,s],i)=>{
 const x=el('button',s+'　'+n);x.style.background='radial-gradient(circle at 95% 0%,#'+g+'66,transparent 50%),linear-gradient(135deg,#'+b+',#'+a+')';x.onclick=()=>skin(i);$('choices').append(x)
})
const saved10=read10('custom10',null);skin(read('skin',0));if(saved10)write10('custom10',saved10);$('theme').onclick=()=>$('skins').showModal();$('done').onclick=()=>$('skins').close()
let hits=0,sequence=''
const {show,stop}=deck();window.stopBoard=stop;window.redraw12=show
function tab(board){
 $('player').pause();stop();$('desk').hidden=board;$('stage').hidden=!board
 $('editor').classList.toggle('active',!board);$('board').classList.toggle('active',board)
 $('tip').textContent=board?'Саундборд не меняет фильтр':'Проект · JSON'
 if(board)show();else window.suspend12?.()
}
$('board').onclick=()=>tab(true);$('editor').onclick=()=>tab(false)
function secret(msg,icon){
 $('tip').textContent=msg
 for(let i=0;i<32;i++){
 const x=el('span',icon);x.style.cssText='position:fixed;pointer-events:none;z-index:99;top:-40px;color:var(--gold);font-size:26px;left:'+Math.random()*96+'vw'
 document.body.append(x);x.animate([{transform:'translateY(0)'},{transform:'translateY(110vh) rotate(420deg)'}],{duration:1500+Math.random()*1800,delay:Math.random()*500}).onfinish=()=>x.remove()
 }}
$('rune').onclick=()=>{if(++hits%5===0)secret('Divine Orb × 32 · только во сне','✦')}
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.repeat)return
 if(e.key==='Escape'&&!$('stage').hidden){stop();$('findSound').blur();return}
 if(e.target.matches('input,select,textarea')||e.ctrlKey||e.altKey||e.metaKey)return
 sequence=(sequence+e.key.toLowerCase()).slice(-6)
 if(sequence==='divine')secret('Зеркало нашлось в соседней лиге','◇')
 if(e.key==='/'){e.preventDefault();($('stage').hidden?$('q'):$('findSound')).focus()}
})
})()