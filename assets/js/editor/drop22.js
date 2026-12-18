;(()=>{
// Text, fill, border, font, effect, minimap shape, size.
const accents={
 ember:{
 S:['#470e20','#fff1da','#ff4356',45,'Red','Star',0],
 A:['#ffefb7','#55220f','#ffb544',43,'Orange','Diamond',0],
 B:['#b9fff0','#0a2928','#48dfc3',39,'Cyan','Hexagon',1],
 C:['#d0defb','#151c2c','#7995ca',35,'Blue','Circle',2],
 D:['#c1b7ad','#141313','#746457',30,'Grey','Circle',2],
 U:['#ffcc95','#2e1612','#ed824c',38,'Orange','Kite',1],
 W:['#e8d5ff','#211431','#bc97ff',39,'Purple','Square',1],
 R:['#fff1a4','#242016','#cba754',36,'Yellow','Triangle',2]},
 frost:{
 S:['#101933','#c9fcff','#25dbff',45,'Cyan','Star',0],
 A:['#f1eaff','#302051','#cb94ff',43,'Purple','Diamond',0],
 B:['#c4e9ff','#102948','#70beff',39,'Blue','Hexagon',1],
 C:['#c6dfdf','#12212b','#698f98',35,'Cyan','Circle',2],
 D:['#b4bccb','#10141d','#5a6274',30,'Grey','Circle',2],
 U:['#ffd9ba','#312120','#ed946b',38,'Orange','Kite',1],
 W:['#ceffed','#0c2629','#5adbbe',39,'Green','Square',1],
 R:['#fff3b5','#29231b','#d9c178',36,'Yellow','Triangle',2]}
}

for(const [id,tones] of Object.entries({
 eclipse:[['#160b27','#f4dfff','#d689ff','Purple'],['#ffe5fa','#40133d','#fa83bf','Pink'],['#e1dcff','#211744','#ad95ff','Purple'],['#cbcbeb','#1b1c33','#737aaa','Blue'],['#a8a4b5','#15141d','#57525e','Grey'],['#ffd09b','#341c15','#e89047','Orange'],['#a9fff7','#0c252b','#46dddb','Cyan'],['#f8e4a8','#302216','#d6ad63','Yellow']],
 silver:[['#11151c','#ffffff','#ff444c','Red'],['#061819','#baefec','#6fffff','Cyan'],['#ffffff','#303845','#dae9ff','White'],['#e0e6ef','#141b22','#959fb0','Grey'],['#b6baca','#0b0d10','#54565a','Grey'],['#ffe1b6','#2c1e15','#ffae58','Orange'],['#dcdeff','#181931','#a39bff','Purple'],['#fff2ac','#251f11','#f3c675','Yellow']]
})){
 accents[id]={}
 Object.keys(accents.ember).forEach((r,i)=>{const [t,b,l,c]=tones[i],a=accents.ember[r];accents[id][r]=[t,b,l,a[3],c,a[5],a[6]]})
}
for(const [id,base,colors] of [['jade','frost',['#c9ffeb','#14523e','#53ffc0','Green']],['sunset','ember',['#ffedbd','#611933','#ff7951','Orange']]]){
 accents[id]=structuredClone(accents[base])
 for(const r of ['S','A','B','C','W','R']){
 const a=accents[id][r]
 if(r==='S')a.splice(0,3,colors[1],colors[0],colors[2])
 else a.splice(0,3,colors[0],r==='A'?colors[1]:id==='jade'?'#102827':'#301e24',r==='A'?colors[2]:a[2])
 if(r==='S'||r==='A')a[4]=colors[3]
 }
}
for(const palette of Object.values(accents)){
 palette['S+']=['#260d18','#ffe7a6','#ffffff',45,'White','Star',0]
 palette.rune=['#9efaff','#0c2630','#44d9ed',38,'Cyan','Hexagon',1]
 palette.gem=['#edd6ff','#251434','#c194ff',38,'Purple','Diamond',1]
}
function clean(v,strict=false){
 const validTheme=['classic',...Object.keys(accents)].includes(v?.theme),validFx=['calm','normal','bright'].includes(v?.fx)
 const custom={}
 if(strict&&(!validTheme||!validFx||!v.custom||typeof v.custom!=='object'||Array.isArray(v.custom)))throw Error('Неверный формат стиля')
 for(const [r,props] of Object.entries(v?.custom||{})){
 if(!Object.hasOwn(accents.ember,r)||!props||typeof props!=='object'||Array.isArray(props)){if(strict)throw Error('Неизвестная группа');continue}
 const o={}
 for(const [k,x] of Object.entries(props)){
 const ok=['text','border','back'].includes(k)?typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x):
 k==='font'?Number.isInteger(x)&&x>=18&&x<=45:k==='backA'?Number.isInteger(x)&&x>=0&&x<=255:
 k==='temp'?typeof x==='boolean':['size','tone','beam','symbol'].includes(k)&&[...$(k).options].some(opt=>opt.value===x)
 if(ok)o[k]=x
 else if(strict)throw Error('Неизвестный параметр или недопустимое значение')
 }
 if(Object.keys(o).length)custom[r]=o
 }
 return {theme:validTheme?v.theme:'ember',fx:validFx?v.fx:'normal',custom}
}
const config=p=>clean(loot13[p]?.drop22)
function category(b,k){
 const h=b.split('\n',1)[0]
 if(!/^Show\b/.test(h)||/^\s*Continue\b/m.test(b)||/!utility_unknownitem|\$type->quest/.test(h))return ''
 if(/!apex_stier\b/.test(h)||['divine','item11'].includes(k))return 'S'
 if(/^\s*Class == .*"Augment"/m.test(b))return 'rune'
 if(/^\s*Class == .*"(?:Skill|Support|Spirit) Gems"/m.test(b))return 'gem'
 if(/HB3 \/ Core currency|!currency_a\b|!xeno_a\b|!uniques_a\b|!uniques_exceptional\b/.test(h))return 'A'
 if(/HB3 \/ (Vaal|Regal)|!currency_b\b|!xeno_b\b/.test(h))return 'B'
 if(/!currency_c\b|!xeno_c\b/.test(h))return 'C'
 if(/HB3 \/ (Wisdom|Basic orbs)|!currency_[de]\b|!currency_supply4/.test(h))return 'D'
 if(/\$type->uniques\b/.test(h))return 'U'
 if(/\$type->waystones\b/.test(h)&&/^\s*PlayEffect/m.test(b))return 'W'
 if(/HB3 \/ All classes \/ Rare T[45]/.test(h))return 'R'
 if(/HB13 visibility/.test(h))return k==='item5'||k==='item6'?'A':'C'
 return ''
}
function paint(rank,c,block=''){
 const palette=accents[c.theme]
 if(!palette?.[rank])return
 const [text,back,border,font,color,symbol,size]=palette[rank]
 const high=rank==='S+'||rank==='S'||rank==='A'
 const mid=['rune','gem','B','U','W','R'].includes(rank)
 const show=high||(mid&&c.fx!=='calm')||(rank==='C'&&c.fx==='bright')
 const fixed=rank==='S+'||rank==='S'||rank==='A'&&c.fx!=='calm'||rank==='B'&&c.fx==='bright'
 const low=rank==='D'||rank==='C'
 const permanentMap=rank==='W'&&/^\s*PlayEffect \w+\s*$/m.test(block)
 return {text,back,border,font,textA:255,backA:high?255:low?210:238,borderA:rank==='D'?145:255,
 beam:show?color:'—',temp:!fixed&&!(permanentMap&&c.fx!=='calm'),symbol:show||mid?symbol:'—',tone:color,size:String(size),...c.custom?.[rank]}
}
function style(p,b,k){
 const c=config(p)
 const tier=window.tierStyle16?.(p,k)
 if(c.theme==='classic'||!/^Show\b/.test(b)||/^\s*Continue\b/m.test(b))return tier
 const meta=tier&&window.marketLook22?.(p,k)
 const cat=k&&isItem(k)?cat10(k):0
 const rank=meta?.rank||(cat===7?'rune':cat===8?'gem':category(b,k))
 const look=paint(rank,c,b)
 return look?{...look,...meta?.look}:tier
}
window.drop22={clean,config,paint,style}
})()
