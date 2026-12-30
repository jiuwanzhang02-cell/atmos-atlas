const galleryStats=$('stats').innerHTML
const title=document.querySelector('.hero h1'), eyebrow=document.querySelector('.hero small')
const guide=$('guide'), searchBox=$('lookup'), domain=$('domain'), mobileList=$('mobileList')
const allBooks={definitions:terms,methods}
let page='', current='',book=[],matches=[]
const labels={definitions:'Definitions',methods:'Methods',home:'Gallery',saved:'Saved'}
const aliasesGuide={fingerprint:'optimal fingerprint TLS ROF',eof:'principal component PCA',tn:'wave activity flux WAF',hov:'hovmoller',regression:'least squares',corr:'pearson',moisture:'vapor transport convergence',event:'risk ratio attribution',nino:'nino3.4',whiplash:'precipitation whiplash dry wet flip weather',tempflip:'weather whiplash flip',idx68:'AO',idx69:'SAM AAO',idx70:'NAO',idx71:'PNA',idx113:'IOD DMI',idx92:'nino3.4'}
const tagGuide={'EOF and PCA':'eof',EOF:'eof','Wave activity flux':'tn','Moisture flux':'moisture','Hovmöller':'hov','Composite analysis':'composite','Correlation':'corr','Regression':'regression','E–P flux':'ep',Whiplash:'whiplash',Wildfire:'wildfire',Heatwaves:'heatwave',Drought:'drought'}
function relatedGuides(o){
 const ids=new Set([...[...o.tags,...o.forms,...o.topics].map(t=>tagGuide[t]).filter(Boolean),...[...methods,...terms].filter(m=>(m.images||'').split(' ').includes(o.id)).map(m=>m.id)])
 return ids.size?'<div class="related">'+[...ids].map(id=>toEntry(id)).join('')+'</div>':''
}
function toEntry(id){
 const method=methods.find(m=>m.id===id),entry=method||terms.find(t=>t.id===id)
 return '<a href="#'+(method?'methods':'definitions')+'/'+id+'">'+esc(entry.name)+'</a>'
}
function jump(key,id=''){
 let hash='#'+key+(id?'/'+id:'')
 if(location.hash===hash)route();else location.hash=hash
}
for(const k in labels)$(k).onclick=()=>{if(page===k&&book.length){searchBox.value=domain.value='';filterList()}jump(k)}
$('body').addEventListener('click',e=>{let link=e.target.closest('a[href^="#"]');if(link){modal.close();if(link.hash===location.hash)route()}})
document.querySelector('#indexPanel label').insertAdjacentHTML('afterbegin',icon('search',19))
function normal(s){return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\s–—-]/g,'')}
let shelf=''
const family=$('family')
function rebuildGroups(){
 domain.replaceChildren(new Option('All topics',''))
 for(const g of new Set(book.filter(o=>(!shelf||shelf===o.shelf)&&(!family.value||o.family===family.value)).map(o=>o.group)))domain.add(new Option(g,g))
 domain.value=''
}
family.onchange=()=>{searchBox.value='';rebuildGroups();applyFilter()}
function setShelf(key){
 shelf=key
 const tabs=$('shelves')
 tabs.hidden=page!=='definitions'
 tabs.replaceChildren()
 if(!tabs.hidden)for(const k of ['','Indices','Extremes','Concepts']){
  const b=document.createElement('button')
  b.textContent=k||'All'
  b.setAttribute('aria-pressed',String(shelf===k))
  b.onclick=()=>{setShelf(k);applyFilter()}
  tabs.append(b)
 }
 searchBox.value=''
 family.hidden=shelf!=='Indices'
 family.replaceChildren(new Option('All index categories',''))
 if(!family.hidden)for(const v of ['Atmosphere','Ocean','Coupled ocean–atmosphere','Hydroclimate and extremes','Solar'])family.add(new Option(v+' ('+book.filter(o=>o.family===v).length+')',v))
 family.value=''
 rebuildGroups()
}
function filterList(){
 let words=searchBox.value.trim().split(/\s+/).map(normal)
 matches=book.filter(o=>(!family.value||o.family===family.value)&&(!shelf||shelf===o.shelf)&&(!domain.value||domain.value===o.group)&&words.every(w=>normal([o.name,o.en,o.group,o.code,o.family,aliasesGuide[o.id]||'',o.desc].join(' ')).includes(w)))
 if(words[0]){
  const score=o=>normal(o.name)===words[0]?3:[o.en,...(aliasesGuide[o.id]||'').split(' ')].map(normal).includes(words[0])?2:normal(o.name).includes(words[0])?1:0
  matches.sort((a,b)=>score(b)-score(a))
 }
 $('catalog').innerHTML=matches.map(o=>'<a href="#'+page+'/'+o.id+'" data-key="'+o.id+'"><b>'+esc(o.name)+'</b><span>'+esc(o.en||o.group)+'</span></a>').join('')
 mobileList.replaceChildren()
 matches.forEach(o=>mobileList.add(new Option(o.name,o.id)))
 mobileList.disabled=!matches.length
}
function applyFilter(){
 filterList()
 const id=matches[0]?.id||''
 history.replaceState(null,'','#'+page+(id?'/'+id:''))
 display(id)
}
searchBox.oninput=domain.onchange=applyFilter
mobileList.onchange=()=>jump(page,mobileList.value)
function route(){
 if(modal.open)modal.close()
 let [next,id]=location.hash.slice(1).split('/')
 if(!Object.hasOwn(labels,next))next='home'
 let changed=page!==next
 page=next;book=allBooks[page]||[]
 guide.hidden=!book.length;$('gallery').hidden=!!book.length
 document.body.classList.toggle('reading',!!book.length)
 for(let k in labels){$(k).classList.toggle('active',k===page);$(k).setAttribute('aria-pressed',k===page)}
 if(book.length){
  const isMethod=page==='methods'
  title.textContent=isMethod?'Research methods':'Definitions'
  eyebrow.textContent=isMethod?'ATMOSPHERIC SCIENCE':'ATMOSPHERIC GLOSSARY'
  let groups=[...new Set(book.map(o=>o.group))]
  $('stats').innerHTML='<b>'+book.length+'</b> '+(isMethod?'methods':'entries')+' <i></i> <b>'+groups.length+'</b> topics'+(isMethod?' <i></i> <b>'+book.flatMap(x=>x.parts).filter(x=>x.startsWith('=')).length+'</b> equations':'')
  if(changed||!matches.some(o=>o.id===id)){
   searchBox.value=''
   searchBox.placeholder=isMethod?'Search methods or acronyms':'Search terms or acronyms'
   setShelf(book.find(o=>o.id===id)?.shelf||'')
   if(shelf==='Indices'&&id){family.value=book.find(o=>o.id===id).family;rebuildGroups()}
   filterList()
  }
  display(matches.some(o=>o.id===id)?id:matches[0]?.id)
 }else{
  title.textContent=page==='saved'?'Saved':'Figure gallery'
  eyebrow.textContent='ATMOSPHERIC SCIENCE';$('stats').innerHTML=galleryStats
  only=page==='saved';reset();const direct={pnas:'Proc Natl Acad Sci U S A',ncc:'Nat Clim Chang',ngeo:'Nat Geosci',nwater:'Nat Water'}
  if(page==='home'&&Object.hasOwn(direct,id)){j.value=direct[id];render()}document.title='Atmos Atlas · '+title.textContent
 }
 window.scrollTo(0,0)
}
function display(id){
 current=id
 const o=matches.find(o=>o.id===id),reader=$('reader')
 if(!o){reader.innerHTML='<p>No results. Try another term or topic.</p><button id="showAll">Show all</button>';$('showAll').onclick=()=>{setShelf('');applyFilter()};return}
 mobileList.value=id
 $('catalog').querySelectorAll('a').forEach(a=>a.classList.toggle('here',a.dataset.key===id))
 const active=$('catalog').querySelector('.here')
 if(active){let rel=active.offsetTop-$('catalog').scrollTop;if(rel<0||rel+active.offsetHeight>$('catalog').clientHeight)$('catalog').scrollTop=active.offsetTop-40}
 document.title=o.name+' · '+labels[page]+' · Atmos Atlas'
 const chipIds=o.links.split(' ')
 if(!o.parts)chipIds.push(...methods.filter(m=>m.links.split(' ').includes(id)).map(m=>m.id))
 const ids=o.images?o.images.split(' '):[]
 let example=figures.filter(f=>ids.includes(f.id))
 const pieces=o.parts||[]
 reader.innerHTML='<div class="heading"><span class="tag">'+(o.family?o.family+' · ':'')+o.group+(o.code?' · NCC '+o.code:'')+'</span><button id="share">Copy link</button></div><h2>'+o.name+'</h2><div class="english">'+esc(o.en||'')+'</div><p class="lead">'+esc(o.desc)+'</p>'+
 (o.note?'<h3>'+(o.shelf==='Indices'?'Calculation and interpretation':o.shelf==='Extremes'?'Criteria and examples':'In practice')+'</h3><p>'+esc(o.note)+'</p>':pieces.map((s,i)=>{
 const v=s.slice(1)
 switch(s[0]){
 case '#':return '<h3>'+esc(v)+'</h3>'
 case '=':return '<div class="formula"><div class="equation">'+katex.renderToString(v,{displayMode:true,throwOnError:true})+'</div><button data-eq="'+i+'" title="Copy LaTeX">Copy LaTeX</button></div>'
 case '!':return '<div class="notice"><b>Caution</b><p>'+esc(v)+'</p></div>'
 case '~':return '<div id="lab"></div>'
 default:return s?'<p>'+esc(s)+'</p>':''
 }
 }).join(''))+
 '<h3>Related entries</h3><div class="related">'+chipIds.map(toEntry).join('')+'</div>'+
 (example.length?'<h3>Related figures</h3><div class="examples">'+example.map(f=>'<button data-img="'+f.id+'"><img loading="lazy" src="'+f.id+'.jpg" alt="">'+esc(f.name)+'</button>').join('')+'</div>':'')+
 '<h3>References and data</h3><ol>'+o.ref.split(' ').map(k=>'<li><a target="_blank" rel="noopener" href="'+bibliography[k].url+'">'+esc(bibliography[k].t)+'</a></li>').join('')+'</ol>'
 $('share').onclick=e=>copyOut(e.currentTarget,location.href.split('#')[0]+'#'+page+'/'+id)
 reader.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>copyOut(b,pieces[+b.dataset.eq].slice(1)))
 reader.querySelectorAll('[data-img]').forEach(b=>b.onclick=()=>detail(figures.find(f=>f.id===b.dataset.img)))
 if($('lab'))demo(id)
}
async function copyOut(b,value){
 const old=b.textContent
 try{await navigator.clipboard.writeText(value);b.textContent='Copied';setTimeout(()=>b.textContent=old,1300)}
 catch{openBox('<div class="about"><h2>Select and copy</h2><textarea readonly rows="5"></textarea></div>');let t=modal.querySelector('textarea');t.value=value;t.select()}
}
function demo(id){
 const el=$('lab')
 if(id==='fingerprint'){
 el.innerHTML='<b>How do you interpret the scaling factor?</b><small>Example · Synthetic data</small><div id="cases"><button>Crosses zero</button><button>Includes one</button><button>Above one</button></div><div id="ci"></div><p id="interpret" aria-live="polite"></p>'
 const sets=[[-.3,.7,'The interval crosses zero. Detection is inconclusive.'],[.5,1.3,'The interval excludes zero and includes one. The signal is detectable and the simulated amplitude is consistent with observations.'],[1.2,1.8,'The interval lies above one. The model response is too weak under these assumptions.']]
 const buttons=Array.from($('cases').children)
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(x=>x.classList.toggle('pick',x===b))
  const [lo,hi,desc]=sets[i]
  $('ci').innerHTML='<div class="track">'+[-.5,0,.5,1,1.5,2].map(x=>'<span style="left:'+((x+.5)*40)+'%">'+x+'</span>').join('')+'<div class="range" style="left:'+((lo+.5)*40)+'%;width:'+((hi-lo)*40)+'%"></div></div>'
  $('interpret').textContent='Illustrative 90% interval for β ['+lo+', '+hi+']. '+desc
 });buttons[1].click()
 }else{
 el.innerHTML='<b>How many modes should you keep?</b><small>Example · Eigenvalues of 6, 3 and 1</small><div id="barplot"><span>60%</span><span>30%</span><span>10%</span></div><label>Modes  K<input type="range" min="1" max="3" value="2" step="1" id="keep"></label><p id="fraction" aria-live="polite"></p>'
 const slider=$('keep')
 slider.oninput=()=>{let k=+slider.value;Array.from($('barplot').children).forEach((x,i)=>x.classList.toggle('omit',i>=k));$('fraction').textContent='Keeping  '+k+' modes explains  '+[0,60,90,100][k]+'%  of the variance.'}
 slider.oninput()
 }
}
window.addEventListener('hashchange',route)
route()
