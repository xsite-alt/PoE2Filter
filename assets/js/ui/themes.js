;(()=>{
const canvas=$('sky'),c=canvas.getContext('2d'),input=$('motion')
let w,h,t=0,prev=0,frame=0,mode=0
const rand=n=>Math.abs(Math.sin(n*187.4+8)*9876)%1,pi=Math.PI
function line(color,size){c.strokeStyle=color;c.lineWidth=size;c.stroke()}
function point(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,pi*2);c.fill()}
function paint(){
 const g=getComputedStyle(document.body).getPropertyValue('--gold').trim()
 c.clearRect(0,0,w,h)
 c.save();c.globalAlpha=Number($('light12').value)/100
 const hue=['#ea531c','#538cff','#a476ff','#2fce94','#df203f','#ffc864','#9da5c1','#60dbe9','#ef81bb','#f55c38','#27d4cd','#8085ff'][mode]
 const x=w*(.1+.055*Math.sin(.36*t)),y=h*(.34+.24*Math.sin(.21*t+mode))
 const glow=(x,y,r)=>{const grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,hue+'52');grad.addColorStop(.45,hue+'1c');grad.addColorStop(1,hue+'00');point(x,y,r,grad)}
 glow(x,y,Math.min(540,w*.4));glow(w-x,h-y,Math.min(510,w*.46))
 if(mode===0){
 for(let i=0;i<90;i++){let y=h-((rand(i)*h+t*(14+rand(i+2)*46))%h),x=w*rand(i+17)+18*Math.sin(t+i+y/80);if(i%7===0)point(x,y,4,'#ff743627');point(x,y,.5+rand(i)*1.5,i%3?'#ff7436':g)}
 }else if(mode===1){
 for(let i=0;i<90;i++){let x=w*rand(i),y=(h*rand(i+4)+t*230)%h;c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+18);line('#87cfff66',1)}
 let a=t%5
 if(a<.48){c.globalAlpha*=.65*(1-a/.48);let x=w*(Math.floor(t/5)%2?.94:.08);c.beginPath();c.moveTo(x,0);for(let i=1;i<=24;i++)c.lineTo(x+100*(rand(i+Math.floor(t/5))-.5),i*h/34);line(g,2);line('#60a3ff44',10)}
 }else if(mode===2){
 for(let i=0;i<180;i++){let r=Math.hypot(w,h)*.53*rand(i),a=i*1.2+t*.09+r/155;point(w*.5+r*Math.cos(a),h*.45+r*Math.sin(a),.6+rand(i+4),g)}
 }else if(mode===3){
 for(let i=0;i<9;i++){let x=w*rand(i)+50*Math.sin(i+t*.4),y=h*(1-((t*.05+i*.31)%1)),b=c.createRadialGradient(x,y,0,x,y,125);b.addColorStop(0,'#35ffae55');b.addColorStop(1,'#00ffbb00');point(x,y,125,b);point(x,y,2,g)}
 }else if(mode===4){
 const x=w*.76,y=50+10*Math.sin(t*.5)
 glow(x,y,250);point(x,y,64,'#df203f');point(x+14,y-12,58,'#330916')
 for(let i=0;i<6;i++){c.beginPath();c.arc(x,y,70+(i*24+t*9)%144,0,2*pi);line('#fc486960',1)}
 }else if(mode===5){
 for(let i=0;i<12;i++){let x=w*rand(i)+40*Math.cos(t*.22+i);c.beginPath();c.moveTo(x,0);c.lineTo(x+65,0);c.lineTo(x-h*.48,h);c.fillStyle='#ffdf8926';c.fill()}
 for(let i=0;i<30;i++){let x=w*rand(i),y=h*rand(i+1),s=3+3*Math.sin(i+t*2);c.fillStyle=g;c.fillRect(x-s,y,s*2,1);c.fillRect(x,y-s,1,s*2)}
 }else if(mode===6){
 for(let i=0;i<24;i++){let x=w*rand(i),y=(h*rand(i+10)+t*8)%h;c.save();c.translate(x,y);c.rotate(i+t*.08);c.beginPath();c.moveTo(-9,0);c.lineTo(0,-52);c.lineTo(10,0);c.lineTo(0,28);c.closePath();c.fillStyle='#979bb70e';c.fill();line('#aaaab955',1);c.restore()}
 }else if(mode===8){
 for(let i=0;i<48;i++){let x=w*rand(i)+60*Math.sin(i+t*.52),y=(h*rand(i+6)+t*(20+rand(i)*19))%h;c.save();c.translate(x,y);c.rotate(i+t);c.fillStyle='#ffb5d791';c.beginPath();c.ellipse(0,0,2,6,0,0,2*pi);c.fill();c.restore()}
 }else if(mode===9){
 const x=w*.79,y=h*.25;glow(x,y,180);point(x,y,77,'#fd834c');point(x+Math.sin(t*.3)*5,y,76,'#0d0a14')
 for(let i=0;i<52;i++)point(rand(i)*w,rand(i+3)*h,1,g)
 }else if(mode===10){
 for(let i=0;i<16;i++){c.beginPath();for(let x=0;x<=w+12;x+=12)c.lineTo(x,h*.74+8*i+Math.sin(t*.52+i*.11+x*.005)*60+30*Math.sin(x*.01-t*.34));line('#53ffe338',1)}
 }else if(mode===11){
 for(let i=0;i<140;i++){let x=rand(i)*w,y=rand(i+4)*h;point(x,y,1+Math.sin(t+i)*.67,g);if(i%12===0){c.beginPath();c.moveTo(x,y);c.lineTo(x+63,y-42);c.lineTo(x+99,y+5);line('#c3caff44',1);point(x+63,y-42,2,g);point(x+99,y+5,2,g)}}
 }else{
 for(let i=0;i<65;i++){let x=w*rand(i)+22*Math.sin(t+i),y=(h*rand(i+2)+t*(10+rand(i)*32))%h;c.save();c.translate(x,y);c.rotate(i+t*.3);c.beginPath();for(let j=0;j<3;j++){c.rotate(pi/3);c.moveTo(-4,0);c.lineTo(4,0)}line(g,1);c.restore()}
 }
 c.restore()
}
function animate(now){
 if(document.hidden||!input.checked)return
 if(now-prev>38){t+=Math.min(.08,(now-prev)/1000);prev=now;paint()}
 frame=requestAnimationFrame(animate)
}
function refresh(){
 cancelAnimationFrame(frame);const ratio=Math.min(1,1600/innerWidth);w=canvas.width=Math.round(innerWidth*ratio);h=canvas.height=Math.round(innerHeight*ratio)
 if((!document.documentElement.dataset.effects||document.documentElement.dataset.effects==='Ultra')&&input.checked&&!document.hidden)frame=requestAnimationFrame(animate)
}
input.checked=!matchMedia('(prefers-reduced-motion: reduce)').matches
try{input.checked=JSON.parse(localStorage.getItem('hb.motion'))??input.checked}catch{}
input.onchange=()=>{refresh();try{localStorage.setItem('hb.motion',input.checked)}catch{}}
$('light12').value=read10('light12',65)
$('light12').oninput=()=>write10('light12',$('light12').value)
window.changeScene=i=>{mode=i;refresh()}
addEventListener('effects31',refresh);addEventListener('resize',refresh);document.addEventListener('visibilitychange',refresh)
})()
