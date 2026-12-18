const glyph12={
 play:'M7 4L20 12 7 20Z',stop:'M5 5H19V19H5Z',star:'M12 2L15 8.6 22 9.4 17 14.6 18.3 22 12 18.3 5.7 22 7 14.6 2 9.4 9 8.6Z',
 more:'M5 12h.1m6.9 0h.1m6.9 0h.1',plus:'M4 12H20M12 4V20',cut:'M10 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM10 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM9 10L21 20M9 15L21 4',
 save:'M12 3V16M6 10L12 16 18 10M3 15V21H21V15',check:'M3 12L9 18 21 5',bin:'M3 6H21M9 6V3H15V6M6 6L7 21H17L18 6M10 10V17M14 10V17',
 undo:'M8 4L2 10 8 16M2 10H14Q21 10 21 17V20',redo:'M16 4L22 10 16 16M22 10H10Q3 10 3 17V20',
 prev:'M15 5L8 12 15 19',next:'M9 5L16 12 9 19',close:'M5 5L19 19M19 5L5 19',
 menu:'M3 6H21M3 12H21M3 18H21',tune:'M3 7H7M11 7H21M3 17H13M17 17H21M7 5H11V9H7ZM13 15H17V19H13Z',
 dice:'M3 4H21V21H3ZM7 8H8M11.5 12.5H12.5M16 17H17',board:'M2 10V14M6 6V18M10 3V21M14 8V16M18 5V19M22 10V14',drop:'M12 2L21 12 12 22 3 12ZM12 8V16M8 12H16',
 repeat:'M20 9A9 9 0 1 0 20 16M20 3V9H14',folder:'M2 5H10L13 8H22V20H2Z'
}
function symbol12(key){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path')
 s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.classList.add('glyph12',key+'12')
 p.setAttribute('d',glyph12[key]);s.append(p);return s
}
;(()=>{
 const symbols={editor:'tune',board:'board',simOpen:'drop',back8:'undo',forward8:'redo',left11:'prev',right11:'next',cl11:'prev',cr11:'next',newSound11:'plus',dice:'dice',halt:'stop',stars:'star',filters12:'tune',jack9:'drop',many9:'dice',again9:'repeat',stop9:'stop',one9:'play',save:'save',menu11:'menu',closeEdit:'close',exitSim12:'close',exit12:'close',gear11:'tune',boardAdd12:'plus',mp3:'save'}
 for(const [id,ico] of Object.entries(symbols)){
 const b=$(id),plain=['undo','redo','prev','next','close'].includes(ico)
 if(!b)continue
 if(plain){b.setAttribute('aria-label',b.title||b.getAttribute('aria-label')||b.textContent);b.replaceChildren()}
 else if(b.firstChild.nodeType===3)b.firstChild.nodeValue=b.firstChild.nodeValue.replace(/^[＋☆] | ↓$/g,'')
 b.prepend(symbol12(ico))
 }
 const tips={save:'Скачать ZIP с фильтром и нужными MP3',menu11:'Проекты, язык и темы',simOpen:'Проверить дроп и наложение звуков',board:'Послушать, добавить или обрезать звуки',filters12:'Наборы, порядок, режим эфира и корзина',halt:'Остановить всё · Esc',loud:'Общая громкость саундборда',findSound:'Быстрый поиск · /',norm:'Подобрать усиление по пику выделения',auto:'Сократить тишину только по краям',original:'Слушать исходник целиком',listen:'Слушать выделение со всеми эффектами',stack11:'Количество в одной стопке',vol:'Громкость в игре от 1 до 300',safe9:'В ZIP и саундборде останутся проверенные MP3',poly:'Разрешить одновременное воспроизведение',wave:'Перетащи ближайшую границу',again9:'Повторить дроп с новым выбором звуков',multi10:'Выбрать несколько предметов без Ctrl'}
 for(const [id,t] of Object.entries(tips))if($(id))$(id).title=t
 document.addEventListener('keydown',e=>{if(e.target.matches('label[tabindex]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}})
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopBoard();$('player').pause();$('stop9').click();if(src)stopClip()}})
 $('player').addEventListener('error',()=>{if($('player').hasAttribute('src'))$('msg').textContent='Ошибка MP3'})
 const art=()=>{for(const a of $('catalog').children){if(!a.matches('article'))continue;const x=a.firstChild;x.replaceChildren(symbol12('play'));x.setAttribute('aria-label',x.title);a.querySelector('.cut').replaceChildren(symbol12('cut'))}}
 new MutationObserver(art).observe($('catalog'),{childList:true});art()
})()
