const rows = [...document.querySelectorAll('.model')]
const search = document.querySelector('input')
const best = document.querySelector('#best')
const all = document.querySelector('#all')
const lang = document.querySelector('.lang')
const other = lang.getAttribute('href')
const params = new URLSearchParams(location.search)
let showAll = params.get('view') !== 'best'
search.value = params.get('q') || ''
function render(){
  const query = search.value.trim().toLowerCase()
  const expanded = showAll || !!query
  best.setAttribute('aria-pressed', String(!expanded))
  all.setAttribute('aria-pressed', String(expanded))
  const visible = rows.filter(row => {
    row.hidden = (!expanded && row.dataset.top !== 'true') || !row.dataset.search.toLowerCase().includes(query)
    return !row.hidden
  })
  document.querySelector('#empty').hidden = visible.length > 0
  const url = new URL(location.href)
  if (!showAll) url.searchParams.set('view','best')
  else url.searchParams.delete('view')
  if (query) url.searchParams.set('q',search.value)
  else url.searchParams.delete('q')
  history.replaceState(null,'',url)
  lang.href = other + url.search + location.hash
  refreshPages()
}
best.onclick = () => {showAll=false;search.value='';render()}
all.onclick = () => {showAll=true;search.value='';render()}
search.oninput = render
window.addEventListener('hashchange',render)

const finder = document.querySelector('.find')
const lookup = document.querySelector('#lookup')
function showSearch(open){
  lookup.hidden = !open
  finder.setAttribute('aria-expanded',String(open))
  if (!open && search.value) {
    search.value = ''
    render()
  }
}
showSearch(!!search.value)
finder.onclick = () => {
  showSearch(lookup.hidden)
  if (!lookup.hidden) search.focus()
}
search.onkeydown = event => {
  if (event.key === 'Escape') {
    event.preventDefault()
    showSearch(false)
    finder.focus()
  }
}
for (const tab of [best,all]) tab.addEventListener('click',()=>showSearch(false))

