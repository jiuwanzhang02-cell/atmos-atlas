function sampleColors(px){
 const bins=new Map()
 for(let i=0;i<px.length;i+=4){
  const r=px[i],g=px[i+1],b=px[i+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b)
  if(hi<42||lo>235||hi-lo<24||px[i+3]<200)continue
  const key=(r>>4)*256+(g>>4)*16+(b>>4)
  const bin=bins.get(key)||[0,0,0,0]
  bin[0]+=r;bin[1]+=g;bin[2]+=b;bin[3]++;bins.set(key,bin)
 }
 const result=[]
 for(const [r,g,b,n] of [...bins.values()].sort((a,b)=>b[3]-a[3])){
  if(n<4)break
  const c=[r,g,b].map(v=>Math.round(v/n))
  if(result.every(a=>Math.hypot(...c.map((v,i)=>v-a[i]))>52))result.push(c)
  if(result.length===6)break
 }
 return result.map(c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase())
}
function showPalette(o,img){
 const panel=$('colors')
 const choices={
  Diverging:['For signed anomalies, centre the light shade on zero.',['#2166AC','#67A9CF','#D1E5F0','#F7F7F7','#FDDBC7','#EF8A62','#B2182B']],
  Sequential:['For amounts and frequencies, map larger values to darker shades.',['#EFF8F4','#CCEDE3','#8BD5C7','#43B5B0','#168A97','#166082','#173759']],
  Categorical:['For distinct groups or curves, pair each hue with a line style or marker.',['#0072B2','#E69F00','#009E73','#CC79A7','#D55E00','#56B4E9']]
 }
 const mode=o.forms.some(f=>['EOF','Wave activity flux','Regression','Correlation'].includes(f))||/anomal|difference|deviation|negative|warming trend/i.test(o.caption)?'Diverging':o.forms.some(f=>['Track','Time series','Scatter plot','Line plot','Bar chart','Box plot'].includes(f))?'Categorical':'Sequential'
 panel.innerHTML='<div class="palHead"><b>Figure colours</b></div><div id="samples">Sampling image…</div><div class="palHead"><b>Suggested palette</b><select aria-label="Palette type">'+Object.keys(choices).map(k=>'<option>'+k+'</option>').join('')+'</select></div><div id="suggestion"></div>'
 function paint(el,colors,msg){
  el.innerHTML='<div class="swatches">'+colors.map(c=>'<button title="Copy '+c+'" aria-label="Copy '+c+'" style="background:'+c+'"></button>').join('')+'</div><div class="palFoot"><small>'+msg+'</small><button>Copy HEX</button></div>'
  el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   const val=colors[i]||colors.join(', ')
   if(colors[i]){
    const label=el.querySelector('small')
    label.textContent=val
    copyOut(label,val)
   }else copyOut(b,val)
  })
  el.querySelectorAll('.swatches button').forEach((b,i)=>b.onfocus=b.onmouseenter=()=>el.querySelector('small').textContent=colors[i])
 }
 const selector=panel.querySelector('select')
 selector.value=mode
 selector.onchange=()=>paint($('suggestion'),choices[selector.value][1],choices[selector.value][0])
 selector.onchange()
 const samples=$('samples')
 function extract(){
  try{
   const canvas=document.createElement('canvas')
   const k=Math.min(1,700/Math.max(img.naturalWidth,img.naturalHeight))
   canvas.width=Math.round(img.naturalWidth*k);canvas.height=Math.round(img.naturalHeight*k)
   const ctx=canvas.getContext('2d')
   ctx.drawImage(img,0,0,canvas.width,canvas.height)
   const colors=sampleColors(ctx.getImageData(0,0,canvas.width,canvas.height).data)
   if(colors.length)paint(samples,colors,'Approximate image samples. Select a colour to copy it.')
   else samples.textContent='No distinct chromatic colours detected.'
  }catch{samples.textContent='Image sampling unavailable.'}
 }
 if(img.complete)extract();else{img.onload=extract;img.onerror=()=>samples.textContent='Image unavailable.'}
}
