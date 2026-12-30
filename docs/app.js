const $=id=>document.getElementById(id),journals={'Nat Clim Chang':'Nature Climate Change','Proc Natl Acad Sci U S A':'Proceedings of the National Academy of Sciences','Nat Geosci':'Nature Geoscience','Nat Water':'Nature Water','iScience':'iScience','Atmos Res':'Atmospheric Research','Environ Res Lett':'Environmental Research Letters','NPJ Clim Atmos Sci':'npj Climate and Atmospheric Science','Atmos Chem Phys':'Atmospheric Chemistry and Physics','Nat Commun':'Nature Communications','Sci Adv':'Science Advances','Clim Dyn':'Climate Dynamics','J Clim':'Journal of Climate','Commun Earth Environ':'Communications Earth & Environment','Geophys Res Lett':'Geophysical Research Letters','J Geophys Res Atmos':'JGR: Atmospheres','One Earth':'One Earth'}
const paths={search:'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',save:'M5 4Q5 2 7 2H17Q19 2 19 4V22L12 17L5 22Z',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5',close:'M5 5L19 19M19 5L5 19',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6'}
function icon(k,n=18){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
function sky(){
let html='<defs><linearGradient id="fade"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="white"/></linearGradient><mask id="m"><rect width="1440" height="214" fill="url(#fade)"/></mask></defs><g mask="url(#m)">'
for(let x=480;x<1440;x+=80)for(let y=27;y<215;y+=80)html+='<path d="M'+x+' '+y+'h80v80h-80Z" stroke="#4f73ac" opacity=".10" fill="none"/><path d="M'+(x-3)+' '+y+'h6m-3 -3v6" stroke="#516d9b" opacity=".6"/>'
for(let i=-45;i<55;i++){
let y=i*4.6, d='M420 '+(190+y)+' C645 '+(300+y)+' 705 '+(-73+y*1.8)+' 893 '+(91+y*.64)+' S1130 '+(120+y*.99)+' 1210 '+(62+y*.62)+' S1380 '+(-40+y*1.55)+' 1480 '+(23+y*1.1)
html+='<path d="'+d+'" stroke="'+(i%9?'#1862e2':'#10439b')+'" stroke-width="'+(i%9?'.72':'1.35')+'" opacity="'+(.23+.53*Math.exp(-i*i/260))+'" fill="none"/>'
}
for(let [x,y,t] of [[780,51,0],[918,111,39],[1075,160,-13],[1223,53,-37],[1376,10,5]])html+='<path transform="translate('+x+' '+y+') rotate('+t+')" d="M-11 -4L10 0L-11 4L-7 0Z" fill="#1146a1"/>'
$('sky').innerHTML=html+'</g>'
}
sky()
const publisher=$('publisher')
function imprint(k){
 if(['Nat Clim Chang','Nat Commun','Nat Geosci','Nat Water','Commun Earth Environ','NPJ Clim Atmos Sci'].includes(k))return 'Nature Portfolio'
 if(k==='Sci Adv')return 'Science (AAAS)'
 if(['One Earth','iScience'].includes(k))return 'Cell Press'
 if(['Geophys Res Lett','J Geophys Res Atmos'].includes(k))return 'AGU'
 if(k==='Proc Natl Acad Sci U S A')return 'National Academy of Sciences'
 return 'Other publishers'
}
function restrictJournals(){
 for(const el of Array.from(j.options||[]))el.hidden=!!(el.value&&publisher.value&&imprint(el.value)!==publisher.value)
}
publisher.onchange=()=>{j.value='';restrictJournals();render()}
let js=[...new Set(figures.map(o=>o.journal))]
const dimensions={
 topics:['Heatwaves','Drought','Precipitation','Monsoons','Circulation','Teleconnections','Tropical cyclones','Temperature','Cold spells','Moisture transport','Wave propagation','Ocean–atmosphere','Polar climate','Stratosphere','Severe convection','Flooding','Land–atmosphere','Clouds and aerosols','Radiation and energy','Atmospheric chemistry','Models and forecasts','Remote sensing','Wildfire','Whiplash'],
 forms:['Map','EOF','Wave activity flux','Time series','Vertical section','Hovmöller','Scatter plot']
}
const selected={topics:'',forms:''},expanded={topics:false,forms:false}
for(const key in dimensions)dimensions[key]=[...new Set([...dimensions[key],...figures.flatMap(o=>o[key])])]
let only=false,fav=new Set(),q=$('query'),j=$('journal'),sort=$('sort'),modal=$('modal')
try{fav=new Set(JSON.parse(localStorage.atmosFav||'[]'))}catch{}
$('stats').innerHTML='<b>'+figures.length+'</b> figures <i></i> <b>'+new Set(figures.map(o=>o.doi)).size+'</b> papers <i></i> <b>'+js.length+'</b> journals'
const aliases={'Nat Clim Chang':['ncc','nclimate','natclimchang'],'Nat Geosci':['ngeo','natgeo','natgeosci'],'Nat Water':['nwater','natwater'],'Proc Natl Acad Sci U S A':['pnas'],'J Clim':['jc','jcli'],'Clim Dyn':['cd'],'Atmos Res':['ar'],'Environ Res Lett':['erl'],'J Geophys Res Atmos':['jgra','jgr','agu','jgr-a','jgrd'],'Geophys Res Lett':['grl','agu'],'Atmos Chem Phys':['acp'],'Nat Commun':['nc'],'Sci Adv':['sa'],'Commun Earth Environ':['cee'],'NPJ Clim Atmos Sci':['npj']}
const short=new Set(Object.values(aliases).flat())
js.sort((a,b)=>journals[a].localeCompare(journals[b])).forEach(k=>{
 const n=new Set(figures.filter(o=>o.journal===k).map(o=>o.doi)).size
 j.add(new Option((aliases[k]?aliases[k][0].toUpperCase()+' · ':'')+journals[k]+' ('+n+')',k))
})
document.querySelector('label').insertAdjacentHTML('afterbegin',icon('search',21))
$('about').insertAdjacentHTML('afterbegin',icon('info'))
$('saved').insertAdjacentHTML('afterbegin',icon('save',16))
$('closeBtn').innerHTML=icon('close',21)
function esc(s){return String(s).replaceAll('"','&quot;').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function chips(o,full=false){
const pair=(key,k)=>[...(selected[key]&&o[key].includes(selected[key])?[selected[key]]:[]),...o[key].filter(t=>t!==selected[key])].slice(0,full?99:1).map(t=>'<span class="tag '+k+'">'+esc(t)+'</span>').join('')
return pair('topics','')+pair('forms','formTag')
}
function drawFacet(key,list){
 const pane=$(key),other=key==='topics'?'forms':'topics'
 const counts=new Map()
 for(const o of list)if(!selected[other]||o[other].includes(selected[other]))for(const tag of o[key])counts.set(tag,(counts.get(tag)||0)+1)
 pane.replaceChildren()
 let opts=dimensions[key],visible=expanded[key]?opts:opts.slice(0,7)
 if(selected[key]&&!visible.includes(selected[key]))visible.push(selected[key])
 for(const t of ['',...visible]){
  let b=document.createElement('button')
  b.textContent=t||'All';b.className=t===selected[key]?'chosen':'';b.setAttribute('aria-pressed',String(t===selected[key]))
  b.disabled=!!t&&!counts.has(t)&&t!==selected[key]
  if(t)b.title=t+' · '+(counts.get(t)||0)+(counts.get(t)===1?' figure':' figures')
  b.onclick=()=>{selected[key]=t===selected[key]?'':t;render()}
  pane.append(b)
 }
 let more=document.createElement('button');more.className='more';more.setAttribute('aria-expanded',String(expanded[key]))
 more.innerHTML=(expanded[key]?'Less':'More')+icon(expanded[key]?'up':'down',14)
 more.onclick=()=>{expanded[key]=!expanded[key];render()};pane.append(more)
}
function credit(o){return '<div class="meta"><span>'+esc(journals[o.journal]||o.journal)+'</span> · '+o.year+' · '+o.label+'</div>'}
function toggle(id){fav.has(id)?fav.delete(id):fav.add(id);try{localStorage.atmosFav=JSON.stringify([...fav])}catch{}render()}
function render(){
if($('gallery').hidden)return
$('home').classList.toggle('active',!only);$('saved').classList.toggle('active',only)
let list=figures.filter(o=>(!only||fav.has(o.id))&&(!publisher.value||imprint(o.journal)===publisher.value)&&(!j.value||j.value===o.journal)&&q.value.toLowerCase().trim().split(/\s+/).every(w=>short.has(w)?aliases[o.journal]?.includes(w):[o.name,o.tags,o.topics,o.forms,o.caption,o.author,o.title,o.doi,o.year,journals[o.journal],o.journal,{'J Clim':'JC','Clim Dyn':'CD','Geophys Res Lett':'AGU GRL','J Geophys Res Atmos':'AGU JGR'}[o.journal],o.forms.includes('Wave activity flux')?'wave flux WAF':'',o.tags.includes('E–P flux')?'EP flux EP':'',o.tags.includes('Hovmöller')?'hovmoller time longitude':''].join(' ').toLowerCase().includes(w)))
for(const key in dimensions)drawFacet(key,list)
list=list.filter(o=>(!selected.topics||o.topics.includes(selected.topics))&&(!selected.forms||o.forms.includes(selected.forms)))
if(sort.selectedIndex)list.sort((a,b)=>(b.year-a.year)*(sort.selectedIndex===1?1:-1))
$('count').textContent=(only?'Saved':list.length===figures.length?'All figures':'Results')+'　'+list.length+(list.length===1?' figure · ':' figures · ')+new Set(list.map(o=>o.doi)).size+(new Set(list.map(o=>o.doi)).size===1?' paper':' papers');$('clear').style.display=publisher.value||q.value||j.value||selected.topics||selected.forms?'flex':'none'
$('cards').innerHTML=list.map(o=>'<article tabindex="0" aria-label="'+esc(o.name)+'"><img loading="lazy" alt="'+esc(o.name)+'" src="'+o.id+'.jpg"><div class="info"><button class="save '+(fav.has(o.id)?'on':'')+'" title="'+(fav.has(o.id)?'Unsave':'Save')+'">'+icon('save',19)+'</button>'+credit(o)+'<h3>'+esc(o.name)+'</h3>'+chips(o)+'</div></article>').join('')||'<p>'+(only&&!fav.size?'Use the bookmark on a figure to save it here.':'No matches. Try another keyword or clear filters.')+'</p>'
Array.from($('cards').children).forEach((el,i)=>{let o=list[i];if(!o)return;el.onclick=()=>detail(o);el.onkeydown=e=>{if(e.target===el&&e.key==='Enter')detail(o)};el.querySelector('button').onclick=e=>{e.stopPropagation();toggle(o.id)}})
}
function openBox(html){modal.className='';$('body').innerHTML=html;modal.showModal();modal.scrollTop=0}
function detail(o){
openBox('<div class="details"><div class="photo"><img src="'+o.id+'.jpg" title="Toggle zoom" alt="'+esc(o.name)+'"></div><aside>'+credit(o)+'<h2>'+esc(o.name)+'</h2>'+chips(o,true)+'<section id="colors"></section>'+relatedGuides(o)+'<p>'+esc(o.author)+' et al. ('+o.year+'). '+esc(o.title)+'</p><a target="_blank" rel="noopener" href="https://doi.org/'+o.doi+'">'+o.doi+'</a><h3>'+(o.source==='AR'?'Figure notes':o.source==='JC'?'Caption excerpt':'Figure caption')+'</h3><p>'+esc(o.caption)+'</p><a href="'+o.id+'.jpg" target="_blank">Open image ('+o.size.join(' × ')+')</a> · <a target="_blank" href="https://'+o.license+'/">CC BY 4.0</a><p>Source ·  <a href="'+esc(o.url)+'" target="_blank">'+({Nature:'Springer Nature · publisher image',AR:'Elsevier',IOP:'IOP Publishing',JC:'Repository  PDF'}[o.source]||'PMC archive')+'</a>'+(o.source==='Nature'?'. Gallery copy converted to JPEG. Open the publisher image for the original. ':o.source==='JC'?'. Cropped and converted to JPG. Check the PDF for caption typography and units.':'. Image unchanged. ')+'Categories by Atmos Atlas.</p><button id="star"></button></aside></div>')
showPalette(o,document.querySelector('.photo img'))
document.querySelector('.photo img').onclick=()=>modal.classList.toggle('zoom')
function star(){$('star').innerHTML=icon('save')+(fav.has(o.id)?'Unsave':'Save figure')}
star();$('star').onclick=()=>{toggle(o.id);star()}
}
$('about').onclick=()=>openBox('<div class="about"><h2>About Atmos Atlas</h2><p>Explore atmospheric science through journal figures, definitions and research methods. Combine topics and formats, then narrow results by publisher or journal. Search by DOI or journal abbreviation, including NCC, NGEO, NWATER, PNAS, JC, CD, AGU, AR, JGRA and ERL.</p><p>Open a figure to inspect the image, sample colours and follow the paper DOI. Saved figures stay in this browser. Weekly reviews add eligible open figures when a suitable paper is available.</p><p>Credit the authors, paper, figure number and <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0 licence</a> and identify any changes. Check individual credits for exceptions. Sources include Springer Nature, PMC, IOP, Elsevier and university repositories.</p><p>Inspired by <a href="https://github.com/Chutj/sci-figure-gallery" target="_blank" rel="noopener">SCI Figure Gallery</a>.</p></div>')
$('closeBtn').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function reset(){q.value=j.value=publisher.value='';restrictJournals();selected.topics=selected.forms='';sort.selectedIndex=0;render()}
$('clear').onclick=reset;$('home').onclick=()=>{only=false;reset()};$('saved').onclick=()=>{only=true;reset()}
q.oninput=j.onchange=sort.onchange=render
Array.from($('layouts').children).forEach((b,i)=>{let n=3-i,r='';for(let x=0;x<n;x++)for(let y=0;y<n;y++)r+='<rect x="'+x*24/n+'" y="'+y*24/n+'" width="'+(24/n-2)+'" height="'+(24/n-2)+'" rx="1"/>';b.innerHTML='<svg width="19" height="19" viewBox="0 0 22 22" fill="currentColor">'+r+'</svg>';b.classList.toggle('active',i===0);b.onclick=()=>{$('cards').classList.toggle('large',!!i);for(let el of $('layouts').children)el.classList.toggle('active',el===b)}})
render()