const list=document.querySelector('ul')
const panel=document.querySelector('.results')
const dialog=document.querySelector('dialog')
const note=document.querySelector('.note')
const footer=document.querySelector('footer')
const pager=document.querySelector('.pager')
const prev=document.querySelector('#prev'),next=document.querySelector('#next')
const count=pager.querySelector('output')
const phone=matchMedia('(max-width:650px) and (min-height:540px)')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let page=0,pages=1,capacity=1,active=[],height=0
let drag=null,settling=0
function cancelMotion(){
 cancelAnimationFrame(settling)
 settling=0
 drag=null
 list.classList.remove('dragging')
}
function updatePage(){
 const index=Math.min(pages-1,Math.max(0,Math.round(list.scrollTop/height)||0))
 page=index
 prev.disabled=index===0
 next.disabled=index>=pages-1
 const label=[index+1,pages].map(n=>String(n).padStart(2,'0')).join(' / ')
 if(count.textContent!==label)count.textContent=label
 if(phone.matches){
  const hash=index?'#page-'+(index+1):''
  lang.href=other+location.search+hash
  if(!drag&&!settling&&location.hash!==hash&&(!location.hash||location.hash.startsWith('#page-')))
   history.replaceState(null,'',location.pathname+location.search+hash)
 }
}
function go(index,animate=true){
 const start=list.scrollTop
 cancelMotion()
 const end=height*Math.max(0,Math.min(index,pages-1))
 if(!animate||reduced.matches||Math.abs(start-end)<1){
  list.scrollTop=end
  updatePage()
  return
 }
 list.classList.add('dragging')
 const time=performance.now(),duration=230+130*Math.abs(start-end)/height
 function step(now){
  const t=Math.min(1,Math.max(0,(now-time)/duration))
  list.scrollTop=start+(end-start)*(.5-.5*Math.cos(Math.PI*t))
  if(t<1)settling=requestAnimationFrame(step)
  else{cancelMotion();updatePage()}
 }
 settling=requestAnimationFrame(step)
}
// Follow a single finger. A short drag settles back, even after a quick flick.
for(const surface of [list,document.querySelector('.intro')]){
 surface.addEventListener('pointerdown',e=>{
  if(!phone.matches||e.pointerType!=='touch'||!e.isPrimary||pages<2)return
  const start=list.scrollTop
  cancelMotion()
  surface.setPointerCapture(e.pointerId)
  list.classList.add('dragging')
  drag={id:e.pointerId,y:e.clientY,start,from:Math.round(start/height)}
 })
 surface.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return
  const delta=(drag.y-e.clientY)/height
  const offset=Math.sign(delta)*Math.min(1,Math.abs(delta)**1.18*1.2)
  list.scrollTop=drag.start+height*offset
 })
 function release(e){
  if(drag?.id!==e.pointerId)return
  const distance=drag.y-e.clientY
  const turned=e.type==='pointerup'&&Math.abs(distance)>=Math.min(118,height*.24)
  go(drag.from+(turned?Math.sign(distance):0))
 }
 surface.addEventListener('pointerup',release)
 surface.addEventListener('pointercancel',release)
 surface.addEventListener('lostpointercapture',release)
}
function refreshPages(keep=false){
 cancelMotion()
 const first=keep?page*capacity:0
 active=rows.filter(row=>!row.hidden)
 const paged=phone.matches
 document.documentElement.classList.toggle('paged',paged)
 if(!paged){
  list.scrollTop=0
  if(dialog.open)dialog.close()
  if(dialog.contains(note)){
   pager.after(note)
   document.body.append(footer)
  }
  return
 }
 if(!dialog.contains(note))dialog.append(note,footer)
 height=panel.clientHeight
 const size=Math.max(74,parseFloat(getComputedStyle(document.body).fontSize)*4.9)
 capacity=Math.max(1,Math.min(6,Math.floor(height/size)))
 // Balance the last page so that ten entries split into 5+5 rather than 6+4.
 pages=Math.max(1,Math.ceil(active.length/capacity))
 if(pages>1)capacity=Math.ceil(active.length/pages)
 list.style.setProperty('--row',height/capacity+'px')
 list.style.setProperty('--pad',active.length?(pages*capacity-active.length)*height/capacity+'px':'0px')
 active.forEach((row,i)=>row.classList.toggle('snap',i%capacity===0))
 pager.querySelector('div').hidden=pages===1
 go(Math.floor(first/capacity),false)
}
prev.onclick=()=>go(page-1)
next.onclick=()=>go(page+1)
list.addEventListener('keydown',event=>{
 if(!phone.matches)return
 const dest={PageDown:page+1,PageUp:page-1,Home:0,End:pages-1}[event.key]
 if(dest!==undefined){event.preventDefault();go(dest)}
})
document.querySelector('#methods').onclick=()=>dialog.showModal()
dialog.addEventListener('click',e=>{if(e.clientY<dialog.getBoundingClientRect().top)dialog.close()})
const initialPage=Number(location.hash.match(/^#page-(\d+)$/)?.[1]||1)-1
render()
if(phone.matches)go(initialPage,false)
phone.addEventListener('change',()=>refreshPages(true))
new ResizeObserver(()=>{if(phone.matches&&panel.clientHeight!==height)refreshPages(true)}).observe(panel)

// The same family of curves follows scrolling and pointer movement.
const paths=[...document.querySelectorAll('.ribbon path')]
let x=0,y=0,tx=0,ty=0,frame=0
function draw(){
 frame=0
 x+=(tx-x)*.12
 y+=(ty-y)*.12
 const position=phone.matches?list.scrollTop/(height||1):scrollY/innerHeight
 const phase=position*1.8+x*.6
 const wave=Math.sin(phase)*48
 const fan=Math.cos(phase)*110
 paths.forEach((path,i)=>{
  const t=i/(paths.length-1)-.5
  path.setAttribute('d',`M0 ${148-14*t-wave*.5} C140 ${190-260*t+wave+y*60} ${225+x*52} ${-24+fan*t*1.6-wave} 370 ${132+68*t+wave} S585 ${238-255*t+y*58} 720 ${104-18*t-wave*.7}`)
 })
 if(Math.abs(tx-x)+Math.abs(ty-y)>.002)requestDraw()
}
function requestDraw(){if(!frame&&!reduced.matches)frame=requestAnimationFrame(draw)}
list.addEventListener('scroll',()=>{updatePage();requestDraw()},{passive:true})
window.addEventListener('scroll',requestDraw,{passive:true})
window.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return
 tx=2*e.clientX/innerWidth-1
 ty=2*e.clientY/innerHeight-1
 requestDraw()
})
document.documentElement.addEventListener('pointerleave',()=>{tx=ty=0;requestDraw()})
requestDraw()
