const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],num=n=>String(n).padStart(2,'0'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let en=false,filter=0,topic=0,offset=0,mode='',index=0,sequence=[]
const t=(pt,eng)=>en?eng:pt,motion=matchMedia('(prefers-reduced-motion:reduce)'),dialog=$('dialog'),view=$('#viewer')
const photos=['Vitor Born','Instituto Vitta Corpus','Be Serena','Be Serena','Débora Vitória','DJ Thomás','Chá revelação','Thaily Semensato','Rodolpho Rodrigo','Cointreau × Casa da Bebida','Corpo Bueno','Stephan Araújo','Teatro Goiânia','Rincon','Rincon','Copa HB20','Casa Morumbi','Casa Morumbi','Cavalo','Porsche Cup','Porsche Cup','Sousa Andrade','Vale da Lua','Voar Aviation','Parapent Formosa','Parapent Formosa','São Paulo','Natal','1008 Restaurante','Recife','Voar Aviation']
const films=['DJ Thomás','Ulla TM','Borges Landeiro','CMO · UNA Areião','Unimed Cerrado I','Unimed Cerrado II','Copa HB20 · Uli Dias','Auro · Consciente','Débora Vitória - DNA do Goiás','DJ Vitor · Deboxe Friends','Verus Imobiliária','Epic City','Imersão UNA · Lorem','Porsche Cup · D4U','Portugal 587','Instituto de Longevidade','Ana Capri × Flamboyant','Grá Rooftop × Iódice','Llamenina','Be Serena','CICO Parapent','Vivêre Bela Vista','Hotel Nacional · Rio de Janeiro']
const series=[
 ['Em','suspensão','In','flight',[[25],[26,28],[31,24]]],
 ['Na','pista','On','track',[[21],[20,16],[14,15,30]]],
 ['Terra','aberta','Open','land',[[23],[19,5],[7]]],
 ['De','perto','Up','close',[[12],[8,3,4],[11,2]]],
 ['Por','dentro','Inside','out',[[13],[17,18],[27,22]]],
 ['Depois das','seis','After','six',[[1],[6,9],[10,29]]]
]
const artObserver=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  e.target.classList.add('entered')
  artObserver.unobserve(e.target)
 }
},{rootMargin:'0px 0px 60px'})
const photoAlt=n=>fotos[n]?.[+en] || label(n)
function photoButton(n){
 const ratio=[7,11,24,25,31].includes(n)?'3/2':n===23?'4/5':[2,3,14,15,27,29,30].includes(n)?'9/16':'2/3'
 return '<button data-id="'+n+'" aria-label="'+esc(label(n)+' · '+photoAlt(n))+'" style="aspect-ratio:'+ratio+'"><img loading="'+(n===25?'eager':'lazy')+'" decoding="async" src="site/'+n+'.jpg" alt="'+esc(photoAlt(n))+'"></button>'
}
function photoEssay(){
 return series.map(([pt,a,en,b,rows],i)=>{
  const title='<h2><span>'+num(i+1)+' / 06</span>'+t(pt,en)+' <i>'+t(a,b)+'</i></h2>'
  return '<section class="essay essay-'+i+'">'+rows.map((row,j)=>
   '<div class="spread '+(j===0?'lead':row.length===3?'trio':row.length===1?'panorama':'pair')+'">'+(j===0?title:'')+row.map(photoButton).join('')+'</div>'
  ).join('')+'</section>'
 }).join('')
}
const cinema=[
 ['Linhas e','espaços','Lines and','spaces',[[65],[56],[61]]],
 ['Quem faz a','cidade','City','makers',[[76],[64],[66]]],
 ['Unimed','Cerrado','Unimed','Cerrado',[[58],[59]]]
]
const shorts=[
 ['Portas','abertas','Open','doors',[[68],[72,75]]],
 ['Outros','ângulos','New','angles',[[74],[57,62]]],
 ['A toda','velocidade','At full','speed',[[67],[60]]],
 ['Moda e','estilo','Fashion and','style',[[73],[70,55],[71,69]]],
 ['Noite','adentro','After','dark',[[54],[63]]]
]
const sequenceOf=chapters=>chapters.flatMap(row=>row[4].flat())
function videoCard(n){
 const ratio=({56:'1280/270',65:'1280/546',74:'4/5',57:'718/1280'})[n]||(wide.includes(n)?'16/9':'9/16')
 return '<button data-id="'+n+'"><span class="frame" style="aspect-ratio:'+ratio+'"><img loading="lazy" src="site/'+n+'.jpg" alt=""><span class="play" aria-hidden="true"></span></span><span class="caption">'+label(n)+'</span><small>'+credits(n)+'</small></button>'
}
function screening(chapters){
 return chapters.map(([pt,a,en,b,rows],i)=>{
  const heading='<h2><span>'+num(i+1)+' / '+num(chapters.length)+'</span>'+t(pt,en)+' <i>'+t(a,b)+'</i></h2>'
  return '<section class="essay screening '+(chapters===cinema?(rows[0][0]===58?'cinema unimed':'cinema'):'shorts')+'">'+rows.map((row,j)=>
   '<div class="spread '+(j===0?'opening':row[0]===56?'divider':row.length===2?'duet':'solo')+'">'+(j===0?heading:'')+row.map(videoCard).join('')+'</div>'
  ).join('')+'</section>'
 }).join('')
}
const wide=sequenceOf(cinema),vertical=sequenceOf(shorts),pics=sequenceOf(series),groups=[wide,vertical,pics]
const englishLabels={7:'Gender reveal',17:'Morumbi House',18:'Morumbi House',19:'Horse',60:'HB20 Cup · Uli Dias',66:'UNA Workshop · Lorem'}
const label=n=>en&&englishLabels[n]?englishLabels[n]:n===53?'Patrick Araújo':n===42?t('Bastidores','Behind the scenes'):n<32?photos[n-1]:films[n-54]
const editors={57:'Lucas Santana e Samuel',60:'Lucas Santana',62:'Ewerthon'}
const credits=n=>n===76?t('Centro de convenções · Brava Filmes','Convention center · Brava Filmes'):editors[n]?t('Edição · '+editors[n],'Edited by · '+editors[n].replace(' e ',' and ')):
 n===70?t('Realização','Produced by')+' · Pupila Filmes + Patrick Araújo':
 [58,59].includes(n)?t('Produtor · Brava Filmes','Producer · Brava Filmes'):[31,24].includes(n)?t('Fotografia de frota · Brava Filmes','Fleet photography · Brava Filmes'):n===64?t('Documentário','Documentary'):n===55?t('Bastidores','Behind the scenes'):n===66?t('Cobertura de evento','Event coverage'):n>=54?t('Audiovisual','Film'):t('Fotografia','Photography')
