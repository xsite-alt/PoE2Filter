;(()=>{
 $('projects17').prepend(symbol12('folder'))
 $('projects17').onclick=()=>$('managerBtn').click()
 $('sim17').onclick=()=>$('simOpen').click()
 const search=el('input','')
 search.type='search';search.placeholder='Поиск по названию или профилю';search.id='projectSearch17'
 $('projects').before(search)
 function filter(){
 const q=search.value.toLowerCase().trim()
 for(const row of $('projects').children)row.hidden=!row.firstChild.textContent.toLowerCase().includes(q)
 }
 search.oninput=filter
 new MutationObserver(filter).observe($('projects'),{childList:true})
 let timer
 function update(){
 clearTimeout(timer)
 timer=setTimeout(()=>{
 const stage=$('stage17'),tag=$('drop17'),info=$('info17')
 try{
 const {block:b,caption}=window.inspect17(cur)
 tag.hidden=!b||/^Hide\b/.test(b)
 info.textContent=caption
 const beam=b?.match(/^\s*PlayEffect[ \t]+(\w+)/m)?.[1]
 stage.style.setProperty('--ray17',!tag.hidden&&beam?beam:'transparent')
 stage.classList.toggle('no22',tag.hidden||!beam||beam==='None');stage.classList.remove('temp22');if(b?.match(/PlayEffect +[A-Za-z]+ +Temp/)){void stage.offsetWidth;stage.classList.add('temp22')}
 if(tag.hidden)return
 function color(key,def){
 const m=b.match(new RegExp('^[ \\t]*Set'+key+'Color[ \\t]+([0-9 \\t]+)','m'))
 if(!m)return def
 const [r,g,blue,a=255]=m[1].trim().split(/\s+/).map(Number)
 return 'rgba('+[r,g,blue,a/255].join(',')+')'
 }
 tag.textContent=label10(cur);tag.style.color=color('Text','white')
 tag.style.background=color('Background','#111d');tag.style.borderColor=color('Border','transparent')
 tag.style.fontSize=(+(b.match(/SetFontSize\s+(\d+)/)?.[1]||38)*.67)+'px'
 }catch(e){tag.hidden=true;info.textContent='Не удалось собрать пример';console.warn(e)}
 },180)
 }
 new MutationObserver(update).observe($('groups'),{childList:true})
 $('profile').addEventListener('change',update)
 $('sim9').addEventListener('close',update)
 update()
})()
