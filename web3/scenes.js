;(()=>{
const themes=[
 ['Sakura','#381f39','#f0a4bc',0],['Obsidian','#202534','#bec6d8',210],
 ['Abyss','#251545','#bc98ff',265],['Celestial','#102452','#93d5ff',210],
 ['Inferno','#3f1416','#ff9252',35],['Frost','#143445','#8ee8ff',190],
 ['Elden','#392815','#ffd58a',55],['Blood Moon','#350e20','#ff777c',15],
 ['Verdant','#0a3632','#9ae9bb',135],['Monochrome','#242424','#ddddee',0]]
const by=id=>document.getElementById(id),root=document.documentElement,dialog=by('skins')
let state={id:0,quality:'Balanced',light:70,cycle:false}
try{Object.assign(state,JSON.parse(localStorage.getItem('hb.scenes31')))}catch{}
const save=()=>{try{localStorage.setItem('hb.scenes31',JSON.stringify(state))}catch{}}
function draw(c,index,mini=false){
 const [,sky,accent]=themes[index],g=c.getContext('2d')
 const w=c.width=mini?288:state.quality==='Ultra'?2400:state.quality==='Potato'?960:1600
 c.height=w*.5625;g.scale(w/1600,w/1600)
 let seed=367+index*53
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const circle=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 const grad=g.createLinearGradient(0,0,0,900)
 grad.addColorStop(0,'#090b16');grad.addColorStop(.42,sky);grad.addColorStop(.7,accent);grad.addColorStop(1,sky)
 g.fillStyle=grad;g.fillRect(0,0,1600,900)
 const x=[270,1260,285,1190,360,1270,308,1270,260,1250][index],y=index===7?262:230
 const aura=g.createRadialGradient(x,y,30,x,y,480)
 aura.addColorStop(0,accent+'cc');aura.addColorStop(1,accent+'00');circle(x,y,480,aura)
 for(let i=0;i<(index===3?1650:310);i++)circle(rand()*1600,rand()*500,rand()**4*2+.5,'#ffffff80')
 if([3,5,2].includes(index)){
 for(let i=0;i<1600;i+=2){
 const h=230+90*Math.sin(i/246)+30*Math.cos(i/100)
 const a=g.createLinearGradient(0,h-155,0,h+60)
 a.addColorStop(0,accent+'00');a.addColorStop(.72,index===5?'#72ffcd50':accent+'40');a.addColorStop(1,accent+'00')
 g.fillStyle=a;g.fillRect(i,h-155+rand()*15,2,215)
 }}
 const r=index===7?130:72
 circle(x,y,r,accent)
 if(index===2||index===1)circle(x+4,y-5,r-3,'#100f19')
 if(index===3){g.strokeStyle=accent;g.lineWidth=4;g.beginPath();g.ellipse(x,y,150,24,-.35,0,7);g.stroke()}
 for(let i=0;i<52;i++){
 g.fillStyle='#ffffff09';g.beginPath();g.ellipse(rand()*1600,rand()*450+100,rand()*250,rand()*8,0,0,7);g.fill()
 }
 for(let layer=0;layer<5;layer++){
 const color=['#17132652','#18162888','#10121cbb','#0e1018ed','#080910'][layer]
 const ridge=i=>454+layer*93+Math.sin(i/109+index+layer)*54+Math.cos(i/49+layer)*14-135*Math.abs(i/800-1)
 g.fillStyle=color;g.beginPath();g.moveTo(0,900)
 for(let i=0;i<=1600;i+=4)g.lineTo(i,ridge(i)-rand()*13)
 g.lineTo(1600,900);g.fill()
 if(layer===2&&[1,4,6,7,9].includes(index)){
 for(let j=-5;j<=5;j++){
 let X=x+j*23,Y=ridge(X)+10,H=80+rand()*90+(5-Math.abs(j))*15
 g.fillStyle='#11101a';g.fillRect(X,Y-H,24,H+30)
 g.beginPath();g.moveTo(X-3,Y-H);g.lineTo(X+12,Y-H-54);g.lineTo(X+27,Y-H);g.fill()
 for(let k=0;k<5;k++)if(rand()>.5)g.fillStyle=accent,g.fillRect(X+9,Y-H+15+k*17,3,7)
 }}
 if(layer>=3)for(let i=0;i<1600;i+=9){
 let Y=ridge(i)+10,H=(20+rand()*110)*(layer-2)
 g.fillStyle=layer===4?'#080910':'#10121c'
 for(let k=0;k<4;k++){let f=H*(k+1)*.046;g.beginPath();g.moveTo(i,Y-H+k*H*.18);g.lineTo(i-f,Y-H*.5+k*H*.18);g.lineTo(i+f,Y-H*.5+k*H*.18);g.fill()}
 }}
 if(index===0||index===8||index===6){
 function branch(X,Y,d,l,n){
 const a=X+Math.cos(d)*l,b=Y+Math.sin(d)*l
 g.strokeStyle='#120f19';g.lineWidth=n*1.9;g.beginPath();g.moveTo(X,Y);g.lineTo(a,b);g.stroke()
 if(n>1)for(const side of [-1,1])branch(a,b,d+side*(.14+rand()*.65),l*.77,n-1)
 else for(let i=0;i<14;i++)circle(a+rand()*66-33,b+rand()*42-21,rand()*6+1,accent+(rand()>.5?'77':'33'))
 }
 branch(1640,58,2.95,205,8);branch(-45,-30,.52,145,7)
 }
}
const scene=document.createElement('div')
scene.id='sky31';scene.setAttribute('aria-hidden','true')
const canvas=document.createElement('canvas');scene.append(canvas);document.body.prepend(scene)
const box=document.createElement('section')
box.id='scenes31'
box.innerHTML='<h3>Пейзаж</h3><div id="tiles31"></div><div class="row"><label>Эффекты <select id="quality31"><option>Potato</option><option>Low</option><option>Balanced</option><option>Ultra</option></select></label><label>Яркость <input type="range" min="0" max="100" id="light31"></label><label><input type="checkbox" id="cycle31"> По времени суток</label></div><small>Ночью фон темнее. Potato отключает движение пейзажа и дерева.</small><h3>Палитра интерфейса</h3>'
by('choices').before(box)
const tiles=by('tiles31'),motion=by('motion')
themes.forEach(([name],i)=>{
 const btn=document.createElement('button'),thumb=document.createElement('canvas')
 btn.type='button';btn.append(thumb,name);draw(thumb,i,true)
 btn.onclick=()=>{state.id=i;apply();save()}
 tiles.append(btn)
})
for(const k of ['quality','light','cycle']){
 const input=by(k+'31'),field=k==='cycle'?'checked':'value'
 input[field]=state[k]
 input.oninput=()=>{state[k]=k==='light'?+input.value:input[field];if(k==='quality')apply();else light();save()}
}
function light(){
 const h=new Date().getHours(),factor=!state.cycle?1:h<6||h>=22?.52:h<9||h>=18?.78:1
 root.style.setProperty('--light31',state.light*factor/100)
}
function pause(){
 root.classList.toggle('pause31',document.hidden||!motion.checked||state.quality==='Potato')
}
function apply(){
 const i=state.id,[name,sky,accent,hue]=themes[i]
 root.dataset.scene=name;root.dataset.effects=state.quality
 window.dispatchEvent(new Event('effects31'))
 for(const [k,v] of Object.entries({sky,accent,hue:hue+'deg'}))root.style.setProperty('--'+k+'31',v)
 Array.from(tiles.children).forEach((el,n)=>el.setAttribute('aria-pressed',i===n))
 draw(canvas,i);light();pause()
 scene.replaceChildren(canvas)
 const count={Potato:0,Low:6,Balanced:18,Ultra:38}[state.quality]
 for(let j=0;j<count;j++){
 const dot=document.createElement('i')
 dot.style.cssText='left:'+((j*73+2)%100)+'%;animation-delay:-'+(j*7.71)+'s;animation-duration:'+(12+j%14)+'s'
 scene.append(dot)
 }
}
document.addEventListener('visibilitychange',pause)
motion.addEventListener('change',pause)
setInterval(light,60000)
apply()
})()