const reel=document.body.dataset.page==="sobre"?[25,67,31,62,12,22,21,54,73,60]:[25,67,53,62,12,22,31,21,54,73,41,60],strip=$('#strip')
const visiblePreviews=new Set()
const previewState=new WeakMap()
const previewsBlocked=()=>document.hidden||dialog.open||motion.matches
function prepareClip(v){
 if(v.hasAttribute('src')||!v.isConnected||previewsBlocked())return
 v.preload='auto'
 v.src=v.dataset.clip
}
function playClip(v){
 const state=previewState.get(v)
 if(!state||!visiblePreviews.has(v)||previewsBlocked())return
 prepareClip(v)
 v.muted=true
 if(!v.paused||state.pending||v.error)return
 const attempt=v.play()
 state.pending=attempt
 attempt.catch(()=>{
  if(state.pending===attempt&&v.paused)v.classList.remove('live')
 }).finally(()=>{if(state.pending===attempt)state.pending=null})
}
function syncPreviews(){
 for(const v of visiblePreviews){
  if(previewsBlocked()){
   v.pause()
   if(motion.matches)v.classList.remove('live')
  }else playClip(v)
 }
}
// Prepare nearby clips without playing offscreen videos.
const preloadObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting)prepareClip(entry.target)
 }
},{rootMargin:'850px 300px'})
const previewObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const v=entry.target,state=previewState.get(v)
  if(!state||!v.isConnected)continue
  if(entry.isIntersecting){
   visiblePreviews.add(v)
   state.since=performance.now()
   state.retries=0
   playClip(v)
  }else{
   visiblePreviews.delete(v)
   state.pending=null
   v.pause()
  }
 }
})
// Recover from interrupted loads without continuously retrying blocked autoplay.
setInterval(()=>{
 if(previewsBlocked())return
 for(const v of visiblePreviews){
  const s=previewState.get(v)
  if(!s||s.retries>=2||performance.now()-s.since<3500)continue
  s.since=performance.now()
  if(v.currentTime!==s.position&&!v.paused&&!v.error){
   s.position=v.currentTime
   s.retries=0
   continue
  }
  s.retries++
  if(v.error||(!v.paused&&s.retries===2)){
   s.pending=null
   v.load()
  }
  playClip(v)
 }
},1500)
function clearClips(root){
 root.querySelectorAll('video').forEach(v=>{
  preloadObserver.unobserve(v);previewObserver.unobserve(v)
  visiblePreviews.delete(v);previewState.delete(v)
  v.pause();v.removeAttribute('src');v.load()
 })
}
function watchClips(root){
 root.querySelectorAll('button[data-id]').forEach(b=>{
  const n=Number(b.dataset.id)
  if(n<54)return
  const v=document.createElement('video')
  previewState.set(v,{pending:null,position:0,retries:0,since:0})
  v.defaultMuted=true;v.muted=true;v.playsInline=true;v.loop=true;v.preload='none'
  v.dataset.clip='site/clip'+n+'.mp4?v=hd'
  v.setAttribute('aria-hidden','true')
  v.onplaying=()=>v.classList.add('live')
  v.oncanplay=()=>playClip(v)
  v.onerror=()=>v.classList.remove('live')
  b.querySelector('.frame img').after(v)
  preloadObserver.observe(v)
  previewObserver.observe(v)
 })
}
document.addEventListener('visibilitychange',syncPreviews)
window.addEventListener('pageshow',syncPreviews)
window.addEventListener('online',syncPreviews)
document.addEventListener('touchend',syncPreviews,{passive:true})
motion.addEventListener('change',syncPreviews)
new MutationObserver(syncPreviews).observe(dialog,{attributes:true,attributeFilter:['open']})
function hero(){
 clearClips(strip)
 strip.innerHTML=reel.map((n,i)=>{let k=currentPage==='index'?(i-2+cycle)%cycle:i,name=n===41?t('Palestras','Speaking'):label(n)
 return '<button class="tile" aria-label="'+esc(name+(fotos[n]?' · '+photoAlt(n):'')+([41,53].includes(n)?t(' · Sobre',' · About'):''))+'" style="--d:'+Math.abs(2-i)*.07+'s" data-id="'+n+'"><small>'+('('+num(k+1)+')')+'</small><span class="frame"><img class="'+(n===53?'portrait':'')+'" src="site/'+n+'.jpg" alt="'+(fotos[n]?esc(photoAlt(n)):'')+'"></span><span class="caption">'+name+'</span></button>'}).join('')
 place();watchClips(strip)
 all('.tile').forEach(el=>el.onclick=()=>{let n=+el.dataset.id;if([53,41].includes(n))location.assign('sobre.html');else show(n,reel.filter(x=>![53,41].includes(x)))})
}
const cycle=reel.length
let velocity=0,touching=false,onscreen=false,raf=0,lastTick=0
function place(){
 const w=strip.clientWidth,small=w<=750,base=w*(small?.359:.16904),gap=w*(small?.03:.014),extra=base*(small?.25:.2)
 strip.style.height=Math.ceil((base+extra)/(small?.63:.72)+80)+'px'
 for(let k=0;k<cycle;k++){
  const el=strip.children[k]
  const d=((k-2-offset)%cycle+cycle)%cycle
  const x=d>=cycle/2?d-cycle:d,r=Math.abs(x),zoom=Math.max(0,1-r)
  const width=base+extra*zoom
  const left=w/2+x*(base+gap)+Math.sign(x)*extra*Math.min(1,r)/2-width/2
  const y=w*(small?.12:.032)*Math.min(2,r)
  el.style.width=width+'px'
  el.style.translate=left+'px '+y+'px'
  el.inert=left+width<1||left>w-1
  el.classList.toggle('side',small&&r>.55)
 }
}
function canRun(){
 return !document.hidden&&!dialog.open&&onscreen&&!touching&&!motion.matches
}
function wake(){
 if(!canRun()){cancelAnimationFrame(raf);raf=0;lastTick=0;return}
 if(!raf)raf=requestAnimationFrame(tick)
}
function tick(now){
 raf=0
 if(!canRun()){lastTick=0;return}
 if(velocity){
  const dt=lastTick?Math.min(50,now-lastTick):0
  const decay=Math.exp(-dt/190)
  offset+=velocity*190*(1-decay)
  velocity*=decay
  if(Math.abs(velocity)<.00005)velocity=0
 }else if(lastTick)offset+=Math.min(70,now-lastTick)/12500
 offset=(offset+cycle)%cycle
 lastTick=now;place();wake()
}
if(strip){
let drag=null,blockTap=false
strip.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return
 blockTap=false
 const w=strip.clientWidth
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,time:e.timeStamp,
  stride:w*(w<=750?.389:.18304),origin:offset,speed:0,moved:false}
 velocity=0;touching=true;wake()
})
strip.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=drag.x-e.clientX
 if(!drag.moved){
  if(Math.abs(dx)<3||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
  drag.moved=true;blockTap=true
  strip.setPointerCapture(e.pointerId)
 }
 const dt=Math.max(1,e.timeStamp-drag.time)
 const speed=(drag.last-e.clientX)/drag.stride/dt
 drag.speed=dt>80?speed:.55*drag.speed+.45*speed
 drag.last=e.clientX;drag.time=e.timeStamp
 offset=((drag.origin+dx/drag.stride)%cycle+cycle)%cycle
 place()
})
function endDrag(e){
 if(!drag||drag.id!==e.pointerId)return
 if(drag.moved&&e.type==='pointerup'&&!motion.matches&&e.timeStamp-drag.time<75)
  velocity=Math.max(-.012,Math.min(.012,drag.speed))
 drag=null;touching=false;wake()
}
for(const evt of ['pointerup','pointercancel'])window.addEventListener(evt,endDrag)
strip.addEventListener('click',e=>{
 if(blockTap&&e.detail){e.preventDefault();e.stopPropagation()}
},true)
strip.addEventListener('dragstart',e=>e.preventDefault())
motion.addEventListener('change',()=>{velocity=0;wake()})
document.addEventListener('visibilitychange',wake)
new MutationObserver(wake).observe(dialog,{attributes:true,attributeFilter:['open']})
new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;wake()}).observe(strip)
window.addEventListener('resize',place)
// Trackpads already deliver momentum. Move by the actual distance, not one card per event.
let wheelFrame=0
function trackpad(event){
 if(dialog.open||event.ctrlKey||event.metaKey||event.defaultPrevented)return
 const dx=event.deltaX
 if(!dx||Math.abs(dx)<=Math.abs(event.deltaY))return
 if(event.cancelable)event.preventDefault()
 const w=strip.clientWidth
 if(!w)return
 const pixels=dx*(event.deltaMode===1?16:event.deltaMode===2?w:1)
 const stride=w*(w<=750?.389:.18304)
 velocity=0
 offset=((offset+pixels/stride)%cycle+cycle)%cycle
 
 if(!wheelFrame)wheelFrame=requestAnimationFrame(()=>{wheelFrame=0;place();wake()})
}
strip.addEventListener('wheel',trackpad,{passive:false})
}
function tabs(sel,list,active,cb){
 const root=$(sel)
 const restore=root.contains(document.activeElement) && document.activeElement.matches(':focus-visible')
 root.innerHTML=list.map((x,i)=>'<button aria-pressed="'+(active===i)+'" class="'+(active===i?'active':'')+'">'+x+'</button>').join('')
 all(sel+' button').forEach((b,i)=>b.onclick=()=>cb(i))
 if(restore)root.children[active].focus({preventScroll:true})
}
function works(){
 artObserver.disconnect()
 clearClips($('#grid'))
 tabs('#filters',t(['Filmes','Verticais','Fotografia'],['Films','Vertical','Photography']),filter,i=>{filter=i;works()})
 let group=groups[filter]
 $('#grid').classList.add('essay-mode')
 $('#grid').innerHTML=filter===2?photoEssay():screening(filter===0?cinema:shorts)
 all('#grid button').forEach(b=>b.onclick=()=>show(+b.dataset.id,group))
 all('#grid .spread').forEach(el=>artObserver.observe(el))
 if(filter!==2)watchClips($('#grid'))
}
// Os links estáticos permitem abrir os textos mesmo sem JavaScript.
// Rascunhos recém-salvos ainda funcionam antes da geração do HTML.
const articleLinks=new Map(all('#posts a[data-post]').map(a=>[a.dataset.post,a.getAttribute('href')]))
function blog(){
 const types=[...new Set(posts.map(p=>p.type))].sort()
 tabs('#topics',[t('Todos','All'),...types.map(i=>journal.categories(en)[i])],topic,i=>{topic=i;blog()})
 $('#posts').innerHTML=posts.filter(p=>!topic||p.type===types[topic-1]).map(p=>
  journal.card(p,en,articleLinks.get(p.id)||'blog.html?post='+encodeURIComponent(p.id))
 ).join('')
}
const currentPage=document.body.dataset.page
const query=new URLSearchParams(location.search)
if(currentPage==='index'&&/^#(sobre|trabalhos|blog|contato)(\/[^/]+)?$/.test(location.hash)){
 const [page,id]=location.hash.slice(1).split('/')
 location.replace(page+'.html'+(id?'?post='+encodeURIComponent(id):''))
}
function readPost(){
 const id=document.body.dataset.post || query.get('post')
 if(!document.body.dataset.post && articleLinks.has(id)){
  location.replace(articleLinks.get(id)+location.hash)
  return
 }
 const p=posts.find(x=>x.id===id)
 if(!p){if($('#posts'))blog();return}
 document.title=journal.title(p,en)+' · Patrick Araújo'
 $('#blog').innerHTML=journal.article(p,en)
}
function note(n){
 const info=[
 [[58,59],t('Fui produtor desta campanha da Unimed Cerrado. Éramos cerca de 30 pessoas no set.','I worked as a producer on this Unimed Cerrado campaign. There were about 30 of us on set.'),'unimed'],
 [[24,31],t('Fotografei a frota da Voar nos hangares de Goiânia, Brasília e Congonhas.','I photographed the Voar fleet in hangars in Goiânia, Brasília and Congonhas.'),'voar'],
 [[16,60],t('Cobertura da Copa Hyundai HB20 em Goiânia, acompanhando o piloto Uli Dias.','Coverage of the Hyundai HB20 Cup in Goiânia, following driver Uli Dias.')],
 [[20,21,67],t('Na pista e nos boxes da Porsche Cup Brasil, em Goiânia.','On track and in the pits at the Porsche Cup Brasil in Goiânia.')],
 [[66],t('Uma das imersões da Lorem Educação para profissionais do mercado imobiliário.','One of Lorem Educação’s immersive events for real estate professionals.')],
 [[55],t('Um olhar para o trabalho de captação nos bastidores da Ulla.','A look at the filming process behind the scenes at Ulla.')]]
 const found=info.find(row=>row[0].includes(n))
 if(!found)return ''
 let post=posts.find(p=>p.id===found[2])
 return '<p class="detail">'+found[1]+(post?' <a class="go-out" href="'+journal.url(post.id)+'">'+t('Ler no blog','Read the story')+'</a>':'')+'</p>'
}
let swipe=null,ignoreClick=false,track=null,settling=null
const neighbor=d=>(index+d+sequence.length)%sequence.length
function cover(d){
 const n=sequence[neighbor(d)],img=new Image()
 img.alt=photoAlt(n);img.src='site/'+n+'.jpg'
 img.style.left=d*100+'%'
 img.setAttribute('aria-hidden','true')
 return img
}
function activate(el,n){
 el.removeAttribute('aria-hidden')
 if(n<54)return el
 const video=document.createElement('video')
 video.controls=true;video.playsInline=true
 video.setAttribute('aria-label',label(n))
 video.poster=el.src;video.src='site/'+n+'.mp4'
 video.style.left=el.style.left
 el.replaceWith(video)
 video.play().catch(()=>{})
 return video
}
function caption(){
 const n=sequence[index]
 view.querySelector('.bar span').textContent=label(n)
 view.querySelector('[role="status"]').textContent=(index+1)+t(' de ',' of ')+sequence.length+' · '+label(n)+(fotos[n]?' · '+photoAlt(n):'')
 view.querySelector('small').textContent=credits(n)
 view.querySelector('.detail')?.remove()
 view.insertAdjacentHTML('beforeend',note(n))
 dialog.scrollTop=0
}
function show(n,group){
 mode='work';sequence=group;index=group.indexOf(n)
 view.innerHTML='<div class="stage"><div class="track"></div></div><div class="bar"><button aria-label="'+t('Anterior','Previous')+'" class="previous"></button><span></span><button aria-label="'+t('Próximo','Next')+'" class="next"></button></div><small></small><span class="sr-only" role="status" aria-atomic="true"></span>'
 track=view.querySelector('.track')
 track.append(cover(-1),cover(0),cover(1))
 if(!dialog.open)dialog.showModal()
 activate(track.children[1],n)
 caption()
 all('#viewer button').forEach((b,i)=>b.onclick=()=>step(i?1:-1))
}
function step(d){
 if(mode!=='work'||settling||swipe)return
 const start=track.style.transform||'translate3d(0,0,0)'
 if(d){
  track.querySelector('video')?.pause()
  index=neighbor(d)
  activate(track.children[1+d],sequence[index])
 }
 const anim=settling=track.animate([{transform:start},{transform:'translate3d('+(-100*d)+'%,0,0)'}],
  {duration:motion.matches?0:d?245:190,easing:'cubic-bezier(.22,.72,.25,1)',fill:'forwards'})
 anim.onfinish=()=>{
  if(settling!==anim)return
  if(d){
   const current=track.children[1+d]
   for(const el of [...track.children])if(el!==current)el.remove()
   current.style.left='0%'
   track.prepend(cover(-1));track.append(cover(1))
   caption()
  }
  track.style.transform=''
  settling=null;anim.cancel()
 }
}
view.addEventListener('pointerdown',e=>{
 ignoreClick=false
 if(!e.isPrimary||e.button!==0||settling||mode!=='work'||e.target.closest('button,a'))return
 if(e.target.tagName==='VIDEO'&&e.clientY>e.target.getBoundingClientRect().bottom-56)return
 swipe={media:!!e.target.closest('.stage'),scroll:dialog.scrollTop,id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,time:e.timeStamp,speed:0,width:track.clientWidth}
})
view.addEventListener('pointermove',e=>{
 if(!swipe||swipe.id!==e.pointerId)return
 const dx=e.clientX-swipe.x,x=Math.abs(dx),y=Math.abs(e.clientY-swipe.y)
 if(!swipe.active){
  if(y>8&&y>x*1.2){
   if(!swipe.media){swipe=null;return}
   swipe.vertical=true
   swipe.last=swipe.y
   swipe.scrolling=swipe.scroll>1||e.clientY<swipe.y
  }else if(x<5||x<y*1.2)return
  swipe.active=ignoreClick=true
  view.setPointerCapture(e.pointerId)
 }
 const dt=Math.max(1,e.timeStamp-swipe.time)
 if(swipe.vertical){
  swipe.speed=(e.clientY-swipe.last)/dt
  swipe.last=e.clientY;swipe.time=e.timeStamp
  const dy=e.clientY-swipe.y
  if(swipe.scrolling){dialog.scrollTop=swipe.scroll-dy;return}
  const distance=Math.max(0,dy)
  dialog.style.transform='translate3d(0,'+distance+'px,0)'
  dialog.style.opacity=String(Math.max(.4,1-distance/dialog.clientHeight))
  return
 }
 swipe.speed=(e.clientX-swipe.last)/dt
 swipe.last=e.clientX;swipe.time=e.timeStamp
 const shift=Math.max(-swipe.width,Math.min(swipe.width,dx))
 track.style.transform='translate3d('+shift+'px,0,0)'
})
function release(e){
 if(!swipe||swipe.id!==e.pointerId)return
 const s=swipe;swipe=null
 if(!s.active)return
 if(s.vertical){
  if(s.scrolling)return
  const dy=e.clientY-s.y
  const flick=dy>35&&e.timeStamp-s.time<90&&s.speed>.55
  const close=e.type==='pointerup'&&(dy>Math.min(115,dialog.clientHeight*.15)||flick)
  const anim=settling=dialog.animate([
   {transform:dialog.style.transform,opacity:dialog.style.opacity},
   {transform:close?'translateY(100%)':'translateY(0)',opacity:close?0:1}
  ],{duration:motion.matches?0:close?220:180,easing:'ease-out',fill:'forwards'})
  anim.onfinish=()=>{
   if(anim!==settling)return
   settling=null;anim.cancel()
   dialog.style.transform=dialog.style.opacity=''
   if(close)dialog.close()
  }
  return
 }
 const dx=e.clientX-s.x
 const flick=e.timeStamp-s.time<90&&Math.abs(dx)>22&&s.speed*Math.sign(dx)>.4
 const commit=e.type==='pointerup'&&(Math.abs(dx)>Math.min(110,s.width*.22)||flick)
 step(commit?-Math.sign(dx):0)
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(type,e=>{
 if(type!=='lostpointercapture'||e.target===view)release(e)
})
view.addEventListener('click',e=>{
 if(ignoreClick&&e.detail){e.preventDefault();e.stopPropagation()}
},true)
view.addEventListener('dragstart',e=>e.preventDefault())
dialog.addEventListener('cancel' ,e=>{e.preventDefault();dismiss()})
function dismiss(){
 if(motion.matches)return dialog.close()
 dialog.animate([{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:290,easing:'ease-in-out'}).finished.then(()=>dialog.close())
}
dialog.onclose=()=>{dialog.style.transform=dialog.style.opacity="";settling?.cancel();settling=null;swipe=null;track=null;view.querySelector('video')?.pause();view.replaceChildren();mode=''}
$('#close').onclick=dismiss;dialog.onclick=e=>{if(e.target===view)dismiss()}
document.addEventListener('keydown',e=>{if(dialog.open&&e.target.tagName!=='VIDEO'&&['ArrowRight','ArrowLeft'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)})

function render(){
 if(strip)hero()
 if($('#grid'))works()
 if($('#blog'))readPost()
}
const pageTitle=document.title,description=$('meta[name="description"]'),descriptionPT=description.content
all('body [data-en]').forEach(el=>el.dataset.pt=el.innerHTML)
function localize(){
 document.documentElement.lang=en?'en':'pt-BR'
 document.title=en?description.dataset.titleEn:pageTitle
 description.content=en?description.dataset.descriptionEn:descriptionPT
 $('#lang').innerHTML=en?'<b>PT /</b> EN':'PT <b>/ EN</b>'
 $('#lang').setAttribute('aria-label',t('PT / EN · Mudar para inglês','PT / EN · Switch to Portuguese'))
 dialog.setAttribute('aria-label',t('Visualização','Media viewer'))
 $('#close').setAttribute('aria-label',t('Fechar','Close'))
 all('body [data-en]').forEach(el=>el.innerHTML=en?el.dataset.en:el.dataset.pt)
 all('.album img[data-photo]').forEach(img=>img.alt=photoAlt(+img.dataset.photo))
 render()
}
$('#lang').onclick=()=>{
 en=!en
 try{sessionStorage.setItem('pa-language',en?'en':'pt')}catch{}
 localize()
}
if($('#grid')){
 const initialTab=new URLSearchParams(location.search).get('aba')
 filter=Math.max(0,['filmes','verticais','fotografia'].indexOf(initialTab))
}
try{en=sessionStorage.getItem('pa-language')==='en'}catch{}
localize()
let io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');io.unobserve(e.target)}}),{rootMargin:'0px 0px 60px'})
all('.reveal').forEach(el=>{if(!motion.matches)el.classList.add('waiting');io.observe(el)})
